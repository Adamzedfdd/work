/* Nook Travel — Tasks: list (grouped by due date) and board, linked to trips. */
(function () {
  const S = Nook.store, U = Nook.ui;
  let mode = 'list', who = 'all';
  const COLS = [['todo', 'To do'], ['doing', 'In progress'], ['done', 'Done']];
  const today = () => new Date().toISOString().slice(0, 10);

  function taskRow(t) {
    const as = S.get('team', t.assigneeId);
    const trip = t.tripId ? S.get('trips', t.tripId) : null;
    const late = t.status !== 'done' && t.due && t.due < today();
    return `<li class="task-row ${t.status === 'done' ? 'is-done' : ''}" data-id="${t.id}">
      <button class="check ${t.status === 'done' ? 'on' : ''}" data-action="task-done" data-id="${t.id}" aria-label="Toggle ${U.esc(t.title)}">${U.icon('check', 12)}</button>
      <span class="prio p-${t.priority}" title="${t.priority} priority"></span>
      <button class="task-title" data-action="edit-task" data-id="${t.id}">${U.esc(t.title)}</button>
      <span class="task-tags">${trip ? `<a class="chip chip-sm" href="#/trips/${trip.id}">${U.icon('map', 11)} ${U.esc(trip.title)}</a>` : ''}</span>
      <span class="due ${late ? 'late' : ''}">${t.due ? U.dueLabel(t.due) : ''}</span>
      ${as ? U.avatar(as.name, as.color, 'xs') : ''}
    </li>`;
  }

  function groups(list) {
    const t = today();
    const wk = S.daysFromNow(7);
    const g = { Overdue: [], Today: [], 'This week': [], Later: [], 'No date': [], Done: [] };
    for (const x of list) {
      if (x.status === 'done') g.Done.push(x);
      else if (!x.due) g['No date'].push(x);
      else if (x.due < t) g.Overdue.push(x);
      else if (x.due === t) g.Today.push(x);
      else if (x.due <= wk) g['This week'].push(x);
      else g.Later.push(x);
    }
    return g;
  }

  function boardHTML(list, attrs = '') {
    return `<div class="board board-3" ${attrs}>${COLS.map(([id, name]) => {
      const ts = list.filter((t) => t.status === id);
      return `<div class="col"><div class="col-head"><span>${name}</span><span class="muted small">${ts.length}</span></div>
        <div class="col-body" data-tdrop="${id}">${ts.map((t) => { const as = S.get('team', t.assigneeId); return `<div class="task-card" draggable="true" data-id="${t.id}"><span class="prio p-${t.priority}"></span><button class="task-title" data-action="edit-task" data-id="${t.id}">${U.esc(t.title)}</button><div class="row gap-8 mt-8"><span class="due ${t.status !== 'done' && t.due && t.due < today() ? 'late' : ''}">${t.due ? U.dueLabel(t.due) : ''}</span><span class="grow"></span>${as ? U.avatar(as.name, as.color, 'xs') : ''}</div></div>`; }).join('') || '<div class="col-empty">Nothing here</div>'}</div></div>`;
    }).join('')}</div>`;
  }

  function wireBoard(root) {
    let drag = null;
    root.querySelectorAll('.task-card').forEach((c) => {
      c.addEventListener('dragstart', (e) => { drag = c.dataset.id; c.classList.add('dragging'); e.dataTransfer.setData('text/plain', drag); });
      c.addEventListener('dragend', () => c.classList.remove('dragging'));
    });
    root.querySelectorAll('[data-tdrop]').forEach((z) => {
      z.addEventListener('dragover', (e) => { e.preventDefault(); z.classList.add('over'); });
      z.addEventListener('dragleave', () => z.classList.remove('over'));
      z.addEventListener('drop', (e) => { e.preventDefault(); const id = drag || e.dataTransfer.getData('text/plain'); S.update('tasks', id, { status: z.dataset.tdrop }); });
    });
  }

  // natural-ish quick add: "Call Lars tomorrow !high @maya"
  function quickParse(text) {
    let title = text, due = null, priority = 'medium', assigneeId = 'u_me';
    const lower = text.toLowerCase();
    if (/!high|!!|urgent/.test(lower)) priority = 'high';
    else if (/!low/.test(lower)) priority = 'low';
    const at = lower.match(/@(\w+)/);
    if (at) { const m = S.all('team').find((t) => t.name.toLowerCase().startsWith(at[1])); if (m) assigneeId = m.id; }
    if (/\btoday\b/.test(lower)) due = S.daysFromNow(0);
    else if (/\btomorrow\b/.test(lower)) due = S.daysFromNow(1);
    else if (/next week/.test(lower)) due = S.daysFromNow(7);
    else { const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']; days.forEach((d, i) => { if (new RegExp('\\b(on )?' + d + '\\b').test(lower)) due = S.daysFromNow(((i - new Date().getDay() + 7) % 7) || 7); }); }
    title = title.replace(/!high|!low|!!|@\w+|\b(today|tomorrow|next week|(on )?(sunday|monday|tuesday|wednesday|thursday|friday|saturday))\b/gi, '').replace(/\s+/g, ' ').trim();
    return { title, due, priority, assigneeId };
  }

  Nook.views.tasks = {
    render() {
      const st = S.state;
      const list = st.tasks.filter((t) => who === 'all' || t.assigneeId === 'u_me');
      const g = groups(list);
      const html = `
        <div class="page-head">
          <div><h1 class="display-sm">Tasks</h1><p class="muted">${list.filter((t) => t.status !== 'done').length} open${g.Overdue.length ? ` · <span class="tone-bad">${g.Overdue.length} overdue</span>` : ''}</p></div>
          <div class="row gap-8 wrap">
            <div class="seg"><button class="seg-btn ${who === 'me' ? 'on' : ''}" data-action="t-who" data-v="me">Mine</button><button class="seg-btn ${who === 'all' ? 'on' : ''}" data-action="t-who" data-v="all">Everyone</button></div>
            <div class="seg"><button class="seg-btn ${mode === 'list' ? 'on' : ''}" data-action="t-mode" data-v="list">List</button><button class="seg-btn ${mode === 'board' ? 'on' : ''}" data-action="t-mode" data-v="board">Board</button></div>
            <button class="btn btn-soft" data-action="ask-ai" data-q="Look at the open tasks and upcoming departures and plan this week for the team: what to do each day, who should own what (by specialty and load), and what can wait.">${U.icon('sparkle', 16)} Plan my week</button>
          </div>
        </div>
        <form class="quick-task" id="quick-task">${U.icon('plus', 18)}<input id="qt" placeholder="Add a task… try “Call Hannah about the balance friday !high @maya”" data-live="1" aria-label="Quick add task"><button class="btn btn-primary btn-sm" type="submit">Add</button></form>
        ${mode === 'board' ? boardHTML(list) : Object.entries(g).filter(([, v]) => v.length).map(([k, v]) => `
          <section class="task-group ${k === 'Done' ? 'collapsed-ish' : ''}"><h3 class="group-title ${k === 'Overdue' ? 'tone-bad' : ''}">${k} <span class="muted">${v.length}</span></h3><ul class="task-list">${v.map(taskRow).join('')}</ul></section>`).join('') || U.empty('Nothing to do', 'Add a task above.')}`;
      return { title: 'Tasks', html };
    },
    mount(root) {
      const f = root.querySelector('#quick-task');
      if (f) f.addEventListener('submit', (e) => {
        e.preventDefault();
        const v = root.querySelector('#qt').value.trim();
        if (!v) return;
        const p = quickParse(v);
        S.add('tasks', Object.assign(p, { status: 'todo', tripId: null }));
        U.toast('Added' + (p.due ? ' · ' + U.dueLabel(p.due) : ''), { undo: true });
        setTimeout(() => { const n = document.getElementById('qt'); if (n) n.focus(); }, 50);
      });
      wireBoard(root);
    },
  };


  function taskForm(t = {}) {
    const st = S.state;
    const trips = st.trips.filter((x) => x.stage !== 'lost' && (x.stage !== 'completed' || x.id === t.tripId || Nook.insights.daysSince(x.end + 'T12:00:00') < 30));
    return `
      ${U.field('Task', U.input('title', t.title || '', 'text', 'required'))}
      <div class="form-2">${U.field('Due', U.input('due', t.due || '', 'date'))}${U.field('Priority', U.select('priority', ['low', 'medium', 'high'], t.priority || 'medium'))}</div>
      <div class="form-2">${U.field('Assignee', U.select('assigneeId', st.team.map((m) => [m.id, m.name]), t.assigneeId || 'u_me'))}${U.field('Status', U.select('status', COLS, t.status || 'todo'))}</div>
      ${U.field('Trip', U.select('tripId', [['', '—'], ...trips.map((x) => [x.id, x.title])], t.tripId || ''))}`;
  }
  const clean = (v) => ({ title: v.title, due: v.due || null, priority: v.priority, assigneeId: v.assigneeId, status: v.status, tripId: v.tripId || null });

  Object.assign(Nook.actions, {
    't-mode': (el) => { mode = el.dataset.v; Nook.render(); },
    't-who': (el) => { who = el.dataset.v; Nook.render(); },
    'new-task': (el) => {
      const tripId = el && el.dataset && el.dataset.trip;
      const trip = tripId && S.get('trips', tripId);
      const pre = { tripId, due: S.daysFromNow(1), assigneeId: trip ? trip.ownerId : 'u_me' };
      U.modal({ title: 'New task', body: taskForm(pre), submitLabel: 'Add task', onSubmit: (v) => { S.add('tasks', clean(v)); U.toast('Task added', { undo: true }); } });
    },
    'edit-task': (el) => {
      const t = S.get('tasks', el.dataset.id);
      if (!t) return;
      U.modal({ title: 'Edit task', body: taskForm(t), onSubmit: (v) => { S.update('tasks', t.id, clean(v)); }, danger: { label: 'Delete', onClick: () => { S.remove('tasks', t.id); U.toast('Deleted', { undo: true }); } } });
    },
  });
})();
