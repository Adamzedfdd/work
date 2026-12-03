/* Nook — tiny SVG charts: thin rounded bars, recessive grid, hover tooltips. */
(function () {
  const U = Nook.ui;

  function niceMax(v) {
    if (v <= 0) return 1;
    const p = Math.pow(10, Math.floor(Math.log10(v)));
    const n = v / p;
    const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
    return step * p;
  }

  /**
   * Vertical bar chart. data: [{label, value, ghost?}] — `ghost` draws a faint
   * bar behind (e.g. best case behind weighted forecast).
   */
  const registry = new Map();
  let seq = 0;

  function bars(data, opts = {}) {
    const id = 'ch' + (++seq);
    registry.set(id, { data, opts });
    return `<div class="chart-wrap" data-chart="${id}">${barsSVG(data, opts)}<div class="chart-tip" hidden></div></div>`;
  }

  /** Redraw every chart in `root` at its real pixel width so text stays crisp and legible. */
  function fit(root = document) {
    root.querySelectorAll('[data-chart]').forEach((el) => {
      const entry = registry.get(el.dataset.chart);
      const w = Math.round(el.clientWidth);
      if (!entry || w < 120 || Math.abs((entry.w || 0) - w) < 4) return;
      entry.w = w;
      const svg = el.querySelector('svg');
      const tmp = document.createElement('div');
      tmp.innerHTML = barsSVG(entry.data, Object.assign({}, entry.opts, { width: w }));
      if (svg) svg.replaceWith(tmp.firstElementChild);
    });
    if (registry.size > 200) { const keep = new Set([...document.querySelectorAll('[data-chart]')].map((e) => e.dataset.chart)); for (const k of registry.keys()) if (!keep.has(k)) registry.delete(k); }
  }

  function barsSVG(data, opts = {}) {
    const W = opts.width || 560, H = opts.height || 200, padL = 44, padB = 26, padT = 10, padR = 8;
    const max = niceMax(Math.max(...data.map((d) => Math.max(d.value, d.ghost || 0, d.value2 || 0)), 1));
    const iw = W - padL - padR, ih = H - padT - padB;
    const slot = iw / data.length;
    const bw = Math.min(data.some((d) => d.value2 != null) ? 34 : 30, slot * (data.some((d) => d.value2 != null) ? 0.6 : 0.46));
    const y = (v) => padT + ih - (v / max) * ih;
    const fmt = opts.format || ((v) => U.money(v, { compact: true }));
    const ticks = [0, 0.5, 1].map((t) => t * max);
    const r = 4;
    const barPath = (x, top, w, bottom) => {
      const h = bottom - top;
      if (h <= 0.5) return '';
      const rr = Math.min(r, h, w / 2);
      return `M${x},${bottom} V${top + rr} Q${x},${top} ${x + rr},${top} H${x + w - rr} Q${x + w},${top} ${x + w},${top + rr} V${bottom} Z`;
    };
    const svg = `
      <svg class="chart" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${U.esc(opts.label || 'Bar chart')}">
        ${ticks.map((t) => `<line x1="${padL}" x2="${W - padR}" y1="${y(t)}" y2="${y(t)}" class="grid"/><text x="${padL - 8}" y="${y(t) + 4}" class="axis" text-anchor="end">${U.esc(fmt(t))}</text>`).join('')}
        ${data.map((d, i) => {
          const cx = padL + slot * i + slot / 2;
          const x = cx - bw / 2;
          const tip = opts.tip ? opts.tip(d) : `${d.label}: ${fmt(d.value)}${d.ghost != null ? ' · best case ' + fmt(d.ghost) : ''}`;
          const pair = d.value2 != null;
          const hw = pair ? (bw - 2) / 2 : bw;
          return `<g class="bar-g" data-tip="${U.esc(tip)}">
            <rect x="${cx - slot / 2}" y="${padT}" width="${slot}" height="${ih}" class="hit"/>
            ${d.ghost ? `<path d="${barPath(x, y(d.ghost), bw, y(0))}" class="bar-ghost"/>` : ''}
            <path d="${barPath(x, y(d.value), hw, y(0))}" class="bar ${d.highlight ? 'bar-hi' : ''}"/>
            ${pair ? `<path d="${barPath(x + hw + 2, y(d.value2), hw, y(0))}" class="bar bar-2"/>` : ''}
            <text x="${cx}" y="${H - 8}" class="axis" text-anchor="middle">${U.esc(d.label)}</text>
          </g>`;
        }).join('')}
      </svg>`;
    return svg.trim();
  }

  /** Tiny sparkline for stat tiles. */
  function spark(values) {
    const W = 120, H = 32;
    const max = Math.max(...values, 1), min = Math.min(...values, 0);
    const pts = values.map((v, i) => [(i / Math.max(1, values.length - 1)) * (W - 4) + 2, H - 3 - ((v - min) / Math.max(1, max - min)) * (H - 6)]);
    const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
    const last = pts[pts.length - 1];
    return `<svg class="spark" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${last[0]}" cy="${last[1]}" r="3" fill="currentColor"/></svg>`;
  }

  /** Ring gauge (0–100). */
  function ring(pct, size = 44, label = '') {
    const r = (size - 6) / 2, c = 2 * Math.PI * r;
    const p = Math.max(0, Math.min(100, pct));
    return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${U.esc(label || p + '%')}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-bg"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p / 100)}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`;
  }

  // hover tooltips for every chart on the page
  document.addEventListener('mousemove', (e) => {
    const g = e.target.closest && e.target.closest('.bar-g');
    document.querySelectorAll('.chart-tip').forEach((t) => { if (!g || !t.parentElement.contains(g)) t.hidden = true; });
    document.querySelectorAll('.bar-g.on').forEach((b) => b !== g && b.classList.remove('on'));
    if (!g) return;
    const wrap = g.closest('[data-chart]');
    const tip = wrap.querySelector('.chart-tip');
    g.classList.add('on');
    tip.textContent = g.dataset.tip;
    tip.hidden = false;
    const r = wrap.getBoundingClientRect();
    tip.style.left = Math.min(r.width - tip.offsetWidth - 4, Math.max(4, e.clientX - r.left + 12)) + 'px';
    tip.style.top = Math.max(0, e.clientY - r.top - 34) + 'px';
  });

  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => fit(), 120); });
  Nook.charts = { bars, spark, ring, fit };
})();
