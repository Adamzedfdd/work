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
        ${a.ai ? `<button class="btn btn-ghost btn-sm" data-action="ask-ai" data-q="${U.esc(a.ai)}" title="Draft with AI">${U.icon('sparkle', 14)} Draft</button>` : ''}
        ${a.taskId ? `<button class="btn btn-ghost btn-sm" data-action="task-done" data-id="${a.taskId}" title="Mark done">${U.icon('check', 14)}</button>` : ''}
      </li>`).join('')}</ul>` : U.empty('All calm', 'Nothing needs you right now. Plan something lovely.');
  }
  Nook.views.homeActions = actionList;

  function watchMini(list) {
    return `<ul class="watch-mini">${list.map((o) => `
      <li><a href="#/finder/${o.trip.id}">
        <span class="offer-ic">${U.icon(o.kind === 'hotel' ? 'bed' : o.kind === 'flight' ? 'plane' : 'tag', 15)}</span>
        <span class="grow"><b>${U.esc(o.title)}</b><small class="muted">${U.esc(o.trip.title)} · checked ${o.d.stale === 0 ? 'today' : o.d.stale + 'd ago'}</small></span>
        <span class="offer-price"><b>${U.money(o.price)}</b>${o.d.change ? `<span class="delta ${o.d.change < 0 ? 'down' : 'up'}">${o.d.change < 0 ? '▼' : '▲'} ${U.money(Math.abs(o.d.change))}</span>` : '<span class="delta flat">steady</span>'}</span>
      </a></li>`).join('')}</ul>`;
  }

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

      const year = new Date().getFullYear();
      const trend = I.salesByMonth(12);
      const thisMonth = trend[trend.length - 1];
      const watch = Nook.deals.watchlist();
      const openInq = st.trips.filter((t) => t.stage === 'inquiry').length;
      const qa = (action, iconName, label, attrs = '') => `<button class="qa" data-action="${action}" ${attrs}><span class="qa-ic">${U.icon(iconName, 19)}</span><span>${label}</span></button>`;

      const html = `
        <section class="desk-head">
          <div>
            <p class="eyebrow">${U.esc(today)}</p>
            <h1 class="display">${I.greeting()}${name ? ', ' + U.esc(name) : ''}</h1>
          </div>
          <div class="qa-row" role="group" aria-label="Quick actions">
            ${qa('intake', 'inbox', 'Inquiry')}
            ${qa('go-finder', 'radar', 'Find deals')}
            ${qa('new-trip', 'plus', 'New trip')}
            ${qa('ai-toggle', 'sparkle', 'Copilot')}
          </div>
        </section>

        <section class="desk-top">
          <div class="balance-card">
            <div class="bc-head">
              <span class="bc-label">Booked in ${year}</span>
              <span class="bc-pill">${k.bookings} trips</span>
            </div>
            <div class="bc-amount">${U.money(k.sales)}</div>
            <div class="bc-sub">${thisMonth.sell ? `<span class="bc-up">+${U.money(thisMonth.sell, { compact: true })}</span> this month` : 'Nothing booked yet this month'}${goal ? ` · ${goalPct}% of the ${U.money(goal, { compact: true })} goal` : ''}</div>
            ${goal ? `<div class="bc-goal"><span style="width:${Math.min(100, goalPct)}%"></span></div>` : ''}
            ${C.area(trend.map((m) => ({ label: m.label, value: Math.round(m.sell), tip: `${m.label}: ${U.money(m.sell)} booked · ${m.count} trip${m.count === 1 ? '' : 's'}` })), { label: 'Sales booked by month, last 12 months', height: 130 })}
            <div class="bc-stats">
              <a href="#/reports"><small>Gross profit</small><b>${U.money(k.profit, { compact: true })}</b><span>${k.margin}% margin</span></a>
              <a href="#/finance"><small>Clients owe</small><b>${U.money(k.receivable, { compact: true })}</b><span class="${k.overdue ? 'bc-bad' : ''}">${k.overdue ? U.money(k.overdue, { compact: true }) + ' overdue' : 'nothing overdue'}</span></a>
              <a href="#/finance"><small>Due to suppliers</small><b>${U.money(k.payable30, { compact: true })}</b><span>next 30 days</span></a>
            </div>
          </div>

          <div class="card today-card">
            <div class="card-head"><h2>Today</h2><button class="link" data-action="ask-ai" data-q="Give me my morning brief: who is traveling, what departs soon, what money is due in or out, and the three things I should do today.">${U.icon('sparkle', 14)} ${Nook.ai.online ? 'Brief me' : 'Ask'}</button></div>
            <div class="today-stats">
              <a href="#/calendar"><b>${k.onRoadTravelers}</b><span>on the road</span></a>
              <a href="#/calendar"><b>${k.departing30}</b><span>departing in 30 days</span></a>
              <a href="#/trips"><b>${openInq}</b><span>open inquir${openInq === 1 ? 'y' : 'ies'}</span></a>
              <a href="#/finder"><b>${watch.length}</b><span>prices watched</span></a>
            </div>
            <div class="brief">${U.md(I.brief())}</div>
          </div>
        </section>

        <section class="grid-desk">
          <div class="card">
            <div class="card-head"><h2>Needs you</h2><span class="muted small">Ranked by urgency and value</span></div>
            ${actionList(acts)}
          </div>
          <div class="stack">
            <div class="card">
              <div class="card-head"><h2>On the road</h2><a class="link" href="#/calendar">Calendar ${U.icon('arrowRight', 14)}</a></div>
              ${road.length ? road.map((r) => `
                <a class="road-card" href="#/trips/${r.trip.id}">
                  <div class="road-top"><b>${U.esc(r.trip.destination)}</b><span class="chip chip-sm chip-accent">Day ${r.day} of ${r.of}</span></div>
                  <div class="muted small">${U.esc(travelerNames(r.trip).join(', '))} · home ${U.dueLabel(r.trip.end)}</div>
                  <div class="road-progress"><span style="width:${Math.min(100, Math.round((r.day / r.of) * 100))}%"></span></div>
                  ${r.todayItems.length ? `<ul class="road-today">${r.todayItems.map((i) => `<li>${U.icon(S.itemType(i.type).icon, 13)} ${U.esc(i.title)}${i.detail ? ` <span class="muted">· ${U.esc(i.detail)}</span>` : ''}</li>`).join('')}</ul>` : '<p class="muted small">A free day. No bookings today.</p>'}
                </a>`).join('') : U.empty('Everyone is home', 'No one is traveling today.')}
            </div>
            <div class="card">
              <div class="card-head"><h2>Departing soon</h2><span class="muted small">Next 45 days</span></div>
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
          <div class="card flush">
            <div class="card-head pad"><h2>Price watch</h2><a class="link" href="#/finder">Find deals ${U.icon('arrowRight', 14)}</a></div>
            ${watch.length ? Nook.views.watchRows ? watchMini(watch.slice(0, 5)) : '' : `<div class="pad">${U.empty('No prices watched', 'Watch fares and hotel rates from Find deals and they show up here with every change.')}</div>`}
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
