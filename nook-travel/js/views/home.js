/* Nook Travel — the Desk: brief, who's on the road, departures, what needs you. */
(function () {
  const S = Nook.store, U = Nook.ui, I = Nook.insights, C = Nook.charts;

  function tile(label, value, sub, iconName, extra = '') {
    return `<div class="tile"><div class="tile-top"><span class="tile-ic">${U.icon(iconName, 16)}</span><span class="tile-label">${label}</span></div><div class="tile-value">${value}</div><div class="tile-sub">${sub}</div>${extra}</div>`;
  }
  const travelerNames = (t) => t.travelerIds.map((id) => (S.get('travelers', id) || {}).name).filter(Boolean);

  function actionList(acts) {
    return acts.length ? `<ul class="actions-list">${acts.map((a) => `
      <li class="action-item">
        <span class="action-ic ${a.tone ? 'tone-ic-' + a.tone : ''}">${U.icon(a.icon, 16)}</span>
        <a class="action-main" href="${a.link}"><b>${U.esc(a.title)}</b><small>${U.esc(a.detail)}</small></a>
        ${a.ai ? `<button class="btn btn-soft btn-sm" data-action="ask-ai" data-q="${U.esc(a.ai)}" title="Draft with AI">${U.icon('sparkle', 14)} Draft</button>` : ''}
        ${a.taskId ? `<button class="btn btn-ghost btn-sm" data-action="task-done" data-id="${a.taskId}" title="Mark done">${U.icon('check', 14)}</button>` : ''}
      </li>`).join('')}</ul>` : U.empty('All calm', 'Nothing needs you right now. Plan something lovely.');
  }
  Nook.views.homeActions = actionList;

  Nook.views.home = {
    render() {
      const st = S.state;
      const k = I.kpis();
      const acts = I.nextActions(7);
      const road = I.onRoad();
      const deps = I.departures(45);
      const sales = I.salesByMonth(6);
      const name = st.settings.userName;
      const goal = st.settings.goal || 0;
      const goalPct = goal ? Math.round((k.sales / goal) * 100) : 0;
      const today = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

      const html = `
        <section class="hero">
          <div class="hero-text">
            <p class="eyebrow">${U.esc(today)}</p>
            <h1 class="display">${I.greeting()}${name ? ', ' + U.esc(name) : ''}.</h1>
            <div class="brief">${U.md(I.brief())}</div>
            <div class="row gap-8 wrap mt-12">
              <button class="btn btn-primary" data-action="intake">${U.icon('inbox', 16)} Paste an inquiry</button>
              <button class="btn btn-ghost" data-action="ask-ai" data-q="Give me my morning brief: who is traveling, what departs soon, what money is due in or out, and the three things I should do today.">${U.icon('sparkle', 16)} ${Nook.ai.online ? 'Brief me with AI' : 'Ask the copilot'}</button>
            </div>
          </div>
          <div class="hero-art" aria-hidden="true">
            <svg viewBox="0 0 220 180" width="220" height="180">
              <ellipse cx="110" cy="164" rx="92" ry="10" class="art-shadow"/>
              <circle cx="150" cy="58" r="26" class="art-sun"/>
              <path d="M18 150c30-40 58-58 86-58s54 18 98 58Z" class="art-hill"/>
              <path d="M70 150c18-26 36-38 56-38s36 12 66 38Z" class="art-hill2"/>
              <rect x="62" y="104" width="62" height="46" rx="8" class="art-mug-body"/>
              <path d="M80 104v-8a6 6 0 0 1 6-6h14a6 6 0 0 1 6 6v8" class="art-handle"/>
              <path d="M62 122h62" class="art-strap"/>
              <path d="M28 52c10-6 20-6 30 0M40 40c6-4 12-4 18 0" class="art-steam"/>
            </svg>
          </div>
        </section>

        <section class="tiles">
          ${tile('Booked this year', U.money(k.sales, { compact: true }), goal ? `${goalPct}% of ${U.money(goal, { compact: true })} goal · ${k.bookings} trips` : `${k.bookings} trips`, 'suitcase', `<div class="tile-spark">${C.spark(sales.map((r) => r.sell))}</div>`)}
          ${tile('Gross profit', U.money(k.profit, { compact: true }), `${k.margin}% average margin`, 'coin')}
          ${tile('On the road', String(k.onRoadTravelers), `${k.onRoadTrips} trip${k.onRoadTrips === 1 ? '' : 's'} · ${k.departing30} departing in 30 days`, 'plane')}
          ${tile('Clients owe', U.money(k.receivable, { compact: true }), k.overdue ? `<span class="tone-bad">${U.money(k.overdue, { compact: true })} overdue</span>` : 'nothing overdue', 'wallet')}
        </section>

        <section class="grid-2">
          <div class="card">
            <div class="card-head"><h2>${U.icon('sparkle', 18)} Needs you</h2><span class="muted small">Ranked by urgency and value</span></div>
            ${actionList(acts)}
          </div>
          <div class="stack">
            <div class="card">
              <div class="card-head"><h2>${U.icon('plane', 18)} On the road now</h2><a class="link" href="#/calendar">Calendar ${U.icon('arrowRight', 14)}</a></div>
              ${road.length ? road.map((r) => `
                <a class="road-card" href="#/trips/${r.trip.id}">
                  <div class="road-top"><b>${U.esc(r.trip.destination)}</b><span class="chip chip-sm">Day ${r.day} of ${r.of}</span></div>
                  <div class="muted small">${U.esc(travelerNames(r.trip).join(', '))} · home ${U.dueLabel(r.trip.end)}</div>
                  <div class="road-progress"><span style="width:${Math.min(100, Math.round((r.day / r.of) * 100))}%"></span></div>
                  ${r.todayItems.length ? `<ul class="road-today">${r.todayItems.map((i) => `<li>${U.icon(S.itemType(i.type).icon, 13)} ${U.esc(i.title)}${i.detail ? ` <span class="muted">· ${U.esc(i.detail)}</span>` : ''}</li>`).join('')}</ul>` : '<p class="muted small">A free day. No bookings today.</p>'}
                </a>`).join('') : U.empty('Everyone is home', 'No one is traveling today.')}
            </div>
            <div class="card">
              <div class="card-head"><h2>${U.icon('calendar', 18)} Departing soon</h2><span class="muted small">Next 45 days</span></div>
              ${deps.length ? `<ul class="dep-list">${deps.map((t) => { const r = I.readiness(t); return `
                <li><a href="#/trips/${t.id}" class="dep-row">
                  <span class="dep-date"><b>${U.date(t.start, { day: 'numeric' })}</b><small>${U.date(t.start, { month: 'short' })}</small></span>
                  <span class="grow"><b>${U.esc(t.title)}</b><small class="muted">${U.esc(travelerNames(t).join(', ') || '—')} · ${I.pax(t)} pax · ${U.dueLabel(t.start)}</small></span>
                  <span class="ready-pill r-${r.tone}" title="${U.esc(r.checks.filter((c) => !c.ok).map((c) => c.label).join(' · ') || 'All checks passed')}">${C.ring(r.score, 30, 'Readiness ' + r.score + '%')}<span>${r.score}%</span></span>
                </a></li>`; }).join('')}</ul>` : U.empty('Quiet runway', 'No departures in the next 45 days.')}
            </div>
          </div>
        </section>

        <section class="grid-2">
          <div class="card">
            <div class="card-head"><h2>${U.icon('trend', 18)} Bookings by month</h2><span class="legend"><i class="lg lg-solid"></i>Gross profit<i class="lg lg-ghost"></i>Sales</span></div>
            ${C.bars(sales.map((m) => ({ label: m.label, value: Math.round(m.profit), ghost: Math.round(m.sell) })), { label: 'Sales and gross profit by booking month', height: 200, tip: (d) => `${d.label}: ${U.money(d.ghost)} sales · ${U.money(d.value)} profit` })}
          </div>
          <div class="card">
            <div class="card-head"><h2>Recently</h2></div>
            <ul class="timeline">${st.activities.slice(0, 6).map((a) => {
              const t = a.refType === 'trip' ? S.get('trips', a.refId) : null;
              const who = S.get('team', a.by);
              return `<li><span class="tl-ic tl-${a.type}">${U.icon({ call: 'phone', email: 'mail', meeting: 'calendar', note: 'note', stage: 'pipeline' }[a.type] || 'note', 14)}</span><div><div>${U.esc(a.text)}</div><small class="muted">${who ? U.esc(who.name) + ' · ' : ''}${t ? `<a href="#/trips/${t.id}">${U.esc(t.title)}</a> · ` : ''}${U.ago(a.at)}</small></div></li>`;
            }).join('')}</ul>
          </div>
        </section>`;
      return { title: 'Desk', html };
    },
  };

  Nook.actions['task-done'] = (el) => {
    const t = S.get('tasks', el.dataset.id);
    if (!t) return;
    S.update('tasks', t.id, { status: t.status === 'done' ? 'todo' : 'done' });
    if (t.status === 'done') U.toast('Nice. One less thing.', { undo: true });
  };
})();
