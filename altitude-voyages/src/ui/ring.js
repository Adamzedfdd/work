// Événements: a 3D carousel ring of real event photos, with filters, inertia and a lightbox.
import gsap from 'gsap';
import { PORTFOLIO, CATS } from './data.js';

export function initRing({ reducedMotion, lenis }) {
  const stage = document.getElementById('ring');
  const ring = stage.querySelector('.ring');
  const titleEl = document.querySelector('.ring-title'), catEl = document.querySelector('.ring-cat');
  const lb = document.querySelector('.lightbox');
  const st = { rot: 0 };
  let items = [], cards = [], N = 0, step = 0, R = 0, cw = 300, current = -1, visible = false, lastInteract = 0;

  const wrap = (a) => ((a + 180) % 360 + 360) % 360 - 180;

  function layout() {
    cw = Math.round(Math.max(210, Math.min(360, innerWidth * (innerWidth < 700 ? 0.62 : 0.24))));
    stage.style.setProperty('--cw', `${cw}px`);
    R = (cw / 2 + (innerWidth < 700 ? 14 : 26)) / Math.tan(Math.PI / N);
    cards.forEach((c, i) => { c.style.transform = `rotateY(${i * step}deg) translateZ(${R}px)`; });
  }

  function build(cat) {
    const src = cat === 'all' ? PORTFOLIO : PORTFOLIO.filter((p) => p.cat === cat);
    items = src.slice();
    while (items.length < 12) items = items.concat(src); // keep the ring round for small categories
    ring.innerHTML = '';
    cards = items.map((p, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'card3d'; b.dataset.i = i;
      b.setAttribute('aria-label', `${p.title}, ${CATS[p.cat]} : agrandir`);
      b.innerHTML = `<img src="${p.img}" alt="" decoding="async" draggable="false"><span>${p.title}</span>`;
      ring.append(b);
      return b;
    });
    N = items.length; step = 360 / N; st.rot = 0; current = -1;
    layout(); draw();
    gsap.fromTo(cards, { opacity: 0 }, { opacity: 1, duration: 0.8, stagger: 0.015 });
  }

  function draw() {
    ring.style.transform = `translateZ(${-R}px) rotateY(${-st.rot}deg)`;
    cards.forEach((c, i) => {
      const d = Math.abs(wrap(i * step - st.rot));
      const o = d > 95 ? 0 : Math.pow(Math.max(0, Math.cos((d * Math.PI) / 180)), 0.7);
      c.style.opacity = o.toFixed(3);
      c.style.visibility = o < 0.01 ? 'hidden' : 'visible';
      c.style.filter = `brightness(${(0.45 + 0.55 * o).toFixed(3)})`;
    });
    const idx = ((Math.round(st.rot / step) % N) + N) % N;
    if (idx !== current) {
      current = idx;
      const p = items[idx];
      titleEl.textContent = p.title; catEl.textContent = CATS[p.cat];
      gsap.fromTo([titleEl, catEl], { opacity: 0.2, y: 6 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', overwrite: true });
    }
  }

  const snapTo = (rot, dur = 1.1) => gsap.to(st, { rot: Math.round(rot / step) * step, duration: dur, ease: 'power3.out', onUpdate: draw, overwrite: true });
  const go = (dir) => { lastInteract = performance.now(); snapTo(Math.round(st.rot / step) * step + dir * step, 0.9); };

  // drag with inertia
  let drag = null;
  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.ring-nav') || e.button > 0) return;
    gsap.killTweensOf(st);
    drag = { x: e.clientX, y: e.clientY, rot: st.rot, lx: e.clientX, v: 0, moved: 0, card: e.target.closest('.card3d'), id: e.pointerId, captured: false };
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    drag.moved = Math.max(drag.moved, Math.abs(dx));
    if (!drag.captured && drag.moved > 6) { stage.setPointerCapture(drag.id); drag.captured = true; }
    const k = step / (cw * 0.9);
    st.rot = drag.rot - dx * k;
    drag.v = -(e.clientX - drag.lx) * k; drag.lx = e.clientX;
    draw();
  });
  const release = (e) => {
    if (!drag) return;
    const d = drag; drag = null; lastInteract = performance.now();
    if (e.type === 'pointercancel') { snapTo(st.rot); return; }
    if (d.moved < 6) {
      if (d.card) open(Number(d.card.dataset.i));
      else snapTo(st.rot);
      return;
    }
    snapTo(st.rot + d.v * 14);
  };
  stage.addEventListener('pointerup', release);
  stage.addEventListener('pointercancel', release);
  stage.addEventListener('click', (e) => { if (e.target.closest('.card3d') && e.detail === 0) open(Number(e.target.closest('.card3d').dataset.i)); });
  stage.querySelector('.prev').addEventListener('click', () => go(-1));
  stage.querySelector('.next').addEventListener('click', () => go(1));
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'Enter' && e.target === stage) open(current);
  });

  // gentle autoplay while visible
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.3 }).observe(stage);
  if (!reducedMotion) setInterval(() => {
    if (visible && !drag && lb.hidden && performance.now() - lastInteract > 4500 && !gsap.isTweening(st)) snapTo(st.rot + step, 1.4);
  }, 3200);

  // filters
  document.querySelectorAll('.filters .pill').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.filters .pill').forEach((x) => x.classList.toggle('on', x === b));
    lastInteract = performance.now();
    gsap.to(cards, { opacity: 0, duration: 0.25, onComplete: () => build(b.dataset.cat) });
  }));

  // lightbox
  const img = lb.querySelector('img'), cap = lb.querySelector('figcaption');
  function open(i) {
    const p = items[i]; if (!p) return;
    img.src = p.img; img.alt = p.title;
    cap.innerHTML = '';
    cap.append(document.createTextNode(p.title));
    const s = document.createElement('small'); s.textContent = CATS[p.cat]; cap.append(s);
    lb.hidden = false; lenis?.stop();
    gsap.fromTo(lb, { opacity: 0 }, { opacity: 1, duration: 0.35 });
    gsap.fromTo(lb.querySelector('figure'), { scale: 0.92, y: 20 }, { scale: 1, y: 0, duration: 0.6, ease: 'expo.out' });
    lb.querySelector('.lb-close').focus();
  }
  function close() {
    gsap.to(lb, { opacity: 0, duration: 0.25, onComplete: () => { lb.hidden = true; lenis?.start(); stage.focus({ preventScroll: true }); } });
  }
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.closest('.lb-close')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lb.hidden) close(); });

  window.addEventListener('resize', () => { layout(); draw(); });
  build('all');
}
