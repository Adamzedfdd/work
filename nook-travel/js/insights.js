/* Nook Travel — local intelligence.
 * Deterministic rules that run offline: trip money and margins, payment
 * schedules, readiness checks (passports, visas, holds, payments, documents),
 * ranked next actions, reports and the morning brief. The copilot builds on it.
 */
(function () {
  const S = () => Nook.store;
  const U = () => Nook.ui;
  const DAY = 86400000;
  const today = () => new Date().toISOString().slice(0, 10);
  const daysSince = (d) => (d ? Math.floor((Date.now() - new Date(d).getTime()) / DAY) : 999);
  const daysTo = (ymd) => (ymd ? Math.round((new Date(ymd + 'T12:00:00').getTime() - Date.now()) / DAY) : null);

  const isOpen = (t) => t.stage === 'inquiry' || t.stage === 'proposal';
  const isBooked = (t) => ['booked', 'ready', 'traveling', 'completed'].includes(t.stage);
  const isUpcoming = (t) => ['booked', 'ready'].includes(t.stage);
  const stageProb = (id) => (S().STAGES.find((s) => s.id === id) || { prob: 0 }).prob;
  const nights = (t) => Math.max(0, Math.round((new Date(t.end + 'T12:00:00') - new Date(t.start + 'T12:00:00')) / DAY));
  const pax = (t) => (Number(t.adults) || 0) + (Number(t.children) || 0) || 1;
  const itemDate = (t, i) => S().addDays(t.start, (Number(i.day) || 1) - 1);

  function lastTouch(trip) {
    const acts = S().where('activities', (a) => a.refType === 'trip' && a.refId === trip.id && a.type !== 'stage');
    const latest = acts.reduce((m, a) => (a.at > m ? a.at : m), '');
    return [latest, trip.createdAt].filter(Boolean).sort().pop();
  }

  // ---------- money ----------
  function money(t) {
    const net = t.items.reduce((a, i) => a + (Number(i.net) || 0), 0);
    const itemsSell = t.items.reduce((a, i) => a + (Number(i.sell) || 0), 0);
    const fee = Number(t.fee) || 0;
    const sell = itemsSell + fee;
    const profit = sell - net;
    const value = itemsSell ? sell : (Number(t.budget) || 0);
    return { net, sell, fee, profit, margin: sell ? Math.round((profit / sell) * 1000) / 10 : 0, perPerson: sell ? Math.round(sell / pax(t)) : 0, value, quoted: itemsSell > 0 };
  }
  const received = (t) => S().where('payments', (p) => p.tripId === t.id).reduce((a, p) => a + (Number(p.amount) || 0), 0);

  /** Client payment schedule: deposit on booking, balance N days before departure. */
  function schedule(t) {
    const st = S().state.settings;
    const m = money(t);
    const got = received(t);
    const depositAmt = Math.round(m.sell * (Number(st.depositPct) || 30) / 100);
    const depositDue = t.depositDue || (t.bookedAt ? t.bookedAt.slice(0, 10) : today());
    const balanceDue = t.balanceDue || S().addDays(t.start, -(Number(st.balanceDays) || 45));
    const outstanding = Math.max(0, m.sell - got);
    let next = null;
    if (isBooked(t) && t.stage !== 'completed' && outstanding > 0) {
      if (got < depositAmt) next = { kind: 'deposit', label: 'Deposit', amount: depositAmt - got, date: depositDue };
      else next = { kind: 'balance', label: 'Balance', amount: outstanding, date: balanceDue };
      next.overdue = next.date < today();
    }
    return { total: m.sell, received: got, outstanding, deposit: { amount: depositAmt, due: depositDue, paid: got >= depositAmt }, balance: { amount: Math.max(0, m.sell - depositAmt), due: balanceDue, paid: got >= m.sell && m.sell > 0 }, next };
  }

  /** Supplier payables: items with a net cost not yet paid. */
  function payables(days = 3650) {
    const out = [];
    const limit = S().daysFromNow(days);
    for (const t of S().state.trips) {
      if (!isBooked(t) || t.stage === 'completed') continue;
      for (const i of t.items) {
        if (i.paid || !(Number(i.net) > 0) || i.status === 'idea') continue;
        const due = i.payBy || S().addDays(t.start, -30);
        if (due <= limit) out.push({ trip: t, item: i, due, amount: Number(i.net), supplier: i.supplierId ? S().get('suppliers', i.supplierId) : null, overdue: due < today() });
      }
    }
    return out.sort((a, b) => (a.due < b.due ? -1 : 1));
  }

  // ---------- people ----------
  function passport(tv, trip) {
    if (!tv) return { tone: 'muted', label: 'Unknown traveler', ok: false };
    if (!tv.passportExpiry) return { tone: 'warn', label: 'Passport details missing', ok: false };
    const ref = trip ? trip.end : today();
    const monthsLeft = (new Date(tv.passportExpiry + 'T12:00:00') - new Date(ref + 'T12:00:00')) / (DAY * 30.4);
    if (tv.passportExpiry < ref) return { tone: 'bad', label: trip ? 'Passport expires before the trip ends' : 'Passport has expired', ok: false };
    if (!trip && monthsLeft < 6) return { tone: 'bad', label: `Passport expires ${U().date(tv.passportExpiry, { month: 'short', year: 'numeric' })}: renew before booking`, ok: false };
    if (monthsLeft < 6) return { tone: 'bad', label: `Passport has under 6 months left after return (expires ${U().date(tv.passportExpiry, { month: 'short', year: 'numeric' })})`, ok: false };
    if (!trip && monthsLeft < 9) return { tone: 'warn', label: `Passport expires ${U().date(tv.passportExpiry, { month: 'short', year: 'numeric' })}`, ok: true };
    return { tone: 'good', label: `Valid to ${U().date(tv.passportExpiry, { month: 'short', year: 'numeric' })}`, ok: true };
  }
  function nextBirthday(tv) {
    if (!tv.dob) return null;
    const now = new Date(); now.setHours(12, 0, 0, 0);
    const b = new Date(tv.dob + 'T12:00:00');
    let n = new Date(now.getFullYear(), b.getMonth(), b.getDate(), 12);
    if (n < now - DAY / 2) n = new Date(now.getFullYear() + 1, b.getMonth(), b.getDate(), 12);
    return Math.round((n - now) / DAY);
  }
  function travelerStats(tv) {
    const trips = S().where('trips', (t) => t.travelerIds.includes(tv.id) || t.leadId === tv.id);
    const booked = trips.filter(isBooked);
    const spend = booked.filter((t) => t.leadId === tv.id).reduce((a, t) => a + money(t).sell, 0);
    const next = trips.filter((t) => t.start >= today() && t.stage !== 'lost').sort((a, b) => (a.start < b.start ? -1 : 1))[0] || null;
    const last = booked.filter((t) => t.end < today()).sort((a, b) => (a.end > b.end ? -1 : 1))[0] || null;
    return { trips, booked, spend, next, last };
  }

  // ---------- readiness ----------
  const VISA_LABEL = { not_needed: 'Not needed', required: 'Required: not applied', applied: 'Applied: waiting', approved: 'Approved' };
  function readiness(t) {
    const checks = [];
    const add = (id, label, ok, detail, severity = 'warn', fix = null) => checks.push({ id, label, ok, detail, severity, fix });
    const dt = daysTo(t.start);
    const travelers = t.travelerIds.map((id) => S().get('travelers', id)).filter(Boolean);
    const ppBad = travelers.map((tv) => ({ tv, p: passport(tv, t) })).filter((x) => !x.p.ok);
    add('passports', 'Passports valid 6 months past return', !ppBad.length, ppBad.length ? ppBad.map((x) => `${x.tv.name}: ${x.p.label}`).join(' · ') : `${travelers.length} traveler${travelers.length === 1 ? '' : 's'} checked`, ppBad.some((x) => x.p.tone === 'bad') ? 'bad' : 'warn');
    const visaTodo = travelers.filter((tv) => !['not_needed', 'approved'].includes(t.visas[tv.id]));
    add('visas', 'Visas and entry permits sorted', !visaTodo.length, visaTodo.length ? visaTodo.map((tv) => `${tv.name}: ${VISA_LABEL[t.visas[tv.id]] || 'not checked yet'}`).join(' · ') : 'All travelers covered', dt != null && dt < 45 ? 'bad' : 'warn', 'visas');
    const unconfirmed = t.items.filter((i) => i.status !== 'confirmed');
    add('confirmed', 'Every booking confirmed', t.items.length > 0 && !unconfirmed.length, t.items.length ? (unconfirmed.length ? `${unconfirmed.length} still on hold or idea: ${unconfirmed.slice(0, 3).map((i) => i.title).join(', ')}` : `${t.items.length} bookings confirmed`) : 'No bookings yet', 'warn');
    const expiring = t.items.filter((i) => i.status === 'option' && i.optionExpires && daysTo(i.optionExpires) <= 3);
    add('holds', 'No holds about to expire', !expiring.length, expiring.length ? expiring.map((i) => `${i.title}: ${i.optionExpires < today() ? 'expired' : 'expires ' + U().dueLabel(i.optionExpires)}`).join(' · ') : 'Nothing expiring in the next 3 days', 'bad');
    const s = schedule(t);
    const payOk = !s.next || !s.next.overdue;
    add('client', 'Client payments on schedule', payOk && (t.stage !== 'ready' || s.outstanding === 0), s.outstanding ? `${U().money(s.received)} of ${U().money(s.total)} received${s.next ? ` · ${s.next.label.toLowerCase()} ${U().money(s.next.amount)} ${s.next.overdue ? 'overdue since' : 'due'} ${U().date(s.next.date)}` : ''}` : 'Paid in full', s.next && s.next.overdue ? 'bad' : 'warn');
    const late = t.items.filter((i) => !i.paid && Number(i.net) > 0 && i.status !== 'idea' && i.payBy && daysTo(i.payBy) <= 3);
    add('suppliers', 'Suppliers paid on time', !late.length, late.length ? late.map((i) => `${i.title}: ${U().money(i.net)} due ${U().dueLabel(i.payBy)}`).join(' · ') : 'No supplier payments due this week', late.some((i) => i.payBy < today()) ? 'bad' : 'warn');
    const insured = !!t.checklist.insurance || t.items.some((i) => i.type === 'insurance');
    add('insurance', 'Travel insurance in place', insured, insured ? 'Covered' : 'No policy recorded', 'warn', 'insurance');
    add('docs', 'Final documents sent', !!t.checklist.docsSent, t.checklist.docsSent ? 'Sent' : dt != null && dt <= 14 ? 'Due now: departure is ' + U().dueLabel(t.start) : 'Send 14 days before departure', dt != null && dt <= 14 ? 'bad' : 'info', 'docsSent');
    add('call', 'Pre-trip call done', !!t.checklist.preTripCall, t.checklist.preTripCall ? 'Done' : 'A short call a week before departure', dt != null && dt <= 7 ? 'warn' : 'info', 'preTripCall');
    const weight = { bad: 3, warn: 2, info: 1 };
    const total = checks.reduce((a, c) => a + weight[c.severity === 'info' ? 'info' : 'warn'], 0);
    const got = checks.reduce((a, c) => a + (c.ok ? weight[c.severity === 'info' ? 'info' : 'warn'] : 0), 0);
    const score = Math.round((got / total) * 100);
    const blocking = checks.filter((c) => !c.ok && c.severity === 'bad').length;
    const tone = blocking ? 'bad' : score >= 85 ? 'good' : 'warn';
    return { score, tone, checks, blocking, label: blocking ? `${blocking} blocker${blocking > 1 ? 's' : ''}` : score >= 85 ? 'On track' : 'In progress' };
  }

  /** One number for a pipeline card: responsiveness for open trips, readiness for booked ones. */
  function tripPulse(t) {
    if (isOpen(t)) {
      const quiet = daysSince(lastTouch(t));
      const limit = t.stage === 'inquiry' ? 1 : 5;
      const score = Math.max(5, Math.min(99, 95 - Math.max(0, quiet - limit) * (t.stage === 'inquiry' ? 30 : 9)));
      return { score, tone: score >= 70 ? 'good' : score >= 45 ? 'warn' : 'bad', note: quiet === 0 ? 'touched today' : `${quiet}d since contact`, title: t.stage === 'inquiry' ? 'Reply speed' : 'Follow-up' };
    }
    if (isUpcoming(t)) { const r = readiness(t); return { score: r.score, tone: r.tone, note: r.label, title: 'Readiness' }; }
    return null;
  }

  // ---------- ranked next actions ----------
  function nextActions(limit = 8) {
    const out = [];
    const st = S().state;
    const tv = (id) => S().get('travelers', id);
    for (const t of st.trips) {
      const lead = tv(t.leadId);
      const first = lead ? lead.name.split(' ')[0] : 'the client';
      const link = '#/trips/' + t.id;
      const dt = daysTo(t.start);
      if (t.stage === 'inquiry') {
        const q = daysSince(lastTouch(t));
        if (q >= 1) out.push({ weight: 60 + q * 15, icon: 'mail', tone: 'bad', title: `Reply to ${first}'s ${t.destination} inquiry`, detail: `Waiting ${q} day${q > 1 ? 's' : ''} · ${U().money(t.budget, { compact: true })} budget`, link, ai: `Draft a warm first reply to ${lead ? lead.name : 'the client'} about their ${t.destination} inquiry (trip ${t.id}). Ask the 3 most useful discovery questions and suggest a 20-minute call.` });
      }
      if (t.stage === 'proposal') {
        const q = daysSince(lastTouch(t));
        if (q >= 5) out.push({ weight: 30 + q * 3 + money(t).value / 2000, icon: 'mail', tone: 'warn', title: `Follow up on ${first}'s ${t.destination} proposal`, detail: `Sent ${q} days ago · ${U().money(money(t).value, { compact: true })}`, link, ai: `Draft a short, personal follow-up to ${lead ? lead.name : 'the client'} about the ${t.title} proposal (trip ${t.id}). Mention one highlight from the itinerary and any hold that is about to expire.` });
      }
      for (const i of t.items) {
        if (i.status === 'option' && i.optionExpires && daysTo(i.optionExpires) <= 3 && t.stage !== 'lost' && t.stage !== 'completed') {
          const n = daysTo(i.optionExpires);
          out.push({ weight: 120 - n * 15 + (Number(i.sell) || 0) / 500, icon: 'clock', tone: 'bad', title: `Hold ${n < 0 ? 'expired' : n === 0 ? 'expires today' : 'expires in ' + n + ' day' + (n > 1 ? 's' : '')}: ${i.title}`, detail: `${t.title} · confirm or release`, link });
        }
      }
      if (['inquiry', 'proposal', 'booked'].includes(t.stage)) {
        for (const o of (t.offers || []).filter((x) => x.status === 'watching')) {
          const last = o.checks && o.checks.length ? o.checks[o.checks.length - 1].at : (o.createdAt || '').slice(0, 10);
          const age = daysSince(last);
          if (age >= 4) out.push({ weight: 35 + age * 2 + (Number(o.price) || 0) / 1000, icon: o.kind === 'hotel' ? 'bed' : 'plane', tone: 'info', title: `Recheck price: ${o.title}`, detail: `${t.title} · ${U().money(o.price)} ${age} days ago`, link: '#/finder/' + t.id });
        }
      }
      if (isUpcoming(t)) {
        const s = schedule(t);
        if (s.next && daysTo(s.next.date) <= 7) out.push({ weight: (s.next.overdue ? 110 : 70) + s.next.amount / 1000, icon: 'wallet', tone: s.next.overdue ? 'bad' : 'warn', title: `${s.next.overdue ? 'Chase' : 'Collect'} ${first}'s ${s.next.label.toLowerCase()}: ${U().money(s.next.amount)}`, detail: `${t.title} · ${s.next.overdue ? 'overdue since ' + U().date(s.next.date) : 'due ' + U().dueLabel(s.next.date)}`, link, ai: `Draft a friendly, clear payment reminder to ${lead ? lead.name : 'the client'} for the ${s.next.label.toLowerCase()} of ${U().money(s.next.amount)} on ${t.title} (trip ${t.id}), due ${s.next.date}.` });
        for (const id of t.travelerIds) {
          const p = passport(tv(id), t);
          if (!p.ok && dt != null && dt < 200) out.push({ weight: 100 - Math.min(dt, 90) / 3, icon: 'passport', tone: p.tone === 'bad' ? 'bad' : 'warn', title: `${(tv(id) || {}).name || 'Traveler'}: ${p.label.split('(')[0].trim().toLowerCase()}`, detail: `${t.title} · departs ${U().dueLabel(t.start)}`, link: '#/travelers/' + id });
          const v = t.visas[id];
          if ((!v || v === 'required' || v === 'applied') && dt != null && dt < 60) out.push({ weight: 80 - dt / 2, icon: 'stamp', tone: dt < 30 ? 'bad' : 'warn', title: `Visa ${v === 'applied' ? 'pending' : 'not sorted'} for ${(tv(id) || {}).name || 'a traveler'}`, detail: `${t.destination} · departs ${U().dueLabel(t.start)}`, link });
        }
        if (!t.checklist.docsSent && dt != null && dt <= 14 && dt >= 0) out.push({ weight: 85 - dt, icon: 'doc', tone: 'warn', title: `Send final documents for ${t.title}`, detail: `Departs ${U().dueLabel(t.start)}`, link, ai: `Write the final pre-departure email for trip ${t.id} (${t.title}): a warm note, the day-by-day essentials, what to pack for the weather, and emergency contacts placeholder.` });
      }
      if (t.stage === 'completed' && !t.checklist.feedback && daysSince(t.end + 'T12:00:00') <= 14) out.push({ weight: 40, icon: 'heart', tone: 'good', title: `Welcome ${first} home`, detail: `${t.title} · back ${U().ago(t.end + 'T12:00:00')}`, link, ai: `Draft a welcome-home message to ${lead ? lead.name : 'the client'} after ${t.title} (trip ${t.id}): ask two specific questions about the highlights and invite a short review.` });
    }
    for (const p of payables(7)) out.push({ weight: (p.overdue ? 95 : 55) + p.amount / 2000, icon: 'coin', tone: p.overdue ? 'bad' : 'warn', title: `Pay ${p.supplier ? p.supplier.name : 'supplier'}: ${U().money(p.amount)}`, detail: `${p.item.title} · ${p.overdue ? 'overdue' : 'due ' + U().dueLabel(p.due)}`, link: '#/trips/' + p.trip.id });
    for (const tk of st.tasks.filter((x) => x.status !== 'done' && x.due && x.due <= today() && x.assigneeId === 'u_me')) out.push({ weight: 45, icon: 'checkSquare', taskId: tk.id, title: tk.title, detail: tk.due < today() ? 'Overdue task' : 'Due today', link: '#/tasks' });
    for (const tvl of st.travelers) { const n = nextBirthday(tvl); if (n != null && n <= 3) out.push({ weight: 25, icon: 'gift', tone: 'good', title: `${tvl.name}'s birthday ${n === 0 ? 'is today' : 'in ' + n + ' day' + (n > 1 ? 's' : '')}`, detail: 'A short note goes a long way', link: '#/travelers/' + tvl.id, ai: `Write a short, warm birthday note to ${tvl.name} from the agency. Reference their travel style (${tvl.tags.join(', ')}) and hint at a trip idea.` }); }
    const seen = new Set();
    return out.sort((a, b) => b.weight - a.weight).filter((a) => (seen.has(a.title) ? false : seen.add(a.title))).slice(0, limit);
  }

  // ---------- operations ----------
  function onRoad() {
    return S().where('trips', (t) => t.stage === 'traveling' || (isUpcoming(t) && t.start <= today() && t.end >= today())).map((t) => {
      const day = daysSince(t.start + 'T12:00:00') + 1;
      const todayItems = t.items.filter((i) => itemDate(t, i) === today() || (i.type === 'hotel' && i.nights && itemDate(t, i) <= today() && S().addDays(itemDate(t, i), i.nights) > today()));
      return { trip: t, day, of: nights(t) + 1, todayItems };
    });
  }
  function departures(days = 45) {
    const lim = S().daysFromNow(days);
    return S().where('trips', (t) => isUpcoming(t) && t.start >= today() && t.start <= lim).sort((a, b) => (a.start < b.start ? -1 : 1));
  }

  // ---------- reports ----------
  const monthKey = (d) => d.slice(0, 7);
  function salesByMonth(n = 6) {
    const out = [];
    const now = new Date();
    for (let i = n - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 15);
      const key = d.toISOString().slice(0, 7);
      const trips = S().where('trips', (t) => isBooked(t) && t.bookedAt && monthKey(t.bookedAt) === key);
      out.push({ label: d.toLocaleDateString(undefined, { month: 'short' }), key, sell: trips.reduce((a, t) => a + money(t).sell, 0), profit: trips.reduce((a, t) => a + money(t).profit, 0), count: trips.length });
    }
    return out;
  }
  function departuresByMonth(n = 6) {
    const out = [];
    const now = new Date();
    for (let i = 0; i < n; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() + i, 15);
      const key = d.toISOString().slice(0, 7);
      const trips = S().where('trips', (t) => t.stage !== 'lost' && monthKey(t.start) === key);
      out.push({ label: d.toLocaleDateString(undefined, { month: 'short' }), key, value: trips.filter(isBooked).reduce((a, t) => a + money(t).sell, 0), ghost: trips.reduce((a, t) => a + money(t).value * (isBooked(t) ? 1 : stageProb(t.stage) / 100), 0), count: trips.length });
    }
    return out;
  }
  function groupBy(keyFn) {
    const map = new Map();
    for (const t of S().state.trips.filter(isBooked)) {
      const k = keyFn(t);
      const m = money(t);
      const g = map.get(k) || { key: k, trips: 0, sell: 0, profit: 0, travelers: 0 };
      g.trips++; g.sell += m.sell; g.profit += m.profit; g.travelers += pax(t);
      map.set(k, g);
    }
    return [...map.values()].map((g) => Object.assign(g, { margin: g.sell ? Math.round((g.profit / g.sell) * 1000) / 10 : 0 })).sort((a, b) => b.profit - a.profit);
  }
  const byDestination = () => groupBy((t) => t.destination);
  const byAgent = () => groupBy((t) => t.ownerId);
  const bySource = () => groupBy((t) => t.source || 'other');
  function conversion() {
    const all = S().state.trips;
    const decided = all.filter((t) => isBooked(t) || t.stage === 'lost');
    const won = decided.filter(isBooked);
    const lead = won.filter((t) => t.bookedAt).map((t) => daysSince(t.bookedAt) - daysSince(t.start + 'T12:00:00'));
    return { rate: decided.length ? Math.round((won.length / decided.length) * 100) : 0, won: won.length, lost: decided.length - won.length, leadTime: lead.length ? Math.round(lead.reduce((a, b) => a + b, 0) / lead.length) : 0 };
  }
  function cashflow(weeks = 8) {
    const out = [];
    const st = S().state;
    for (let w = 0; w < weeks; w++) {
      const from = S().daysFromNow(w * 7), to = S().daysFromNow(w * 7 + 6);
      let inn = 0, outt = 0;
      for (const t of st.trips.filter(isUpcoming)) {
        const s = schedule(t);
        if (!s.next) continue;
        const d = s.next.overdue ? today() : s.next.date;
        if (d >= from && d <= to) inn += s.next.amount;
        if (s.next.kind === 'deposit' && s.balance.due >= from && s.balance.due <= to) inn += s.balance.amount;
      }
      for (const p of payables(w * 7 + 6)) { const d = p.overdue ? today() : p.due; if (d >= from && d <= to) outt += p.amount; }
      out.push({ label: w === 0 ? 'This wk' : U().date(from), in: inn, out: outt });
    }
    return out;
  }
  function kpis() {
    const st = S().state;
    const y = String(new Date().getFullYear());
    const ytd = st.trips.filter((t) => isBooked(t) && t.bookedAt && t.bookedAt.slice(0, 4) === y);
    const sales = ytd.reduce((a, t) => a + money(t).sell, 0);
    const profit = ytd.reduce((a, t) => a + money(t).profit, 0);
    const open = st.trips.filter(isOpen);
    const road = onRoad();
    const recv = st.trips.filter(isUpcoming).map(schedule);
    const pay30 = payables(30);
    return {
      sales, profit, margin: sales ? Math.round((profit / sales) * 1000) / 10 : 0, bookings: ytd.length,
      pipeline: open.reduce((a, t) => a + money(t).value, 0), weighted: open.reduce((a, t) => a + money(t).value * stageProb(t.stage) / 100, 0), openCount: open.length,
      onRoadTrips: road.length, onRoadTravelers: road.reduce((a, r) => a + pax(r.trip), 0),
      departing30: departures(30).length,
      receivable: recv.reduce((a, s) => a + s.outstanding, 0), overdue: recv.filter((s) => s.next && s.next.overdue).reduce((a, s) => a + s.next.amount, 0),
      payable30: pay30.reduce((a, p) => a + p.amount, 0),
      conversion: conversion().rate,
    };
  }

  function greeting() {
    const h = new Date().getHours();
    if (h < 5) return 'Still up';
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    if (h < 22) return 'Good evening';
    return 'Still up';
  }

  function brief() {
    const k = kpis();
    const acts = nextActions(3);
    const road = onRoad();
    const parts = [];
    if (road.length) parts.push(`**${k.onRoadTravelers} traveler${k.onRoadTravelers > 1 ? 's are' : ' is'} on the road** (${road.map((r) => `${r.trip.destination}, day ${r.day}`).join('; ')}).`);
    parts.push(`${k.departing30 ? `**${k.departing30} departure${k.departing30 > 1 ? 's' : ''}** in the next 30 days` : 'No departures in the next 30 days'} and **${k.openCount} open inquir${k.openCount === 1 ? 'y' : 'ies and proposals'}** worth ${U().money(k.pipeline, { compact: true })}.`);
    if (k.overdue) parts.push(`${U().money(k.overdue)} in client payments is overdue.`);
    if (acts.length) { const a = acts[0].title; parts.push(`If you do one thing: *${a.charAt(0).toLowerCase() + a.slice(1)}*.`); }
    return parts.join(' ');
  }

  /** Compact JSON the copilot reads at the start of each conversation. */
  function contextSnapshot() {
    const st = S().state;
    const tvName = (id) => (S().get('travelers', id) || {}).name;
    return {
      today: today(),
      agency: st.settings.companyName,
      currency: st.settings.currency,
      policy: { defaultMarkupPct: st.settings.markup, depositPct: st.settings.depositPct, balanceDueDaysBeforeDeparture: st.settings.balanceDays },
      kpis: kpis(),
      team: st.team.map((m) => ({ id: m.id, name: m.name, specialty: m.specialty })),
      trips: st.trips.filter((t) => t.stage !== 'completed' || daysSince(t.end + 'T12:00:00') < 30).map((t) => {
        const m = money(t); const s = schedule(t);
        return { id: t.id, title: t.title, destination: t.destination, stage: t.stage, start: t.start, end: t.end, travelers: t.travelerIds.map(tvName), pax: pax(t), owner: (S().get('team', t.ownerId) || {}).name, budget: t.budget, sell: m.sell, profit: m.profit, marginPct: m.margin, received: s.received, nextPayment: s.next, items: t.items.length, readiness: isUpcoming(t) ? readiness(t).score : undefined, notes: t.notes || undefined };
      }),
      travelers: st.travelers.slice(0, 60).map((v) => ({ id: v.id, name: v.name, status: v.status, tags: v.tags, passport: passport(v).label })),
      suppliers: st.suppliers.map((s) => ({ id: s.id, name: s.name, type: s.type, location: s.location, commissionPct: s.commission })),
      nextActions: nextActions(8).map((a) => `${a.title} (${a.detail})`),
      openTasks: st.tasks.filter((t) => t.status !== 'done').slice(0, 20).map((t) => ({ id: t.id, title: t.title, due: t.due, tripId: t.tripId })),
      docs: st.docs.map((d) => ({ id: d.id, title: d.title })),
    };
  }

  Nook.insights = { isOpen, isBooked, isUpcoming, stageProb, nights, pax, itemDate, lastTouch, daysSince, daysTo, money, received, schedule, payables, passport, nextBirthday, travelerStats, readiness, VISA_LABEL, tripPulse, nextActions, onRoad, departures, salesByMonth, departuresByMonth, byDestination, byAgent, bySource, conversion, cashflow, kpis, greeting, brief, contextSnapshot };
})();
