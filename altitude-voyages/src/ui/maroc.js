// "Signature Maroc": 3D relief map, city panel and a circuit builder.
import gsap from 'gsap';
import { createMoroccoMap } from '../scene/morocco.js';
import { CITIES, km, fmt, hours } from './data.js';

const PRIORITY = ['rabat', 'marrakech', 'fes', 'merzouga', 'casablanca', 'tanger', 'agadir', 'essaouira', 'ouarzazate', 'chefchaouen', 'atlas', 'dakhla'];
const IMPERIAL = ['rabat', 'fes', 'merzouga', 'ouarzazate', 'marrakech'];
const ROAD = 1.25, SPEED = 68; // road coefficient over great-circle distance, average km/h

export function initMaroc({ lowPower, prefill }) {
  const el = document.getElementById('map3d');
  const panel = document.querySelector('.city');
  const layer = el.querySelector('.map-labels');
  const stepsEl = document.querySelector('.circuit-steps');
  const countEl = document.querySelector('.circuit-count');
  const kmEl = document.querySelector('.c-km'), hEl = document.querySelector('.c-h'), nEl = document.querySelector('.c-n');
  const byId = Object.fromEntries(CITIES.map((c) => [c.id, c]));
  const rabat = byId.rabat;

  let map = null;
  try { map = createMoroccoMap(el, { lowPower }); } catch (err) { console.warn('Carte 3D indisponible', err); el.classList.add('no-3d'); }
  map?.setCities(CITIES);
  map?.onPick((id) => select(id));

  // DOM labels, projected onto the pins every frame
  const labels = new Map();
  CITIES.forEach((c) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'mlabel';
    b.innerHTML = `<i>+</i><span class="n">${c.name}</span>`;
    b.setAttribute('aria-label', `${c.name} : afficher l'étape`);
    b.addEventListener('click', () => select(c.id));
    layer.append(b);
    labels.set(c.id, { el: b, i: b.querySelector('i'), w: 0, compact: false, x: -999, y: -999 });
  });
  const measure = () => labels.forEach((L) => { L.el.classList.remove('compact'); L.w = L.el.offsetWidth || 90; L.compact = false; });
  document.fonts?.ready.then(measure);
  window.addEventListener('resize', () => { map?.resize(); measure(); });
  measure();

  let selected = null, circuit = [], style = 'Découverte';
  map?.onFrame(() => {
    const placed = [];
    const order = [...PRIORITY].sort((a, b) => rank(b) - rank(a));
    order.forEach((id) => {
      const L = labels.get(id), p = map.project(id);
      if (!p) return;
      const x = Math.round(p.x), y = Math.round(p.y);
      const box = { l: x - L.w / 2 - 4, r: x + L.w / 2 + 4, t: y - 44, b: y - 8 };
      const hit = placed.some((q) => !(box.r < q.l || box.l > q.r || box.b < q.t || box.t > q.b));
      const compact = hit && id !== selected;
      if (compact !== L.compact) { L.compact = compact; L.el.classList.toggle('compact', compact); }
      if (!compact) placed.push(box);
      if (x !== L.x || y !== L.y) { L.x = x; L.y = y; L.el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -130%)`; }
    });
  });
  const rank = (id) => (id === selected ? 3 : circuit.includes(id) ? 2 : 1) * 100 - PRIORITY.indexOf(id);

  // visibility → only render while on screen
  new IntersectionObserver(([e]) => map?.setVisible(e.isIntersecting), { rootMargin: '150px' }).observe(el);

  function select(id) {
    selected = id;
    const c = byId[id];
    map?.select(id);
    labels.forEach((L, k) => L.el.classList.toggle('on', k === id));
    const inC = circuit.includes(id);
    const dist = id === 'rabat' ? 'Point de départ' : `${fmt(km(rabat, c) * ROAD)} km`;
    panel.innerHTML = `
      <span class="city-k">Étape · ${String(CITIES.indexOf(c) + 1).padStart(2, '0')} / ${CITIES.length}</span>
      <h3>${c.name}</h3>
      <p class="city-tag">${c.tag}</p>
      <p>${c.text}</p>
      <ul>${c.exp.map((x) => `<li>${x}</li>`).join('')}</ul>
      <div class="city-facts">
        <div><small>Séjour</small><b>${c.nights} nuit${c.nights > 1 ? 's' : ''}</b></div>
        <div><small>Saison</small><b>${c.season}</b></div>
        <div><small>Depuis Rabat</small><b>${dist}</b></div>
      </div>
      <button type="button" class="btn ${inC ? 'btn-glass' : 'btn-sand'} btn-block city-add">${inC ? 'Retirer du circuit' : '+ Ajouter au circuit'}</button>`;
    panel.querySelector('.city-add').addEventListener('click', () => toggle(id));
    gsap.fromTo(panel.children, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.04, ease: 'power3.out' });
  }

  function toggle(id) {
    circuit = circuit.includes(id) ? circuit.filter((x) => x !== id) : [...circuit, id];
    render();
    if (id === selected) select(id);
  }

  function render() {
    map?.setCircuit(circuit);
    labels.forEach((L, id) => {
      const n = circuit.indexOf(id);
      L.el.classList.toggle('in', n >= 0);
      L.i.textContent = n >= 0 ? n + 1 : '+';
    });
    countEl.textContent = `${circuit.length} étape${circuit.length > 1 ? 's' : ''}`;
    if (!circuit.length) {
      stepsEl.innerHTML = '<li class="empty">Ajoutez des étapes depuis la carte pour tracer votre route.</li>';
      kmEl.textContent = hEl.textContent = nEl.textContent = '—';
      return;
    }
    stepsEl.innerHTML = circuit.map((id) => `<li>${byId[id].name}<button type="button" data-rm="${id}" aria-label="Retirer ${byId[id].name}">×</button></li>`).join('');
    let d = 0;
    for (let i = 1; i < circuit.length; i++) d += km(byId[circuit[i - 1]], byId[circuit[i]]) * ROAD;
    const nights = circuit.reduce((s, id) => s + byId[id].nights, 0);
    kmEl.textContent = circuit.length > 1 ? `${fmt(d)} km` : '—';
    hEl.textContent = circuit.length > 1 ? hours(d / SPEED) : '—';
    nEl.textContent = `${nights + 1} jours`;
  }
  stepsEl.addEventListener('click', (e) => { const b = e.target.closest('[data-rm]'); if (b) toggle(b.dataset.rm); });

  document.querySelectorAll('.circuit-style .pill').forEach((b) => b.addEventListener('click', () => {
    style = b.dataset.style;
    document.querySelectorAll('.circuit-style .pill').forEach((x) => x.classList.toggle('on', x === b));
  }));
  document.querySelector('[data-act="circuit-clear"]').addEventListener('click', () => { circuit = []; render(); if (selected) select(selected); });
  document.querySelector('[data-act="circuit-classic"]').addEventListener('click', () => {
    circuit = IMPERIAL.slice(); render(); select('merzouga');
  });
  document.querySelector('[data-act="circuit-quote"]').addEventListener('click', () => {
    const route = circuit.length ? circuit.map((id) => byId[id].name).join(' → ') : 'à composer avec vous';
    const extra = circuit.length > 1 ? ` (environ ${kmEl.textContent} de route, ${nEl.textContent})` : '';
    prefill('Voyage sur-mesure', `Bonjour, je souhaite un circuit « ${style} » au Maroc : ${route}${extra}.\nDates souhaitées : \nNombre de voyageurs : \nMerci de me proposer un programme et un devis.`);
  });

  select('rabat');
  render();
  return { resize: () => map?.resize() };
}
