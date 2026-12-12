import Lenis from 'lenis';
import { ROOMS, EVENTS, PARTNERS, TEAM, VOICES, DEPARTMENTS, MOMENTS, LINKS } from './data.js';
import { flag } from './scene/textures.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mq = matchMedia('(max-width: 820px)');
let mobile = mq.matches;

const ICON = {
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l4-4 5 3 3-2 6 5-6 5-4-3-3 2-5-6z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13 7l4 4"/></svg>',
  left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 5l-7 7 7 7"/></svg>',
  right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 5l7 7-7 7"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
};

/* ---------------- event status (from today's date) ---------------- */
const today = new Date(); today.setHours(0, 0, 0, 0);
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
for (const e of EVENTS) {
  if (!e.date) e.status = e.register ? 'open' : 'tba';
  else {
    const d = new Date(e.date + 'T00:00:00');
    e.day = d.getDate(); e.mon = MONTHS[d.getMonth()]; e.year = d.getFullYear();
    e.status = d >= today ? (e.register ? 'open' : 'upcoming') : 'past';
  }
}
const STATUS = { open: 'Registration open', upcoming: 'Upcoming', past: 'Past event', tba: 'Date to be announced' };
const dateBox = (e) => e.date
  ? `<div class="date-box"><b>${e.day}</b><small>${e.mon}</small></div>`
  : '<div class="date-box tba"><b>TBA</b><small>2026</small></div>';
const roomEvents = (key) => EVENTS.filter((e) => e.room === key);
const roomChip = (key) => {
  const ev = roomEvents(key);
  if (!ev.length) return key === 'courtyard' ? '<span class="chip info">Start here</span>' : '';
  if (ev.some((e) => e.status === 'open')) return '<span class="chip open">Registration open</span>';
  if (ev.some((e) => e.status === 'upcoming')) return '<span class="chip upcoming">Upcoming</span>';
  return `<span class="chip past">${ev.length} past event${ev.length > 1 ? 's' : ''}</span>`;
};

/* ---------------- static content ---------------- */
function renderContent() {
  // rooms panel
  $('#roomsPanel').innerHTML = `<header><span>The House</span><span>${ROOMS.length} rooms</span></header>` + ROOMS.map((r, i) => `
    <button class="room-row" data-room="${r.key}" data-i="${i}">
      <span class="no">${r.no}</span>
      <span><b>${esc(r.name)}</b><small>${esc(r.pillar)}</small></span>
      ${roomChip(r.key)}
    </button>`).join('');

  // room tags
  $('#roomTags').innerHTML = ROOMS.map((r) => `<button class="tag" data-room="${r.key}" tabindex="-1"><span class="n">${r.no}</span><span class="l">${esc(r.name.replace('The ', ''))}</span></button>`).join('');

  // programme
  const pills = [['all', 'All'], ...ROOMS.filter((r) => r.key !== 'courtyard').map((r) => [r.key, r.pillar])];
  $('#eventFilters').innerHTML = pills.map(([k, l], i) => `<button data-f="${k}" aria-pressed="${i === 0}">${esc(l)}</button>`).join('');
  $('#events').innerHTML = EVENTS.map((e) => {
    const room = ROOMS.find((r) => r.key === e.room);
    const actions = [];
    if (e.register && e.status !== 'past') actions.push(`<a class="btn btn-navy" href="${e.register}" target="_blank" rel="noopener">Register</a>`);
    if (e.status === 'past') actions.push(`<a class="btn btn-line" href="${LINKS.instagram}" target="_blank" rel="noopener">See photos</a>`);
    actions.push(`<button class="btn btn-line" data-open-room="${e.room}">Visit ${esc(room.name.replace('The ', 'the '))}</button>`);
    return `<article class="event reveal" data-room="${e.room}">
      <div class="event-media"><img src="${e.photo}" alt="" loading="lazy">${dateBox(e)}</div>
      <div class="event-body">
        <div class="event-top"><span class="chip ${e.status}">${STATUS[e.status]}</span><span class="chip info">${room.no} · ${esc(room.pillar)}</span></div>
        <h3>${esc(e.title)}</h3>
        ${e.subtitle ? `<p class="sub">${esc(e.subtitle)}</p>` : ''}
        <ul class="event-meta">
          <li>${ICON.pin}<span>${esc(e.place)}</span></li>
          ${e.partner ? `<li>${ICON.hand}<span>With ${esc(e.partner)}</span></li>` : ''}
          <li>${ICON.clock}<span>${e.date ? `${e.day} ${e.mon} ${e.year}${e.time ? ` · ${e.time}` : ''} · ` : ''}${esc(e.format)}</span></li>
        </ul>
        <p class="text">${esc(e.text)}</p>
        <div class="event-actions">${actions.join('')}</div>
      </div>
    </article>`;
  }).join('');
  $('#moments').innerHTML = MOMENTS.map(([src, cap]) => `<figure><img src="${src}" alt="${esc(cap)}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>`).join('');

  // partners
  $('#partnerList').innerHTML = PARTNERS.map((p, i) => `<li><button data-seat="${i}"><canvas width="60" height="40" data-flag="${p.flag}"></canvas><span><b>${esc(p.name)}</b><small>${esc(p.place)}<span class="note"> · ${esc(p.note)}</span></small></span></button></li>`).join('');
  $$('#partnerList canvas').forEach((c) => {
    const src = flag(c.dataset.flag).image;
    c.getContext('2d').drawImage(src, 0, 0, 60, 40);
  });
  $('#seatTags').innerHTML = SEATS.map((s, i) => `<span class="tag seat${s.you ? ' you' : ''}" data-i="${i}">${esc(s.tag)}</span>`).join('');

  // team
  $('#teamGrid').innerHTML = TEAM.map((t) => {
    const ini = t.name.split(' ').filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).slice(0, 2).join('');
    return `<article class="person reveal"><div class="mono">${ini}</div><div><h3>${esc(t.name)}</h3><p class="role">${esc(t.role)}</p><p>${esc(t.text)}</p></div></article>`;
  }).join('');
  $('#voices').innerHTML = VOICES.map(([n, r]) => `<li class="reveal"><b>${esc(n)}</b><span>${esc(r)}</span></li>`).join('');

  // join
  $('#paths').innerHTML = `
    <a class="path" href="${LINKS.whatsappGroup}" target="_blank" rel="noopener"><span class="ic wa">${ICON.wa}</span><span><b>Join the community</b><small>Our WhatsApp group: events, calls for applications and news.</small></span><span class="arr">→</span></a>
    <details><summary><span class="ic">${ICON.pen}</span><span><b>Apply to a department</b><small>Six youth-led teams are recruiting.</small></span><span class="arr">›</span></summary>
      <ul class="depts">${DEPARTMENTS.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(n)}<span aria-hidden="true">↗</span></a></li>`).join('')}</ul>
    </details>
    <a class="path" href="${LINKS.call}" target="_blank" rel="noopener"><span class="ic">${ICON.cal}</span><span><b>Book a 30-minute call</b><small>Partnerships, speaking invitations and questions.</small></span><span class="arr">→</span></a>`;
  $('#contact').innerHTML = [
    [LINKS.email, LINKS.emailText], [LINKS.whatsappChat, 'WhatsApp ' + LINKS.phoneText], [LINKS.instagram, 'Instagram'], [LINKS.substack, 'Substack'], [LINKS.x, 'X'],
  ].map(([h, t]) => `<li><a href="${h}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(t)}</a></li>`).join('');
}

/* ---------------- seats around the table ---------------- */
// Your seat at 180° (facing the host at 0°); partners fill the other six places.
const DEG = Math.PI / 180;
const partnerAngles = [135, 90, 45, -45, -90, -135];
const SEATS = [
  ...PARTNERS.map((p, i) => p.host
    ? { angle: 0, name: 'The EN Foundation', sub: 'Host', style: 'navy', flag: 'en', tag: 'The EN Foundation' }
    : { angle: partnerAngles[i] * DEG, name: p.short, sub: p.place, style: 'white', flag: p.flag, tag: p.short }),
  { angle: Math.PI, name: 'Your name', sub: 'Your seat', style: 'gold', you: true, tag: 'Your seat' },
];
const YOU = SEATS.length - 1;

/* ---------------- camera shots ---------------- */
function shots() {
  const a = innerWidth / innerHeight;
  const m = mobile;
  const far = m ? Math.max(1, 1.05 / a) : Math.max(1, 1.45 / a);   // keep the whole house in frame on narrow screens
  const near = m ? Math.max(1, Math.sqrt(0.95 / a)) : 1;
  const fovAdd = m ? 10 : 0;
  const S = {
    hero: { target: [0, 0, 0], r: 84 * far, polar: 10, az: 25, fov: 28 + fovAdd, ox: m ? 0 : 0.42, oy: m ? -0.64 : -0.02 },
    about: { target: [0, 0.6, 0], r: 31 * near, polar: 50, az: 35, fov: 30 + fovAdd, ox: m ? 0 : -0.34, oy: m ? 0.42 : 0.02 },
    explore: { target: [0, 0, 0], r: 55 * far * (m ? 0.8 : 1), polar: 47, az: 40, fov: 30 + fovAdd, ox: m ? 0 : 0.24, oy: m ? -0.12 : 0.06 },
    table: { target: [-3.5, 0.6, -7.5], r: 14 * near, polar: 28, az: 15, fov: 32 + fovAdd, ox: m ? 0 : 0.3, oy: m ? 0.42 : 0.02 },
    seat: { target: [-2.7, 0.84, -7.5], r: 4.75, polar: 80, az: -90, fov: 44 + fovAdd, ox: m ? 0 : 0.3, oy: m ? 0.38 : 0.02 },
    // rooms (opened from the explorer)
    courtyard: { target: [0, 0.6, 0], r: 15 * near, polar: 50, az: 35, fov: 32 + fovAdd, ox: m ? 0 : 0.3, oy: m ? 0.38 : 0 },
    hall: { target: [-3.5, 0.6, -7.5], r: 15 * near, polar: 40, az: 20, fov: 32 + fovAdd, ox: m ? 0 : 0.3, oy: m ? 0.38 : 0 },
    studio: { target: [7.5, 0.6, -3.5], r: 16.5 * near, polar: 42, az: -60, fov: 32 + fovAdd, ox: m ? 0 : 0.3, oy: m ? 0.38 : 0 },
    salon: { target: [3.5, 0.6, 7.5], r: 16 * near, polar: 42, az: 160, fov: 32 + fovAdd, ox: m ? 0 : 0.3, oy: m ? 0.38 : 0 },
    gallery: { target: [-7.5, 0.6, 3.5], r: 16 * near, polar: 44, az: 70, fov: 32 + fovAdd, ox: m ? 0 : 0.3, oy: m ? 0.38 : 0 },
  };
  return S;
}
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
function mix(A, B, t) {
  let daz = ((B.az - A.az + 540) % 360) - 180;
  return {
    target: A.target.map((v, i) => lerp(v, B.target[i], t)),
    r: lerp(A.r, B.r, t), polar: lerp(A.polar, B.polar, t), az: A.az + daz * t,
    fov: lerp(A.fov, B.fov, t), ox: lerp(A.ox, B.ox, t), oy: lerp(A.oy, B.oy, t),
  };
}

/* ---------------- boot ---------------- */
renderContent();

let stage = null;
let SH = shots();
const anchors = [];
function measure() {
  anchors.length = 0;
  for (const el of $$('section[data-shot]')) {
    const r = el.getBoundingClientRect();
    anchors.push({ key: el.dataset.shot, el, y: r.top + scrollY + r.height / 2, h: r.height });
  }
}

function webglOK() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch { return false; }
}

const loaderBar = $('.loader-bar i');
const setLoad = (p) => { if (loaderBar) loaderBar.style.width = `${Math.round(p * 100)}%`; };
setLoad(0.2);

async function boot() {
  try { await Promise.race([document.fonts.load('800 40px Archivo'), new Promise((r) => setTimeout(r, 2500))]); } catch {}
  setLoad(0.5);
  if (webglOK()) {
    try {
      const { createStage } = await import('./scene/stage.js');
      stage = createStage($('#gl'), { seats: SEATS, mobile, reduced });
      document.body.classList.add('gl');
    } catch (err) {
      console.warn('3D disabled:', err);
      stage = null;
    }
  }
  if (!stage) document.body.classList.add('no-gl');
  setLoad(1);
  measure();
  requestAnimationFrame(() => setTimeout(() => document.body.classList.add('ready'), stage ? 350 : 0));
  start();
}

/* ---------------- scroll ---------------- */
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 });
}
function scrollToEl(el, offset = 0) {
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.4 });
  else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const el = $(a.getAttribute('href'));
  if (!el) return;
  e.preventDefault();
  closeMenu();
  scrollToEl(el, a.getAttribute('href') === '#top' ? 0 : 0);
});

/* ---------------- nav ---------------- */
const nav = $('#nav');
const menuBtn = $('#menuBtn');
function closeMenu() { $('#navLinks').classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
menuBtn.addEventListener('click', () => {
  const open = !$('#navLinks').classList.contains('open');
  $('#navLinks').classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
});

/* ---------------- reveal ---------------- */
const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
$$('.reveal').forEach((el) => io.observe(el));

/* ---------------- explorer ---------------- */
const explore = $('#house');
const card = $('#roomCard');
let openRoom = null;
let hoverRoom = null;

function minimap(active) {
  const B = { courtyard: [-4, -4, 8, 8], hall: [-11, -11, 15, 7], studio: [4, -11, 7, 15], salon: [-4, 4, 15, 7], gallery: [-11, -4, 7, 15] };
  return `<svg class="minimap" viewBox="-11.5 -11.5 23 23" role="group" aria-label="Plan of the House">${Object.entries(B).map(([k, [x, z, w, d]]) =>
    `<rect x="${x + 0.25}" y="${z + 0.25}" width="${w - 0.5}" height="${d - 0.5}" rx="0.6" data-room="${k}" class="${k === active ? 'on' : ''}"><title>${esc(ROOMS.find((r) => r.key === k).name)}</title></rect>`).join('')}</svg>`;
}

function showRoom(key, { scroll = true } = {}) {
  const i = ROOMS.findIndex((r) => r.key === key);
  const r = ROOMS[i];
  if (!r) return;
  openRoom = key;
  explore.classList.add('room-open');
  const ev = roomEvents(key);
  const openEv = ev.find((e) => e.status === 'open' && e.register);
  card.innerHTML = `
    <div class="rc-top">
      <button class="rc-back" data-close>${ICON.left}All rooms</button>
      <button class="icon-btn" data-close aria-label="Close">${ICON.close}</button>
    </div>
    <div class="rc-media"><img src="${r.photo}" alt=""></div>
    <div class="rc-body">
      <p class="rc-kicker">${r.no} · ${esc(r.pillar)}</p>
      <h3 tabindex="-1">${esc(r.name)}</h3>
      <p class="rc-tag">${esc(r.tag)}</p>
      <p>${esc(r.text)}</p>
      <ul class="rc-points">${r.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      ${ev.length ? `<div class="rc-events">${ev.map((e) => `<div class="rc-event">${dateBox(e)}<div><strong>${esc(e.title)}</strong><span>${esc(e.place)}</span><br><span class="chip ${e.status}">${STATUS[e.status]}</span></div></div>`).join('')}</div>` : ''}
      <div class="rc-cta">
        ${openEv ? `<a class="btn btn-navy" href="${openEv.register}" target="_blank" rel="noopener">Register</a>` : ''}
        <a class="btn btn-wa" href="${LINKS.whatsappChat}" target="_blank" rel="noopener">${ICON.wa}Ask on WhatsApp</a>
      </div>
    </div>
    <div class="rc-foot">
      ${minimap(key)}
      <span class="rc-count">${i + 1} / ${ROOMS.length}</span>
      <div class="rc-nav">
        <button class="icon-btn" data-step="-1" aria-label="Previous room">${ICON.left}</button>
        <button class="icon-btn" data-step="1" aria-label="Next room">${ICON.right}</button>
      </div>
    </div>`;
  card.hidden = false;
  card.scrollTop = 0;
  if (stage) { stage.resetDrag(); stage.highlightRoom(key); }
  $('#dragHint').classList.toggle('on', !!stage);
  if (scroll) {
    const a = anchors.find((x) => x.key === 'explore');
    if (a && Math.abs(scrollY + innerHeight / 2 - a.y) > 8) scrollToEl(explore);
  }
  requestAnimationFrame(() => $('h3', card)?.focus({ preventScroll: true }));
}
function closeRoom() {
  if (!openRoom) return;
  const prev = openRoom;
  openRoom = null;
  explore.classList.remove('room-open');
  card.hidden = true;
  if (stage) { stage.resetDrag(); stage.highlightRoom(null); }
  $(`.room-row[data-room="${prev}"]`)?.focus({ preventScroll: true });
}
card.addEventListener('click', (e) => {
  if (e.target.closest('[data-close]')) return closeRoom();
  const st = e.target.closest('[data-step]');
  if (st) {
    const i = ROOMS.findIndex((r) => r.key === openRoom);
    return showRoom(ROOMS[(i + Number(st.dataset.step) + ROOMS.length) % ROOMS.length].key, { scroll: false });
  }
  const mm = e.target.closest('rect[data-room]');
  if (mm) showRoom(mm.dataset.room, { scroll: false });
});
$('#roomsPanel').addEventListener('click', (e) => { const b = e.target.closest('[data-room]'); if (b) showRoom(b.dataset.room); });
$('#roomsPanel').addEventListener('pointerover', (e) => { const b = e.target.closest('[data-room]'); setHover(b ? b.dataset.room : null); });
$('#roomsPanel').addEventListener('pointerleave', () => setHover(null));
$('#roomTags').addEventListener('click', (e) => { const b = e.target.closest('[data-room]'); if (b) showRoom(b.dataset.room); });
$('#roomTags').addEventListener('pointerover', (e) => { const b = e.target.closest('[data-room]'); if (b) setHover(b.dataset.room); });
$('#roomTags').addEventListener('pointerout', (e) => { if (!e.relatedTarget?.closest?.('#roomTags')) setHover(null); });
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-open-room]');
  if (b) showRoom(b.dataset.openRoom);
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeRoom(); closeMenu(); } });

function setHover(key) {
  if (hoverRoom === key) return;
  hoverRoom = key;
  $$('.room-row').forEach((b) => b.classList.toggle('hot', b.dataset.room === key));
  $$('#roomTags .tag').forEach((b) => b.classList.toggle('hot', b.dataset.room === key));
  if (stage && !openRoom) stage.highlightRoom(key);
}

/* ---------------- programme filters ---------------- */
$('#eventFilters').addEventListener('click', (e) => {
  const b = e.target.closest('[data-f]');
  if (!b) return;
  $$('#eventFilters button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  $$('#events .event').forEach((ev) => { ev.hidden = b.dataset.f !== 'all' && ev.dataset.room !== b.dataset.f; });
  measure();
});

/* ---------------- partners ---------------- */
let hotSeat = -1;
function setSeat(i) {
  hotSeat = i;
  $$('#partnerList button').forEach((b) => b.classList.toggle('hot', Number(b.dataset.seat) === i));
  if (stage) stage.highlightSeat(i);
}
$('#partnerList').addEventListener('pointerover', (e) => { const b = e.target.closest('[data-seat]'); setSeat(b ? Number(b.dataset.seat) : -1); });
$('#partnerList').addEventListener('pointerleave', () => setSeat(-1));
$('#partnerList').addEventListener('focusin', (e) => { const b = e.target.closest('[data-seat]'); if (b) setSeat(Number(b.dataset.seat)); });
$('#partnerList').addEventListener('click', (e) => { const b = e.target.closest('[data-seat]'); if (b) setSeat(Number(b.dataset.seat)); });

/* ---------------- your nameplate ---------------- */
const nameInput = $('#yourName');
nameInput.addEventListener('input', () => {
  const v = nameInput.value.trim();
  if (stage) stage.house.seats[YOU].nameplate.draw(v || 'Your name', v ? 'Delegate' : 'Your seat');
  const t = $(`#seatTags .tag[data-i="${YOU}"]`); if (t) t.textContent = v ? v : 'Your seat';
});

/* ---------------- canvas pointer ---------------- */
const gl = $('#gl');
let mode = 'hero';
let drag = null;
gl.addEventListener('pointerdown', (e) => {
  if (!stage) return;
  drag = { x: e.clientX, y: e.clientY, moved: 0, id: e.pointerId };
});
window.addEventListener('pointermove', (e) => {
  if (!stage) return;
  if (drag && e.pointerId === drag.id) {
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.moved += Math.abs(dx) + Math.abs(dy);
    drag.x = e.clientX; drag.y = e.clientY;
    if (openRoom && mode === 'explore') { stage.dragBy(dx, e.pointerType === 'touch' ? 0 : dy); }
    return;
  }
  if (e.target !== gl) return;
  const nx = (e.clientX / innerWidth) * 2 - 1, ny = -(e.clientY / innerHeight) * 2 + 1;
  if (mode === 'explore' && !openRoom) { setHover(stage.pickRoom(nx, ny)); gl.style.cursor = hoverRoom ? 'pointer' : ''; }
  else if (mode === 'table') { const s = stage.pickSeat(nx, ny); setSeat(s); gl.style.cursor = ''; }
  else if (mode === 'explore' && openRoom) gl.style.cursor = 'grab';
  else gl.style.cursor = '';
});
window.addEventListener('pointerup', (e) => {
  if (!stage || !drag || e.pointerId !== drag.id) return;
  const click = drag.moved < 6;
  drag = null;
  if (!click || e.target !== gl) return;
  const nx = (e.clientX / innerWidth) * 2 - 1, ny = -(e.clientY / innerHeight) * 2 + 1;
  if (mode === 'explore' && !openRoom) { const k = stage.pickRoom(nx, ny); if (k) showRoom(k); }
  else if (mode === 'explore' && openRoom) { const k = stage.pickRoom(nx, ny); if (k && k !== openRoom) showRoom(k, { scroll: false }); }
  else if (mode === 'table') setSeat(stage.pickSeat(nx, ny));
});
window.addEventListener('pointercancel', () => { drag = null; });

/* ---------------- loop ---------------- */
function currentShot(t) {
  const vc = scrollY + innerHeight / 2;
  if (!anchors.length) return { shot: SH.hero, key: 'hero', w: 1 };
  let A = anchors[0], B = anchors[0], k = 0;
  if (vc <= anchors[0].y) { A = B = anchors[0]; }
  else if (vc >= anchors[anchors.length - 1].y) { A = B = anchors[anchors.length - 1]; }
  else {
    for (let i = 0; i < anchors.length - 1; i++) if (vc >= anchors[i].y && vc < anchors[i + 1].y) { A = anchors[i]; B = anchors[i + 1]; k = (vc - A.y) / (B.y - A.y); break; }
  }
  const e = smooth(0.18, 0.82, k);
  const sa = { ...SH[A.key] }, sb = { ...SH[B.key] };
  if (!reduced) {
    if (A.key === 'hero') sa.az += t * 4;
    if (B.key === 'hero') sb.az += t * 4;
  }
  const near = e < 0.5 ? A : B;
  // how centred the dominant section is (1 = its centre is at the viewport centre)
  const w = 1 - Math.min(1, Math.abs(vc - near.y) / (innerHeight * 0.5));
  return { shot: mix(sa, sb, e), key: near.key, w };
}

let last = performance.now(), t0 = last;
const tagsRoom = $('#roomTags'), tagsSeat = $('#seatTags');
const roomTagEls = $$('#roomTags .tag');
const seatTagEls = $$('#seatTags .tag');

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  lenis?.raf(now);
  nav.classList.toggle('scrolled', scrollY > 40);

  const { shot, key, w } = currentShot((now - t0) / 1000);
  const prevMode = mode;
  mode = w > 0.55 ? key : 'travel';
  if (prevMode === 'explore' && mode !== 'explore') { if (openRoom && Math.abs(scrollY + innerHeight / 2 - (anchors.find((a) => a.key === 'explore')?.y ?? 0)) > innerHeight * 0.45) closeRoom(); setHover(null); }
  if (prevMode === 'table' && mode !== 'table') setSeat(-1);

  // nav highlight
  $$('.nav-links a:not(.btn)').forEach((a) => a.classList.toggle('active', (a.getAttribute('href') === '#house' && key === 'explore' && w > 0.3) || (a.getAttribute('href') === '#partners' && key === 'table' && w > 0.3)));

  if (stage) {
    let s = shot;
    if (openRoom && (mode === 'explore' || (key === 'explore' && w > 0.2))) s = SH[openRoom];
    stage.setShot(s);
    stage.update(dt);

    // skip rendering while a solid section covers the whole viewport
    const covered = $$('.solid').some((el) => { const r = el.getBoundingClientRect(); return r.top <= 0 && r.bottom >= innerHeight; });
    if (!covered) stage.render();

    // room tags (explorer)
    const showRooms = mode === 'explore' && !openRoom;
    tagsRoom.classList.toggle('show', showRooms);
    if (showRooms || tagsRoom.dataset.was === '1') {
      roomTagEls.forEach((el) => {
        const p = stage.project(stage.roomLabelPos(el.dataset.room));
        el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -100%)`;
      });
    }
    tagsRoom.dataset.was = showRooms ? '1' : '0';
    // seat tags (partners)
    const showSeats = mode === 'table';
    tagsSeat.classList.toggle('show', showSeats);
    if (showSeats) {
      seatTagEls.forEach((el, i) => {
        const p = stage.project(stage.seatLabelPos(i));
        el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -100%)`;
        el.classList.toggle('hidden', mobile && i !== hotSeat && i !== YOU);
        el.classList.toggle('hot', i === hotSeat);
      });
    }
  }
  requestAnimationFrame(frame);
}

function start() {
  requestAnimationFrame(frame);
}

let rT;
addEventListener('resize', () => {
  clearTimeout(rT);
  rT = setTimeout(() => {
    mobile = mq.matches;
    SH = shots();
    stage?.resize();
    measure();
  }, 120);
});
addEventListener('load', measure);
new ResizeObserver(() => measure()).observe(document.body);

boot();
