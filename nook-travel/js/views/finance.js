/* Nook Travel — Finance (client receivables, supplier payables, cash forecast)
 * and Reports (what sells, who sells it, where it comes from). */
(function () {
  const S = Nook.store, U = Nook.ui, I = Nook.insights, C = Nook.charts;
  const tvName = (id) => (S.get('travelers', id) || {}).name || '—';
  const tile = (label, value, sub, cls = '') => `<div class="tile"><div class="tile-label">${label}</div><div class="tile-value ${cls}">${value}</div><div class="tile-sub">${sub}</div></div>`;

  Nook.views.finance = {
    render() {
      const st = S.state;
      const k = I.kpis();
      const cash = I.cashflow(12);
      const recv = st.trips.filter(I.isUpcoming).map((t) => ({ t, s: I.schedule(t) })).filter((x) => x.s.outstanding > 0).sort((a, b) => ((a.s.next ? a.s.next.date : '9') < (b.s.next ? b.s.next.date : '9') ? -1 : 1));
      const pays = I.payables(120);
      const recent = [...st.payments].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 8);
      const netIn = cash.reduce((a, w) => a + w.in - w.out, 0);
      const html = `
        <div class="page-head">
          <div><h1 class="display-sm">Finance</h1><p class="muted">Client money in, supplier money out, and what the next two months look like.</p></div>
          <div class="row gap-8 wrap">
            <button class="btn btn-ghost" data-action="export-payments">${U.icon('download', 16)} Payments CSV</button>
            <button class="btn btn-soft" data-action="ask-ai" data-q="Review our cash position: overdue client payments, supplier payments due in the next 30 days, and the 12-week forecast. Is there a crunch coming? Who should I chase first, and draft those reminders.">${U.icon('sparkle', 16)} Cash check with AI</button>
          </div>
        </div>
        <section class="tiles">
          ${tile('Booked this year', U.money(k.sales, { compact: true }), `${k.bookings} trips · ${k.margin}% margin`)}
          ${tile('Gross profit', U.money(k.profit, { compact: true }), 'commission + markup + fees')}
          ${tile('Clients owe', U.money(k.receivable, { compact: true }), k.overdue ? `<span class="tone-bad">${U.money(k.overdue)} overdue</span>` : 'nothing overdue')}
          ${tile('Due to suppliers', U.money(k.payable30, { compact: true }), 'next 30 days')}
        </section>
        <div class="card mt-16">
          <div class="card-head"><h2>Cash forecast</h2><span class="legend"><i class="lg lg-solid"></i>In from clients<i class="lg lg-2"></i>Out to suppliers<span class="muted small">· net ${U.money(netIn)} over 12 weeks</span></span></div>
          ${C.bars(cash.map((w) => ({ label: w.label, value: Math.round(w.in), value2: Math.round(w.out) })), { label: 'Expected client payments and supplier payments by week', height: 210, tip: (d) => `${d.label}: ${U.money(d.value)} in · ${U.money(d.value2)} out` })}
          <p class="small muted">Based on your deposit (${st.settings.depositPct}%) and balance (${st.settings.balanceDays} days before departure) policy and each supplier's pay-by date. Overdue amounts are counted in this week.</p>
        </div>
        <div class="grid-2 grid-wide mt-16">
          <div class="card flush">
            <div class="card-head pad"><h2>${U.icon('wallet', 18)} Clients owe</h2></div>
            ${recv.length ? `<div class="table-wrap"><table class="table">
              <thead><tr><th>Trip</th><th>Next</th><th class="num">Amount</th><th></th></tr></thead>
              <tbody>${recv.map(({ t, s }) => `<tr>
                <td><a href="#/trips/${t.id}"><b>${U.esc(t.title)}</b></a><small class="muted block">${U.esc(tvName(t.leadId))} · departs ${U.date(t.start)}</small></td>
                <td>${s.next ? `<span class="${s.next.overdue ? 'tone-bad' : ''}">${U.esc(s.next.label)}</span><small class="muted block">${s.next.overdue ? 'overdue since ' + U.date(s.next.date) : 'due ' + U.dueLabel(s.next.date)}</small>` : '—'}</td>
                <td class="num"><b>${U.money(s.next ? s.next.amount : s.outstanding)}</b>${s.next && s.outstanding > s.next.amount ? `<small class="muted block">${U.money(s.outstanding)} total</small>` : ''}</td>
                <td class="num"><div class="row gap-4 end"><button class="btn btn-ghost btn-sm" data-action="record-payment" data-id="${t.id}">Record</button>${s.next && s.next.overdue ? `<button class="btn btn-soft btn-sm" data-action="ask-ai" data-q="${U.esc(`Write a warm but clear payment reminder to ${tvName(t.leadId)} for the ${s.next.label.toLowerCase()} of ${U.money(s.next.amount)} on trip ${t.id} (${t.title}), due ${s.next.date}. Mention what it secures and how to pay.`)}">${U.icon('sparkle', 13)} Remind</button>` : ''}</div></td>
              </tr>`).join('')}</tbody></table></div>` : `<div class="pad">${U.empty('All square', 'No client money outstanding.')}</div>`}
          </div>
          <div class="card flush">
            <div class="card-head pad"><h2>${U.icon('building', 18)} We owe suppliers</h2><span class="muted small">next 120 days</span></div>
            ${pays.length ? `<div class="table-wrap"><table class="table">
              <thead><tr><th>Due</th><th>Supplier</th><th class="num">Net</th><th></th></tr></thead>
              <tbody>${pays.map((p) => `<tr>
                <td class="${p.overdue ? 'tone-bad' : ''}">${U.date(p.due)}<small class="muted block">${p.overdue ? 'overdue' : U.dueLabel(p.due)}</small></td>
                <td>${p.supplier ? `<a href="#/suppliers/${p.supplier.id}">${U.esc(p.supplier.name)}</a>` : U.esc(p.item.title)}<small class="muted block"><a href="#/trips/${p.trip.id}">${U.esc(p.trip.title)}</a>${p.item.payBy ? '' : ' · estimated date'}</small></td>
                <td class="num"><b>${U.money(p.amount)}</b></td>
                <td class="num"><button class="btn btn-ghost btn-sm" data-action="pay-supplier" data-trip="${p.trip.id}" data-id="${p.item.id}">Mark paid</button></td>
              </tr>`).join('')}</tbody></table></div>` : `<div class="pad">${U.empty('Nothing due', 'Supplier payments will show here.')}</div>`}
          </div>
        </div>
        <div class="card mt-16">
          <div class="card-head"><h2>Recent client payments</h2></div>
          ${recent.length ? `<ul class="pay-list">${recent.map((p) => { const t = S.get('trips', p.tripId); return `<li><span>${U.date(p.date, { month: 'short', day: 'numeric' })}</span><span class="grow">${t ? `<a href="#/trips/${t.id}">${U.esc(t.title)}</a>` : '<span class="muted">Deleted trip</span>'} <span class="muted small">· ${U.esc(p.method || '')}</span></span><b>${U.money(p.amount)}</b></li>`; }).join('')}</ul>` : '<p class="muted">No payments yet.</p>'}
        </div>`;
      return { title: 'Finance', html };
    },
  };

  Object.assign(Nook.actions, {
    'pay-supplier': (el) => { S.updateItem(el.dataset.trip, el.dataset.id, { paid: true }); U.toast('Marked paid', { undo: true }); },
    'export-payments': () => {
      const q = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
      const rows = [['Date', 'Trip', 'Lead traveler', 'Amount', 'Method', 'Note'], ...S.all('payments').map((p) => { const t = S.get('trips', p.tripId) || {}; return [p.date, t.title || '', tvName(t.leadId), p.amount, p.method, p.note]; })];
      U.download('nook-travel-payments.csv', rows.map((r) => r.map(q).join(',')).join('\n'), 'text/csv');
    },
  });

  // ---------- Reports ----------
  function table(rows, keyLabel, nameOf) {
    const max = Math.max(...rows.map((r) => r.profit), 1);
    return rows.length ? `<div class="table-wrap"><table class="table report-table">
      <thead><tr><th>${keyLabel}</th><th class="num hide-sm">Trips</th><th class="num hide-md">Travelers</th><th class="num">Sales</th><th>Gross profit</th><th class="num hide-sm">Margin</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td><b>${nameOf(r.key)}</b></td><td class="num hide-sm">${r.trips}</td><td class="num hide-md">${r.travelers}</td><td class="num">${U.money(r.sell, { compact: true })}</td><td><div class="meter"><span style="width:${Math.max(2, (r.profit / max) * 100)}%"></span><b>${U.money(r.profit, { compact: true })}</b></div></td><td class="num hide-sm">${r.margin}%</td></tr>`).join('')}</tbody></table></div>` : U.empty('No bookings yet', 'Reports fill in as trips are booked.');
  }

  Nook.views.reports = {
    render() {
      const st = S.state;
      const conv = I.conversion();
      const sales = I.salesByMonth(12);
      const deps = I.departuresByMonth(6);
      const booked = st.trips.filter(I.isBooked);
      const avgValue = booked.length ? booked.reduce((a, t) => a + I.money(t).sell, 0) / booked.length : 0;
      const avgPax = booked.length ? booked.reduce((a, t) => a + I.pax(t), 0) / booked.length : 0;
      const repeat = st.travelers.filter((v) => I.travelerStats(v).booked.filter((t) => t.leadId === v.id).length > 1).length;
      const clients = st.travelers.filter((v) => I.travelerStats(v).booked.some((t) => t.leadId === v.id)).length;
      const lostReasons = st.trips.filter((t) => t.stage === 'lost');
      const html = `
        <div class="page-head">
          <div><h1 class="display-sm">Reports</h1><p class="muted">What sells, who sells it, and where clients come from.</p></div>
          <button class="btn btn-soft" data-action="ask-ai" data-q="Analyze our bookings: which destinations, trip styles, designers and lead sources make the most profit per hour of work? Where are margins thin? Give me three concrete moves for next quarter.">${U.icon('sparkle', 16)} Analyze with AI</button>
        </div>
        <section class="tiles">
          ${tile('Win rate', conv.rate + '%', `${conv.won} booked · ${conv.lost} lost`)}
          ${tile('Booking lead time', conv.leadTime + ' days', 'from booking to departure')}
          ${tile('Average trip', U.money(avgValue, { compact: true }), `${avgPax.toFixed(1)} travelers on average`)}
          ${tile('Repeat clients', clients ? Math.round((repeat / clients) * 100) + '%' : '—', `${repeat} of ${clients} clients booked again`)}
        </section>
        <div class="grid-2 mt-16">
          <div class="card"><div class="card-head"><h2>Bookings by month</h2><span class="legend"><i class="lg lg-solid"></i>Gross profit<i class="lg lg-ghost"></i>Sales</span></div>
            ${C.bars(sales.map((m) => ({ label: m.label, value: Math.round(m.profit), ghost: Math.round(m.sell) })), { label: 'Sales and gross profit by booking month, last 12 months', height: 210, tip: (d) => `${d.label}: ${U.money(d.ghost)} sales · ${U.money(d.value)} profit` })}
          </div>
          <div class="card"><div class="card-head"><h2>Departures ahead</h2><span class="legend"><i class="lg lg-solid"></i>Booked<i class="lg lg-ghost"></i>Incl. weighted pipeline</span></div>
            ${C.bars(deps.map((m) => ({ label: m.label, value: Math.round(m.value), ghost: Math.round(m.ghost) })), { label: 'Value of trips departing each month', height: 210, tip: (d) => `${d.label}: ${U.money(d.value)} booked · ${U.money(d.ghost)} with weighted pipeline` })}
          </div>
        </div>
        <div class="card flush mt-16"><div class="card-head pad"><h2>${U.icon('globe', 18)} By destination</h2></div>${table(I.byDestination(), 'Destination', (k) => U.esc(k))}</div>
        <div class="grid-2 mt-16">
          <div class="card flush"><div class="card-head pad"><h2>${U.icon('team', 18)} By travel designer</h2></div>${table(I.byAgent(), 'Designer', (k) => U.esc((S.get('team', k) || {}).name || 'Unassigned'))}</div>
          <div class="card flush"><div class="card-head pad"><h2>${U.icon('target', 18)} By lead source</h2></div>${table(I.bySource(), 'Source', (k) => U.esc(k.charAt(0).toUpperCase() + k.slice(1)))}</div>
        </div>
        ${lostReasons.length ? `<div class="card mt-16"><div class="card-head"><h2>Lost trips</h2><button class="btn btn-soft btn-sm" data-action="ask-ai" data-q="Look at our lost trips and their notes. Is there a pattern (price, speed of reply, destination, source)? What would have saved them?">${U.icon('sparkle', 14)} Find the pattern</button></div><ul class="list-rows">${lostReasons.map((t) => `<li><a class="list-row" href="#/trips/${t.id}"><span class="grow"><b>${U.esc(t.title)}</b><small class="muted">${U.esc(t.notes || 'No reason noted')}</small></span><span class="muted">${U.money(I.money(t).value, { compact: true })}</span></a></li>`).join('')}</ul></div>` : ''}`;
      return { title: 'Reports', html };
    },
  };
})();
