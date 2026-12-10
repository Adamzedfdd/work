// Altitude Voyages & Événementiel — interactive concept.
// One WebGL flight behind the page: scroll = altitude. Every section is a keyframe of the journey.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { createWorld } from './scene/world.js';
import { initCursor, initMagnetic, initTilt, splitWords, createAmbience } from './ui/fx.js';
import { initContact } from './ui/contact.js';
import { initMaroc } from './ui/maroc.js';
import { initBillet } from './ui/billet.js';
import { initRing } from './ui/ring.js';
import { initMonde } from './ui/monde.js';
import { PORTFOLIO } from './ui/data.js';

gsap.registerPlugin(ScrollTrigger);
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

const mq = (q) => window.matchMedia(q).matches;
const reducedMotion = mq('(prefers-reduced-motion: reduce)');
const narrow = mq('(max-width: 900px)');
const lowPower = narrow || mq('(pointer: coarse)') || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// ---------------------------------------------------------------- loader
const loader = (() => {
  const bar = $('.loader-bar span'), pct = $('.loader-pct');
  let target = 0, shown = 0, done = false, resolve;
  const finished = new Promise((r) => { resolve = r; });
  const t0 = performance.now();
  const tick = () => {
    const minTime = Math.min(1, (performance.now() - t0) / 1400);
    shown += (Math.min(target, minTime) - shown) * 0.12;
    if (target >= 1 && minTime >= 1 && shown > 0.985) shown = 1;
    bar.style.width = `${shown * 100}%`;
    pct.textContent = `${Math.round(shown * 100)} %`;
    if (shown >= 1 && !done) { done = true; resolve(); return; }
    if (!done) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  setTimeout(() => { target = 1; }, 8000); // never block the demo
  return { add: (v) => { target = Math.min(1, target + v); }, finished };
})();

// ---------------------------------------------------------------- smooth scroll
let lenis = null;
if (!reducedMotion) {
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, touchMultiplier: 1.4 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
function scrollTo(target, cb) {
  const el = typeof target === 'string' ? $(target) : target;
  if (!el) return;
  closeMenu();
  if (lenis) lenis.scrollTo(el, { duration: 1.8, easing: (t) => 1 - Math.pow(1 - t, 4), onComplete: cb });
  else { el.scrollIntoView({ behavior: 'auto' }); cb?.(); }
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (id.length < 2) return;
  e.preventDefault();
  scrollTo(id);
});

// ---------------------------------------------------------------- world (WebGL flight)
let world = null;
try {
  world = createWorld($('#world'), { lowPower, reducedMotion });
  document.body.classList.add('cabin');
} catch (err) {
  console.warn('WebGL indisponible', err);
  document.body.classList.add('no-webgl');
}

// ---------------------------------------------------------------- sections → stage → altitude
const sections = $$('main > .sec');
const alts = sections.map((s) => Number(s.dataset.alt) || 0);
let plateaus = [];
function measure() {
  const vh = innerHeight, max = document.documentElement.scrollHeight - vh;
  plateaus = sections.map((s) => {
    const r = s.getBoundingClientRect(), top = r.top + scrollY, bottom = top + r.height;
    let a = top + vh * 0.5, b = bottom - vh * 0.5;
    if (a > b) a = b = (top + bottom) / 2;
    b = Math.min(b, max + vh * 0.5); a = Math.min(a, b);
    return [a, b];
  });
}
function stageAt(y) {
  const c = y + innerHeight * 0.5;
  if (c <= plateaus[0][1]) return 0;
  for (let i = 0; i < plateaus.length; i++) {
    const [a, b] = plateaus[i];
    if (c >= a && c <= b) return i;
    const next = plateaus[i + 1];
    if (next && c > b && c < next[0]) return i + (c - b) / (next[0] - b);
  }
  return plateaus.length - 1;
}

const alti = $('.alti'), altiVal = $('.alti-val'), altiFill = $('.alti-fill'), altiPlace = $('.alti-place'), altiCoord = $('.alti-coord');
const LOG_MAX = Math.log(35786000 + 1);
function altitudeAt(s) {
  const i = Math.max(0, Math.min(alts.length - 2, Math.floor(s))), t = s - i;
  const la = Math.log(alts[i] + 1), lb = Math.log(alts[i + 1] + 1);
  return Math.exp(la + (lb - la) * Math.min(1, Math.max(0, t))) - 1;
}
const fmtAlt = (m) => (m >= 100000 ? `${Math.round(m / 1000).toLocaleString('fr-FR')} km` : `${Math.round(m).toLocaleString('fr-FR')} m`).replace(/[  ]/g, ' ');
let lastPlace = -1;
function updateHud(s) {
  const m = altitudeAt(s);
  altiVal.textContent = fmtAlt(m);
  altiFill.style.height = `${(Math.log(m + 1) / LOG_MAX) * 100}%`;
  const idx = Math.round(s);
  if (idx !== lastPlace) {
    lastPlace = idx;
    const sec = sections[idx];
    altiPlace.textContent = sec.dataset.place; altiCoord.textContent = sec.dataset.coord;
    $$('.nav-links a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === `#${sec.id}`));
  }
}

// ---------------------------------------------------------------- nav, menu, light sections
const nav = $('#nav'), burger = $('.burger'), menu = $('#menu');
function closeMenu() { if (menu.hidden) return; menu.hidden = true; burger.setAttribute('aria-expanded', 'false'); lenis?.start(); }
burger.addEventListener('click', () => {
  const open = menu.hidden;
  menu.hidden = !open; burger.setAttribute('aria-expanded', String(open));
  if (open) { lenis?.stop(); gsap.from($$('#menu nav a'), { y: 30, opacity: 0, stagger: 0.05, duration: 0.6, ease: 'power3.out' }); } else lenis?.start();
});
const partners = $('#partenaires');
let lastY = 0, behind = false, docHidden = false, paused = false;
const light = { navP: false, altiP: false, cabin: !!world };
const cursorEl = $('.cursor');
function applyLight() {
  nav.classList.toggle('light', light.navP || light.cabin);
  alti.classList.toggle('light', light.altiP || light.cabin);
  cursorEl.classList.toggle('dark', light.cabin);
}
function syncPause() { const p = behind || docHidden; if (p !== paused) { paused = p; world?.pause(p); } }
function onScroll() {
  const y = scrollY;
  nav.classList.toggle('scrolled', y > 40);
  nav.classList.toggle('hide', y > 700 && y > lastY + 2 && menu.hidden);
  if (y < lastY - 2) nav.classList.remove('hide');
  lastY = y;
  const r = partners.getBoundingClientRect();
  light.navP = r.top < 40 && r.bottom > 40;
  light.altiP = r.top < innerHeight / 2 && r.bottom > innerHeight / 2;
  applyLight();
  world?.setWindow(y / (innerHeight * 0.78));
  behind = r.top <= 0 && r.bottom >= innerHeight; // the flight is fully hidden behind the ivory section
  syncPause();
  const s = stageAt(y);
  world?.setStage(s);
  if (!world) updateHud(s);
}

// ---------------------------------------------------------------- text reveals
function setupReveals() {
  // hero (played once the loader is gone)
  const tl = gsap.timeline({ paused: true, delay: 0.1 });
  tl.fromTo('.hero-title .line > span', { yPercent: 110, y: 0 }, { yPercent: 0, duration: 1.5, stagger: 0.12, ease: 'expo.out' })
    .to('.hero .reveal', { opacity: 1, y: 0, duration: 1.1, stagger: 0.1, ease: 'power3.out' }, 0.35)
    .add(() => $('.hero-title').classList.add('done'), 1.9)
    .from('.hero-foot', { opacity: 0, duration: 1 }, 0.8)
    .from('.nav', { opacity: 0, y: -20, duration: 1, ease: 'power3.out', clearProps: 'transform,opacity' }, 0.2)
    .from('.alti', { opacity: 0, duration: 1.2, ease: 'power2.out', clearProps: 'opacity' }, 0.5);

  // hero copy drifts up and fades as we lean into the window
  if (world) {
    gsap.to('.hero-inner', { y: -110, opacity: 0, ease: 'none', scrollTrigger: { trigger: '#accueil', start: 'top top', end: () => `+=${innerHeight * 0.62}`, scrub: true } });
    gsap.to('.hero-foot', { opacity: 0, ease: 'none', scrollTrigger: { trigger: '#accueil', start: 'top top', end: () => `+=${innerHeight * 0.25}`, scrub: true } });
  }

  // headings: word masks
  $$('.sec:not(.hero) .h2').forEach((h) => {
    const words = splitWords(h);
    gsap.set(words, { yPercent: 110 });
    ScrollTrigger.create({ trigger: h, start: 'top 88%', once: true, onEnter: () => gsap.to(words, { yPercent: 0, duration: 1.2, stagger: 0.045, ease: 'expo.out', onComplete: () => h.classList.add('done') }) });
  });
  // manifesto: words light up as you read
  const mf = $('.manifesto');
  const mw = splitWords(mf, 'w');
  gsap.to(mw.map((w) => w.parentNode), { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: mf, start: 'top 78%', end: 'bottom 42%', scrub: 0.6 } });
  // blocks
  const blocks = $$('.sec:not(.hero) .eyebrow, .sec:not(.hero) .lead, .stat, .values-title, .values-list li, .ticks li, .coords li, .billet-widget, .circuit, .contact-form, .maroc-stage, .filters');
  gsap.set(blocks, { opacity: 0, y: 36 });
  ScrollTrigger.batch(blocks, { start: 'top 90%', once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: 0.07, ease: 'power3.out', overwrite: true }) });
  // counters
  $$('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count), raw = el.hasAttribute('data-raw'), suf = el.dataset.suffix || '';
    const o = { v: raw ? end - 60 : 0 };
    const f = (v) => (raw ? String(Math.round(v)) : Math.round(v).toLocaleString('fr-FR').replace(/[  ]/g, ' ')) + suf;
    el.textContent = f(o.v);
    ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => gsap.to(o, { v: end, duration: 2.2, ease: 'power3.out', onUpdate: () => { el.textContent = f(o.v); } }) });
  });
  return tl;
}

// ---------------------------------------------------------------- services: horizontal ride
function setupServices() {
  const track = $('.services-track'), bar = $('.services-progress span'), cards = $$('.svc');
  ScrollTrigger.create({ trigger: '#services', start: 'top 70%', once: true, onEnter: () => cards.forEach((c, i) => setTimeout(() => c.classList.add('in'), i * 160)) });
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '.services-pin', start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1, onUpdate: (st) => { bar.style.width = `${st.progress * 100}%`; } },
    });
  });
}

// ---------------------------------------------------------------- partners marquee
function setupPartners() {
  const ids = Array.from({ length: 61 }, (_, i) => String(i + 1).padStart(2, '0'));
  const rows = [ids.slice(0, 31), ids.slice(31)];
  $$('.marquee-row').forEach((row, r) => {
    const html = rows[r].map((id) => `<div class="logo"><img src="images/partners/${id}.webp" alt="Logo partenaire" loading="lazy" decoding="async"></div>`).join('');
    row.innerHTML = html + html.replace(/alt="Logo partenaire"/g, 'alt="" aria-hidden="true"');
  });
}

// ---------------------------------------------------------------- sound
function setupSound() {
  const btn = $('.sound'), amb = createAmbience();
  btn.addEventListener('click', () => {
    const on = amb.toggle();
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? "Couper l'ambiance sonore" : "Activer l'ambiance sonore");
    btn.querySelector('span').textContent = on ? 'Son on' : 'Son';
  });
  return amb;
}

// ---------------------------------------------------------------- the cabin window
function setupWindow() {
  if (!world) return { open() {} };
  const hit = $('.win-hit'), hint = $('.win-hint');
  const shade = { v: 1 };
  const set = (v) => { shade.v = Math.max(0, Math.min(1, v)); world.setShade(shade.v); };
  const animateTo = (v, d = 1.1) => gsap.to(shade, { v, duration: d, ease: 'power3.inOut', overwrite: true, onUpdate: () => set(shade.v) });
  let hinted = false;
  const dismiss = () => { if (!hinted) { hinted = true; hint.classList.remove('show'); } };
  function layout() {
    const r = world.windowRect, pad = r.bez * 0.5;
    Object.assign(hit.style, { left: `${r.cx - r.hw - pad}px`, top: `${r.cy - r.hh - pad}px`, width: `${(r.hw + pad) * 2}px`, height: `${(r.hh + pad) * 2}px`, borderRadius: `${r.r + pad}px` });
    Object.assign(hint.style, { left: `${r.cx}px`, top: `${r.cy + r.hh + r.bez + (innerWidth < 900 ? -16 : 16)}px` });
    document.documentElement.style.setProperty('--win-bottom', `${Math.round(r.cy + r.hh + r.bez)}px`);
  }
  layout();
  window.addEventListener('resize', layout);
  let drag = null;
  hit.addEventListener('pointerdown', (e) => {
    drag = { y: e.clientY, v: shade.v, moved: false, mouse: e.pointerType === 'mouse', id: e.pointerId };
    if (drag.mouse) { hit.setPointerCapture(e.pointerId); gsap.killTweensOf(shade); }
  });
  hit.addEventListener('pointermove', (e) => {
    if (!drag || !drag.mouse) return;
    const dy = e.clientY - drag.y;
    if (Math.abs(dy) > 4) drag.moved = true;
    if (drag.moved) { set(drag.v + dy / (world.windowRect.hh * 1.9)); dismiss(); }
  });
  const end = () => {
    if (!drag) return;
    const d = drag; drag = null;
    if (!d.moved) { animateTo(shade.v > 0.5 ? 0.05 : 1); dismiss(); } else if (shade.v < 0.04) animateTo(0, 0.3);
  };
  hit.addEventListener('pointerup', end);
  hit.addEventListener('pointercancel', () => { drag = null; });
  hit.addEventListener('click', (e) => { if (e.detail === 0) { animateTo(shade.v > 0.5 ? 0.05 : 1); dismiss(); } }); // keyboard
  return {
    open() {
      if (reducedMotion) set(0.05); else gsap.to(shade, { v: 0.05, duration: 1.9, delay: 0.45, ease: 'power3.inOut', onUpdate: () => set(shade.v) });
      setTimeout(() => { if (!hinted && scrollY < 40) hint.classList.add('show'); }, 2600);
      window.addEventListener('scroll', dismiss, { once: true, passive: true });
    },
    sync(win) {
      const live = win < 0.12;
      hit.classList.toggle('off', !live);
      hit.tabIndex = live ? 0 : -1;
    },
  };
}

// ---------------------------------------------------------------- pointer → camera
function setupPointer() {
  if (!world) return;
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    world.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
  }, { passive: true });
  if (window.DeviceOrientationEvent && mq('(pointer: coarse)')) {
    window.addEventListener('deviceorientation', (e) => {
      if (e.gamma == null) return;
      world.setPointer(Math.max(-1, Math.min(1, e.gamma / 30)), Math.max(-1, Math.min(1, (e.beta - 45) / 30)));
    }, { passive: true });
  }
}

// ---------------------------------------------------------------- boot
async function boot() {
  window.scrollTo(0, 0);
  initCursor();
  setupPartners();
  const contact = initContact({ scrollTo });
  const prefill = contact.prefill;
  initMaroc({ lowPower, prefill });
  initBillet({ prefill });
  initRing({ reducedMotion, lenis });
  const amb = setupSound();
  setupPointer();

  const cloud = $('.cloud-pass'), vignette = $('.vignette');
  const cabinWindow = setupWindow();
  if (world) {
    const mondeUpdate = initMonde({ world, prefill });
    let lastWin = -1;
    world.onFrame((k, s) => {
      updateHud(s);
      mondeUpdate(k);
      // white-out whenever the camera passes through the cloud deck
      cloud.style.opacity = (s < 5.8 && k.win > 0.9 ? Math.max(0, 1 - Math.abs(k.y - 1900) / 170) * 0.72 : 0).toFixed(3);
      amb.setStage(s);
      if (Math.abs(k.win - lastWin) > 0.002 || (k.win === 1 && lastWin !== 1)) {
        lastWin = k.win;
        vignette.style.opacity = Math.min(1, k.win * 1.4).toFixed(3);
        const c = k.win < 0.5;
        if (c !== light.cabin) { light.cabin = c; applyLight(); }
        cabinWindow.sync(k.win);
      }
    });
    world.start();
  }
  // fonts + first frames compiled
  (document.fonts?.ready || Promise.resolve()).then(() => loader.add(0.4));
  requestAnimationFrame(() => requestAnimationFrame(() => loader.add(0.4)));
  const firstImgs = PORTFOLIO.slice(0, 4).map((p) => new Promise((r) => { const i = new Image(); i.onload = i.onerror = r; i.src = p.img; }));
  Promise.all(firstImgs).then(() => loader.add(0.2));

  setupServices();
  const intro = setupReveals();
  initMagnetic();
  initTilt();

  ScrollTrigger.addEventListener('refresh', () => { measure(); onScroll(); });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { measure(); onScroll(); });
  document.addEventListener('visibilitychange', () => { docHidden = document.hidden; syncPause(); });

  await loader.finished;
  document.body.classList.remove('is-loading');
  intro.play();
  if (scrollY < 40) cabinWindow.open(); else world?.setShade(0.05);
  lenis?.start();
  ScrollTrigger.refresh();
  measure(); onScroll();
  world?.jump(stageAt(scrollY));
  if (location.hash.length > 1 && $(location.hash)) setTimeout(() => scrollTo(location.hash), 400);
}

boot();
