/* Nook Travel — shell: router, sidebar, command palette, notifications, focus mode, theme. */
(function () {
  const S = Nook.store, U = Nook.ui;
  Nook.views = Nook.views || {};
  Nook.actions = Nook.actions || {};

  const NAV = [
    { group: 'Today', items: [{ id: 'home', label: 'Desk', icon: 'home' }, { id: 'inbox', label: 'Inbox', icon: 'bell' }] },
    { group: 'Travel', items: [{ id: 'trips', label: 'Trips', icon: 'map' }, { id: 'finder', label: 'Find deals', icon: 'radar' }, { id: 'travelers', label: 'Travelers', icon: 'users' }, { id: 'suppliers', label: 'Suppliers', icon: 'building' }] },
    { group: 'Work', items: [{ id: 'calendar', label: 'Calendar', icon: 'calendar' }, { id: 'tasks', label: 'Tasks', icon: 'checkSquare' }, { id: 'docs', label: 'Docs', icon: 'doc' }] },
    { group: 'Business', items: [{ id: 'finance', label: 'Finance', icon: 'wallet' }, { id: 'reports', label: 'Reports', icon: 'chart' }, { id: 'automations', label: 'Automations', icon: 'zap' }] },
  ];

  let route = { view: 'home', id: null };
  let copilotOpen = false;

  function parseHash() {
    const parts = (location.hash || '#/home').replace(/^#\/?/, '').split('/');
    return { view: parts[0] || 'home', id: parts[1] ? decodeURIComponent(parts[1]) : null };
  }

  // ---------- theme ----------
  function applyTheme() {
    const t = S.state.settings.theme;
    const root = document.documentElement;
    if (t === 'light' || t === 'dark') root.setAttribute('data-theme', t); else root.removeAttribute('data-theme');
    root.setAttribute('data-density', S.state.settings.density || 'cozy');
  }
  function isDark() {
    const t = S.state.settings.theme;
    return t === 'dark' || (t !== 'light' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  }

  // ---------- shell ----------
  function sidebar() {
    const st = S.state;
    const unread = st.notifications.filter((n) => !n.read).length;
    const counts = { trips: st.trips.filter(Nook.insights.isOpen).length, tasks: st.tasks.filter((t) => t.status !== 'done' && t.assigneeId === 'u_me').length, inbox: unread };
    return `
      <div class="brand">
        <div class="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" width="28" height="28"><rect width="32" height="32" rx="8" fill="#0d1f3c"/><g fill="none" stroke="#efbb76" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 25 16 8l10.5 17"/><path d="M11.5 25 18 15l4 6"/></g><circle cx="22.5" cy="9.5" r="2.2" fill="var(--accent)"/></svg></div>
        <div class="brand-text"><div class="brand-name" title="${U.esc(U.brand())}">${U.esc(U.brand())}</div><div class="brand-sub">Agency OS</div></div>
      </div>
      <nav class="nav" aria-label="Main">
        ${NAV.map((g) => `<div class="nav-group"><div class="nav-label">${g.group}</div>${g.items.map((it) => `<a href="#/${it.id}" class="nav-item ${route.view === it.id ? 'active' : ''}" ${route.view === it.id ? 'aria-current="page"' : ''}>${U.icon(it.icon, 18)}<span>${it.label}</span>${counts[it.id] ? `<span class="nav-count">${counts[it.id]}</span>` : ''}</a>`).join('')}</div>`).join('')}
      </nav>
      <div class="sidebar-foot">
        <a href="#/settings" class="nav-item ${route.view === 'settings' ? 'active' : ''}">${U.icon('settings', 18)}<span>Settings</span></a>
        <div class="me-card">${U.avatar(st.settings.userName || 'You', 'clay', 'sm')}<div><b>${U.esc(st.settings.userName || 'You')}</b><div class="muted small" id="me-ai">${Nook.ai.online ? 'Copilot on' : 'Copilot offline'}</div></div></div>
      </div>`;
  }

  function topbar(title) {
    const unread = S.state.notifications.filter((n) => !n.read).length;
    return `
      <button class="icon-btn only-mobile" data-action="menu" aria-label="Open menu">${U.icon('menu')}</button>
      <div class="crumbs">${title}</div>
      <button class="top-search" data-action="palette" aria-label="Search">${U.icon('search', 16)}<span>Search trips, travelers, suppliers…</span><kbd>⌘K</kbd></button>
      <div class="top-actions">
        <button class="icon-btn" data-action="undo" title="Undo (⌘Z)" aria-label="Undo" ${S.canUndo() ? '' : 'disabled'}>${U.icon('undo', 18)}</button>
        <button class="icon-btn" data-action="focus" title="Focus mode" aria-label="Focus mode">${U.icon('focus', 18)}</button>
        <button class="icon-btn lamp" data-action="theme" title="Toggle light/dark" aria-label="Toggle theme">${U.icon(isDark() ? 'sun' : 'moon', 18)}</button>
        <a class="icon-btn bell" href="#/inbox" aria-label="Notifications">${U.icon('bell', 18)}${unread ? `<span class="dot">${unread > 9 ? '9+' : unread}</span>` : ''}</a>
        <div class="quick-add">
          <button class="btn btn-soft" data-action="quick-menu" aria-haspopup="menu">${U.icon('plus', 16)}<span class="hide-sm">New</span></button>
        </div>
        <button class="btn btn-primary copilot-btn" data-action="ai-toggle">${U.icon('sparkle', 16)}<span class="hide-sm">Copilot</span></button>
      </div>`;
  }

  function render() {
    route = parseHash();
    const view = Nook.views[route.view] || Nook.views.home;
    let out;
    try { out = view.render(route.id); } catch (e) { console.error(e); out = { title: 'Oops', html: U.empty('Something went sideways', String(e.message || e)) }; }
    document.getElementById('sidebar').innerHTML = sidebar();
    document.getElementById('topbar').innerHTML = topbar(out.title || '');
    const main = document.getElementById('view');
    main.innerHTML = out.html;
    main.dataset.view = route.view;
    if (view.mount) view.mount(main, route.id);
    requestAnimationFrame(() => Nook.charts.fit(main));
    document.title = (out.plainTitle || stripTags(out.title) || 'Desk') + ' · ' + U.brand();
  }
  const stripTags = (s) => String(s || '').replace(/<[^>]+>/g, '').trim();

  let renderQueued = false;
  function scheduleRender() {
    if (renderQueued) return;
    renderQueued = true;
    requestAnimationFrame(() => {
      renderQueued = false;
      // keep focus/scroll if the user is typing inside the view
      const active = document.activeElement;
      if (active && active.closest && active.closest('#view') && (active.tagName === 'TEXTAREA' || active.tagName === 'INPUT') && active.dataset.live) return;
      const y = document.getElementById('view').scrollTop;
      render();
      document.getElementById('view').scrollTop = y;
    });
  }

  // ---------- copilot panel ----------
  function setCopilot(open) {
    copilotOpen = open;
    const panel = document.getElementById('copilot');
    document.body.classList.toggle('copilot-open', open);
    setTimeout(() => Nook.charts.fit(), 380);
    if (open) {
      panel.innerHTML = Nook.ai.renderPanel();
      wireChat();
      const ta = document.getElementById('chat-text'); if (ta) ta.focus();
      const log = document.getElementById('chat-log'); if (log) log.scrollTop = log.scrollHeight;
    }
  }
  function wireChat() {
    const form = document.getElementById('chat-form');
    const ta = document.getElementById('chat-text');
    if (!form) return;
    form.onsubmit = (e) => { e.preventDefault(); if (Nook.ai.busy) { Nook.ai.stop(); return; } const v = ta.value.trim(); if (!v) return; ta.value = ''; ta.style.height = ''; Nook.ai.ask(v); };
    ta.oninput = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 160) + 'px'; };
    ta.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } };
  }
  Nook.askAI = (q) => { setCopilot(true); Nook.ai.ask(q); };

  // ---------- command palette ----------
  function palette() {
    const wrap = document.createElement('div');
    wrap.className = 'palette-wrap show';
    wrap.id = 'palette';
    wrap.innerHTML = `<div class="modal-backdrop" data-pclose></div><div class="palette" role="dialog" aria-label="Command palette"><div class="palette-input">${U.icon('search', 18)}<input id="palette-q" placeholder="Search trips, travelers, suppliers… or type a command" autocomplete="off"><kbd>esc</kbd></div><div class="palette-list" id="palette-list" role="listbox"></div></div>`;
    document.body.appendChild(wrap);
    const q = wrap.querySelector('#palette-q');
    const list = wrap.querySelector('#palette-list');
    let items = [], sel = 0;
    const commands = [
      ...NAV.flatMap((g) => g.items).map((it) => ({ label: 'Go to ' + it.label, icon: it.icon, run: () => (location.hash = '#/' + it.id) })),
      { label: 'Paste an inquiry', icon: 'inbox', run: () => Nook.actions.intake() },
      { label: 'Find cheap flights & hotels', icon: 'radar', run: () => (location.hash = '#/finder') },
      { label: 'New trip', icon: 'plus', run: () => Nook.actions['new-trip']() },
      { label: 'New traveler', icon: 'plus', run: () => Nook.actions['new-traveler']() },
      { label: 'New supplier', icon: 'plus', run: () => Nook.actions['new-supplier']() },
      { label: 'New task', icon: 'plus', run: () => Nook.actions['new-task']() },
      { label: 'New doc', icon: 'plus', run: () => Nook.actions['new-doc']() },
      { label: 'Toggle light/dark', icon: 'moon', run: () => Nook.actions.theme() },
      { label: 'Focus mode', icon: 'focus', run: () => Nook.actions.focus() },
      { label: 'Settings', icon: 'settings', run: () => (location.hash = '#/settings') },
    ];
    const close = () => wrap.remove();
    const draw = () => {
      const v = q.value.trim();
      const lower = v.toLowerCase();
      const cmd = commands.filter((c) => !v || c.label.toLowerCase().includes(lower));
      const recs = v ? Nook.ai.search(v).slice(0, 8).map((r) => ({ label: r.label, sub: r.sub, icon: { travelers: 'users', suppliers: 'building', trips: 'map', tasks: 'checkSquare', docs: 'doc' }[r.collection], run: () => (location.hash = `#/${r.collection}${['travelers', 'trips', 'docs', 'suppliers'].includes(r.collection) ? '/' + r.id : ''}`) })) : [];
      items = [...recs, ...cmd.slice(0, v ? 5 : 12)];
      if (v) items.push({ label: `Ask copilot: "${v}"`, icon: 'sparkle', run: () => Nook.askAI(v), ai: true });
      sel = Math.min(sel, items.length - 1);
      list.innerHTML = items.length ? items.map((it, i) => `<button class="palette-item ${i === sel ? 'sel' : ''} ${it.ai ? 'ai' : ''}" data-i="${i}" role="option" aria-selected="${i === sel}">${U.icon(it.icon || 'arrowRight', 16)}<span>${U.esc(it.label)}</span>${it.sub ? `<small>${U.esc(it.sub)}</small>` : ''}</button>`).join('') : '<div class="muted pad">No matches</div>';
    };
    q.addEventListener('input', () => { sel = 0; draw(); });
    q.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(items.length - 1, sel + 1); draw(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); draw(); }
      else if (e.key === 'Enter') { e.preventDefault(); const it = items[sel]; close(); if (it) it.run(); }
      else if (e.key === 'Escape') close();
    });
    list.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b) return; const it = items[+b.dataset.i]; close(); it.run(); });
    wrap.querySelector('[data-pclose]').addEventListener('click', close);
    draw();
    q.focus();
  }

  // ---------- focus mode ----------
  let timer = null, remaining = 25 * 60, running = false;
  function focusMode() {
    const acts = Nook.insights.nextActions(3);
    const wrap = document.createElement('div');
    wrap.className = 'focus-wrap';
    wrap.id = 'focus';
    const fmt = () => `${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`;
    wrap.innerHTML = `
      <div class="focus-glow" aria-hidden="true"></div>
      <button class="icon-btn focus-close" data-fclose aria-label="Leave focus mode">${U.icon('x', 20)}</button>
      <div class="focus-inner">
        <p class="eyebrow">Focus session</p>
        <div class="focus-time" id="focus-time">${fmt()}</div>
        <div class="row gap-8 center"><button class="btn btn-primary" id="focus-toggle">${U.icon(running ? 'pause' : 'play', 16)} ${running ? 'Pause' : 'Start'}</button><button class="btn btn-ghost" id="focus-reset">Reset</button></div>
        <div class="focus-list">
          <p class="eyebrow">Your three things</p>
          ${acts.length ? acts.map((a, i) => `<label class="focus-item"><input type="checkbox"><span class="focus-n">${i + 1}</span><span><b>${U.esc(a.title)}</b><small>${U.esc(a.detail)}</small></span></label>`).join('') : '<p class="muted">Nothing pressing. Dream up a new itinerary.</p>'}
        </div>
      </div>`;
    document.body.appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add('show'));
    const tEl = wrap.querySelector('#focus-time');
    const btn = wrap.querySelector('#focus-toggle');
    const tick = () => { remaining = Math.max(0, remaining - 1); if (document.getElementById('focus-time')) document.getElementById('focus-time').textContent = fmt(); if (!remaining) { clearInterval(timer); running = false; U.toast('Session complete. Stretch, sip something warm.'); remaining = 25 * 60; } };
    btn.onclick = () => { running = !running; if (running) timer = setInterval(tick, 1000); else clearInterval(timer); btn.innerHTML = `${U.icon(running ? 'pause' : 'play', 16)} ${running ? 'Pause' : 'Start'}`; };
    wrap.querySelector('#focus-reset').onclick = () => { clearInterval(timer); running = false; remaining = 25 * 60; tEl.textContent = fmt(); btn.innerHTML = `${U.icon('play', 16)} Start`; };
    wrap.querySelector('[data-fclose]').onclick = () => { wrap.classList.remove('show'); setTimeout(() => wrap.remove(), 250); };
  }

  // ---------- quick-add menu ----------
  function quickMenu(anchor) {
    const existing = document.getElementById('qmenu'); if (existing) { existing.remove(); return; }
    const m = document.createElement('div');
    m.className = 'menu'; m.id = 'qmenu'; m.setAttribute('role', 'menu');
    const opts = [['intake', 'Paste an inquiry', 'inbox'], ['go-finder', 'Find flights & hotels', 'radar'], ['new-trip', 'Trip', 'map'], ['new-traveler', 'Traveler', 'users'], ['new-supplier', 'Supplier', 'building'], ['new-task', 'Task', 'checkSquare'], ['new-doc', 'Doc', 'doc']];
    m.innerHTML = opts.map(([a, l, i]) => `<button class="menu-item" data-action="${a}" role="menuitem">${U.icon(i, 16)} ${l}</button>`).join('');
    document.body.appendChild(m);
    m.addEventListener('click', (e) => { if (e.target.closest('.menu-item')) setTimeout(() => m.remove(), 0); });
    const r = anchor.getBoundingClientRect();
    m.style.top = r.bottom + 6 + 'px';
    m.style.left = Math.max(8, Math.min(window.innerWidth - 200, r.right - 190)) + 'px';
    setTimeout(() => document.addEventListener('click', function off(e) { if (!m.contains(e.target)) { m.remove(); document.removeEventListener('click', off); } }), 0);
  }

  // ---------- global actions ----------
  Object.assign(Nook.actions, {
    palette,
    focus: focusMode,
    theme() {
      const next = isDark() ? 'light' : 'dark';
      S.setSettings({ theme: next });
      applyTheme();
    },
    undo() { if (S.undo()) U.toast('Undone'); },
    menu() { document.body.classList.toggle('nav-open'); },
    'quick-menu': (el) => quickMenu(el),
    'go-finder': (el) => { location.hash = '#/finder' + (el && el.dataset && el.dataset.id ? '/' + el.dataset.id : ''); },
    'ai-toggle': () => setCopilot(!copilotOpen),
    'ai-close': () => setCopilot(false),
    'ai-clear': () => { Nook.ai.clear(); setCopilot(true); },
    'ai-suggest': (el) => Nook.ai.ask(el.dataset.q),
    'ask-ai': (el) => Nook.askAI(el.dataset.q),
    go: (el) => { location.hash = el.dataset.href; },
  });

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) {
      if (e.target.closest('.nav-item') && document.body.classList.contains('nav-open')) document.body.classList.remove('nav-open');
      if (e.target.classList && e.target.classList.contains('scrim')) document.body.classList.remove('nav-open');
      return;
    }
    const fn = Nook.actions[el.dataset.action];
    if (fn) { e.preventDefault(); fn(el, e); }
  });

  document.addEventListener('keydown', (e) => {
    const mod = e.metaKey || e.ctrlKey;
    const typing = /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '') || (document.activeElement && document.activeElement.isContentEditable);
    if (mod && e.key.toLowerCase() === 'k') { e.preventDefault(); if (!document.getElementById('palette')) palette(); return; }
    if (mod && e.key.toLowerCase() === 'j') { e.preventDefault(); setCopilot(!copilotOpen); return; }
    if (e.key === 'Escape') { U.closeModal(); const q = document.getElementById('qmenu'); if (q) q.remove(); document.body.classList.remove('nav-open'); }
    if (typing) return;
    if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); Nook.actions.undo(); return; }
    if (e.key === '/') { e.preventDefault(); palette(); }
    if (document.getElementById('modal') || document.getElementById('palette')) return;
    if (e.key === 'c' && !mod && !e.altKey) { e.preventDefault(); Nook.actions['new-task'](); }
    if (e.key === 'i' && !mod && !e.altKey) { e.preventDefault(); Nook.actions.intake(); }
    if (e.key === 'f' && !mod && !e.altKey) { e.preventDefault(); location.hash = '#/finder'; }
  });

  // ---------- boot ----------
  function boot() {
    applyTheme();
    if (Nook.deals && !document.getElementById('nook-cities')) document.body.insertAdjacentHTML('beforeend', `<datalist id="nook-cities">${Nook.deals.CITIES.map((c) => `<option value="${U.esc(c.name)}">${U.esc(c.code + ' · ' + c.country)}</option>`).join('')}</datalist>`);
    if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => render());
    S.runScheduledAutomations();
    S.subscribe((ch) => {
      if (ch.type === 'reset') applyTheme();
      scheduleRender();
    });
    window.addEventListener('hashchange', () => { render(); document.getElementById('view').scrollTop = 0; document.body.classList.remove('nav-open'); });
    render();
    document.body.classList.add('ready');
  }
  Nook.render = render;
  Nook.setCopilot = setCopilot;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
