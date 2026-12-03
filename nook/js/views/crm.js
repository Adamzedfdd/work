/* Nook — People & Companies: tables, profiles, CSV import. */
(function () {
  const S = Nook.store, U = Nook.ui, I = Nook.insights;
  let pq = '', pStatus = 'all', cq = '';
  const STATUSES = ['lead', 'opportunity', 'customer', 'partner'];
  const COLORS = ['clay', 'sage', 'sky', 'plum', 'honey'];

  // ---------- People ----------
  Nook.views.contacts = {
    render(id) {
      if (id) return profile(id);
      const st = S.state;
      const q = pq.toLowerCase();
      const rows = st.contacts.filter((c) => (pStatus === 'all' || c.status === pStatus) && (!q || [c.name, c.email, c.title, (S.get('companies', c.companyId) || {}).name].join(' ').toLowerCase().includes(q)));
      const html = `
        <div class="page-head">
          <div><h1 class="display-sm">People</h1><p class="muted">${st.contacts.length} people · ${st.contacts.filter((c) => c.status === 'customer').length} customers</p></div>
          <div class="row gap-8 wrap">
            <button class="btn btn-ghost" data-action="import-csv">${U.icon('upload', 16)} Import CSV</button>
            <button class="btn btn-primary" data-action="new-contact">${U.icon('plus', 16)} Person</button>
          </div>
        </div>
        <div class="toolbar">
          <label class="search-box">${U.icon('search', 16)}<input id="pq" value="${U.esc(pq)}" placeholder="Filter people…" data-live="1" aria-label="Filter people"></label>
          <div class="seg">${['all', ...STATUSES].map((s) => `<button class="seg-btn ${pStatus === s ? 'on' : ''}" data-action="p-status" data-v="${s}">${s === 'all' ? 'All' : s[0].toUpperCase() + s.slice(1)}</button>`).join('')}</div>
        </div>
        <div class="card flush">
          ${rows.length ? `<table class="table">
            <thead><tr><th>Name</th><th class="hide-sm">Company</th><th>Status</th><th class="hide-sm">Last contact</th><th class="hide-md">Open deals</th></tr></thead>
            <tbody>${rows.map((c) => {
              const co = S.get('companies', c.companyId);
              const deals = st.deals.filter((d) => d.contactId === c.id && I.isOpen(d));
              const quiet = I.daysSince(c.lastContactAt);
              return `<tr data-href="#/contacts/${c.id}" tabindex="0">
                <td><div class="person-cell">${U.avatar(c.name, c.color)}<div><b>${U.esc(c.name)}</b><small class="muted">${U.esc(c.title || c.email)}</small></div></div></td>
                <td class="hide-sm">${co ? `<a href="#/companies/${co.id}">${U.esc(co.name)}</a>` : '—'}</td>
                <td><span class="chip chip-${c.status}">${U.esc(c.status)}</span></td>
                <td class="hide-sm"><span class="${quiet > 30 ? 'tone-warn' : ''}">${U.ago(c.lastContactAt)}</span></td>
                <td class="hide-md">${deals.length ? U.money(deals.reduce((a, d) => a + d.value, 0), { compact: true }) : '<span class="muted">—</span>'}</td>
              </tr>`;
            }).join('')}</tbody></table>` : U.empty('No one here yet', 'Add a person or import a CSV.')}
        </div>`;
      return { title: 'People', html };
    },
    mount(root) {
      const inp = root.querySelector('#pq');
      if (inp) { inp.addEventListener('input', () => { pq = inp.value; const pos = inp.selectionStart; Nook.render(); const n = document.getElementById('pq'); n.focus(); n.setSelectionRange(pos, pos); }); }
      rowLinks(root);
    },
  };

  function rowLinks(root) {
    root.querySelectorAll('tr[data-href]').forEach((tr) => {
      tr.addEventListener('click', (e) => { if (!e.target.closest('a,button')) location.hash = tr.dataset.href; });
      tr.addEventListener('keydown', (e) => { if (e.key === 'Enter') location.hash = tr.dataset.href; });
    });
  }

  function profile(id) {
    const c = S.get('contacts', id);
    if (!c) return { title: 'People', html: U.empty('Person not found', '', '<a class="btn btn-soft" href="#/contacts">Back</a>') };
    const co = S.get('companies', c.companyId);
    const deals = S.where('deals', (d) => d.contactId === c.id);
    const dealIds = new Set(deals.map((d) => d.id));
    const acts = S.where('activities', (a) => dealIds.has(a.refId) || a.refId === c.id);
    const html = `
      <a class="back" href="#/contacts">${U.icon('arrowRight', 14, 'flip')} People</a>
      <div class="profile-head">
        ${U.avatar(c.name, c.color, 'xl')}
        <div class="grow"><h1 class="display-sm">${U.esc(c.name)}</h1><p class="muted">${U.esc(c.title || '')}${co ? ` at <a href="#/companies/${co.id}">${U.esc(co.name)}</a>` : ''}</p>
          <div class="row gap-8 wrap mt-8"><span class="chip chip-${c.status}">${U.esc(c.status)}</span>${(c.tags || []).map((t) => `<span class="chip">${U.esc(t)}</span>`).join('')}</div></div>
        <div class="row gap-8 wrap">
          ${c.email ? `<a class="btn btn-ghost" href="mailto:${U.esc(c.email)}">${U.icon('mail', 16)} Email</a>` : ''}
          <button class="btn btn-ghost" data-action="edit-contact" data-id="${c.id}">${U.icon('edit', 16)} Edit</button>
          <button class="btn btn-soft" data-action="ask-ai" data-q="${U.esc(`Tell me about ${c.name} (contact ${c.id}): our relationship, open deals, last conversation, and how I should approach them next. Then draft a short personal message.`)}">${U.icon('sparkle', 16)} Brief me</button>
        </div>
      </div>
      <div class="grid-room">
        <div class="stack">
          <div class="card"><div class="card-head"><h2>Deals</h2><button class="link" data-action="new-deal">${U.icon('plus', 14)} Add</button></div>
            ${deals.length ? deals.map((d) => { const h = I.dealHealth(d); return `<a class="list-row" href="#/deals/${d.id}"><i class="stage-dot st-${d.stage}"></i><span class="grow">${U.esc(d.title)}</span><span class="muted small">${S.stageName(d.stage)}</span><b>${U.money(d.value, { compact: true })}</b><span class="health h-${h.tone}">${h.score}</span></a>`; }).join('') : '<p class="muted">No deals yet.</p>'}
          </div>
          <div class="card"><div class="card-head"><h2>History</h2></div>
            ${acts.length ? `<ul class="timeline">${acts.map((a) => `<li><span class="tl-ic tl-${a.type}">${U.icon({ call: 'phone', email: 'mail', meeting: 'calendar', note: 'note', stage: 'pipeline' }[a.type] || 'note', 14)}</span><div><div>${U.esc(a.text)}</div><small class="muted">${U.ago(a.at)}</small></div></li>`).join('')}</ul>` : '<p class="muted">Nothing logged yet.</p>'}
          </div>
        </div>
        <div class="stack">
          <div class="card"><div class="card-head"><h2>Details</h2></div>
            <div class="kv-list">
              <div class="kv"><span>Email</span><b>${c.email ? `<a href="mailto:${U.esc(c.email)}">${U.esc(c.email)}</a>` : '—'}</b></div>
              <div class="kv"><span>Phone</span><b>${c.phone ? `<a href="tel:${U.esc(c.phone)}">${U.esc(c.phone)}</a>` : '—'}</b></div>
              <div class="kv"><span>Last contact</span><b>${U.ago(c.lastContactAt)}</b></div>
              <div class="kv"><span>Added</span><b>${U.date(c.createdAt, { month: 'short', day: 'numeric', year: 'numeric' })}</b></div>
            </div>
          </div>
          <div class="card"><div class="card-head"><h2>Quick log</h2></div>
            <div class="row gap-8 wrap">${['call', 'email', 'meeting'].map((t) => `<button class="btn btn-ghost btn-sm" data-action="touch" data-id="${c.id}" data-type="${t}">${U.icon({ call: 'phone', email: 'mail', meeting: 'calendar' }[t], 14)} Logged a ${t}</button>`).join('')}</div>
          </div>
        </div>
      </div>`;
    return { title: `<a href="#/contacts">People</a> <span class="sep">/</span> ${U.esc(c.name)}`, plainTitle: c.name, html };
  }

  function contactForm(c = {}) {
    const st = S.state;
    return `
      <div class="form-2">${U.field('Name', U.input('name', c.name || '', 'text', 'required'))}${U.field('Title', U.input('title', c.title || ''))}</div>
      <div class="form-2">${U.field('Email', U.input('email', c.email || '', 'email'))}${U.field('Phone', U.input('phone', c.phone || '', 'tel'))}</div>
      <div class="form-2">${U.field('Company', U.select('companyId', [['', '—'], ...st.companies.map((x) => [x.id, x.name])], c.companyId || ''))}${U.field('Status', U.select('status', STATUSES, c.status || 'lead'))}</div>
      ${U.field('Tags', U.input('tags', (c.tags || []).join(', '), 'text', 'placeholder="comma, separated"'))}`;
  }

  // ---------- Companies ----------
  Nook.views.companies = {
    render(id) {
      if (id) return companyPage(id);
      const st = S.state;
      const q = cq.toLowerCase();
      const rows = st.companies.filter((c) => !q || [c.name, c.industry, c.city, c.domain].join(' ').toLowerCase().includes(q));
      const html = `
        <div class="page-head">
          <div><h1 class="display-sm">Companies</h1><p class="muted">${st.companies.length} accounts</p></div>
          <button class="btn btn-primary" data-action="new-company">${U.icon('plus', 16)} Company</button>
        </div>
        <div class="toolbar"><label class="search-box">${U.icon('search', 16)}<input id="cq" value="${U.esc(cq)}" placeholder="Filter companies…" data-live="1" aria-label="Filter companies"></label></div>
        <div class="co-grid">${rows.map((c) => {
          const deals = st.deals.filter((d) => d.companyId === c.id);
          const open = deals.filter(I.isOpen);
          const won = deals.filter((d) => d.stage === 'won').reduce((a, d) => a + d.value, 0);
          const people = st.contacts.filter((p) => p.companyId === c.id);
          return `<a class="card co-card" href="#/companies/${c.id}">
            <div class="row gap-12"><span class="co-logo">${U.esc(U.initials(c.name))}</span><div class="grow"><b>${U.esc(c.name)}</b><small class="muted">${U.esc([c.industry, c.city].filter(Boolean).join(' · '))}</small></div></div>
            <div class="co-stats"><div><small>Open</small><b>${U.money(open.reduce((a, d) => a + d.value, 0), { compact: true })}</b></div><div><small>Won</small><b>${U.money(won, { compact: true })}</b></div><div><small>People</small><b>${people.length}</b></div></div>
            <div class="av-stack">${people.slice(0, 4).map((p) => U.avatar(p.name, p.color, 'xs')).join('')}</div>
          </a>`;
        }).join('') || U.empty('No companies', 'Add your first account.')}</div>`;
      return { title: 'Companies', html };
    },
    mount(root) {
      const inp = root.querySelector('#cq');
      if (inp) inp.addEventListener('input', () => { cq = inp.value; const pos = inp.selectionStart; Nook.render(); const n = document.getElementById('cq'); n.focus(); n.setSelectionRange(pos, pos); });
    },
  };

  function companyPage(id) {
    const c = S.get('companies', id);
    if (!c) return { title: 'Companies', html: U.empty('Company not found', '', '<a class="btn btn-soft" href="#/companies">Back</a>') };
    const st = S.state;
    const people = st.contacts.filter((p) => p.companyId === c.id);
    const deals = st.deals.filter((d) => d.companyId === c.id);
    const invoices = st.invoices.filter((i) => i.companyId === c.id);
    const projects = st.projects.filter((p) => p.companyId === c.id);
    const lifetime = invoices.filter((i) => i.status === 'paid').reduce((a, i) => a + i.amount, 0);
    const html = `
      <a class="back" href="#/companies">${U.icon('arrowRight', 14, 'flip')} Companies</a>
      <div class="profile-head">
        <span class="co-logo xl">${U.esc(U.initials(c.name))}</span>
        <div class="grow"><h1 class="display-sm">${U.esc(c.name)}</h1><p class="muted">${U.esc([c.industry, c.size && c.size + ' people', c.city].filter(Boolean).join(' · '))}${c.domain ? ` · <a href="https://${U.esc(c.domain)}" target="_blank" rel="noopener">${U.esc(c.domain)}</a>` : ''}</p></div>
        <div class="row gap-8 wrap"><button class="btn btn-ghost" data-action="edit-company" data-id="${c.id}">${U.icon('edit', 16)} Edit</button>
        <button class="btn btn-soft" data-action="ask-ai" data-q="${U.esc(`Give me an account summary for ${c.name} (company ${c.id}): relationship health, revenue so far, open opportunities, risks, and one expansion idea.`)}">${U.icon('sparkle', 16)} Account summary</button></div>
      </div>
      <section class="tiles tiles-3">
        <div class="tile"><div class="tile-label">Lifetime revenue</div><div class="tile-value">${U.money(lifetime, { compact: true })}</div></div>
        <div class="tile"><div class="tile-label">Open pipeline</div><div class="tile-value">${U.money(deals.filter(I.isOpen).reduce((a, d) => a + d.value, 0), { compact: true })}</div></div>
        <div class="tile"><div class="tile-label">Outstanding</div><div class="tile-value">${U.money(invoices.filter((i) => i.status === 'sent' || i.status === 'overdue').reduce((a, i) => a + i.amount, 0), { compact: true })}</div></div>
      </section>
      <div class="grid-2">
        <div class="card"><div class="card-head"><h2>People</h2><button class="link" data-action="new-contact" data-company="${c.id}">${U.icon('plus', 14)} Add</button></div>
          ${people.map((p) => `<a class="person-row" href="#/contacts/${p.id}">${U.avatar(p.name, p.color)}<div><b>${U.esc(p.name)}</b><small class="muted">${U.esc(p.title)}</small></div></a>`).join('') || '<p class="muted">No people yet.</p>'}
        </div>
        <div class="card"><div class="card-head"><h2>Deals</h2></div>
          ${deals.map((d) => `<a class="list-row" href="#/deals/${d.id}"><i class="stage-dot st-${d.stage}"></i><span class="grow">${U.esc(d.title)}</span><span class="muted small">${S.stageName(d.stage)}</span><b>${U.money(d.value, { compact: true })}</b></a>`).join('') || '<p class="muted">No deals yet.</p>'}
        </div>
        <div class="card"><div class="card-head"><h2>Invoices</h2></div>
          ${invoices.map((i) => `<div class="list-row"><span class="grow">${U.esc(i.number)}</span><span class="chip chip-inv-${i.status}">${i.status}</span><b>${U.money(i.amount)}</b></div>`).join('') || '<p class="muted">No invoices.</p>'}
        </div>
        <div class="card"><div class="card-head"><h2>Projects</h2></div>
          ${projects.map((p) => `<a class="list-row" href="#/projects/${p.id}"><i class="proj-dot pc-${p.color}"></i><span class="grow">${U.esc(p.name)}</span><span class="muted small">due ${U.date(p.due)}</span></a>`).join('') || '<p class="muted">No projects.</p>'}
        </div>
      </div>`;
    return { title: `<a href="#/companies">Companies</a> <span class="sep">/</span> ${U.esc(c.name)}`, plainTitle: c.name, html };
  }

  function companyForm(c = {}) {
    return `
      <div class="form-2">${U.field('Name', U.input('name', c.name || '', 'text', 'required'))}${U.field('Website', U.input('domain', c.domain || '', 'text', 'placeholder="example.com"'))}</div>
      <div class="form-2">${U.field('Industry', U.input('industry', c.industry || ''))}${U.field('City', U.input('city', c.city || ''))}</div>
      <div class="form-2">${U.field('Size', U.select('size', ['', '1-10', '10-50', '50-200', '200-1000', '1000+'], c.size || ''))}${U.field('Owner', U.select('ownerId', S.state.team.map((t) => [t.id, t.name]), c.ownerId || 'u_me'))}</div>`;
  }

  // ---------- CSV import ----------
  function parseCSV(text) {
    const rows = [];
    let row = [], cell = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (q) { if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') q = false; else cell += ch; }
      else if (ch === '"') q = true;
      else if (ch === ',') { row.push(cell); cell = ''; }
      else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
      else cell += ch;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows.filter((r) => r.some((c) => c.trim()));
  }

  Object.assign(Nook.actions, {
    'p-status': (el) => { pStatus = el.dataset.v; Nook.render(); },
    'new-contact': (el) => {
      const companyId = el && el.dataset && el.dataset.company;
      U.modal({ title: 'New person', body: contactForm({ companyId }), submitLabel: 'Add person', onSubmit: (v) => {
        const c = S.add('contacts', { name: v.name, title: v.title, email: v.email, phone: v.phone, companyId: v.companyId || null, status: v.status, tags: v.tags.split(',').map((t) => t.trim()).filter(Boolean), lastContactAt: null, color: COLORS[Math.floor(Math.random() * COLORS.length)] });
        U.toast(`${c.name} added`, { undo: true });
      } });
    },
    'edit-contact': (el) => {
      const c = S.get('contacts', el.dataset.id);
      U.modal({ title: 'Edit person', body: contactForm(c), onSubmit: (v) => {
        S.update('contacts', c.id, { name: v.name, title: v.title, email: v.email, phone: v.phone, companyId: v.companyId || null, status: v.status, tags: v.tags.split(',').map((t) => t.trim()).filter(Boolean) });
        U.toast('Saved', { undo: true });
      }, danger: { label: 'Delete', onClick: () => { S.remove('contacts', c.id); location.hash = '#/contacts'; U.toast('Deleted', { undo: true }); } } });
    },
    touch: (el) => {
      const c = S.get('contacts', el.dataset.id);
      const now = new Date().toISOString();
      const deal = S.all('deals').find((d) => d.contactId === c.id && I.isOpen(d));
      S.add('activities', { type: el.dataset.type, refType: deal ? 'deal' : 'contact', refId: deal ? deal.id : c.id, text: `${el.dataset.type[0].toUpperCase() + el.dataset.type.slice(1)} with ${c.name}`, at: now, by: 'u_me' }, { skipAutomations: true });
      S.update('contacts', c.id, { lastContactAt: now });
      U.toast('Logged', { undo: true });
    },
    'new-company': () => U.modal({ title: 'New company', body: companyForm(), submitLabel: 'Add company', onSubmit: (v) => { const c = S.add('companies', Object.assign(v, { tags: [] })); location.hash = '#/companies/' + c.id; } }),
    'edit-company': (el) => {
      const c = S.get('companies', el.dataset.id);
      U.modal({ title: 'Edit company', body: companyForm(c), onSubmit: (v) => { S.update('companies', c.id, v); U.toast('Saved', { undo: true }); }, danger: { label: 'Delete', onClick: () => { S.remove('companies', c.id); location.hash = '#/companies'; U.toast('Deleted', { undo: true }); } } });
    },
    'import-csv': () => {
      const inp = document.createElement('input');
      inp.type = 'file'; inp.accept = '.csv,text/csv';
      inp.onchange = async () => {
        const f = inp.files[0]; if (!f) return;
        const rows = parseCSV(await f.text());
        if (rows.length < 2) { U.toast('That file looks empty'); return; }
        const head = rows[0].map((h) => h.toLowerCase().trim());
        const col = (...names) => head.findIndex((h) => names.some((n) => h.includes(n)));
        const iName = col('name', 'full'), iFirst = col('first'), iLast = col('last'), iEmail = col('email', 'e-mail'), iPhone = col('phone', 'mobile'), iTitle = col('title', 'role', 'position'), iCo = col('company', 'organization', 'account');
        let n = 0;
        for (const r of rows.slice(1)) {
          const name = (iName >= 0 && iFirst < 0 ? r[iName] : [r[iFirst] || '', r[iLast] || ''].join(' ')).trim() || (iEmail >= 0 ? r[iEmail] : '');
          if (!name) continue;
          let companyId = null;
          const coName = iCo >= 0 ? (r[iCo] || '').trim() : '';
          if (coName) { const hit = S.all('companies').find((c) => c.name.toLowerCase() === coName.toLowerCase()); companyId = hit ? hit.id : S.add('companies', { name: coName, domain: '', industry: '', city: '', size: '', ownerId: 'u_me', tags: [] }, { skipAutomations: true, silent: true }).id; }
          S.add('contacts', { name, email: iEmail >= 0 ? r[iEmail] : '', phone: iPhone >= 0 ? r[iPhone] : '', title: iTitle >= 0 ? r[iTitle] : '', companyId, status: 'lead', tags: ['imported'], lastContactAt: null, color: COLORS[n % 5] }, { skipAutomations: true, silent: true });
          n++;
        }
        U.toast(`Imported ${n} people`, { undo: false });
      };
      inp.click();
    },
  });
})();
