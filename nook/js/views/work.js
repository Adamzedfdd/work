/* Nook — Tasks & Projects. */
(function () {
  const S = Nook.store, U = Nook.ui;
  let mode = 'list', who = 'all';
  const COLS = [['todo', 'To do'], ['doing', 'In progress'], ['done', 'Done']];
  const today = () => new Date().toISOString().slice(0, 10);

  function taskRow(t) {
    const as = S.get('team', t.assigneeId);
    const proj = t.projectId ? S.get('projects', t.projectId) : null;
    const deal = t.dealId ? S.get('deals', t.dealId) : null;
    const late = t.status !== 'done' && t.due && t.due < today();
    return `<li class="task-row ${t.status === 'done' ? 'is-done' : ''}" data-id="${t.id}">
      <button class="check ${t.status === 'done' ? 'on' : ''}" data-action="task-done" data-id="${t.id}" aria-label="Toggle ${U.esc(t.title)}">${U.icon('check', 12)}</button>
      <span class="prio p-${t.priority}" title="${t.priority} priority"></span>
      <button class="task-title" data-action="edit-task" data-id="${t.id}">${U.esc(t.title)}</button>
      <span class="task-tags">${proj ? `<a class="chip chip-sm" href="#/projects/${proj.id}"><i class="proj-dot pc-${proj.color}"></i>${U.esc(proj.name)}</a>` : ''}${deal ? `<a class="chip chip-sm" href="#/deals/${deal.id}">${U.icon('pipeline', 11)} ${U.esc(deal.title.split('—')[0].trim())}</a>` : ''}</span>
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
            <button class="btn btn-soft" data-action="ask-ai" data-q="Look at my open tasks and plan my week: what to do each day, what to delegate to whom, and what to drop.">${U.icon('sparkle', 16)} Plan my week</button>
          </div>
        </div>
        <form class="quick-task" id="quick-task">${U.icon('plus', 18)}<input id="qt" placeholder="Add a task… try “Send proposal to Priya friday !high @maya”" data-live="1" aria-label="Quick add task"><button class="btn btn-primary btn-sm" type="submit">Add</button></form>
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
        S.add('tasks', Object.assign(p, { status: 'todo', projectId: null, dealId: null }));
        U.toast('Added' + (p.due ? ' · ' + U.dueLabel(p.due) : ''), { undo: true });
        setTimeout(() => { const n = document.getElementById('qt'); if (n) n.focus(); }, 50);
      });
      wireBoard(root);
    },
  };

  // ---------- Projects ----------
  Nook.views.projects = {
    render(id) {
      if (id) return projectPage(id);
      const st = S.state;
      const html = `
        <div class="page-head"><div><h1 class="display-sm">Projects</h1><p class="muted">${st.projects.filter((p) => p.status === 'active').length} active</p></div><button class="btn btn-primary" data-action="new-project">${U.icon('plus', 16)} Project</button></div>
        <div class="co-grid">${st.projects.map((p) => {
          const ts = st.tasks.filter((t) => t.projectId === p.id);
          const done = ts.filter((t) => t.status === 'done').length;
          const pct = ts.length ? Math.round((done / ts.length) * 100) : 0;
          const co = p.companyId ? S.get('companies', p.companyId) : null;
          const people = [...new Set(ts.map((t) => t.assigneeId))].map((id) => S.get('team', id)).filter(Boolean);
          const dleft = U.daysUntil(p.due);
          return `<a class="card proj-card pc-border-${p.color}" href="#/projects/${p.id}">
            <div class="row gap-8"><i class="proj-dot pc-${p.color}"></i><b class="grow">${U.esc(p.name)}</b><span class="chip chip-sm">${p.status}</span></div>
            <small class="muted">${co ? U.esc(co.name) + ' · ' : ''}due ${U.date(p.due)}${dleft != null && dleft < 0 ? ' · <span class="tone-bad">late</span>' : ''}</small>
            <div class="progress"><span style="width:${pct}%"></span></div>
            <div class="row gap-8"><small class="muted grow">${done}/${ts.length} tasks · ${pct}%</small><div class="av-stack">${people.map((m) => U.avatar(m.name, m.color, 'xs')).join('')}</div></div>
          </a>`;
        }).join('') || U.empty('No projects yet', 'Won deals can create them automatically.')}</div>`;
      return { title: 'Projects', html };
    },
    mount(root) { wireBoard(root); },
  };

  function projectPage(id) {
    const p = S.get('projects', id);
    if (!p) return { title: 'Projects', html: U.empty('Project not found', '', '<a class="btn btn-soft" href="#/projects">Back</a>') };
    const ts = S.where('tasks', (t) => t.projectId === p.id);
    const done = ts.filter((t) => t.status === 'done').length;
    const html = `
      <a class="back" href="#/projects">${U.icon('arrowRight', 14, 'flip')} Projects</a>
      <div class="page-head"><div><h1 class="display-sm"><i class="proj-dot pc-${p.color} big"></i> ${U.esc(p.name)}</h1><p class="muted">${done}/${ts.length} done · due ${U.date(p.due, { month: 'long', day: 'numeric' })}</p></div>
        <div class="row gap-8 wrap"><button class="btn btn-ghost" data-action="edit-project" data-id="${p.id}">${U.icon('edit', 16)} Edit</button><button class="btn btn-soft" data-action="ask-ai" data-q="${U.esc(`Break project ${p.id} ("${p.name}") into the remaining concrete tasks we still need, with owners and due dates, and create them.`)}">${U.icon('sparkle', 16)} Plan with AI</button><button class="btn btn-primary" data-action="new-task" data-project="${p.id}">${U.icon('plus', 16)} Task</button></div></div>
      <div class="progress big"><span style="width:${ts.length ? (done / ts.length) * 100 : 0}%"></span></div>
      ${boardHTML(ts)}`;
    return { title: `<a href="#/projects">Projects</a> <span class="sep">/</span> ${U.esc(p.name)}`, plainTitle: p.name, html };
  }

  function taskForm(t = {}) {
    const st = S.state;
    return `
      ${U.field('Task', U.input('title', t.title || '', 'text', 'required'))}
      <div class="form-2">${U.field('Due', U.input('due', t.due || '', 'date'))}${U.field('Priority', U.select('priority', ['low', 'medium', 'high'], t.priority || 'medium'))}</div>
      <div class="form-2">${U.field('Assignee', U.select('assigneeId', st.team.map((m) => [m.id, m.name]), t.assigneeId || 'u_me'))}${U.field('Status', U.select('status', COLS, t.status || 'todo'))}</div>
      <div class="form-2">${U.field('Project', U.select('projectId', [['', '—'], ...st.projects.map((p) => [p.id, p.name])], t.projectId || ''))}${U.field('Deal', U.select('dealId', [['', '—'], ...st.deals.filter(Nook.insights.isOpen).map((d) => [d.id, d.title])], t.dealId || ''))}</div>`;
  }
  const clean = (v) => ({ title: v.title, due: v.due || null, priority: v.priority, assigneeId: v.assigneeId, status: v.status, projectId: v.projectId || null, dealId: v.dealId || null });

  Object.assign(Nook.actions, {
    't-mode': (el) => { mode = el.dataset.v; Nook.render(); },
    't-who': (el) => { who = el.dataset.v; Nook.render(); },
    'new-task': (el) => {
      const pre = { projectId: el && el.dataset && el.dataset.project, dealId: el && el.dataset && el.dataset.deal, due: S.daysFromNow(1) };
      U.modal({ title: 'New task', body: taskForm(pre), submitLabel: 'Add task', onSubmit: (v) => { S.add('tasks', clean(v)); U.toast('Task added', { undo: true }); } });
    },
    'edit-task': (el) => {
      const t = S.get('tasks', el.dataset.id);
      if (!t) return;
      U.modal({ title: 'Edit task', body: taskForm(t), onSubmit: (v) => { S.update('tasks', t.id, clean(v)); }, danger: { label: 'Delete', onClick: () => { S.remove('tasks', t.id); U.toast('Deleted', { undo: true }); } } });
    },
    'new-project': () => U.modal({ title: 'New project', body: projectForm(), submitLabel: 'Create', onSubmit: (v) => { const p = S.add('projects', Object.assign(v, { status: 'active', companyId: v.companyId || null })); location.hash = '#/projects/' + p.id; } }),
    'edit-project': (el) => {
      const p = S.get('projects', el.dataset.id);
      U.modal({ title: 'Edit project', body: projectForm(p), onSubmit: (v) => S.update('projects', p.id, Object.assign(v, { companyId: v.companyId || null })), danger: { label: 'Delete', onClick: () => { S.remove('projects', p.id); location.hash = '#/projects'; U.toast('Deleted', { undo: true }); } } });
    },
  });

  function projectForm(p = {}) {
    return `${U.field('Name', U.input('name', p.name || '', 'text', 'required'))}
      <div class="form-2">${U.field('Client', U.select('companyId', [['', 'Internal'], ...S.state.companies.map((c) => [c.id, c.name])], p.companyId || ''))}${U.field('Due', U.input('due', p.due || S.daysFromNow(30), 'date'))}</div>
      <div class="form-2">${U.field('Color', U.select('color', ['clay', 'sage', 'sky', 'plum', 'honey'], p.color || 'sage'))}${U.field('Status', U.select('status', ['active', 'paused', 'done'], p.status || 'active'))}</div>`;
  }
})();
