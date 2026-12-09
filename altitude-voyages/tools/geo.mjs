// Pre-computes the small geo files the site needs, so the browser never loads a world atlas.
//  - src/data/morocco.json : Morocco outline (Kingdom of Morocco, Sahara included, no internal border)
//  - src/data/dots.json    : land dots for the globe (packed lat/lon), with the Moroccan ones flagged
import { readFileSync, writeFileSync } from 'node:fs';
import { feature, merge } from 'topojson-client';

const load = (f) => JSON.parse(readFileSync(new URL('../node_modules/world-atlas/' + f, import.meta.url)));

function moroccoGeometry(topo) {
  const geoms = topo.objects.countries.geometries.filter((g) => g.id === '504' || g.id === '732');
  if (geoms.length !== 2) throw new Error('Morocco / Sahara geometries not found');
  return merge(topo, geoms); // MultiPolygon, shared border removed
}

// ---- outline for the 3D map (50m detail, mainland ring only)
{
  const topo = load('countries-50m.json');
  const g = moroccoGeometry(topo);
  const rings = g.coordinates.map((poly) => poly[0]);
  rings.sort((a, b) => b.length - a.length);
  let ring = rings[0];
  const out = [];
  for (const [lon, lat] of ring) {
    const p = [Math.round(lon * 100) / 100, Math.round(lat * 100) / 100];
    const last = out[out.length - 1];
    if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) > 0.04) out.push(p);
  }
  writeFileSync(new URL('../src/data/morocco.json', import.meta.url), JSON.stringify(out));
  console.log('morocco ring points', out.length, 'of', ring.length);
}

// ---- land dots for the globe
{
  const land = feature(load('land-110m.json'), load('land-110m.json').objects.land);
  const topo110 = load('countries-110m.json');
  const ma = moroccoGeometry(topo110);
  const polysOf = (geom) => (geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates);
  const landPolys = land.features ? land.features.flatMap((f) => polysOf(f.geometry)) : polysOf(land.geometry);
  const maPolys = polysOf(ma);
  const bbox = (poly) => { let a = [180, 90, -180, -90]; for (const [x, y] of poly[0]) { a = [Math.min(a[0], x), Math.min(a[1], y), Math.max(a[2], x), Math.max(a[3], y)]; } return a; };
  const prep = (polys) => polys.map((p) => ({ p, b: bbox(p) }));
  const L = prep(landPolys), M = prep(maPolys);
  const inRing = (x, y, ring) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, yi] = ring[i], [xj, yj] = ring[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
  const inPolys = (x, y, polys) => polys.some(({ p, b }) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3] && inRing(x, y, p[0]) && !p.slice(1).some((h) => inRing(x, y, h)));
  const N = 42000, golden = Math.PI * (3 - Math.sqrt(5));
  const landPts = [], maPts = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = golden * i;
    const lat = (Math.asin(y) * 180) / Math.PI;
    let lon = ((Math.atan2(Math.sin(th) * r, Math.cos(th) * r) * 180) / Math.PI);
    if (lat < -60) continue; // skip Antarctica: cleaner silhouette
    if (inPolys(lon, lat, M)) maPts.push(Math.round(lat * 10), Math.round(lon * 10));
    else if (inPolys(lon, lat, L)) landPts.push(Math.round(lat * 10), Math.round(lon * 10));
  }
  const pack = (arr) => Buffer.from(new Int16Array(arr).buffer).toString('base64');
  writeFileSync(new URL('../src/data/dots.json', import.meta.url), JSON.stringify({ land: pack(landPts), ma: pack(maPts) }));
  console.log('land dots', landPts.length / 2, 'morocco dots', maPts.length / 2);
}
