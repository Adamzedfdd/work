import Lenis from 'lenis';
import { DefaultLoadingManager } from 'three';
import { ROOMS, EVENTS, PARTNERS, TEAM, VOICES, DEPARTMENTS, MOMENTS, LINKS } from './data.js';
import { flag } from './scene/textures.js';
import { createSound } from './sound.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const params = new URLSearchParams(location.search);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || params.has('still');
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const mq = matchMedia('(max-width: 820px)');
let mobile = mq.matches;
document.documentElement.classList.toggle('reduced', reduced);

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
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
};

/* ---------------- event status (from today's date) ---------------- */
const today = new Date(); today.setHours(0, 0, 0, 0);
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
for (const e of EVENTS) {
  if (!e.date) e.status = e.register ? 'open' : 'tba';
  else {
    const d = new Date(e.date + 'T00:00:00');
    e.day = d.getDate(); e.mon = MONTHS[d.getMonth()]; e.year = d.getFullYear(); e.ts = d.getTime();
    e.status = d >= today ? (e.register ? 'open' : 'upcoming') : 'past';
  }
}
// open and upcoming first (soonest first), then past (most recent first)
const ORDER = { open: 0, upcoming: 1, tba: 2, past: 3 };
const AGENDA = [...EVENTS].sort((a, b) => ORDER[a.status] - ORDER[b.status] || (a.status === 'past' ? (b.ts || 0) - (a.ts || 0) : (a.ts || 9e15) - (b.ts || 9e15)));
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

/* ---------------- text splitting for reveals ---------------- */
function splitWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute('aria-label', el.textContent.trim());
  el.innerHTML = words.map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${esc(w)}</span></span>`).join(' ');
}
$$('.words').forEach(splitWords);

/* ---------------- static content ---------------- */
function renderContent() {
  $('#roomsPanel').innerHTML = `<header><span>The House</span><span>${ROOMS.length} rooms</span></header>` + ROOMS.map((r, i) => `
    <button class="room-row" data-room="${r.key}" data-i="${i}">
      <span class="no">${r.no}</span>
      <span><b>${esc(r.name)}</b><small>${esc(r.pillar)}</small></span>
      ${roomChip(r.key)}
    </button>`).join('');
  $('#roomTags').innerHTML = ROOMS.map((r) => `<button class="tag" data-room="${r.key}" tabindex="-1"><span class="n">${r.no}</span><span class="l">${esc(r.name.replace('The ', ''))}</span></button>`).join('');

  // next at the House (hero card)
  const next = AGENDA.find((e) => e.status !== 'past') || AGENDA[0];
  if (next) {
    const nr = ROOMS.find((r) => r.key === next.room);
    $('#nextCard').innerHTML = `<span class="nc-img"><img src="${next.photo}" alt=""></span>
      <span class="nc-body"><small><i class="live"></i>${next.status === 'past' ? 'Latest at the House' : 'Next at the House'}</small>
      <b>${esc(next.title)}</b><span>${esc(next.date ? `${next.day} ${next.mon} · ${next.place}` : STATUS[next.status])} · ${esc(nr.pillar)}</span></span>
      <span class="nc-arr">${ICON.arrow}</span>`;
  }

  // programme: editorial agenda
  const pills = [['all', 'All'], ...ROOMS.filter((r) => r.key !== 'courtyard').map((r) => [r.key, r.pillar])];
  $('#eventFilters').innerHTML = pills.map(([k, l], i) => `<button data-f="${k}" aria-pressed="${i === 0}">${esc(l)}</button>`).join('');
  $('#events').innerHTML = AGENDA.map((e, n) => {
    const room = ROOMS.find((r) => r.key === e.room);
    const actions = [];
    if (e.register && e.status !== 'past') actions.push(`<a class="btn btn-navy" href="${e.register}" target="_blank" rel="noopener">Register</a>`);
    if (e.status === 'past') actions.push(`<a class="btn btn-line" href="${LINKS.instagram}" target="_blank" rel="noopener">See photos</a>`);
    actions.push(`<button class="btn btn-line" data-open-room="${e.room}">Visit ${esc(room.name.replace('The ', 'the '))}</button>`);
    const open = n === 0;
    return `<li class="ag reveal${open ? ' open' : ''}" data-room="${e.room}" data-photo="${e.photo}">
      <button class="ag-head" aria-expanded="${open}" aria-controls="ag-${n}">
        <span class="ag-date">${e.date ? `<b>${e.day}</b><small>${e.mon} ${e.year}</small>` : '<b>TBA</b><small>2026</small>'}</span>
        <span class="ag-title"><b>${esc(e.title)}</b><small>${esc(e.place)}</small></span>
        <span class="ag-tags"><span class="chip ${e.status}">${STATUS[e.status]}</span><span class="chip info">${room.no} · ${esc(room.pillar)}</span></span>
        <span class="ag-plus" aria-hidden="true"></span>
      </button>
      <div class="ag-body" id="ag-${n}"><div class="ag-inner"><div class="ag-grid">
        <div class="ag-media"><img src="${e.photo}" alt="" loading="lazy"></div>
        <div class="ag-text">
          ${e.subtitle ? `<p class="sub">${esc(e.subtitle)}</p>` : ''}
          <ul class="event-meta">
            <li>${ICON.pin}<span>${esc(e.place)}</span></li>
            ${e.partner ? `<li>${ICON.hand}<span>With ${esc(e.partner)}</span></li>` : ''}
            <li>${ICON.clock}<span>${e.date ? `${e.day} ${e.mon} ${e.year}${e.time ? ` · ${e.time}` : ''} · ` : ''}${esc(e.format)}</span></li>
          </ul>
          <p class="text">${esc(e.text)}</p>
          <div class="event-actions">${actions.join('')}</div>
        </div>
      </div></div></div>
    </li>`;
  }).join('');
  $('#moments').innerHTML = MOMENTS.map(([src, cap], i) => `<figure class="reveal" style="--d:${i * 70}ms"><img src="${src}" alt="${esc(cap)}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>`).join('');

  // partners
  $('#partnerList').innerHTML = PARTNERS.map((p, i) => `<li><button data-seat="${i}"><canvas width="60" height="40" data-flag="${p.flag}"></canvas><span><b>${esc(p.name)}</b><small>${esc(p.place)}<span class="note"> · ${esc(p.note)}</span></small></span></button></li>`).join('');
  $$('#partnerList canvas').forEach((c) => c.getContext('2d').drawImage(flag(c.dataset.flag).image, 0, 0, 60, 40));
  $('#seatTags').innerHTML = SEATS.map((s, i) => `<span class="tag seat${s.you ? ' you' : ''}" data-i="${i}">${esc(s.tag)}</span>`).join('');

  // team + voices
  $('#teamGrid').innerHTML = TEAM.map((t, i) => {
    const ini = t.name.split(' ').filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).slice(0, 2).join('');
    return `<article class="person reveal" style="--d:${i * 120}ms"><div class="mono">${ini}</div><div><h3>${esc(t.name)}</h3><p class="role">${esc(t.role)}</p><p>${esc(t.text)}</p></div></article>`;
  }).join('');
  const row = (list) => list.map(([n, r]) => `<span class="v"><b>${esc(n)}</b><small>${esc(r)}</small></span><span class="sep" aria-hidden="true">✦</span>`).join('');
  const half = Math.ceil(VOICES.length / 2);
  const a = VOICES.slice(0, half), b = VOICES.slice(half);
  $('#voices').innerHTML = `
    <ul class="sr">${VOICES.map(([n, r]) => `<li>${esc(n)}, ${esc(r)}</li>`).join('')}</ul>
    <div class="mq-row" aria-hidden="true"><div class="mq-track">${row(a)}${row(a)}${row(a)}</div></div>
    <div class="mq-row rev" aria-hidden="true"><div class="mq-track">${row(b)}${row(b)}${row(b)}</div></div>`;

  // join
  const pathsHTML = `
    <a class="path" href="${LINKS.whatsappGroup}" target="_blank" rel="noopener"><span class="ic wa">${ICON.wa}</span><span><b>Join the community</b><small>Our WhatsApp group: events, calls for applications and news.</small></span><span class="arr">→</span></a>
    <details><summary><span class="ic">${ICON.pen}</span><span><b>Apply to a department</b><small>Six youth-led teams are recruiting.</small></span><span class="arr">›</span></summary>
      <ul class="depts">${DEPARTMENTS.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(n)}<span aria-hidden="true">↗</span></a></li>`).join('')}</ul>
    </details>
    <a class="path" href="${LINKS.call}" target="_blank" rel="noopener"><span class="ic">${ICON.cal}</span><span><b>Book a 30-minute call</b><small>Partnerships, speaking invitations and questions.</small></span><span class="arr">→</span></a>`;
  $('#paths').innerHTML = pathsHTML;
  $('#seatedActions').innerHTML = `
    <a class="btn btn-wa" href="${LINKS.whatsappGroup}" target="_blank" rel="noopener">${ICON.wa}Join the community</a>
    <a class="btn btn-gold" href="#join" data-stand>Apply to a department</a>
    <a class="btn btn-ghost" href="${LINKS.call}" target="_blank" rel="noopener">${ICON.cal}Book a call</a>`;
  const contacts = [[LINKS.email, LINKS.emailText], [LINKS.whatsappChat, 'WhatsApp ' + LINKS.phoneText], [LINKS.instagram, 'Instagram'], [LINKS.substack, 'Substack'], [LINKS.x, 'X']];
  const link = ([h, t]) => `<li><a href="${h}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(t)}</a></li>`;
  $('#contact').innerHTML = contacts.map(link).join('');
  $('#footerLinks').innerHTML = contacts.map(link).join('');
}

/* ---------------- seats around the table ---------------- */
const DEG = Math.PI / 180;
const partnerAngles = [135, 90, 45, -45, -90, -135];
const SEATS = [
  ...PARTNERS.map((p, i) => p.host
    ? { angle: 0, name: 'The EN Foundation', sub: 'Host', style: 'navy', flag: 'en', tag: 'The EN Foundation' }
    : { angle: partnerAngles[i] * DEG, name: p.short, sub: p.place, style: 'white', flag: p.flag, tag: p.short }),
  { angle: Math.PI, name: 'Your name', sub: 'Your seat', style: 'gold', you: true, tag: 'Your seat' },
];
const YOU = SEATS.length - 1;

/* ---------------- camera shots (each carries a time of day) ---------------- */
function shots() {
  const a = innerWidth / innerHeight;
  const m = mobile;
  const far = m ? Math.max(1, 1.05 / a) : Math.max(1, 1.45 / a);
  const near = m ? Math.max(1, Math.sqrt(0.95 / a)) : 1;
  const fovAdd = m ? 10 : 0;
  return {
    hero: { target: [0, 0, 0], r: 72 * far, polar: 16, az: 25, fov: 28 + fovAdd, ox: m ? 0 : 0.4, oy: m ? -0.72 : 0.06, mood: 'morning' },
    about: { target: [0, 0.6, 0], r: 31 * near, polar: 50, az: 35, fov: 30 + fovAdd, ox: m ? 0 : -0.34, oy: m ? 0.42 : 0.02, mood: 'day' },
    explore: { target: [0, 0, 0], r: 55 * far * (m ? 0.8 : 1), polar: 44, az: 40, fov: 30 + fovAdd, ox: m ? 0 : 0.24, oy: m ? -0.12 : 0.06, mood: 'noon' },
    table: { target: [-3.5, 0.6, -7.5], r: 14 * near, polar: 34, az: 15, fov: 32 + fovAdd, ox: m ? 0 : 0.3, oy: m ? 0.42 : 0.02, mood: 'golden' },
    seat: { target: [-2.7, 0.84, -7.5], r: 4.75, polar: 78, az: -90, fov: 44 + fovAdd, ox: m ? 0 : 0.3, oy: m ? 0.38 : 0.02, mood: 'dusk', focusLift: 0.2 },
    seated: { target: [-1.6, 0.98, -7.5], r: 4.95, polar: 86, az: -90, fov: m ? 66 : 50, ox: 0, oy: m ? 0.06 : 0.1, mood: 'dusk', tilt: 0.85 },
    courtyard: { target: [0, 0.6, 0], r: 15 * near, polar: 50, az: 35, fov: 32 + fovAdd, ox: m ? 0 : 0.3, oy: m ? 0.38 : 0, mood: 'noon' },
    hall: { target: [-3.5, 0.6, -7.5], r: 15 * near, polar: 40, az: 20, fov: 32 + fovAdd, ox: m ? 0 : 0.3, oy: m ? 0.38 : 0, mood: 'noon' },
    studio: { target: [7.5, 0.6, -3.5], r: 16.5 * near, polar: 42, az: -60, fov: 32 + fovAdd, ox: m ? 0 : 0.3, oy: m ? 0.38 : 0, mood: 'noon' },
    salon: { target: [3.5, 0.6, 7.5], r: 16 * near, polar: 42, az: 160, fov: 32 + fovAdd, ox: m ? 0 : 0.3, oy: m ? 0.38 : 0, mood: 'noon' },
    gallery: { target: [-7.5, 0.6, 3.5], r: 16 * near, polar: 44, az: 70, fov: 32 + fovAdd, ox: m ? 0 : 0.3, oy: m ? 0.38 : 0, mood: 'noon' },
  };
}
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
function mix(A, B, t) {
  const daz = ((B.az - A.az + 540) % 360) - 180;
  return {
    target: A.target.map((v, i) => lerp(v, B.target[i], t)),
    r: lerp(A.r, B.r, t), polar: lerp(A.polar, B.polar, t), az: A.az + daz * t,
    fov: lerp(A.fov, B.fov, t), ox: lerp(A.ox, B.ox, t), oy: lerp(A.oy, B.oy, t),
    tilt: lerp(A.tilt || 0, B.tilt || 0, t), focusLift: lerp(A.focusLift || 0, B.focusLift || 0, t),
    moodA: A.mood, moodB: B.mood, moodT: t,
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
    return !!(window.WebGL2RenderingContext && c.getContext('webgl2'));
  } catch { return false; }
}

// loader: a counter that eases toward real progress (fonts, 3D, textures)
const loadNum = $('#loadNum'), loadRing = $('#loadRing');
let loadGoal = 0.04, loadShown = 0, loadDone = false;
const bump = (p) => { loadGoal = Math.max(loadGoal, p); };
DefaultLoadingManager.onProgress = (_u, n, total) => bump(0.45 + 0.5 * (n / Math.max(1, total)));
function loaderTick() {
  loadShown += (loadGoal - loadShown) * 0.08 + 0.002;
  loadShown = Math.min(loadShown, loadGoal);
  const v = Math.round(loadShown * 100);
  loadNum.textContent = v;
  loadRing.style.strokeDashoffset = String(100 - v);
  if (loadShown >= 0.995 && loadDone) return reveal();
  requestAnimationFrame(loaderTick);
}
requestAnimationFrame(loaderTick);

let revealed = false;
function reveal() {
  if (revealed) return;
  revealed = true;
  loadNum.textContent = '100';
  document.body.classList.add('ready');
  stage?.intro(reduced ? 0 : 3.4);
  setTimeout(() => $('#loader')?.remove(), 1800);
}

async function boot() {
  try { await Promise.race([document.fonts.load('800 40px Archivo'), new Promise((r) => setTimeout(r, 2500))]); } catch {}
  bump(0.3);
  if (webglOK()) {
    try {
      const { createStage } = await import('./scene/stage.js');
      stage = createStage($('#gl'), { seats: SEATS, mobile, reduced, quality: params.get('q') });
      document.body.classList.add('gl', `tier-${stage.tier}`);
      if (params.has('debug')) window.__stage = stage;
    } catch (err) {
      console.warn('3D disabled:', err);
      stage = null;
    }
  }
  if (!stage) document.body.classList.add('no-gl');
  bump(0.45);
  measure();
  start();
  // wait for textures (or give up after a few seconds) and a couple of rendered frames
  await Promise.race([
    new Promise((r) => { if (!stage) return r(); const prev = DefaultLoadingManager.onLoad; DefaultLoadingManager.onLoad = () => { prev?.(); r(); }; }),
    new Promise((r) => setTimeout(r, 4500)),
  ]);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  bump(1);
  loadDone = true;
}

/* ---------------- scroll ---------------- */
let lenis = null;
if (!reduced) lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 });
function scrollToEl(el, offset = 0) {
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.5 });
  else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const el = $(a.getAttribute('href'));
  if (!el) return;
  e.preventDefault();
  closeMenu();
  if (seated) standUp();
  scrollToEl(el);
});

/* ---------------- nav ---------------- */
const nav = $('#nav');
const menuBtn = $('#menuBtn');
function closeMenu() { $('#navLinks').classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open'); }
menuBtn.addEventListener('click', () => {
  const open = !$('#navLinks').classList.contains('open');
  $('#navLinks').classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
});

/* ---------------- reveals + counters ---------------- */
function countUp(dt) {
  const to = Number(dt.dataset.count), suf = dt.dataset.suffix || '';
  if (reduced) { dt.textContent = to + suf; return; }
  const t0 = performance.now(), dur = 1400 + to * 4;
  const step = (now) => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4);
    dt.textContent = Math.round(to * e) + suf;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const io = new IntersectionObserver((ents) => ents.forEach((en) => {
  if (!en.isIntersecting) return;
  en.target.classList.add('in');
  $$('[data-count]', en.target).forEach(countUp);
  io.unobserve(en.target);
}), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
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
  card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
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
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (seated) return standUp();
  closeRoom(); closeMenu();
});

function setHover(key) {
  if (hoverRoom === key) return;
  hoverRoom = key;
  $$('.room-row').forEach((b) => b.classList.toggle('hot', b.dataset.room === key));
  $$('#roomTags .tag').forEach((b) => b.classList.toggle('hot', b.dataset.room === key));
  if (stage && !openRoom) stage.highlightRoom(key);
}

/* ---------------- programme: filters, accordion, hover preview ---------------- */
$('#eventFilters').addEventListener('click', (e) => {
  const b = e.target.closest('[data-f]');
  if (!b) return;
  $$('#eventFilters button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  $$('#events .ag').forEach((ev) => { ev.hidden = b.dataset.f !== 'all' && ev.dataset.room !== b.dataset.f; });
  measure();
});
$('#events').addEventListener('click', (e) => {
  const h = e.target.closest('.ag-head');
  if (!h) return;
  const li = h.parentElement, open = !li.classList.contains('open');
  li.classList.toggle('open', open);
  h.setAttribute('aria-expanded', String(open));
  preview.classList.remove('on');
  setTimeout(measure, 700);
});
const preview = $('#agendaPreview');
const pv = { x: 0, y: 0, tx: 0, ty: 0, on: false };
if (fine) {
  $('#events').addEventListener('pointermove', (e) => {
    const li = e.target.closest('.ag');
    const show = li && !li.classList.contains('open') && e.target.closest('.ag-head');
    if (show) {
      const img = $('img', preview);
      if (img.getAttribute('src') !== li.dataset.photo) img.src = li.dataset.photo;
      if (!pv.on) { pv.x = e.clientX; pv.y = e.clientY; }
      pv.tx = e.clientX; pv.ty = e.clientY;
    }
    pv.on = !!show;
    preview.classList.toggle('on', !!show);
  });
  $('#events').addEventListener('pointerleave', () => { pv.on = false; preview.classList.remove('on'); });
}

/* ---------------- partners ---------------- */
let hotSeat = -1;
function setSeat(i) {
  if (hotSeat === i) return;
  hotSeat = i;
  $$('#partnerList button').forEach((b) => b.classList.toggle('hot', Number(b.dataset.seat) === i));
  if (stage) stage.highlightSeat(i);
}
$('#partnerList').addEventListener('pointerover', (e) => { const b = e.target.closest('[data-seat]'); setSeat(b ? Number(b.dataset.seat) : -1); });
$('#partnerList').addEventListener('pointerleave', () => setSeat(-1));
$('#partnerList').addEventListener('focusin', (e) => { const b = e.target.closest('[data-seat]'); if (b) setSeat(Number(b.dataset.seat)); });
$('#partnerList').addEventListener('click', (e) => { const b = e.target.closest('[data-seat]'); if (b) setSeat(Number(b.dataset.seat)); });

/* ---------------- your seat: name + sitting down ---------------- */
const nameInput = $('#yourName');
const yourName = () => nameInput.value.trim();
nameInput.addEventListener('input', () => {
  const v = yourName();
  if (stage) stage.house.seats[YOU].nameplate.draw(v || 'Your name', v ? 'Delegate' : 'Your seat');
  const t = $(`#seatTags .tag[data-i="${YOU}"]`); if (t) t.textContent = v || 'Your seat';
});
let seated = false, seatedAt = 0;
const seatedEl = $('#seated');
function sitDown() {
  if (seated) return;
  const joinA = anchors.find((a) => a.key === 'seat');
  if (joinA && Math.abs(scrollY + innerHeight / 2 - joinA.y) > innerHeight * 0.2) {
    scrollToEl($('#join'));
    setTimeout(sitDown, 1300);
    return;
  }
  seated = true; seatedAt = performance.now();
  const n = yourName();
  $('#welcomeTitle').innerHTML = `Welcome to the table${n ? `,<br><span class="gold">${esc(n)}</span>.` : '.'}`;
  seatedEl.hidden = false;
  requestAnimationFrame(() => document.body.classList.add('is-seated'));
  lenis?.stop();
  stage?.setYou(true);
  sound?.cue();
  setTimeout(() => $('#standBtn').focus({ preventScroll: true }), 900);
}
function standUp() {
  if (!seated) return;
  seated = false;
  document.body.classList.remove('is-seated');
  setTimeout(() => { if (!seated) seatedEl.hidden = true; }, 700);
  lenis?.start();
  stage?.setYou(false);
}
$('#sitBtn').addEventListener('click', sitDown);
nameInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); sitDown(); } });
$('#standBtn').addEventListener('click', standUp);
seatedEl.addEventListener('click', (e) => {
  if (e.target.closest('[data-stand]')) {
    e.preventDefault(); standUp();
    setTimeout(() => { const d = $('#paths details'); if (d) { d.open = true; d.querySelector('summary').focus({ preventScroll: true }); } }, 350);
  }
});
addEventListener('wheel', () => { if (seated && performance.now() - seatedAt > 1200) standUp(); }, { passive: true });
addEventListener('touchmove', () => { if (seated && performance.now() - seatedAt > 1200) standUp(); }, { passive: true });

/* ---------------- sound ---------------- */
let sound = null;
const soundBtn = $('#soundBtn');
soundBtn.addEventListener('click', () => {
  sound = sound || createSound();
  const on = soundBtn.getAttribute('aria-pressed') !== 'true';
  soundBtn.setAttribute('aria-pressed', String(on));
  sound.set(on);
});

/* ---------------- cursor + magnetic buttons ---------------- */
const cursor = $('#cursor'), cursorLabel = $('#cursorLabel');
const cur = { x: -100, y: -100, rx: -100, ry: -100, label: '', kind: '' };
if (fine && !reduced) {
  document.documentElement.classList.add('has-cursor');
  addEventListener('pointermove', (e) => { cur.x = e.clientX; cur.y = e.clientY; if (cur.rx < -50) { cur.rx = cur.x; cur.ry = cur.y; cursor.classList.remove('idle'); } }, { passive: true });
  document.addEventListener('pointerleave', () => cursor.classList.add('gone'));
  document.addEventListener('pointerenter', () => cursor.classList.remove('gone'));
  addEventListener('pointerdown', () => cursor.classList.add('down'));
  addEventListener('pointerup', () => cursor.classList.remove('down'));
  $$('.btn, .icon-btn, .sound-btn').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.22}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
    });
    b.addEventListener('pointerleave', () => { b.style.translate = ''; });
  });
}
function setCursor(label, kind = '') {
  if (cur.label !== label) { cur.label = label; cursorLabel.textContent = label; }
  if (cur.kind !== kind) { cur.kind = kind; cursor.dataset.kind = kind; }
}

/* ---------------- canvas pointer ---------------- */
const gl = $('#gl');
let mode = 'hero';
let drag = null;
let overCanvas = false;
gl.addEventListener('pointerdown', (e) => {
  if (!stage) return;
  drag = { x: e.clientX, y: e.clientY, moved: 0, id: e.pointerId };
});
window.addEventListener('pointermove', (e) => {
  if (!stage) return;
  if (e.pointerType === 'mouse') stage.setPointer((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  if (drag && e.pointerId === drag.id) {
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.moved += Math.abs(dx) + Math.abs(dy);
    drag.x = e.clientX; drag.y = e.clientY;
    if (openRoom && mode === 'explore') stage.dragBy(dx, e.pointerType === 'touch' ? 0 : dy);
    return;
  }
  overCanvas = e.target === gl;
  if (!overCanvas) return;
  const nx = (e.clientX / innerWidth) * 2 - 1, ny = -(e.clientY / innerHeight) * 2 + 1;
  if (mode === 'explore' && !openRoom) { setHover(stage.pickRoom(nx, ny)); gl.style.cursor = hoverRoom ? 'pointer' : ''; }
  else if (mode === 'table') { const s = stage.pickSeat(nx, ny); setSeat(s); gl.style.cursor = s >= 0 ? 'pointer' : ''; }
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
  else if (mode === 'seat' && !seated) sitDown();
});
window.addEventListener('pointercancel', () => { drag = null; });

/* ---------------- loop ---------------- */
function currentShot(t) {
  const vc = scrollY + innerHeight / 2;
  if (!anchors.length) return { shot: mix(SH.hero, SH.hero, 0), key: 'hero', w: 1 };
  let A = anchors[0], B = anchors[0], k = 0;
  if (vc >= anchors[anchors.length - 1].y) { A = B = anchors[anchors.length - 1]; }
  else if (vc > anchors[0].y) {
    for (let i = 0; i < anchors.length - 1; i++) if (vc >= anchors[i].y && vc < anchors[i + 1].y) { A = anchors[i]; B = anchors[i + 1]; k = (vc - A.y) / (B.y - A.y); break; }
  }
  const e = smooth(0.18, 0.82, k);
  const sa = { ...SH[A.key] }, sb = { ...SH[B.key] };
  if (!reduced) {
    if (A.key === 'hero') sa.az += t * 2.6;
    if (B.key === 'hero') sb.az += t * 2.6;
  }
  const near = e < 0.5 ? A : B;
  const w = 1 - Math.min(1, Math.abs(vc - near.y) / (innerHeight * 0.5));
  return { shot: mix(sa, sb, e), key: near.key, w };
}

let last = performance.now(), t0 = last;
const DT_MAX = params.has('fast') ? 0.3 : 0.05;   // ?fast: for headless screenshots, where frames are slow
const tagsRoom = $('#roomTags'), tagsSeat = $('#seatTags');
const roomTagEls = $$('#roomTags .tag');
const seatTagEls = $$('#seatTags .tag');
const railLinks = $$('#rail a'), railFill = $('#railFill');
const railSections = railLinks.map((a) => $(a.getAttribute('href')));
const navLinks = $$('.nav-links a:not(.btn)');
const quote = $('#quote p');
quote.innerHTML = quote.textContent.split(/\s+/).map((w) => `<span>${esc(w)}</span>`).join(' ');
const quoteWords = $$('span', quote);
const solids = $$('.solid');
let railActive = -1;

function frame(now) {
  const dt = Math.min(DT_MAX, (now - last) / 1000); last = now;
  lenis?.raf(now);
  const sy = scrollY, vh = innerHeight;
  nav.classList.toggle('scrolled', sy > 40);

  const { shot, key, w } = currentShot((now - t0) / 1000);
  const prevMode = mode;
  mode = w > 0.55 ? key : 'travel';
  if (prevMode === 'explore' && mode !== 'explore') { if (openRoom && Math.abs(sy + vh / 2 - (anchors.find((a) => a.key === 'explore')?.y ?? 0)) > vh * 0.45) closeRoom(); setHover(null); }
  if (prevMode === 'table' && mode !== 'table') setSeat(-1);
  if (seated && mode !== 'seat') standUp();

  // chapters: rail + nav
  let active = 0;
  railSections.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= vh * 0.5) active = i; });
  if (active !== railActive) {
    railActive = active;
    railLinks.forEach((a, i) => a.classList.toggle('on', i === active));
    const id = railSections[active]?.id;
    navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    document.body.dataset.chapter = id;
  }
  const max = document.documentElement.scrollHeight - vh;
  railFill.style.transform = `scaleY(${max > 0 ? Math.min(1, sy / max) : 0})`;

  // quote lights up word by word as it crosses the screen
  const qr = quote.getBoundingClientRect();
  if (qr.top < vh && qr.bottom > 0) {
    const p = Math.min(1, Math.max(0, (vh * 0.85 - qr.top) / (vh * 0.55)));
    const n = Math.round(p * quoteWords.length);
    quoteWords.forEach((s, i) => s.classList.toggle('lit', i < n));
  }

  // agenda preview follows the cursor with a little lag
  if (fine) {
    pv.x += (pv.tx - pv.x) * 0.16; pv.y += (pv.ty - pv.y) * 0.16;
    preview.style.transform = `translate(${pv.x}px, ${pv.y}px) translate(-50%, -50%) rotate(${(pv.tx - pv.x) * 0.04}deg)`;
  }

  if (stage) {
    let s = shot;
    if (openRoom && (mode === 'explore' || (key === 'explore' && w > 0.2))) s = { ...SH[openRoom], moodA: 'noon' };
    if (seated) s = { ...SH.seated, moodA: 'dusk' };
    stage.setShot(s);
    stage.update(dt);

    const covered = solids.some((el) => { const r = el.getBoundingClientRect(); return r.top <= 0 && r.bottom >= vh; });
    if (!covered) stage.render();

    const showRooms = mode === 'explore' && !openRoom;
    tagsRoom.classList.toggle('show', showRooms);
    if (showRooms || tagsRoom.dataset.was === '1') {
      roomTagEls.forEach((el) => {
        const p = stage.project(stage.roomLabelPos(el.dataset.room));
        el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -100%)`;
      });
    }
    tagsRoom.dataset.was = showRooms ? '1' : '0';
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

  // cursor
  if (fine && !reduced) {
    cur.rx += (cur.x - cur.rx) * 0.2; cur.ry += (cur.y - cur.ry) * 0.2;
    cursor.style.setProperty('--x', `${cur.x}px`); cursor.style.setProperty('--y', `${cur.y}px`);
    cursor.style.setProperty('--rx', `${cur.rx}px`); cursor.style.setProperty('--ry', `${cur.ry}px`);
    const el = document.elementFromPoint(cur.x, cur.y);
    if (el === gl && stage) {
      if (mode === 'explore' && !openRoom && hoverRoom) setCursor('Open · ' + ROOMS.find((r) => r.key === hoverRoom).name.replace('The ', ''), 'label');
      else if (mode === 'explore' && openRoom) setCursor(drag ? '' : 'Drag', drag ? 'drag' : 'label');
      else if (mode === 'table' && hotSeat >= 0) setCursor(SEATS[hotSeat].tag, 'label');
      else if (mode === 'seat' && !seated) setCursor('Sit down', 'label');
      else setCursor('', '');
    } else if (el?.closest?.('.ag-head')) setCursor('', 'hidden');
    else if (el?.closest?.('a, button, summary, [role="button"], label, input, rect[data-room]')) setCursor('', el.closest('input') ? 'text' : 'link');
    else setCursor('', '');
  }
  requestAnimationFrame(frame);
}

function start() { requestAnimationFrame(frame); }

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
