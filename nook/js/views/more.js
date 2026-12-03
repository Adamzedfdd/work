/* Nook — Docs, Inbox, Automations, Settings. */
(function () {
  const S = Nook.store, U = Nook.ui;

  // ---------- Docs ----------
  let editing = false;
  Nook.views.docs = {
    render(id) {
      const st = S.state;
      const docs = [...st.docs].sort((a, b) => (b.pinned - a.pinned) || (a.updatedAt < b.updatedAt ? 1 : -1));
      const doc = id ? S.get('docs', id) : docs[0];
      const html = `
        <div class="docs">
          <aside class="docs-list">
            <div class="row gap-8 pad-sm"><b class="grow">Docs</b><button class="icon-btn" data-action="new-doc" aria-label="New doc">${U.icon('plus', 16)}</button></div>
            ${docs.map((d) => `<a class="doc-link ${doc && d.id === doc.id ? 'on' : ''}" href="#/docs/${d.id}">${U.icon(d.pinned ? 'leaf' : 'doc', 15)}<span>${U.esc(d.title)}</span><small>${U.ago(d.updatedAt)}</small></a>`).join('') || '<p class="muted pad-sm">No docs yet.</p>'}
          </aside>
          <article class="doc-page card">
            ${doc ? (editing ? `
              <input class="doc-title-input" id="doc-title" value="${U.esc(doc.title)}" data-live="1" aria-label="Title">
              <textarea class="doc-editor" id="doc-body" data-live="1" aria-label="Body (markdown)">${U.esc(doc.body)}</textarea>
              <div class="row gap-8 end"><span class="muted small grow">Markdown: # heading, **bold**, - list, - [ ] checklist, | tables |</span><button class="btn btn-ghost" data-action="doc-cancel">Cancel</button><button class="btn btn-primary" data-action="doc-save" data-id="${doc.id}">Save</button></div>` : `
              <div class="row gap-8 doc-tools"><span class="muted small grow">Updated ${U.ago(doc.updatedAt)}</span>
                <button class="icon-btn" data-action="doc-pin" data-id="${doc.id}" title="${doc.pinned ? 'Unpin' : 'Pin'}" aria-label="Pin">${U.icon('leaf', 16, doc.pinned ? 'tone-good' : '')}</button>
                <button class="btn btn-soft btn-sm" data-action="ask-ai" data-q="${U.esc(`Read doc ${doc.id} ("${doc.title}") and suggest improvements, then tell me which parts are out of date compared to what's happening in the workspace.`)}">${U.icon('sparkle', 14)} Review</button>
                <button class="btn btn-ghost btn-sm" data-action="doc-edit">${U.icon('edit', 14)} Edit</button>
                <button class="icon-btn" data-action="doc-del" data-id="${doc.id}" aria-label="Delete doc">${U.icon('trash', 16)}</button></div>
              <div class="prose">${U.md(doc.body)}</div>`) : U.empty('Your team wiki', 'Write how you work, keep meeting notes, save proposals. The copilot reads these too.', '<button class="btn btn-primary" data-action="new-doc">New doc</button>')}
          </article>
        </div>`;
      return { title: 'Docs', html };
    },
  };
  Object.assign(Nook.actions, {
    'new-doc': () => { const d = S.add('docs', { title: 'Untitled', body: '# Untitled\n\nStart writing…', pinned: false, updatedAt: new Date().toISOString() }); editing = true; location.hash = '#/docs/' + d.id; Nook.render(); },
    'doc-edit': () => { editing = true; Nook.render(); },
    'doc-cancel': () => { editing = false; Nook.render(); },
    'doc-save': (el) => { const t = document.getElementById('doc-title').value.trim() || 'Untitled'; const b = document.getElementById('doc-body').value; editing = false; S.update('docs', el.dataset.id, { title: t, body: b, updatedAt: new Date().toISOString() }); U.toast('Saved', { undo: true }); },
    'doc-pin': (el) => { const d = S.get('docs', el.dataset.id); S.update('docs', d.id, { pinned: !d.pinned }); },
    'doc-del': (el) => { S.remove('docs', el.dataset.id); location.hash = '#/docs'; U.toast('Doc deleted', { undo: true }); },
  });
  window.addEventListener('hashchange', () => { editing = false; });

  // ---------- Inbox ----------
  Nook.views.inbox = {
    render() {
      const st = S.state;
      const acts = Nook.insights.nextActions(10);
      const html = `
        <div class="page-head"><div><h1 class="display-sm">Inbox</h1><p class="muted">Signals from automations and the things that need you.</p></div>
          <div class="row gap-8">${st.notifications.length ? '<button class="btn btn-ghost" data-action="notif-read">Mark all read</button><button class="btn btn-ghost" data-action="notif-clear">Clear</button>' : ''}</div></div>
        <div class="grid-2">
          <div class="card"><div class="card-head"><h2>${U.icon('bell', 18)} Notifications</h2></div>
            ${st.notifications.length ? `<ul class="notif-list">${st.notifications.map((n) => `<li class="${n.read ? '' : 'unread'}">${U.icon(n.kind === 'automation' ? 'zap' : 'bell', 15)}<div class="grow">${n.link ? `<a href="${U.esc(n.link)}">${U.esc(n.text)}</a>` : U.esc(n.text)}<small class="muted"> · ${U.ago(n.at)}</small></div></li>`).join('')}</ul>` : U.empty('All quiet', 'Automations will leave notes here.')}
          </div>
          <div class="card"><div class="card-head"><h2>${U.icon('sparkle', 18)} Needs you</h2></div>
            <ul class="actions-list">${acts.map((a) => `<li class="action-item"><span class="action-ic">${U.icon(a.icon, 16)}</span><a class="action-main" href="${a.link}"><b>${U.esc(a.title)}</b><small>${U.esc(a.detail)}</small></a>${a.ai ? `<button class="btn btn-soft btn-sm" data-action="ask-ai" data-q="${U.esc(a.ai)}">${U.icon('sparkle', 14)} Draft</button>` : ''}</li>`).join('')}</ul>
          </div>
        </div>`;
      // mark as read once viewed
      setTimeout(() => { if (st.notifications.some((n) => !n.read)) { st.notifications.forEach((n) => (n.read = true)); S.setSettings({}); } }, 1500);
      return { title: 'Inbox', html };
    },
  };
  Object.assign(Nook.actions, {
    'notif-read': () => { S.state.notifications.forEach((n) => (n.read = true)); S.setSettings({}); },
    'notif-clear': () => { S.state.notifications.length = 0; S.setSettings({}); },
  });

  // ---------- Automations ----------
  const TRIGGERS = { deal_stage: 'When a deal moves to a stage', deal_stale: 'When a deal goes quiet', invoice_overdue: 'When an invoice is overdue', contact_created: 'When a person is added', deal_created: 'When a deal is created' };
  const ACTIONS = { create_project: 'Create an onboarding project', create_task: 'Create a task', create_invoice: 'Draft a deposit invoice', notify: 'Send me a notification' };
  function describe(a) {
    const t = a.trigger;
    let when = TRIGGERS[t.type] || t.type;
    if (t.type === 'deal_stage') when = `When a deal moves to <b>${S.stageName(t.stage)}</b>`;
    if (t.type === 'deal_stale') when = `When a deal is quiet for <b>${t.days} days</b>`;
    const then = a.actions.map((x) => x.type === 'create_task' ? `create task “${U.esc(x.title)}”` : x.type === 'create_invoice' ? `draft a ${x.percent || 100}% invoice` : (ACTIONS[x.type] || x.type).toLowerCase()).join(', then ');
    return `${when}, ${then}.`;
  }
  Nook.views.automations = {
    render() {
      const st = S.state;
      const html = `
        <div class="page-head"><div><h1 class="display-sm">Automations</h1><p class="muted">Little helpers that keep the house in order.</p></div><button class="btn btn-primary" data-action="new-auto">${U.icon('plus', 16)} Automation</button></div>
        <div class="auto-list">${st.automations.map((a) => `
          <div class="card auto ${a.enabled ? '' : 'off'}">
            <span class="auto-ic">${U.icon('zap', 18)}</span>
            <div class="grow"><b>${U.esc(a.name)}</b><p class="muted small">${describe(a)}</p></div>
            <span class="muted small hide-sm">ran ${a.runs || 0}×</span>
            <label class="switch" title="${a.enabled ? 'On' : 'Off'}"><input type="checkbox" data-auto-toggle="${a.id}" ${a.enabled ? 'checked' : ''} aria-label="Enable ${U.esc(a.name)}"><span></span></label>
            <button class="icon-btn" data-action="del-auto" data-id="${a.id}" aria-label="Delete automation">${U.icon('trash', 16)}</button>
          </div>`).join('')}</div>
        <div class="card mt-16 tip">${U.icon('sparkle', 18)}<div><b>Tip</b><p class="muted small">Ask the copilot things like “when a deal is won, what should happen?” — it can create the tasks, invoices and docs for you on the spot.</p></div></div>`;
      return { title: 'Automations', html };
    },
    mount(root) {
      root.querySelectorAll('[data-auto-toggle]').forEach((cb) => cb.addEventListener('change', () => S.update('automations', cb.dataset.autoToggle, { enabled: cb.checked })));
    },
  };
  Object.assign(Nook.actions, {
    'del-auto': (el) => { S.remove('automations', el.dataset.id); U.toast('Removed', { undo: true }); },
    'new-auto': () => U.modal({ title: 'New automation', body: `
        ${U.field('Name', U.input('name', '', 'text', 'required placeholder="Say what it does"'))}
        <div class="form-2">${U.field('When', U.select('trigger', Object.entries(TRIGGERS)))}${U.field('Stage / days', U.input('param', 'won', 'text'), 'Stage id for stage triggers (lead, qualified, proposal, negotiation, won, lost) or number of quiet days')}</div>
        ${U.field('Then', Object.entries(ACTIONS).map(([k, l]) => `<label class="check-line"><input type="checkbox" name="act_${k}" ${k === 'notify' ? 'checked' : ''}> ${l}</label>`).join(''))}
        ${U.field('Task title (if creating a task)', U.input('taskTitle', 'Follow up'))}`,
      submitLabel: 'Create', onSubmit: (v) => {
        const trigger = { type: v.trigger };
        if (v.trigger === 'deal_stage') trigger.stage = (v.param || 'won').toLowerCase();
        if (v.trigger === 'deal_stale') trigger.days = parseInt(v.param, 10) || 14;
        const actions = Object.keys(ACTIONS).filter((k) => v['act_' + k]).map((k) => (k === 'create_task' ? { type: k, title: v.taskTitle || 'Follow up' } : k === 'create_invoice' ? { type: k, percent: 50 } : { type: k }));
        if (!actions.length) { U.toast('Pick at least one action'); return false; }
        S.add('automations', { name: v.name, enabled: true, trigger, actions, runs: 0 }, { skipAutomations: true });
      } }),
  });

  // ---------- Settings ----------
  Nook.views.settings = {
    render() {
      const s = S.state.settings;
      const html = `
        <div class="page-head"><div><h1 class="display-sm">Settings</h1><p class="muted">Make the place yours.</p></div></div>
        <div class="grid-2">
          <form class="card stack-form" id="set-general">
            <div class="card-head"><h2>Workspace</h2></div>
            ${U.field('Company name', U.input('companyName', s.companyName))}
            ${U.field('Your name', U.input('userName', s.userName, 'text', 'placeholder="So we can greet you properly"'))}
            <div class="form-2">${U.field('Currency', U.select('currency', ['USD', 'EUR', 'GBP', 'MAD', 'AED', 'SAR', 'CAD', 'AUD', 'JPY', 'INR', 'CHF'], s.currency))}${U.field('Yearly revenue goal', U.input('goal', s.goal, 'number', 'min="0" step="1000"'))}</div>
            <div class="form-2">${U.field('Theme', U.select('theme', [['auto', 'Follow system'], ['light', 'Morning (light)'], ['dark', 'Evening (dark)']], s.theme))}${U.field('Density', U.select('density', [['cozy', 'Cozy'], ['compact', 'Compact']], s.density))}</div>
            <div class="row end"><button class="btn btn-primary" type="submit">Save</button></div>
          </form>
          <form class="card stack-form" id="set-ai">
            <div class="card-head"><h2>${U.icon('sparkle', 18)} AI copilot</h2>${s.apiKey ? '<span class="chip chip-good">Connected</span>' : '<span class="chip">Offline mode</span>'}</div>
            ${U.field('Anthropic API key', `<input class="input" name="apiKey" type="password" value="${U.esc(s.apiKey)}" placeholder="sk-ant-…" autocomplete="off">`, 'Stored only in this browser\'s local storage and sent only to api.anthropic.com. Never included in exports. Use a key with a spend limit.')}
            ${U.field('Model', U.select('model', [['claude-opus-5-5', 'Claude Opus 5.5 — best (default)'], ['claude-sonnet-5-5', 'Claude Sonnet 5.5 — fast'], ['claude-haiku-5-5', 'Claude Haiku 5.5 — cheapest']], s.model))}
            <label class="check-line"><input type="checkbox" name="confirmAI" ${s.confirmAI ? 'checked' : ''}> Ask me before the copilot changes anything</label>
            <div class="row end gap-8">${s.apiKey ? '<button class="btn btn-ghost" type="button" data-action="forget-key">Forget key</button>' : ''}<button class="btn btn-primary" type="submit">Save</button></div>
          </form>
          <div class="card stack-form">
            <div class="card-head"><h2>Your data</h2></div>
            <p class="muted small">Everything lives in this browser. Back it up, move it, or start fresh.</p>
            <div class="row gap-8 wrap">
              <button class="btn btn-ghost" data-action="export">${U.icon('download', 16)} Export backup</button>
              <button class="btn btn-ghost" data-action="import">${U.icon('upload', 16)} Restore backup</button>
              <button class="btn btn-ghost" data-action="export-csv">${U.icon('download', 16)} People as CSV</button>
            </div>
            <div class="row gap-8 wrap mt-8">
              <button class="btn btn-ghost" data-action="reset-demo">Reload demo data</button>
              <button class="btn btn-ghost btn-danger" data-action="reset-blank">Start with an empty workspace</button>
            </div>
          </div>
          <div class="card stack-form">
            <div class="card-head"><h2>Keyboard</h2></div>
            <div class="kv-list">
              <div class="kv"><span>Search & commands</span><b><kbd>⌘</kbd> <kbd>K</kbd> or <kbd>/</kbd></b></div>
              <div class="kv"><span>Copilot</span><b><kbd>⌘</kbd> <kbd>J</kbd></b></div>
              <div class="kv"><span>New task</span><b><kbd>C</kbd></b></div>
              <div class="kv"><span>Undo</span><b><kbd>⌘</kbd> <kbd>Z</kbd></b></div>
              <div class="kv"><span>Close</span><b><kbd>Esc</kbd></b></div>
            </div>
          </div>
        </div>`;
      return { title: 'Settings', html };
    },
    mount(root) {
      root.querySelector('#set-general').addEventListener('submit', (e) => {
        e.preventDefault();
        const v = Object.fromEntries(new FormData(e.target).entries());
        S.setSettings({ companyName: v.companyName || 'My Company', userName: v.userName.trim(), currency: v.currency, goal: +v.goal || 0, theme: v.theme, density: v.density });
        document.documentElement.setAttribute('data-density', v.density);
        if (v.theme === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', v.theme);
        U.toast('Saved');
      });
      root.querySelector('#set-ai').addEventListener('submit', (e) => {
        e.preventDefault();
        const f = e.target;
        S.setSettings({ apiKey: f.apiKey.value.trim(), model: f.model.value, confirmAI: f.confirmAI.checked });
        U.toast(f.apiKey.value.trim() ? 'Copilot connected' : 'Saved');
      });
    },
  };
  Object.assign(Nook.actions, {
    'forget-key': () => { S.setSettings({ apiKey: '' }); U.toast('Key removed from this browser'); },
    export: () => U.download(`nook-backup-${new Date().toISOString().slice(0, 10)}.json`, S.exportJSON()),
    import: () => {
      const inp = document.createElement('input');
      inp.type = 'file'; inp.accept = '.json,application/json';
      inp.onchange = async () => { try { S.importJSON(await inp.files[0].text()); U.toast('Workspace restored', { undo: true }); } catch (e) { U.toast(e.message || 'Could not read that file', { kind: 'bad' }); } };
      inp.click();
    },
    'export-csv': () => {
      const q = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
      const rows = [['Name', 'Email', 'Phone', 'Title', 'Company', 'Status'], ...S.all('contacts').map((c) => [c.name, c.email, c.phone, c.title, (S.get('companies', c.companyId) || {}).name || '', c.status])];
      U.download('nook-people.csv', rows.map((r) => r.map(q).join(',')).join('\n'), 'text/csv');
    },
    'reset-demo': () => { S.reset(); U.toast('Demo data loaded', { undo: true }); location.hash = '#/home'; },
    'reset-blank': () => U.modal({ title: 'Start fresh?', body: '<p>This clears every record in this browser (your settings and API key stay). You can undo right after, or restore a backup later.</p>', submitLabel: 'Clear everything', onSubmit: () => { S.blank(); U.toast('Fresh start', { undo: true }); location.hash = '#/home'; } }),
  });
})();
