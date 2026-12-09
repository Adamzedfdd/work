// Le monde: the globe in orbit, destination chips, projected labels and a destination card.
import gsap from 'gsap';
import { DESTINATIONS, km, fmt, hours } from './data.js';

const RABAT = { lat: 34.02, lon: -6.84 };

export function initMonde({ world, prefill }) {
  const globe = world.globe;
  const stageEl = document.getElementById('globe-stage');
  const layer = stageEl.querySelector('.globe-labels');
  const card = document.querySelector('.dest');
  const bar = document.querySelector('.dest-bar');
  globe.setDestinations(DESTINATIONS);
  globe.attach(stageEl);

  const labels = DESTINATIONS.map((d) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'glabel'; b.textContent = d.name;
    b.addEventListener('click', () => select(d.id));
    layer.append(b);
    return { d, el: b, o: -1 };
  });
  const home = document.createElement('span');
  home.className = 'glabel home'; home.textContent = 'Rabat · Altitude';
  layer.append(home);
  labels.push({ d: RABAT, el: home, o: -1 });

  bar.innerHTML = DESTINATIONS.map((d) => `<button type="button" class="pill" data-id="${d.id}">${d.name}</button>`).join('');
  bar.addEventListener('click', (e) => { const b = e.target.closest('[data-id]'); if (b) select(b.dataset.id); });

  function intro() {
    card.innerHTML = `
      <span class="dest-k">Depuis Rabat · 5 continents</span>
      <h3>Où allons-nous ?</h3>
      <p>Voyages d'agrément, Omra, voyages d'affaires et délégations : choisissez une destination sur le globe, ou faites-le tourner.</p>
      <div class="dest-facts"><div><b>${DESTINATIONS.length}</b><small>Destinations phares</small></div><div><b>1997</b><small>Depuis</small></div><div><b>24/7</b><small>Suivi de dossier</small></div></div>`;
  }

  let active = null;
  function select(id) {
    const d = DESTINATIONS.find((x) => x.id === id);
    if (!d) return;
    active = id;
    globe.focusOn(d.lat, d.lon);
    globe.setActive(id);
    labels.forEach((L) => L.el.classList.toggle('on', L.d.id === id));
    bar.querySelectorAll('.pill').forEach((b) => b.classList.toggle('on', b.dataset.id === id));
    const dist = km(RABAT, d);
    card.innerHTML = `
      <span class="dest-k">${d.region} · ${d.kind}</span>
      <h3>${d.name}</h3>
      <p>${d.text}</p>
      <div class="dest-facts"><div><b>${fmt(dist)} km</b><small>Depuis Rabat</small></div><div><b>≈ ${hours(dist / 820 + 0.5)}</b><small>De vol, hors escale</small></div></div>
      <button type="button" class="btn btn-sand btn-sm dest-go">Demander ce voyage →</button>`;
    card.querySelector('.dest-go').addEventListener('click', () => prefill('Voyage sur-mesure', `Bonjour, je souhaite organiser un voyage à destination de ${d.name} (${d.kind.toLowerCase()}) au départ du Maroc.\nDates souhaitées : \nNombre de voyageurs : \nMerci de me faire une proposition.`));
    gsap.fromTo(card.children, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.04, ease: 'power3.out' });
  }
  intro();

  // runs right after the globe is drawn each frame
  let shown = true;
  return function update(k) {
    const show = k.ga > 0.02;
    if (show !== shown) { shown = show; layer.style.display = show ? '' : 'none'; }
    if (!show) return;
    const r = stageEl.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    labels.forEach((L) => {
      const p = globe.project(L.d.lat, L.d.lon);
      const o = Math.max(0, Math.min(1, (p.facing - 0.08) / 0.25)) * k.ga;
      const oo = Math.round(o * 20) / 20;
      if (oo !== L.o) { L.o = oo; L.el.style.opacity = oo; L.el.style.pointerEvents = oo > 0.3 ? 'auto' : 'none'; }
      L.el.style.transform = `translate3d(${(p.x - r.left).toFixed(1)}px, ${(p.y - r.top).toFixed(1)}px, 0) translate(-50%, -150%)`;
    });
  };
}
