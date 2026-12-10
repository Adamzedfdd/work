/* Nook Travel — Docs, Inbox, Automations, Settings. */
(function () {
  const S = Nook.store, U = Nook.ui, I = Nook.insights;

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
                <button class="icon-btn" data-action="doc-pin" data-id="${doc.id}" title="${doc.pinned ? 'Unpin' : 'Pin'}" aria-label="${doc.pinned ? 'Unpin' : 'Pin'}">${U.icon('leaf', 16, doc.pinned ? 'tone-good' : '')}</button>
                <button class="btn btn-soft btn-sm" data-action="ask-ai" data-q="${U.esc(`Read doc ${doc.id} ("${doc.title}") and suggest improvements. Point out anything that conflicts with how we actually work in the workspace (policies, deposit and balance terms, supplier terms).`)}">${U.icon('sparkle', 14)} Review</button>
                <button class="btn btn-ghost btn-sm" data-action="doc-edit">${U.icon('edit', 14)} Edit</button>
                <button class="icon-btn" data-action="doc-del" data-id="${doc.id}" aria-label="Delete doc">${U.icon('trash', 16)}</button></div>
              <div class="prose">${U.md(doc.body)}</div>`) : U.empty('Your agency handbook', 'Write how you book, destination notes for clients, supplier terms. The copilot reads these too.', '<button class="btn btn-primary" data-action="new-doc">New doc</button>')}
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
      const acts = I.nextActions(12);
      const html = `
        <div class="page-head"><div><h1 class="display-sm">Inbox</h1><p class="muted">Signals from your automations, and everything that needs a human.</p></div>
          <div class="row gap-8">${st.notifications.length ? '<button class="btn btn-ghost" data-action="notif-read">Mark all read</button><button class="btn btn-ghost" data-action="notif-clear">Clear</button>' : ''}</div></div>
        <div class="grid-2">
          <div class="card"><div class="card-head"><h2>${U.icon('sparkle', 18)} Needs you</h2><span class="muted small">Ranked by urgency and value</span></div>
            ${Nook.views.homeActions(acts)}
          </div>
          <div class="card"><div class="card-head"><h2>${U.icon('bell', 18)} Notifications</h2></div>
            ${st.notifications.length ? `<ul class="notif-list">${st.notifications.map((n) => `<li class="${n.read ? '' : 'unread'}">${U.icon(n.kind === 'automation' ? 'zap' : 'bell', 15)}<div class="grow">${n.link && /^#\//.test(n.link) ? `<a href="${U.esc(n.link)}">${U.esc(n.text)}</a>` : U.esc(n.text)}<small class="muted"> · ${U.ago(n.at)}</small></div></li>`).join('')}</ul>` : U.empty('All quiet', 'Automations leave notes here: holds expiring, balances due, travelers coming home.')}
          </div>
        </div>`;
      setTimeout(() => { if (location.hash.startsWith('#/inbox') && st.notifications.some((n) => !n.read)) { st.notifications.forEach((n) => (n.read = true)); S.touch(); } }, 1500);
      return { title: 'Inbox', html };
    },
  };
  Object.assign(Nook.actions, {
    'notif-read': () => { S.state.notifications.forEach((n) => (n.read = true)); S.touch(); },
    'notif-clear': () => { S.state.notifications.length = 0; S.touch(); },
  });

  // ---------- Automations ----------
  const TRIGGERS = {
    trip_stage: ['When a trip moves to a stage', 'stage'],
    trip_created: ['When a trip is created', null],
    traveler_created: ['When a traveler is added', null],
    inquiry_sla: ['When an inquiry has waited N days', 'days'],
    option_expiring: ['When a supplier hold expires within N days', 'days'],
    balance_due: ['When a client payment is due within N days', 'days'],
    passport_check: ['When a passport won\'t be valid for the trip', null],
    docs_due: ['N days before departure, if documents aren\'t sent', 'days'],
    post_trip: ['N days after travelers come home', 'days'],
    birthday: ['N days before a traveler\'s birthday', 'days'],
    trip_dates: ['On departure and return dates (moves trips along)', null],
  };
  const ACTIONS = { create_task: 'Create a task', notify: 'Notify me in the inbox' };
  function describe(a) {
    const t = a.trigger;
    let when = (TRIGGERS[t.type] || [t.type])[0];
    if (t.type === 'trip_stage') when = `When a trip moves to <b>${U.esc(S.stageName(t.stage))}</b>`;
    else if (t.days != null && (TRIGGERS[t.type] || [])[1] === 'days') when = U.esc(when).replace('N days', `<b>${t.days} day${t.days === 1 ? '' : 's'}</b>`);
    else when = U.esc(when);
    const then = a.actions.map((x) => (x.type === 'create_task' ? `create task “${U.esc(x.title)}”` : (ACTIONS[x.type] || x.type).toLowerCase())).join(', then ');
    return `${when}: ${then}.`;
  }
  Nook.views.automations = {
    render() {
      const st = S.state;
      const html = `
        <div class="page-head"><div><h1 class="display-sm">Automations</h1><p class="muted">Quiet helpers that watch dates, holds and payments so nothing slips. Time-based rules check once a day.</p></div><button class="btn btn-primary" data-action="new-auto">${U.icon('plus', 16)} Automation</button></div>
        <div class="auto-list">${st.automations.map((a) => `
          <div class="card auto ${a.enabled ? '' : 'off'}">
            <span class="auto-ic">${U.icon('zap', 18)}</span>
            <div class="grow"><b>${U.esc(a.name)}</b><p class="muted small">${describe(a)}</p></div>
            <span class="muted small hide-sm">ran ${a.runs || 0}×</span>
            <label class="switch" title="${a.enabled ? 'On' : 'Off'}"><input type="checkbox" data-auto-toggle="${a.id}" ${a.enabled ? 'checked' : ''} aria-label="Enable ${U.esc(a.name)}"><span></span></label>
            <button class="icon-btn" data-action="del-auto" data-id="${a.id}" aria-label="Delete automation">${U.icon('trash', 16)}</button>
          </div>`).join('')}</div>
        <div class="card mt-16 tip">${U.icon('sparkle', 18)}<div><b>Tip</b><p class="muted small">Ask the copilot “what should happen when a honeymoon is booked?” and it can set up the tasks for that trip on the spot.</p></div></div>`;
      return { title: 'Automations', html };
    },
    mount(root) {
      root.querySelectorAll('[data-auto-toggle]').forEach((cb) => cb.addEventListener('change', () => S.update('automations', cb.dataset.autoToggle, { enabled: cb.checked })));
    },
  };
  Object.assign(Nook.actions, {
    'del-auto': (el) => { S.remove('automations', el.dataset.id); U.toast('Removed', { undo: true }); },
    'new-auto': () => {
      U.modal({ title: 'New automation', body: `
        ${U.field('Name', U.input('name', '', 'text', 'required placeholder="Say what it does"'))}
        ${U.field('When', U.select('trigger', Object.entries(TRIGGERS).map(([k, v]) => [k, v[0]]), 'trip_stage'))}
        <div class="form-2">${U.field('Stage', U.select('stage', S.STAGES.map((s) => [s.id, s.name]), 'booked'), 'For stage rules')}${U.field('Days', U.input('days', 7, 'number', 'min="0" max="365"'), 'For rules with N days')}</div>
        ${U.field('Then', Object.entries(ACTIONS).map(([k, l]) => `<label class="check-line"><input type="checkbox" name="act_${k}" ${k === 'notify' ? 'checked' : ''}> ${l}</label>`).join(''))}
        ${U.field('Task title (if creating a task)', U.input('taskTitle', 'Follow up'), 'The trip or traveler name is added automatically.')}`,
        submitLabel: 'Create', onSubmit: (v) => {
          const trigger = { type: v.trigger };
          const kind = TRIGGERS[v.trigger][1];
          if (kind === 'stage') trigger.stage = v.stage;
          if (kind === 'days') trigger.days = Math.max(0, parseInt(v.days, 10) || 0);
          const actions = Object.keys(ACTIONS).filter((k) => v['act_' + k]).map((k) => (k === 'create_task' ? { type: k, title: v.taskTitle || 'Follow up' } : { type: k }));
          if (!actions.length) { U.toast('Pick at least one action'); return false; }
          S.add('automations', { name: v.name, enabled: true, trigger, actions, runs: 0 }, { skipAutomations: true });
          if (kind === 'days' || v.trigger === 'passport_check' || v.trigger === 'trip_dates') { S.state.settings.lastScheduledRun = ''; S.runScheduledAutomations(); }
        } });
    },
  });

  // ---------- Settings ----------
  Nook.views.settings = {
    render() {
      const s = S.state.settings;
      const st = S.state;
      const artifact = Nook.ai.MODE === 'artifact';
      const html = `
        <div class="page-head"><div><h1 class="display-sm">Settings</h1><p class="muted">Make the agency yours.</p></div></div>
        <div class="grid-2">
          <form class="card stack-form" id="set-general">
            <div class="card-head"><h2>Agency</h2></div>
            ${U.field('Agency name', U.input('companyName', s.companyName))}
            <div class="form-2">${U.field('Your name', U.input('userName', s.userName, 'text', 'placeholder="So we can greet you properly"'))}${U.field('Home airport', `<input class="input" name="homeAirport" value="${U.esc(s.homeAirport || '')}" list="nook-cities" placeholder="City or code">`, 'Default origin for deal searches')}</div>
            <div class="form-2">${U.field('Currency', U.select('currency', ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'NZD', 'CHF', 'AED', 'SAR', 'MAD', 'ZAR', 'JPY', 'INR', 'MXN', 'BRL'], s.currency))}${U.field('Yearly sales goal', U.input('goal', s.goal, 'number', 'min="0" step="1000"'))}</div>
            <div class="form-2">${U.field('Theme', U.select('theme', [['auto', 'Follow system'], ['light', 'Light'], ['dark', 'Dark']], s.theme))}${U.field('Density', U.select('density', [['cozy', 'Comfortable'], ['compact', 'Compact']], s.density))}</div>
            <div class="row end"><button class="btn btn-primary" type="submit">Save</button></div>
          </form>
          <form class="card stack-form" id="set-policy">
            <div class="card-head"><h2>${U.icon('coin', 18)} Pricing & payment policy</h2></div>
            <div class="form-3">
              ${U.field('Default markup %', U.input('markup', s.markup, 'number', 'min="0" max="200" step="1"'), 'On net rates')}
              ${U.field('Deposit %', U.input('depositPct', s.depositPct, 'number', 'min="0" max="100" step="5"'), 'Due on booking')}
              ${U.field('Balance due', U.input('balanceDays', s.balanceDays, 'number', 'min="0" max="365"'), 'Days before departure')}
            </div>
            <p class="muted small">Used for client payment schedules, the cash forecast, AI pricing and new proposals.</p>
            <div class="row end"><button class="btn btn-primary" type="submit">Save</button></div>
          </form>
          <form class="card stack-form" id="set-ai">
            <div class="card-head"><h2>${U.icon('sparkle', 18)} AI copilot</h2>${Nook.ai.online ? '<span class="chip chip-good">Connected</span>' : '<span class="chip">Offline mode</span>'}</div>
            ${artifact ? `<p class="muted small">The copilot runs on your Claude account. The first time it's used, you'll be asked to allow it. Usage counts toward your Claude plan.</p>` : `
              ${U.field('Anthropic API key', `<input class="input" name="apiKey" type="password" value="${U.esc(s.apiKey)}" placeholder="sk-ant-…" autocomplete="off">`, 'Stored only in this browser and sent only to api.anthropic.com. Never included in exports. Use a key with a spend limit.')}
              ${U.field('Model', U.select('model', [['claude-opus-5-5', 'Claude Opus 5.5: best (default)'], ['claude-sonnet-5-5', 'Claude Sonnet 5.5: faster'], ['claude-haiku-5-5', 'Claude Haiku 5.5: cheapest']], s.model))}`}
            <label class="check-line"><input type="checkbox" name="confirmAI" ${s.confirmAI ? 'checked' : ''}> Ask me before the copilot changes anything</label>
            <div class="row end gap-8">${!artifact && s.apiKey ? '<button class="btn btn-ghost" type="button" data-action="forget-key">Forget key</button>' : ''}<button class="btn btn-primary" type="submit">Save</button></div>
          </form>
          <div class="card stack-form">
            <div class="card-head"><h2>${U.icon('team', 18)} Team</h2><button class="link" data-action="new-member">${U.icon('plus', 14)} Add</button></div>
            <ul class="list-rows">${st.team.map((m) => `<li class="list-row">${U.avatar(m.name, m.color, 'sm')}<span class="grow"><b>${U.esc(m.name)}</b><small class="muted">${U.esc(m.role || '')}${m.specialty ? ' · ' + U.esc(m.specialty) : ''}</small></span><span class="muted small">${S.where('trips', (t) => t.ownerId === m.id && I.isOpen(t)).length} open</span>${m.id !== 'u_me' ? `<button class="icon-btn" data-action="edit-member" data-id="${m.id}" aria-label="Edit ${U.esc(m.name)}">${U.icon('edit', 14)}</button>` : ''}</li>`).join('')}</ul>
            <p class="muted small">Specialties steer who new inquiries are suggested to.</p>
          </div>
          <div class="card stack-form">
            <div class="card-head"><h2>Your data</h2></div>
            <p class="muted small" id="sync-note">${artifact ? 'Checking where your workspace is saved…' : 'Everything lives in this browser. Back it up, move it, or start fresh.'}</p>
            <div class="row gap-8 wrap">
              <button class="btn btn-ghost" data-action="export">${U.icon('download', 16)} Export backup</button>
              <button class="btn btn-ghost" data-action="import">${U.icon('upload', 16)} Restore backup</button>
              <button class="btn btn-ghost" data-action="export-travelers">${U.icon('download', 16)} Travelers CSV</button>
            </div>
            <div class="row gap-8 wrap mt-8">
              <button class="btn btn-ghost" data-action="reset-demo">Reload demo agency</button>
              <button class="btn btn-ghost btn-danger" data-action="reset-blank">Start with an empty agency</button>
            </div>
          </div>
          <div class="card stack-form">
            <div class="card-head"><h2>Keyboard</h2></div>
            <div class="kv-list">
              <div class="kv"><span>Search & commands</span><b><kbd>⌘</kbd> <kbd>K</kbd> or <kbd>/</kbd></b></div>
              <div class="kv"><span>Copilot</span><b><kbd>⌘</kbd> <kbd>J</kbd></b></div>
              <div class="kv"><span>Paste an inquiry</span><b><kbd>I</kbd></b></div>
              <div class="kv"><span>New task</span><b><kbd>C</kbd></b></div>
              <div class="kv"><span>Undo</span><b><kbd>⌘</kbd> <kbd>Z</kbd></b></div>
            </div>
          </div>
        </div>`;
      return { title: 'Settings', html };
    },
    mount(root) {
      if (Nook.sync && Nook.sync.on) { const n = root.querySelector('#sync-note'); if (n) n.textContent = 'Saved to your Claude account, private to you. Backups are still a good idea.'; }
      else if (Nook.ai.MODE === 'artifact') { const n = root.querySelector('#sync-note'); if (n) setTimeout(() => { if (!(Nook.sync && Nook.sync.on)) n.textContent = 'Saved in this browser only. Export a backup to keep a copy.'; }, 2500); }
      root.querySelector('#set-general').addEventListener('submit', (e) => {
        e.preventDefault();
        const v = Object.fromEntries(new FormData(e.target).entries());
        S.setSettings({ companyName: v.companyName.trim() || 'My Travel Agency', userName: v.userName.trim(), homeAirport: (v.homeAirport || '').trim(), currency: v.currency, goal: +v.goal || 0, theme: v.theme, density: v.density });
        document.documentElement.setAttribute('data-density', v.density);
        if (v.theme === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', v.theme);
        U.toast('Saved');
      });
      root.querySelector('#set-policy').addEventListener('submit', (e) => {
        e.preventDefault();
        const v = Object.fromEntries(new FormData(e.target).entries());
        S.setSettings({ markup: Math.max(0, +v.markup || 0), depositPct: Math.min(100, Math.max(0, +v.depositPct || 0)), balanceDays: Math.max(0, +v.balanceDays || 0) });
        U.toast('Policy saved');
      });
      root.querySelector('#set-ai').addEventListener('submit', (e) => {
        e.preventDefault();
        const f = e.target;
        const patch = { confirmAI: f.confirmAI.checked };
        if (f.apiKey) { patch.apiKey = f.apiKey.value.trim(); patch.model = f.model.value; }
        S.setSettings(patch);
        U.toast(patch.apiKey ? 'Copilot connected' : 'Saved');
      });
    },
  };

  const memberForm = (m = {}) => `
    ${U.field('Name', U.input('name', m.name || '', 'text', 'required'))}
    <div class="form-2">${U.field('Role', U.input('role', m.role || 'Travel designer'))}${U.field('Color', U.select('color', ['clay', 'sage', 'sky', 'plum', 'honey'], m.color || 'sage'))}</div>
    ${U.field('Specialty', U.input('specialty', m.specialty || '', 'text', 'placeholder="e.g. Japan & Asia, Europe & rail, Africa & safaris"'), 'Include a region (Asia, Europe, Africa) to get matching inquiries suggested.')}
    ${U.field('Email', U.input('email', m.email || '', 'email'))}`;

  Object.assign(Nook.actions, {
    'forget-key': () => { S.setSettings({ apiKey: '' }); U.toast('Key removed from this browser'); },
    'new-member': () => U.modal({ title: 'Add a team member', body: memberForm(), submitLabel: 'Add', onSubmit: (v) => { S.add('team', Object.assign(v, { status: 'active' }), { skipAutomations: true }); U.toast('Added to the team', { undo: true }); } }),
    'edit-member': (el) => {
      const m = S.get('team', el.dataset.id);
      U.modal({ title: 'Edit team member', body: memberForm(m), onSubmit: (v) => S.update('team', m.id, v), danger: { label: 'Remove', onClick: () => {
        S.state.trips.filter((t) => t.ownerId === m.id).forEach((t) => { t.ownerId = 'u_me'; });
        S.state.tasks.filter((t) => t.assigneeId === m.id).forEach((t) => { t.assigneeId = 'u_me'; });
        S.remove('team', m.id); U.toast('Removed. Their trips and tasks moved to you.', { undo: true });
      } } });
    },
    export: () => U.download(`${U.brand().toLowerCase().replace(/[^a-z0-9]+/g, '-')}-backup-${new Date().toISOString().slice(0, 10)}.json`, S.exportJSON()),
    import: () => {
      const inp = document.createElement('input');
      inp.type = 'file'; inp.accept = '.json,application/json';
      inp.onchange = async () => { try { S.importJSON(await inp.files[0].text()); U.toast('Workspace restored', { undo: true }); } catch (e) { U.toast(e.message || 'Could not read that file', { kind: 'bad' }); } };
      inp.click();
    },
    'export-travelers': () => {
      const q = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
      const rows = [['Name', 'Email', 'Phone', 'Status', 'Nationality', 'Passport expiry', 'Interests', 'Dietary', 'Lifetime bookings'], ...S.all('travelers').map((v) => [v.name, v.email, v.phone, v.status, v.nationality, v.passportExpiry, (v.tags || []).join('; '), v.dietary, I.travelerStats(v).spend])];
      U.download('nook-travel-travelers.csv', rows.map((r) => r.map(q).join(',')).join('\n'), 'text/csv');
    },
    'reset-demo': () => { S.reset(); U.toast('Demo agency loaded', { undo: true }); location.hash = '#/home'; },
    'reset-blank': () => U.modal({ title: 'Start fresh?', body: '<p>This clears every trip, traveler and supplier (your settings stay). You can undo right after, or restore a backup later.</p>', submitLabel: 'Clear everything', onSubmit: () => { S.blank(); U.toast('Fresh start', { undo: true }); location.hash = '#/home'; } }),
  });
})();
