/* Nook — Finance (invoices, expenses, runway) and Team. */
(function () {
  const S = Nook.store, U = Nook.ui, I = Nook.insights, C = Nook.charts;
  let invFilter = 'open';

  Nook.views.finance = {
    render() {
      const st = S.state;
      const k = I.kpis();
      const rev = I.revenueByMonth(6);
      const monthKey = new Date().toISOString().slice(0, 7);
      const avgBurn = (() => { const m = {}; st.expenses.forEach((e) => { const kk = e.date.slice(0, 7); m[kk] = (m[kk] || 0) + e.amount; }); const vals = Object.values(m); return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0; })();
      const avgRev = rev.reduce((a, r) => a + r.value, 0) / rev.length;
      const cats = {};
      st.expenses.filter((e) => e.date.startsWith(monthKey)).forEach((e) => { cats[e.category] = (cats[e.category] || 0) + e.amount; });
      const catMax = Math.max(...Object.values(cats), 1);
      const invs = st.invoices.filter((i) => invFilter === 'all' || (invFilter === 'open' ? i.status !== 'paid' : i.status === invFilter)).sort((a, b) => (a.due < b.due ? 1 : -1));
      const html = `
        <div class="page-head">
          <div><h1 class="display-sm">Finance</h1><p class="muted">Cash in, cash out, and what's on the way.</p></div>
          <div class="row gap-8 wrap"><button class="btn btn-ghost" data-action="new-expense">${U.icon('plus', 16)} Expense</button><button class="btn btn-primary" data-action="new-invoice">${U.icon('plus', 16)} Invoice</button></div>
        </div>
        <section class="tiles">
          <div class="tile"><div class="tile-label">Collected this year</div><div class="tile-value">${U.money(k.collected, { compact: true })}</div><div class="tile-sub">avg ${U.money(avgRev, { compact: true })} / month</div></div>
          <div class="tile"><div class="tile-label">Outstanding</div><div class="tile-value">${U.money(k.outstanding, { compact: true })}</div><div class="tile-sub">${k.overdue ? `<span class="tone-bad">${U.money(k.overdue)} overdue</span>` : 'all on time'}</div></div>
          <div class="tile"><div class="tile-label">Spend this month</div><div class="tile-value">${U.money(k.burn, { compact: true })}</div><div class="tile-sub">avg ${U.money(avgBurn, { compact: true })} / month</div></div>
          <div class="tile"><div class="tile-label">Monthly margin</div><div class="tile-value ${avgRev - avgBurn < 0 ? 'tone-bad' : ''}">${U.money(avgRev - avgBurn, { compact: true })}</div><div class="tile-sub">avg revenue − avg spend</div></div>
        </section>
        <div class="grid-2">
          <div class="card"><div class="card-head"><h2>Cash collected</h2><span class="muted small">last 6 months</span></div>${C.bars(rev.map((r, i) => ({ label: r.label, value: r.value, highlight: i === rev.length - 1 })), { label: 'Cash collected by month', height: 200 })}</div>
          <div class="card"><div class="card-head"><h2>Spend this month</h2><span class="muted small">by category</span></div>
            ${Object.keys(cats).length ? `<div class="stage-bars">${Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([c, v]) => `<div class="stage-bar"><span class="stage-name">${U.esc(c)}</span><span class="stage-track"><span style="width:${(v / catMax) * 100}%"></span></span><span class="stage-val">${U.money(v, { compact: true })}</span></div>`).join('')}</div>` : '<p class="muted">No spend logged this month.</p>'}
            <ul class="exp-list">${st.expenses.slice(0, 5).map((e) => `<li><span class="grow">${U.esc(e.label)}<small class="muted"> · ${U.esc(e.category)}</small></span><span class="muted small">${U.date(e.date)}</span><b>${U.money(e.amount)}</b><button class="icon-btn sm" data-action="del-expense" data-id="${e.id}" aria-label="Delete expense">${U.icon('x', 14)}</button></li>`).join('')}</ul>
          </div>
        </div>
        <div class="card flush mt-16">
          <div class="card-head pad"><h2>Invoices</h2><div class="seg">${[['open', 'Open'], ['overdue', 'Overdue'], ['draft', 'Drafts'], ['paid', 'Paid'], ['all', 'All']].map(([v, l]) => `<button class="seg-btn ${invFilter === v ? 'on' : ''}" data-action="inv-filter" data-v="${v}">${l}</button>`).join('')}</div></div>
          ${invs.length ? `<table class="table"><thead><tr><th>Invoice</th><th>Client</th><th class="hide-sm">Due</th><th>Status</th><th class="num">Amount</th><th></th></tr></thead><tbody>
            ${invs.map((i) => { const co = S.get('companies', i.companyId); return `<tr>
              <td><b>${U.esc(i.number)}</b></td><td>${co ? `<a href="#/companies/${co.id}">${U.esc(co.name)}</a>` : '—'}</td>
              <td class="hide-sm ${i.status === 'overdue' ? 'tone-bad' : ''}">${U.date(i.due)}</td>
              <td><span class="chip chip-inv-${i.status}">${i.status}</span></td>
              <td class="num"><b>${U.money(i.amount)}</b></td>
              <td class="num"><div class="row gap-4 end">
                ${i.status === 'draft' ? `<button class="btn btn-ghost btn-sm" data-action="inv-status" data-id="${i.id}" data-s="sent">Send</button>` : ''}
                ${i.status === 'sent' || i.status === 'overdue' ? `<button class="btn btn-ghost btn-sm" data-action="inv-status" data-id="${i.id}" data-s="paid">Mark paid</button>` : ''}
                ${i.status === 'overdue' ? `<button class="btn btn-soft btn-sm" data-action="ask-ai" data-q="${U.esc(`Write a friendly but clear payment reminder for invoice ${i.number} (${U.money(i.amount)}) to ${co ? co.name : 'the client'}. It was due ${i.due}.`)}">${U.icon('sparkle', 13)} Remind</button>` : ''}
                <button class="icon-btn sm" data-action="del-invoice" data-id="${i.id}" aria-label="Delete invoice">${U.icon('trash', 14)}</button>
              </div></td></tr>`; }).join('')}</tbody></table>` : `<div class="pad">${U.empty('Nothing here', 'No invoices match this filter.')}</div>`}
        </div>`;
      return { title: 'Finance', html };
    },
  };

  Object.assign(Nook.actions, {
    'inv-filter': (el) => { invFilter = el.dataset.v; Nook.render(); },
    'inv-status': (el) => {
      const patch = { status: el.dataset.s };
      if (el.dataset.s === 'paid') patch.paidAt = S.daysFromNow(0);
      if (el.dataset.s === 'sent') patch.issued = S.daysFromNow(0);
      S.update('invoices', el.dataset.id, patch);
      U.toast(el.dataset.s === 'paid' ? 'Paid. Lovely.' : 'Marked as sent', { undo: true });
    },
    'del-invoice': (el) => { S.remove('invoices', el.dataset.id); U.toast('Invoice deleted', { undo: true }); },
    'del-expense': (el) => { S.remove('expenses', el.dataset.id); U.toast('Expense deleted', { undo: true }); },
    'new-invoice': () => {
      const st = S.state;
      U.modal({ title: 'New invoice', body: `
        <div class="form-2">${U.field('Client', U.select('companyId', st.companies.map((c) => [c.id, c.name])))}${U.field('Amount', U.input('amount', '', 'number', 'min="0" step="50" required'))}</div>
        <div class="form-2">${U.field('Number', U.input('number', 'INV-' + (1046 + st.invoices.length)))}${U.field('Due', U.input('due', S.daysFromNow(30), 'date'))}</div>`,
        submitLabel: 'Create draft', onSubmit: (v) => { S.add('invoices', { number: v.number, companyId: v.companyId, amount: +v.amount, status: 'draft', issued: S.daysFromNow(0), due: v.due }); U.toast('Draft created', { undo: true }); } });
    },
    'new-expense': () => U.modal({ title: 'New expense', body: `
        ${U.field('What for', U.input('label', '', 'text', 'required'))}
        <div class="form-2">${U.field('Amount', U.input('amount', '', 'number', 'min="0" step="1" required'))}${U.field('Category', U.select('category', ['Software', 'Rent', 'Contractors', 'Marketing', 'Team', 'Travel', 'Other']))}</div>
        ${U.field('Date', U.input('date', S.daysFromNow(0), 'date'))}`,
      submitLabel: 'Add', onSubmit: (v) => { S.add('expenses', { label: v.label, amount: +v.amount, category: v.category, date: v.date }); U.toast('Expense added', { undo: true }); } }),
  });

  // ---------- Team ----------
  Nook.views.team = {
    render() {
      const st = S.state;
      const html = `
        <div class="page-head"><div><h1 class="display-sm">Team</h1><p class="muted">${st.team.length} people · workload this week</p></div><button class="btn btn-primary" data-action="new-member">${U.icon('plus', 16)} Teammate</button></div>
        <div class="co-grid">${st.team.map((m) => {
          const open = st.tasks.filter((t) => t.assigneeId === m.id && t.status !== 'done');
          const late = open.filter((t) => t.due && t.due < new Date().toISOString().slice(0, 10)).length;
          const deals = st.deals.filter((d) => d.ownerId === m.id && I.isOpen(d));
          const load = Math.min(100, Math.round((open.length * 4 / (m.capacity || 40)) * 100));
          return `<div class="card member">
            <div class="row gap-12">${U.avatar(m.name, m.color, 'lg')}<div class="grow"><b>${U.esc(m.name)}</b><small class="muted">${U.esc(m.role)}</small></div><span class="status-dot s-${m.status}" title="${m.status}"></span></div>
            <div class="load"><div class="row"><small class="muted grow">Workload</small><small>${load}%</small></div><div class="progress ${load > 85 ? 'hot' : ''}"><span style="width:${load}%"></span></div></div>
            <div class="co-stats"><div><small>Open tasks</small><b>${open.length}</b></div><div><small>Late</small><b class="${late ? 'tone-bad' : ''}">${late}</b></div><div><small>Pipeline</small><b>${U.money(deals.reduce((a, d) => a + d.value, 0), { compact: true })}</b></div></div>
            <div class="row gap-8 mt-8"><button class="btn btn-ghost btn-sm" data-action="edit-member" data-id="${m.id}">${U.icon('edit', 14)} Edit</button><button class="btn btn-ghost btn-sm" data-action="ask-ai" data-q="${U.esc(`How is ${m.name} (${m.id}) doing? Look at their tasks, deals and workload and suggest how I can support them this week.`)}">${U.icon('sparkle', 14)} 1:1 prep</button></div>
          </div>`;
        }).join('')}</div>`;
      return { title: 'Team', html };
    },
  };
  function memberForm(m = {}) {
    return `<div class="form-2">${U.field('Name', U.input('name', m.name || '', 'text', 'required'))}${U.field('Role', U.input('role', m.role || ''))}</div>
      <div class="form-2">${U.field('Email', U.input('email', m.email || '', 'email'))}${U.field('Hours / week', U.input('capacity', m.capacity || 40, 'number', 'min="1" max="80"'))}</div>
      <div class="form-2">${U.field('Color', U.select('color', ['clay', 'sage', 'sky', 'plum', 'honey'], m.color || 'sage'))}${U.field('Status', U.select('status', ['active', 'away'], m.status || 'active'))}</div>`;
  }
  Object.assign(Nook.actions, {
    'new-member': () => U.modal({ title: 'Add teammate', body: memberForm(), submitLabel: 'Add', onSubmit: (v) => S.add('team', Object.assign(v, { capacity: +v.capacity })) }),
    'edit-member': (el) => { const m = S.get('team', el.dataset.id); U.modal({ title: 'Edit teammate', body: memberForm(m), onSubmit: (v) => S.update('team', m.id, Object.assign(v, { capacity: +v.capacity })), danger: m.id === 'u_me' ? null : { label: 'Remove', onClick: () => S.remove('team', m.id) } }); },
  });
})();
