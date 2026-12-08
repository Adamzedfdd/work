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
    registry.set(id, { data, opts, draw: barsSVG });
    return `<div class="chart-wrap" data-chart="${id}">${barsSVG(data, opts)}<div class="chart-tip" hidden></div></div>`;
  }

  /** Smooth area line (one series), month labels under it, hover per point. data: [{label, value, tip}] */
  function area(data, opts = {}) {
    const id = 'ch' + (++seq);
    registry.set(id, { data, opts, draw: areaSVG });
    return `<div class="chart-wrap area-wrap" data-chart="${id}">${areaSVG(data, opts)}<div class="chart-tip" hidden></div></div>`;
  }
  function areaSVG(data, opts = {}) {
    const W = opts.width || 560, H = opts.height || 140, padB = 24, padT = 12, padX = 6;
    const max = Math.max(...data.map((d) => d.value), 1) * 1.08;
    const n = data.length;
    const x = (i) => padX + (n === 1 ? (W - 2 * padX) / 2 : (i * (W - 2 * padX)) / (n - 1));
    const y = (v) => padT + (H - padT - padB) * (1 - v / max);
    const pts = data.map((d, i) => [x(i), y(d.value)]);
    // Monotone-ish smoothing with short horizontal control handles.
    const line = pts.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `C${pts[i - 1][0] + (p[0] - pts[i - 1][0]) / 2},${pts[i - 1][1]} ${pts[i - 1][0] + (p[0] - pts[i - 1][0]) / 2},${p[1]} ${p[0]},${p[1]}`)).join(' ');
    const base = H - padB;
    const gid = 'ag' + Math.random().toString(36).slice(2, 7);
    const slot = (W - 2 * padX) / Math.max(1, n - 1);
    return `
      <svg class="chart area" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${U.esc(opts.label || 'Trend')}">
        <defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" class="area-stop-a"/><stop offset="1" class="area-stop-b"/></linearGradient></defs>
        <line x1="${padX}" x2="${W - padX}" y1="${base}" y2="${base}" class="area-base"/>
        <path d="${line} L${pts[n - 1][0]},${base} L${pts[0][0]},${base} Z" fill="url(#${gid})"/>
        <path d="${line}" class="area-line"/>
        ${data.map((d, i) => `<g class="bar-g area-pt" data-tip="${U.esc(d.tip || d.label + ': ' + d.value)}"><rect class="hit" x="${x(i) - slot / 2}" y="0" width="${slot}" height="${H}"/><line class="area-guide" x1="${x(i)}" x2="${x(i)}" y1="${padT}" y2="${base}"/><circle cx="${x(i)}" cy="${pts[i][1]}" r="4" class="area-dot ${i === n - 1 ? 'last' : ''}"/>${(i % Math.ceil(n / 7) === 0 && n - 1 - i >= Math.ceil(n / 7)) || i === n - 1 ? `<text x="${x(i)}" y="${H - 6}" text-anchor="${i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}" class="axis">${U.esc(d.label)}</text>` : ''}</g>`).join('')}
      </svg>`;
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
      tmp.innerHTML = (entry.draw || barsSVG)(entry.data, Object.assign({}, entry.opts, { width: w }));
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
  function spark(values, opts = {}) {
    const W = 120, H = 32;
    // Prices hug their own range (a $80 drop on $2,300 should show); counts start at zero.
    const max = Math.max(...values, opts.fit ? -Infinity : 1), min = Math.min(...values, opts.fit ? Infinity : 0);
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
  Nook.charts = { bars, area, spark, ring, fit };
})();
