// The House: a modern riad shown as an architectural cutaway model.
// Four rooms in a pinwheel around a zellige courtyard; each room is one pillar of the foundation.
// Units are metres; floor at y = 0; walls are cut at H so the plan reads from above.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import * as TX from './textures.js';

export const H = 2.4;
export const T = 0.26;

export const BOUNDS = {
  courtyard: { x0: -4, x1: 4, z0: -4, z1: 4 },
  hall: { x0: -11, x1: 4, z0: -11, z1: -4 },
  studio: { x0: 4, x1: 11, z0: -11, z1: 4 },
  salon: { x0: -4, x1: 11, z0: 4, z1: 11 },
  gallery: { x0: -11, x1: -4, z0: -4, z1: 11 },
};
export const centerOf = (k) => { const b = BOUNDS[k]; return new THREE.Vector3((b.x0 + b.x1) / 2, 0, (b.z0 + b.z1) / 2); };

export const TABLE = { x: -3.5, z: -7.5, R: 2.0, r: 1.05, seatR: 2.6, top: 0.74 };

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...o });

export function buildHouse({ seats }) {
  const M = {
    plaster: std('#f3ede3', { roughness: 0.93 }),
    plinth: std('#e6dccb', { roughness: 0.95 }),
    plinthSide: std('#2a2f6e', { roughness: 0.7 }),
    cap: std('#0e1260', { roughness: 0.6 }),
    wood: std('#a87b51', { roughness: 0.55 }),
    woodLight: std('#d7bb92', { roughness: 0.6 }),
    woodDark: std('#5c3c25', { roughness: 0.5 }),
    navy: std('#1a2170', { roughness: 0.9 }),
    navySoft: std('#2b347f', { roughness: 0.95 }),
    cream: std('#ece3d2', { roughness: 0.95 }),
    terracotta: std('#c26a45', { roughness: 0.9 }),
    gold: std('#c09a4a', { roughness: 0.28, metalness: 0.85 }),
    metal: std('#2c2e38', { roughness: 0.45, metalness: 0.6 }),
    leaf: std('#3d6b45', { roughness: 0.85, flatShading: true }),
    leafDark: std('#2d5536', { roughness: 0.85, flatShading: true }),
    orange: std('#ef8a22', { roughness: 0.6 }),
    pot: std('#1f5f52', { roughness: 0.4 }),
    water: new THREE.MeshStandardMaterial({ color: '#2a8ea8', roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.9 }),
    screen: std('#15171f', { roughness: 0.3, metalness: 0.3 }),
    paper: std('#faf7f0', { roughness: 0.9 }),
    blush: std('#d9a48f', { roughness: 0.95 }),
    sage: std('#8fa58a', { roughness: 0.95 }),
  };

  const root = new THREE.Group();
  const statics = [];     // meshes merged by material at the end
  const add = (mesh, dynamic = false) => {
    mesh.castShadow = true; mesh.receiveShadow = true;
    if (dynamic) root.add(mesh); else statics.push(mesh);
    return mesh;
  };
  const box = (w, h, d, mat, x, y, z, ry = 0, dyn = false) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y + h / 2, z); m.rotation.y = ry; m.updateMatrixWorld();
    return add(m, dyn);
  };
  const cyl = (rt, rb, h, seg, mat, x, y, z, dyn = false) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
    m.position.set(x, y + h / 2, z); m.updateMatrixWorld();
    return add(m, dyn);
  };
  const plane = (w, h, mat, x, y, z, ry = 0, dyn = true) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z); m.rotation.y = ry; m.updateMatrixWorld();
    m.castShadow = false; m.receiveShadow = true; root.add(m);
    return m;
  };

  // ---------- plinth + soft shadow ----------
  box(23.4, 0.5, 23.4, M.plinth, 0, -0.5, 0);
  box(23.5, 0.9, 23.5, M.plinthSide, 0, -1.4, 0);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ map: TX.softShadow(), transparent: true, depthWrite: false, opacity: 0.8 }));
  sh.rotation.x = -Math.PI / 2; sh.position.y = -3.2; root.add(sh);

  // ---------- floors (one per room, tinted on hover) ----------
  const floors = {};
  const floorTex = {
    courtyard: TX.zellige(4),
    hall: TX.woodFloor(),
    studio: TX.lightWood(),
    salon: TX.tiles('#c98a62', '#9c5f40', 8, [7.5, 3.5], 0.12),
    gallery: TX.tiles('#ebe4d7', '#cfc5b3', 4, [3.5, 7.5], 0.05),
  };
  for (const [k, b] of Object.entries(BOUNDS)) {
    const mat = new THREE.MeshStandardMaterial({ map: floorTex[k], roughness: k === 'gallery' ? 0.35 : 0.75, emissive: new THREE.Color('#d4a640'), emissiveIntensity: 0 });
    const f = new THREE.Mesh(new THREE.PlaneGeometry(b.x1 - b.x0, b.z1 - b.z0), mat);
    f.rotation.x = -Math.PI / 2; f.position.set((b.x0 + b.x1) / 2, 0.005, (b.z0 + b.z1) / 2);
    f.receiveShadow = true; f.userData.room = k; root.add(f);
    floors[k] = f;
  }

  // ---------- walls ----------
  const wall = (x1, z1, x2, z2, openings = []) => {
    const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz);
    const L = len + T, axisX = Math.abs(dx) > Math.abs(dz);
    const start = axisX ? Math.min(x1, x2) : Math.min(z1, z2);
    const ops = openings.map((o) => ({ ...o, a: o.at - start + T / 2 - o.w / 2, b: o.at - start + T / 2 + o.w / 2 })).sort((p, q) => p.a - q.a);
    const arch = (path, a, b, top, kind, down) => {
      const w = b - a, m = (a + b) / 2;
      const rise = kind === 'round' ? w / 2 : w * 0.62;
      const ys = top - rise;
      if (!down) { path.lineTo(a, ys); }
      if (kind === 'round') path.absarc(m, ys, w / 2, Math.PI, 0, true);
      else {
        path.quadraticCurveTo(a, top - rise * 0.12, m, top);
        path.quadraticCurveTo(b, top - rise * 0.12, b, ys);
      }
    };
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    for (const o of ops.filter((o) => !o.bottom)) {
      s.lineTo(o.a, 0); s.lineTo(o.a, o.top - (o.arch === 'round' ? o.w / 2 : o.w * 0.62));
      arch(s, o.a, o.b, o.top, o.arch, true);
      s.lineTo(o.b, 0);
    }
    s.lineTo(L, 0); s.lineTo(L, H); s.lineTo(0, H); s.closePath();
    for (const o of ops.filter((o) => o.bottom)) {
      const p = new THREE.Path();
      const rise = o.arch === 'round' ? o.w / 2 : o.w * 0.62;
      p.moveTo(o.a, o.bottom); p.lineTo(o.b, o.bottom); p.lineTo(o.b, o.top - rise);
      // walk back over the arch from b to a
      const w = o.b - o.a, m = (o.a + o.b) / 2;
      if (o.arch === 'round') p.absarc(m, o.top - rise, w / 2, 0, Math.PI, false);
      else { p.quadraticCurveTo(o.b, o.top - rise * 0.12, m, o.top); p.quadraticCurveTo(o.a, o.top - rise * 0.12, o.a, o.top - rise); }
      p.closePath();
      s.holes.push(p);
    }
    const g = new THREE.ExtrudeGeometry(s, { depth: T, bevelEnabled: false, curveSegments: 10 });
    g.translate(0, 0, -T / 2);
    const mesh = new THREE.Mesh(g, M.plaster);
    const ang = Math.atan2(-(axisX ? 0 : 1), axisX ? 1 : 0);
    // place the local origin at the wall start minus half a thickness (corner overlap)
    if (axisX) mesh.position.set(start - T / 2, 0, z1);
    else mesh.position.set(x1, 0, start - T / 2);
    mesh.rotation.y = axisX ? 0 : -Math.PI / 2;
    mesh.updateMatrixWorld();
    add(mesh);
    // poché cap on the cut
    const cap = new THREE.Mesh(new THREE.BoxGeometry(L, 0.03, T + 0.01), M.cap);
    cap.position.set(L / 2, H + 0.015, 0);
    const holder = new THREE.Object3D(); holder.position.copy(mesh.position); holder.rotation.copy(mesh.rotation); holder.add(cap);
    holder.updateMatrixWorld(true); add(cap);
    return ang;
  };
  const win = (at) => ({ at, w: 1.0, bottom: 0.8, top: 2.05, arch: 'pointed' });
  const door = (at, w = 1.2) => ({ at, w, top: 2.1, arch: 'pointed' });
  const archway = (at) => ({ at, w: 1.9, top: 2.15, arch: 'pointed' });

  // outer walls
  wall(-11, -11, 11, -11, [win(-9), win(-6), win(-0.5), win(2.4), win(6.2), win(9)]);
  wall(11, -11, 11, 11, [win(-9.2), win(-6.8), win(2.9), win(6.2), win(9)]);
  wall(-11, 11, 11, 11, [door(-7.5, 1.6), win(-1.5), win(1.8), win(5.5), win(8.6)]);
  wall(-11, -11, -11, 11, [win(-9), win(-6), win(9.6)]);
  // inner walls: each line = one room divider + one courtyard side
  wall(-11, -4, 4, -4, [door(-7.5), archway(-2.4), archway(0), archway(2.4)]);
  wall(4, -11, 4, 4, [door(-7.5), archway(-2.4), archway(0), archway(2.4)]);
  wall(-4, 4, 11, 4, [archway(-2.4), archway(0), archway(2.4), door(7.5)]);
  wall(-4, -4, -4, 11, [archway(-2.4), archway(0), archway(2.4), door(7.5)]);

  // ---------- furniture helpers ----------
  const facing = (fromX, fromZ, toX, toZ) => Math.atan2(toX - fromX, toZ - fromZ); // rotation.y so +z faces target
  const chair = (x, z, ry, seatMat = M.navy, dyn = false) => {
    const g = new THREE.Group();
    const parts = [
      [new RoundedBoxGeometry(0.54, 0.1, 0.52, 3, 0.04), seatMat, 0, 0.46, 0],
      [new RoundedBoxGeometry(0.54, 0.56, 0.08, 3, 0.035), seatMat, 0, 0.78, -0.25],
      [new THREE.CylinderGeometry(0.035, 0.035, 0.4, 8), M.metal, 0, 0.22, 0],
      [new THREE.CylinderGeometry(0.26, 0.26, 0.03, 16), M.metal, 0, 0.02, 0],
    ];
    for (const [geo, mat, px, py, pz] of parts) {
      const m = new THREE.Mesh(geo, mat); m.position.set(px, py, pz); m.castShadow = m.receiveShadow = true; g.add(m);
    }
    g.position.set(x, 0, z); g.rotation.y = ry; g.updateMatrixWorld(true);
    if (dyn) { root.add(g); return g; }
    g.children.forEach((m) => statics.push(m));
    return g;
  };
  const stool = (x, z, mat) => { cyl(0.2, 0.2, 0.06, 16, mat, x, 0.42, z); cyl(0.03, 0.03, 0.42, 8, M.metal, x, 0, z); cyl(0.17, 0.17, 0.02, 16, M.metal, x, 0, z); };
  const plant = (x, z, s = 1, potMat = M.terracotta) => {
    cyl(0.22 * s, 0.17 * s, 0.42 * s, 16, potMat, x, 0, z);
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28 * s, 0), i % 2 ? M.leaf : M.leafDark);
      m.position.set(x + Math.cos(i * 2.1) * 0.12 * s, (0.62 + i * 0.18) * s, z + Math.sin(i * 2.1) * 0.12 * s);
      m.rotation.set(i, i * 2, 0); m.updateMatrixWorld(); add(m);
    }
  };
  const tree = (x, z) => {
    cyl(0.48, 0.38, 0.62, 20, M.pot, x, 0, z);
    cyl(0.44, 0.44, 0.02, 20, std('#5a4330'), x, 0.6, z);
    cyl(0.06, 0.08, 1.0, 8, M.woodDark, x, 0.6, z);
    const blobs = [[0, 1.95, 0, 0.72], [0.38, 1.7, 0.2, 0.5], [-0.35, 1.75, -0.18, 0.52], [0.05, 2.35, -0.1, 0.45]];
    blobs.forEach(([bx, by, bz, r], i) => {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), i % 2 ? M.leaf : M.leafDark);
      m.position.set(x + bx, by, z + bz); m.rotation.y = i; m.updateMatrixWorld(); add(m);
    });
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4, yy = 1.6 + (i % 3) * 0.3;
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), M.orange);
      m.position.set(x + Math.cos(a) * 0.62, yy, z + Math.sin(a) * 0.62); m.updateMatrixWorld(); add(m);
    }
  };
  const floorFlag = (x, z, kind, ry) => {
    cyl(0.12, 0.14, 0.05, 16, M.gold, x, 0, z);
    cyl(0.018, 0.018, 2.05, 8, M.gold, x, 0.05, z);
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), M.gold); s.position.set(x, 2.12, z); s.updateMatrixWorld(); add(s);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.5), new THREE.MeshStandardMaterial({ map: TX.flag(kind), side: THREE.DoubleSide, roughness: 0.8 }));
    f.position.set(x + Math.sin(ry) * 0.39, 1.8, z + Math.cos(ry) * 0.39); f.rotation.y = ry + Math.PI / 2;
    f.castShadow = true; root.add(f);
  };
  const frame = (x, z, ry, w, h, url, y = 1.35) => {
    const back = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, h + 0.12, 0.05), M.gold);
    back.position.set(x, y, z); back.rotation.y = ry; back.updateMatrixWorld(); add(back);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: TX.image(url), roughness: 0.6 }));
    pic.position.set(x + Math.sin(ry) * 0.03, y, z + Math.cos(ry) * 0.03); pic.rotation.y = ry; root.add(pic);
  };
  const vase = (x, z, mat = M.pot, s = 1) => {
    const pts = [[0, 0], [0.14, 0], [0.2, 0.1], [0.22, 0.3], [0.16, 0.48], [0.09, 0.56], [0.1, 0.64], [0, 0.64]].map(([a, b]) => new THREE.Vector2(a * s, b * s));
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), mat); m.position.set(x, 0, z); m.updateMatrixWorld(); return add(m);
  };

  // ---------- courtyard ----------
  {
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.4, 0.42, 8), M.plaster);
    basin.position.set(0, 0.21, 0); basin.rotation.y = Math.PI / 8; basin.updateMatrixWorld(); add(basin);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.44, 0.16, 8, 1, true), new THREE.MeshStandardMaterial({ map: TX.zellige(1), roughness: 0.4 }));
    band.position.set(0, 0.1, 0); band.rotation.y = Math.PI / 8; band.receiveShadow = true; root.add(band);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 0.03, 8), M.water);
    water.position.set(0, 0.43, 0);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.06, 6, 8), M.plaster);
    rim.rotation.set(Math.PI / 2, 0, Math.PI / 8); rim.position.set(0, 0.44, 0); rim.updateMatrixWorld(); add(rim); water.rotation.y = Math.PI / 8; root.add(water);
    const pts = [[0, 0], [0.12, 0], [0.08, 0.35], [0.1, 0.5], [0.42, 0.62], [0.46, 0.68], [0.06, 0.7], [0.04, 0.9], [0, 0.92]].map(([a, b]) => new THREE.Vector2(a, b));
    const bowl = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), M.plaster); bowl.position.set(0, 0.38, 0); bowl.updateMatrixWorld(); add(bowl);
    const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.03, 0.4, 8), new THREE.MeshStandardMaterial({ color: '#cfeffa', transparent: true, opacity: 0.7, roughness: 0.1 }));
    jet.position.set(0, 1.5, 0); root.add(jet);
    [[-2.75, -2.75], [2.75, -2.75], [-2.75, 2.75], [2.75, 2.75]].forEach(([x, z]) => tree(x, z));
    // two low benches
    box(1.6, 0.42, 0.45, M.cream, 0, 0, -3.35); box(1.6, 0.42, 0.45, M.cream, 0, 0, 3.35);
  }

  // ---------- Dialogue Hall: the table ----------
  const seatObjs = [];
  {
    const { x: cx, z: cz, R, r, top } = TABLE;
    const rug = new THREE.Mesh(new THREE.CircleGeometry(3.45, 64), new THREE.MeshStandardMaterial({ map: TX.rugRound(), roughness: 0.95 }));
    rug.rotation.x = -Math.PI / 2; rug.position.set(cx, 0.012, cz); rug.receiveShadow = true; root.add(rug);
    const ring = new THREE.Shape(); ring.absarc(0, 0, R, 0, Math.PI * 2, false);
    const hole = new THREE.Path(); hole.absarc(0, 0, r, 0, Math.PI * 2, true); ring.holes.push(hole);
    const tg = new THREE.ExtrudeGeometry(ring, { depth: 0.07, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 64 });
    tg.rotateX(-Math.PI / 2);
    const tbl = new THREE.Mesh(tg, M.wood); tbl.position.set(cx, top - 0.07, cz); tbl.updateMatrixWorld(); add(tbl);
    const inlay = new THREE.Shape(); inlay.absarc(0, 0, R - 0.16, 0, Math.PI * 2, false);
    const ih = new THREE.Path(); ih.absarc(0, 0, R - 0.62, 0, Math.PI * 2, true); inlay.holes.push(ih);
    const ig = new THREE.ShapeGeometry(inlay, 64); ig.rotateX(-Math.PI / 2);
    const inl = new THREE.Mesh(ig, M.navySoft); inl.position.set(cx, top + 0.023, cz); inl.receiveShadow = true; root.add(inl);
    // legs + apron ring
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + 0.2; cyl(0.045, 0.035, top - 0.07, 10, M.woodDark, cx + Math.cos(a) * 1.5, 0, cz + Math.sin(a) * 1.5); }
    const apron = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.05, 8, 64), M.woodDark);
    apron.rotation.x = Math.PI / 2; apron.position.set(cx, top - 0.14, cz); apron.updateMatrixWorld(); add(apron);
    // seal in the middle
    const seal = new THREE.Mesh(new THREE.CircleGeometry(0.92, 64), new THREE.MeshStandardMaterial({ map: TX.image('brand/seal-1024.png'), transparent: true, roughness: 0.5 }));
    seal.rotation.x = -Math.PI / 2; seal.position.set(cx, 0.03, cz); root.add(seal);

    seats.forEach((s, i) => {
      const a = s.angle;
      const ca = Math.cos(a), sa = Math.sin(a);
      const pull = s.you ? 0.42 : 0;
      const sx = cx + ca * (TABLE.seatR + pull), sz = cz + sa * (TABLE.seatR + pull);
      // chair faces the centre: its +z axis points to (cx,cz); our chair's back is at -z, so rotate to face centre
      const ry = facing(sx, sz, cx, cz) + (s.you ? 0.35 : 0);
      const seatMat = s.you ? std('#c9a24c', { roughness: 0.6, emissive: new THREE.Color('#d4a640'), emissiveIntensity: 0 })
        : std('#1a2170', { roughness: 0.9, emissive: new THREE.Color('#d4a640'), emissiveIntensity: 0 });
      const ch = chair(sx, sz, ry, seatMat, true);
      // nameplate, facing outward (towards the chair)
      const np = TX.nameplate(s.name, s.sub, s.style);
      const mats = [M.paper, M.paper, M.paper, M.paper, new THREE.MeshStandardMaterial({ map: np.texture, roughness: 0.5 }), M.paper];
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.125, 0.03), mats);
      const pr = R - 0.3;
      plate.position.set(cx + ca * pr, top + 0.085, cz + sa * pr);
      plate.rotation.y = facing(cx, cz, cx + ca, cz + sa); plate.rotateX(-0.25);
      plate.castShadow = true; root.add(plate);
      // desk flag
      if (s.flag) {
        const fa = a + 0.2, fr = R - 0.38;
        const fx = cx + Math.cos(fa) * fr, fz = cz + Math.sin(fa) * fr;
        cyl(0.04, 0.05, 0.02, 12, M.gold, fx, top + 0.02, fz);
        cyl(0.006, 0.006, 0.36, 6, M.gold, fx, top + 0.02, fz);
        const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.16), new THREE.MeshStandardMaterial({ map: TX.flag(s.flag), side: THREE.DoubleSide }));
        const fry = facing(cx, cz, fx, fz) + Math.PI / 2;
        fl.position.set(fx + Math.sin(fry) * 0.125, top + 0.28, fz + Math.cos(fry) * 0.125); fl.rotation.y = fry + Math.PI / 2;
        fl.castShadow = true; root.add(fl);
      }
      // notepad + glass
      box(0.26, 0.012, 0.34, s.you ? M.gold : M.paper, cx + ca * (R - 0.62), top + 0.005, cz + sa * (R - 0.62), facing(cx, cz, cx + ca, cz + sa));
      seatObjs.push({ ...s, chair: ch, seatMat, plate, nameplate: np, pos: new THREE.Vector3(sx, 1.1, sz), platePos: plate.position.clone() });
    });
    floorFlag(-10.1, -10.1, 'ma', Math.PI / 4);
    floorFlag(-10.1, -4.9, 'us', Math.PI / 2);
    floorFlag(3.1, -10.1, 'ie', -Math.PI / 4);
    floorFlag(3.1, -4.9, 'en', -Math.PI / 2);
    // credenza + screen on the north wall
    box(3.2, 0.7, 0.5, M.woodDark, -3.5, 0, -10.55);
    box(1.9, 1.05, 0.06, M.screen, -3.5, 0.95, -10.7);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), new THREE.MeshBasicMaterial({ map: TX.image('brand/seal-256.png'), transparent: true }));
    scr.position.set(-3.5, 1.47, -10.66); root.add(scr);
    plant(-9.0, -10.3, 1.2); plant(2.2, -10.3, 1.2); plant(-9.8, -7.5, 1.0, M.pot);
  }

  // ---------- Youth Studio ----------
  {
    const tables = [[7.4, -8.6], [7.4, -5.3], [7.4, -2.0]];
    const notebookCols = [M.terracotta, M.navySoft, M.sage, M.blush];
    tables.forEach(([x, z], i) => {
      box(2.4, 0.05, 1.0, M.woodLight, x, 0.72, z);
      box(0.06, 0.72, 0.9, M.metal, x - 1.1, 0, z); box(0.06, 0.72, 0.9, M.metal, x + 1.1, 0, z);
      [-0.75, 0, 0.75].forEach((dx, k) => {
        stool(x + dx, z - 0.85, k % 2 ? M.navy : M.terracotta);
        stool(x + dx, z + 0.85, k % 2 ? M.terracotta : M.navy);
        // laptop or notebook
        if ((k + i) % 2) {
          box(0.34, 0.02, 0.24, M.metal, x + dx, 0.77, z - 0.22);
          const s = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.012), M.screen);
          s.position.set(x + dx, 0.9, z - 0.36); s.rotation.x = -0.25; s.updateMatrixWorld(); add(s);
        } else box(0.22, 0.02, 0.3, notebookCols[(k + i) % 4], x + dx, 0.77, z + 0.2, 0.2);
      });
    });
    // whiteboard on the east wall
    box(3.0, 1.3, 0.05, M.metal, 10.82, 0.85, -4.6, Math.PI / 2);
    const wb = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 1.22), new THREE.MeshStandardMaterial({ map: TX.whiteboard(), roughness: 0.4 }));
    wb.position.set(10.78, 1.5, -4.6); wb.rotation.y = -Math.PI / 2; root.add(wb);
    // bean bags + shelf
    [[5.0, 2.5, M.gold], [6.1, 3.0, M.navySoft], [5.2, 1.3, M.terracotta]].forEach(([x, z, mat]) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 14), mat); b.scale.set(1, 0.62, 1); b.position.set(x, 0.26, z); b.updateMatrixWorld(); add(b);
    });
    box(0.4, 1.8, 2.4, M.woodLight, 10.6, 0, 0.6);
    [0.45, 0.95, 1.45].forEach((y, i) => { for (let k = 0; k < 6; k++) box(0.22, 0.28, 0.07, notebookCols[(k + i) % 4], 10.5, y, -0.3 + k * 0.32); });
    plant(10.2, -10.2, 1.2); plant(4.8, -10.2, 1.0, M.pot); plant(9.0, 3.3, 1.1);
  }

  // ---------- The Salon (Women in Diplomacy) ----------
  {
    // podium + flags
    box(0.62, 1.12, 0.5, M.navy, -2.6, 0, 7.5, Math.PI / 2);
    box(0.7, 0.05, 0.58, M.gold, -2.6, 1.12, 7.5, Math.PI / 2);
    const ps = new THREE.Mesh(new THREE.CircleGeometry(0.2, 32), new THREE.MeshBasicMaterial({ map: TX.image('brand/seal-256.png'), transparent: true }));
    ps.position.set(-2.33, 0.72, 7.5); ps.rotation.y = Math.PI / 2; root.add(ps);
    floorFlag(-3.35, 6.2, 'ie', Math.PI / 2);
    floorFlag(-3.35, 8.8, 'ma', Math.PI / 2);
    // audience
    [-0.4, 0.7].forEach((x) => [6.1, 7.0, 8.0, 8.9].forEach((z) => chair(x, z, -Math.PI / 2, M.cream)));
    // lounge
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 3.6), new THREE.MeshStandardMaterial({ map: TX.rugRect(), roughness: 0.95 }));
    rug.rotation.x = -Math.PI / 2; rug.position.set(6.4, 0.012, 7.5); rug.receiveShadow = true; root.add(rug);
    const sofa = (x, z, ry, len, mat) => {
      const g = new THREE.Group();
      const parts = [[len, 0.38, 0.85, 0, 0.19, 0], [len, 0.42, 0.2, 0, 0.55, -0.33], [0.18, 0.55, 0.85, -len / 2 + 0.09, 0.27, 0], [0.18, 0.55, 0.85, len / 2 - 0.09, 0.27, 0]];
      parts.forEach(([w, h, d, px, py, pz]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(px, py, pz); g.add(m); });
      g.position.set(x, 0, z); g.rotation.y = ry; g.updateMatrixWorld(true);
      g.children.forEach((m) => add(m));
    };
    sofa(6.4, 9.6, Math.PI, 2.4, M.blush);
    sofa(4.3, 7.5, Math.PI / 2, 1.0, M.navySoft);
    sofa(8.5, 7.5, -Math.PI / 2, 1.0, M.navySoft);
    cyl(0.55, 0.55, 0.05, 32, M.woodDark, 6.4, 0.38, 7.4); cyl(0.08, 0.2, 0.38, 16, M.gold, 6.4, 0, 7.4);
    vase(6.25, 7.3, M.pot, 0.5); box(0.3, 0.03, 0.22, M.terracotta, 6.6, 0.43, 7.55, 0.3);
    // banner
    box(0.9, 0.06, 0.3, M.metal, 9.9, 0, 5.2, -0.5);
    const bn = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 2.0), new THREE.MeshStandardMaterial({ map: TX.banner(['Women', 'shape', 'diplomacy'], 'The EN Foundation'), roughness: 0.7 }));
    bn.position.set(9.9, 1.06, 5.2); bn.rotation.y = -0.5 + Math.PI; bn.castShadow = true; root.add(bn);
    const lamp = () => { cyl(0.15, 0.15, 0.03, 16, M.gold, 9.8, 0, 9.9); cyl(0.012, 0.012, 1.5, 6, M.gold, 9.8, 0, 9.9); cyl(0.16, 0.24, 0.3, 20, M.cream, 9.8, 1.45, 9.9); };
    lamp();
    plant(-3.3, 10.3, 1.1); plant(3.0, 10.3, 1.2, M.pot); plant(10.3, 10.3, 1.0);
  }

  // ---------- The Gallery (Cultural Exchange) ----------
  {
    const W = -11 + T / 2 + 0.03;
    const posters = ['photos/poster-1777.jpg', 'photos/two-moroccos-poster.jpg', 'photos/poster-what-to-expect.jpg', 'photos/poster-youth-day.jpg'];
    [-1.9, 1.3, 4.5, 7.7].forEach((z, i) => frame(W, z, Math.PI / 2, 1.15, i === 3 ? 1.23 : 1.5, posters[i]));
    frame(-4 - T / 2 - 0.03, 9.6, -Math.PI / 2, 1.0, 1.07, 'photos/poster-revolution.jpg');
    frame(-4 - T / 2 - 0.03, 5.0, -Math.PI / 2, 1.0, 1.2, 'photos/two-moroccos-group.jpg');
    // plinths + vases
    [[-8.6, -0.3, M.pot], [-8.6, 3.0, M.terracotta], [-8.6, 6.2, M.navy]].forEach(([x, z, mat], i) => {
      box(0.5, 0.95, 0.5, M.plaster, x, 0, z); const v = vase(x, z, mat, 0.9 + i * 0.1); v.position.y = 0.95; v.updateMatrixWorld();
    });
    box(0.5, 0.45, 2.2, M.woodDark, -6.4, 0, 3.0);
    // display table with an open book
    box(1.4, 0.85, 0.8, M.woodLight, -6.6, 0, -1.8);
    box(0.7, 0.04, 0.5, M.paper, -6.6, 0.85, -1.8, 0.1);
    // entrance mat
    box(1.6, 0.012, 0.8, M.navy, -7.5, 0, 10.35);
    plant(-10.3, 10.3, 1.1); plant(-4.8, -3.3, 1.0, M.pot);
  }

  // ---------- merge statics by material ----------
  const byMat = new Map();
  for (const m of statics) {
    m.updateMatrixWorld(true);
    let g = m.geometry.clone().applyMatrix4(m.matrixWorld);
    if (g.index) g = g.toNonIndexed();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (!byMat.has(m.material)) byMat.set(m.material, []);
    byMat.get(m.material).push(g);
  }
  for (const [mat, list] of byMat) {
    const merged = mergeGeometries(list, false);
    const mesh = new THREE.Mesh(merged, mat);
    mesh.castShadow = true; mesh.receiveShadow = true;
    root.add(mesh);
  }

  return { root, floors, seats: seatObjs, materials: M };
}
