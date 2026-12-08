/* Nook Travel — Trips: the pipeline board and the trip room
 * (itinerary builder, money, readiness, client proposal, activity). */
(function () {
  const S = Nook.store, U = Nook.ui, I = Nook.insights, C = Nook.charts;
  let ownerFilter = 'all';
  let showClosed = false;
  const tabs = {}; // trip id -> active tab

  const tvName = (id) => (S.get('travelers', id) || {}).name || '';
  const supName = (id) => (id ? (S.get('suppliers', id) || {}).name || '' : '');
  const STAGE_TONE = { inquiry: 'muted', proposal: 'sky', booked: 'honey', ready: 'sage', traveling: 'clay', completed: 'plum', lost: 'muted' };
  Nook.STAGE_TONE = STAGE_TONE;

  // ---------- board ----------
  function card(t) {
    const m = I.money(t);
    const p = I.tripPulse(t);
    const owner = S.get('team', t.ownerId);
    const dt = I.daysTo(t.start);
    return `<a class="deal-card trip-card" href="#/trips/${t.id}" draggable="true" data-id="${t.id}">
      <div class="deal-top"><span class="deal-co">${U.icon('map', 12)} ${U.esc(t.destination)}</span>${p ? `<span class="health h-${p.tone}" title="${U.esc(p.title + ': ' + p.note)}">${p.score}</span>` : ''}</div>
      <div class="deal-title">${U.esc(t.title)}</div>
      <div class="deal-meta"><b>${U.money(m.value, { compact: true })}${m.quoted ? '' : '<small class="muted"> budget</small>'}</b><span>${U.icon('calendar', 12)} ${U.date(t.start)}${dt != null && dt >= 0 && dt <= 60 && t.stage !== 'traveling' ? ` · ${dt}d` : ''}</span></div>
      <div class="deal-foot">${owner ? U.avatar(owner.name, owner.color, 'xs') : ''}<span class="muted small lead">${U.esc((tvName(t.leadId) || '—').split(' ')[0])}${I.pax(t) > 1 ? ` +${I.pax(t) - 1}` : ''}</span><span class="small right ${p ? 'tone-' + (p.tone === 'good' ? 'muted' : p.tone) : 'muted'}">${p ? U.esc(p.note.replace(' since contact', ' ago').replace('touched today', 'today')) : t.stage === 'completed' ? 'home ' + U.ago(t.end + 'T12:00:00') : ''}</span></div>
    </a>`;
  }

  function board() {
    const st = S.state;
    const trips = st.trips.filter((t) => ownerFilter === 'all' || t.ownerId === ownerFilter);
    const col = (s, slim) => {
      let ts = trips.filter((t) => t.stage === s.id).sort((a, b) => (a.start < b.start ? -1 : 1));
      if (s.id === 'completed') ts = ts.reverse();
      const total = ts.reduce((a, t) => a + I.money(t).value, 0);
      const hide = slim && !showClosed;
      return `<div class="col ${slim ? 'col-closed' : ''}" data-stage="${s.id}">
        <div class="col-head"><span><i class="stage-dot sd-${STAGE_TONE[s.id]}"></i>${s.name}</span><span class="muted small">${ts.length} · ${U.money(total, { compact: true })}</span></div>
        <div class="col-body" data-drop="${s.id}">${hide ? `<div class="col-empty">${s.id === 'completed' ? 'Trips land here when travelers are home' : 'Drop here to mark lost'}</div>` : ts.map(card).join('') || '<div class="col-empty">Drop a trip here</div>'}</div>
        ${s.id === 'inquiry' ? `<button class="col-add" data-action="intake">${U.icon('inbox', 14)} Paste an inquiry</button>` : ''}
      </div>`;
    };
    const main = S.STAGES.filter((s) => !['completed', 'lost'].includes(s.id)).map((s) => col(s, false));
    const closed = S.STAGES.filter((s) => ['completed', 'lost'].includes(s.id)).map((s) => col(s, true));
    return `<div class="board board-trips ${showClosed ? 'show-closed' : ''}">${main.join('')}<div class="col-stack">${closed.join('')}</div></div>`;
  }

  Nook.views.trips = {
    render(id) {
      if (id) return tripRoom(id);
      const st = S.state;
      const k = I.kpis();
      const html = `
        <div class="page-head">
          <div><h1 class="display-sm">Trips</h1><p class="muted">${k.openCount} open · ${U.money(k.pipeline)} in play · ${U.money(k.weighted)} weighted · ${k.departing30} departing in 30 days</p></div>
          <div class="row gap-8 wrap">
            ${U.seg('trip-owner', [['all', 'Everyone'], ...st.team.map((t) => [t.id, t.name.split(' ')[0]])], ownerFilter)}
            <label class="switch"><input type="checkbox" data-toggle="trip-closed" ${showClosed ? 'checked' : ''}><span></span>Show past</label>
            <button class="btn btn-soft" data-action="ask-ai" data-q="Review my open trips. Which inquiries and proposals are at risk of going cold, which holds expire soon, and what exactly should we do about each this week?">${U.icon('sparkle', 16)} Review with AI</button>
            <button class="btn btn-primary" data-action="new-trip">${U.icon('plus', 16)} Trip</button>
          </div>
        </div>
        ${board()}`;
      return { title: 'Trips', html };
    },
    mount(root, id) {
      if (id) return mountRoom(root, id);
      let dragId = null;
      root.querySelectorAll('.trip-card').forEach((c) => {
        c.addEventListener('dragstart', (e) => { dragId = c.dataset.id; c.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', dragId); });
        c.addEventListener('dragend', () => { c.classList.remove('dragging'); root.querySelectorAll('.col-body').forEach((b) => b.classList.remove('over')); });
      });
      root.querySelectorAll('[data-drop]').forEach((zone) => {
        zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('over'); });
        zone.addEventListener('dragleave', () => zone.classList.remove('over'));
        zone.addEventListener('drop', (e) => {
          e.preventDefault();
          const t = S.get('trips', dragId || e.dataTransfer.getData('text/plain'));
          if (t) moveStage(t, zone.dataset.drop);
        });
      });
      root.querySelectorAll('[data-toggle="trip-closed"]').forEach((cb) => cb.addEventListener('change', () => { showClosed = cb.checked; Nook.render(); }));
    },
  };

  function moveStage(t, stage) {
    if (!t || t.stage === stage) return;
    S.update('trips', t.id, { stage });
    if (stage === 'booked') { U.toast(`${t.title} is booked. Paperwork tasks are on their way.`, { undo: true, ms: 4500 }); confetti(); }
    else U.toast(`Moved to ${S.stageName(stage)}`, { undo: true });
  }

  // ---------- trip room ----------
  const TABS = [['itinerary', 'Itinerary'], ['deals', 'Deals'], ['money', 'Money'], ['ready', 'Readiness'], ['proposal', 'Proposal'], ['activity', 'Activity']];

  function tripRoom(id) {
    const t = S.get('trips', id);
    if (!t) return { title: 'Trips', html: U.empty('Trip not found', 'It may have been deleted.', '<a class="btn btn-soft" href="#/trips">Back to trips</a>') };
    const tab = tabs[id] || (I.isOpen(t) ? 'itinerary' : I.isUpcoming(t) ? 'ready' : 'itinerary');
    const m = I.money(t);
    const r = I.readiness(t);
    const s = I.schedule(t);
    const owner = S.get('team', t.ownerId);
    const stageIdx = S.STAGES.findIndex((x) => x.id === t.stage);
    const tasks = S.where('tasks', (x) => x.tripId === t.id);
    const counts = { itinerary: t.items.length, ready: r.checks.filter((c) => !c.ok).length, activity: S.where('activities', (a) => a.refId === t.id).length, deals: (t.offers || []).filter((o) => o.status === 'watching').length };
    const body = { itinerary: itineraryTab, deals: dealsTab, money: moneyTab, ready: readyTab, proposal: proposalTab, activity: activityTab }[tab](t);
    const html = `
      <a class="back" href="#/trips">${U.icon('arrowRight', 14, 'flip')} Trips</a>
      <div class="page-head">
        <div><p class="eyebrow">${U.esc(t.destination)} · ${U.esc(t.tripType || 'trip')}</p><h1 class="display-sm">${U.esc(t.title)}</h1>
          <p class="muted">${U.date(t.start, { weekday: 'short', month: 'short', day: 'numeric' })} → ${U.date(t.end, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })} · ${I.nights(t)} nights · ${t.adults || 0} adult${t.adults === 1 ? '' : 's'}${t.children ? ` + ${t.children} child${t.children > 1 ? 'ren' : ''}` : ''} · ${U.esc(owner ? owner.name : '—')}</p></div>
        <div class="row gap-8 wrap">
          <button class="btn btn-ghost" data-action="edit-trip" data-id="${t.id}">${U.icon('edit', 16)} Edit</button>
          <button class="btn btn-ghost" data-action="dup-trip" data-id="${t.id}" title="Copy this itinerary to a new trip">${U.icon('copy', 16)} Duplicate</button>
          <button class="btn btn-soft" data-action="ask-ai" data-q="${U.esc(`Look at trip ${t.id} ("${t.title}"). In 3 bullets: where it stands, the biggest risk, and the single best next step. Then draft the message for that step.`)}">${U.icon('sparkle', 16)} Next step with AI</button>
        </div>
      </div>
      <div class="stepper">${S.STAGES.filter((x) => x.id !== 'lost').map((x, i) => `<button class="step ${x.id === t.stage ? 'on' : ''} ${i < stageIdx && t.stage !== 'lost' ? 'past' : ''}" data-action="trip-stage" data-id="${t.id}" data-stage="${x.id}">${x.name}</button>`).join('')}<button class="step step-lost ${t.stage === 'lost' ? 'on' : ''}" data-action="trip-stage" data-id="${t.id}" data-stage="lost">Lost</button></div>
      <div class="grid-room">
        <div class="stack">
          <div class="tabs" role="tablist">${TABS.map(([k, l]) => `<button class="tab ${tab === k ? 'on' : ''}" role="tab" aria-selected="${tab === k}" data-action="trip-tab" data-id="${t.id}" data-v="${k}">${l}${counts[k] ? `<span class="tab-n">${counts[k]}</span>` : ''}</button>`).join('')}</div>
          ${body}
        </div>
        <div class="stack">
          <div class="card">
            <div class="money-mini">
              <div><small class="muted">Client price</small><b>${U.money(m.sell || m.value)}</b><small class="muted">${m.sell ? U.money(m.perPerson) + ' per person' : 'budget, not yet quoted'}</small></div>
              <div><small class="muted">Gross profit</small><b class="${m.margin < 10 && m.sell ? 'tone-bad' : ''}">${U.money(m.profit)}</b><small class="muted">${m.margin}% margin</small></div>
            </div>
            ${I.isBooked(t) ? `<div class="pay-bar mt-12"><span style="width:${s.total ? Math.min(100, Math.round((s.received / s.total) * 100)) : 0}%"></span></div><p class="small muted mt-8">${U.money(s.received)} of ${U.money(s.total)} received${s.next ? ` · <span class="${s.next.overdue ? 'tone-bad' : ''}">${s.next.label.toLowerCase()} ${U.money(s.next.amount)} ${s.next.overdue ? 'overdue' : 'due ' + U.dueLabel(s.next.date)}</span>` : ''}</p>` : ''}
          </div>
          ${I.isUpcoming(t) || t.stage === 'proposal' ? `<div class="card health-card">
            <div class="row gap-12">${C.ring(r.score, 64, 'Readiness ' + r.score + '%')}<div><div class="health-score">${r.score}<small>%</small></div><span class="chip chip-${r.tone}">${r.label}</span></div></div>
            <ul class="reasons">${r.checks.filter((c) => !c.ok).slice(0, 4).map((c) => `<li>${U.esc(c.label)}</li>`).join('') || '<li>Every check passed</li>'}</ul>
            ${tab !== 'ready' ? `<button class="link mt-8" data-action="trip-tab" data-id="${t.id}" data-v="ready">Open checklist ${U.icon('arrowRight', 13)}</button>` : ''}
          </div>` : ''}
          <div class="card">
            <div class="card-head"><h2>Travelers</h2><button class="link" data-action="trip-add-traveler" data-id="${t.id}">${U.icon('plus', 14)} Add</button></div>
            ${t.travelerIds.map((tid) => { const v = S.get('travelers', tid); if (!v) return ''; const p = I.passport(v, t); return `<div class="person-row-wrap"><a class="person-row" href="#/travelers/${v.id}">${U.avatar(v.name, v.color)}<div><b>${U.esc(v.name)}${t.leadId === v.id ? ' <span class="chip chip-sm">lead</span>' : ''}</b><small class="tone-${p.tone}">${U.icon('passport', 11)} ${U.esc(p.label)}</small></div></a>${t.leadId !== v.id ? `<button class="icon-btn" data-action="trip-remove-traveler" data-id="${t.id}" data-tv="${v.id}" aria-label="Remove ${U.esc(v.name)} from trip">${U.icon('x', 14)}</button>` : ''}</div>`; }).join('') || '<p class="muted small">No travelers linked yet.</p>'}
            ${I.pax(t) > t.travelerIds.length ? `<p class="muted small mt-8">${I.pax(t) - t.travelerIds.length} more in the party without a profile.</p>` : ''}
          </div>
          <div class="card">
            <div class="card-head"><h2>Next steps</h2><button class="link" data-action="new-task" data-trip="${t.id}">${U.icon('plus', 14)} Add</button></div>
            ${tasks.length ? `<ul class="task-mini">${tasks.map((x) => `<li><button class="check ${x.status === 'done' ? 'on' : ''}" data-action="task-done" data-id="${x.id}" aria-label="Toggle ${U.esc(x.title)}">${U.icon('check', 12)}</button><span class="grow ${x.status === 'done' ? 'strike' : ''}">${U.esc(x.title)}</span><span class="due ${x.status !== 'done' && x.due && x.due < S.daysFromNow(0) ? 'late' : ''}">${U.dueLabel(x.due)}</span></li>`).join('')}</ul>` : '<p class="muted small">No next step yet. Trips without one tend to drift.</p>'}
          </div>
          <div class="card"><div class="card-head"><h2>Notes</h2></div><p class="notes">${U.esc(t.notes || 'No notes yet.')}</p></div>
        </div>
      </div>`;
    return { title: `<a href="#/trips">Trips</a> <span class="sep">/</span> ${U.esc(t.title)}`, plainTitle: t.title, html };
  }

  // ---------- itinerary tab ----------
  function itemRow(t, i) {
    const ty = S.itemType(i.type);
    const sup = supName(i.supplierId);
    const exp = i.status === 'option' && i.optionExpires ? I.daysTo(i.optionExpires) : null;
    return `<li class="it-row it-${i.type}">
      <span class="it-ic">${U.icon(ty.icon, 16)}</span>
      <div class="grow it-main">
        <button class="it-title" data-action="edit-item" data-trip="${t.id}" data-id="${i.id}">${U.esc(i.title)}</button>
        <small class="muted">${[sup, i.nights ? `${i.nights} night${i.nights > 1 ? 's' : ''}` : '', i.detail, i.ref ? 'Ref ' + i.ref : ''].filter(Boolean).map(U.esc).join(' · ') || ty.name}</small>
      </div>
      <span class="it-status">${i.status === 'confirmed' ? `<span class="chip chip-sm chip-good">${U.icon('check', 11)} Confirmed</span>` : i.status === 'option' ? `<span class="chip chip-sm ${exp != null && exp <= 3 ? 'chip-bad' : 'chip-warn'}" title="Hold expires ${U.esc(i.optionExpires || 'date not set')}">${U.icon('clock', 11)} Hold${exp != null ? ' · ' + (exp < 0 ? 'expired' : exp === 0 ? 'today' : exp + 'd') : ''}</span>` : '<span class="chip chip-sm">Idea</span>'}</span>
      <span class="it-price"><b>${U.money(i.sell)}</b><small class="muted">${i.sell ? Math.round(((i.sell - i.net) / i.sell) * 100) + '% margin' : ''}</small></span>
    </li>`;
  }

  function dealsTab(t) {
    const D = Nook.deals;
    const p = D.fromTrip(t);
    const f = D.flight(p), h = D.stay(p);
    const fit = D.fit({ budget: p.budget, markup: p.markup, tripType: p.tripType, flight: f, stay: h });
    const tone = { fits: 'good', tight: 'warn', over: 'bad' };
    return `
      <div class="card">
        <div class="card-head"><h2>${U.icon('radar', 18)} Flights & stays</h2><a class="btn btn-primary btn-sm" href="#/finder/${t.id}">${U.icon('search', 14)} Open deal finder</a></div>
        <div class="deal-sum">
          <div><small>Flights${f.ok ? ` · ${U.esc(f.from.code)} → ${U.esc(f.to.code)}` : ''}</small><b>${f.ok ? '≈ ' + U.money(f.total.typical) : '—'}</b><span class="muted small">${f.ok ? `${U.esc(f.cabinName)}, ${f.adults + f.children} seats` : U.esc(f.reason)}</span></div>
          <div><small>Stay${h.ok ? ` · ${U.esc(h.city.name)}` : ''}</small><b>${h.ok ? '≈ ' + U.money(h.total.typical) : '—'}</b><span class="muted small">${h.ok ? `${h.nights} nights, ${h.stars}-star, ${h.rooms} room${h.rooms > 1 ? 's' : ''}` : U.esc(h.reason)}</span></div>
          <div><small>Against the offer</small><b>${fit.budget ? U.money(fit.budget) : '—'}</b>${fit.overall ? `<span class="chip chip-sm chip-${tone[fit.overall]}">${fit.overall === 'fits' ? 'Fits' : fit.overall === 'tight' ? 'Tight' : 'Over'} · max ${U.money(fit.stays.maxNight)}/night</span>` : '<span class="muted small">Add a budget to the trip</span>'}</div>
        </div>
        <p class="muted small mt-12">Estimates from typical fares and rates. Open the deal finder for the cheapest dates, partner hotels and live searches.</p>
      </div>
      <div class="card flush">
        <div class="card-head pad"><h2>${U.icon('eye', 18)} Price watch</h2><span class="muted small">Recheck before you quote</span></div>
        ${(t.offers || []).some((o) => o.status === 'watching') ? Nook.views.watchRows(t) : `<div class="pad">${U.empty('No prices watched', 'Watch a fare or a hotel from the deal finder, or paste a quote there.', `<a class="btn btn-ghost" href="#/finder/${t.id}">${U.icon('radar', 15)} Find deals</a>`)}</div>`}
      </div>`;
  }

  function itineraryTab(t) {
    const n = I.nights(t) + 1;
    const days = new Map();
    for (const i of t.items) { const d = Math.max(1, Math.min(n + 5, Number(i.day) || 1)); if (!days.has(d)) days.set(d, []); days.get(d).push(i); }
    const dayList = [...days.keys()].sort((a, b) => a - b);
    const covered = new Set();
    for (const i of t.items.filter((x) => x.type === 'hotel' && x.nights)) for (let k = 0; k < i.nights; k++) covered.add(i.day + k);
    const gaps = [];
    for (let d = 1; d < n; d++) if (!covered.has(d)) gaps.push(d);
    return `
      <div class="card">
        <div class="card-head"><h2>Day by day</h2>
          <div class="row gap-8 wrap"><button class="btn btn-soft btn-sm" data-action="ai-itinerary" data-id="${t.id}">${U.icon('sparkle', 14)} ${t.items.length ? 'Suggest more with AI' : 'Draft itinerary with AI'}</button><button class="btn btn-primary btn-sm" data-action="new-item" data-trip="${t.id}">${U.icon('plus', 14)} Add item</button></div>
        </div>
        ${gaps.length && t.items.length ? `<div class="callout mt-8">${U.icon('bed', 15)} No stay booked for night${gaps.length > 1 ? 's' : ''} ${gaps.slice(0, 8).join(', ')}${gaps.length > 8 ? '…' : ''}.</div>` : ''}
        ${dayList.length ? dayList.map((d) => `
          <section class="day">
            <h3 class="day-head"><span class="day-n">Day ${d}</span><span class="muted">${U.date(S.addDays(t.start, d - 1), { weekday: 'short', month: 'short', day: 'numeric' })}</span><button class="icon-btn day-add" data-action="new-item" data-trip="${t.id}" data-day="${d}" aria-label="Add to day ${d}">${U.icon('plus', 14)}</button></h3>
            <ul class="it-list">${days.get(d).map((i) => itemRow(t, i)).join('')}</ul>
          </section>`).join('') : U.empty('A blank page', 'Add flights, stays and experiences, or let the copilot draft a first version from the brief.', `<button class="btn btn-primary" data-action="ai-itinerary" data-id="${t.id}">${U.icon('sparkle', 16)} Draft with AI</button>`)}
      </div>`;
  }

  // ---------- money tab ----------
  function moneyTab(t) {
    const m = I.money(t);
    const s = I.schedule(t);
    const pays = S.where('payments', (p) => p.tripId === t.id).sort((a, b) => (a.date < b.date ? -1 : 1));
    const st = S.state.settings;
    return `
      <div class="card">
        <div class="card-head"><h2>Pricing</h2>
          <form class="row gap-8" id="markup-form" data-id="${t.id}"><label class="small muted" for="mk">Markup</label><input class="input input-xs" id="mk" name="markup" type="number" min="0" max="200" step="1" value="${U.esc(st.markup)}" data-live="1"><span class="small muted">%</span><button class="btn btn-ghost btn-sm" type="submit">Apply to all</button></form>
        </div>
        ${t.items.length ? `<div class="table-wrap"><table class="table money-table">
          <thead><tr><th>Item</th><th class="hide-md">Supplier</th><th class="num">Net</th><th class="num">Sell</th><th class="num hide-sm">Profit</th></tr></thead>
          <tbody>${t.items.map((i) => `<tr><td><button class="it-title" data-action="edit-item" data-trip="${t.id}" data-id="${i.id}">${U.icon(S.itemType(i.type).icon, 13)} ${U.esc(i.title)}</button></td><td class="hide-md muted">${U.esc(supName(i.supplierId) || '—')}</td><td class="num">${U.money(i.net)}</td><td class="num">${U.money(i.sell)}</td><td class="num hide-sm ${i.sell - i.net < 0 ? 'tone-bad' : ''}">${U.money(i.sell - i.net)}</td></tr>`).join('')}
            <tr><td>Planning fee</td><td class="hide-md"></td><td class="num">—</td><td class="num"><input class="input input-xs num" id="fee-input" data-id="${t.id}" type="number" min="0" step="10" value="${U.esc(t.fee || 0)}" aria-label="Planning fee" data-live="1"></td><td class="num hide-sm">${U.money(m.fee)}</td></tr>
          </tbody>
          <tfoot><tr><td><b>Total</b></td><td class="hide-md"></td><td class="num"><b>${U.money(m.net)}</b></td><td class="num"><b>${U.money(m.sell)}</b></td><td class="num hide-sm"><b>${U.money(m.profit)}</b> <span class="muted small">${m.margin}%</span></td></tr></tfoot>
        </table></div>
        <p class="small muted mt-8">${U.money(m.perPerson)} per person for ${I.pax(t)} traveler${I.pax(t) > 1 ? 's' : ''}.${t.budget ? ` Budget was ${U.money(t.budget)} (${m.sell > t.budget ? `<span class="tone-warn">${U.money(m.sell - t.budget)} over</span>` : `${U.money(t.budget - m.sell)} under`}).` : ''}</p>` : U.empty('Nothing priced yet', 'Add itinerary items to build the quote.')}
      </div>
      <div class="card">
        <div class="card-head"><h2>Client payments</h2><button class="btn btn-primary btn-sm" data-action="record-payment" data-id="${t.id}">${U.icon('plus', 14)} Record payment</button></div>
        <div class="sched">
          <div class="sched-row ${s.deposit.paid ? 'done' : ''}"><span>${U.icon(s.deposit.paid ? 'checkSquare' : 'clock', 15)} Deposit (${st.depositPct}%)</span><span class="muted small">due ${U.date(s.deposit.due)}</span><b>${U.money(s.deposit.amount)}</b></div>
          <div class="sched-row ${s.balance.paid ? 'done' : s.next && s.next.kind === 'balance' && s.next.overdue ? 'late' : ''}"><span>${U.icon(s.balance.paid ? 'checkSquare' : 'clock', 15)} Balance</span><span class="muted small">due ${U.date(s.balance.due)}</span><b>${U.money(s.balance.amount)}</b></div>
        </div>
        ${pays.length ? `<ul class="pay-list">${pays.map((p) => `<li><span>${U.date(p.date, { month: 'short', day: 'numeric', year: 'numeric' })}</span><span class="muted small grow">${U.esc(p.method || '')}${p.note ? ' · ' + U.esc(p.note) : ''}</span><b>${U.money(p.amount)}</b><button class="icon-btn" data-action="del-payment" data-id="${p.id}" aria-label="Delete payment">${U.icon('trash', 14)}</button></li>`).join('')}</ul>` : '<p class="muted small mt-8">No payments recorded yet.</p>'}
        <p class="small mt-8">${s.outstanding ? `<b>${U.money(s.outstanding)}</b> outstanding.` : m.sell ? '<span class="tone-good">Paid in full.</span>' : ''}</p>
      </div>
      <div class="card">
        <div class="card-head"><h2>Supplier payments</h2></div>
        ${t.items.filter((i) => i.net > 0 && i.status !== 'idea').length ? `<ul class="pay-list">${t.items.filter((i) => i.net > 0 && i.status !== 'idea').map((i) => `<li class="${i.paid ? 'done' : i.payBy && i.payBy < S.daysFromNow(0) ? 'late' : ''}"><label class="check-line grow"><input type="checkbox" data-paid-toggle="${i.id}" data-trip="${t.id}" ${i.paid ? 'checked' : ''}> ${U.esc(supName(i.supplierId) || i.title)} <span class="muted small">· ${U.esc(i.title)}</span></label><span class="muted small">${i.paid ? 'paid' : i.payBy ? 'due ' + U.dueLabel(i.payBy) : 'no deadline set'}</span><b>${U.money(i.net)}</b></li>`).join('')}</ul>` : '<p class="muted small">Nothing to pay suppliers yet.</p>'}
      </div>`;
  }

  // ---------- readiness tab ----------
  function readyTab(t) {
    const r = I.readiness(t);
    const travelers = t.travelerIds.map((id) => S.get('travelers', id)).filter(Boolean);
    const sev = { bad: 'Blocker', warn: 'To do', info: 'Later' };
    return `
      <div class="card">
        <div class="card-head"><h2>Pre-departure checklist</h2><span class="chip chip-${r.tone}">${r.score}% · ${U.esc(r.label)}</span></div>
        <ul class="ready-list">${r.checks.map((c) => `
          <li class="${c.ok ? 'ok' : 'todo sev-' + c.severity}">
            <span class="ready-ic">${U.icon(c.ok ? 'checkSquare' : c.severity === 'bad' ? 'alert' : 'clock', 17)}</span>
            <div class="grow"><b>${U.esc(c.label)}</b><small class="muted">${U.esc(c.detail)}</small></div>
            ${c.fix && ['insurance', 'docsSent', 'preTripCall'].includes(c.fix) ? `<label class="switch" title="Mark done"><input type="checkbox" data-check="${c.fix}" data-trip="${t.id}" ${t.checklist[c.fix] || (c.fix === 'insurance' && c.ok) ? 'checked' : ''} aria-label="${U.esc(c.label)}"><span></span></label>` : c.ok ? '' : `<span class="chip chip-sm ${c.severity === 'bad' ? 'chip-bad' : ''}">${sev[c.severity]}</span>`}
          </li>`).join('')}</ul>
      </div>
      <div class="card">
        <div class="card-head"><h2>Visas & entry</h2><button class="btn btn-soft btn-sm" data-action="ask-ai" data-q="${U.esc(`For trip ${t.id} to ${t.destination}, list the likely entry requirements (visa or eTA, passport validity, health) for each traveler based on their nationality. Flag anything I must act on, and remind me to confirm on official government sites.`)}">${U.icon('sparkle', 14)} Check with AI</button></div>
        ${travelers.length ? `<div class="visa-grid">${travelers.map((v) => `<div class="visa-row"><div class="grow"><b>${U.esc(v.name)}</b><small class="muted">${U.esc(v.nationality || 'Nationality not set')} · ${U.esc(I.passport(v, t).label)}</small></div><select class="input input-sm" data-visa="${v.id}" data-trip="${t.id}" aria-label="Visa status for ${U.esc(v.name)}">${[['', 'Not checked'], ['not_needed', 'Not needed'], ['required', 'Required'], ['applied', 'Applied'], ['approved', 'Approved']].map(([k, l]) => `<option value="${k}" ${(t.visas[v.id] || '') === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`).join('')}</div>` : '<p class="muted small">Add travelers to track passports and visas.</p>'}
        <p class="small muted mt-8">Entry rules change. Always confirm on the destination's official government site before advising clients.</p>
      </div>`;
  }

  // ---------- proposal tab ----------
  function proposalDays(t) {
    const days = new Map();
    for (const i of t.items) { if (!days.has(i.day)) days.set(i.day, []); days.get(i.day).push(i); }
    return [...days.keys()].sort((a, b) => a - b).map((d) => ({ day: d, date: S.addDays(t.start, d - 1), items: days.get(d) }));
  }
  function defaultIntro(t) {
    const lead = S.get('travelers', t.leadId);
    return `Dear ${lead ? lead.name.split(' ')[0] : 'traveler'},\n\nHere is the journey we've shaped for you: ${I.nights(t)} nights in ${t.destination}, from ${U.date(t.start, { month: 'long', day: 'numeric' })} to ${U.date(t.end, { month: 'long', day: 'numeric', year: 'numeric' })}. Every detail below can still be adjusted, so tell us what makes your heart beat faster and what you'd rather skip.`;
  }
  function proposalHTML(t, standalone) {
    const m = I.money(t);
    const st = S.state.settings;
    const names = t.travelerIds.map(tvName).filter(Boolean).join(', ');
    const intro = (t.proposalIntro || defaultIntro(t)).split(/\n{2,}/).map((p) => `<p>${U.esc(p).replace(/\n/g, '<br>')}</p>`).join('');
    const inner = `
      <header class="prop-cover"><p class="prop-eyebrow">${U.esc(st.companyName)} · Travel proposal</p><h1>${U.esc(t.title)}</h1><p class="prop-sub">${U.esc(t.destination)} · ${U.date(t.start, { month: 'long', day: 'numeric' })} – ${U.date(t.end, { month: 'long', day: 'numeric', year: 'numeric' })} · ${I.nights(t)} nights${names ? ' · for ' + U.esc(names) : ''}</p></header>
      <section class="prop-intro">${intro}</section>
      <section class="prop-days">${proposalDays(t).map((d) => `<div class="prop-day"><div class="prop-day-n"><b>Day ${d.day}</b><small>${U.date(d.date, { weekday: 'long', month: 'short', day: 'numeric' })}</small></div><ul>${d.items.map((i) => `<li><b>${U.esc(i.title)}</b>${i.nights ? ` <span>· ${i.nights} night${i.nights > 1 ? 's' : ''}</span>` : ''}${i.detail ? `<br><span>${U.esc(i.detail)}</span>` : ''}</li>`).join('')}</ul></div>`).join('') || '<p>Itinerary to follow.</p>'}</section>
      <section class="prop-price"><div><small>Total for ${I.pax(t)} traveler${I.pax(t) > 1 ? 's' : ''}</small><b>${U.money(m.sell || t.budget)}</b></div><div><small>Per person</small><b>${U.money(m.perPerson || Math.round((t.budget || 0) / I.pax(t)))}</b></div></section>
      <section class="prop-terms"><h3>Good to know</h3><ul><li>A ${st.depositPct}% deposit confirms your trip. The balance is due ${st.balanceDays} days before departure.</li><li>Prices are held until supplier options expire. We'll tell you before anything is released.</li><li>We strongly recommend comprehensive travel insurance from the day you book.</li><li>Please check your passport is valid for at least 6 months after you return.</li></ul></section>`;
    if (!standalone) return inner;
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${U.esc(t.title)} · ${U.esc(st.companyName)}</title><style>
      body{margin:0;background:#f3ece1;color:#2d2520;font:16px/1.6 Georgia,'Iowan Old Style',serif}main{max-width:760px;margin:0 auto;padding:48px 24px}
      .prop-cover{border-bottom:2px solid #bf5f36;padding-bottom:24px;margin-bottom:24px}.prop-eyebrow{font:600 12px/1 system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#a04b26}
      h1{font-size:40px;line-height:1.1;margin:10px 0}.prop-sub{color:#6a5c51;font-family:system-ui,sans-serif;font-size:14px}
      .prop-day{display:grid;grid-template-columns:150px 1fr;gap:16px;padding:16px 0;border-top:1px dashed #d9cbb9}.prop-day-n small{display:block;color:#6a5c51;font-family:system-ui,sans-serif;font-size:13px}
      .prop-day ul{margin:0;padding:0;list-style:none}.prop-day li{margin-bottom:8px}.prop-day li span{color:#6a5c51;font-size:14px}
      .prop-price{display:flex;gap:32px;background:#fffaf2;border:1px solid #e6dacb;border-radius:14px;padding:20px 24px;margin:28px 0}.prop-price small{display:block;color:#6a5c51;font-family:system-ui,sans-serif;font-size:13px}.prop-price b{font-size:28px}
      .prop-terms{font-family:system-ui,sans-serif;font-size:14px;color:#6a5c51}@media(max-width:600px){.prop-day{grid-template-columns:1fr}h1{font-size:30px}}
    </style></head><body><main>${inner}</main></body></html>`;
  }
  function proposalTab(t) {
    return `
      <div class="card">
        <div class="card-head"><h2>Client proposal</h2>
          <div class="row gap-8 wrap">
            <button class="btn btn-soft btn-sm" data-action="ai-intro" data-id="${t.id}">${U.icon('sparkle', 14)} Write intro with AI</button>
            <button class="btn btn-ghost btn-sm" data-action="edit-intro" data-id="${t.id}">${U.icon('edit', 14)} Edit intro</button>
            <button class="btn btn-ghost btn-sm" data-action="save-proposal" data-id="${t.id}">${U.icon('download', 14)} Save as HTML</button>
            ${t.stage === 'inquiry' ? `<button class="btn btn-primary btn-sm" data-action="proposal-sent" data-id="${t.id}">${U.icon('send', 14)} Mark as sent</button>` : ''}
          </div>
        </div>
        <p class="small muted">What the client sees: no supplier names or net costs.</p>
        <article class="proposal">${proposalHTML(t, false)}</article>
      </div>`;
  }

  // ---------- activity tab ----------
  function activityTab(t) {
    const acts = S.where('activities', (a) => a.refType === 'trip' && a.refId === t.id);
    return `
      <div class="card">
        <div class="card-head"><h2>Log a touchpoint</h2></div>
        <form id="log-form" data-trip="${t.id}" class="log-form">
          <div class="seg" role="radiogroup">${['note', 'call', 'email', 'meeting'].map((x, i) => `<label class="seg-btn"><input type="radio" name="type" value="${x}" ${i === 0 ? 'checked' : ''}>${U.icon({ note: 'note', call: 'phone', email: 'mail', meeting: 'calendar' }[x], 14)} ${x}</label>`).join('')}</div>
          <textarea class="input" name="text" rows="3" placeholder="What happened? Paste call notes or a client email: the copilot can summarize them." data-live="1"></textarea>
          <div class="row gap-8 end"><button type="button" class="btn btn-ghost btn-sm" data-action="ai-summarize-notes" data-id="${t.id}">${U.icon('sparkle', 14)} Summarize & act with AI</button><button class="btn btn-primary btn-sm" type="submit">Log it</button></div>
        </form>
      </div>
      <div class="card">
        <div class="card-head"><h2>Timeline</h2></div>
        ${acts.length ? `<ul class="timeline">${acts.map((a) => `<li><span class="tl-ic tl-${a.type}">${U.icon({ call: 'phone', email: 'mail', meeting: 'calendar', note: 'note', stage: 'pipeline' }[a.type] || 'note', 14)}</span><div><div>${U.esc(a.text)}</div><small class="muted">${U.esc((S.get('team', a.by) || {}).name || '')} · ${U.ago(a.at)}</small></div></li>`).join('')}</ul>` : U.empty('No history yet', 'Log your first touchpoint above.')}
      </div>`;
  }

  function mountRoom(root, id) {
    const logForm = root.querySelector('#log-form');
    if (logForm) logForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(logForm);
      const text = String(fd.get('text') || '').trim();
      if (!text) return;
      const t = S.get('trips', id);
      S.add('activities', { type: fd.get('type'), refType: 'trip', refId: t.id, text, at: new Date().toISOString(), by: 'u_me' }, { skipAutomations: true });
      if (t.leadId) S.update('travelers', t.leadId, { lastContactAt: new Date().toISOString() });
      U.toast('Logged');
    });
    const mk = root.querySelector('#markup-form');
    if (mk) mk.addEventListener('submit', (e) => {
      e.preventDefault();
      const pct = Number(new FormData(mk).get('markup'));
      if (!(pct >= 0)) return;
      const t = S.get('trips', id);
      S.update('trips', id, { items: t.items.map((i) => (i.net > 0 ? Object.assign({}, i, { sell: Math.round(i.net * (1 + pct / 100)) }) : i)) });
      U.toast(`Applied ${pct}% markup`, { undo: true });
    });
    const fee = root.querySelector('#fee-input');
    if (fee) fee.addEventListener('change', () => S.update('trips', id, { fee: Math.max(0, Number(fee.value) || 0) }));
    root.querySelectorAll('[data-paid-toggle]').forEach((cb) => cb.addEventListener('change', () => { S.updateItem(cb.dataset.trip, cb.dataset.paidToggle, { paid: cb.checked }); U.toast(cb.checked ? 'Marked paid' : 'Marked unpaid', { undo: true }); }));
    root.querySelectorAll('[data-check]').forEach((cb) => cb.addEventListener('change', () => { const t = S.get('trips', cb.dataset.trip); S.update('trips', t.id, { checklist: Object.assign({}, t.checklist, { [cb.dataset.check]: cb.checked }) }); }));
    root.querySelectorAll('[data-visa]').forEach((sel) => sel.addEventListener('change', () => { const t = S.get('trips', sel.dataset.trip); const v = Object.assign({}, t.visas); if (sel.value) v[sel.dataset.visa] = sel.value; else delete v[sel.dataset.visa]; S.update('trips', t.id, { visas: v }); }));
  }

  // ---------- forms ----------
  function tripForm(t = {}) {
    const st = S.state;
    return `
      ${U.field('Trip name', U.input('title', t.title || '', 'text', 'required placeholder="e.g. Tokyo & Kyoto honeymoon"'))}
      <div class="form-2">
        ${U.field('Destination', U.input('destination', t.destination || '', 'text', 'required placeholder="Country or region"'))}
        ${U.field('Lead traveler', U.select('leadId', [['', '—'], ...st.travelers.map((c) => [c.id, c.name])], t.leadId || ''))}
      </div>
      <div class="form-3">
        ${U.field('Flying from', U.input('origin', t.origin != null ? t.origin : st.settings.homeAirport || '', 'text', 'list="nook-cities" placeholder="City or airport code"'))}
        ${U.field('Departure', U.input('start', t.start || S.daysFromNow(60), 'date', 'required'))}
        ${U.field('Return', U.input('end', t.end || S.daysFromNow(67), 'date', 'required'))}
      </div>
      <div class="form-3">
        ${U.field('Adults', U.input('adults', t.adults != null ? t.adults : 2, 'number', 'min="1" max="99"'))}
        ${U.field('Children', U.input('children', t.children || 0, 'number', 'min="0" max="20"'))}
        ${U.field('Budget', U.input('budget', t.budget || '', 'number', 'min="0" step="100"'))}
      </div>
      <div class="form-3">
        ${U.field('Stage', U.select('stage', S.STAGES.map((s) => [s.id, s.name]), t.stage || 'inquiry'))}
        ${U.field('Trip style', U.select('tripType', ['leisure', 'honeymoon', 'family', 'adventure', 'culture', 'luxury', 'beach', 'group', 'corporate'], t.tripType || 'leisure'))}
        ${U.field('Source', U.select('source', ['website', 'referral', 'repeat', 'instagram', 'walk-in', 'other'], t.source || 'website'))}
      </div>
      ${U.field('Travel designer', U.select('ownerId', st.team.map((m) => [m.id, m.name]), t.ownerId || 'u_me'))}
      ${U.field('Notes', U.textarea('notes', t.notes || '', 'placeholder="Must-haves, dislikes, special occasions"'))}`;
  }
  function readTripForm(v) {
    return { title: v.title, destination: v.destination, origin: (v.origin || '').trim(), leadId: v.leadId || null, start: v.start, end: v.end < v.start ? v.start : v.end, adults: Math.max(1, +v.adults || 1), children: Math.max(0, +v.children || 0), budget: +v.budget || 0, stage: v.stage, tripType: v.tripType, source: v.source, ownerId: v.ownerId, notes: v.notes };
  }

  function itemForm(t, i = {}) {
    const st = S.state;
    return `
      <div class="form-3">
        ${U.field('Day', U.input('day', i.day || 1, 'number', `min="1" max="${I.nights(t) + 6}" required`))}
        ${U.field('Type', U.select('type', S.ITEM_TYPES.map((x) => [x.id, x.name]), i.type || 'hotel'))}
        ${U.field('Status', U.select('status', [['idea', 'Idea'], ['option', 'On hold (option)'], ['confirmed', 'Confirmed']], i.status || 'idea'))}
      </div>
      ${U.field('Title', U.input('title', i.title || '', 'text', 'required placeholder="e.g. Kanade Ryokan · Garden room"'))}
      <div class="form-2">
        ${U.field('Supplier', U.select('supplierId', [['', '—'], ...st.suppliers.map((s) => [s.id, `${s.name}${s.commission ? ` (${s.commission}%)` : ''}`])], i.supplierId || ''))}
        ${U.field('Nights', U.input('nights', i.nights || 0, 'number', 'min="0" max="60"'))}
      </div>
      ${U.field('Details', U.input('detail', i.detail || '', 'text', 'placeholder="Room type, times, inclusions"'))}
      <div class="form-2">
        ${U.field('Net cost', U.input('net', i.net != null ? i.net : '', 'number', 'min="0" step="1"'), 'What the supplier charges you')}
        ${U.field('Client price', U.input('sell', i.sell != null ? i.sell : '', 'number', 'min="0" step="1"'), `Leave one blank: it's filled from the supplier's commission or your ${st.settings.markup}% markup`)}
      </div>
      <div class="form-3">
        ${U.field('Hold expires', U.input('optionExpires', i.optionExpires || '', 'date'))}
        ${U.field('Pay supplier by', U.input('payBy', i.payBy || '', 'date'))}
        ${U.field('Confirmation ref', U.input('ref', i.ref || ''))}
      </div>
      <label class="check-line"><input type="checkbox" name="paid" ${i.paid ? 'checked' : ''}> Supplier paid</label>`;
  }
  function readItemForm(v) {
    const p = Nook.ai.priceItem({ supplierId: v.supplierId || null, net: v.net, sell: v.sell });
    return { day: Math.max(1, +v.day || 1), type: v.type, status: v.status, title: v.title, supplierId: v.supplierId || null, nights: Math.max(0, +v.nights || 0), detail: v.detail, net: p.net, sell: p.sell, optionExpires: v.optionExpires, payBy: v.payBy, ref: v.ref, paid: !!v.paid };
  }

  function confetti() {
    const host = document.createElement('div');
    host.className = 'confetti';
    host.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 40; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw';
      p.style.animationDelay = Math.random() * 0.4 + 's';
      p.style.setProperty('--r', Math.random() * 720 - 360 + 'deg');
      p.className = 'c' + (i % 5);
      host.appendChild(p);
    }
    document.body.appendChild(host);
    setTimeout(() => host.remove(), 2600);
  }

  // ---------- AI itinerary drafting ----------
  async function draftItinerary(t, wish) {
    const lead = S.get('travelers', t.leadId);
    const st = S.state;
    const prefs = t.travelerIds.map((id) => S.get('travelers', id)).filter(Boolean).map((v) => `${v.name}: likes ${v.tags.join(', ') || 'n/a'}${v.dietary ? '; diet ' + v.dietary : ''}`).join('\n');
    const prompt = `You are a senior travel designer at ${st.settings.companyName.replace(/\.+$/, '')}. Draft a day-by-day itinerary for this trip.

Trip: ${t.title}
Destination: ${t.destination}
Dates: ${t.start} to ${t.end} (${I.nights(t)} nights; day 1 = ${t.start})
Party: ${t.adults || 0} adults, ${t.children || 0} children
Style: ${t.tripType}. Budget: ${t.budget ? st.settings.currency + ' ' + t.budget + ' total' : 'not given'}
Notes: ${t.notes || 'none'}
Travelers:
${prefs || (lead ? lead.name : 'unknown')}
${wish ? 'Extra wishes: ' + wish : ''}
${t.items.length ? 'Already in the itinerary (do not repeat): ' + t.items.map((i) => `day ${i.day} ${i.type} ${i.title}`).join('; ') : ''}

Our suppliers (use supplierId only when one genuinely fits; otherwise null):
${st.suppliers.map((s) => `${s.id} | ${s.name} | ${s.type} | ${s.location} | commission ${s.commission}%`).join('\n')}

Rules: realistic pacing and travel times; a stay covering every night; flights and transfers on travel days; 1-2 named, specific experiences on most days; stay within budget when given. Prices are realistic estimates in ${st.settings.currency} for the whole party: "sell" is the client price, "net" is the supplier cost (roughly 10-20% below sell).

Reply with only a JSON array of objects: {"day": integer, "type": "flight"|"hotel"|"transfer"|"activity"|"cruise"|"insurance"|"other", "title": string, "supplierId": string|null, "nights": integer (hotels only, else 0), "detail": string (one short line), "net": number, "sell": number}.`;
    const out = await Nook.ai.json(prompt);
    const arr = Array.isArray(out) ? out : Array.isArray(out && out.items) ? out.items : [];
    return arr.filter((x) => x && typeof x.title === 'string' && Number.isFinite(Number(x.day))).slice(0, 40).map((x) => {
      const type = S.ITEM_TYPES.some((y) => y.id === x.type) ? x.type : 'other';
      const supplierId = x.supplierId && S.get('suppliers', x.supplierId) ? x.supplierId : null;
      const p = Nook.ai.priceItem({ supplierId, net: Number.isFinite(+x.net) ? +x.net : null, sell: Number.isFinite(+x.sell) ? +x.sell : null });
      return { day: Math.max(1, Math.round(+x.day)), type, title: x.title.slice(0, 140), supplierId, nights: type === 'hotel' ? Math.max(0, Math.round(+x.nights || 0)) : 0, detail: String(x.detail || '').slice(0, 200), net: p.net, sell: p.sell, status: 'idea' };
    });
  }

  /** Offline fallback: a sensible skeleton the designer fills in. */
  function skeleton(t) {
    const n = I.nights(t);
    const out = [{ day: 1, type: 'flight', title: `Flights to ${t.destination}`, supplierId: null, nights: 0, detail: 'Add routing and times', net: 0, sell: 0, status: 'idea' }, { day: 1, type: 'transfer', title: 'Arrival transfer to hotel', supplierId: null, nights: 0, detail: 'Private car, meet & greet', net: 0, sell: 0, status: 'idea' }];
    const legs = n >= 8 ? 2 : 1;
    const first = Math.ceil(n / legs);
    out.push({ day: 1, type: 'hotel', title: `Stay in ${t.destination}${legs > 1 ? ' (first base)' : ''}`, supplierId: null, nights: first, detail: '', net: 0, sell: 0, status: 'idea' });
    if (legs > 1) { out.push({ day: first + 1, type: 'transfer', title: 'Transfer to second base', supplierId: null, nights: 0, detail: '', net: 0, sell: 0, status: 'idea' }); out.push({ day: first + 1, type: 'hotel', title: 'Stay at second base', supplierId: null, nights: n - first, detail: '', net: 0, sell: 0, status: 'idea' }); }
    for (let d = 2; d <= n; d += 2) out.push({ day: d, type: 'activity', title: 'Signature experience', supplierId: null, nights: 0, detail: 'Private guide', net: 0, sell: 0, status: 'idea' });
    out.push({ day: n + 1, type: 'transfer', title: 'Departure transfer', supplierId: null, nights: 0, detail: '', net: 0, sell: 0, status: 'idea' });
    out.push({ day: 1, type: 'insurance', title: 'Travel insurance', supplierId: (S.all('suppliers').find((s) => s.type === 'insurance') || {}).id || null, nights: 0, detail: 'Comprehensive cover', net: 0, sell: 0, status: 'idea' });
    return out;
  }

  function previewItems(t, items, source) {
    const total = items.reduce((a, i) => a + i.sell, 0);
    U.modal({ title: `${source} for ${t.title}`, wide: true, submitLabel: `Add selected to trip`, body: `
      <p class="muted small">${items.length} items${total ? ` · about ${U.money(total)} for the party` : ''}. Untick anything you don't want. Everything lands as an <b>idea</b> so you can price and confirm it.</p>
      <ul class="preview-list">${items.map((i, k) => `<li><label class="check-line"><input type="checkbox" name="pick_${k}" checked><span class="chip chip-sm">Day ${i.day}</span> ${U.icon(S.itemType(i.type).icon, 14)} <b>${U.esc(i.title)}</b>${i.nights ? ` <span class="muted">· ${i.nights}n</span>` : ''}${i.supplierId ? ` <span class="muted">· ${U.esc(supName(i.supplierId))}</span>` : ''}<span class="grow"></span>${i.sell ? `<span class="muted">${U.money(i.sell)}</span>` : ''}</label>${i.detail ? `<small class="muted preview-detail">${U.esc(i.detail)}</small>` : ''}</li>`).join('')}</ul>`,
      onSubmit: (v) => {
        const picked = items.filter((_, k) => v['pick_' + k]);
        if (!picked.length) return false;
        S.batch(() => picked.forEach((i) => S.addItem(t.id, i)));
        U.toast(`Added ${picked.length} items`, { undo: true });
      } });
  }

  // ---------- actions ----------
  Object.assign(Nook.actions, {
    'trip-owner': (el) => { ownerFilter = el.dataset.v; Nook.render(); },
    'trip-tab': (el) => { tabs[el.dataset.id] = el.dataset.v; Nook.render(); document.getElementById('view').scrollTop = 0; },
    'trip-stage': (el) => moveStage(S.get('trips', el.dataset.id), el.dataset.stage),
    'new-trip': (el) => {
      const leadId = el && el.dataset && el.dataset.traveler;
      U.modal({ title: 'New trip', body: tripForm({ leadId }), submitLabel: 'Create trip', wide: true, onSubmit: (v) => {
        const d = readTripForm(v);
        const t = S.add('trips', Object.assign(d, { travelerIds: d.leadId ? [d.leadId] : [], items: [], visas: {}, checklist: {}, fee: 0, stageChangedAt: new Date().toISOString() }));
        U.toast('Trip created', { undo: true });
        location.hash = '#/trips/' + t.id;
      } });
    },
    'edit-trip': (el) => {
      const t = S.get('trips', el.dataset.id);
      U.modal({ title: 'Edit trip', body: tripForm(t), wide: true, onSubmit: (v) => {
        const d = readTripForm(v);
        if (d.leadId && !t.travelerIds.includes(d.leadId)) d.travelerIds = [d.leadId, ...t.travelerIds];
        S.update('trips', t.id, d);
        U.toast('Saved', { undo: true });
      }, danger: { label: 'Delete trip', onClick: () => { S.remove('trips', t.id); location.hash = '#/trips'; U.toast('Trip deleted', { undo: true }); } } });
    },
    'dup-trip': (el) => {
      const t = S.get('trips', el.dataset.id);
      U.modal({ title: 'Duplicate trip', body: `<p class="muted small">Copies the itinerary and prices as ideas, without travelers or payments. Days shift with the new dates.</p>${U.field('New name', U.input('title', t.title + ' (copy)', 'text', 'required'))}<div class="form-2">${U.field('Departure', U.input('start', S.daysFromNow(90), 'date', 'required'))}${U.field('Lead traveler', U.select('leadId', [['', '—'], ...S.all('travelers').map((c) => [c.id, c.name])], ''))}</div>`, submitLabel: 'Duplicate', onSubmit: (v) => {
        const n = I.nights(t);
        const copy = S.add('trips', { title: v.title, destination: t.destination, leadId: v.leadId || null, travelerIds: v.leadId ? [v.leadId] : [], adults: t.adults, children: t.children, start: v.start, end: S.addDays(v.start, n), stage: 'inquiry', ownerId: t.ownerId, tripType: t.tripType, source: 'other', budget: I.money(t).sell, fee: t.fee, notes: t.notes, proposalIntro: '', visas: {}, checklist: {}, stageChangedAt: new Date().toISOString(),
          items: t.items.map((i) => Object.assign({}, i, { id: S.uid('it'), status: 'idea', ref: '', optionExpires: '', payBy: '', paid: false })) });
        U.toast('Trip duplicated', { undo: true });
        location.hash = '#/trips/' + copy.id;
      } });
    },
    'trip-add-traveler': (el) => {
      const t = S.get('trips', el.dataset.id);
      const others = S.all('travelers').filter((v) => !t.travelerIds.includes(v.id));
      U.modal({ title: 'Add a traveler to this trip', body: `${U.field('Existing traveler', U.select('tid', [['', '— pick someone —'], ...others.map((v) => [v.id, v.name])], ''))}<p class="muted small">Or create a new profile:</p><div class="form-2">${U.field('Name', U.input('name', ''))}${U.field('Passport expiry', U.input('passportExpiry', '', 'date'))}</div>${U.field('Nationality', U.input('nationality', ''))}`, submitLabel: 'Add', onSubmit: (v) => {
        let id = v.tid;
        if (!id && v.name.trim()) id = S.add('travelers', { name: v.name.trim(), email: '', phone: '', dob: '', nationality: v.nationality, passportExpiry: v.passportExpiry, passportLast4: '', status: 'client', tags: [], dietary: '', loyalty: '', notes: '', lastContactAt: null, color: ['clay', 'sage', 'sky', 'plum', 'honey'][Math.floor(Math.random() * 5)], source: 'referral' }, { skipAutomations: true }).id;
        if (!id) { U.toast('Pick someone or type a name'); return false; }
        S.update('trips', t.id, { travelerIds: [...t.travelerIds, id] });
      } });
    },
    'trip-remove-traveler': (el) => { const t = S.get('trips', el.dataset.id); S.update('trips', t.id, { travelerIds: t.travelerIds.filter((x) => x !== el.dataset.tv) }); U.toast('Removed from trip', { undo: true }); },
    'new-item': (el) => {
      const t = S.get('trips', el.dataset.trip);
      U.modal({ title: 'Add to itinerary', wide: true, body: itemForm(t, { day: +el.dataset.day || 1 }), submitLabel: 'Add item', onSubmit: (v) => { S.addItem(t.id, readItemForm(v)); U.toast('Added', { undo: true }); } });
    },
    'edit-item': (el) => {
      const t = S.get('trips', el.dataset.trip);
      const i = t && t.items.find((x) => x.id === el.dataset.id);
      if (!i) return;
      U.modal({ title: 'Edit item', wide: true, body: itemForm(t, i), onSubmit: (v) => { S.updateItem(t.id, i.id, readItemForm(v)); U.toast('Saved', { undo: true }); }, danger: { label: 'Remove', onClick: () => { S.removeItem(t.id, i.id); U.toast('Removed', { undo: true }); } } });
    },
    'record-payment': (el) => {
      const t = S.get('trips', el.dataset.id);
      const s = I.schedule(t);
      U.modal({ title: 'Record a client payment', body: `<div class="form-2">${U.field('Amount', U.input('amount', s.next ? s.next.amount : s.outstanding, 'number', 'min="1" step="1" required'))}${U.field('Date received', U.input('date', S.daysFromNow(0), 'date', 'required'))}</div><div class="form-2">${U.field('Method', U.select('method', ['Bank transfer', 'Card', 'Cash', 'Other'], 'Bank transfer'))}${U.field('Note', U.input('note', ''))}</div>`, submitLabel: 'Record', onSubmit: (v) => {
        S.batch(() => {
          S.add('payments', { tripId: t.id, amount: +v.amount, date: v.date, method: v.method, note: v.note }, { skipAutomations: true });
          const after = I.schedule(S.get('trips', t.id));
          if (['inquiry', 'proposal'].includes(t.stage)) S.update('trips', t.id, { stage: 'booked' });
          if (['inquiry', 'proposal', 'booked'].includes(t.stage) && after.total > 0 && after.outstanding === 0) S.update('trips', t.id, { stage: 'ready' });
        });
        U.toast(`Recorded ${U.money(+v.amount)}`, { undo: true });
      } });
    },
    'del-payment': (el) => { S.remove('payments', el.dataset.id); U.toast('Payment removed', { undo: true }); },
    'proposal-sent': (el) => {
      const t = S.get('trips', el.dataset.id);
      S.batch(() => {
        S.add('activities', { type: 'email', refType: 'trip', refId: t.id, text: 'Proposal sent to client.', at: new Date().toISOString(), by: 'u_me' }, { skipAutomations: true });
        S.update('trips', t.id, { stage: 'proposal' });
      });
      U.toast('Moved to Proposal', { undo: true });
    },
    'save-proposal': (el) => {
      const t = S.get('trips', el.dataset.id);
      U.download(`${t.title.replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-').toLowerCase() || 'proposal'}.html`, proposalHTML(t, true), 'text/html');
    },
    'edit-intro': (el) => {
      const t = S.get('trips', el.dataset.id);
      U.modal({ title: 'Proposal introduction', wide: true, body: U.field('Intro', `<textarea class="input" name="intro" rows="10">${U.esc(t.proposalIntro || defaultIntro(t))}</textarea>`, 'Blank lines start new paragraphs.'), onSubmit: (v) => S.update('trips', t.id, { proposalIntro: v.intro.trim() }) });
    },
    'ai-intro': async (el) => {
      const t = S.get('trips', el.dataset.id);
      if (!(await Nook.ai.available())) { U.toast('Connect Claude to write intros. The default intro is ready to edit.'); return; }
      const lead = S.get('travelers', t.leadId);
      el.disabled = true; el.innerHTML = `${U.icon('sparkle', 14)} Writing…`;
      try {
        const txt = await Nook.ai.text(`Write the opening of a travel proposal letter from ${S.state.settings.companyName} to ${lead ? lead.name : 'the client'} for "${t.title}" in ${t.destination}, ${t.start} to ${t.end}, ${I.pax(t)} travelers, style ${t.tripType}. Their notes: ${t.notes || 'none'}. Highlights in the itinerary: ${t.items.filter((i) => i.type === 'activity' || i.type === 'hotel').slice(0, 6).map((i) => i.title).join('; ') || 'to be planned'}.\n\nTwo short paragraphs, warm and specific, no clichés like "trip of a lifetime", no prices, no sign-off. Start with "Dear ${lead ? lead.name.split(' ')[0] : 'traveler'},". Plain text only.`);
        S.update('trips', t.id, { proposalIntro: txt.trim() });
        U.toast('Intro written', { undo: true });
      } catch (e) { const msg = Nook.ai.errorCopy(e); if (msg) U.toast(msg, { kind: 'bad' }); Nook.render(); }
    },
    'ai-itinerary': (el) => {
      const t = S.get('trips', el.dataset.id);
      U.modal({ title: t.items.length ? 'Suggest more for this trip' : 'Draft the itinerary', body: `<p class="muted small">Uses the trip brief, traveler preferences and your suppliers. ${Nook.ai.online ? 'Claude drafts it; you review before anything is added.' : 'Claude isn\'t connected, so you\'ll get a structured skeleton to fill in.'}</p>${U.field('Anything specific?', U.textarea('wish', '', 'rows="3" placeholder="e.g. slower pace, one splurge night, kid-friendly afternoons"'))}`, submitLabel: Nook.ai.online ? 'Draft with AI' : 'Build skeleton', onSubmit: (v) => {
        (async () => {
          if (!(await Nook.ai.available())) { previewItems(t, skeleton(t), 'Skeleton'); return; }
          U.toast('Drafting the itinerary. This can take up to a minute…', { ms: 6000 });
          try {
            const items = await draftItinerary(t, v.wish);
            if (!items.length) { U.toast('The draft came back empty. Try again with more detail.', { kind: 'bad' }); return; }
            previewItems(t, items, 'Draft itinerary');
          } catch (e) { const msg = Nook.ai.errorCopy(e); if (msg) U.toast(msg, { kind: 'bad' }); if (!Nook.ai.online) previewItems(t, skeleton(t), 'Skeleton'); }
        })();
      } });
    },
    'ai-summarize-notes': (el) => {
      const ta = document.querySelector('#log-form textarea');
      const notes = ta ? ta.value.trim() : '';
      if (!notes) { U.toast('Paste some notes first'); return; }
      ta.value = '';
      Nook.askAI(`Here are raw notes or a client email about trip ${el.dataset.id}. Log a crisp summary with log_activity, update the trip notes if something important changed, record any visa or payment facts, and create tasks for every commitment we made.\n\nNotes:\n${notes}`);
    },
  });

  Nook.trips = { proposalHTML, tripForm, readTripForm };
})();
