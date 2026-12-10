/* Nook Travel — the copilot.
 * Two ways to reach Claude, one set of tools:
 *  - inside a claude.ai artifact: the page's `sample` capability (the viewer's own Claude account);
 *  - as a normal web page: the official Anthropic SDK with the API key from Settings.
 * Without either, a local assistant built on Nook.insights answers the common questions.
 */
(function () {
  const S = () => Nook.store;
  const U = () => Nook.ui;
  const I = () => Nook.insights;
  const SDK_URL = 'https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@1.10.0/+esm';
  const MODE = window.claude && typeof window.claude.use === 'function' ? 'artifact' : 'api';

  let history = [];        // [{role, content}] plain-text turns of the current chat
  let busy = false;
  let ctl = null;
  const transcript = [];   // what the panel shows: {role, html}

  // ---------- tools ----------
  const STAGE_IDS = ['inquiry', 'proposal', 'booked', 'ready', 'traveling', 'completed', 'lost'];
  const ITEM_TYPES = ['flight', 'hotel', 'transfer', 'activity', 'cruise', 'insurance', 'other'];
  const DATE = { type: 'string', description: 'YYYY-MM-DD' };
  const WRITE_TOOLS = new Set(['create_task', 'complete_task', 'create_traveler', 'create_trip', 'update_trip', 'add_itinerary_items', 'update_itinerary_item', 'record_payment', 'set_visa_status', 'log_activity', 'create_doc', 'save_offer']);
  const tools = [
    { name: 'search_workspace', description: 'Search trips, travelers, suppliers, tasks and docs by words. Returns matches with ids. Use it to find an id before reading or changing a record.', input_schema: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] } },
    { name: 'get_record', description: 'Read one record in full. For trips this includes the itinerary items, pricing, payment schedule and readiness checks.', input_schema: { type: 'object', properties: { collection: { type: 'string', enum: ['trips', 'travelers', 'suppliers', 'tasks', 'docs'] }, id: { type: 'string' } }, required: ['collection', 'id'] } },
    { name: 'add_itinerary_items', description: 'Add one or more itinerary items (flights, stays, transfers, experiences) to a trip. Day 1 is the departure day. Prices are totals for the whole party in the agency currency: net is what the supplier charges us, sell is what the client pays. Missing prices are filled from supplier commission or the default markup.', input_schema: { type: 'object', properties: { trip_id: { type: 'string' }, items: { type: 'array', maxItems: 30, items: { type: 'object', properties: { day: { type: 'integer' }, type: { type: 'string', enum: ITEM_TYPES }, title: { type: 'string' }, supplier_id: { type: 'string' }, nights: { type: 'integer' }, detail: { type: 'string' }, net: { type: 'number' }, sell: { type: 'number' }, status: { type: 'string', enum: ['idea', 'option', 'confirmed'] }, option_expires: DATE }, required: ['day', 'type', 'title'] } } }, required: ['trip_id', 'items'] } },
    { name: 'create_trip', description: 'Open a new trip (starts as an inquiry unless stage says otherwise).', input_schema: { type: 'object', properties: { title: { type: 'string' }, destination: { type: 'string' }, lead_traveler_id: { type: 'string' }, start: DATE, end: DATE, adults: { type: 'integer' }, children: { type: 'integer' }, budget: { type: 'number' }, trip_type: { type: 'string' }, notes: { type: 'string' }, stage: { type: 'string', enum: ['inquiry', 'proposal'] } }, required: ['title', 'destination', 'start', 'end'] } },
    { name: 'update_trip', description: 'Change a trip: stage, dates, budget, planning fee, title or notes. Moving to booked can trigger automations.', input_schema: { type: 'object', properties: { trip_id: { type: 'string' }, stage: { type: 'string', enum: STAGE_IDS }, start: DATE, end: DATE, budget: { type: 'number' }, fee: { type: 'number' }, title: { type: 'string' }, notes: { type: 'string' } }, required: ['trip_id'] } },
    { name: 'update_itinerary_item', description: 'Change one itinerary item: confirm a hold, set prices, the confirmation reference, the hold expiry, or mark the supplier as paid.', input_schema: { type: 'object', properties: { trip_id: { type: 'string' }, item_id: { type: 'string' }, status: { type: 'string', enum: ['idea', 'option', 'confirmed'] }, net: { type: 'number' }, sell: { type: 'number' }, ref: { type: 'string' }, option_expires: DATE, paid: { type: 'boolean' } }, required: ['trip_id', 'item_id'] } },
    { name: 'create_traveler', description: 'Add a traveler (client) profile.', input_schema: { type: 'object', properties: { name: { type: 'string' }, email: { type: 'string' }, phone: { type: 'string' }, nationality: { type: 'string' }, dob: DATE, passport_expiry: DATE, preferences: { type: 'array', items: { type: 'string' } }, dietary: { type: 'string' }, notes: { type: 'string' }, status: { type: 'string', enum: ['lead', 'client', 'vip'] } }, required: ['name'] } },
    { name: 'record_payment', description: 'Record money received from the client for a trip.', input_schema: { type: 'object', properties: { trip_id: { type: 'string' }, amount: { type: 'number' }, date: DATE, method: { type: 'string' } }, required: ['trip_id', 'amount'] } },
    { name: 'set_visa_status', description: 'Set the visa or entry-permit status for one traveler on a trip.', input_schema: { type: 'object', properties: { trip_id: { type: 'string' }, traveler_id: { type: 'string' }, status: { type: 'string', enum: ['not_needed', 'required', 'applied', 'approved'] } }, required: ['trip_id', 'traveler_id', 'status'] } },
    { name: 'create_task', description: 'Create a to-do, optionally linked to a trip.', input_schema: { type: 'object', properties: { title: { type: 'string' }, due: DATE, priority: { type: 'string', enum: ['low', 'medium', 'high'] }, assignee_id: { type: 'string', description: 'Team member id, e.g. u_me' }, trip_id: { type: 'string' } }, required: ['title'] } },
    { name: 'log_activity', description: 'Log a call, email, meeting or note on a trip.', input_schema: { type: 'object', properties: { trip_id: { type: 'string' }, type: { type: 'string', enum: ['call', 'email', 'meeting', 'note'] }, text: { type: 'string' } }, required: ['trip_id', 'type', 'text'] } },
    { name: 'complete_task', description: 'Mark a task as done.', input_schema: { type: 'object', properties: { task_id: { type: 'string' } }, required: ['task_id'] } },
    { name: 'find_deals', description: 'Estimate flight fares and hotel rates for a trip or an ad-hoc search, check them against the client\'s budget at the agency markup, list partner suppliers that fit, and return links that open live searches (Google Flights, Skyscanner, Kayak, Booking.com, Expedia, Hotels.com). Estimates come from a model of typical prices, not live inventory: say so when you quote them. Pass trip_id to start from a trip\'s dates, party and budget; any other field overrides it.', input_schema: { type: 'object', properties: { trip_id: { type: 'string' }, from: { type: 'string', description: 'City, country or IATA code' }, to: { type: 'string', description: 'City, country or IATA code' }, depart: DATE, return: DATE, adults: { type: 'integer' }, children: { type: 'integer' }, cabin: { type: 'string', enum: ['economy', 'premium', 'business', 'first'] }, city: { type: 'string', description: 'Where to stay' }, checkin: DATE, checkout: DATE, rooms: { type: 'integer' }, stars: { type: 'integer', enum: [3, 4, 5] }, board: { type: 'string', enum: ['room', 'breakfast', 'half', 'all'] }, budget: { type: 'number', description: 'The client\'s total budget (the offer)' } } } },
    { name: 'save_offer', description: 'Save a fare or hotel offer to a trip\'s price watchlist so the team can recheck it and add it to the itinerary later. Price is the total for the whole party in the agency currency.', input_schema: { type: 'object', properties: { trip_id: { type: 'string' }, kind: { type: 'string', enum: ['flight', 'hotel', 'other'] }, title: { type: 'string' }, price: { type: 'number' }, detail: { type: 'string' }, source: { type: 'string', description: 'Where it was found, e.g. Skyscanner' }, url: { type: 'string', description: 'https link to the offer' } }, required: ['trip_id', 'kind', 'title', 'price'] } },
    { name: 'create_doc', description: 'Save a markdown document to the team wiki (proposals, packing lists, destination notes).', input_schema: { type: 'object', properties: { title: { type: 'string' }, body: { type: 'string' } }, required: ['title', 'body'] } },
  ];

  // Validate a (possibly partial) tool input against its JSON schema.
  function check(schema, v, path) {
    if (v == null) return `${path} is missing`;
    const t = schema.type;
    if (t === 'string' && typeof v !== 'string') return `${path} must be a string`;
    if (t === 'number' && (typeof v !== 'number' || !isFinite(v))) return `${path} must be a number`;
    if (t === 'integer' && !Number.isInteger(v)) return `${path} must be a whole number`;
    if (t === 'boolean' && typeof v !== 'boolean') return `${path} must be true or false`;
    if (schema.enum && !schema.enum.includes(v)) return `${path} must be one of ${schema.enum.join(', ')}`;
    if (schema.description === 'YYYY-MM-DD' && !/^\d{4}-\d{2}-\d{2}$/.test(v)) return `${path} must be a YYYY-MM-DD date`;
    if (t === 'array') {
      if (!Array.isArray(v)) return `${path} must be a list`;
      if (schema.maxItems && v.length > schema.maxItems) return `${path} has more than ${schema.maxItems} entries`;
      for (let i = 0; i < v.length; i++) { const e = check(schema.items, v[i], `${path}[${i}]`); if (e) return e; }
    }
    if (t === 'object') {
      if (typeof v !== 'object' || Array.isArray(v)) return `${path} must be an object`;
      for (const r of schema.required || []) if (v[r] == null || v[r] === '') return `${path}.${r} is required`;
      for (const [k, x] of Object.entries(v)) {
        if (!schema.properties[k]) return `${path}.${k} is not a known field`;
        if (x == null) continue;
        const e = check(schema.properties[k], x, `${path}.${k}`); if (e) return e;
      }
    }
    return null;
  }
  function validate(name, input) {
    const def = tools.find((t) => t.name === name);
    if (!def) return 'Unknown tool';
    return check(def.input_schema, input, 'input');
  }

  function search(q) {
    const words = String(q || '').toLowerCase().split(/\s+/).filter(Boolean);
    const match = (txt) => words.every((w) => txt.toLowerCase().includes(w));
    const st = S().state;
    const res = [];
    st.trips.forEach((t) => { if (match([t.title, t.destination, t.notes, t.stage, ...t.travelerIds.map((id) => (S().get('travelers', id) || {}).name)].join(' '))) res.push({ collection: 'trips', id: t.id, label: t.title, sub: `${S().stageName(t.stage)} · ${U().date(t.start)}` }); });
    st.travelers.forEach((c) => { if (match([c.name, c.email, c.nationality, (c.tags || []).join(' ')].join(' '))) res.push({ collection: 'travelers', id: c.id, label: c.name, sub: c.status }); });
    st.suppliers.forEach((s) => { if (match([s.name, s.type, s.location].join(' '))) res.push({ collection: 'suppliers', id: s.id, label: s.name, sub: s.location }); });
    st.tasks.forEach((t) => { if (match(t.title)) res.push({ collection: 'tasks', id: t.id, label: t.title, sub: t.status }); });
    st.docs.forEach((d) => { if (match(d.title + ' ' + d.body)) res.push({ collection: 'docs', id: d.id, label: d.title, sub: 'Doc' }); });
    return res.slice(0, 25);
  }

  function priceItem(x) {
    const st = S().state.settings;
    const sup = x.supplierId ? S().get('suppliers', x.supplierId) : null;
    let net = x.net != null && x.net !== '' ? Number(x.net) : null;
    let sell = x.sell != null && x.sell !== '' ? Number(x.sell) : null;
    if (net == null && sell != null) net = sup && sup.commission ? Math.round(sell * (1 - sup.commission / 100)) : Math.round(sell / (1 + (Number(st.markup) || 0) / 100));
    if (sell == null && net != null) sell = sup && sup.commission > 0 && sup.commission < 100 ? Math.round(net / (1 - sup.commission / 100)) : Math.round(net * (1 + (Number(st.markup) || 0) / 100));
    return { net: net || 0, sell: sell || 0 };
  }

  /** Runs a tool; returns {text, summary, link, error}. text goes back to Claude, summary is shown. */
  function runTool(name, input) {
    const now = new Date().toISOString();
    const trip = (id) => { const t = S().get('trips', id); if (!t) throw new Error(`No trip with id ${id}. Use search_workspace to find it.`); return t; };
    switch (name) {
      case 'search_workspace': { const r = search(input.query); return { text: JSON.stringify(r), summary: `Searched for "${input.query}" (${r.length} found)` }; }
      case 'get_record': {
        const rec = S().get(input.collection, input.id);
        if (!rec) return { text: 'Not found', error: true, summary: 'Record not found' };
        let extra = {};
        if (input.collection === 'trips') {
          const r = I().readiness(rec);
          extra = { travelers: rec.travelerIds.map((id) => { const v = S().get('travelers', id); return v ? { id, name: v.name, passport: I().passport(v, rec).label, visa: rec.visas[id] || 'unknown', dietary: v.dietary, preferences: v.tags } : { id }; }), money: I().money(rec), payments: I().schedule(rec), readiness: { score: r.score, open: r.checks.filter((c) => !c.ok).map((c) => `${c.label}: ${c.detail}`) }, activity: S().where('activities', (a) => a.refId === rec.id).slice(0, 8).map((a) => `${a.at.slice(0, 10)} ${a.type}: ${a.text}`) };
        }
        if (input.collection === 'travelers') { const s = I().travelerStats(rec); extra = { passport: I().passport(rec).label, lifetimeSpend: s.spend, trips: s.trips.map((t) => ({ id: t.id, title: t.title, stage: t.stage, start: t.start })) }; }
        if (input.collection === 'suppliers') extra = { bookings: S().all('trips').flatMap((t) => t.items.filter((i) => i.supplierId === rec.id).map((i) => ({ trip: t.title, item: i.title, net: i.net, status: i.status }))).slice(0, 20) };
        return { text: JSON.stringify(Object.assign({}, rec, extra)), summary: `Read ${input.collection.slice(0, -1)} "${rec.title || rec.name}"` };
      }
      case 'add_itinerary_items': {
        const t = trip(input.trip_id);
        const added = input.items.map((x) => {
          const supplierId = x.supplier_id && S().get('suppliers', x.supplier_id) ? x.supplier_id : null;
          const p = priceItem({ supplierId, net: x.net, sell: x.sell });
          return S().addItem(t.id, { day: Math.max(1, x.day), type: x.type, title: x.title, supplierId, nights: x.nights || 0, detail: x.detail || '', net: p.net, sell: p.sell, status: x.status || 'idea', optionExpires: x.option_expires || '', paid: false });
        });
        return { text: JSON.stringify({ ok: true, ids: added.map((a) => a.id), trip_total: I().money(t) }), summary: `Added ${added.length} item${added.length > 1 ? 's' : ''} to "${t.title}"`, link: '#/trips/' + t.id };
      }
      case 'create_trip': {
        if (input.end < input.start) return { text: 'end must be on or after start', error: true };
        const lead = input.lead_traveler_id && S().get('travelers', input.lead_traveler_id) ? input.lead_traveler_id : null;
        const t = S().add('trips', { title: input.title, destination: input.destination, leadId: lead, travelerIds: lead ? [lead] : [], adults: input.adults || 2, children: input.children || 0, start: input.start, end: input.end, stage: input.stage || 'inquiry', ownerId: 'u_me', tripType: input.trip_type || 'leisure', source: 'other', budget: input.budget || 0, fee: 0, notes: input.notes || '', items: [], visas: {}, checklist: {}, stageChangedAt: now });
        return { text: JSON.stringify({ ok: true, id: t.id }), summary: `Opened trip "${t.title}"`, link: '#/trips/' + t.id };
      }
      case 'update_trip': {
        const t = trip(input.trip_id);
        const patch = {};
        for (const k of ['stage', 'start', 'end', 'budget', 'fee', 'title', 'notes']) if (input[k] != null) patch[k] = input[k];
        S().update('trips', t.id, patch);
        return { text: 'ok', summary: `Updated "${t.title}"${input.stage ? ' → ' + S().stageName(input.stage) : ''}`, link: '#/trips/' + t.id };
      }
      case 'update_itinerary_item': {
        const t = trip(input.trip_id);
        const it = t.items.find((i) => i.id === input.item_id);
        if (!it) return { text: 'No such item on this trip. Read the trip with get_record to see item ids.', error: true };
        const patch = {};
        if (input.status) patch.status = input.status;
        if (input.net != null) patch.net = input.net;
        if (input.sell != null) patch.sell = input.sell;
        if (input.ref != null) patch.ref = input.ref;
        if (input.option_expires) patch.optionExpires = input.option_expires;
        if (input.paid != null) patch.paid = input.paid;
        S().updateItem(t.id, it.id, patch);
        return { text: 'ok', summary: `Updated "${it.title}"${input.status ? ' → ' + input.status : ''}`, link: '#/trips/' + t.id };
      }
      case 'create_traveler': {
        const v = S().add('travelers', { name: input.name, email: input.email || '', phone: input.phone || '', nationality: input.nationality || '', dob: input.dob || '', passportExpiry: input.passport_expiry || '', passportLast4: '', tags: input.preferences || [], dietary: input.dietary || '', loyalty: '', notes: input.notes || '', status: input.status || 'lead', lastContactAt: now, color: ['clay', 'sage', 'sky', 'plum', 'honey'][Math.floor(Math.random() * 5)], source: 'other' });
        return { text: JSON.stringify({ ok: true, id: v.id }), summary: `Added traveler ${v.name}`, link: '#/travelers/' + v.id };
      }
      case 'record_payment': {
        const t = trip(input.trip_id);
        S().add('payments', { tripId: t.id, amount: input.amount, date: input.date || S().daysFromNow(0), method: input.method || 'Bank transfer', note: '' }, { skipAutomations: true });
        return { text: JSON.stringify({ ok: true, schedule: I().schedule(t) }), summary: `Recorded ${U().money(input.amount)} for "${t.title}"`, link: '#/trips/' + t.id };
      }
      case 'set_visa_status': {
        const t = trip(input.trip_id);
        if (!t.travelerIds.includes(input.traveler_id)) return { text: 'That traveler is not on this trip.', error: true };
        S().update('trips', t.id, { visas: Object.assign({}, t.visas, { [input.traveler_id]: input.status }) });
        return { text: 'ok', summary: `Visa for ${(S().get('travelers', input.traveler_id) || {}).name}: ${I().VISA_LABEL[input.status]}`, link: '#/trips/' + t.id };
      }
      case 'create_task': {
        const tk = S().add('tasks', { title: input.title, status: 'todo', priority: input.priority || 'medium', due: input.due || null, assigneeId: input.assignee_id && S().get('team', input.assignee_id) ? input.assignee_id : 'u_me', tripId: input.trip_id && S().get('trips', input.trip_id) ? input.trip_id : null });
        return { text: JSON.stringify({ ok: true, id: tk.id }), summary: `Created task "${tk.title}"${tk.due ? ' · due ' + U().dueLabel(tk.due) : ''}`, link: '#/tasks' };
      }
      case 'log_activity': {
        const t = trip(input.trip_id);
        S().add('activities', { type: input.type, refType: 'trip', refId: t.id, text: input.text, at: now, by: 'u_me' }, { skipAutomations: true });
        if (t.leadId) S().update('travelers', t.leadId, { lastContactAt: now });
        return { text: 'ok', summary: `Logged ${input.type} on "${t.title}"`, link: '#/trips/' + t.id };
      }
      case 'complete_task': {
        const tk = S().update('tasks', input.task_id, { status: 'done' });
        return tk ? { text: 'ok', summary: `Completed "${tk.title}"`, link: '#/tasks' } : { text: 'Task not found', error: true };
      }
      case 'find_deals': {
        const D = Nook.deals;
        const t = input.trip_id ? trip(input.trip_id) : null;
        const base = t ? D.fromTrip(t) : { from: S().state.settings.homeAirport, adults: 2, children: 0, cabin: 'economy', rooms: 1, stars: 4, board: 'breakfast', markup: S().state.settings.markup };
        const p = Object.assign({}, base, ...Object.entries(input).filter(([k, v]) => k !== 'trip_id' && v != null && v !== '').map(([k, v]) => ({ [k]: v })));
        if (!p.city && p.to) p.city = p.to;
        if (!p.checkin) p.checkin = p.depart;
        if (!p.checkout) p.checkout = p.return;
        const f = D.flight(p), h = D.stay(p);
        const fit = D.fit({ budget: p.budget, markup: p.markup, tripType: p.tripType, flight: f, stay: h });
        const out = {
          note: 'Estimates from typical fares and rates, not live prices. Use the links to check live availability.',
          flight: f.ok ? { route: `${f.from.name} (${f.from.code}) → ${f.to.name} (${f.to.code})`, km: f.km, cabin: f.cabinName, round_trip: f.roundTrip, per_adult: f.per, party_total: f.total } : { unavailable: f.reason },
          stay: h.ok ? { city: h.city.name, nights: h.nights, rooms: h.rooms, stars: h.stars, board: h.boardName, per_night: h.per, total: h.total, per_night_by_stars: h.byStars } : { unavailable: h.reason },
          budget_fit: fit.budget ? { offer: fit.budget, markup_pct: fit.markup, net_to_spend: Math.round(fit.net), flights_target: Math.round(fit.target.flights), stays_target: Math.round(fit.target.stays), flights: fit.flights.verdict, stays: fit.stays.verdict, max_per_night: Math.round(fit.stays.maxNight), overall: fit.overall } : 'no budget given',
          live_search: [...(f.ok || p.to ? D.flightLinks(p) : []), ...(p.city ? D.stayLinks(p) : [])],
          partners: [...D.partners('airline', p), ...D.partners('hotel', Object.assign({}, p, { est: h.ok ? h.total.typical : 0 }))].map((x) => ({ id: x.supplier.id, name: x.supplier.name, type: x.supplier.type, commission: x.supplier.commission, est_commission: x.earn })),
        };
        return { text: JSON.stringify(out), summary: `Priced ${f.ok ? f.from.code + '→' + f.to.code : ''}${f.ok && h.ok ? ' + ' : ''}${h.ok ? h.nights + ' nights in ' + h.city.name : ''}`.trim() || 'Ran the deal finder', link: '#/finder' + (t ? '/' + t.id : '') };
      }
      case 'save_offer': {
        const t = trip(input.trip_id);
        const o = Nook.deals.addOffer(t.id, input);
        return { text: JSON.stringify({ ok: true, id: o.id }), summary: `Watching "${o.title}" at ${U().money(o.price)}`, link: '#/trips/' + t.id };
      }
      case 'create_doc': {
        const d = S().add('docs', { title: input.title, body: input.body, pinned: false, updatedAt: now });
        return { text: JSON.stringify({ ok: true, id: d.id }), summary: `Saved doc "${d.title}"`, link: '#/docs/' + d.id };
      }
    }
    return { text: 'Unknown tool', error: true };
  }

  function systemPrompt() {
    const st = S().state;
    return `You are the AI copilot inside ${st.settings.companyName}, a travel agency. The workspace holds trips (with day-by-day itineraries, supplier costs and client prices), travelers, suppliers, payments, tasks and docs.

How to work:
- Be warm, calm and brief. Lead with the answer. Use short markdown lists; no headings for short replies.
- Ground every claim in the workspace data below or in tool results. If something isn't in the data, say so instead of guessing.
- When asked to do something (add, update, log, record, build an itinerary), use the tools. Look up ids with search_workspace or get_record first. After acting, confirm in one line what changed.
- Itineraries: realistic pacing, travel time between places, a rest day on long trips, specific named experiences. Price items as totals for the whole party. Prefer suppliers already in the workspace when they fit.
- Entry rules, visas and health requirements change: give your best understanding, then tell the user to confirm on the official government source before advising the client.
- Client messages: personal and specific (names, dates, the trip's highlights). No sales templates.
- Flights and hotels: find_deals gives modelled estimates, budget fit and live-search links; never present an estimate as a live price.${MODE === 'api' ? ' You can also use web_search for current fares and hotel rates: cite the source and the date, and note prices change.' : ''} Save promising offers with save_offer.
- Money is in ${st.settings.currency}. Today is ${new Date().toISOString().slice(0, 10)}. The current user is team member "u_me".

Workspace snapshot (JSON):
${JSON.stringify(I().contextSnapshot())}`;
  }

  // ---------- approval gate for write actions ----------
  function approve(name, input, signal) {
    return new Promise((resolve) => {
      const id = 'ap_' + Math.random().toString(36).slice(2, 8);
      const show = (v) => Array.isArray(v) ? `${v.length} item${v.length === 1 ? '' : 's'}: ${v.slice(0, 6).map((x) => (x && typeof x === 'object' ? `day ${x.day} ${x.title}` : x)).join(' · ')}${v.length > 6 ? ' …' : ''}` : (typeof v === 'string' && v.length > 140 ? v.slice(0, 140) + '…' : String(v));
      const rows = Object.entries(input).map(([k, v]) => `<div class="kv"><span>${U().esc(k.replace(/_/g, ' '))}</span><b>${U().esc(show(v))}</b></div>`).join('');
      push('tool', `<div class="approve" id="${id}"><div class="approve-head">${U().icon('zap', 15)} ${U().esc(U().brandShort())} copilot wants to <b>${U().esc(name.replace(/_/g, ' '))}</b></div>${rows}<div class="row gap-8 mt-8"><button class="btn btn-primary btn-sm" data-ok>Allow</button><button class="btn btn-ghost btn-sm" data-no>Skip</button></div></div>`);
      const el = document.getElementById(id);
      if (!el) return resolve(true);
      const done = (ok, label) => { if (el.classList.contains('resolved')) return; el.classList.add('resolved'); el.querySelector('.row').innerHTML = label; resolve(ok); };
      el.querySelector('[data-ok]').onclick = () => done(true, `<span class="chip chip-good">${U().icon('check', 13)} Allowed</span>`);
      el.querySelector('[data-no]').onclick = () => done(false, '<span class="chip">Skipped</span>');
      if (signal) signal.addEventListener('abort', () => done(false, '<span class="chip">Stopped</span>'));
    });
  }

  const WEB_SEARCH = { type: 'web_search_20260209', name: 'web_search', max_uses: 6 };

  // ---------- backends ----------
  let samplePromise = null, sampleFn = null, sdk = null;
  let aiState = MODE === 'artifact' ? 'checking' : 'off';
  function getSample() {
    if (samplePromise) return samplePromise;
    samplePromise = window.claude.use('sample').then((fn) => { sampleFn = fn; aiState = fn ? 'on' : 'off'; refreshStatus(); return fn; }, () => { aiState = 'off'; refreshStatus(); return null; });
    return samplePromise;
  }
  const online = () => (MODE === 'artifact' ? aiState === 'on' : !!S().state.settings.apiKey);
  async function available() {
    if (MODE === 'artifact') { if (aiState === 'off') return false; await getSample(); return aiState === 'on'; }
    return !!S().state.settings.apiKey;
  }
  function refreshStatus() {
    const el = document.getElementById('copilot-status'); if (el) el.textContent = statusText();
    const me = document.getElementById('me-ai'); if (me) me.textContent = online() ? 'Copilot on' : 'Copilot offline';
  }
  function statusText() {
    if (MODE === 'artifact') return aiState === 'on' ? 'Claude · can read and act on your agency' : aiState === 'checking' ? 'Connecting to Claude…' : 'Offline mode · built-in assistant';
    return online() ? 'Claude · can read and act on your agency' : 'Offline mode · add a key in Settings';
  }
  async function loadSDK() { if (!sdk) sdk = await import(SDK_URL); return sdk; }
  const bad = (code, message) => Object.assign(new Error(message || code), { code });

  /** Run a tool from either backend: validate, ask approval for writes, execute, show a chip. */
  async function execTool(name, input, signal, beforeVisible) {
    if (beforeVisible) beforeVisible();
    const problem = validate(name, input);
    if (problem) throw new Error('INVALID_INPUT: ' + problem);
    if (WRITE_TOOLS.has(name) && S().state.settings.confirmAI) {
      const ok = await approve(name, input, signal);
      if (!ok) throw new Error('The user declined this action. Do not retry it; ask what they would like instead.');
    }
    if (signal && signal.aborted) throw new Error('Stopped');
    let r;
    try { r = runTool(name, input); } catch (e) { r = { text: String(e.message || e), error: true, summary: String(e.message || e) }; }
    if (r.summary) push('tool', `<a class="tool-chip ${r.error ? 'err' : ''}" ${r.link ? `href="${r.link}"` : ''}>${U().icon(r.error ? 'alert' : WRITE_TOOLS.has(name) ? 'check' : 'search', 13)} ${U().esc(r.summary)}</a>`);
    if (r.error) throw new Error(r.text);
    return r.text;
  }

  /** One conversational call with tools. Resolves with the full text. */
  async function chat(turns, { onText, signal, beforeTool } = {}) {
    if (MODE === 'artifact') {
      const sample = sampleFn || (await getSample());
      if (!sample) throw bad('not_granted');
      let max = tools.length;
      try { const lim = await sample.limits(); max = lim && lim.tools ? lim.tools.maxCount : 0; } catch (e) { /* assume tools */ }
      const pageTools = tools.slice(0, max).map((t) => ({ name: t.name, description: t.description, inputSchema: t.input_schema, execute: (input, context) => execTool(t.name, input, context.signal, beforeTool) }));
      const res = await sample([{ role: 'user', content: systemPrompt() + '\n\nThe conversation follows. Reply to the last user message. Use the page tools to look things up or make changes; never claim a change you did not make with a tool.' }, ...turns], Object.assign({ signal, cache: false, onText }, pageTools.length ? { tools: pageTools } : {}));
      if (res.truncated) res.text += '\n\n*(Cut short. Ask for less at a time.)*';
      return res.text;
    }
    // API key path: the official SDK with a manual tool loop
    let A;
    try { A = (await loadSDK()).default; } catch (e) { throw bad('network', 'Couldn\'t load the Anthropic SDK.'); }
    const st = S().state;
    const client = new A({ apiKey: st.settings.apiKey, dangerouslyAllowBrowser: true });
    const msgs = turns.map((t) => ({ role: t.role, content: t.content }));
    let all = '';
    for (let round = 0; round < 8; round++) {
      const stream = client.beta.messages.stream({
        model: st.settings.model || 'claude-opus-5-5', max_tokens: 16000, system: systemPrompt(),
        tools: [...tools.map((t) => Object.assign({ eager_input_streaming: true }, t)), WEB_SEARCH], messages: msgs,
        output_config: { effort: 'medium' }, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
      });
      const abort = () => stream.abort();
      if (signal) signal.addEventListener('abort', abort);
      const base = all ? all + '\n\n' : '';
      let acc = '';
      stream.on('text', (delta) => { acc += delta; if (onText) onText({ text: base + acc, delta }); });
      let message;
      try { message = await stream.finalMessage(); }
      catch (err) {
        if (signal && signal.aborted) throw bad('cancelled');
        if (err instanceof A.AuthenticationError) throw bad('auth');
        if (err instanceof A.PermissionDeniedError) throw bad('permission');
        if (err instanceof A.RateLimitError) throw bad('rate_limited');
        if (err instanceof A.APIConnectionError) throw bad('network');
        if (err instanceof A.APIError) throw bad('upstream_error', err.message);
        throw bad('upstream_error', String(err.message || err)); // e.g. an unparseable streamed tool input
      } finally { if (signal) signal.removeEventListener('abort', abort); }
      if (acc) all = base + acc;
      if (message.stop_reason === 'refusal') throw bad('refused');
      const uses = message.content.filter((b) => b.type === 'tool_use');
      if (message.stop_reason === 'max_tokens') return all + '\n\n*(Cut short. Ask for less at a time.)*';
      if (message.stop_reason === 'pause_turn') { msgs.push({ role: 'assistant', content: message.content }); continue; }
      if (!uses.length) return all;
      msgs.push({ role: 'assistant', content: message.content });
      const results = [];
      for (const use of uses) {
        try { results.push({ type: 'tool_result', tool_use_id: use.id, content: String(await execTool(use.name, use.input, signal, beforeTool)) }); }
        catch (e) { results.push({ type: 'tool_result', tool_use_id: use.id, is_error: true, content: String(e.message || e) }); }
        if (signal && signal.aborted) throw bad('cancelled');
      }
      msgs.push({ role: 'user', content: results });
    }
    return all;
  }

  /** Ask for JSON (itineraries, inquiry parsing). Resolves with the parsed value. */
  async function json(prompt, { signal } = {}) {
    if (MODE === 'artifact') {
      const sample = sampleFn || (await getSample());
      if (!sample) throw bad('not_granted');
      return sample.json(prompt, { signal, cache: false });
    }
    const A = (await loadSDK()).default;
    const st = S().state;
    const client = new A({ apiKey: st.settings.apiKey, dangerouslyAllowBrowser: true });
    let msg;
    try {
      msg = await client.messages.stream({ model: st.settings.model || 'claude-opus-5-5', max_tokens: 16000, system: 'Reply with only the JSON value requested. No prose, no code fences.', messages: [{ role: 'user', content: prompt }], output_config: { effort: 'medium' } }).finalMessage();
    } catch (err) { throw bad(err instanceof A.AuthenticationError ? 'auth' : err instanceof A.RateLimitError ? 'rate_limited' : 'upstream_error', err.message); }
    const text = msg.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
    const m = text.match(/[[{][\s\S]*[\]}]/);
    try { return JSON.parse(m ? m[0] : text); } catch (e) { throw bad('invalid_json'); }
  }

  /** Plain text answer for one prompt (proposal intros, client messages). */
  async function text(prompt, { signal, onText } = {}) {
    if (MODE === 'artifact') {
      const sample = sampleFn || (await getSample());
      if (!sample) throw bad('not_granted');
      return (await sample(prompt, { signal, onText, cache: false })).text;
    }
    return chat([{ role: 'user', content: prompt }], { signal, onText });
  }

  /** Offers for a search. API key: Claude searches the web (live, with sources).
   *  Artifact: Claude suggests specific places and routings from its knowledge (not live). */
  async function liveOffers(p, { signal } = {}) {
    const st = S().state;
    const cur = st.settings.currency;
    const brief = `Flights: ${p.from || '?'} → ${p.to || '?'}, depart ${p.depart || '?'}${p.return ? ', return ' + p.return : ', one way'}, ${p.adults} adult(s)${p.children ? ' + ' + p.children + ' child(ren)' : ''}, ${p.cabin || 'economy'}.
Stay: ${p.city || p.to || '?'}, ${p.checkin || p.depart} to ${p.checkout || p.return}, ${p.rooms || 1} room(s), ${p.stars || 4}-star, ${p.board || 'any board'}.
Client budget for the whole trip: ${p.budget ? p.budget + ' ' + cur : 'not given'}. Agency markup ${p.markup || 0}%, so keep net costs well inside it.`;
    const shape = `Reply with only this JSON: {"offers":[{"kind":"flight"|"hotel","title":"airline + routing, or hotel name + room","detail":"times, stops, baggage, board, area, cancellation","price":number (total for the whole party in ${cur}; convert if needed),"price_note":"e.g. per person x2, taxes included","source":"site or company name","url":"https:// link to the page"}],"note":"one sentence on how fresh and reliable these prices are"}. 3 to 6 offers, cheapest sensible ones first, at least one flight and one hotel when both were asked for.`;
    const clean = (v) => ({ live: MODE === 'api', note: String((v && v.note) || ''), offers: (Array.isArray(v && v.offers) ? v.offers : []).filter((o) => o && o.title && isFinite(+o.price) && +o.price > 0).slice(0, 8).map((o) => ({ kind: o.kind === 'hotel' ? 'hotel' : 'flight', title: String(o.title).slice(0, 140), detail: String(o.detail || '').slice(0, 240), price: Math.round(+o.price), price_note: String(o.price_note || '').slice(0, 80), source: String(o.source || '').slice(0, 60), url: /^https:\/\//.test(o.url || '') ? String(o.url) : '' })) });
    if (MODE === 'artifact') {
      const v = await json(`You help a travel agent shortlist options to check. You cannot browse, so suggest specific, real airlines/routings and named hotels that suit this brief, with a realistic typical price from your knowledge. Use "url" only for the official site of the airline or hotel, otherwise "". Set "source" to "Claude estimate".\n\n${brief}\n\n${shape}`, { signal });
      return clean(v);
    }
    let A;
    try { A = (await loadSDK()).default; } catch (e) { throw bad('network', 'Couldn\'t load the Anthropic SDK.'); }
    const client = new A({ apiKey: st.settings.apiKey, dangerouslyAllowBrowser: true });
    const msgs = [{ role: 'user', content: `Search the web now for current, bookable prices that match this brief. Prefer the airline or hotel's own site and the big booking engines. Today is ${new Date().toISOString().slice(0, 10)}.\n\n${brief}\n\n${shape}` }];
    let text = '';
    for (let round = 0; round < 5; round++) {
      let m;
      try { m = await client.messages.stream({ model: st.settings.model || 'claude-opus-5-5', max_tokens: 16000, tools: [WEB_SEARCH], messages: msgs, output_config: { effort: 'medium' } }, { signal }).finalMessage(); }
      catch (err) {
        if (signal && signal.aborted) throw bad('cancelled');
        throw bad(err instanceof A.AuthenticationError ? 'auth' : err instanceof A.RateLimitError ? 'rate_limited' : err instanceof A.APIConnectionError ? 'network' : 'upstream_error', err.message);
      }
      if (m.stop_reason === 'pause_turn') { msgs.push({ role: 'assistant', content: m.content }); continue; }
      if (m.stop_reason === 'refusal') throw bad('refused');
      text = m.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
      break;
    }
    const at = text.lastIndexOf('{"offers"');
    const raw = at >= 0 ? text.slice(at) : (text.match(/\{[\s\S]*\}/) || [''])[0];
    try { return clean(JSON.parse(raw.slice(0, raw.lastIndexOf('}') + 1))); } catch (e) { throw bad('invalid_json'); }
  }

  /** Read a pasted fare or hotel quote into {kind, title, detail, price, source}. */
  function readQuoteLocally(text) {
    const src = String(text || '');
    const lines = src.split(/\n+/).map((l) => l.trim()).filter(Boolean);
    const amounts = [...src.matchAll(/(?:(USD|EUR|GBP|CAD|AUD|CHF|JPY|AED|\$|€|£)\s?([\d.,]+\d)|([\d.,]+\d)\s?(USD|EUR|GBP|CAD|AUD|CHF|JPY|AED|€|£))/gi)].map((m) => {
      let n = (m[2] || m[3]).replace(/[.,](?=\d{3}(\D|$))/g, '');
      n = n.replace(',', '.');
      return +n;
    }).filter((n) => isFinite(n) && n > 0);
    const total = /total|grand|price for|all travel/i.test(src) ? Math.max(...amounts, 0) : amounts[0] || 0;
    const kind = /\b(flight|fare|depart|arriv|airline|economy|business class|non-?stop|layover|[A-Z]{3}\s*[-–→>]\s*[A-Z]{3})\b/i.test(src) ? 'flight' : /hotel|room|night|check-?in|resort|suite|villa|breakfast/i.test(src) ? 'hotel' : 'other';
    const source = (src.match(/\b(Skyscanner|Kayak|Google Flights|Expedia|Booking\.com|Hotels\.com|Agoda|Trip\.com|Amadeus|Sabre)\b/i) || [])[1] || '';
    return { kind, title: (lines[0] || 'Pasted quote').slice(0, 100), detail: lines.slice(1, 3).join(' · ').slice(0, 200), price: Math.round(total), source };
  }
  async function readQuote(text, { signal } = {}) {
    if (!(await available())) return Object.assign(readQuoteLocally(text), { by: 'rules' });
    const cur = S().state.settings.currency;
    const v = await json(`Read this travel quote that a travel agent pasted (from a GDS, a booking site or a supplier email). Reply with only JSON: {"kind":"flight"|"hotel"|"other","title":"short name, e.g. 'SFO → HND, ANA, nonstop' or 'Hotel name · room'","detail":"dates, times, stops, baggage, board, cancellation terms","price":number (total for everyone in ${cur}; convert at a typical rate if the quote is in another currency),"source":"site or supplier name or empty"}.\n\nQuote:\n${String(text).slice(0, 6000)}`, { signal });
    return { kind: ['flight', 'hotel'].includes(v.kind) ? v.kind : 'other', title: String(v.title || 'Quote').slice(0, 140), detail: String(v.detail || '').slice(0, 240), price: Math.round(+v.price || 0), source: String(v.source || '').slice(0, 60), by: 'claude' };
  }

  function errorCopy(err) {
    const code = err && err.code;
    if (code === 'cancelled') return null;
    if (['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'].includes(code)) { aiState = 'off'; refreshStatus(); return 'Claude isn\'t available here, so the built-in assistant will answer instead.'; }
    if (code === 'auth') return 'That API key was rejected. Check it in Settings.';
    if (code === 'permission') return 'This key can\'t use that model. Pick another in Settings.';
    if (code === 'network') return 'Couldn\'t reach Claude. Check your connection.';
    if (code === 'rate_limited') return err.reason === 'usage_limit' ? 'You\'ve reached your Claude usage limit for now. Try again later.' : 'Too many requests at once. Give it a moment.';
    if (code === 'session_expired') return 'Your Claude session expired. Sign in again, then retry.';
    if (code === 'refused') return 'Claude declined that one. Try asking another way.';
    if (code === 'prompt_too_large') return 'That conversation got too long. Start a new one with the ↺ button.';
    if (code === 'invalid_json') return 'Claude\'s answer came back in the wrong shape. Try again.';
    if (code === 'empty_completion') return 'Claude came back empty. Try a simpler request.';
    return 'Something interrupted Claude. Try again.';
  }

  // ---------- local assistant (no Claude) ----------
  function parseDue(t) {
    const s = t.toLowerCase();
    if (/\btoday\b/.test(s)) return S().daysFromNow(0);
    if (/\btomorrow\b/.test(s)) return S().daysFromNow(1);
    if (/next week/.test(s)) return S().daysFromNow(7);
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    for (let i = 0; i < 7; i++) if (s.includes(days[i])) return S().daysFromNow((i - new Date().getDay() + 7) % 7 || 7);
    const m = s.match(/in (\d+) days?/);
    return m ? S().daysFromNow(+m[1]) : null;
  }
  const tripLink = (t) => `[${t.title}](#/trips/${t.id})`;
  function findTrip(lower) {
    return S().all('trips').filter((t) => t.stage !== 'lost').find((t) => [t.destination, ...t.title.split(/\s+/)].some((w) => w.length > 3 && lower.includes(w.toLowerCase())) || t.travelerIds.some((id) => { const v = S().get('travelers', id); return v && lower.includes(v.name.split(' ')[0].toLowerCase()); }));
  }

  function localAnswer(q) {
    const lower = q.trim().toLowerCase();
    const st = S().state;
    let m;
    if ((m = q.match(/^(?:add|create|new|remind me to)\s+(?:a\s+)?(?:task|todo|to-do)?:?\s*(?:to\s+)?(.+)/i)) && /task|todo|remind/i.test(q)) {
      const title = m[1].replace(/\b(today|tomorrow|next week|on \w+day|in \d+ days?)\b/gi, '').trim().replace(/^to\s+/i, '');
      const due = parseDue(q);
      const t = S().add('tasks', { title: title.charAt(0).toUpperCase() + title.slice(1), status: 'todo', priority: /urgent|asap|important/i.test(q) ? 'high' : 'medium', due, assigneeId: 'u_me', tripId: (findTrip(lower) || {}).id || null });
      push('tool', `<a class="tool-chip" href="#/tasks">${U().icon('check', 13)} Created task "${U().esc(t.title)}"${due ? ' · ' + U().dueLabel(due) : ''}</a>`);
      return 'Done. It\'s on your list.';
    }
    if (/on the road|travel+ing (now|today)|who'?s away|away now|abroad/.test(lower)) {
      const r = I().onRoad();
      return r.length ? r.map((x) => `- ${tripLink(x.trip)}: day ${x.day} of ${x.of}${x.todayItems.length ? ' · today: ' + x.todayItems.map((i) => i.title).join(', ') : ''}`).join('\n') : 'Nobody is traveling right now.';
    }
    if (/depart|leaving|upcoming|this week|next week|next month/.test(lower)) {
      const d = I().departures(/month|30/.test(lower) ? 30 : /week/.test(lower) ? 7 : 45);
      return d.length ? d.map((t) => { const r = I().readiness(t); return `- **${U().date(t.start)}** · ${tripLink(t)} · ${I().pax(t)} pax · readiness ${r.score}%${r.blocking ? ` (${r.label})` : ''}`; }).join('\n') : 'No departures in that window.';
    }
    if (/passport|visa|entry/.test(lower)) {
      const rows = [];
      for (const t of st.trips.filter((x) => ['proposal', 'booked', 'ready'].includes(x.stage))) for (const id of t.travelerIds) {
        const v = S().get('travelers', id); const p = I().passport(v, t);
        if (!p.ok) rows.push(`- **${v ? v.name : id}** · ${p.label} · ${tripLink(t)}`);
        if (!['not_needed', 'approved'].includes(t.visas[id])) rows.push(`- **${v ? v.name : id}** · visa ${I().VISA_LABEL[t.visas[id]] ? I().VISA_LABEL[t.visas[id]].toLowerCase() : 'not checked yet'} · ${tripLink(t)}`);
      }
      return rows.length ? 'Document issues on upcoming trips:\n\n' + rows.join('\n') + '\n\n*Always confirm entry rules on the official government site.*' : 'Passports and visas look sorted for every upcoming trip.';
    }
    if (/hold|option|expir/.test(lower)) {
      const rows = st.trips.flatMap((t) => t.items.filter((i) => i.status === 'option' && i.optionExpires).map((i) => ({ t, i }))).sort((a, b) => (a.i.optionExpires < b.i.optionExpires ? -1 : 1));
      return rows.length ? 'Holds on inventory:\n\n' + rows.map(({ t, i }) => `- **${i.title}** · ${tripLink(t)} · expires ${U().dueLabel(i.optionExpires)}`).join('\n') : 'No holds right now.';
    }
    if (/pay|balance|owe|overdue|deposit|cash|receiv/.test(lower)) {
      const rows = st.trips.filter(I().isUpcoming).map((t) => ({ t, s: I().schedule(t) })).filter((x) => x.s.next).sort((a, b) => (a.s.next.date < b.s.next.date ? -1 : 1));
      const pay = I().payables(30);
      return (rows.length ? 'From clients:\n\n' + rows.map(({ t, s }) => `- ${tripLink(t)} · ${s.next.label.toLowerCase()} **${U().money(s.next.amount)}** ${s.next.overdue ? '**overdue**' : 'due ' + U().dueLabel(s.next.date)}`).join('\n') : 'Nothing owed by clients.') + (pay.length ? '\n\nTo suppliers (30 days):\n\n' + pay.map((p) => `- ${p.supplier ? p.supplier.name : 'Supplier'} · ${U().money(p.amount)} · ${p.overdue ? '**overdue**' : 'due ' + U().dueLabel(p.due)}`).join('\n') : '');
    }
    if (/profit|margin|sales|revenue|report|how are we|numbers/.test(lower)) {
      const k = I().kpis(); const d = I().byDestination().slice(0, 3);
      return `This year: **${U().money(k.sales)}** booked, **${U().money(k.profit)}** gross profit (${k.margin}% margin) across ${k.bookings} trips. Conversion is ${k.conversion}%.\n\nTop destinations by profit:\n` + d.map((x) => `- ${x.key}: ${U().money(x.profit)} (${x.margin}%)`).join('\n') + `\n\nOpen pipeline: ${U().money(k.pipeline)} (${U().money(k.weighted)} weighted).`;
    }
    if (/ready|readiness|checklist/.test(lower)) {
      const t = findTrip(lower);
      if (t) { const r = I().readiness(t); return `${tripLink(t)} is **${r.score}% ready** (${r.label}).\n\n` + r.checks.map((c) => `- ${c.ok ? '✓' : '○'} ${c.label}${c.ok ? '' : ': ' + c.detail}`).join('\n'); }
    }
    if (/draft|write|email|message|note to|remind/.test(lower)) {
      const v = st.travelers.find((p) => lower.includes(p.name.split(' ')[0].toLowerCase()));
      if (!v) return 'Who is it for? Mention a traveler by name, for example "draft a note to Hannah".';
      const first = v.name.split(' ')[0];
      const t = I().travelerStats(v).trips.filter((x) => x.stage !== 'lost').sort((a, b) => (a.start > b.start ? -1 : 1))[0];
      const me = st.settings.userName || 'The team';
      if (t && t.stage === 'completed') return `Here's a starting point:\n\n> Hi ${first},\n>\n> Welcome home! I hope ${t.destination} was everything you hoped for. I'd love to hear the highlights, and if anything didn't go to plan, please tell me so we can do better.\n>\n> If you have two minutes, a short review would mean a lot to our small team.\n>\n> Warmly,\n> ${me}`;
      const s = t ? I().schedule(t) : null;
      if (s && s.next) return `Here's a starting point:\n\n> Hi ${first},\n>\n> A quick note on ${t.title}: the ${s.next.label.toLowerCase()} of ${U().money(s.next.amount)} is ${s.next.overdue ? 'now past due' : 'due ' + U().date(s.next.date, { month: 'long', day: 'numeric' })}. Once it's in, everything is locked in for ${U().date(t.start, { month: 'long', day: 'numeric' })}.\n>\n> Bank details are on your invoice. Shout if anything would make this easier.\n>\n> Warmly,\n> ${me}`;
      return `Here's a starting point:\n\n> Hi ${first},\n>\n> I've been thinking about ${t ? 'your ' + t.destination + ' trip' : 'where you might go next'}. ${t && t.notes ? 'You mentioned: "' + t.notes.split('.')[0] + '." ' : ''}I'd love 20 minutes this week to shape the details together. Does Thursday work?\n>\n> Warmly,\n> ${me}`;
    }
    if (/brief|today|morning|summary|overview/.test(lower)) return I().brief();
    if (/follow.?up|who should|next|priorit|focus/.test(lower)) {
      const acts = I().nextActions(6);
      return acts.length ? 'Where your attention pays off most:\n\n' + acts.map((a, i) => `${i + 1}. **${a.title}** · ${a.detail}`).join('\n') : 'All caught up.';
    }
    if ((m = lower.match(/(?:find|search|show|who is|look up)\s+(.+)/))) {
      const r = search(m[1].replace(/[?.]/g, ''));
      return r.length ? r.slice(0, 8).map((x) => `- [${x.label}](#/${x.collection}${['trips', 'travelers', 'suppliers', 'docs'].includes(x.collection) ? '/' + x.id : ''}) · ${x.sub || x.collection}`).join('\n') : 'Nothing matched.';
    }
    return `I'm the built-in assistant, so I understand a few things:\n\n- "What should I focus on today?"\n- "Who's on the road?"\n- "Departures this month"\n- "Any passport or visa issues?"\n- "Which holds are expiring?"\n- "What do clients owe us?"\n- "How are sales this year?"\n- "Draft a note to Hannah"\n\n${MODE === 'artifact' ? 'When Claude is connected (it asks your permission the first time), I can build itineraries, read every record and make changes for you.' : 'Add an Anthropic API key in **Settings** and I can build itineraries, read every record and make changes for you.'}`;
  }

  // ---------- panel ----------
  function record(role, txt) { if (txt) transcript.push({ role, html: U().md(txt) }); }
  function push(role, html) {
    const box = document.getElementById('chat-log');
    if (role !== 'assistant' || !/typing/.test(html)) transcript.push({ role, html });
    if (!box) return null;
    const el = document.createElement('div');
    el.className = 'msg msg-' + role;
    el.innerHTML = html;
    box.appendChild(el);
    scrollChat();
    return el;
  }
  function scrollChat() { const box = document.getElementById('chat-log'); if (box) box.scrollTop = box.scrollHeight; }
  function setStopMode(on) {
    const btn = document.querySelector('#chat-form button[type=submit]');
    if (!btn) return;
    btn.innerHTML = U().icon(on ? 'x' : 'send', 16);
    btn.setAttribute('aria-label', on ? 'Stop' : 'Send');
  }

  function renderPanel() {
    const st = S().state;
    const suggestions = ['What should I focus on today?', 'Any passport or visa issues?', 'Draft an itinerary for the Maldives inquiry', 'What do clients owe us?'];
    return `
      <div class="copilot-head">
        <div class="row gap-8"><span class="copilot-orb"></span><div><b>${U().esc(U().brandShort())} copilot</b><div class="muted small" id="copilot-status">${statusText()}</div></div></div>
        <div class="row gap-4"><button class="icon-btn" data-action="ai-clear" title="New conversation" aria-label="New conversation">${U().icon('undo', 16)}</button><button class="icon-btn" data-action="ai-close" aria-label="Close copilot">${U().icon('x', 18)}</button></div>
      </div>
      <div class="chat-log" id="chat-log">
        ${transcript.length ? transcript.map((t) => `<div class="msg msg-${t.role}">${t.html}</div>`).join('') : `<div class="chat-hello"><div class="copilot-orb big"></div><h3>${I().greeting()}${st.settings.userName ? ', ' + U().esc(st.settings.userName) : ''}.</h3><p class="muted">Ask about any trip, traveler or payment, or tell me what to do.</p></div>`}
      </div>
      <div class="chat-suggest">${transcript.length ? '' : suggestions.map((s) => `<button class="chip chip-btn" data-action="ai-suggest" data-q="${U().esc(s)}">${U().esc(s)}</button>`).join('')}</div>
      <form class="chat-input" id="chat-form">
        <textarea id="chat-text" rows="1" placeholder="Ask or tell your copilot…" aria-label="Message the copilot"></textarea>
        <button class="btn btn-primary btn-icon" type="submit" aria-label="Send">${U().icon('send', 16)}</button>
      </form>`;
  }

  async function ask(q) {
    if (!q || busy) return;
    busy = true;
    const sug = document.querySelector('.chat-suggest'); if (sug) sug.innerHTML = '';
    const hello = document.querySelector('.chat-hello'); if (hello) hello.remove();
    push('user', U().esc(q));
    let bubble = null, offset = 0, latest = '';
    try {
      if (await available()) {
        history.push({ role: 'user', content: q });
        while (history.length > 16) history.splice(0, 2);
        bubble = push('assistant', '<span class="typing"><i></i><i></i><i></i></span>');
        const freeze = () => { if (bubble && !latest.slice(offset).trim()) bubble.remove(); bubble = null; offset = latest.length; };
        ctl = new AbortController();
        setStopMode(true);
        try {
          const out = await chat(history, {
            signal: ctl.signal,
            beforeTool: freeze,
            onText: ({ text: whole }) => { latest = whole; const part = whole.slice(offset); if (!part.trim()) return; if (!bubble) bubble = push('assistant', ''); bubble.innerHTML = U().md(part); scrollChat(); },
          });
          latest = out;
          if (bubble) { if (latest.slice(offset).trim()) bubble.innerHTML = U().md(latest.slice(offset)); else bubble.remove(); }
          else if (latest.slice(offset).trim()) push('assistant', U().md(latest.slice(offset)));
          record('assistant', latest.slice(offset));
          history.push({ role: 'assistant', content: out || '(done)' });
        } catch (err) {
          history.pop();
          if (bubble && !(err && err.text && err.text.slice(offset).trim())) bubble.remove();
          if (err && err.text) record('assistant', err.text.slice(offset));
          throw err;
        }
      } else {
        const typing = push('assistant', '<span class="typing"><i></i><i></i><i></i></span>');
        await new Promise((r) => setTimeout(r, 350));
        if (typing) typing.remove();
        push('assistant', U().md(localAnswer(q)));
      }
    } catch (err) {
      const msg = errorCopy(err);
      if (msg) push('assistant', `<div class="callout callout-bad">${U().icon('alert', 15)} ${U().esc(msg)}</div>`);
      else push('tool', '<span class="chip">Stopped</span>');
      if (!online() && err && err.code !== 'cancelled') push('assistant', U().md(localAnswer(q)));
      console.warn(err);
    } finally {
      busy = false; ctl = null; setStopMode(false);
    }
  }
  function stop() { if (ctl) ctl.abort(); }
  function clear() { history = []; transcript.length = 0; }

  Nook.ai = { MODE, liveOffers, readQuote, readQuoteLocally, ask, stop, renderPanel, clear, search, localAnswer, available, json, text, errorCopy, priceItem, validate, get busy() { return busy; }, get online() { return online(); } };
  if (MODE === 'artifact') getSample();
})();
