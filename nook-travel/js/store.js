/* Nook Travel — data layer
 * A small reactive store persisted to localStorage (and, inside a claude.ai
 * artifact, to the viewer's private database via sync.js). Every collection is
 * an array of plain records with an `id`. Views subscribe and re-render.
 */
(function () {
  const KEY = 'nook.travel.v1';
  const DAY = 86400000;

  const uid = (p = 'id') => p + '_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);
  const daysAgo = (n) => new Date(Date.now() - n * DAY).toISOString();
  const daysFromNow = (n) => new Date(Date.now() + n * DAY).toISOString().slice(0, 10);
  const addDays = (ymd, n) => { const d = new Date(ymd + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

  const STAGES = [
    { id: 'inquiry', name: 'Inquiry', prob: 15 },
    { id: 'proposal', name: 'Proposal', prob: 40 },
    { id: 'booked', name: 'Booked', prob: 95 },
    { id: 'ready', name: 'Paid & ready', prob: 100 },
    { id: 'traveling', name: 'Traveling', prob: 100 },
    { id: 'completed', name: 'Home', prob: 100 },
    { id: 'lost', name: 'Lost', prob: 0 },
  ];
  const ITEM_TYPES = [
    { id: 'flight', name: 'Flight', icon: 'plane' },
    { id: 'hotel', name: 'Stay', icon: 'bed' },
    { id: 'transfer', name: 'Transfer', icon: 'car' },
    { id: 'activity', name: 'Experience', icon: 'ticket' },
    { id: 'cruise', name: 'Cruise', icon: 'ship' },
    { id: 'insurance', name: 'Insurance', icon: 'shield' },
    { id: 'other', name: 'Other', icon: 'note' },
  ];
  const SUPPLIER_TYPES = [['hotel', 'Hotel'], ['airline', 'Airline'], ['dmc', 'Ground handler (DMC)'], ['activity', 'Experiences'], ['transfer', 'Transport & rail'], ['cruise', 'Cruise line'], ['insurance', 'Insurance']];

  const COLLECTIONS = ['team', 'travelers', 'suppliers', 'trips', 'payments', 'activities', 'tasks', 'docs', 'automations', 'notifications'];

  // ---------- demo agency ----------
  function seed() {
    const team = [
      { id: 'u_me', name: 'You', role: 'Founder', email: '', color: 'clay', specialty: 'Everything', status: 'active' },
      { id: 'u_maya', name: 'Maya Okafor', role: 'Senior travel designer', email: 'maya@altitude.demo', color: 'sage', specialty: 'Japan & Asia', status: 'active' },
      { id: 'u_leo', name: 'Leo Brandt', role: 'Travel designer', email: 'leo@altitude.demo', color: 'sky', specialty: 'Europe & rail', status: 'active' },
      { id: 'u_ines', name: 'Inès Laurent', role: 'Travel designer', email: 'ines@altitude.demo', color: 'plum', specialty: 'Africa & safaris', status: 'active' },
      { id: 'u_sam', name: 'Sam Whitaker', role: 'Operations', email: 'sam@altitude.demo', color: 'honey', specialty: 'Ticketing & documents', status: 'active' },
    ];
    const suppliers = [
      { id: 's_ginza', name: 'Lantern House Ginza', type: 'hotel', location: 'Tokyo, Japan', email: 'groups@lanternhouse.jp', commission: 10, rating: 5, notes: 'Ask for high floor, Tokyo Tower side.' },
      { id: 's_kanade', name: 'Kanade Ryokan', type: 'hotel', location: 'Kyoto, Japan', email: 'stay@kanade-ryokan.jp', commission: 10, rating: 5, notes: 'Holds released 72h before expiry. Kaiseki dinner included.' },
      { id: 's_sora', name: 'Sora Airways', type: 'airline', location: 'Global', email: 'agency@sora-air.com', commission: 0, rating: 4, notes: 'Net fares. Ticket within 72h of booking.' },
      { id: 's_mara', name: 'Mara Horizon Safaris', type: 'dmc', location: 'Nairobi, Kenya', email: 'ops@marahorizon.co.ke', commission: 15, rating: 5, notes: 'Family-friendly guides. 30% deposit to confirm camps.' },
      { id: 's_limone', name: 'Villa Limone', type: 'hotel', location: 'Positano, Italy', email: 'events@villalimone.it', commission: 12, rating: 5, notes: 'Exclusive-use villa, sleeps 10.' },
      { id: 's_rail', name: 'Euro Rail Collective', type: 'transfer', location: 'Europe', email: 'trade@eurorail.co', commission: 8, rating: 4, notes: '' },
      { id: 's_guard', name: 'Wayguard Insurance', type: 'insurance', location: 'Global', email: 'agents@wayguard.com', commission: 25, rating: 4, notes: 'Cancel-for-any-reason available up to 21 days after deposit.' },
      { id: 's_alfama', name: 'Alfama Walks', type: 'activity', location: 'Lisbon, Portugal', email: 'hello@alfamawalks.pt', commission: 20, rating: 5, notes: '' },
      { id: 's_nordlys', name: 'Nordlys Tours', type: 'activity', location: 'Reykjavík, Iceland', email: 'book@nordlys.is', commission: 15, rating: 4, notes: 'Free rebooking if no aurora.' },
      { id: 's_coral', name: 'Coralline Island Resort', type: 'hotel', location: 'South Malé Atoll, Maldives', email: 'reservations@coralline.mv', commission: 12, rating: 5, notes: 'Seaplane transfers must be booked through the resort.' },
    ];
    const travelers = [
      { id: 'tv_1', name: 'Hannah Reyes', email: 'hannah.reyes@mail.com', phone: '+1 503 555 0142', dob: birthday(-60, 31), nationality: 'United States', passportLast4: '4821', passportExpiry: daysFromNow(1400), status: 'client', tags: ['food', 'design hotels', 'honeymoon'], dietary: 'Pescatarian', loyalty: 'Sora Airways Gold', notes: 'Prefers quiet rooms. Loves omakase.', lastContactAt: daysAgo(4), createdAt: daysAgo(400), color: 'clay', source: 'repeat' },
      { id: 'tv_2', name: 'Marco Reyes', email: 'marco.reyes@mail.com', phone: '+1 503 555 0143', dob: birthday(5, 33), nationality: 'United States', passportLast4: '1937', passportExpiry: daysFromNow(130), status: 'client', tags: ['photography', 'hiking'], dietary: '', loyalty: '', notes: 'Hannah\'s husband.', lastContactAt: daysAgo(4), createdAt: daysAgo(60), color: 'sky', source: 'repeat' },
      { id: 'tv_3', name: 'Priya Nair', email: 'priya@lumenmail.io', phone: '+49 30 555 0110', dob: birthday(120, 38), nationality: 'Germany', passportLast4: '', passportExpiry: '', status: 'lead', tags: ['coast', 'food'], dietary: 'Vegetarian', loyalty: '', notes: '', lastContactAt: daysAgo(3), createdAt: daysAgo(3), color: 'plum', source: 'website' },
      { id: 'tv_4', name: 'Oliver Grant', email: 'oliver@grantfamily.net', phone: '+44 20 5550 1730', dob: birthday(200, 44), nationality: 'United Kingdom', passportLast4: '7702', passportExpiry: daysFromNow(2100), status: 'vip', tags: ['family', 'wildlife', 'luxury'], dietary: '', loyalty: 'BA Silver', notes: 'Two kids (9 and 12). Travels every school holiday.', lastContactAt: daysAgo(8), createdAt: daysAgo(700), color: 'honey', source: 'referral' },
      { id: 'tv_5', name: 'Amara Chen', email: 'amara.chen@mail.ca', phone: '+1 416 555 0128', dob: birthday(-2, 35), nationality: 'Canada', passportLast4: '5510', passportExpiry: daysFromNow(900), status: 'client', tags: ['adventure', 'photography', 'solo'], dietary: '', loyalty: '', notes: 'Solo traveler. Wants small groups.', lastContactAt: daysAgo(1), createdAt: daysAgo(320), color: 'sage', source: 'instagram' },
      { id: 'tv_6', name: 'Lars de Vries', email: 'lars@devries.nl', phone: '+31 10 555 0187', dob: birthday(80, 52), nationality: 'Netherlands', passportLast4: '3390', passportExpiry: daysFromNow(1700), status: 'client', tags: ['rail', 'wine', 'history'], dietary: '', loyalty: '', notes: 'Travels with partner Ruth.', lastContactAt: daysAgo(6), createdAt: daysAgo(150), color: 'sky', source: 'website' },
      { id: 'tv_7', name: 'Freja Holm', email: 'freja@holm.dk', phone: '+45 32 555 0155', dob: birthday(250, 29), nationality: 'Denmark', passportLast4: '', passportExpiry: '', status: 'lead', tags: ['beach', 'wellness'], dietary: 'Gluten-free', loyalty: '', notes: '', lastContactAt: daysAgo(1), createdAt: daysAgo(1), color: 'clay', source: 'instagram' },
      { id: 'tv_8', name: 'Tomás Herrera', email: 'tomas@herrera.family', phone: '+1 617 555 0199', dob: birthday(30, 58), nationality: 'Spain', passportLast4: '2218', passportExpiry: daysFromNow(600), status: 'vip', tags: ['family', 'food', 'villas'], dietary: '', loyalty: '', notes: 'Organizes the family trip every two years. Group of 8.', lastContactAt: daysAgo(12), createdAt: daysAgo(500), color: 'plum', source: 'referral' },
      { id: 'tv_9', name: 'Sofia Marquez', email: 'sofia.m@mail.com', phone: '+1 503 555 0164', dob: birthday(160, 41), nationality: 'United States', passportLast4: '6604', passportExpiry: daysFromNow(1200), status: 'client', tags: ['culture', 'gardens'], dietary: '', loyalty: 'Sora Airways Silver', notes: 'Wants cherry blossom peak, flexible by a week.', lastContactAt: daysAgo(9), createdAt: daysAgo(90), color: 'honey', source: 'referral' },
      { id: 'tv_10', name: 'Daniel Osei', email: 'daniel.osei@mail.com', phone: '+1 617 555 0111', dob: birthday(300, 36), nationality: 'Ghana', passportLast4: '8121', passportExpiry: daysFromNow(800), status: 'lead', tags: ['beach', 'budget'], dietary: '', loyalty: '', notes: '', lastContactAt: daysAgo(40), createdAt: daysAgo(70), color: 'sage', source: 'website' },
    ];

    const it = (day, type, title, supplierId, net, sell, extra = {}) => Object.assign({ id: uid('it'), day, type, title, supplierId, net, sell, status: 'confirmed', detail: '', ref: '', nights: 0, optionExpires: '', payBy: '', paid: true }, extra);
    const trips = [];
    const trip = (t) => { trips.push(Object.assign({ fee: 0, visas: {}, checklist: {}, items: [], offers: [], origin: '', notes: '', proposalIntro: '', budget: 0, children: 0, source: 'website', tripType: 'leisure' }, t)); };
    // A price watch entry as the deal finder saves it.
    const offer = (kind, title, detail, source, prices, ageDays, lastAgo = 0) => ({ id: uid('of'), kind, title, detail, source, url: '', price: prices[prices.length - 1], status: 'watching', live: false, createdAt: daysAgo(ageDays),
      checks: prices.map((p, i) => ({ at: daysFromNow(-ageDays + Math.round(((ageDays - lastAgo) * i) / Math.max(1, prices.length - 1))), price: p })) });

    trip({ id: 'tr_1', origin: 'SFO', title: 'Tokyo & Kyoto honeymoon', destination: 'Japan', leadId: 'tv_1', travelerIds: ['tv_1', 'tv_2'], adults: 2, start: daysFromNow(12), end: daysFromNow(22), stage: 'booked', ownerId: 'u_maya', tripType: 'honeymoon', source: 'repeat', budget: 15000, fee: 450, createdAt: daysAgo(46), stageChangedAt: daysAgo(38), bookedAt: daysAgo(38), balanceDue: daysFromNow(-3),
      visas: { tv_1: 'not_needed', tv_2: 'not_needed' }, checklist: { insurance: true },
      notes: 'Anniversary dinner on day 8. Marco wants a sunrise photo spot in Kyoto.',
      items: [
        it(1, 'flight', 'San Francisco → Tokyo Haneda, round trip', 's_sora', 2400, 2600, { detail: 'Premium economy, seats 21A/21B', ref: 'SQ7K2P' }),
        it(1, 'transfer', 'Private car Haneda → Ginza', null, 180, 240, { detail: 'Meet & greet with name sign' }),
        it(1, 'hotel', 'Lantern House Ginza · Corner suite', 's_ginza', 3200, 3800, { nights: 4, ref: 'LHG-55120' }),
        it(3, 'activity', 'Tsukiji & Ginza food walk', null, 260, 340, { detail: '3 hours, private guide' }),
        it(5, 'transfer', 'Shinkansen Tokyo → Kyoto, Green Car', 's_rail', 280, 340),
        it(5, 'hotel', 'Kanade Ryokan · Garden room with onsen', 's_kanade', 4500, 5400, { nights: 5, ref: 'KR-2291', payBy: daysFromNow(2), paid: false }),
        it(7, 'activity', 'Private tea ceremony in Uji', null, 300, 420, { status: 'option', optionExpires: daysFromNow(4), paid: false }),
        it(10, 'activity', 'Arashiyama sunrise photo walk', null, 190, 260, { paid: false, payBy: daysFromNow(8) }),
        it(1, 'insurance', 'Comprehensive cover, 2 travelers', 's_guard', 210, 280),
      ] });
    trip({ id: 'tr_2', origin: 'London', title: 'Kenya family safari', destination: 'Kenya', leadId: 'tv_4', travelerIds: ['tv_4'], adults: 2, children: 2, start: daysFromNow(120), end: daysFromNow(129), stage: 'proposal', ownerId: 'u_ines', tripType: 'family', source: 'referral', budget: 34000, offers: [offer('flight', 'LHR → NBO, Kenya Airways nonstop', '2 adults + 2 children, economy', 'Google Flights', [3960, 4120], 8, 5)], fee: 600, createdAt: daysAgo(20), stageChangedAt: daysAgo(8),
      visas: { tv_4: 'required' }, notes: 'Kids 9 and 12. Wants a private vehicle and a pool at each camp.',
      items: [
        it(1, 'flight', 'London → Nairobi, round trip ×4', 's_sora', 4400, 4800, { status: 'idea', paid: false }),
        it(2, 'hotel', 'Masai Mara family tent, full board', 's_mara', 11200, 13200, { nights: 4, status: 'option', optionExpires: daysFromNow(9), paid: false }),
        it(2, 'transfer', 'Private 4x4 with guide, 8 days', 's_mara', 3600, 4200, { status: 'option', optionExpires: daysFromNow(9), paid: false }),
        it(6, 'hotel', 'Diani beach villa', null, 5200, 6100, { nights: 4, status: 'idea', paid: false }),
      ] });
    trip({ id: 'tr_3', origin: 'Toronto', title: 'Iceland northern lights', destination: 'Iceland', leadId: 'tv_5', travelerIds: ['tv_5'], adults: 1, start: daysFromNow(-2), end: daysFromNow(3), stage: 'traveling', ownerId: 'u_leo', tripType: 'adventure', source: 'instagram', budget: 5500, fee: 200, createdAt: daysAgo(80), stageChangedAt: daysAgo(2), bookedAt: daysAgo(72),
      visas: { tv_5: 'not_needed' }, checklist: { insurance: true, docsSent: true, preTripCall: true },
      items: [
        it(1, 'flight', 'Toronto → Reykjavík, round trip', 's_sora', 980, 1080, { ref: 'SQ2LM8' }),
        it(1, 'hotel', 'Reykjavík design hotel', null, 1100, 1300, { nights: 2 }),
        it(3, 'activity', 'Northern lights super-jeep tour', 's_nordlys', 420, 520, { detail: 'Pick-up 21:00 from hotel lobby' }),
        it(3, 'hotel', 'Glass-roof cabin, Hella', null, 1250, 1450, { nights: 3 }),
        it(4, 'activity', 'Glacier hike & ice cave', 's_nordlys', 310, 390),
        it(1, 'insurance', 'Adventure cover', 's_guard', 95, 130),
      ] });
    trip({ id: 'tr_4', origin: 'Amsterdam', title: 'Lisbon & Porto by rail', destination: 'Portugal', leadId: 'tv_6', travelerIds: ['tv_6'], adults: 2, start: daysFromNow(-14), end: daysFromNow(-5), stage: 'completed', ownerId: 'u_leo', tripType: 'culture', source: 'website', budget: 8000, fee: 300, createdAt: daysAgo(120), stageChangedAt: daysAgo(5), bookedAt: daysAgo(100),
      visas: { tv_6: 'not_needed' }, checklist: { insurance: true, docsSent: true, preTripCall: true },
      items: [
        it(1, 'hotel', 'Alfama boutique hotel', null, 1900, 2250, { nights: 4 }),
        it(2, 'activity', 'Alfama & fado evening walk', 's_alfama', 160, 220),
        it(5, 'transfer', 'Lisbon → Porto first class', 's_rail', 120, 150),
        it(5, 'hotel', 'Douro river suite', null, 2300, 2700, { nights: 4 }),
        it(7, 'activity', 'Douro valley wine day', null, 480, 620),
      ] });
    trip({ id: 'tr_5', origin: 'Boston', title: 'Herrera family reunion, Amalfi', destination: 'Italy', leadId: 'tv_8', travelerIds: ['tv_8'], adults: 8, start: daysFromNow(30), end: daysFromNow(39), stage: 'ready', ownerId: 'u_leo', tripType: 'group', source: 'referral', budget: 52000, fee: 1200, createdAt: daysAgo(160), stageChangedAt: daysAgo(14), bookedAt: daysAgo(150),
      visas: { tv_8: 'not_needed' }, checklist: { insurance: true },
      notes: 'Grandma Lucía turns 80 on day 4: cake and a table on the terrace.',
      items: [
        it(1, 'transfer', 'Naples airport → Positano, 2 vans', null, 640, 820),
        it(1, 'hotel', 'Villa Limone, exclusive use', 's_limone', 36000, 41500, { nights: 9, detail: 'Chef 3 nights, daily breakfast', ref: 'VL-0819', payBy: daysFromNow(5), paid: false }),
        it(3, 'activity', 'Private boat to Capri', null, 1800, 2300),
        it(4, 'activity', '80th birthday dinner on the terrace', 's_limone', 1400, 1750),
        it(6, 'activity', 'Pasta class for 8', null, 720, 960),
        it(1, 'insurance', 'Group cover ×8', 's_guard', 820, 1100),
      ] });
    trip({ id: 'tr_6', origin: 'Portland', title: 'Cherry blossom Japan', destination: 'Japan', leadId: 'tv_9', travelerIds: ['tv_9'], adults: 1, start: daysFromNow(110), end: daysFromNow(121), stage: 'booked', ownerId: 'u_maya', tripType: 'culture', source: 'referral', budget: 11000, fee: 350, createdAt: daysAgo(40), stageChangedAt: daysAgo(25), bookedAt: daysAgo(25),
      visas: { tv_9: 'not_needed' }, checklist: {},
      items: [
        it(1, 'flight', 'Portland → Tokyo, round trip', 's_sora', 1500, 1650, { status: 'confirmed', ref: 'SQ9PL1' }),
        it(1, 'hotel', 'Lantern House Ginza · Deluxe king', 's_ginza', 2100, 2500, { nights: 4, paid: false, payBy: daysFromNow(80) }),
        it(5, 'hotel', 'Kanade Ryokan · Garden room', 's_kanade', 3300, 3950, { nights: 4, status: 'option', optionExpires: daysFromNow(2), paid: false, payBy: daysFromNow(60) }),
        it(6, 'activity', 'Philosopher\'s Path & temple gardens, private guide', null, 280, 380, { status: 'idea', paid: false }),
        it(9, 'hotel', 'Hakone ryokan with private onsen', null, 1600, 1950, { nights: 2, status: 'option', optionExpires: daysFromNow(12), paid: false }),
      ] });
    trip({ id: 'tr_7', origin: 'Copenhagen', title: 'Maldives escape', destination: 'Maldives', leadId: 'tv_7', travelerIds: ['tv_7'], adults: 2, start: daysFromNow(75), end: daysFromNow(82), stage: 'inquiry', ownerId: 'u_me', tripType: 'beach', source: 'instagram', budget: 18000, offers: [offer('flight', 'CPH → MLE via Doha, Qatar Airways', 'Economy, 1 stop, 23 kg bags', 'Skyscanner', [2380, 2290, 2210], 6), offer('hotel', 'Coralline Island Resort · Overwater villa', '7 nights, half board, seaplane extra', 'Coralline direct', [9800, 9800], 9, 4)], createdAt: daysAgo(1), stageChangedAt: daysAgo(1), notes: 'Overwater villa, yoga, gluten-free dining.' });
    trip({ id: 'tr_8', origin: 'Berlin', title: 'Amalfi coast in June', destination: 'Italy', leadId: 'tv_3', travelerIds: ['tv_3'], adults: 2, start: daysFromNow(185), end: daysFromNow(193), stage: 'inquiry', ownerId: 'u_leo', tripType: 'leisure', source: 'website', budget: 9000, offers: [offer('flight', 'BER → NAP, nonstop', 'Economy, 2 adults, cabin bags only', 'Kayak', [420, 465], 3)], createdAt: daysAgo(3), stageChangedAt: daysAgo(3), notes: 'Website form: "Somewhere on the coast with great food, not too touristy."' });
    trip({ id: 'tr_9', origin: 'Boston', title: 'Bali on a budget', destination: 'Indonesia', leadId: 'tv_10', travelerIds: ['tv_10'], adults: 2, start: daysFromNow(20), end: daysFromNow(30), stage: 'lost', ownerId: 'u_maya', tripType: 'beach', source: 'website', budget: 4000, createdAt: daysAgo(70), stageChangedAt: daysAgo(40), notes: 'Booked direct online. Price-led.' });

    // history for reports
    const past = [
      ['tr_10', 'Croatia sailing week', 'Croatia', 'tv_4', 4, 2, -150, 7, 'u_leo', 'family', 'referral', [[1, 'cruise', 'Skippered catamaran, 7 nights', 14800, 17400], [1, 'flight', 'London → Split ×4', 1600, 1760]]],
      ['tr_11', 'Peru & Machu Picchu', 'Peru', 'tv_5', 1, 0, -210, 10, 'u_maya', 'adventure', 'instagram', [[1, 'flight', 'Toronto → Lima', 1150, 1260], [2, 'other', 'Sacred Valley & Machu Picchu land package', 3200, 3900]]],
      ['tr_12', 'Paris long weekend', 'France', 'tv_1', 2, 0, -240, 4, 'u_me', 'leisure', 'repeat', [[1, 'hotel', 'Saint-Germain hotel, 4 nights', 2400, 2850], [1, 'transfer', 'Airport transfers', 160, 220]]],
      ['tr_13', 'Mexico City food trip', 'Mexico', 'tv_8', 4, 0, -100, 6, 'u_leo', 'culture', 'repeat', [[1, 'hotel', 'Roma Norte design hotel, 6 nights', 3600, 4300], [2, 'activity', 'Street-food tours & cooking class', 900, 1260]]],
      ['tr_14', 'Morocco: Marrakech & desert', 'Morocco', 'tv_9', 2, 0, -60, 8, 'u_ines', 'culture', 'referral', [[1, 'other', 'Riad, desert camp & private driver', 5200, 6300], [1, 'flight', 'Flights to Marrakech', 1400, 1520]]],
      ['tr_15', 'Tanzania migration safari', 'Tanzania', 'tv_4', 2, 0, -30, 9, 'u_ines', 'luxury', 'repeat', [[1, 'other', 'Serengeti camps & flying safari', 18200, 21400]]],
    ];
    for (const [id, title, dest, lead, adults, children, startIn, nights, owner, type, source, rows] of past) {
      const start = daysFromNow(startIn);
      trip({ id, title, destination: dest, leadId: lead, travelerIds: [lead], adults, children, start, end: addDays(start, nights), stage: 'completed', ownerId: owner, tripType: type, source, budget: 0, fee: 250, createdAt: daysAgo(-startIn + 90), stageChangedAt: daysAgo(-startIn - nights), bookedAt: daysAgo(-startIn + 70), checklist: { insurance: true, docsSent: true, preTripCall: true, feedback: true }, review: 5,
        items: rows.map(([day, type2, t, net, sell]) => it(day, type2, t, null, net, sell)) });
    }

    const payments = [];
    const pay = (tripId, amount, ago, method = 'Card') => payments.push({ id: uid('pay'), tripId, amount, date: daysFromNow(-ago), method, note: '' });
    const totalOf = (id) => { const t = trips.find((x) => x.id === id); return t.items.reduce((a, i) => a + i.sell, 0) + t.fee; };
    pay('tr_1', Math.round(totalOf('tr_1') * 0.3), 38, 'Bank transfer');
    pay('tr_3', totalOf('tr_3'), 70);
    pay('tr_4', totalOf('tr_4'), 98);
    pay('tr_5', Math.round(totalOf('tr_5') * 0.3), 150, 'Bank transfer');
    pay('tr_5', totalOf('tr_5') - Math.round(totalOf('tr_5') * 0.3), 20, 'Bank transfer');
    pay('tr_6', Math.round(totalOf('tr_6') * 0.3), 25);
    for (const t of trips.filter((x) => x.stage === 'completed' && x.id !== 'tr_4')) {
      const total = t.items.reduce((a, i) => a + i.sell, 0) + t.fee;
      pay(t.id, total, Math.round((Date.now() - new Date(t.bookedAt).getTime()) / DAY) - 2);
    }

    const activities = [
      { id: uid('a'), type: 'email', refType: 'trip', refId: 'tr_1', text: 'Sent updated itinerary with the Uji tea ceremony option.', at: daysAgo(4), by: 'u_maya' },
      { id: uid('a'), type: 'call', refType: 'trip', refId: 'tr_2', text: 'Walked Oliver through the camps. Kids want to see a river crossing.', at: daysAgo(8), by: 'u_ines' },
      { id: uid('a'), type: 'note', refType: 'trip', refId: 'tr_3', text: 'Amara landed safely. Aurora forecast good for Thursday.', at: daysAgo(1), by: 'u_leo' },
      { id: uid('a'), type: 'email', refType: 'trip', refId: 'tr_8', text: 'Inquiry via website form.', at: daysAgo(3), by: 'u_leo' },
      { id: uid('a'), type: 'note', refType: 'trip', refId: 'tr_7', text: 'Instagram DM: overwater villa, yoga, gluten-free.', at: daysAgo(1), by: 'u_me' },
      { id: uid('a'), type: 'meeting', refType: 'trip', refId: 'tr_5', text: 'Final call with Tomás: rooming list agreed.', at: daysAgo(12), by: 'u_leo' },
      { id: uid('a'), type: 'email', refType: 'trip', refId: 'tr_6', text: 'Deposit received. Holding Kanade Ryokan while Sofia confirms dates.', at: daysAgo(9), by: 'u_maya' },
    ];
    const tasks = [
      { id: uid('t'), title: 'Chase Marco\'s passport renewal', status: 'todo', priority: 'high', due: daysFromNow(1), assigneeId: 'u_sam', tripId: 'tr_1', createdAt: daysAgo(2) },
      { id: uid('t'), title: 'Collect honeymoon balance from Hannah', status: 'todo', priority: 'high', due: daysFromNow(0), assigneeId: 'u_maya', tripId: 'tr_1', createdAt: daysAgo(3) },
      { id: uid('t'), title: 'Reply to Priya with Amalfi ideas', status: 'todo', priority: 'high', due: daysFromNow(-1), assigneeId: 'u_leo', tripId: 'tr_8', createdAt: daysAgo(3) },
      { id: uid('t'), title: 'Confirm Kanade Ryokan dates with Sofia', status: 'doing', priority: 'medium', due: daysFromNow(1), assigneeId: 'u_maya', tripId: 'tr_6', createdAt: daysAgo(5) },
      { id: uid('t'), title: 'Pay Villa Limone balance', status: 'todo', priority: 'medium', due: daysFromNow(4), assigneeId: 'u_sam', tripId: 'tr_5', createdAt: daysAgo(6) },
      { id: uid('t'), title: 'Follow up on safari proposal', status: 'todo', priority: 'medium', due: daysFromNow(2), assigneeId: 'u_ines', tripId: 'tr_2', createdAt: daysAgo(2) },
      { id: uid('t'), title: 'Draft spring newsletter: Japan in bloom', status: 'todo', priority: 'low', due: daysFromNow(9), assigneeId: 'u_me', tripId: null, createdAt: daysAgo(1) },
      { id: uid('t'), title: 'Renew IATA accreditation', status: 'done', priority: 'medium', due: daysFromNow(-6), assigneeId: 'u_me', tripId: null, createdAt: daysAgo(20) },
    ];
    const docs = [
      { id: 'doc_1', title: 'How we book a trip', pinned: true, updatedAt: daysAgo(6), body: '# How we book a trip\n\n1. **Reply to every inquiry within 24 hours**, even if it\'s just "on it".\n2. Discovery call before any proposal: budget, pace, must-haves, deal-breakers.\n3. Hold inventory as **options** while the client decides. Watch the expiry dates.\n4. Deposit (30%) confirms the trip. Balance is due 45 days before departure.\n5. Pay suppliers by their deadlines, never later.\n6. Final documents go out 14 days before departure, then a pre-trip call.\n7. Welcome-home call within 3 days of return, then ask for a review.' },
      { id: 'doc_2', title: 'Pre-departure checklist', pinned: false, updatedAt: daysAgo(20), body: '# Pre-departure checklist\n\n- [ ] Passports valid 6+ months after return\n- [ ] Visas or eTAs approved\n- [ ] Travel insurance issued\n- [ ] Every booking confirmed, with references\n- [ ] Balance received\n- [ ] Suppliers paid\n- [ ] Final documents sent (itinerary, vouchers, emergency contacts)\n- [ ] Pre-trip call done' },
      { id: 'doc_3', title: 'Japan notes for clients', pinned: false, updatedAt: daysAgo(30), body: '# Japan notes for clients\n\n- Carry some cash: smaller restaurants and shrines may not take cards.\n- Shoes off in ryokan rooms and many restaurants.\n- Forward big luggage between cities with *takkyubin*.\n- Cherry blossom peak shifts every year. Keep a week of flexibility.\n\n*Always check current entry rules on the official government site before departure.*' },
      { id: 'doc_4', title: 'Supplier terms cheat sheet', pinned: false, updatedAt: daysAgo(12), body: '# Supplier terms\n\n| Supplier | Commission | Deposit | Final payment |\n|---|---|---|---|\n| Kanade Ryokan | 10% | none | 30 days before |\n| Mara Horizon Safaris | 15% | 30% | 60 days before |\n| Villa Limone | 12% | 40% | 25 days before |\n| Wayguard Insurance | 25% | full | at issue |' },
    ];
    const automations = [
      { id: 'au_1', name: 'When a trip is booked, start the paperwork', enabled: true, trigger: { type: 'trip_stage', stage: 'booked' }, actions: [{ type: 'create_task', title: 'Send booking confirmation' }, { type: 'create_task', title: 'Collect passport details' }, { type: 'notify' }], runs: 14 },
      { id: 'au_2', name: 'Move trips to Traveling and Home on their dates', enabled: true, trigger: { type: 'trip_dates' }, actions: [{ type: 'notify' }], runs: 22 },
      { id: 'au_3', name: 'Flag inquiries waiting more than a day', enabled: true, trigger: { type: 'inquiry_sla', days: 1 }, actions: [{ type: 'notify' }], runs: 9 },
      { id: 'au_4', name: 'Warn before supplier holds expire', enabled: true, trigger: { type: 'option_expiring', days: 3 }, actions: [{ type: 'notify' }], runs: 11 },
      { id: 'au_5', name: 'Remind about client balances', enabled: true, trigger: { type: 'balance_due', days: 7 }, actions: [{ type: 'notify' }], runs: 8 },
      { id: 'au_6', name: 'Check passports against return dates', enabled: true, trigger: { type: 'passport_check' }, actions: [{ type: 'notify' }, { type: 'create_task', title: 'Passport needs renewal' }], runs: 3 },
      { id: 'au_7', name: 'Send final documents 14 days out', enabled: true, trigger: { type: 'docs_due', days: 14 }, actions: [{ type: 'create_task', title: 'Send final documents' }], runs: 12 },
      { id: 'au_8', name: 'Welcome-home call and review request', enabled: true, trigger: { type: 'post_trip', days: 3 }, actions: [{ type: 'create_task', title: 'Welcome-home call & review request' }], runs: 10 },
      { id: 'au_9', name: 'Birthday notes for travelers', enabled: false, trigger: { type: 'birthday', days: 7 }, actions: [{ type: 'create_task', title: 'Send a birthday note' }], runs: 0 },
    ];
    return {
      version: 1,
      settings: { companyName: 'Altitude Voyages', userName: '', currency: 'USD', theme: 'auto', apiKey: '', model: 'claude-opus-5-5', confirmAI: true, density: 'cozy', goal: 400000, homeAirport: 'San Francisco', markup: 18, depositPct: 30, balanceDays: 45 },
      team, travelers, suppliers, trips, payments, activities, tasks, docs, automations,
      notifications: [],
    };
  }

  /** A date of birth whose next birthday is `inDays` from today (negative = recently passed). */
  function birthday(inDays, age) {
    const d = new Date(Date.now() + inDays * DAY);
    d.setFullYear(d.getFullYear() - age);
    return d.toISOString().slice(0, 10);
  }

  // ---------- persistence ----------
  function normalize(data) {
    const base = seed();
    for (const c of COLLECTIONS) if (!Array.isArray(data[c])) data[c] = base[c];
    data.settings = Object.assign({}, base.settings, data.settings || {});
    for (const t of data.trips) { t.items = Array.isArray(t.items) ? t.items : []; t.offers = Array.isArray(t.offers) ? t.offers : []; t.origin = t.origin || ''; t.visas = t.visas || {}; t.checklist = t.checklist || {}; t.travelerIds = t.travelerIds || (t.leadId ? [t.leadId] : []); }
    return data;
  }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) { const d = normalize(JSON.parse(raw)); if (d.settings && d.settings.companyName === 'Wildflower Travel Co.') d.settings.companyName = 'Altitude Voyages'; return d; }
    } catch (e) { /* storage blocked or corrupt: fall back to demo data */ }
    return seed();
  }

  let state = load();
  const listeners = new Set();
  let saveTimer = null;
  const history = []; // undo stack of snapshots

  function persist() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
      if (Store.onSave) Store.onSave(state);
    }, 120);
  }
  function emit(change) { persist(); listeners.forEach((fn) => { try { fn(change); } catch (e) { console.error(e); } }); }
  let batching = 0;
  function snapshot() { if (batching) return; history.push(JSON.stringify(state)); if (history.length > 30) history.shift(); }

  // ---------- public API ----------
  const Store = {
    STAGES, ITEM_TYPES, SUPPLIER_TYPES, uid, DAY, addDays,
    get state() { return state; },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    all(col) { return state[col] || []; },
    get(col, id) { return (state[col] || []).find((r) => r.id === id) || null; },
    where(col, pred) { return (state[col] || []).filter(pred); },

    add(col, rec, opts = {}) {
      snapshot();
      const r = Object.assign({ id: uid(col.slice(0, 3)), createdAt: new Date().toISOString() }, rec);
      state[col].unshift(r);
      emit({ type: 'add', col, rec: r });
      if (!opts.skipAutomations) { batching++; try { Store.runAutomations({ type: col + '_created', rec: r }); } finally { batching--; } }
      return r;
    },
    update(col, id, patch, opts = {}) {
      const r = Store.get(col, id);
      if (!r) return null;
      snapshot();
      const before = Object.assign({}, r);
      Object.assign(r, patch);
      if (col === 'trips' && patch.stage && patch.stage !== before.stage) {
        r.stageChangedAt = new Date().toISOString();
        if (['booked', 'ready'].includes(patch.stage) && !r.bookedAt) r.bookedAt = r.stageChangedAt;
        state.activities.unshift({ id: uid('a'), type: 'stage', refType: 'trip', refId: id, text: `Moved from ${stageName(before.stage)} to ${stageName(patch.stage)}`, at: r.stageChangedAt, by: 'u_me' });
        emit({ type: 'update', col, rec: r, before });
        if (!opts.skipAutomations) { batching++; try { Store.runAutomations({ type: 'trip_stage', rec: r, before }); } finally { batching--; } }
        return r;
      }
      emit({ type: 'update', col, rec: r, before });
      return r;
    },
    remove(col, id) {
      snapshot();
      state[col] = state[col].filter((r) => r.id !== id);
      emit({ type: 'remove', col, id });
    },

    // itinerary items live inside their trip
    addItem(tripId, item) {
      const t = Store.get('trips', tripId);
      if (!t) return null;
      snapshot();
      const rec = Object.assign({ id: uid('it'), day: 1, type: 'other', title: 'Untitled', supplierId: null, net: 0, sell: 0, status: 'idea', detail: '', ref: '', nights: 0, optionExpires: '', payBy: '', paid: false }, item);
      t.items.push(rec);
      t.items.sort((a, b) => a.day - b.day);
      emit({ type: 'update', col: 'trips', rec: t });
      return rec;
    },
    updateItem(tripId, itemId, patch) {
      const t = Store.get('trips', tripId);
      const i = t && t.items.find((x) => x.id === itemId);
      if (!i) return null;
      snapshot();
      Object.assign(i, patch);
      t.items.sort((a, b) => a.day - b.day);
      emit({ type: 'update', col: 'trips', rec: t });
      return i;
    },
    removeItem(tripId, itemId) {
      const t = Store.get('trips', tripId);
      if (!t) return;
      snapshot();
      t.items = t.items.filter((x) => x.id !== itemId);
      emit({ type: 'update', col: 'trips', rec: t });
    },

    setSettings(patch) { Object.assign(state.settings, patch); emit({ type: 'settings' }); },
    touch() { emit({ type: 'settings' }); },
    undo() {
      const prev = history.pop();
      if (!prev) return false;
      state = JSON.parse(prev);
      emit({ type: 'undo' });
      return true;
    },
    hydrate(data) {
      state = normalize(data);
      history.length = 0;
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
      listeners.forEach((fn) => { try { fn({ type: 'reset' }); } catch (e) { console.error(e); } });
      Store.runScheduledAutomations();
    },
    canUndo() { return history.length > 0; },
    /** Group several changes (and the automations they trigger) into one undo step. */
    batch(fn) {
      snapshot();
      batching++;
      try { return fn(); } finally { batching--; }
    },
    reset() { snapshot(); const keep = state.settings; state = seed(); state.settings.apiKey = keep.apiKey || ''; emit({ type: 'reset' }); },
    blank() {
      snapshot();
      const s = seed();
      state = Object.assign({}, s, { team: [s.team[0]], travelers: [], suppliers: [], trips: [], payments: [], activities: [], tasks: [], docs: [s.docs[0], s.docs[1]], notifications: [] });
      state.settings = Object.assign({}, s.settings, { companyName: 'My Travel Agency', apiKey: (state.settings || {}).apiKey || '' });
      emit({ type: 'reset' });
    },
    exportJSON() {
      const copy = JSON.parse(JSON.stringify(state));
      copy.settings.apiKey = ''; // never export the key
      return JSON.stringify(copy, null, 2);
    },
    importJSON(text) {
      const data = JSON.parse(text);
      if (!data || typeof data !== 'object' || !Array.isArray(data.trips)) throw new Error('This file does not look like a workspace backup.');
      snapshot();
      const key = state.settings.apiKey;
      state = normalize(data);
      state.settings.apiKey = key;
      emit({ type: 'reset' });
    },
    notify(text, opts = {}) {
      state.notifications.unshift({ id: uid('n'), text, at: new Date().toISOString(), read: false, link: opts.link || null, kind: opts.kind || 'info' });
      state.notifications = state.notifications.slice(0, 80);
      emit({ type: 'notify' });
    },

    // ---------- automations engine ----------
    runAutomations(event) {
      for (const rule of state.automations.filter((a) => a.enabled)) {
        const t = rule.trigger;
        let match = false;
        if (t.type === 'trip_stage' && event.type === 'trip_stage' && event.rec.stage === t.stage) match = true;
        if (t.type === 'traveler_created' && event.type === 'travelers_created') match = true;
        if (t.type === 'trip_created' && event.type === 'trips_created') match = true;
        if (!match) continue;
        rule.runs = (rule.runs || 0) + 1;
        Store.applyActions(rule, event.rec, `${rule.name}: ${event.rec.title || event.rec.name}`);
      }
    },
    applyActions(rule, rec, message, link) {
      const tripId = rec && rec.items ? rec.id : rec && rec.tripId ? rec.tripId : null;
      const label = rec ? (rec.title || rec.name || '') : '';
      for (const act of rule.actions) {
        if (act.type === 'create_task') {
          Store.add('tasks', { title: `${act.title}${label ? ': ' + label : ''}`, status: 'todo', priority: 'medium', due: daysFromNow(1), assigneeId: (rec && rec.ownerId) || 'u_me', tripId }, { skipAutomations: true });
        } else if (act.type === 'notify') {
          Store.notify(message, { kind: 'automation', link: link || (tripId ? '#/trips/' + tripId : null) });
        }
      }
    },
    /** Time-based rules run once per day per record (tracked in rule.seen). */
    runScheduledAutomations() {
      const I = window.Nook && Nook.insights;
      if (!I) return;
      const today = new Date().toISOString().slice(0, 10);
      if (state.settings.lastScheduledRun === today) return;
      state.settings.lastScheduledRun = today;
      const once = (rule, key) => { rule.seen = rule.seen || []; if (rule.seen.includes(key)) return false; rule.seen.push(key); if (rule.seen.length > 300) rule.seen.splice(0, 100); rule.runs = (rule.runs || 0) + 1; return true; };
      for (const rule of state.automations.filter((a) => a.enabled)) {
        const t = rule.trigger;
        const days = t.days || 0;
        if (t.type === 'trip_dates') {
          for (const trip of state.trips) {
            if (['booked', 'ready'].includes(trip.stage) && trip.start <= today && trip.end >= today) { Store.update('trips', trip.id, { stage: 'traveling' }, { skipAutomations: true }); Store.applyActions(rule, trip, `${trip.title} is underway. Bon voyage!`); }
            else if (['booked', 'ready', 'traveling'].includes(trip.stage) && trip.end < today) { Store.update('trips', trip.id, { stage: 'completed' }, { skipAutomations: true }); Store.applyActions(rule, trip, `${trip.title}: travelers are home.`); }
          }
        }
        if (t.type === 'inquiry_sla') {
          for (const trip of state.trips.filter((x) => x.stage === 'inquiry' && I.daysSince(I.lastTouch(x)) >= Math.max(1, days))) if (once(rule, 'sla:' + trip.id + ':' + today)) Store.applyActions(rule, trip, `Inquiry waiting: ${trip.title} (${I.daysSince(I.lastTouch(trip))} days)`);
        }
        if (t.type === 'option_expiring') {
          for (const trip of state.trips) for (const i of trip.items) if (i.status === 'option' && i.optionExpires && i.optionExpires <= daysFromNow(days || 3) && once(rule, 'opt:' + i.id + ':' + i.optionExpires)) Store.applyActions(rule, trip, `Hold expires ${i.optionExpires < today ? 'passed' : 'soon'}: ${i.title} (${trip.title})`);
        }
        if (t.type === 'balance_due') {
          for (const trip of state.trips.filter((x) => ['booked', 'ready'].includes(x.stage))) {
            const s = I.schedule(trip);
            if (s.next && s.next.date <= daysFromNow(days || 7) && once(rule, 'bal:' + trip.id + ':' + s.next.kind + ':' + s.next.date)) Store.applyActions(rule, trip, `${s.next.label} of ${Nook.ui.money(s.next.amount)} ${s.next.date < today ? 'is overdue' : 'is due ' + Nook.ui.dueLabel(s.next.date)}: ${trip.title}`);
          }
        }
        if (t.type === 'passport_check') {
          for (const trip of state.trips.filter((x) => ['proposal', 'booked', 'ready'].includes(x.stage))) for (const tid of trip.travelerIds) {
            const tv = Store.get('travelers', tid); const p = tv && I.passport(tv, trip);
            if (p && p.tone === 'bad' && once(rule, 'pp:' + tid + ':' + trip.id)) Store.applyActions(rule, Object.assign({}, trip, { title: tv.name }), `${tv.name}: ${p.label} for ${trip.title}`);
          }
        }
        if (t.type === 'docs_due') {
          for (const trip of state.trips.filter((x) => ['booked', 'ready'].includes(x.stage) && !x.checklist.docsSent && x.start <= daysFromNow(days || 14) && x.start >= today)) if (once(rule, 'docs:' + trip.id)) Store.applyActions(rule, trip, `Final documents due: ${trip.title}`);
        }
        if (t.type === 'post_trip') {
          for (const trip of state.trips.filter((x) => x.stage === 'completed' && !x.checklist.feedback && x.end >= daysFromNow(-(days || 3) - 7) && x.end <= daysFromNow(-1))) if (once(rule, 'post:' + trip.id)) Store.applyActions(rule, trip, `Welcome ${trip.title} home`);
        }
        if (t.type === 'birthday') {
          for (const tv of state.travelers) { const n = I.nextBirthday(tv); if (n != null && n <= (days || 7) && once(rule, 'bd:' + tv.id + ':' + new Date().getFullYear())) Store.applyActions(rule, Object.assign({}, tv, { title: tv.name }), `${tv.name}'s birthday is ${n === 0 ? 'today' : 'in ' + n + ' days'}`, '#/travelers/' + tv.id); }
        }
      }
      persist();
    },
  };

  function stageName(id) { const s = STAGES.find((x) => x.id === id); return s ? s.name : id; }
  Store.stageName = stageName;
  Store.itemType = (id) => ITEM_TYPES.find((x) => x.id === id) || ITEM_TYPES[ITEM_TYPES.length - 1];
  Store.daysFromNow = daysFromNow;
  Store.daysAgo = daysAgo;

  window.Nook = window.Nook || {};
  window.Nook.store = Store;
})();
