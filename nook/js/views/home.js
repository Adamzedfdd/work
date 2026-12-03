/* Nook — Home: the morning brief, next best actions, numbers that matter. */
(function () {
  const S = Nook.store, U = Nook.ui, I = Nook.insights, C = Nook.charts;

  function tile(label, value, sub, iconName, extra = '') {
    return `<div class="tile"><div class="tile-top"><span class="tile-ic">${U.icon(iconName, 16)}</span><span class="tile-label">${label}</span></div><div class="tile-value">${value}</div><div class="tile-sub">${sub}</div>${extra}</div>`;
  }

  Nook.views.home = {
    render() {
      const st = S.state;
      const k = I.kpis();
      const acts = I.nextActions(6);
      const rev = I.revenueByMonth(6);
      const fc = I.forecast();
      const name = st.settings.userName;
      const myTasks = st.tasks.filter((t) => t.status !== 'done' && t.assigneeId === 'u_me').sort((a, b) => (a.due || '9') < (b.due || '9') ? -1 : 1).slice(0, 5);
      const goal = st.settings.goal || 0;
      const goalPct = goal ? Math.round((k.collected / goal) * 100) : 0;
      const stages = S.STAGES.filter((s) => s.id !== 'won' && s.id !== 'lost').map((s) => {
        const ds = st.deals.filter((d) => d.stage === s.id);
        return { s, n: ds.length, v: ds.reduce((a, d) => a + d.value, 0) };
      });
      const maxStage = Math.max(...stages.map((x) => x.v), 1);
      const today = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

      const html = `
        <section class="hero">
          <div class="hero-text">
            <p class="eyebrow">${U.esc(today)}</p>
            <h1 class="display">${I.greeting()}${name ? ', ' + U.esc(name) : ''}.</h1>
            <div class="brief">${U.md(I.brief())}</div>
            <div class="row gap-8 wrap mt-12">
              <button class="btn btn-primary" data-action="ask-ai" data-q="Give me my morning brief: what changed, what's at risk, and the three things I should do today.">${U.icon('sparkle', 16)} ${st.settings.apiKey ? 'Write my brief with AI' : 'Ask the copilot'}</button>
              <button class="btn btn-ghost" data-action="focus">${U.icon('focus', 16)} Start a focus session</button>
            </div>
          </div>
          <div class="hero-art" aria-hidden="true">
            <svg viewBox="0 0 220 180" width="220" height="180">
              <ellipse cx="110" cy="164" rx="92" ry="10" class="art-shadow"/>
              <path d="M40 160V92c0-6 4-10 10-10h120c6 0 10 4 10 10v68" class="art-desk"/>
              <rect x="56" y="104" width="108" height="56" rx="10" class="art-mug-body"/>
              <path d="M164 116h10a12 12 0 0 1 0 24h-10" class="art-handle"/>
              <path d="M84 92c0-10 10-10 10-20s-8-12-8-20M110 92c0-10 10-10 10-20s-8-12-8-20M136 92c0-10 10-10 10-20s-8-12-8-20" class="art-steam"/>
              <circle cx="110" cy="132" r="12" class="art-dot"/>
            </svg>
          </div>
        </section>

        <section class="tiles">
          ${tile('Open pipeline', U.money(k.pipeline, { compact: true }), `${k.openCount} deals · ${U.money(k.weighted, { compact: true })} weighted`, 'pipeline')}
          ${tile('Collected this year', U.money(k.collected, { compact: true }), goal ? `${goalPct}% of ${U.money(goal, { compact: true })} goal` : 'Set a goal in Settings', 'wallet', `<div class="tile-spark">${C.spark(rev.map((r) => r.value))}</div>`)}
          ${tile('Win rate', k.winRate + '%', 'of closed deals', 'target')}
          ${tile('Outstanding', U.money(k.outstanding, { compact: true }), k.overdue ? `<span class="tone-bad">${U.money(k.overdue, { compact: true })} overdue</span>` : 'nothing overdue', 'clock')}
        </section>

        <section class="grid-2">
          <div class="card">
            <div class="card-head"><h2>${U.icon('sparkle', 18)} Next best actions</h2><span class="muted small">Ranked by value × urgency</span></div>
            ${acts.length ? `<ul class="actions-list">${acts.map((a) => `
              <li class="action-item">
                <span class="action-ic">${U.icon(a.icon, 16)}</span>
                <a class="action-main" href="${a.link}"><b>${U.esc(a.title)}</b><small>${U.esc(a.detail)}</small></a>
                ${a.ai ? `<button class="btn btn-soft btn-sm" data-action="ask-ai" data-q="${U.esc(a.ai)}" title="Draft with AI">${U.icon('sparkle', 14)} Draft</button>` : ''}
                ${a.taskId ? `<button class="btn btn-ghost btn-sm" data-action="task-done" data-id="${a.taskId}" title="Mark done">${U.icon('check', 14)}</button>` : ''}
              </li>`).join('')}</ul>` : U.empty('All quiet', 'Nothing needs you right now. Enjoy the calm.')}
          </div>

          <div class="card">
            <div class="card-head"><h2>${U.icon('trend', 18)} Forecast</h2><span class="legend"><i class="lg lg-solid"></i>Weighted<i class="lg lg-ghost"></i>Best case</span></div>
            ${C.bars(fc.map((m) => ({ label: m.label, value: Math.round(m.weighted), ghost: Math.round(m.best) })), { label: 'Weighted forecast by month', height: 190 })}
            <p class="muted small mt-8">Weighted by stage probability and each deal's health score.</p>
          </div>
        </section>

        <section class="grid-3">
          <div class="card">
            <div class="card-head"><h2>Pipeline</h2><a class="link" href="#/deals">Open board ${U.icon('arrowRight', 14)}</a></div>
            <div class="stage-bars">${stages.map((x) => `
              <a class="stage-bar" href="#/deals"><span class="stage-name"><i class="stage-dot st-${x.s.id}"></i>${x.s.name}</span><span class="stage-track"><span style="width:${Math.max(3, (x.v / maxStage) * 100)}%"></span></span><span class="stage-val">${U.money(x.v, { compact: true })}<small>${x.n}</small></span></a>`).join('')}
            </div>
          </div>

          <div class="card">
            <div class="card-head"><h2>Your tasks</h2><button class="link" data-action="new-task">${U.icon('plus', 14)} Add</button></div>
            ${myTasks.length ? `<ul class="task-mini">${myTasks.map((t) => `
              <li><button class="check ${t.status === 'done' ? 'on' : ''}" data-action="task-done" data-id="${t.id}" aria-label="Complete ${U.esc(t.title)}">${U.icon('check', 12)}</button><span class="grow">${U.esc(t.title)}</span><span class="due ${U.daysUntil(t.due) < 0 ? 'late' : ''}">${U.dueLabel(t.due)}</span></li>`).join('')}</ul>` : U.empty('Inbox zero, task edition', 'Nothing assigned to you.')}
          </div>

          <div class="card">
            <div class="card-head"><h2>Cash collected</h2><a class="link" href="#/finance">Finance ${U.icon('arrowRight', 14)}</a></div>
            ${C.bars(rev.map((r, i) => ({ label: r.label, value: r.value, highlight: i === rev.length - 1 })), { label: 'Cash collected by month', height: 170, width: 320 })}
            ${goal ? `<div class="goal"><div class="goal-bar"><span style="width:${Math.min(100, goalPct)}%"></span></div><span class="small muted">${goalPct}% of yearly goal</span></div>` : ''}
          </div>
        </section>

        <section class="card">
          <div class="card-head"><h2>Recently</h2></div>
          <ul class="timeline">${st.activities.slice(0, 7).map((a) => {
            const d = a.refType === 'deal' ? S.get('deals', a.refId) : null;
            const who = S.get('team', a.by);
            return `<li><span class="tl-ic tl-${a.type}">${U.icon({ call: 'phone', email: 'mail', meeting: 'calendar', note: 'note', stage: 'pipeline' }[a.type] || 'note', 14)}</span><div><div>${U.esc(a.text)}</div><small class="muted">${who ? U.esc(who.name) + ' · ' : ''}${d ? `<a href="#/deals/${d.id}">${U.esc(d.title)}</a> · ` : ''}${U.ago(a.at)}</small></div></li>`;
          }).join('')}</ul>
        </section>`;
      return { title: 'Home', html };
    },
  };

  Nook.actions['task-done'] = (el) => {
    const t = S.get('tasks', el.dataset.id);
    if (!t) return;
    S.update('tasks', t.id, { status: t.status === 'done' ? 'todo' : 'done' });
    if (t.status === 'done') U.toast('Nice. One less thing.', { undo: true });
  };
})();
