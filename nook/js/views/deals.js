/* Nook — Pipeline: drag-and-drop board, deal health, deal room. */
(function () {
  const S = Nook.store, U = Nook.ui, I = Nook.insights, C = Nook.charts;
  let ownerFilter = 'all';
  let showClosed = false;

  const companyName = (id) => (S.get('companies', id) || {}).name || '—';

  function card(d) {
    const h = I.dealHealth(d);
    const owner = S.get('team', d.ownerId);
    const contact = d.contactId ? S.get('contacts', d.contactId) : null;
    return `<a class="deal-card" href="#/deals/${d.id}" draggable="true" data-id="${d.id}">
      <div class="deal-top"><span class="deal-co">${U.esc(companyName(d.companyId))}</span><span class="health h-${h.tone}" title="${U.esc(h.reasons.join(' · '))}">${h.score}</span></div>
      <div class="deal-title">${U.esc(d.title.includes('—') ? d.title.split('—')[1].trim() : d.title)}</div>
      <div class="deal-meta"><b>${U.money(d.value, { compact: true })}</b><span class="${U.daysUntil(d.closeDate) < 0 ? 'tone-bad' : ''}">${U.icon('calendar', 12)} ${U.date(d.closeDate)}</span></div>
      <div class="deal-foot">${owner ? U.avatar(owner.name, owner.color, 'xs') : ''}<span class="muted small">${contact ? U.esc(contact.name) : ''}</span><span class="muted small right">${h.quiet != null && h.quiet < 999 ? U.esc(h.quiet + 'd quiet') : ''}</span></div>
    </a>`;
  }

  function board() {
    const st = S.state;
    const deals = st.deals.filter((d) => ownerFilter === 'all' || d.ownerId === ownerFilter);
    const cols = S.STAGES.map((s) => {
      const ds = deals.filter((d) => d.stage === s.id);
      const total = ds.reduce((a, d) => a + d.value, 0);
      const closed = s.id === 'won' || s.id === 'lost';
      const hide = closed && !showClosed;
      return `<div class="col ${closed ? 'col-closed' : ''}" data-stage="${s.id}">
        <div class="col-head"><span><i class="stage-dot st-${s.id}"></i>${s.name}</span><span class="muted small">${ds.length} · ${U.money(total, { compact: true })}</span></div>
        <div class="col-body" data-drop="${s.id}">${hide ? `<div class="col-empty">${s.id === 'won' ? 'Drop here to close as won' : 'Drop here to mark lost'}</div>` : ds.map(card).join('') || `<div class="col-empty">Drop a deal here</div>`}</div>
        ${closed ? '' : `<button class="col-add" data-action="new-deal" data-stage="${s.id}">${U.icon('plus', 14)} Add deal</button>`}
      </div>`;
    });
    if (showClosed) return `<div class="board">${cols.join('')}</div>`;
    return `<div class="board board-slim-closed">${cols.slice(0, 4).join('')}<div class="col-stack">${cols.slice(4).join('')}</div></div>`;
  }

  Nook.views.deals = {
    render(id) {
      if (id) return dealRoom(id);
      const st = S.state;
      const k = I.kpis();
      const html = `
        <div class="page-head">
          <div><h1 class="display-sm">Pipeline</h1><p class="muted">${k.openCount} open · ${U.money(k.pipeline)} total · ${U.money(k.weighted)} weighted · ${k.atRisk.length} at risk</p></div>
          <div class="row gap-8 wrap">
            <div class="seg" role="group" aria-label="Owner">${[['all', 'Everyone'], ...st.team.map((t) => [t.id, t.name.split(' ')[0]])].map(([v, l]) => `<button class="seg-btn ${ownerFilter === v ? 'on' : ''}" data-action="deal-owner" data-v="${v}">${U.esc(l)}</button>`).join('')}</div>
            <label class="switch"><input type="checkbox" data-toggle="deal-closed" ${showClosed ? 'checked' : ''}><span></span>Show closed</label>
            <button class="btn btn-soft" data-action="ask-ai" data-q="Review my pipeline. Which deals are at risk, why, and what exactly should we do about each this week?">${U.icon('sparkle', 16)} Review with AI</button>
            <button class="btn btn-primary" data-action="new-deal">${U.icon('plus', 16)} Deal</button>
          </div>
        </div>
        ${board()}`;
      return { title: 'Pipeline', html };
    },
    mount(root) {
      let dragId = null;
      root.querySelectorAll('.deal-card').forEach((c) => {
        c.addEventListener('dragstart', (e) => { dragId = c.dataset.id; c.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', dragId); });
        c.addEventListener('dragend', () => { c.classList.remove('dragging'); root.querySelectorAll('.col-body').forEach((b) => b.classList.remove('over')); });
      });
      root.querySelectorAll('[data-drop]').forEach((zone) => {
        zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('over'); });
        zone.addEventListener('dragleave', () => zone.classList.remove('over'));
        zone.addEventListener('drop', (e) => {
          e.preventDefault();
          const id = dragId || e.dataTransfer.getData('text/plain');
          const stage = zone.dataset.drop;
          const d = S.get('deals', id);
          if (!d || d.stage === stage) return;
          S.update('deals', id, { stage });
          if (stage === 'won') { U.toast(`${d.title.split('—')[0].trim()} won — automations are on it.`, { undo: true, ms: 4500 }); confetti(); }
          else U.toast(`Moved to ${S.stageName(stage)}`, { undo: true });
        });
      });
      root.querySelectorAll('[data-toggle="deal-closed"]').forEach((cb) => cb.addEventListener('change', () => { showClosed = cb.checked; Nook.render(); }));
      const logForm = root.querySelector('#log-form');
      if (logForm) logForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(logForm);
        const text = String(fd.get('text') || '').trim();
        if (!text) return;
        const deal = S.get('deals', logForm.dataset.deal);
        S.add('activities', { type: fd.get('type'), refType: 'deal', refId: deal.id, text, at: new Date().toISOString(), by: 'u_me' }, { skipAutomations: true });
        if (deal.contactId) S.update('contacts', deal.contactId, { lastContactAt: new Date().toISOString() });
        U.toast('Logged');
      });
    },
  };

  function dealRoom(id) {
    const d = S.get('deals', id);
    if (!d) return { title: 'Pipeline', html: U.empty('Deal not found', 'It may have been deleted.', '<a class="btn btn-soft" href="#/deals">Back to pipeline</a>') };
    const h = I.dealHealth(d);
    const co = S.get('companies', d.companyId);
    const contact = d.contactId ? S.get('contacts', d.contactId) : null;
    const owner = S.get('team', d.ownerId);
    const acts = S.where('activities', (a) => a.refType === 'deal' && a.refId === d.id);
    const tasks = S.where('tasks', (t) => t.dealId === d.id);
    const stageIdx = S.STAGES.findIndex((s) => s.id === d.stage);
    const html = `
      <a class="back" href="#/deals">${U.icon('arrowRight', 14, 'flip')} Pipeline</a>
      <div class="page-head">
        <div><p class="eyebrow">${U.esc(co ? co.name : 'No company')}</p><h1 class="display-sm">${U.esc(d.title)}</h1>
          <p class="muted">${U.money(d.value)} · closes ${U.date(d.closeDate, { month: 'short', day: 'numeric', year: 'numeric' })} · owned by ${U.esc(owner ? owner.name : '—')}</p></div>
        <div class="row gap-8 wrap">
          <button class="btn btn-ghost" data-action="edit-deal" data-id="${d.id}">${U.icon('edit', 16)} Edit</button>
          <button class="btn btn-soft" data-action="ask-ai" data-q="${U.esc(`Look at deal ${d.id} ("${d.title}"). Summarize where it stands in 3 bullets, then suggest the single best next step and draft the message for it.`)}">${U.icon('sparkle', 16)} Next step with AI</button>
        </div>
      </div>
      <div class="stepper">${S.STAGES.filter((s) => s.id !== 'lost').map((s, i) => `<button class="step ${s.id === d.stage ? 'on' : ''} ${i < stageIdx && d.stage !== 'lost' ? 'past' : ''}" data-action="deal-stage" data-id="${d.id}" data-stage="${s.id}">${s.name}</button>`).join('')}<button class="step step-lost ${d.stage === 'lost' ? 'on' : ''}" data-action="deal-stage" data-id="${d.id}" data-stage="lost">Lost</button></div>
      <div class="grid-room">
        <div class="stack">
          <div class="card">
            <div class="card-head"><h2>Log a touchpoint</h2></div>
            <form id="log-form" data-deal="${d.id}" class="log-form">
              <div class="seg" role="radiogroup">${['note', 'call', 'email', 'meeting'].map((t, i) => `<label class="seg-btn"><input type="radio" name="type" value="${t}" ${i === 0 ? 'checked' : ''}>${U.icon({ note: 'note', call: 'phone', email: 'mail', meeting: 'calendar' }[t], 14)} ${t}</label>`).join('')}</div>
              <textarea class="input" name="text" rows="3" placeholder="What happened? Paste call notes here — the copilot can summarize them." data-live="1"></textarea>
              <div class="row gap-8 end"><button type="button" class="btn btn-ghost btn-sm" data-action="ai-summarize-notes" data-id="${d.id}">${U.icon('sparkle', 14)} Summarize & log with AI</button><button class="btn btn-primary btn-sm" type="submit">Log it</button></div>
            </form>
          </div>
          <div class="card">
            <div class="card-head"><h2>Timeline</h2></div>
            ${acts.length ? `<ul class="timeline">${acts.map((a) => `<li><span class="tl-ic tl-${a.type}">${U.icon({ call: 'phone', email: 'mail', meeting: 'calendar', note: 'note', stage: 'pipeline' }[a.type] || 'note', 14)}</span><div><div>${U.esc(a.text)}</div><small class="muted">${U.esc((S.get('team', a.by) || {}).name || '')} · ${U.ago(a.at)}</small></div></li>`).join('')}</ul>` : U.empty('No history yet', 'Log your first touchpoint above.')}
          </div>
        </div>
        <div class="stack">
          <div class="card health-card">
            <div class="row gap-12">${C.ring(h.score, 64, 'Health ' + h.score)}<div><div class="health-score">${h.score}<small>/100</small></div><span class="chip chip-${h.tone}">${h.label}</span></div></div>
            <ul class="reasons">${h.reasons.map((r) => `<li>${U.esc(r)}</li>`).join('')}</ul>
          </div>
          <div class="card">
            <div class="card-head"><h2>People</h2></div>
            ${contact ? `<a class="person-row" href="#/contacts/${contact.id}">${U.avatar(contact.name, contact.color)}<div><b>${U.esc(contact.name)}</b><small class="muted">${U.esc(contact.title)}</small></div></a>
              <div class="row gap-8 mt-8"><a class="btn btn-ghost btn-sm" href="mailto:${U.esc(contact.email)}">${U.icon('mail', 14)} Email</a><a class="btn btn-ghost btn-sm" href="tel:${U.esc(contact.phone)}">${U.icon('phone', 14)} Call</a></div>` : '<p class="muted">No contact linked.</p>'}
            ${co ? `<a class="person-row mt-12" href="#/companies/${co.id}"><span class="co-logo">${U.esc(U.initials(co.name))}</span><div><b>${U.esc(co.name)}</b><small class="muted">${U.esc(co.industry)} · ${U.esc(co.city)}</small></div></a>` : ''}
          </div>
          <div class="card">
            <div class="card-head"><h2>Next steps</h2><button class="link" data-action="new-task" data-deal="${d.id}">${U.icon('plus', 14)} Add</button></div>
            ${tasks.length ? `<ul class="task-mini">${tasks.map((t) => `<li><button class="check ${t.status === 'done' ? 'on' : ''}" data-action="task-done" data-id="${t.id}" aria-label="Toggle ${U.esc(t.title)}">${U.icon('check', 12)}</button><span class="grow ${t.status === 'done' ? 'strike' : ''}">${U.esc(t.title)}</span><span class="due">${U.dueLabel(t.due)}</span></li>`).join('')}</ul>` : '<p class="muted small">No next step yet — deals without one tend to drift.</p>'}
          </div>
          <div class="card">
            <div class="card-head"><h2>Notes</h2></div>
            <p class="notes">${U.esc(d.notes || 'No notes yet.')}</p>
          </div>
        </div>
      </div>`;
    return { title: `<a href="#/deals">Pipeline</a> <span class="sep">/</span> ${U.esc(d.title.split('—')[0].trim())}`, plainTitle: d.title, html };
  }

  function dealForm(d = {}) {
    const st = S.state;
    return `
      ${U.field('Title', U.input('title', d.title || '', 'text', 'required placeholder="Company — what they want"'))}
      <div class="form-2">
        ${U.field('Value', U.input('value', d.value || '', 'number', 'min="0" step="100" required'))}
        ${U.field('Stage', U.select('stage', S.STAGES.map((s) => [s.id, s.name]), d.stage || 'lead'))}
      </div>
      <div class="form-2">
        ${U.field('Company', U.select('companyId', [['', '—'], ...st.companies.map((c) => [c.id, c.name])], d.companyId || ''))}
        ${U.field('Contact', U.select('contactId', [['', '—'], ...st.contacts.map((c) => [c.id, c.name])], d.contactId || ''))}
      </div>
      <div class="form-2">
        ${U.field('Owner', U.select('ownerId', st.team.map((t) => [t.id, t.name]), d.ownerId || 'u_me'))}
        ${U.field('Expected close', U.input('closeDate', d.closeDate || S.daysFromNow(30), 'date'))}
      </div>
      ${U.field('Notes', U.textarea('notes', d.notes || ''))}`;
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

  Object.assign(Nook.actions, {
    'deal-owner': (el) => { ownerFilter = el.dataset.v; Nook.render(); },
    'deal-stage': (el) => {
      const d = S.get('deals', el.dataset.id);
      if (!d || d.stage === el.dataset.stage) return;
      S.update('deals', d.id, { stage: el.dataset.stage });
      if (el.dataset.stage === 'won') { confetti(); U.toast('Won! Onboarding is being set up.', { undo: true }); } else U.toast(`Moved to ${S.stageName(el.dataset.stage)}`, { undo: true });
    },
    'new-deal': (el) => {
      const stage = el && el.dataset && el.dataset.stage;
      U.modal({ title: 'New deal', body: dealForm({ stage }), submitLabel: 'Create deal', onSubmit: (v) => {
        const d = S.add('deals', { title: v.title, value: +v.value || 0, stage: v.stage, companyId: v.companyId || null, contactId: v.contactId || null, ownerId: v.ownerId, closeDate: v.closeDate, notes: v.notes, stageChangedAt: new Date().toISOString() });
        U.toast('Deal created', { undo: true });
        location.hash = '#/deals/' + d.id;
      } });
    },
    'edit-deal': (el) => {
      const d = S.get('deals', el.dataset.id);
      U.modal({ title: 'Edit deal', body: dealForm(d), onSubmit: (v) => {
        S.update('deals', d.id, { title: v.title, value: +v.value || 0, stage: v.stage, companyId: v.companyId || null, contactId: v.contactId || null, ownerId: v.ownerId, closeDate: v.closeDate, notes: v.notes });
        U.toast('Saved', { undo: true });
      }, danger: { label: 'Delete', onClick: () => { S.remove('deals', d.id); location.hash = '#/deals'; U.toast('Deal deleted', { undo: true }); } } });
    },
    'ai-summarize-notes': (el) => {
      const ta = document.querySelector('#log-form textarea');
      const notes = ta ? ta.value.trim() : '';
      if (!notes) { U.toast('Paste some notes first'); return; }
      ta.value = '';
      Nook.askAI(`Here are raw notes from a conversation about deal ${el.dataset.id}. Summarize them into a crisp activity log entry (log it with log_activity), update the deal notes if something important changed, and create tasks for any commitments we made.\n\nNotes:\n${notes}`);
    },
  });
})();
