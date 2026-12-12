// People in the House: architectural-model figures (no faces, soft colours) drawn with a handful of
// instanced meshes. They breathe, talk, listen, walk around the fountain and, at the end, turn to you.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TABLE } from './house.js';

const cap = (r, len, { s = [1, 1, 1], rx = 0, rz = 0, at = [0, 0, 0] } = {}) => {
  const g = new THREE.CapsuleGeometry(r, len, 3, 10);
  g.scale(...s); g.rotateX(rx); g.rotateZ(rz); g.translate(...at);
  return g;
};

// seated: origin on the seat surface, facing +z
function seatedGeo() {
  return mergeGeometries([
    cap(0.15, 0.3, { s: [1.22, 1, 0.82], rx: -0.08, at: [0, 0.36, -0.07] }),
    cap(0.074, 0.3, { rx: Math.PI / 2, at: [-0.085, 0.085, 0.12] }),
    cap(0.074, 0.3, { rx: Math.PI / 2, at: [0.085, 0.085, 0.12] }),
    cap(0.062, 0.38, { at: [-0.085, -0.24, 0.31] }),
    cap(0.062, 0.38, { at: [0.085, -0.24, 0.31] }),
    cap(0.052, 0.24, { rx: -0.35, at: [-0.215, 0.4, -0.03] }),
    cap(0.052, 0.24, { rx: -0.35, at: [0.215, 0.4, -0.03] }),
    cap(0.048, 0.22, { rx: Math.PI / 2 + 0.15, at: [-0.185, 0.2, 0.15] }),
    cap(0.048, 0.22, { rx: Math.PI / 2 + 0.15, at: [0.185, 0.2, 0.15] }),
  ]);
}
// standing: origin between the feet, facing +z
function standingGeo() {
  return mergeGeometries([
    cap(0.08, 0.7, { at: [-0.09, 0.44, 0] }),
    cap(0.08, 0.7, { at: [0.09, 0.44, 0] }),
    cap(0.16, 0.36, { s: [1.2, 1, 0.8], at: [0, 1.17, 0] }),
    cap(0.055, 0.5, { rz: 0.07, at: [-0.25, 1.1, 0] }),
    cap(0.055, 0.5, { rz: -0.07, at: [0.25, 1.1, 0] }),
  ]);
}
function dressGeo() {
  const prof = [[0, 0], [0.27, 0], [0.25, 0.08], [0.2, 0.45], [0.16, 0.8], [0.15, 0.92], [0, 0.92]].map(([a, b]) => new THREE.Vector2(a, b));
  const skirt = new THREE.LatheGeometry(prof, 18).toNonIndexed();
  const rest = mergeGeometries([
    cap(0.15, 0.34, { s: [1.15, 1, 0.8], at: [0, 1.18, 0] }),
    cap(0.052, 0.5, { rz: 0.08, at: [-0.235, 1.12, 0] }),
    cap(0.052, 0.5, { rz: -0.08, at: [0.235, 1.12, 0] }),
  ]).toNonIndexed();
  return mergeGeometries([skirt, rest]);
}

const HEAD_SEAT = new THREE.Vector3(0, 0.79, -0.06);
const HEAD_STAND = new THREE.Vector3(0, 1.64, 0);

const CLOTHES = ['#1a2170', '#ece3d2', '#c26a45', '#8fa58a', '#2b347f', '#c09a4a', '#3b3f55', '#d9a48f', '#6d4a7e', '#f7f3ea', '#264d5e', '#9a3f3a'];
const FORMAL = ['#1a2170', '#2b2f45', '#3b3f55', '#ece3d2', '#1f2a5c', '#6b2d3a', '#2b347f'];
const SKIN = ['#f1d0b0', '#dcab84', '#b67f57', '#8a5a3c', '#e9c29d', '#c69067'];
const HAIR = ['#1d1714', '#3a2a20', '#5b4030', '#1a1a22', '#9a9a9a', '#2a1d18', '#6b4a2e'];
const SCARF = ['#1a2170', '#c09a4a', '#8fa58a', '#d9a48f', '#6d4a7e', '#ece3d2', '#9a3f3a'];

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

export function buildPeople(house) {
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  const figs = [];
  const fig = (o) => {
    const f = {
      x: 0, y: 0, z: 0, ry: 0, type: 'stand', role: 'idle', cover: rnd() < 0.22 ? 'scarf' : 'hair',
      cloth: pick(CLOTHES), skin: pick(SKIN), hairC: pick(HAIR), scarfC: pick(SCARF),
      ph: rnd() * 10, yaw: 0, pitch: 0, look: null, ...o,
    };
    if (f.type === 'dress' && rnd() < 0.5) f.cover = 'scarf';
    figs.push(f);
    return f;
  };
  const facing = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);

  // Dialogue Hall: delegates at the table (your seat stays empty)
  const { x: cx, z: cz } = TABLE;
  const delegates = [];
  house.seats.forEach((s, i) => {
    if (s.you) return;
    const sx = s.pos.x, sz = s.pos.z;
    delegates[i] = fig({ type: 'seat', x: sx, y: 0.51, z: sz, ry: facing(sx, sz, cx, cz), role: 'delegate', seat: i, cloth: pick(FORMAL) });
  });
  fig({ type: 'stand', x: -9.3, z: -6.0, ry: facing(-9.3, -6.0, -8.6, -6.4), role: 'chat', cloth: pick(FORMAL) });
  fig({ type: 'dress', x: -8.65, z: -6.45, ry: facing(-8.65, -6.45, -9.3, -6.0), role: 'chat' });

  // Youth Studio: students on stools, a presenter at the whiteboard
  const presenter = fig({ type: 'stand', x: 10.15, z: -4.6, ry: -Math.PI / 2, role: 'presenter', cloth: '#c09a4a' });
  [[7.4, -8.6], [7.4, -5.3], [7.4, -2.0]].forEach(([x, z], i) => {
    [-0.75, 0, 0.75].forEach((dx, k) => {
      if ((i * 3 + k) % 4 !== 3) fig({ type: 'seat', x: x + dx, y: 0.48, z: z - 0.85, ry: 0, role: 'student' });
      if ((i * 3 + k) % 3 === 0) fig({ type: 'seat', x: x + dx, y: 0.48, z: z + 0.85, ry: Math.PI, role: 'student' });
    });
  });
  fig({ type: 'seat', x: 5.0, y: 0.36, z: 2.5, ry: facing(5.0, 2.5, 5.6, 1.6), role: 'chat' });
  fig({ type: 'seat', x: 6.1, y: 0.36, z: 3.0, ry: facing(6.1, 3.0, 5.3, 1.9), role: 'chat' });

  // The Salon: a speaker at the podium, an audience, two people on the sofa
  const speaker = fig({ type: 'dress', x: -3.15, z: 7.5, ry: Math.PI / 2, role: 'speaker', cloth: '#1a2170', cover: 'hair' });
  [-0.4, 0.7].forEach((x) => [6.1, 7.0, 8.0, 8.9].forEach((z, k) => {
    if (!(x > 0 && k === 3) && !(x < 0 && k === 0)) fig({ type: 'seat', x, y: 0.51, z, ry: -Math.PI / 2, role: 'audience' });
  }));
  fig({ type: 'seat', x: 5.9, y: 0.38, z: 9.5, ry: Math.PI, role: 'chat' });
  fig({ type: 'seat', x: 6.9, y: 0.38, z: 9.5, ry: Math.PI, role: 'chat' });
  fig({ type: 'seat', x: 4.3, y: 0.38, z: 7.5, ry: Math.PI / 2, role: 'chat' });

  // The Gallery: two people at the posters, one strolling
  fig({ type: 'stand', x: -10.15, z: 1.3, ry: -Math.PI / 2, role: 'viewer' });
  fig({ type: 'dress', x: -10.1, z: 7.6, ry: -Math.PI / 2 + 0.2, role: 'viewer' });
  const gPath = [[-9.6, -0.9], [-9.6, 9.0], [-7.5, 9.0], [-7.5, -0.9]];
  fig({ type: 'stand', role: 'walker', path: gPath, speed: 0.42, s0: 3 });

  // Courtyard: a couple strolling round the fountain, two people on the benches
  fig({ type: 'stand', role: 'circle', r: 2.0, speed: 0.33, a0: 0.0 });
  fig({ type: 'dress', role: 'circle', r: 2.4, speed: 0.33 * 2.0 / 2.4, a0: 0.0 });
  fig({ type: 'seat', x: -0.35, y: 0.42, z: -3.35, ry: 0, role: 'idle' });
  fig({ type: 'seat', x: 0.45, y: 0.42, z: 3.35, ry: Math.PI, role: 'idle' });

  // chat partners look at each other
  const chats = figs.filter((f) => f.role === 'chat');
  chats.forEach((f) => {
    let best = null, bd = 9;
    chats.forEach((o) => { if (o !== f) { const d = Math.hypot(o.x - f.x, o.z - f.z); if (d < bd) { bd = d; best = o; } } });
    f.partner = best;
  });

  // ---------- meshes ----------
  const mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.82 });
  const kinds = { seat: seatedGeo(), stand: standingGeo(), dress: dressGeo() };
  const head = new THREE.SphereGeometry(0.105, 16, 12);
  const hair = new THREE.SphereGeometry(0.114, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.6); hair.rotateX(-0.55); hair.translate(0, 0.006, -0.012);
  const scarf = new THREE.SphereGeometry(0.122, 18, 12, Math.PI / 2 + 0.8, Math.PI * 2 - 1.6); scarf.translate(0, -0.004, -0.008);
  const group = new THREE.Group();
  const make = (geo, n) => {
    const m = new THREE.InstancedMesh(geo, mat, Math.max(1, n));
    m.count = n; m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
    group.add(m); return m;
  };
  const bodies = {};
  for (const k of Object.keys(kinds)) {
    const list = figs.filter((f) => f.type === k);
    bodies[k] = make(kinds[k], list.length);
    list.forEach((f, i) => { f.bi = i; bodies[k].setColorAt(i, new THREE.Color(f.cloth)); });
  }
  const heads = make(head, figs.length);
  const hairs = make(hair, figs.filter((f) => f.cover === 'hair').length);
  const scarves = make(scarf, figs.filter((f) => f.cover === 'scarf').length);
  let hi = 0, si = 0;
  figs.forEach((f, i) => {
    heads.setColorAt(i, new THREE.Color(f.skin));
    if (f.cover === 'hair') { f.ci = hi; hairs.setColorAt(hi++, new THREE.Color(f.hairC)); }
    else { f.ci = si; scarves.setColorAt(si++, new THREE.Color(f.scarfC)); }
  });
  for (const m of group.children) if (m.instanceColor) m.instanceColor.needsUpdate = true;

  // ---------- behaviour ----------
  let speakerSeat = -1, nextSwitch = 2, forced = -1, youMode = false, youSince = 0;
  const youSeat = house.seats.find((s) => s.you);
  const youPos = youSeat ? youSeat.pos.clone().setY(1.25) : new THREE.Vector3();
  const tablePeople = delegates.filter(Boolean);

  const M = new THREE.Matrix4(), B = new THREE.Matrix4(), Hm = new THREE.Matrix4();
  const q = new THREE.Quaternion(), e = new THREE.Euler(), pos = new THREE.Vector3(), scl = new THREE.Vector3(1, 1, 1);
  const tmp = new THREE.Vector3();

  function pathPoint(path, s) {
    let total = 0; const seg = [];
    for (let i = 0; i < path.length; i++) {
      const a = path[i], b = path[(i + 1) % path.length];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push(l); total += l;
    }
    s = ((s % total) + total) % total;
    for (let i = 0; i < path.length; i++) {
      if (s <= seg[i]) {
        const a = path[i], b = path[(i + 1) % path.length], k = s / seg[i];
        return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[0] - a[0], b[1] - a[1])];
      }
      s -= seg[i];
    }
    return [path[0][0], path[0][1], 0];
  }

  function headWorld(f) {
    const h = f.type === 'seat' ? HEAD_SEAT : HEAD_STAND;
    tmp.copy(h).applyAxisAngle(THREE.Object3D.DEFAULT_UP, f.ry);
    return tmp.set(f.x + tmp.x, f.y + tmp.y, f.z + tmp.z);
  }
  function yawTo(f, x, z) {
    const hw = headWorld(f);
    return wrap(Math.atan2(x - hw.x, z - hw.z) - f.ry);
  }

  function update(t, dt) {
    // the table conversation: one delegate speaks, the others turn to them
    if (forced >= 0) speakerSeat = forced;
    else if (t > nextSwitch) {
      const opts = tablePeople.filter((f) => f.seat !== speakerSeat);
      speakerSeat = opts[Math.floor(rnd() * opts.length)].seat;
      nextSwitch = t + 3.2 + rnd() * 3.5;
    }
    const spk = delegates[speakerSeat];

    figs.forEach((f, i) => {
      let bob = 0, sway = 0, breath = 1 + Math.sin(t * 1.5 + f.ph) * 0.012;
      let yawGoal = Math.sin(t * 0.21 + f.ph) * 0.5, pitchGoal = 0;
      switch (f.role) {
        case 'delegate':
          if (youMode) {
            const delay = (f.seat % 7) * 0.12;
            if (t - youSince > delay) { yawGoal = yawTo(f, youPos.x, youPos.z); pitchGoal = -0.05; }
          } else if (f === spk) {
            yawGoal = Math.sin(t * 0.7 + f.ph) * 0.6; pitchGoal = Math.sin(t * 5.3) * 0.06; bob = Math.abs(Math.sin(t * 2.6)) * 0.008;
          } else if (spk) { yawGoal = yawTo(f, spk.x, spk.z); pitchGoal = 0.05; }
          break;
        case 'student':
          if (Math.sin(t * 0.4 + f.ph) > 0.1) { yawGoal = yawTo(f, presenter.x, presenter.z); pitchGoal = 0; }
          else { yawGoal = Math.sin(f.ph) * 0.2; pitchGoal = 0.45; }
          break;
        case 'audience': yawGoal = yawTo(f, speaker.x, speaker.z); pitchGoal = -0.05; break;
        case 'presenter': case 'speaker':
          sway = Math.sin(t * 0.9 + f.ph) * 0.35; yawGoal = Math.sin(t * 0.55) * 0.4; pitchGoal = Math.sin(t * 4.1) * 0.05;
          break;
        case 'chat':
          if (f.partner) yawGoal = yawTo(f, f.partner.x, f.partner.z) + Math.sin(t * 0.3 + f.ph) * 0.15;
          pitchGoal = Math.sin(t * 3.0 + f.ph) * 0.04 * (Math.sin(t * 0.5 + f.ph) > 0 ? 1 : 0);
          break;
        case 'viewer': yawGoal = Math.sin(t * 0.15 + f.ph) * 0.35; pitchGoal = -0.08; break;
        case 'walker': {
          const [x, z, a] = pathPoint(f.path, f.s0 + t * f.speed);
          f.x = x; f.z = z; f.ry = damp(f.ry, f.ry + wrap(a - f.ry), 5, dt);
          bob = Math.abs(Math.sin(t * f.speed * 9)) * 0.025; yawGoal = Math.sin(t * 0.4 + f.ph) * 0.4;
          break;
        }
        case 'circle': {
          const a = f.a0 + t * f.speed / f.r;
          f.x = Math.sin(a) * f.r; f.z = Math.cos(a) * f.r; f.ry = a + Math.PI / 2;
          bob = Math.abs(Math.sin(t * 3.1)) * 0.022;
          yawGoal = f.r < 2.2 ? -0.45 + Math.sin(t * 0.3) * 0.2 : 0.45 + Math.sin(t * 0.3 + 1) * 0.2;
          break;
        }
        default: break;
      }
      f.yaw = damp(f.yaw, Math.max(-1.2, Math.min(1.2, yawGoal)), 3.5, dt);
      f.pitch = damp(f.pitch, pitchGoal, 4, dt);

      // body
      pos.set(f.x, f.y + bob, f.z);
      q.setFromEuler(e.set(0, f.ry + sway * 0.08, 0));
      scl.set(1, breath, 1);
      B.compose(pos, q, scl);
      bodies[f.type].setMatrixAt(f.bi, B);
      // head (follows the body, turns on its own)
      const h = f.type === 'seat' ? HEAD_SEAT : HEAD_STAND;
      scl.set(1, 1, 1);
      B.compose(pos, q, scl);
      Hm.makeTranslation(h.x, h.y * breath, h.z);
      M.multiplyMatrices(B, Hm);
      Hm.makeRotationFromEuler(e.set(f.pitch, f.yaw, 0, 'YXZ'));
      M.multiply(Hm);
      heads.setMatrixAt(i, M);
      (f.cover === 'hair' ? hairs : scarves).setMatrixAt(f.ci, M);
    });
    for (const m of group.children) m.instanceMatrix.needsUpdate = true;
  }

  return {
    group, update, count: figs.length,
    setSpeaker(i) { forced = delegates[i] ? i : -1; },
    lookAtYou(on, t) { if (on && !youMode) youSince = t; youMode = on; },
  };
}
