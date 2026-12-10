/* Nook — UI helpers: escaping, formatting, icons, toasts, modals, forms, markdown. */
(function () {
  const S = () => Nook.store;

  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function money(n, opts = {}) {
    const cur = (S() && S().state.settings.currency) || 'USD';
    const v = Number(n) || 0;
    try {
      if (opts.compact && Math.abs(v) >= 1000) return new Intl.NumberFormat(undefined, { style: 'currency', currency: cur, notation: 'compact', maximumFractionDigits: 1 }).format(v);
      return new Intl.NumberFormat(undefined, { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(v);
    } catch (e) { return cur + ' ' + Math.round(v).toLocaleString(); }
  }
  function date(d, opts = { month: 'short', day: 'numeric' }) {
    if (!d) return '—';
    const dt = new Date(d.length === 10 ? d + 'T12:00:00' : d);
    if (isNaN(dt)) return '—';
    return dt.toLocaleDateString(undefined, opts);
  }
  function ago(d) {
    if (!d) return 'never';
    const diff = Date.now() - new Date(d).getTime();
    const m = Math.round(diff / 60000);
    if (m < 1) return 'just now';
    if (m < 60) return m + 'm ago';
    const h = Math.round(m / 60);
    if (h < 24) return h + 'h ago';
    const days = Math.round(h / 24);
    if (days < 30) return days + 'd ago';
    const mo = Math.round(days / 30);
    return mo + 'mo ago';
  }
  function daysUntil(d) {
    if (!d) return null;
    const t = new Date(d.length === 10 ? d + 'T12:00:00' : d).getTime();
    return Math.round((t - Date.now()) / 86400000);
  }
  function dueLabel(d) {
    const n = daysUntil(d);
    if (n == null) return '';
    if (n < -1) return `${-n} days late`;
    if (n === -1) return 'yesterday';
    if (n === 0) return 'today';
    if (n === 1) return 'tomorrow';
    if (n < 7) return `in ${n} days`;
    return date(d);
  }
  const initials = (name) => String(name || '?').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

  // ---------- icons (24px stroke set, drawn in the style of Lucide) ----------
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8"/><path d="M18.5 14.5A6.5 6.5 0 0 1 21.5 20"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 21v-4h6v4"/><path d="M8 7h.01M12 7h.01M16 7h.01M8 11h.01M12 11h.01M16 11h.01"/>',
    pipeline: '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="11" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkSquare: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8 12 3 3 5-6"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    wallet: '<path d="M20 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-4a2 2 0 0 0 0 4h4v3a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
    team: '<circle cx="12" cy="7" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    sparkle: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><path d="M12 8.5 13.2 11l2.3 1-2.3 1L12 15.5 10.8 13l-2.3-1 2.3-1Z" fill="currentColor"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>',
    lamp: '<path d="M8 2h8l4 9H4Z"/><path d="M12 11v8M8 22h8"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    trash: '<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.8 2Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    note: '<path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5Z"/><path d="M15 3v6h6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    send: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4Z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    focus: '<circle cx="12" cy="12" r="3"/><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    undo: '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-15-6.7L3 13"/>',
    grip: '<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
    play: '<path d="m6 4 14 8-14 8Z"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
    filter: '<path d="M3 4h18l-7 8.5V19l-4 2v-8.5Z"/>',
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z"/>',
    bed: '<path d="M2 20V6M2 16h20M22 20v-8a3 3 0 0 0-3-3H11v7"/><circle cx="6.5" cy="11.5" r="2"/>',
    car: '<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><path d="M3 12h18"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/>',
    ticket: '<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4Z"/><path d="M13 6v2M13 11v2M13 16v2"/>',
    ship: '<path d="M2 20c2 1.3 4 1.3 6 0 2 1.3 4 1.3 6 0 2 1.3 4 1.3 6 0"/><path d="M4 17 3 12h18l-2 5"/><path d="M6 12V7h12v5M12 3v4"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    passport: '<rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 17h6"/>',
    stamp: '<path d="M5 22h14M7 18h10a2 2 0 0 0 2-2v-1a2 2 0 0 0-2-2h-2.5L14 8.5a2.5 2.5 0 1 0-4 0L9.5 13H7a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2Z"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2M12 16v2"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z"/><path d="M9 3v15M15 6v15"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
    suitcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M8 11v5M16 11v5"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9Z"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6Z"/>',
    swap: '<path d="M7 4 3 8l4 4"/><path d="M3 8h14"/><path d="m17 20 4-4-4-4"/><path d="M21 16H7"/>',
    arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h4"/>',
    refresh: '<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/>',
    tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12 19 5"/>',
    chart: '<path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="5" rx="1"/><rect x="12" y="8" width="3" height="9" rx="1"/><rect x="17" y="5" width="3" height="12" rx="1"/>',
  };
  const icon = (name, size = 18, cls = '') => `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.note}</svg>`;

  const avatar = (name, color = 'clay', size = 'md') => `<span class="avatar av-${esc(color)} av-${size}" title="${esc(name)}">${esc(initials(name))}</span>`;

  // ---------- toast ----------
  function toast(msg, opts = {}) {
    const host = document.getElementById('toasts');
    if (!host) return;
    const el = document.createElement('div');
    el.className = 'toast' + (opts.kind ? ' toast-' + opts.kind : '');
    el.innerHTML = `<span>${esc(msg)}</span>` + (opts.undo ? `<button class="toast-btn" type="button">Undo</button>` : '');
    host.appendChild(el);
    if (opts.undo) el.querySelector('button').onclick = () => { S().undo(); el.remove(); toast('Undone'); };
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 300); }, opts.ms || 3200);
  }

  // ---------- modal ----------
  function modal({ title, body, submitLabel = 'Save', onSubmit, wide = false, danger = null }) {
    closeModal();
    const wrap = document.createElement('div');
    wrap.className = 'modal-wrap';
    wrap.id = 'modal';
    wrap.innerHTML = `
      <div class="modal-backdrop" data-close></div>
      <form class="modal ${wide ? 'modal-wide' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        <header class="modal-head"><h2>${esc(title)}</h2><button type="button" class="icon-btn" data-close aria-label="Close">${icon('x')}</button></header>
        <div class="modal-body">${body}</div>
        ${onSubmit ? `<footer class="modal-foot">
          ${danger ? `<button type="button" class="btn btn-ghost btn-danger" data-danger>${icon('trash', 16)} ${esc(danger.label)}</button>` : '<span></span>'}
          <div class="row gap-8"><button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="submit" class="btn btn-primary">${esc(submitLabel)}</button></div>
        </footer>` : ''}
      </form>`;
    document.body.appendChild(wrap);
    const form = wrap.querySelector('form');
    wrap.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeModal));
    if (danger) wrap.querySelector('[data-danger]').addEventListener('click', () => { danger.onClick(); closeModal(); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!onSubmit) return closeModal();
      const data = Object.fromEntries(new FormData(form).entries());
      form.querySelectorAll('input[type=checkbox][name]').forEach((c) => { data[c.name] = c.checked; });
      const res = onSubmit(data, form);
      if (res !== false) closeModal();
    });
    requestAnimationFrame(() => { wrap.classList.add('show'); const f = form.querySelector('input:not([type=hidden]),textarea,select'); if (f) f.focus(); });
    return wrap;
  }
  function closeModal() { const m = document.getElementById('modal'); if (m) m.remove(); }

  // form field builders
  function field(label, inner, hint = '') { return `<label class="field"><span class="field-label">${esc(label)}</span>${inner}${hint ? `<span class="field-hint">${hint}</span>` : ''}</label>`; }
  const input = (name, value = '', type = 'text', attrs = '') => `<input class="input" name="${name}" type="${type}" value="${esc(value)}" ${attrs}>`;
  const textarea = (name, value = '', attrs = '') => `<textarea class="input" name="${name}" ${/\brows=/.test(attrs) ? '' : 'rows="4"'} ${attrs}>${esc(value)}</textarea>`;
  const select = (name, options, value) => `<select class="input" name="${name}">${options.map((o) => { const [v, l] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}" ${String(v) === String(value) ? 'selected' : ''}>${esc(l)}</option>`; }).join('')}</select>`;

  // ---------- markdown (small, safe: escape first, then format) ----------
  function md(src) {
    const lines = esc(src || '').split('\n');
    let out = '', inList = null, inTable = false;
    const inline = (s) => s
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|#\/[^)\s]*)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    const closeList = () => { if (inList) { out += `</${inList}>`; inList = null; } };
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      if (/^\|.*\|$/.test(l.trim())) {
        if (/^\|[\s:|-]+\|$/.test(l.trim())) continue;
        closeList();
        const cells = l.trim().slice(1, -1).split('|').map((c) => inline(c.trim()));
        if (!inTable) { out += '<table class="md-table"><thead><tr>' + cells.map((c) => `<th>${c}</th>`).join('') + '</tr></thead><tbody>'; inTable = true; }
        else out += '<tr>' + cells.map((c) => `<td>${c}</td>`).join('') + '</tr>';
        continue;
      } else if (inTable) { out += '</tbody></table>'; inTable = false; }
      let m;
      if ((m = l.match(/^(#{1,3})\s+(.*)/))) { closeList(); const n = m[1].length; out += `<h${n + 1}>${inline(m[2])}</h${n + 1}>`; }
      else if ((m = l.match(/^\s*[-*]\s+\[( |x)\]\s+(.*)/i))) { if (inList !== 'ul') { closeList(); out += '<ul class="md-check">'; inList = 'ul'; } out += `<li class="${m[1].toLowerCase() === 'x' ? 'done' : ''}">${icon(m[1].toLowerCase() === 'x' ? 'checkSquare' : 'note', 15)}<span>${inline(m[2])}</span></li>`; }
      else if ((m = l.match(/^\s*[-*]\s+(.*)/))) { if (inList !== 'ul') { closeList(); out += '<ul>'; inList = 'ul'; } out += `<li>${inline(m[1])}</li>`; }
      else if ((m = l.match(/^\s*\d+\.\s+(.*)/))) { if (inList !== 'ol') { closeList(); out += '<ol>'; inList = 'ol'; } out += `<li>${inline(m[1])}</li>`; }
      else if (l.trim() === '') { closeList(); }
      else { closeList(); out += `<p>${inline(l)}</p>`; }
    }
    closeList();
    if (inTable) out += '</tbody></table>';
    return out;
  }

  function empty(title, text, action = '') {
    return `<div class="empty">${icon('leaf', 28)}<h3>${esc(title)}</h3><p>${esc(text)}</p>${action}</div>`;
  }

  // Inside a claude.ai artifact, files go through the `downloads` capability;
  // as a normal web page, a blob link does the job.
  let dl = null;
  try { if (window.claude && typeof window.claude.use === 'function') window.claude.use('downloads').then((d) => { dl = d; }, () => {}); } catch (e) { /* none */ }
  function download(name, text, type = 'application/json') {
    if (window.claude) {
      if (!dl) { toast('Saving files isn\'t available in this view.', { kind: 'bad' }); return; }
      dl.save({ filename: name, data: text }).then(() => toast('Saved ' + name), (e) => {
        if (e && e.code === 'declined') return;
        toast(e && e.code === 'host_unavailable' ? 'Open the workspace in a browser to save files.' : 'Couldn\'t save that file.', { kind: 'bad' });
      });
      return;
    }
    const blob = new Blob([text], { type });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /** A small segmented control. options: [[value, label]] */
  const seg = (action, options, value, extra = '') => `<div class="seg" role="group">${options.map(([v, l]) => `<button class="seg-btn ${String(v) === String(value) ? 'on' : ''}" data-action="${action}" data-v="${esc(v)}" ${extra}>${esc(l)}</button>`).join('')}</div>`;

  // The agency's own name brands the workspace; the first word names the copilot.
  const brand = () => String((Nook.store && Nook.store.state.settings.companyName) || 'Your agency').replace(/\.+$/, '').trim() || 'Your agency';
  const brandShort = () => brand().split(/\s+/)[0];

  window.Nook = window.Nook || {};
  Nook.ui = { brand, brandShort, esc, money, date, ago, daysUntil, dueLabel, initials, icon, avatar, toast, modal, closeModal, field, input, textarea, select, md, empty, download, seg };
})();
