// Small interaction effects: custom cursor, magnetic buttons, tilt cards, text splitting, ambient sound.
import gsap from 'gsap';

export const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export function initCursor() {
  const el = document.querySelector('.cursor');
  if (!el || !finePointer()) return;
  const pos = { x: innerWidth / 2, y: innerHeight / 2 }, cur = { ...pos };
  window.addEventListener('pointermove', (e) => {
    pos.x = e.clientX; pos.y = e.clientY;
    if (!el.classList.contains('live')) { el.classList.add('live'); cur.x = pos.x; cur.y = pos.y; }
    const t = e.target instanceof Element ? e.target : null;
    const hover = !!t?.closest('a, button, label, select, input, textarea, .tilt');
    const drag = !hover && !!t?.closest('.map3d, .ring-stage, .globe-stage');
    el.classList.toggle('hover', hover);
    el.classList.toggle('drag', drag);
    el.classList.toggle('shade', !!t?.closest('.win-hit'));
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => el.classList.remove('live'));
  gsap.ticker.add(() => {
    cur.x += (pos.x - cur.x) * 0.22; cur.y += (pos.y - cur.y) * 0.22;
    el.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0)`;
  });
}

export function initMagnetic(root = document) {
  if (!finePointer()) return;
  root.querySelectorAll('.magnetic').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.28);
      yTo((e.clientY - r.top - r.height / 2) * 0.38);
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}

export function initTilt(root = document) {
  if (!finePointer()) return;
  root.querySelectorAll('.tilt').forEach((el) => {
    const max = el.classList.contains('pass') ? 7 : 5;
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' });
    gsap.set(el, { transformPerspective: 1000 });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      ry((x - 0.5) * max * 2); rx((0.5 - y) * max * 1.6);
      el.style.setProperty('--mx', `${x * 100}%`);
      el.style.setProperty('--my', `${y * 100}%`);
      el.style.setProperty('--shine', `${120 - x * 140}%`);
    });
    el.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}

// Wrap every word of an element in masks for line-by-line reveals (keeps <em> and other inline tags).
export function splitWords(el, cls = 'wd') {
  const words = [];
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(document.createTextNode(part)); return; }
          const outer = document.createElement('span'); outer.className = cls;
          const inner = document.createElement('span'); inner.textContent = part;
          outer.append(inner); frag.append(outer); words.push(inner);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
  return words;
}

// Ambient sound, synthesised on the fly (no audio files): wind made of filtered brown noise + a soft drone.
export function createAmbience() {
  let ctx = null, master, wind, windGain, pad, on = false;
  function init() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    const len = ctx.sampleRate * 6, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c); let last = 0;
      for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.2; }
    }
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    wind = ctx.createBiquadFilter(); wind.type = 'lowpass'; wind.frequency.value = 420; wind.Q.value = 0.8;
    windGain = ctx.createGain(); windGain.gain.value = 0.7;
    const gust = ctx.createOscillator(); gust.frequency.value = 0.07;
    const gustAmt = ctx.createGain(); gustAmt.gain.value = 220;
    gust.connect(gustAmt).connect(wind.frequency);
    const swell = ctx.createOscillator(); swell.frequency.value = 0.045;
    const swellAmt = ctx.createGain(); swellAmt.gain.value = 0.25;
    swell.connect(swellAmt).connect(windGain.gain);
    master = ctx.createGain(); master.gain.value = 0;
    src.connect(wind).connect(windGain).connect(master);
    // drone: open fifth, gently detuned
    pad = ctx.createGain(); pad.gain.value = 0.05;
    const padFilter = ctx.createBiquadFilter(); padFilter.type = 'lowpass'; padFilter.frequency.value = 600;
    [[110, -4], [110, 5], [164.8, 0], [220, 3]].forEach(([f, det]) => {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f; o.detune.value = det;
      o.connect(padFilter); o.start();
    });
    padFilter.connect(pad).connect(master);
    master.connect(ctx.destination);
    src.start(); gust.start(); swell.start();
    return true;
  }
  return {
    toggle() {
      if (!ctx && !init()) return false;
      on = !on;
      const t = ctx.currentTime;
      if (on) ctx.resume();
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.linearRampToValueAtTime(on ? 0.55 : 0, t + (on ? 1.6 : 0.6));
      return on;
    },
    // thinner, higher wind as we climb; the drone takes over in space
    setStage(s) {
      if (!ctx || !on) return;
      const t = ctx.currentTime;
      wind.frequency.setTargetAtTime(300 + Math.min(s, 5) * 120, t, 0.5);
      windGain.gain.setTargetAtTime(s > 5.5 ? 0.15 : 0.7, t, 0.8);
      pad.gain.setTargetAtTime(s > 5.5 ? 0.11 : 0.05, t, 0.8);
    },
    get on() { return on; },
  };
}
