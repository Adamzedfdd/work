/* Nook Travel — Find deals: flights and stays priced against the client's offer,
 * a cheapest-dates grid, partner suppliers, live search links, Claude search,
 * a pasted-quote reader, and the price watchlist. */
(function () {
  const S = Nook.store, U = Nook.ui, I = Nook.insights, D = Nook.deals, C = Nook.charts;

  let q = null;            // the current search
  let qTrip;               // trip id the search was built from
  const ai = { busy: false, result: null, error: null, ctl: null };
  let quote = null;        // a parsed quote waiting to be saved
  let quoteBusy = false;

  const openTrips = () => S.all('trips').filter((t) => !['completed', 'lost', 'traveling'].includes(t.stage)).sort((a, b) => (a.start < b.start ? -1 : 1));
  function blank() {
    const st = S.state.settings;
    return { tripId: '', mode: 'both', from: st.homeAirport || '', to: '', depart: S.daysFromNow(60), return: S.daysFromNow(67), adults: 2, children: 0, cabin: 'economy', city: '', checkin: S.daysFromNow(60), checkout: S.daysFromNow(67), rooms: 1, stars: 4, board: 'breakfast', budget: 0, markup: st.markup, tripType: 'leisure', flex: 3 };
  }
  function setTrip(id) {
    const t = id && S.get('trips', id);
    q = t ? Object.assign(blank(), D.fromTrip(t), { mode: (q && q.mode) || 'both', flex: (q && q.flex) || 3 }) : Object.assign(blank(), { mode: (q && q.mode) || 'both' });
    qTrip = id || '';
    ai.result = null; ai.error = null; quote = null;
  }

  const VERDICT = { fits: ['good', 'Fits the offer'], tight: ['warn', 'Tight'], over: ['bad', 'Over budget'] };
  const verdict = (v, label) => (v ? `<span class="chip chip-${VERDICT[v][0]}">${U.icon(v === 'fits' ? 'check' : 'alert', 12)} ${label || VERDICT[v][1]}</span>` : '');
  const ext = (links) => `<div class="ext-links">${links.map((l) => `<a class="ext" href="${U.esc(l.url)}" target="_blank" rel="noopener noreferrer">${U.esc(l.name)} ${U.icon('arrowUpRight', 13)}</a>`).join('')}</div>`;
  const field = (label, inner, cls = '') => `<label class="sp-field ${cls}"><span>${label}</span>${inner}</label>`;
  const num = (name, v, attrs = '') => `<input class="input" name="${name}" type="number" value="${U.esc(v)}" ${attrs}>`;

  function searchPanel() {
    const trips = openTrips();
    const showF = q.mode !== 'stays', showH = q.mode !== 'flights';
    return `
      <form class="search-panel" id="finder-form" autocomplete="off">
        <div class="sp-head">
          ${U.seg('finder-mode', [['both', 'Flights + stay'], ['flights', 'Flights'], ['stays', 'Stays']], q.mode)}
          <label class="sp-trip">${U.icon('suitcase', 15)}<select class="input" name="tripId" data-change="finder-trip" aria-label="Trip">
            <option value="">No trip · ad-hoc search</option>
            ${trips.map((t) => `<option value="${t.id}" ${t.id === q.tripId ? 'selected' : ''}>${U.esc(t.title)} · ${U.date(t.start)}</option>`).join('')}
          </select></label>
        </div>
        ${showF ? `<div class="sp-row">
          <div class="sp-route">
            ${field('From', `<input class="input" name="from" value="${U.esc(q.from)}" list="nook-cities" placeholder="City or airport" required>`)}
            <button type="button" class="sp-swap" data-action="finder-swap" title="Swap" aria-label="Swap origin and destination">${U.icon('swap', 16)}</button>
            ${field('To', `<input class="input" name="to" value="${U.esc(q.to)}" list="nook-cities" placeholder="City or airport" required>`)}
          </div>
          ${field('Depart', `<input class="input" name="depart" type="date" value="${U.esc(q.depart)}" required>`)}
          ${field('Return', `<input class="input" name="return" type="date" value="${U.esc(q.return || '')}">`)}
          ${field('Adults', num('adults', q.adults, 'min="1" max="20"'), 'sp-narrow')}
          ${field('Children', num('children', q.children, 'min="0" max="10"'), 'sp-narrow')}
          ${field('Cabin', U.select('cabin', [['economy', 'Economy'], ['premium', 'Premium'], ['business', 'Business'], ['first', 'First']], q.cabin))}
        </div>` : ''}
        ${showH ? `<div class="sp-row">
          ${field('Stay in', `<input class="input" name="city" value="${U.esc(q.city)}" list="nook-cities" placeholder="City or region" required>`, 'sp-wide')}
          ${field('Check-in', `<input class="input" name="checkin" type="date" value="${U.esc(q.checkin)}" required>`)}
          ${field('Check-out', `<input class="input" name="checkout" type="date" value="${U.esc(q.checkout)}" required>`)}
          ${field('Rooms', num('rooms', q.rooms, 'min="1" max="20"'), 'sp-narrow')}
          ${field('Hotel class', U.select('stars', [['3', '3 star'], ['4', '4 star'], ['5', '5 star']], String(q.stars)))}
          ${field('Board', U.select('board', Object.entries(D.BOARD_NAME), q.board))}
          ${showF ? '' : `<input type="hidden" name="adults" value="${q.adults}"><input type="hidden" name="children" value="${q.children}">`}
        </div>` : ''}
        <div class="sp-row sp-offer">
          ${field('Client offer', `<div class="input-affix"><span>${U.esc(S.state.settings.currency)}</span><input class="input" name="budget" type="number" min="0" step="100" value="${q.budget || ''}" placeholder="Total budget"></div>`, 'sp-wide')}
          ${field('Your markup', `<div class="input-affix"><input class="input" name="markup" type="number" min="0" max="200" value="${q.markup}"><span>%</span></div>`, 'sp-narrow')}
          ${field('Style', U.select('tripType', ['leisure', 'honeymoon', 'family', 'adventure', 'culture', 'luxury', 'beach', 'group', 'corporate'], q.tripType || 'leisure'))}
          ${showF ? field('Date flex', U.select('flex', [['0', 'Exact dates'], ['1', '± 1 day'], ['3', '± 3 days']], String(q.flex))) : ''}
          <button class="btn btn-primary btn-lg" type="submit">${U.icon('search', 17)} Find deals</button>
        </div>
      </form>`;
  }

  function fitCard(fit, f, h) {
    if (!fit.budget) {
      return `<section class="fit-card fit-empty"><div>${U.icon('target', 20)}</div><div><b>Add the client's offer to see what it buys.</b><p>Nook splits the budget at your markup, checks these fares and rates against it, and tells you the most you can pay per night.</p></div></section>`;
    }
    const fl = f && f.ok ? fit.flights.est : 0, st = h && h.ok ? fit.stays.est : 0;
    const left = Math.max(0, fit.left), over = Math.max(0, -fit.left);
    const scale = Math.max(fit.budget, fl + st + fit.profit);
    const pct = (v) => ((v / scale) * 100).toFixed(2) + '%';
    const segs = [['seg-fl', fl, 'Flights'], ['seg-st', st, 'Stays'], ['seg-left', left, 'Left for experiences & transfers'], ['seg-margin', fit.profit, 'Your margin']].filter((x) => x[1] > 0);
    const head = fit.overall === 'over' ? `Over the offer${over ? ' by ' + U.money(over) : ''}` : fit.overall === 'tight' ? 'Fits, but it is tight' : 'Fits the offer';
    return `
      <section class="fit-card">
        <div class="fit-top">
          <div>
            <p class="fit-label">Client offer · ${fit.markup}% markup</p>
            <div class="fit-num">${U.money(fit.budget)}</div>
            <p class="fit-sub">Spend up to <b>${U.money(fit.net)}</b> net and keep <b>${U.money(fit.profit)}</b></p>
          </div>
          <div class="fit-verdict v-${fit.overall}">${U.icon(fit.overall === 'fits' ? 'check' : 'alert', 16)} ${head}</div>
        </div>
        <div class="fit-bar" role="img" aria-label="${U.esc(segs.map((x) => x[2] + ' ' + U.money(x[1])).join(', '))}">${segs.map(([c, v, l]) => `<span class="${c}" style="width:${pct(v)}" title="${U.esc(l)}: ${U.money(v)}"></span>`).join('')}</div>
        <div class="fit-legend">
          ${f && f.ok ? `<div><i class="seg-fl"></i><span>Flights</span><b>${U.money(fl)}</b><small>target ${U.money(fit.target.flights)}</small></div>` : ''}
          ${h && h.ok ? `<div><i class="seg-st"></i><span>Stays</span><b>${U.money(st)}</b><small>max ${U.money(fit.stays.maxNight)}/room-night</small></div>` : ''}
          <div><i class="seg-left"></i><span>Experiences & transfers</span><b>${U.money(fit.left)}</b><small>target ${U.money(fit.target.experiences + fit.target.transfers)}</small></div>
          <div><i class="seg-margin"></i><span>Your margin</span><b>${U.money(fit.profit)}</b><small>${Math.round((fit.profit / fit.budget) * 100)}% of the offer</small></div>
        </div>
      </section>`;
  }

  function flightCard(f, fit) {
    if (!f.ok) return `<div class="card deal-card-x"><div class="card-head"><h2>${U.icon('plane', 18)} Flights</h2></div>${U.empty('No fare estimate', U.esc(f.reason) + '. The live search links still work with any city name.')}${q.from && q.to && q.depart ? ext(D.flightLinks(q)) : ''}</div>`;
    const grid = +q.flex ? D.flexGrid(q, +q.flex) : null;
    const partners = D.partners('airline', q);
    const lvl = (v) => (!grid || grid.max === grid.min ? 0 : Math.min(4, Math.floor(((v - grid.min) / (grid.max - grid.min)) * 5)));
    return `
      <div class="card deal-card-x">
        <div class="card-head"><h2>${U.icon('plane', 18)} Flights</h2>${verdict(fit.budget ? fit.flights.verdict : null)}</div>
        <div class="route-line"><b>${U.esc(f.from.code)}</b><span class="route-arc"><i></i>${U.icon('plane', 14)}<i></i></span><b>${U.esc(f.to.code)}</b></div>
        <div class="route-meta"><span>${U.esc(f.from.name)}</span><span>${f.km.toLocaleString()} km · about ${f.hours} h each way</span><span>${U.esc(f.to.name)}</span></div>
        <div class="price-block">
          <div><small>Estimated ${f.roundTrip ? 'round trip' : 'one way'} · ${U.esc(f.cabinName)}</small><b>${U.money(f.total.typical)}</b><span>${U.money(f.per.typical)} per adult · range ${U.money(f.total.low, { compact: true })}–${U.money(f.total.high, { compact: true })}</span></div>
          <button class="btn btn-ghost btn-sm" data-action="finder-watch" data-kind="flight" data-price="${f.total.typical}" data-title="${U.esc(`${f.from.code} → ${f.to.code}, ${f.cabinName.toLowerCase()}${f.roundTrip ? ', round trip' : ''}`)}" data-detail="${U.esc(`${q.depart}${q.return ? ' → ' + q.return : ''} · ${f.adults} adult${f.adults > 1 ? 's' : ''}${f.children ? ' + ' + f.children + ' child' + (f.children > 1 ? 'ren' : '') : ''} · estimate`)}">${U.icon('eye', 14)} Watch</button>
        </div>
        ${fit.budget ? `<p class="small muted">To stay on the offer, keep flights under <b class="ink">${U.money(fit.target.flights)}</b> for the party (${U.money(fit.flights.perPerson)} a seat).</p>` : ''}
        ${grid ? `
          <div class="flex-head"><b>Cheapest dates</b><span class="muted small">Party total · darker costs more · ${U.icon('target', 12)} cheapest</span></div>
          <div class="flex-scroll"><table class="flex-grid">
            ${q.return ? `<thead><tr><th class="corner">Depart ↓ · Return →</th>${grid.returns.map((r) => `<th>${U.date(r, { weekday: 'short' })}<br>${U.date(r, { day: 'numeric', month: 'short' })}</th>`).join('')}</tr></thead>` : `<thead><tr><th class="corner">Depart</th><th>Price</th></tr></thead>`}
            <tbody>${grid.rows.map((row) => `<tr><th>${U.date(row.depart, { weekday: 'short' })} ${U.date(row.depart, { day: 'numeric', month: 'short' })}</th>${row.cells.map((c) => (c ? `<td><button type="button" class="fx fx-${lvl(c.total)} ${c.total === grid.min ? 'cheapest' : ''} ${c.depart === q.depart && c.return === (q.return || null) ? 'sel' : ''}" data-action="finder-dates" data-d="${c.depart}" data-r="${c.return || ''}" title="${U.esc(U.date(c.depart, { weekday: 'short', month: 'short', day: 'numeric' }) + (c.return ? ' → ' + U.date(c.return, { weekday: 'short', month: 'short', day: 'numeric' }) : '') + ': about ' + U.money(c.total))}">${U.money(c.total, { compact: true })}</button></td>` : '<td><span class="fx fx-na">—</span></td>')).join('')}</tr>`).join('')}</tbody>
          </table></div>
          ${grid.min < f.total.typical ? `<p class="small saving">${U.icon('trend', 14, 'flip-y')} Moving dates could save about <b>${U.money(f.total.typical - grid.min)}</b>.</p>` : ''}` : ''}
        <div class="sub-head">Search live</div>
        ${ext(D.flightLinks(q))}
        ${partners.length ? `<div class="sub-head">Your airline partners</div><ul class="partner-list">${partners.map((p) => `<li><a href="#/suppliers/${p.supplier.id}">${U.esc(p.supplier.name)}</a><span class="muted small">${U.esc(p.supplier.notes || p.supplier.location)}</span><span class="chip chip-sm">${p.supplier.commission ? p.supplier.commission + '% commission' : 'Net fares'}</span></li>`).join('')}</ul>` : ''}
      </div>`;
  }

  function stayCard(h, fit) {
    if (!h.ok) return `<div class="card deal-card-x"><div class="card-head"><h2>${U.icon('bed', 18)} Stays</h2></div>${U.empty('No rate estimate', U.esc(h.reason) + '. The live search links still work with any city name.')}${q.city && q.checkin && q.checkout ? ext(D.stayLinks(q)) : ''}</div>`;
    const partners = D.partners('hotel', Object.assign({}, q, { est: h.total.typical }));
    const maxNight = fit.budget ? fit.stays.maxNight : 0;
    return `
      <div class="card deal-card-x">
        <div class="card-head"><h2>${U.icon('bed', 18)} Stays</h2>${verdict(fit.budget ? fit.stays.verdict : null)}</div>
        <div class="stay-line"><b>${U.esc(h.city.name)}</b><span class="muted">${h.nights} night${h.nights > 1 ? 's' : ''} · ${h.rooms} room${h.rooms > 1 ? 's' : ''} · ${U.esc(h.boardName)}</span></div>
        <div class="price-block">
          <div><small>Estimated ${h.stars}-star stay</small><b>${U.money(h.total.typical)}</b><span>${U.money(h.per.typical)} a night · range ${U.money(h.per.low)}–${U.money(h.per.high)}</span></div>
          <button class="btn btn-ghost btn-sm" data-action="finder-watch" data-kind="hotel" data-price="${h.total.typical}" data-title="${U.esc(`${h.stars}-star in ${h.city.name}, ${h.boardName.toLowerCase()}`)}" data-detail="${U.esc(`${q.checkin} → ${q.checkout} · ${h.nights} nights · ${h.rooms} room${h.rooms > 1 ? 's' : ''} · estimate`)}">${U.icon('eye', 14)} Watch</button>
        </div>
        <div class="class-compare">${h.byStars.map((x) => `<button type="button" class="cc ${x.stars === h.stars ? 'on' : ''}" data-action="finder-stars" data-v="${x.stars}">
          <small>${'★'.repeat(x.stars)}</small><b>${U.money(x.night)}</b><span>a night</span>${maxNight ? `<em class="${x.night <= maxNight ? 'ok' : 'no'}">${x.night <= maxNight ? 'Within offer' : 'Over'}</em>` : ''}</button>`).join('')}</div>
        ${maxNight ? `<p class="small muted">The offer allows up to <b class="ink">${U.money(maxNight)}</b> a room-night once flights are paid.</p>` : ''}
        <div class="sub-head">Search live</div>
        ${ext(D.stayLinks(q))}
        <div class="sub-head">Your partner hotels</div>
        ${partners.length ? `<ul class="partner-list">${partners.map((p) => `<li><a href="#/suppliers/${p.supplier.id}">${U.esc(p.supplier.name)}</a><span class="muted small">${U.esc(p.supplier.location)} · ${'★'.repeat(p.supplier.rating || 0)}</span><span class="chip chip-sm chip-accent">${p.supplier.commission || 0}% · earns ~${U.money(p.earn)}</span></li>`).join('')}</ul>` : `<p class="muted small">No partner hotels here yet. <a class="link" href="#/suppliers">Add one</a> to earn commission on this destination.</p>`}
      </div>`;
  }

  function aiCard() {
    const online = Nook.ai.online, api = Nook.ai.MODE === 'api';
    const title = api ? 'Search live with Claude' : 'Shortlist with Claude';
    const blurb = !online ? (api ? 'Add an Anthropic API key in Settings and Claude searches the web for current fares and hotel rates, with sources.' : 'Connect Claude to get named airlines and hotels that fit this brief.')
      : api ? 'Claude searches the web for current fares and rates that match this search and the offer, with a link to each source.'
        : 'Claude suggests specific airlines, routings and hotels that suit this brief, with typical prices from what it knows. Check them live before quoting.';
    const r = ai.result;
    return `
      <div class="card ai-card">
        <div class="card-head"><h2>${U.icon('sparkle', 18)} ${title}</h2>${r ? `<span class="chip chip-sm ${r.live ? 'chip-good' : ''}">${r.live ? 'Live web results' : 'Claude estimate, not live'}</span>` : ''}</div>
        <p class="muted small">${blurb}</p>
        ${ai.busy ? `<div class="ai-busy"><span class="typing"><i></i><i></i><i></i></span> ${api ? 'Searching the web…' : 'Thinking it through…'} <button class="link" data-action="finder-ai-stop">Stop</button></div>`
          : `<button class="btn ${online ? 'btn-accent' : 'btn-ghost'}" data-action="finder-ai" ${online || !api ? '' : 'disabled'}>${U.icon('sparkle', 16)} ${online ? (r ? 'Search again' : api ? 'Search live' : 'Get suggestions') : api ? 'Needs an API key' : 'Connect Claude'}</button>`}
        ${ai.error ? `<p class="callout callout-bad mt-12">${U.icon('alert', 15)} ${U.esc(ai.error)}</p>` : ''}
        ${r ? (r.offers.length ? `<ul class="offer-list">${r.offers.map((o, i) => `
          <li>
            <span class="offer-ic">${U.icon(o.kind === 'hotel' ? 'bed' : 'plane', 16)}</span>
            <div class="grow"><b>${U.esc(o.title)}</b><small class="muted">${U.esc(o.detail)}${o.source ? ` · ${o.url ? `<a href="${U.esc(o.url)}" target="_blank" rel="noopener noreferrer">${U.esc(o.source)} ${U.icon('arrowUpRight', 11)}</a>` : U.esc(o.source)}` : ''}</small></div>
            <div class="offer-price"><b>${U.money(o.price)}</b><small>${U.esc(o.price_note || 'total')}</small></div>
            <button class="btn btn-ghost btn-sm" data-action="finder-ai-watch" data-i="${i}">${U.icon('eye', 14)} Watch</button>
          </li>`).join('')}</ul>${r.note ? `<p class="muted small mt-8">${U.esc(r.note)}</p>` : ''}` : '<p class="muted small mt-12">Nothing usable came back. Try wider dates or another class.</p>') : ''}
      </div>`;
  }

  function quoteCard() {
    return `
      <div class="card">
        <div class="card-head"><h2>${U.icon('clipboard', 18)} Paste a quote</h2><span class="muted small">From a GDS, a booking site or a supplier email</span></div>
        <form id="quote-form">
          <textarea class="input" name="quote" rows="4" placeholder="e.g. SFO-HND ANA NH7 nonstop, 6 Mar 11:25 → 7 Mar 15:30, Premium Economy, 2 adults, total USD 3,284.40">${quote ? '' : ''}</textarea>
          <div class="row gap-8 mt-8"><button class="btn btn-ghost" type="submit" ${quoteBusy ? 'disabled' : ''}>${U.icon(quoteBusy ? 'clock' : 'sparkle', 15)} ${quoteBusy ? 'Reading…' : 'Read quote'}</button><span class="muted small">${Nook.ai.online ? 'Claude reads it' : 'Read with built-in rules'}</span></div>
        </form>
        ${quote ? `<div class="quote-out">
          <span class="offer-ic">${U.icon(quote.kind === 'hotel' ? 'bed' : quote.kind === 'flight' ? 'plane' : 'tag', 16)}</span>
          <div class="grow"><b>${U.esc(quote.title)}</b><small class="muted">${U.esc(quote.detail || '')}${quote.source ? ' · ' + U.esc(quote.source) : ''}</small></div>
          <div class="offer-price"><b>${U.money(quote.price)}</b><small>${quote.by === 'claude' ? 'read by Claude' : 'check the amount'}</small></div>
          <button class="btn btn-primary btn-sm" data-action="finder-quote-watch">${U.icon('eye', 14)} Watch</button>
        </div>` : ''}
      </div>`;
  }

  function watchCard() {
    const list = D.watchlist().filter((o) => !q.tripId || o.trip.id === q.tripId);
    const t = q.tripId && S.get('trips', q.tripId);
    return `
      <div class="card flush">
        <div class="card-head pad"><h2>${U.icon('eye', 18)} Price watch</h2><span class="muted small">${t ? U.esc(t.title) : 'All trips'} · ${list.length} watched</span></div>
        ${list.length ? watchRows(list, !t) : `<div class="pad">${U.empty('Nothing watched yet', 'Press Watch on a fare, a stay or a pasted quote to track its price here.')}</div>`}
      </div>`;
  }
  function watchRows(list, showTrip) {
    return `<ul class="watch-list">${list.map((o) => {
      const d = o.d || D.delta(o);
      const ch = d.change ? `<span class="delta ${d.change < 0 ? 'down' : 'up'}">${d.change < 0 ? '▼' : '▲'} ${U.money(Math.abs(d.change))}</span>` : '<span class="delta flat">No change</span>';
      const pts = o.checks.map((c) => c.price);
      return `<li>
        <span class="offer-ic">${U.icon(o.kind === 'hotel' ? 'bed' : o.kind === 'flight' ? 'plane' : 'tag', 16)}</span>
        <div class="grow"><b>${U.esc(o.title)}</b><small class="muted">${showTrip ? `<a href="#/trips/${o.trip.id}">${U.esc(o.trip.title)}</a> · ` : ''}${U.esc(o.detail || '')}${o.source ? ' · ' + (o.url ? `<a href="${U.esc(o.url)}" target="_blank" rel="noopener noreferrer">${U.esc(o.source)} ${U.icon('arrowUpRight', 11)}</a>` : U.esc(o.source)) : ''}</small></div>
        <span class="watch-spark hide-sm">${pts.length > 1 ? C.spark(pts, { fit: true }) : ''}</span>
        <div class="offer-price"><b>${U.money(o.price)}</b>${ch}<small class="${d.stale >= 4 ? 'tone-warn' : ''}">checked ${d.stale === 0 ? 'today' : d.stale + 'd ago'}</small></div>
        <div class="watch-acts">
          <button class="btn btn-ghost btn-sm" data-action="finder-recheck" data-trip="${o.trip.id}" data-id="${o.id}" title="Record today's price">${U.icon('refresh', 14)}<span class="hide-sm"> Recheck</span></button>
          <button class="btn btn-ghost btn-sm" data-action="finder-add" data-trip="${o.trip.id}" data-id="${o.id}" title="Add to itinerary">${U.icon('plus', 14)}<span class="hide-sm"> Itinerary</span></button>
          <button class="icon-btn sm" data-action="finder-unwatch" data-trip="${o.trip.id}" data-id="${o.id}" title="Stop watching" aria-label="Stop watching">${U.icon('x', 14)}</button>
        </div>
      </li>`;
    }).join('')}</ul>`;
  }
  Nook.views.watchRows = (trip) => watchRows((trip.offers || []).filter((o) => o.status === 'watching').map((o) => Object.assign({ trip, d: D.delta(o) }, o)), false);

  Nook.views.finder = {
    render(id) {
      if (q === null || (id && id !== qTrip)) setTrip(id || '');
      const f = q.mode !== 'stays' ? D.flight(q) : null;
      const h = q.mode !== 'flights' ? D.stay(q) : null;
      const fit = D.fit({ budget: q.budget, markup: q.markup, tripType: q.tripType, flight: f, stay: h });
      const hasDest = (q.mode !== 'stays' ? q.to : q.city);
      const html = `
        <div class="page-head">
          <div><p class="eyebrow">Deals</p><h1 class="display-sm">Find flights & stays</h1><p class="muted">Priced against the client's offer at your markup. Estimates come from typical fares and rates; the live buttons open real searches.</p></div>
        </div>
        ${searchPanel()}
        ${hasDest ? `
          ${fitCard(fit, f, h)}
          <section class="${f && h ? 'grid-2' : 'stack'} deals-grid">${f ? flightCard(f, fit) : ''}${h ? stayCard(h, fit) : ''}</section>
          <section class="grid-2">${aiCard()}${quoteCard()}</section>`
          : `<section class="card finder-start">${U.empty('Where to?', 'Pick a trip above, or type a destination, to price flights and stays against the offer.')}</section><section class="grid-2">${quoteCard()}<div></div></section>`}
        ${watchCard()}`;
      return { title: `<a href="#/finder">Find deals</a>${q.tripId ? ` <span class="sep">/</span> ${U.esc((S.get('trips', q.tripId) || {}).title || '')}` : ''}`, plainTitle: 'Find deals', html };
    },
    mount(root) {
      const form = root.querySelector('#finder-form');
      if (form) {
        form.addEventListener('submit', (e) => { e.preventDefault(); readForm(form); ai.result = null; Nook.render(); });
        form.querySelector('[data-change="finder-trip"]').addEventListener('change', (e) => { location.hash = '#/finder' + (e.target.value ? '/' + e.target.value : ''); if (!e.target.value) { setTrip(''); Nook.render(); } });
      }
      const qf = root.querySelector('#quote-form');
      if (qf) qf.addEventListener('submit', async (e) => {
        e.preventDefault();
        const text = qf.quote.value.trim();
        if (!text) return U.toast('Paste a quote first');
        quoteBusy = true; Nook.render();
        try { quote = await Nook.ai.readQuote(text); }
        catch (err) { quote = Object.assign(Nook.ai.readQuoteLocally(text), { by: 'rules' }); const m = Nook.ai.errorCopy(err); if (m) U.toast(m, { kind: 'bad' }); }
        quoteBusy = false; Nook.render();
      });
    },
  };

  function readForm(form) {
    const v = Object.fromEntries(new FormData(form).entries());
    for (const k of ['from', 'to', 'depart', 'return', 'cabin', 'city', 'checkin', 'checkout', 'board', 'tripType']) if (k in v) q[k] = String(v[k]).trim();
    for (const k of ['adults', 'children', 'rooms', 'stars', 'budget', 'markup', 'flex']) if (k in v) q[k] = Math.max(0, +v[k] || 0);
    q.adults = Math.max(1, q.adults);
    q.rooms = Math.max(1, q.rooms);
    // Keep flights and stay in step when one side is left at the trip defaults.
    if (q.mode !== 'stays' && q.mode !== 'flights') {
      if (!v.city && q.to) q.city = q.to;
    }
    if (q.return && q.return <= q.depart) q.return = '';
    if (q.checkout <= q.checkin) q.checkout = D.shift(q.checkin, 1);
  }

  // ---------- actions ----------
  const A = Nook.actions;
  A['finder-mode'] = (el) => { const f = document.getElementById('finder-form'); if (f) readForm(f); q.mode = el.dataset.v; Nook.render(); };
  A['finder-swap'] = () => { const f = document.getElementById('finder-form'); readForm(f); [q.from, q.to] = [q.to, q.from]; Nook.render(); };
  A['finder-dates'] = (el) => {
    const f = document.getElementById('finder-form'); if (f) readForm(f);
    const n = q.return ? D.nightsBetween(q.depart, q.return) : 0;
    q.depart = el.dataset.d; q.return = el.dataset.r || '';
    q.checkin = q.depart; q.checkout = q.return || D.shift(q.depart, Math.max(1, n));
    Nook.render();
    U.toast(`Dates set: ${U.date(q.depart, { weekday: 'short', month: 'short', day: 'numeric' })}${q.return ? ' → ' + U.date(q.return, { weekday: 'short', month: 'short', day: 'numeric' }) : ''}`);
  };
  A['finder-stars'] = (el) => { const f = document.getElementById('finder-form'); if (f) readForm(f); q.stars = +el.dataset.v; Nook.render(); };

  function pickTripThen(fn) {
    if (q.tripId) return fn(q.tripId);
    const trips = openTrips();
    if (!trips.length) return U.toast('Create a trip first, then watch prices on it');
    U.modal({ title: 'Watch on which trip?', body: U.field('Trip', U.select('tid', trips.map((t) => [t.id, t.title]), trips[0].id)), submitLabel: 'Next', onSubmit: (v) => { setTimeout(() => fn(v.tid)); } }); // the next dialog opens after this one closes
  }
  function watch(o) {
    pickTripThen((tid) => {
      U.modal({ title: 'Watch this price', body: `
        ${U.field('Name', U.input('title', o.title, 'text', 'required'))}
        <div class="form-2">${U.field('Price for everyone', U.input('price', o.price, 'number', 'min="1" step="1" required'), o.live ? 'From the live search' : 'Replace the estimate with the real price once you have it')}${U.field('Found on', U.input('source', o.source || '', 'text', 'placeholder="e.g. Skyscanner"'))}</div>
        ${U.field('Details', U.input('detail', o.detail || ''))}
        ${U.field('Link', U.input('url', o.url || '', 'url', 'placeholder="https://…"'))}`, submitLabel: 'Start watching', onSubmit: (v) => {
        D.addOffer(tid, Object.assign({}, o, { title: v.title.trim(), price: +v.price, source: v.source.trim(), detail: v.detail.trim(), url: v.url.trim() }));
        U.toast('Watching. Recheck it from the price watch list.', { undo: true });
      } });
    });
  }
  A['finder-watch'] = (el) => watch({ kind: el.dataset.kind, title: el.dataset.title, detail: el.dataset.detail, price: +el.dataset.price, source: 'Nook estimate' });
  A['finder-ai-watch'] = (el) => { const o = ai.result && ai.result.offers[+el.dataset.i]; if (o) watch(Object.assign({ live: ai.result.live }, o)); };
  A['finder-quote-watch'] = () => { if (quote) watch(Object.assign({ source: quote.source || 'Pasted quote' }, quote)); };

  A['finder-ai'] = async () => {
    if (!(await Nook.ai.available())) { if (Nook.ai.MODE === 'api') location.hash = '#/settings'; else U.toast('Claude isn\'t connected here, so the estimates and live links are your best tools.'); return; }
    const f = document.getElementById('finder-form'); if (f) readForm(f);
    ai.busy = true; ai.error = null; ai.ctl = new AbortController(); Nook.render();
    try { ai.result = await Nook.ai.liveOffers(Object.assign({}, q, { from: q.mode === 'stays' ? '' : q.from, to: q.mode === 'stays' ? '' : q.to, city: q.mode === 'flights' ? '' : q.city }), { signal: ai.ctl.signal }); }
    catch (err) { ai.error = Nook.ai.errorCopy(err); }
    ai.busy = false; ai.ctl = null; Nook.render();
  };
  A['finder-ai-stop'] = () => { if (ai.ctl) ai.ctl.abort(); };

  A['finder-recheck'] = (el) => {
    const t = S.get('trips', el.dataset.trip), o = t && (t.offers || []).find((x) => x.id === el.dataset.id);
    if (!o) return;
    U.modal({ title: 'Recheck price', body: `<p>${U.esc(o.title)} was <b>${U.money(o.price)}</b> on ${U.date(D.delta(o).lastAt)}.${o.url ? ` <a href="${U.esc(o.url)}" target="_blank" rel="noopener noreferrer">Open ${U.esc(o.source || 'the source')} ${U.icon('arrowUpRight', 12)}</a>` : ''}</p>${U.field('Price today', U.input('price', o.price, 'number', 'min="1" step="1" required autofocus'))}`, submitLabel: 'Save price', onSubmit: (v) => {
      const p = Math.round(+v.price);
      const ch = p - o.price;
      D.recheck(t.id, o.id, p);
      U.toast(ch < 0 ? `Down ${U.money(-ch)}. Worth locking in?` : ch > 0 ? `Up ${U.money(ch)} since the last check` : 'Same price as last time', { undo: true });
    } });
  };
  A['finder-unwatch'] = (el) => { D.removeOffer(el.dataset.trip, el.dataset.id); U.toast('Stopped watching', { undo: true }); };
  A['finder-add'] = (el) => {
    const t = S.get('trips', el.dataset.trip), o = t && (t.offers || []).find((x) => x.id === el.dataset.id);
    if (!o) return;
    const type = o.kind === 'hotel' ? 'hotel' : o.kind === 'flight' ? 'flight' : 'other';
    U.modal({ title: 'Add to the itinerary', body: `
      ${U.field('Title', U.input('title', o.title, 'text', 'required'))}
      <div class="form-3">${U.field('Day', U.input('day', 1, 'number', `min="1" max="${I.nights(t) + 6}"`))}${U.field('Nights', U.input('nights', type === 'hotel' ? I.nights(t) : 0, 'number', 'min="0" max="60"'))}${U.field('Status', U.select('status', [['idea', 'Idea'], ['option', 'On hold'], ['confirmed', 'Confirmed']], 'idea'))}</div>
      <div class="form-2">${U.field('Net cost', U.input('net', o.price, 'number', 'min="0" step="1"'), 'What you pay')}${U.field('Client price', U.input('sell', '', 'number', 'min="0" step="1"'), `Blank adds your ${S.state.settings.markup}% markup`)}</div>`, submitLabel: 'Add', onSubmit: (v) => {
      const price = Nook.ai.priceItem({ net: v.net, sell: v.sell === '' ? null : v.sell });
      S.batch(() => {
        S.addItem(t.id, { day: Math.max(1, +v.day || 1), type, title: v.title.trim(), detail: [o.detail, o.source && 'via ' + o.source].filter(Boolean).join(' · '), nights: +v.nights || 0, status: v.status, net: price.net, sell: price.sell });
        D.setOffer(t.id, o.id, { status: 'added' });
      });
      U.toast(`Added to ${t.title}`, { undo: true });
    } });
  };
})();
