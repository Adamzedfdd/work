/* Nook Travel — Travelers (client profiles, passports, preferences) and
 * Inquiry intake: paste an email or DM, get a traveler + trip + reply task. */
(function () {
  const S = Nook.store, U = Nook.ui, I = Nook.insights;
  let q = '', filter = 'all';
  const COLORS = ['clay', 'sage', 'sky', 'plum', 'honey'];
  const today = () => S.daysFromNow(0);

  const FILTERS = [
    ['all', 'All', () => true],
    ['vip', 'VIP', (v) => v.status === 'vip'],
    ['client', 'Clients', (v) => v.status === 'client'],
    ['lead', 'Leads', (v) => v.status === 'lead'],
    ['passport', 'Passport issues', (v) => { const s = I.travelerStats(v); return (s.next || v.status !== 'lead') && !I.passport(v, s.next || undefined).ok; }],
    ['birthday', 'Birthdays soon', (v) => { const n = I.nextBirthday(v); return n != null && n <= 30; }],
  ];

  Nook.views.travelers = {
    render(id) {
      if (id) return profile(id);
      const st = S.state;
      const f = FILTERS.find((x) => x[0] === filter) || FILTERS[0];
      const ql = q.toLowerCase();
      const rows = st.travelers.filter((v) => f[2](v) && (!ql || [v.name, v.email, v.nationality, (v.tags || []).join(' ')].join(' ').toLowerCase().includes(ql)));
      const html = `
        <div class="page-head">
          <div><h1 class="display-sm">Travelers</h1><p class="muted">${st.travelers.length} people · ${st.travelers.filter((v) => v.status === 'vip').length} VIP · ${st.travelers.filter((v) => v.status === 'lead').length} leads</p></div>
          <div class="row gap-8 wrap">
            <button class="btn btn-ghost" data-action="intake">${U.icon('inbox', 16)} Paste an inquiry</button>
            <button class="btn btn-primary" data-action="new-traveler">${U.icon('plus', 16)} Traveler</button>
          </div>
        </div>
        <div class="toolbar">
          <label class="search-box">${U.icon('search', 16)}<input id="tq" value="${U.esc(q)}" placeholder="Name, email, nationality or interest…" data-live="1" aria-label="Filter travelers"></label>
          ${U.seg('tv-filter', FILTERS.map(([k, l]) => [k, l]), filter)}
        </div>
        <div class="card flush">
          ${rows.length ? `<div class="table-wrap"><table class="table">
            <thead><tr><th>Name</th><th>Status</th><th class="hide-sm">Next trip</th><th class="hide-md">Passport</th><th class="hide-md num">Lifetime</th><th class="hide-sm">Last contact</th></tr></thead>
            <tbody>${rows.map((v) => {
              const s = I.travelerStats(v);
              const p = I.passport(v, s.next || undefined);
              const quiet = I.daysSince(v.lastContactAt);
              const bd = I.nextBirthday(v);
              return `<tr data-href="#/travelers/${v.id}" tabindex="0">
                <td><div class="person-cell">${U.avatar(v.name, v.color)}<div><b>${U.esc(v.name)}${bd != null && bd <= 14 ? ` <span title="Birthday ${bd === 0 ? 'today' : 'in ' + bd + ' days'}">${U.icon('gift', 13, 'tone-good')}</span>` : ''}</b><small class="muted">${U.esc((v.tags || []).slice(0, 3).join(' · ') || v.email || '')}</small></div></div></td>
                <td><span class="chip chip-tv-${v.status}">${v.status === 'vip' ? 'VIP' : U.esc(v.status)}</span></td>
                <td class="hide-sm">${s.next ? `<a href="#/trips/${s.next.id}">${U.esc(s.next.destination)}</a> <small class="muted">${U.date(s.next.start)}</small>` : '<span class="muted">—</span>'}</td>
                <td class="hide-md"><span class="tone-${p.tone} small">${U.icon(p.ok ? 'passport' : 'alert', 12)} ${U.esc(p.ok ? 'OK' : p.label)}</span></td>
                <td class="hide-md num">${s.spend ? U.money(s.spend, { compact: true }) : '<span class="muted">—</span>'}</td>
                <td class="hide-sm"><span class="${quiet > 60 ? 'tone-warn' : ''}">${U.ago(v.lastContactAt)}</span></td>
              </tr>`;
            }).join('')}</tbody></table></div>` : U.empty('No one matches', 'Try another filter, or paste an inquiry to add someone.')}
        </div>`;
      return { title: 'Travelers', html };
    },
    mount(root) {
      const inp = root.querySelector('#tq');
      if (inp) inp.addEventListener('input', () => { q = inp.value; const pos = inp.selectionStart; Nook.render(); const n = document.getElementById('tq'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } });
      rowLinks(root);
    },
  };

  function rowLinks(root) {
    root.querySelectorAll('tr[data-href]').forEach((tr) => {
      tr.addEventListener('click', (e) => { if (!e.target.closest('a,button')) location.hash = tr.dataset.href; });
      tr.addEventListener('keydown', (e) => { if (e.key === 'Enter') location.hash = tr.dataset.href; });
    });
  }
  Nook.rowLinks = rowLinks;

  function profile(id) {
    const v = S.get('travelers', id);
    if (!v) return { title: 'Travelers', html: U.empty('Traveler not found', '', '<a class="btn btn-soft" href="#/travelers">Back</a>') };
    const s = I.travelerStats(v);
    const p = I.passport(v, s.next || undefined);
    const bd = I.nextBirthday(v);
    const tripIds = new Set(s.trips.map((t) => t.id));
    const acts = S.where('activities', (a) => tripIds.has(a.refId) || a.refId === v.id).slice(0, 12);
    const trips = [...s.trips].sort((a, b) => (a.start < b.start ? 1 : -1));
    const html = `
      <a class="back" href="#/travelers">${U.icon('arrowRight', 14, 'flip')} Travelers</a>
      <div class="profile-head">
        ${U.avatar(v.name, v.color, 'xl')}
        <div class="grow"><h1 class="display-sm">${U.esc(v.name)}</h1><p class="muted">${U.esc([v.nationality, v.source ? 'via ' + v.source : ''].filter(Boolean).join(' · '))}</p>
          <div class="row gap-8 wrap mt-8"><span class="chip chip-tv-${v.status}">${v.status === 'vip' ? 'VIP' : U.esc(v.status)}</span>${(v.tags || []).map((t) => `<span class="chip">${U.esc(t)}</span>`).join('')}</div></div>
        <div class="row gap-8 wrap">
          ${v.email ? `<a class="btn btn-ghost" href="mailto:${U.esc(v.email)}">${U.icon('mail', 16)} Email</a>` : ''}
          <button class="btn btn-ghost" data-action="edit-traveler" data-id="${v.id}">${U.icon('edit', 16)} Edit</button>
          <button class="btn btn-ghost" data-action="new-trip" data-traveler="${v.id}">${U.icon('plus', 16)} Trip</button>
          <button class="btn btn-soft" data-action="ask-ai" data-q="${U.esc(`Look at traveler ${v.id} (${v.name}): their trips, preferences and notes. Suggest three specific next-trip ideas they'd love, with the best time to go, then draft a short personal message pitching the strongest one.`)}">${U.icon('sparkle', 16)} Next trip ideas</button>
        </div>
      </div>
      <section class="tiles tiles-3">
        <div class="tile"><div class="tile-label">Lifetime bookings</div><div class="tile-value">${U.money(s.spend, { compact: true })}</div><div class="tile-sub">${s.booked.length} trip${s.booked.length === 1 ? '' : 's'} booked</div></div>
        <div class="tile"><div class="tile-label">Next trip</div><div class="tile-value tile-value-sm">${s.next ? U.esc(s.next.destination) : '—'}</div><div class="tile-sub">${s.next ? U.date(s.next.start, { month: 'short', day: 'numeric', year: 'numeric' }) + ' · ' + S.stageName(s.next.stage) : s.last ? 'Last: ' + U.esc(s.last.destination) + ' ' + U.ago(s.last.end + 'T12:00:00') : 'Nothing planned yet'}</div></div>
        <div class="tile"><div class="tile-label">Passport</div><div class="tile-value tile-value-sm tone-${p.tone}">${p.ok ? 'Valid' : 'Check'}</div><div class="tile-sub">${U.esc(p.label)}</div></div>
      </section>
      <div class="grid-room">
        <div class="stack">
          <div class="card"><div class="card-head"><h2>Trips</h2><button class="link" data-action="new-trip" data-traveler="${v.id}">${U.icon('plus', 14)} New trip</button></div>
            ${trips.length ? `<ul class="list-rows">${trips.map((t) => `<li><a class="list-row" href="#/trips/${t.id}"><span class="grow"><b>${U.esc(t.title)}</b><small class="muted">${U.date(t.start, { month: 'short', day: 'numeric', year: 'numeric' })} · ${I.nights(t)} nights${t.leadId !== v.id ? ' · companion' : ''}</small></span><span class="chip chip-sm chip-st-${t.stage}">${S.stageName(t.stage)}</span><b class="hide-sm">${U.money(I.money(t).value, { compact: true })}</b></a></li>`).join('')}</ul>` : U.empty('No trips yet', 'Start one when they are ready to dream.')}
          </div>
          <div class="card"><div class="card-head"><h2>History</h2></div>
            ${acts.length ? `<ul class="timeline">${acts.map((a) => { const t = S.get('trips', a.refId); return `<li><span class="tl-ic tl-${a.type}">${U.icon({ call: 'phone', email: 'mail', meeting: 'calendar', note: 'note', stage: 'pipeline' }[a.type] || 'note', 14)}</span><div><div>${U.esc(a.text)}</div><small class="muted">${t ? `<a href="#/trips/${t.id}">${U.esc(t.title)}</a> · ` : ''}${U.ago(a.at)}</small></div></li>`; }).join('')}</ul>` : '<p class="muted small">No touchpoints logged yet.</p>'}
          </div>
        </div>
        <div class="stack">
          <div class="card"><div class="card-head"><h2>Details</h2></div>
            <div class="kv-list">
              ${kv('Email', v.email ? `<a href="mailto:${U.esc(v.email)}">${U.esc(v.email)}</a>` : '—')}
              ${kv('Phone', U.esc(v.phone || '—'))}
              ${kv('Birthday', v.dob ? `${U.date(v.dob, { month: 'long', day: 'numeric' })}${bd != null && bd <= 30 ? ` <span class="chip chip-sm chip-good">${bd === 0 ? 'today' : 'in ' + bd + 'd'}</span>` : ''}` : '—')}
              ${kv('Nationality', U.esc(v.nationality || '—'))}
              ${kv('Passport', v.passportExpiry ? `${v.passportLast4 ? '••' + U.esc(v.passportLast4) + ' · ' : ''}<span class="tone-${p.tone}">expires ${U.date(v.passportExpiry, { month: 'short', year: 'numeric' })}</span>` : '<span class="tone-warn">not on file</span>')}
              ${kv('Dietary', U.esc(v.dietary || '—'))}
              ${kv('Loyalty', U.esc(v.loyalty || '—'))}
            </div>
          </div>
          <div class="card"><div class="card-head"><h2>Notes</h2><button class="link" data-action="edit-traveler" data-id="${v.id}">${U.icon('edit', 13)} Edit</button></div><p class="notes">${U.esc(v.notes || 'Nothing yet. Little details (favorite seat, the anniversary, the kid who hates boats) are what make clients come back.')}</p></div>
        </div>
      </div>`;
    return { title: `<a href="#/travelers">Travelers</a> <span class="sep">/</span> ${U.esc(v.name)}`, plainTitle: v.name, html };
  }
  const kv = (k, v) => `<div class="kv"><span>${k}</span><b>${v}</b></div>`;

  // ---------- forms ----------
  function travelerForm(v = {}) {
    return `
      <div class="form-2">${U.field('Full name', U.input('name', v.name || '', 'text', 'required'))}${U.field('Status', U.select('status', [['lead', 'Lead'], ['client', 'Client'], ['vip', 'VIP']], v.status || 'lead'))}</div>
      <div class="form-2">${U.field('Email', U.input('email', v.email || '', 'email'))}${U.field('Phone', U.input('phone', v.phone || '', 'tel'))}</div>
      <div class="form-3">${U.field('Date of birth', U.input('dob', v.dob || '', 'date'))}${U.field('Nationality', U.input('nationality', v.nationality || ''))}${U.field('Source', U.select('source', ['website', 'referral', 'repeat', 'instagram', 'walk-in', 'other'], v.source || 'website'))}</div>
      <div class="form-2">${U.field('Passport expiry', U.input('passportExpiry', v.passportExpiry || '', 'date'))}${U.field('Passport, last 4 digits', U.input('passportLast4', v.passportLast4 || '', 'text', 'inputmode="numeric" maxlength="4" pattern="[0-9A-Za-z]{0,4}"'), 'Keep full passport numbers in your secure booking system, not here.')}</div>
      ${U.field('Interests', U.input('tags', (v.tags || []).join(', '), 'text', 'placeholder="food, design hotels, hiking"'), 'Comma separated')}
      <div class="form-2">${U.field('Dietary needs', U.input('dietary', v.dietary || ''))}${U.field('Loyalty programs', U.input('loyalty', v.loyalty || ''))}</div>
      ${U.field('Notes', U.textarea('notes', v.notes || ''))}`;
  }
  const clean = (v) => ({ name: v.name.trim(), status: v.status, email: v.email.trim(), phone: v.phone.trim(), dob: v.dob, nationality: v.nationality.trim(), source: v.source, passportExpiry: v.passportExpiry, passportLast4: String(v.passportLast4 || '').trim().slice(-4), tags: String(v.tags || '').split(',').map((x) => x.trim()).filter(Boolean), dietary: v.dietary.trim(), loyalty: v.loyalty.trim(), notes: v.notes });

  Object.assign(Nook.actions, {
    'tv-filter': (el) => { filter = el.dataset.v; Nook.render(); },
    'new-traveler': () => U.modal({ title: 'New traveler', wide: true, body: travelerForm(), submitLabel: 'Add traveler', onSubmit: (v) => {
      const r = S.add('travelers', Object.assign(clean(v), { color: COLORS[Math.floor(Math.random() * COLORS.length)], lastContactAt: new Date().toISOString() }));
      U.toast('Traveler added', { undo: true });
      location.hash = '#/travelers/' + r.id;
    } }),
    'edit-traveler': (el) => {
      const v = S.get('travelers', el.dataset.id);
      U.modal({ title: 'Edit traveler', wide: true, body: travelerForm(v), onSubmit: (x) => { S.update('travelers', v.id, clean(x)); U.toast('Saved', { undo: true }); }, danger: { label: 'Delete', onClick: () => { S.remove('travelers', v.id); location.hash = '#/travelers'; U.toast('Traveler deleted', { undo: true }); } } });
    },
  });

  // ---------- inquiry intake ----------
  const REGIONS = {
    asia: ['japan', 'tokyo', 'kyoto', 'thailand', 'vietnam', 'bali', 'indonesia', 'india', 'sri lanka', 'maldives', 'china', 'korea', 'singapore', 'cambodia', 'nepal', 'bhutan', 'philippines', 'malaysia', 'laos'],
    europe: ['italy', 'amalfi', 'rome', 'tuscany', 'france', 'paris', 'spain', 'portugal', 'lisbon', 'greece', 'iceland', 'ireland', 'scotland', 'england', 'germany', 'switzerland', 'austria', 'croatia', 'norway', 'sweden', 'denmark', 'netherlands', 'europe', 'alps', 'rail'],
    africa: ['kenya', 'tanzania', 'safari', 'south africa', 'botswana', 'namibia', 'morocco', 'egypt', 'rwanda', 'uganda', 'zambia', 'zimbabwe', 'serengeti', 'masai mara'],
  };
  const PLACES = [...new Set(Object.values(REGIONS).flat().filter((x) => !['safari', 'rail', 'europe', 'alps'].includes(x)).concat(['mexico', 'peru', 'costa rica', 'argentina', 'chile', 'patagonia', 'new zealand', 'australia', 'canada', 'usa', 'hawaii', 'caribbean', 'jordan', 'turkey', 'dubai', 'oman']))];
  const cap = (s) => s.replace(/\b\w/g, (c) => c.toUpperCase());

  /** Best designer for a destination: specialty match, then lightest open load. */
  function suggestOwner(dest) {
    const d = String(dest || '').toLowerCase();
    const region = Object.keys(REGIONS).find((r) => REGIONS[r].some((w) => d.includes(w)));
    const load = (m) => S.where('trips', (t) => t.ownerId === m.id && I.isOpen(t)).length;
    const team = S.all('team').filter((m) => m.status !== 'inactive');
    const fits = team.filter((m) => region && (m.specialty || '').toLowerCase().includes(region));
    const pool = fits.length ? fits : team.filter((m) => /travel designer|founder/i.test(m.role || ''));
    return (pool.sort((a, b) => load(a) - load(b))[0] || team[0] || { id: 'u_me' }).id;
  }
  Nook.suggestOwner = suggestOwner;

  const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
  function nextDateFor(monthIdx, day) {
    const now = new Date();
    let y = now.getFullYear();
    const d = new Date(y, monthIdx, day || 1, 12);
    if (d < now) y++;
    return new Date(y, monthIdx, day || 1, 12).toISOString().slice(0, 10);
  }

  /** Offline parser: good enough to prefill the form; the human checks it. */
  function localParse(text) {
    const lower = text.toLowerCase();
    const email = (text.match(/[\w.+-]+@[\w-]+\.[\w.-]+/) || [''])[0];
    const phone = ((text.match(/\+?\d[\d\s().-]{7,}\d/) || [''])[0] || '').trim();
    let name = '';
    const m1 = text.match(/(?:my name is|i am|i'm|this is)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z'-]+)?)/);
    const m2 = text.match(/(?:thanks|thank you|cheers|best|regards|warmly|xo)[,!.]?\s*\n+\s*([A-Z][a-z]+(?:\s+[A-Z][a-z'-]+)?)/i);
    if (m1) name = m1[1]; else if (m2) name = m2[1];
    else if (email) name = cap(email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\d+/g, '').trim());
    const destination = cap(PLACES.find((p) => new RegExp('\\b' + p + '\\b').test(lower)) || '');
    let adults = 2, children = 0;
    const a = lower.match(/(\d+)\s+adults?/); if (a) adults = +a[1];
    const k = lower.match(/(\d+)\s+(?:kids|children|child)/); if (k) children = +k[1];
    const fam = lower.match(/(?:family|group|party) of (\d+)/); if (fam && !a) { adults = Math.max(1, +fam[1] - children); }
    if (/\b(just me|solo|by myself)\b/.test(lower)) adults = 1;
    const ages = lower.match(/\((?:ages?\s*)?(\d+)\s*(?:and|&|,)\s*(\d+)\)/); if (ages && !k && /kids|children/.test(lower)) children = 2;
    let budget = 0;
    const b = text.match(/(?:\$|€|£|usd|eur|gbp)\s?([\d,.]+)\s?(k)?/i) || text.match(/([\d,.]+)\s?(k)?\s?(?:usd|eur|gbp|dollars|euros|pounds)/i);
    if (b) { budget = parseFloat(b[1].replace(/,/g, '')); if (b[2]) budget *= 1000; }
    let start = '', end = '';
    const iso = text.match(/(\d{4}-\d{2}-\d{2})/g);
    if (iso) { start = iso[0]; end = iso[1] || ''; }
    else {
      const mi = MONTHS.findIndex((mm) => new RegExp('\\b' + mm + '|\\b' + mm.slice(0, 3) + '\\b').test(lower));
      if (mi >= 0) { const dm = lower.match(new RegExp('(?:' + MONTHS[mi].slice(0, 3) + '\\w*)\\s+(\\d{1,2})')); start = nextDateFor(mi, dm ? +dm[1] : 10); }
    }
    let nights = 0;
    const n = lower.match(/(\d+)\s*(nights?|days?|weeks?)/); if (n) nights = /week/.test(n[2]) ? +n[1] * 7 : /day/.test(n[2]) ? Math.max(1, +n[1] - 1) : +n[1];
    if (!nights && /two weeks|fortnight/.test(lower)) nights = 14;
    if (!nights && /a week|one week/.test(lower)) nights = 7;
    if (start && !end) end = S.addDays(start, nights || 7);
    const tripType = /honeymoon|anniversary/.test(lower) ? 'honeymoon' : /kids|children|family/.test(lower) ? 'family' : /safari|hike|trek|adventure/.test(lower) ? 'adventure' : /beach|island|villa/.test(lower) ? 'beach' : /group|friends/.test(lower) ? 'group' : 'leisure';
    const tags = ['food', 'wine', 'beach', 'hiking', 'culture', 'wellness', 'yoga', 'photography', 'design hotels', 'wildlife', 'history', 'luxury', 'adventure'].filter((t) => lower.includes(t));
    const dietary = (lower.match(/\b(vegan|vegetarian|gluten[- ]free|pescatarian|halal|kosher|nut allergy|dairy[- ]free)\b/) || [''])[0];
    return { name, email, phone, destination, start, end, adults, children, budget, tripType, tags, dietary, nationality: '', summary: '', reply: '' };
  }

  async function aiParse(text) {
    const st = S.state;
    const out = await Nook.ai.json(`You are the intake assistant for ${st.settings.companyName}, a travel agency. Today is ${today()}. Extract the trip request from this message. Resolve relative dates ("next spring", "in May") to concrete future dates; if no dates are given, leave them empty.

Message:
"""
${text.slice(0, 6000)}
"""

Reply with only JSON: {"name": string, "email": string, "phone": string, "nationality": string, "destination": string (country or region), "start": "YYYY-MM-DD" or "", "end": "YYYY-MM-DD" or "", "adults": integer, "children": integer, "budget": number (total in ${st.settings.currency}, 0 if unknown), "tripType": one of "leisure","honeymoon","family","adventure","culture","luxury","beach","group","corporate", "tags": string[] (interests), "dietary": string, "summary": string (one sentence for our notes: what they want, must-haves, constraints), "reply": string (a warm, specific first reply from us: thank them, reflect back what they want, ask the 3 most useful questions to shape a proposal, offer a 20-minute call; under 140 words; no sign-off)}`);
    return out && typeof out === 'object' ? out : {};
  }

  function intakeReview(raw, p, viaAI) {
    const st = S.state;
    const emailMatch = p.email && st.travelers.find((v) => v.email && v.email.toLowerCase() === String(p.email).toLowerCase());
    const nameMatch = !emailMatch && p.name && st.travelers.find((v) => v.name.toLowerCase() === String(p.name).toLowerCase());
    const match = emailMatch || nameMatch;
    const dest = String(p.destination || '');
    const start = /^\d{4}-\d{2}-\d{2}$/.test(p.start || '') ? p.start : S.daysFromNow(90);
    const end = /^\d{4}-\d{2}-\d{2}$/.test(p.end || '') && p.end >= start ? p.end : S.addDays(start, 7);
    const owner = suggestOwner(dest);
    const ownerRec = S.get('team', owner);
    U.modal({ title: 'New inquiry', wide: true, submitLabel: 'Create trip', body: `
      <p class="muted small">${viaAI ? `${U.icon('sparkle', 12)} Read by Claude.` : 'Read offline with simple rules.'} Check everything before saving.</p>
      <fieldset class="fs"><legend>Traveler</legend>
        ${U.field('Who is this?', U.select('match', [['new', 'New traveler'], ...st.travelers.map((v) => [v.id, v.name + (v.email ? ' · ' + v.email : '')])], match ? match.id : 'new'), match ? `Matched an existing traveler by ${emailMatch ? 'email' : 'name'}.` : '')}
        <div class="form-3">${U.field('Name', U.input('name', p.name || ''))}${U.field('Email', U.input('email', p.email || '', 'email'))}${U.field('Phone', U.input('phone', p.phone || ''))}</div>
      </fieldset>
      <fieldset class="fs"><legend>Trip</legend>
        <div class="form-2">${U.field('Destination', U.input('destination', dest, 'text', 'required'))}${U.field('Trip name', U.input('title', dest ? `${dest} ${({ honeymoon: 'honeymoon', family: 'family trip', adventure: 'adventure', group: 'group trip', beach: 'escape', luxury: 'escape' })[p.tripType] || 'trip'}${p.name ? ' for ' + String(p.name).split(' ')[0] : ''}` : '', 'text', 'required'))}</div>
        <div class="form-3">${U.field('Departure', U.input('start', start, 'date', 'required'))}${U.field('Return', U.input('end', end, 'date', 'required'))}${U.field('Budget', U.input('budget', Math.round(+p.budget || 0) || '', 'number', 'min="0" step="100"'))}</div>
        <div class="form-3">${U.field('Adults', U.input('adults', Math.max(1, +p.adults || 2), 'number', 'min="1"'))}${U.field('Children', U.input('children', Math.max(0, +p.children || 0), 'number', 'min="0"'))}${U.field('Style', U.select('tripType', ['leisure', 'honeymoon', 'family', 'adventure', 'culture', 'luxury', 'beach', 'group', 'corporate'], p.tripType || 'leisure'))}</div>
        <div class="form-2">${U.field('Travel designer', U.select('ownerId', st.team.map((m) => [m.id, m.name + (m.specialty ? ' · ' + m.specialty : '')]), owner), ownerRec ? `Suggested: ${ownerRec.name.split(' ')[0]}, by specialty and current workload.` : '')}${U.field('Source', U.select('source', ['website', 'referral', 'repeat', 'instagram', 'walk-in', 'other'], match ? 'repeat' : 'website'))}</div>
        ${U.field('Notes', U.textarea('notes', [p.summary, (p.tags || []).length ? 'Interests: ' + p.tags.join(', ') : '', p.dietary ? 'Dietary: ' + p.dietary : ''].filter(Boolean).join('\n'), 'rows="3"'))}
      </fieldset>
      ${p.reply ? `<fieldset class="fs"><legend>Suggested first reply</legend><textarea class="input" name="reply" rows="7" id="intake-reply">${U.esc(p.reply)}</textarea><div class="row end mt-8"><button type="button" class="btn btn-ghost btn-sm" id="copy-reply">${U.icon('copy', 14)} Copy reply</button></div></fieldset>` : ''}
      <label class="check-line"><input type="checkbox" name="replyTask" checked> Add a "reply within 24 hours" task</label>`,
      onSubmit: (v) => {
        if (v.match === 'new' && !v.name.trim()) { U.toast('Add the traveler\'s name'); return false; }
        return S.batch(() => createFromIntake(raw, p, v));
      } });
    const btn = document.getElementById('copy-reply');
    if (btn) btn.addEventListener('click', async () => {
      const ta = document.getElementById('intake-reply');
      try { await navigator.clipboard.writeText(ta.value); U.toast('Reply copied'); } catch (e) { ta.select(); U.toast('Selected: press Ctrl+C or ⌘C to copy'); }
    });
  }

  function createFromIntake(raw, p, v) {
    let tvId = v.match !== 'new' ? v.match : null;
    if (!tvId) {
      tvId = S.add('travelers', { name: v.name.trim(), email: v.email.trim(), phone: v.phone.trim(), dob: '', nationality: String(p.nationality || ''), passportLast4: '', passportExpiry: '', status: 'lead', tags: Array.isArray(p.tags) ? p.tags.map(String).slice(0, 8) : [], dietary: String(p.dietary || ''), loyalty: '', notes: '', lastContactAt: new Date().toISOString(), color: COLORS[Math.floor(Math.random() * COLORS.length)], source: v.source }, { skipAutomations: true }).id;
    } else S.update('travelers', tvId, { lastContactAt: new Date().toISOString() });
    const t = S.add('trips', { title: v.title, destination: v.destination, leadId: tvId, travelerIds: [tvId], adults: Math.max(1, +v.adults || 1), children: Math.max(0, +v.children || 0), start: v.start, end: v.end < v.start ? v.start : v.end, stage: 'inquiry', ownerId: v.ownerId, tripType: v.tripType, source: v.source, budget: +v.budget || 0, fee: 0, notes: v.notes, proposalIntro: '', visas: {}, checklist: {}, items: [], offers: [], origin: S.state.settings.homeAirport || '', stageChangedAt: new Date().toISOString() });
    S.add('activities', { type: 'email', refType: 'trip', refId: t.id, text: 'Inquiry received: ' + raw.replace(/\s+/g, ' ').slice(0, 280) + (raw.length > 280 ? '…' : ''), at: new Date().toISOString(), by: v.ownerId }, { skipAutomations: true });
    if (v.replyTask) S.add('tasks', { title: `Reply to ${(S.get('travelers', tvId) || {}).name || 'new inquiry'}`, status: 'todo', priority: 'high', due: today(), assigneeId: v.ownerId, tripId: t.id }, { skipAutomations: true });
    U.toast('Inquiry captured', { undo: true });
    location.hash = '#/trips/' + t.id;
  }

  Nook.actions.intake = () => {
    U.modal({ title: 'Paste an inquiry', wide: true, submitLabel: Nook.ai.online ? 'Read it with AI' : 'Read it', body: `
      <p class="muted small">Paste an email, web form, WhatsApp or Instagram message. ${Nook.ai.online ? 'Claude pulls out the traveler and trip details, picks a designer and drafts your first reply.' : 'We\'ll pull out what we can. Connect Claude for a smarter read and a drafted reply.'}</p>
      ${U.field('Message', U.textarea('raw', '', 'rows="10" required placeholder="Hi! My partner and I are dreaming of Portugal for 10 days in May, budget around $9k. We love food and wine, and I\'m vegetarian. Thanks, Jamie"'))}
      <button type="button" class="link small" id="intake-sample">Try a sample message</button>`,
      onSubmit: (v) => {
        const raw = String(v.raw || '').trim();
        if (!raw) return false;
        (async () => {
          let p = localParse(raw), viaAI = false;
          if (await Nook.ai.available()) {
            U.toast('Reading the inquiry…', { ms: 4000 });
            try { const a = await aiParse(raw); p = Object.assign({}, p, Object.fromEntries(Object.entries(a).filter(([, x]) => x !== '' && x != null && !(Array.isArray(x) && !x.length)))); viaAI = true; } catch (e) { const msg = Nook.ai.errorCopy(e); if (msg) U.toast(msg + ' Using the offline reader.', { kind: 'bad' }); }
          }
          intakeReview(raw, p, viaAI);
        })();
      } });
    const s = document.getElementById('intake-sample');
    if (s) s.addEventListener('click', () => {
      const ta = document.querySelector('.modal textarea[name="raw"]');
      if (ta) ta.value = 'Hello Altitude Voyages team!\n\nMy husband and I want to take our two kids (ages 8 and 11) somewhere special next summer. We\'re thinking Costa Rica for about 12 nights in July: rainforest, a zipline or two, and a few lazy beach days at the end. Budget is around $18,000 all in. Our son has a nut allergy.\n\nCould you put something together?\n\nThanks so much,\nJulia Bennett\njulia.bennett@mail.com · +1 312 555 0176';
    });
  };

  Nook.travelers = { localParse, suggestOwner };
})();
