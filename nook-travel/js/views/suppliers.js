/* Nook Travel — Suppliers (hotels, airlines, ground handlers…) and the
 * trip calendar (who is where, departures, money and hold deadlines). */
(function () {
  const S = Nook.store, U = Nook.ui, I = Nook.insights;
  let sType = 'all';
  const typeName = (id) => (S.SUPPLIER_TYPES.find((x) => x[0] === id) || [id, id])[1];
  const TYPE_ICON = { hotel: 'bed', airline: 'plane', dmc: 'compass', activity: 'ticket', transfer: 'car', cruise: 'ship', insurance: 'shield' };
  const stars = (n) => `<span class="stars" aria-label="${n || 0} out of 5">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= (n || 0) ? 'on' : ''}">★</i>`).join('')}</span>`;

  /** Every itinerary item booked through a supplier, with its trip. */
  function bookingsOf(sid) {
    const out = [];
    for (const t of S.state.trips) for (const i of t.items) if (i.supplierId === sid) out.push({ trip: t, item: i });
    return out.sort((a, b) => (a.trip.start < b.trip.start ? 1 : -1));
  }
  function supplierStats(sid) {
    const b = bookingsOf(sid).filter((x) => I.isBooked(x.trip) && x.item.status !== 'idea');
    const y = String(new Date().getFullYear());
    const ytd = b.filter((x) => x.trip.start.slice(0, 4) === y);
    const owed = I.payables().filter((p) => p.item.supplierId === sid);
    const holds = bookingsOf(sid).filter((x) => x.item.status === 'option' && I.isOpen(x.trip) || (x.item.status === 'option' && I.isUpcoming(x.trip)));
    return { bookings: b.length, ytdNet: ytd.reduce((a, x) => a + x.item.net, 0), ytdEarned: ytd.reduce((a, x) => a + (x.item.sell - x.item.net), 0), owed: owed.reduce((a, p) => a + p.amount, 0), nextDue: owed[0] || null, holds, upcoming: b.filter((x) => I.isUpcoming(x.trip)).length };
  }

  Nook.views.suppliers = {
    render(id) {
      if (id) return page(id);
      const st = S.state;
      const list = st.suppliers.filter((s) => sType === 'all' || s.type === sType);
      const used = [...new Set(st.suppliers.map((s) => s.type))];
      const owedAll = I.payables(30).reduce((a, p) => a + p.amount, 0);
      const html = `
        <div class="page-head">
          <div><h1 class="display-sm">Suppliers</h1><p class="muted">${st.suppliers.length} partners · ${U.money(owedAll)} due to suppliers in the next 30 days</p></div>
          <button class="btn btn-primary" data-action="new-supplier">${U.icon('plus', 16)} Supplier</button>
        </div>
        <div class="toolbar">${U.seg('sup-type', [['all', 'All'], ...S.SUPPLIER_TYPES.filter(([k]) => used.includes(k))], sType)}</div>
        <div class="co-grid">${list.map((s) => {
          const x = supplierStats(s.id);
          return `<a class="card sup-card" href="#/suppliers/${s.id}">
            <div class="row gap-8"><span class="sup-ic">${U.icon(TYPE_ICON[s.type] || 'building', 18)}</span><div class="grow"><b>${U.esc(s.name)}</b><small class="muted">${U.esc(s.location || '')}</small></div>${stars(s.rating)}</div>
            <div class="sup-stats">
              <div><small class="muted">Commission</small><b>${s.commission || 0}%</b></div>
              <div><small class="muted">Upcoming</small><b>${x.upcoming}</b></div>
              <div><small class="muted">We owe</small><b class="${x.nextDue && x.nextDue.overdue ? 'tone-bad' : ''}">${x.owed ? U.money(x.owed, { compact: true }) : '—'}</b></div>
            </div>
            ${x.holds.length ? `<small class="tone-warn">${U.icon('clock', 12)} ${x.holds.length} hold${x.holds.length > 1 ? 's' : ''} open</small>` : x.nextDue ? `<small class="muted">Next payment ${U.dueLabel(x.nextDue.due)}</small>` : `<small class="muted">${U.esc(typeName(s.type))}</small>`}
          </a>`;
        }).join('') || U.empty('No suppliers yet', 'Add the hotels, airlines and guides you book with.')}</div>`;
      return { title: 'Suppliers', html };
    },
  };

  function page(id) {
    const s = S.get('suppliers', id);
    if (!s) return { title: 'Suppliers', html: U.empty('Supplier not found', '', '<a class="btn btn-soft" href="#/suppliers">Back</a>') };
    const x = supplierStats(s.id);
    const rows = bookingsOf(s.id);
    const html = `
      <a class="back" href="#/suppliers">${U.icon('arrowRight', 14, 'flip')} Suppliers</a>
      <div class="profile-head">
        <span class="sup-ic big">${U.icon(TYPE_ICON[s.type] || 'building', 26)}</span>
        <div class="grow"><h1 class="display-sm">${U.esc(s.name)}</h1><p class="muted">${U.esc(typeName(s.type))} · ${U.esc(s.location || '')}</p><div class="mt-8">${stars(s.rating)}</div></div>
        <div class="row gap-8 wrap">
          ${s.email ? `<a class="btn btn-ghost" href="mailto:${U.esc(s.email)}">${U.icon('mail', 16)} Email</a>` : ''}
          <button class="btn btn-ghost" data-action="edit-supplier" data-id="${s.id}">${U.icon('edit', 16)} Edit</button>
          <button class="btn btn-soft" data-action="ask-ai" data-q="${U.esc(`Review our relationship with supplier ${s.id} (${s.name}): open holds, what we owe and when, and upcoming bookings. Then draft a short email to them covering anything that needs confirming.`)}">${U.icon('sparkle', 16)} Brief me</button>
        </div>
      </div>
      <section class="tiles">
        <div class="tile"><div class="tile-label">Booked this year (net)</div><div class="tile-value">${U.money(x.ytdNet, { compact: true })}</div><div class="tile-sub">${x.bookings} booking${x.bookings === 1 ? '' : 's'} all time</div></div>
        <div class="tile"><div class="tile-label">Our margin this year</div><div class="tile-value">${U.money(x.ytdEarned, { compact: true })}</div><div class="tile-sub">${s.commission || 0}% contracted commission</div></div>
        <div class="tile"><div class="tile-label">We owe</div><div class="tile-value ${x.nextDue && x.nextDue.overdue ? 'tone-bad' : ''}">${U.money(x.owed, { compact: true })}</div><div class="tile-sub">${x.nextDue ? 'next ' + U.dueLabel(x.nextDue.due) : 'all settled'}</div></div>
        <div class="tile"><div class="tile-label">Open holds</div><div class="tile-value">${x.holds.length}</div><div class="tile-sub">${x.holds.length ? 'first expires ' + U.dueLabel(x.holds.map((h) => h.item.optionExpires).filter(Boolean).sort()[0]) : 'none waiting'}</div></div>
      </section>
      <div class="grid-room">
        <div class="card flush">
          <div class="card-head pad"><h2>Bookings</h2></div>
          ${rows.length ? `<div class="table-wrap"><table class="table">
            <thead><tr><th>Trip</th><th class="hide-sm">Item</th><th>Status</th><th class="num">Net</th><th class="hide-sm">Payment</th></tr></thead>
            <tbody>${rows.map(({ trip, item }) => `<tr data-href="#/trips/${trip.id}" tabindex="0"><td><b>${U.esc(trip.title)}</b><small class="muted block">${U.date(trip.start, { month: 'short', day: 'numeric', year: 'numeric' })}</small></td><td class="hide-sm">${U.esc(item.title)}</td><td><span class="chip chip-sm ${item.status === 'confirmed' ? 'chip-good' : item.status === 'option' ? 'chip-warn' : ''}">${item.status === 'option' ? 'hold' : item.status}</span></td><td class="num">${U.money(item.net)}</td><td class="hide-sm">${item.paid ? '<span class="tone-good small">paid</span>' : item.status === 'idea' ? '<span class="muted small">—</span>' : `<span class="small ${item.payBy && item.payBy < S.daysFromNow(0) ? 'tone-bad' : ''}">${item.payBy ? 'due ' + U.dueLabel(item.payBy) : 'no date'}</span>`}</td></tr>`).join('')}</tbody></table></div>` : `<div class="pad">${U.empty('No bookings yet', 'Pick this supplier on an itinerary item.')}</div>`}
        </div>
        <div class="stack">
          <div class="card"><div class="card-head"><h2>Contact & terms</h2></div>
            <div class="kv-list">
              <div class="kv"><span>Email</span><b>${s.email ? `<a href="mailto:${U.esc(s.email)}">${U.esc(s.email)}</a>` : '—'}</b></div>
              <div class="kv"><span>Phone</span><b>${U.esc(s.phone || '—')}</b></div>
              <div class="kv"><span>Commission</span><b>${s.commission || 0}%</b></div>
            </div>
          </div>
          <div class="card"><div class="card-head"><h2>Notes</h2></div><p class="notes">${U.esc(s.notes || 'Payment terms, contacts, the room that always gets upgraded…')}</p></div>
        </div>
      </div>`;
    return { title: `<a href="#/suppliers">Suppliers</a> <span class="sep">/</span> ${U.esc(s.name)}`, plainTitle: s.name, html };
  }
  Nook.views.suppliers.mount = (root) => Nook.rowLinks && Nook.rowLinks(root);

  function supplierForm(s = {}) {
    return `
      ${U.field('Name', U.input('name', s.name || '', 'text', 'required'))}
      <div class="form-2">${U.field('Type', U.select('type', S.SUPPLIER_TYPES, s.type || 'hotel'))}${U.field('Location', U.input('location', s.location || '', 'text', 'placeholder="City, country"'))}</div>
      <div class="form-2">${U.field('Email', U.input('email', s.email || '', 'email'))}${U.field('Phone', U.input('phone', s.phone || '', 'tel'))}</div>
      <div class="form-2">${U.field('Commission %', U.input('commission', s.commission != null ? s.commission : 10, 'number', 'min="0" max="60" step="0.5"'), 'Used to fill the client price when you only enter a net cost. 0 = net rates.')}${U.field('Rating', U.select('rating', [[5, '★★★★★'], [4, '★★★★'], [3, '★★★'], [2, '★★'], [1, '★']], s.rating || 4))}</div>
      ${U.field('Notes', U.textarea('notes', s.notes || '', 'placeholder="Payment terms, release policy, best contact"'))}`;
  }
  const clean = (v) => ({ name: v.name.trim(), type: v.type, location: v.location.trim(), email: v.email.trim(), phone: v.phone.trim(), commission: Math.max(0, +v.commission || 0), rating: +v.rating || 0, notes: v.notes });

  Object.assign(Nook.actions, {
    'sup-type': (el) => { sType = el.dataset.v; Nook.render(); },
    'new-supplier': () => U.modal({ title: 'New supplier', body: supplierForm(), submitLabel: 'Add supplier', onSubmit: (v) => { const r = S.add('suppliers', clean(v)); U.toast('Supplier added', { undo: true }); location.hash = '#/suppliers/' + r.id; } }),
    'edit-supplier': (el) => {
      const s = S.get('suppliers', el.dataset.id);
      U.modal({ title: 'Edit supplier', body: supplierForm(s), onSubmit: (v) => { S.update('suppliers', s.id, clean(v)); U.toast('Saved', { undo: true }); }, danger: { label: 'Delete', onClick: () => { S.remove('suppliers', s.id); location.hash = '#/suppliers'; U.toast('Supplier deleted', { undo: true }); } } });
    },
  });

  // ---------- Calendar ----------
  let cursor = null; // 'YYYY-MM'
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  function markers(from, to) {
    const m = {};
    const add = (d, kind, label, link) => { if (d < from || d > to) return; (m[d] = m[d] || []).push({ kind, label, link }); };
    for (const t of S.state.trips) {
      if (I.isUpcoming(t)) { const s = I.schedule(t); if (s.next) add(s.next.date, 'in', `${s.next.label} ${U.money(s.next.amount)} · ${t.title}`, '#/trips/' + t.id); }
      for (const i of t.items) {
        if (i.status === 'option' && i.optionExpires && t.stage !== 'lost') add(i.optionExpires, 'hold', `Hold expires: ${i.title}`, '#/trips/' + t.id);
        if (!i.paid && i.payBy && i.status !== 'idea' && I.isBooked(t) && t.stage !== 'completed') add(i.payBy, 'out', `Pay ${U.money(i.net)}: ${i.title}`, '#/trips/' + t.id);
      }
    }
    for (const v of S.state.travelers) if (v.dob) { const y = from.slice(0, 4); for (const yy of [y, String(+y + 1)]) add(yy + v.dob.slice(4), 'bday', `${v.name}'s birthday`, '#/travelers/' + v.id); }
    return m;
  }

  Nook.views.calendar = {
    render() {
      const now = new Date();
      if (!cursor) cursor = ymd(now).slice(0, 7);
      const [cy, cm] = cursor.split('-').map(Number);
      const first = new Date(cy, cm - 1, 1, 12);
      const startOffset = (first.getDay() + 6) % 7; // Monday first
      const gridStart = new Date(cy, cm - 1, 1 - startOffset, 12);
      const lastDay = new Date(cy, cm, 0, 12).getDate();
      const weeks = Math.ceil((startOffset + lastDay) / 7);
      const gridEnd = new Date(gridStart); gridEnd.setDate(gridEnd.getDate() + weeks * 7 - 1);
      const from = ymd(gridStart), to = ymd(gridEnd);
      const trips = S.where('trips', (t) => t.stage !== 'lost' && t.start <= to && t.end >= from).sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : I.nights(b) - I.nights(a)));
      const mk = markers(from, to);
      const todayStr = ymd(now);
      const dows = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      let weeksHTML = '';
      for (let w = 0; w < weeks; w++) {
        const ws = new Date(gridStart); ws.setDate(ws.getDate() + w * 7);
        const days = [...Array(7)].map((_, i) => { const d = new Date(ws); d.setDate(d.getDate() + i); return ymd(d); });
        const we = days[6];
        const lanes = [];
        const bars = [];
        for (const t of trips.filter((x) => x.start <= we && x.end >= days[0])) {
          const s = Math.max(0, days.indexOf(t.start) >= 0 ? days.indexOf(t.start) : 0);
          const e = days.indexOf(t.end) >= 0 ? days.indexOf(t.end) : 6;
          let lane = lanes.findIndex((end) => end < s);
          if (lane < 0) { lane = lanes.length; lanes.push(e); } else lanes[lane] = e;
          if (lane > 3) continue;
          bars.push(`<a class="cal-bar st-${t.stage} ${t.start < days[0] ? 'cont-l' : ''} ${t.end > we ? 'cont-r' : ''}" href="#/trips/${t.id}" style="grid-column:${s + 1} / ${e + 2};grid-row:${lane + 2}" title="${U.esc(`${t.title} · ${U.date(t.start)} – ${U.date(t.end)} · ${S.stageName(t.stage)}`)}">${t.start >= days[0] || s === 0 ? `${U.icon(t.stage === 'traveling' ? 'plane' : 'suitcase', 11)} ${U.esc(t.destination)} <span class="cal-who">${U.esc(((S.get('travelers', t.leadId) || {}).name || '').split(' ')[0])}</span>` : ''}</a>`);
        }
        const hidden = trips.filter((x) => x.start <= we && x.end >= days[0]).length - bars.length;
        weeksHTML += `<div class="cal-week" style="--lanes:${Math.min(4, Math.max(1, lanes.length))}">
          ${days.map((d, i) => `<div class="cal-day ${d.slice(0, 7) !== cursor ? 'out' : ''} ${d === todayStr ? 'today' : ''}" style="grid-column:${i + 1};grid-row:1 / span ${Math.min(4, Math.max(1, lanes.length)) + 2}"><span class="cal-n">${+d.slice(8)}</span>${(mk[d] || []).length ? `<span class="cal-marks">${mk[d].slice(0, 4).map((x) => `<a href="${x.link}" class="cal-mark mk-${x.kind}" title="${U.esc(x.label)}" aria-label="${U.esc(x.label)}"></a>`).join('')}</span>` : ''}</div>`).join('')}
          ${bars.join('')}
          ${hidden > 0 ? `<span class="cal-more" style="grid-column:7;grid-row:6">+${hidden}</span>` : ''}
        </div>`;
      }
      const monthLabel = first.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
      const monthDeps = S.where('trips', (t) => t.stage !== 'lost' && t.start.slice(0, 7) === cursor).sort((a, b) => (a.start < b.start ? -1 : 1));
      const monthRets = S.where('trips', (t) => t.stage !== 'lost' && t.end.slice(0, 7) === cursor && I.isBooked(t)).sort((a, b) => (a.end < b.end ? -1 : 1));
      const monthMarks = Object.entries(mk).filter(([d]) => d.slice(0, 7) === cursor).sort().flatMap(([d, xs]) => xs.map((x) => Object.assign({ d }, x))).filter((x) => x.kind !== 'bday' || true);
      const html = `
        <div class="page-head">
          <div><h1 class="display-sm">${U.esc(monthLabel)}</h1><p class="muted">${monthDeps.length} departure${monthDeps.length === 1 ? '' : 's'} · ${monthRets.length} return${monthRets.length === 1 ? '' : 's'}</p></div>
          <div class="row gap-8">
            <button class="icon-btn" data-action="cal-move" data-v="-1" aria-label="Previous month">${U.icon('chevronLeft', 18)}</button>
            <button class="btn btn-ghost btn-sm" data-action="cal-move" data-v="0">Today</button>
            <button class="icon-btn" data-action="cal-move" data-v="1" aria-label="Next month">${U.icon('chevron', 18)}</button>
          </div>
        </div>
        <div class="card cal-card">
          <div class="cal-legend">
            ${['inquiry', 'proposal', 'booked', 'ready', 'traveling', 'completed'].map((s) => `<span><i class="lg-bar st-${s}"></i>${S.stageName(s)}</span>`).join('')}
            <span><i class="cal-mark mk-in"></i>Client payment due</span><span><i class="cal-mark mk-out"></i>Supplier payment</span><span><i class="cal-mark mk-hold"></i>Hold expires</span><span><i class="cal-mark mk-bday"></i>Birthday</span>
          </div>
          <div class="cal-scroll"><div class="cal">
            <div class="cal-dows">${dows.map((d) => `<span>${d}</span>`).join('')}</div>
            ${weeksHTML}
          </div></div>
        </div>
        <div class="grid-2 mt-16">
          <div class="card"><div class="card-head"><h2>${U.icon('plane', 18)} Departures & returns</h2></div>
            ${monthDeps.length + monthRets.length ? `<ul class="dep-list">${[...monthDeps.map((t) => ({ t, d: t.start, k: 'Departs' })), ...monthRets.map((t) => ({ t, d: t.end, k: 'Home' }))].sort((a, b) => (a.d < b.d ? -1 : 1)).map(({ t, d, k }) => `<li><a class="dep-row" href="#/trips/${t.id}"><span class="dep-date"><b>${U.date(d, { day: 'numeric' })}</b><small>${U.date(d, { month: 'short' })}</small></span><span class="grow"><b>${U.esc(t.title)}</b><small class="muted">${k} · ${U.esc(S.stageName(t.stage))} · ${I.pax(t)} pax</small></span></a></li>`).join('')}</ul>` : U.empty('A quiet month', 'No departures or returns.')}
          </div>
          <div class="card"><div class="card-head"><h2>${U.icon('clock', 18)} Deadlines</h2></div>
            ${monthMarks.length ? `<ul class="deadline-list">${monthMarks.map((x) => `<li><span class="cal-mark mk-${x.kind}"></span><a href="${x.link}" class="grow">${U.esc(x.label)}</a><span class="muted small">${U.date(x.d)}</span></li>`).join('')}</ul>` : U.empty('Nothing due', 'No payments, holds or birthdays this month.')}
          </div>
        </div>`;
      return { title: 'Calendar', html };
    },
  };
  Nook.actions['cal-move'] = (el) => {
    const v = +el.dataset.v;
    if (!v) cursor = ymd(new Date()).slice(0, 7);
    else { const [y, m] = cursor.split('-').map(Number); const d = new Date(y, m - 1 + v, 1, 12); cursor = ymd(d).slice(0, 7); }
    Nook.render();
  };
})();
