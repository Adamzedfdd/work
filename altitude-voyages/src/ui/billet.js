// Billetterie: a flight request form that builds a live boarding pass.
import gsap from 'gsap';
import { FROM_AIRPORTS, TO_AIRPORTS, km, fmt, hours } from './data.js';

const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const short = (v) => (v ? new Date(`${v}T12:00`).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }) : '');
const long = (v) => (v ? new Date(`${v}T12:00`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '');
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

export function initBillet({ prefill }) {
  const form = document.getElementById('ticket');
  const pass = document.getElementById('pass');
  const q = (s) => pass.querySelector(s);
  const ALL = new Map();
  FROM_AIRPORTS.forEach(([code, city, name, lat, lon]) => ALL.set(code, { code, city, sub: `${name} · Maroc`, lat, lon, ma: true }));
  TO_AIRPORTS.forEach(([code, city, country, lat, lon]) => { if (!ALL.has(code)) ALL.set(code, { code, city, sub: country, lat, lon, ma: country === 'Maroc' }); });
  const list = [...ALL.values()];

  // departure select: Moroccan airports first, then international
  const sel = form.querySelector('[name="from"]');
  const group = (label, items) => `<optgroup label="${label}">${items.map((a) => `<option value="${a.code}">${a.city} · ${a.code}</option>`).join('')}</optgroup>`;
  sel.innerHTML = group('Maroc', list.filter((a) => a.ma)) + group('International', list.filter((a) => !a.ma));
  sel.value = 'RBA';

  let from = ALL.get('RBA'), to = ALL.get('CDG'), pax = 1;
  const toInput = form.querySelector('[name="to"]');
  const sugg = document.getElementById('t-sugg');
  const out = form.querySelector('[name="out"]'), back = form.querySelector('[name="back"]');
  const today = new Date();
  out.min = back.min = iso(today);
  out.value = iso(addDays(today, 21)); back.value = iso(addDays(today, 28));

  // destination autocomplete
  let matches = [], hi = 0;
  function showSugg() {
    const s = norm(toInput.value);
    matches = list.filter((a) => a.code !== from.code && (!s || norm(a.city).includes(s) || norm(a.sub).includes(s) || a.code.toLowerCase() === s)).slice(0, 7);
    hi = 0;
    sugg.innerHTML = matches.map((a, i) => `<li role="option" data-code="${a.code}" class="${i === hi ? 'on' : ''}"><div>${a.city}<br><span>${a.sub}</span></div><b>${a.code}</b></li>`).join('');
    sugg.hidden = !matches.length;
  }
  function choose(a) {
    if (!a) return;
    to = a; toInput.value = a.city; sugg.hidden = true; update(true);
  }
  toInput.addEventListener('focus', () => { toInput.select(); showSugg(); });
  toInput.addEventListener('input', showSugg);
  toInput.addEventListener('keydown', (e) => {
    if (sugg.hidden) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      hi = (hi + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length;
      [...sugg.children].forEach((li, i) => li.classList.toggle('on', i === hi));
    } else if (e.key === 'Enter') { e.preventDefault(); choose(matches[hi]); }
    else if (e.key === 'Escape') sugg.hidden = true;
  });
  sugg.addEventListener('pointerdown', (e) => { const li = e.target.closest('li'); if (li) { e.preventDefault(); choose(ALL.get(li.dataset.code)); } });
  toInput.addEventListener('blur', () => {
    setTimeout(() => {
      sugg.hidden = true;
      const s = norm(toInput.value);
      const exact = list.find((a) => norm(a.city) === s || a.code.toLowerCase() === s);
      if (exact && exact.code !== to.code) choose(exact); else toInput.value = to.city;
    }, 120);
  });

  sel.addEventListener('change', () => { from = ALL.get(sel.value); if (from.code === to.code) choose(list.find((a) => a.code === 'CDG')); update(true); });
  form.querySelector('.t-swap').addEventListener('click', () => {
    [from, to] = [to, from]; sel.value = from.code; toInput.value = to.city; update(true);
  });
  out.addEventListener('change', () => { back.min = out.value || iso(today); if (back.value && back.value < out.value) back.value = ''; update(); });
  back.addEventListener('change', () => update());
  form.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => { pax = Math.max(1, Math.min(9, pax + Number(b.dataset.step))); form.querySelector('output[name="pax"]').textContent = pax; update(); }));
  form.querySelectorAll('[name="cabin"]').forEach((r) => r.addEventListener('change', () => update()));

  const cabin = () => form.querySelector('[name="cabin"]:checked').value;
  const barcode = q('.barcode');
  function update(flip = false) {
    q('.p-from').textContent = from.code; q('.p-from-city').textContent = from.city;
    q('.p-to').textContent = to.code; q('.p-to-city').textContent = to.city;
    q('.p-cabin').textContent = cabin();
    q('.p-out').textContent = short(out.value) || '—';
    q('.p-back').textContent = back.value ? short(back.value) : 'Aller simple';
    q('.p-pax').textContent = pax;
    const d = km(from, to);
    q('.p-km').textContent = `${fmt(d)} km`;
    q('.p-time').textContent = `≈ ${hours(d / 820 + 0.5)}`;
    const h = hash(`${from.code}${to.code}${out.value}${back.value}${pax}${cabin()}`);
    q('.p-ref').textContent = `ALT-${1000 + (h % 9000)}`;
    // deterministic barcode from the request
    let x = 0, seed = h || 1, bars = '';
    while (x < 198) {
      seed = (seed * 1103515245 + 12345) >>> 0;
      const w = 1 + (seed >>> 16) % 3, gap = 1 + (seed >>> 8) % 3;
      bars += `<rect x="${x}" y="0" width="${w}" height="40" />`;
      x += w + gap;
    }
    barcode.innerHTML = bars;
    pass.classList.remove('stamped');
    if (flip) gsap.fromTo(pass.querySelectorAll('.pass-route b'), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'back.out(2)' });
  }
  update();

  // the little plane flying along the dashed arc
  const path = q('.pass-path path'), plane = q('.pass-plane');
  const L = path.getTotalLength();
  let running = false;
  const fly = (t) => {
    if (!running) return;
    const p = path.getPointAtLength(((t / 1000) * 0.16 % 1) * L);
    plane.setAttribute('cx', p.x.toFixed(1)); plane.setAttribute('cy', p.y.toFixed(1));
    requestAnimationFrame(fly);
  };
  new IntersectionObserver(([e]) => { const was = running; running = e.isIntersecting; if (running && !was) requestAnimationFrame(fly); }).observe(pass);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    void pass.offsetWidth;
    pass.classList.add('stamped');
    const n = `${pax} passager${pax > 1 ? 's' : ''}`;
    const msg = `Bonjour, je souhaite réserver un billet ${from.city} (${from.code}) → ${to.city} (${to.code}).\n`
      + `Aller : ${long(out.value)}\n${back.value ? `Retour : ${long(back.value)}` : 'Aller simple'}\n`
      + `${n}, classe ${cabin()}.\nMerci de me proposer les meilleures options.`;
    setTimeout(() => prefill('Billetterie', msg), 1100);
  });
}
