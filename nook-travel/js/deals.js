/* Nook Travel — deal engine.
 * Fare and hotel-rate *estimates* (a transparent model, never presented as live
 * prices), budget fit against the client's offer, deep links that open live
 * searches on the big engines, partner matching, and a per-trip price watchlist.
 */
(function () {
  const S = () => Nook.store;
  const DAY = 86400000;

  // [name, IATA city/airport code, country, lat, lon, typical 4★ nightly rate in USD, aliases]
  const CITIES = [
    ['San Francisco', 'SFO', 'United States', 37.62, -122.38, 300], ['Los Angeles', 'LAX', 'United States', 33.94, -118.41, 280],
    ['New York', 'NYC', 'United States', 40.64, -73.78, 380, 'jfk ewr lga manhattan'], ['Boston', 'BOS', 'United States', 42.36, -71.01, 320],
    ['Chicago', 'CHI', 'United States', 41.98, -87.9, 260, 'ord'], ['Seattle', 'SEA', 'United States', 47.45, -122.31, 260],
    ['Portland', 'PDX', 'United States', 45.59, -122.6, 220], ['Miami', 'MIA', 'United States', 25.79, -80.29, 300],
    ['Washington', 'WAS', 'United States', 38.95, -77.46, 280, 'dc iad dca'], ['Dallas', 'DFW', 'United States', 32.9, -97.04, 220],
    ['Denver', 'DEN', 'United States', 39.86, -104.67, 230], ['Atlanta', 'ATL', 'United States', 33.64, -84.43, 220],
    ['Honolulu', 'HNL', 'United States', 21.32, -157.92, 380, 'hawaii oahu'], ['Toronto', 'YTO', 'Canada', 43.68, -79.63, 250, 'yyz'],
    ['Vancouver', 'YVR', 'Canada', 49.19, -123.18, 260], ['Montreal', 'YMQ', 'Canada', 45.47, -73.74, 220, 'yul'],
    ['Mexico City', 'MEX', 'Mexico', 19.44, -99.07, 170], ['Cancún', 'CUN', 'Mexico', 21.04, -86.87, 280, 'cancun tulum riviera maya'],
    ['London', 'LON', 'United Kingdom', 51.47, -0.45, 320, 'lhr lgw'], ['Edinburgh', 'EDI', 'United Kingdom', 55.95, -3.37, 230, 'scotland'],
    ['Dublin', 'DUB', 'Ireland', 53.42, -6.27, 250], ['Paris', 'PAR', 'France', 49.01, 2.55, 330, 'cdg'],
    ['Nice', 'NCE', 'France', 43.66, 7.21, 300, 'riviera cannes monaco'], ['Amsterdam', 'AMS', 'Netherlands', 52.31, 4.76, 290],
    ['Berlin', 'BER', 'Germany', 52.36, 13.5, 190], ['Munich', 'MUC', 'Germany', 48.35, 11.79, 230], ['Frankfurt', 'FRA', 'Germany', 50.04, 8.56, 200],
    ['Copenhagen', 'CPH', 'Denmark', 55.62, 12.65, 260], ['Stockholm', 'STO', 'Sweden', 59.65, 17.92, 230, 'arn'], ['Oslo', 'OSL', 'Norway', 60.19, 11.1, 240],
    ['Reykjavík', 'KEF', 'Iceland', 63.99, -22.62, 300, 'reykjavik rek keflavik'], ['Zurich', 'ZRH', 'Switzerland', 47.46, 8.55, 340, 'zürich'],
    ['Vienna', 'VIE', 'Austria', 48.11, 16.57, 210], ['Prague', 'PRG', 'Czechia', 50.1, 14.26, 170],
    ['Rome', 'ROM', 'Italy', 41.8, 12.25, 280, 'fco'], ['Milan', 'MIL', 'Italy', 45.63, 8.72, 260, 'mxp lake como'], ['Venice', 'VCE', 'Italy', 45.51, 12.35, 330],
    ['Florence', 'FLR', 'Italy', 43.81, 11.2, 300, 'tuscany'], ['Amalfi Coast', 'NAP', 'Italy', 40.88, 14.29, 420, 'amalfi positano sorrento ravello capri'],
    ['Naples', 'NAP', 'Italy', 40.88, 14.29, 180], ['Barcelona', 'BCN', 'Spain', 41.3, 2.08, 250], ['Madrid', 'MAD', 'Spain', 40.49, -3.57, 210],
    ['Lisbon', 'LIS', 'Portugal', 38.77, -9.13, 200], ['Porto', 'OPO', 'Portugal', 41.24, -8.68, 170],
    ['Athens', 'ATH', 'Greece', 37.94, 23.94, 200], ['Santorini', 'JTR', 'Greece', 36.4, 25.48, 380, 'oia thira'],
    ['Dubrovnik', 'DBV', 'Croatia', 42.56, 18.27, 260], ['Split', 'SPU', 'Croatia', 43.54, 16.3, 220, 'hvar'],
    ['Istanbul', 'IST', 'Türkiye', 41.26, 28.74, 170, 'turkey'], ['Marrakech', 'RAK', 'Morocco', 31.61, -8.04, 170, 'marrakesh'],
    ['Cairo', 'CAI', 'Egypt', 30.12, 31.41, 140], ['Dubai', 'DXB', 'United Arab Emirates', 25.25, 55.36, 260, 'uae'], ['Doha', 'DOH', 'Qatar', 25.27, 51.61, 220],
    ['Nairobi', 'NBO', 'Kenya', -1.32, 36.93, 180], ['Masai Mara', 'NBO', 'Kenya', -1.32, 36.93, 650, 'mara safari'],
    ['Zanzibar', 'ZNZ', 'Tanzania', -6.22, 39.22, 200, 'serengeti arusha'], ['Cape Town', 'CPT', 'South Africa', -33.97, 18.6, 200],
    ['Johannesburg', 'JNB', 'South Africa', -26.14, 28.25, 150, 'kruger'], ['Mauritius', 'MRU', 'Mauritius', -20.43, 57.68, 320],
    ['Seychelles', 'SEZ', 'Seychelles', -4.67, 55.52, 450, 'mahe'], ['Maldives', 'MLE', 'Maldives', 4.19, 73.53, 650, 'male malé atoll'],
    ['Delhi', 'DEL', 'India', 28.56, 77.1, 140, 'new delhi agra'], ['Mumbai', 'BOM', 'India', 19.09, 72.87, 160], ['Jaipur', 'JAI', 'India', 26.82, 75.81, 130, 'rajasthan'],
    ['Colombo', 'CMB', 'Sri Lanka', 7.18, 79.88, 140], ['Bangkok', 'BKK', 'Thailand', 13.69, 100.75, 120], ['Phuket', 'HKT', 'Thailand', 8.11, 98.31, 170],
    ['Chiang Mai', 'CNX', 'Thailand', 18.77, 98.96, 100], ['Bali', 'DPS', 'Indonesia', -8.75, 115.17, 140, 'denpasar ubud seminyak'],
    ['Singapore', 'SIN', 'Singapore', 1.36, 103.99, 300], ['Kuala Lumpur', 'KUL', 'Malaysia', 2.75, 101.71, 110],
    ['Hanoi', 'HAN', 'Vietnam', 21.22, 105.81, 100, 'ha long'], ['Ho Chi Minh City', 'SGN', 'Vietnam', 10.82, 106.65, 100, 'saigon'],
    ['Hong Kong', 'HKG', 'Hong Kong', 22.31, 113.92, 260], ['Tokyo', 'TYO', 'Japan', 35.55, 139.78, 260, 'hnd nrt haneda narita ginza'],
    ['Kyoto', 'OSA', 'Japan', 34.43, 135.24, 280, 'kix'], ['Osaka', 'OSA', 'Japan', 34.43, 135.24, 200], ['Seoul', 'SEL', 'South Korea', 37.46, 126.44, 200, 'icn korea'],
    ['Shanghai', 'SHA', 'China', 31.14, 121.81, 180, 'pvg'], ['Beijing', 'BJS', 'China', 40.08, 116.58, 170, 'pek'],
    ['Sydney', 'SYD', 'Australia', -33.94, 151.18, 280], ['Melbourne', 'MEL', 'Australia', -37.67, 144.84, 240],
    ['Auckland', 'AKL', 'New Zealand', -37.01, 174.79, 220], ['Queenstown', 'ZQN', 'New Zealand', -45.02, 168.74, 280],
    ['Fiji', 'NAN', 'Fiji', -17.76, 177.44, 300, 'nadi'], ['Bora Bora', 'PPT', 'French Polynesia', -17.55, -149.61, 700, 'tahiti papeete'],
    ['Lima', 'LIM', 'Peru', -12.02, -77.11, 150], ['Cusco', 'CUZ', 'Peru', -13.54, -71.94, 170, 'machu picchu sacred valley'],
    ['Buenos Aires', 'BUE', 'Argentina', -34.82, -58.54, 150, 'eze'], ['Rio de Janeiro', 'RIO', 'Brazil', -22.81, -43.25, 170, 'brazil gig'],
    ['Cartagena', 'CTG', 'Colombia', 10.44, -75.51, 180], ['San José', 'SJO', 'Costa Rica', 9.99, -84.2, 180, 'san jose arenal'],
    ['Galápagos', 'GPS', 'Ecuador', -0.45, -90.27, 400, 'galapagos quito'], ['Punta Cana', 'PUJ', 'Dominican Republic', 18.57, -68.36, 260],
    ['Nassau', 'NAS', 'Bahamas', 25.04, -77.47, 320], ['Montego Bay', 'MBJ', 'Jamaica', 18.5, -77.91, 280], ['St Lucia', 'UVF', 'Saint Lucia', 13.73, -60.95, 400, 'saint lucia'],
  ].map(([name, code, country, lat, lon, h4, aliases]) => ({ name, code, country, lat, lon, h4, aliases: (aliases || '').split(' ').filter(Boolean) }));

  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();

  /** Find a city from free text: a code, a city name, an alias or a country. */
  function city(q) {
    const n = norm(q);
    if (!n) return null;
    const head = n.split(',')[0].trim();
    if (/^[a-z]{3}$/.test(head)) { const c = CITIES.find((x) => norm(x.code) === head); if (c) return c; }
    return CITIES.find((x) => norm(x.name) === head)
      || CITIES.find((x) => x.aliases.some((a) => norm(a) === head))
      || CITIES.find((x) => norm(x.country) === head)
      || CITIES.find((x) => norm(x.name).startsWith(head) && head.length >= 3)
      || CITIES.find((x) => x.aliases.some((a) => head.includes(norm(a)) && a.length >= 4))
      || (n.includes(',') ? city(n.split(',').slice(1).join(',')) : null);
  }

  function km(a, b) {
    const r = (d) => (d * Math.PI) / 180;
    const h = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lon - a.lon) / 2) ** 2;
    return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)));
  }

  const ymd = (d) => d.toISOString().slice(0, 10);
  const parse = (s) => new Date(s + 'T12:00:00');
  const shift = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); };
  const nightsBetween = (a, b) => Math.max(0, Math.round((parse(b) - parse(a)) / DAY));
  const daysAway = (s) => Math.round((parse(s) - new Date(new Date().toISOString().slice(0, 10) + 'T12:00:00')) / DAY);

  // Typical seasonality, holiday peaks, day-of-week and booking-window effects.
  const MONTH = [0.9, 0.9, 1.0, 1.05, 1.0, 1.15, 1.25, 1.2, 0.95, 1.0, 0.92, 1.15];
  const DOW_OUT = [1.06, 1.0, 0.93, 0.93, 1.0, 1.07, 0.98];
  const DOW_BACK = [1.08, 1.0, 0.94, 0.94, 1.0, 1.04, 0.98];
  const CABIN = { economy: 1, premium: 1.75, business: 4.1, first: 6.8 };
  const CABIN_NAME = { economy: 'Economy', premium: 'Premium economy', business: 'Business', first: 'First' };
  function season(s) {
    const d = parse(s);
    const md = (d.getMonth() + 1) * 100 + d.getDate();
    if (md >= 1218 || md <= 103) return 1.32;
    return MONTH[d.getMonth()];
  }
  function lead(s) {
    const n = daysAway(s);
    return n < 7 ? 1.45 : n < 21 ? 1.25 : n < 45 ? 1.08 : n < 150 ? 1 : n < 300 ? 1.03 : 1.08;
  }
  // Deterministic jitter so neighbouring dates differ the way real fares do.
  function jitter(key) {
    let h = 2166136261;
    for (let i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
    return 0.94 + ((h >>> 0) % 1000) / 1000 * 0.12;
  }
  const round = (n, to = 5) => Math.round(n / to) * to;

  /** Estimated round-trip (or one-way) fare for one adult, then the whole party. */
  function flight(p) {
    const a = city(p.from), b = city(p.to);
    if (!a || !b || !p.depart) return { ok: false, reason: !a ? `Couldn't place "${p.from || '?'}"` : !b ? `Couldn't place "${p.to || '?'}"` : 'Pick a departure date' };
    const dist = Math.max(250, km(a, b));
    if (a.code === b.code) return { ok: false, reason: 'Origin and destination are the same airport area' };
    const base = 60 + 0.11 * dist; // a typical round-trip economy fare
    const cabin = CABIN[p.cabin] || 1;
    const rt = !!p.return;
    let f = base * cabin * lead(p.depart) * DOW_OUT[parse(p.depart).getDay()] * jitter(a.code + b.code + p.depart);
    if (rt) f *= ((season(p.depart) + season(p.return)) / 2) * DOW_BACK[parse(p.return).getDay()] * jitter(b.code + a.code + p.return);
    else f *= season(p.depart) * 0.62;
    const adults = Math.max(1, +p.adults || 1), kids = Math.max(0, +p.children || 0);
    const seats = adults + kids * 0.85;
    const per = { low: round(f * 0.78), typical: round(f), high: round(f * 1.38) };
    return { ok: true, from: a, to: b, km: dist, hours: Math.round((dist / 780 + 0.8) * 10) / 10, cabin: p.cabin || 'economy', cabinName: CABIN_NAME[p.cabin || 'economy'], roundTrip: rt, adults, children: kids,
      per, total: { low: round(per.low * seats, 10), typical: round(per.typical * seats, 10), high: round(per.high * seats, 10) } };
  }

  /** Flex grid: departure ±n days × return ±n days, priced for the party. */
  function flexGrid(p, n = 3) {
    const rows = [];
    let min = Infinity, max = 0;
    for (let o = -n; o <= n; o++) {
      const dep = shift(p.depart, o);
      const row = { depart: dep, cells: [] };
      for (let r = -n; r <= n; r++) {
        const ret = p.return ? shift(p.return, r) : null;
        if ((ret && ret <= dep) || daysAway(dep) < 1) { row.cells.push(null); continue; }
        const e = flight(Object.assign({}, p, { depart: dep, return: ret }));
        const v = e.ok ? e.total.typical : null;
        if (v != null) { min = Math.min(min, v); max = Math.max(max, v); }
        row.cells.push(v == null ? null : { depart: dep, return: ret, total: v });
      }
      rows.push(row);
      if (!p.return) break;
    }
    const returns = p.return ? Array.from({ length: 2 * n + 1 }, (_, i) => shift(p.return, i - n)) : [];
    return { rows, returns, min, max };
  }

  const STARS = { 3: 0.58, 4: 1, 5: 2.1 };
  const BOARD = { room: 1, breakfast: 1.12, half: 1.3, all: 1.55 };
  const BOARD_NAME = { room: 'Room only', breakfast: 'Breakfast', half: 'Half board', all: 'All-inclusive' };
  /** Estimated nightly rate and stay total for one or more rooms. */
  function stay(p) {
    const c = city(p.city);
    if (!c || !p.checkin || !p.checkout) return { ok: false, reason: !c ? `Couldn't place "${p.city || '?'}"` : 'Pick check-in and check-out dates' };
    const nights = nightsBetween(p.checkin, p.checkout);
    if (!nights) return { ok: false, reason: 'Check-out must be after check-in' };
    const rooms = Math.max(1, +p.rooms || 1);
    let sum = 0;
    for (let i = 0; i < nights; i++) {
      const d = shift(p.checkin, i);
      const dow = parse(d).getDay();
      sum += c.h4 * (1 + (season(d) - 1) * 0.6) * (dow === 5 || dow === 6 ? 1.08 : 1) * jitter(c.name + d);
    }
    const night = (sum / nights) * (STARS[p.stars] || 1) * (BOARD[p.board] || 1);
    const per = { low: round(night * 0.75), typical: round(night), high: round(night * 1.45) };
    const byStars = [3, 4, 5].map((s) => ({ stars: s, night: round((sum / nights) * STARS[s] * (BOARD[p.board] || 1)) }));
    return { ok: true, city: c, nights, rooms, stars: +p.stars || 4, board: p.board || 'room', boardName: BOARD_NAME[p.board || 'room'], per, byStars,
      total: { low: round(per.low * nights * rooms, 10), typical: round(per.typical * nights * rooms, 10), high: round(per.high * nights * rooms, 10) } };
  }

  // How a net budget usually splits by trip style.
  const SPLIT = {
    default: { flights: 0.32, stays: 0.42, experiences: 0.16, transfers: 0.1 },
    stay: { flights: 0.3, stays: 0.5, experiences: 0.12, transfers: 0.08 },
    active: { flights: 0.3, stays: 0.34, experiences: 0.26, transfers: 0.1 },
  };
  const STYLE = { beach: 'stay', honeymoon: 'stay', luxury: 'stay', adventure: 'active', family: 'active', culture: 'default' };

  /** Does the offer cover these flights and stays at the target markup? */
  function fit(p) {
    const budget = Math.max(0, +p.budget || 0);
    const markup = Math.max(0, +p.markup || 0);
    const net = budget / (1 + markup / 100);
    const split = SPLIT[STYLE[p.tripType] || 'default'];
    const target = { flights: net * split.flights, stays: net * split.stays, experiences: net * split.experiences, transfers: net * split.transfers };
    const verdict = (est, t) => (!est || !t ? null : est <= t ? 'fits' : est <= t * 1.15 ? 'tight' : 'over');
    const fl = p.flight && p.flight.ok ? p.flight.total.typical : 0;
    const st = p.stay && p.stay.ok ? p.stay.total.typical : 0;
    const used = fl + st;
    // Money moves: if flights come in under target, the slack can lift the stay.
    const stayRoom = Math.max(0, target.stays + Math.max(0, target.flights - fl));
    const nights = p.stay && p.stay.ok ? p.stay.nights * p.stay.rooms : 0;
    return {
      budget, markup, net, profit: budget - net, split, target,
      flights: { est: fl, verdict: verdict(fl, target.flights), perPerson: p.flight && p.flight.ok ? target.flights / (p.flight.adults + p.flight.children) : 0 },
      stays: { est: st, verdict: verdict(st, target.stays), maxNight: nights ? stayRoom / nights : 0 },
      left: net - used,
      overall: !budget ? null : net - used >= target.experiences + target.transfers ? 'fits' : net - used >= (target.experiences + target.transfers) * 0.6 ? 'tight' : 'over',
    };
  }

  // ---------- live search links ----------
  const yymmdd = (s) => s.slice(2).replace(/-/g, '');
  // Skyscanner names multi-airport cities its own way.
  const SKY = { LON: 'lond', NYC: 'nyca', TYO: 'tyoa', PAR: 'pari', ROM: 'rome', MIL: 'mila', CHI: 'chia', WAS: 'wasa', YTO: 'ytoa', YMQ: 'yul', STO: 'stoc', OSA: 'osaa', SEL: 'sela', BJS: 'bjsa', SHA: 'pvg', BUE: 'buea', RIO: 'rioa' };
  const sky = (c) => SKY[String(c).toUpperCase()] || String(c).toLowerCase();
  const q = encodeURIComponent;
  function flightLinks(p) {
    const a = city(p.from), b = city(p.to);
    const from = a ? a.code : p.from, to = b ? b.code : p.to;
    const kids = Math.max(0, +p.children || 0), adults = Math.max(1, +p.adults || 1);
    const cab = p.cabin || 'economy';
    const ret = p.return ? ` through ${p.return}` : '';
    const skyCab = { economy: 'economy', premium: 'premiumeconomy', business: 'business', first: 'first' }[cab];
    const kay = { economy: '', premium: '/premium', business: '/business', first: '/first' }[cab];
    const ages = Array.from({ length: kids }, () => 10);
    return [
      { name: 'Google Flights', url: `https://www.google.com/travel/flights?q=${q(`Flights from ${from} to ${to} on ${p.depart}${ret} ${adults} adults${kids ? ` ${kids} children` : ''} ${CABIN_NAME[cab]}`)}` },
      { name: 'Skyscanner', url: `https://www.skyscanner.com/transport/flights/${sky(from)}/${sky(to)}/${yymmdd(p.depart)}/${p.return ? yymmdd(p.return) + '/' : ''}?adultsv2=${adults}${kids ? '&childrenv2=' + ages.join('%7C') : ''}&cabinclass=${skyCab}&rtn=${p.return ? 1 : 0}` },
      { name: 'Kayak', url: `https://www.kayak.com/flights/${from}-${to}/${p.depart}${p.return ? '/' + p.return : ''}${kay}/${adults}adults${kids ? '/children-' + ages.join('-') : ''}?sort=price_a` },
    ];
  }
  function stayLinks(p) {
    const c = city(p.city);
    const where = c ? c.name : p.city;
    const rooms = Math.max(1, +p.rooms || 1), adults = Math.max(1, +p.adults || 2), kids = Math.max(0, +p.children || 0);
    const stars = +p.stars || 0;
    return [
      { name: 'Booking.com', url: `https://www.booking.com/searchresults.html?ss=${q(where)}&checkin=${p.checkin}&checkout=${p.checkout}&group_adults=${adults}&group_children=${kids}&no_rooms=${rooms}&order=price${stars ? '&nflt=' + q(`class=${stars}`) : ''}` },
      { name: 'Expedia', url: `https://www.expedia.com/Hotel-Search?destination=${q(where)}&startDate=${p.checkin}&endDate=${p.checkout}&adults=${adults}&rooms=${rooms}&sort=PRICE_LOW_TO_HIGH${stars ? '&star=' + stars * 10 : ''}` },
      { name: 'Hotels.com', url: `https://www.hotels.com/Hotel-Search?destination=${q(where)}&startDate=${p.checkin}&endDate=${p.checkout}&adults=${adults}&rooms=${rooms}&sort=PRICE_LOW_TO_HIGH` },
    ];
  }

  /** Your own suppliers that serve this search, with what they would earn you. */
  function partners(kind, p) {
    const c = kind === 'hotel' ? city(p.city) : city(p.to);
    const types = kind === 'hotel' ? ['hotel'] : ['airline'];
    const words = c ? [c.name, c.country, ...c.aliases].map(norm).filter((w) => w.length > 3) : [norm(p.city || p.to)];
    return S().all('suppliers').filter((s) => types.includes(s.type) && (norm(s.location) === 'global' || words.some((w) => norm(s.location).includes(w) || norm(s.name).includes(w))))
      .map((s) => ({ supplier: s, earn: kind === 'hotel' && p.est ? Math.round((p.est * (s.commission || 0)) / 100) : 0 }))
      .sort((a, b) => (b.supplier.commission || 0) - (a.supplier.commission || 0) || (b.supplier.rating || 0) - (a.supplier.rating || 0));
  }

  // ---------- from a trip ----------
  /** Sensible search defaults pulled from a trip and its itinerary. */
  function fromTrip(t) {
    const st = S().state;
    const hotelItem = t.items.find((i) => i.type === 'hotel' && i.supplierId);
    const sup = hotelItem && S().get('suppliers', hotelItem.supplierId);
    const dest = (sup && city(sup.location)) || city(t.destination);
    return {
      tripId: t.id, from: t.origin || st.settings.homeAirport || '', to: dest ? dest.name : t.destination,
      depart: t.start, return: t.end, adults: t.adults || 1, children: t.children || 0, cabin: t.tripType === 'luxury' || t.tripType === 'honeymoon' ? 'premium' : 'economy',
      city: dest ? dest.name : t.destination, checkin: t.start, checkout: t.end, rooms: Math.max(1, Math.ceil(((t.adults || 1) + (t.children || 0)) / (t.children ? 4 : 2))),
      stars: t.tripType === 'luxury' || t.tripType === 'honeymoon' ? 5 : 4, board: t.tripType === 'beach' ? 'half' : 'breakfast',
      budget: t.budget || 0, markup: st.settings.markup, tripType: t.tripType,
    };
  }

  // ---------- price watchlist (offers saved on a trip) ----------
  const today = () => new Date().toISOString().slice(0, 10);
  function addOffer(tripId, o) {
    const t = S().get('trips', tripId);
    if (!t) throw new Error('Trip not found');
    const price = Math.round(+o.price || 0);
    const offer = { id: 'of_' + Math.random().toString(36).slice(2, 9), kind: o.kind === 'hotel' ? 'hotel' : o.kind === 'flight' ? 'flight' : 'other', title: String(o.title || 'Offer').slice(0, 140), detail: String(o.detail || '').slice(0, 240), source: String(o.source || '').slice(0, 60), url: /^https:\/\//.test(o.url || '') ? o.url : '', price, checks: [{ at: today(), price }], status: 'watching', live: !!o.live, createdAt: new Date().toISOString() };
    S().update('trips', tripId, { offers: [offer, ...(t.offers || [])] });
    return offer;
  }
  function recheck(tripId, offerId, price) {
    const t = S().get('trips', tripId);
    const offers = (t.offers || []).map((o) => (o.id === offerId ? Object.assign({}, o, { price: Math.round(price), checks: [...o.checks, { at: today(), price: Math.round(price) }].slice(-20) }) : o));
    S().update('trips', tripId, { offers });
  }
  function setOffer(tripId, offerId, patch) {
    const t = S().get('trips', tripId);
    S().update('trips', tripId, { offers: (t.offers || []).map((o) => (o.id === offerId ? Object.assign({}, o, patch) : o)) });
  }
  function removeOffer(tripId, offerId) {
    const t = S().get('trips', tripId);
    S().update('trips', tripId, { offers: (t.offers || []).filter((o) => o.id !== offerId) });
  }
  function delta(o) {
    const first = o.checks[0] ? o.checks[0].price : o.price;
    const prev = o.checks.length > 1 ? o.checks[o.checks.length - 2].price : first;
    const last = o.checks[o.checks.length - 1] || { at: o.createdAt.slice(0, 10), price: o.price };
    return { first, prev, change: o.price - prev, sinceFirst: o.price - first, lastAt: last.at, stale: Math.round((Date.now() - parse(last.at).getTime()) / DAY) };
  }
  /** Every watched offer on trips that are still being planned or are coming up. */
  function watchlist() {
    const out = [];
    for (const t of S().all('trips')) {
      if (['completed', 'lost', 'traveling'].includes(t.stage)) continue;
      for (const o of t.offers || []) if (o.status === 'watching') out.push(Object.assign({ trip: t, d: delta(o) }, o));
    }
    return out.sort((a, b) => b.d.stale - a.d.stale);
  }

  Nook.deals = { CITIES, city, km, flight, flexGrid, stay, fit, flightLinks, stayLinks, partners, fromTrip, addOffer, recheck, setOffer, removeOffer, delta, watchlist, nightsBetween, shift, CABIN_NAME, BOARD_NAME };
})();
