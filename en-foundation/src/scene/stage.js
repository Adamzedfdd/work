// Renderer, camera rig, day cycle, picking and highlights for the house.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildHouse, BOUNDS, TABLE, H } from './house.js';
import { buildPeople } from './people.js';
import { buildLife } from './life.js';
import { createPost } from './post.js';
import { setAnisotropy } from './textures.js';

const DEG = Math.PI / 180;
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const wrapDeg = (d) => ((d + 540) % 360) - 180;

// ---------- the day: one mood per chapter of the page ----------
export const MOODS = {
  morning: { az: 122, el: 30, sun: '#ffd8a8', sunI: 3.4, sky: '#dde3ff', ground: '#6a5238', hemiI: 0.72, fillI: 0.36, exp: 1.0, env: 0.45, lamps: 0, top: '#0c1058', bot: '#060935', glow: '#2c3499', glowA: 0.62, bloom: 0.1, dust: 0.55, warm: 0.18, birds: 1 },
  day: { az: 145, el: 46, sun: '#ffeedd', sunI: 3.6, sky: '#e6ecff', ground: '#5a4632', hemiI: 0.8, fillI: 0.42, exp: 1.02, env: 0.5, lamps: 0, top: '#0b0f5c', bot: '#070a3d', glow: '#252d8e', glowA: 0.5, bloom: 0.08, dust: 0.3, warm: 0.04, birds: 1 },
  noon: { az: 158, el: 60, sun: '#fff4e8', sunI: 3.5, sky: '#e6ecff', ground: '#5a4632', hemiI: 0.82, fillI: 0.45, exp: 1.03, env: 0.5, lamps: 0, top: '#0b0f5c', bot: '#080b45', glow: '#20288a', glowA: 0.42, bloom: 0.06, dust: 0.2, warm: 0, birds: 0.6 },
  golden: { az: 236, el: 22, sun: '#ffc07e', sunI: 3.8, sky: '#d4d2ff', ground: '#6e4a2c', hemiI: 0.6, fillI: 0.32, exp: 1.0, env: 0.42, lamps: 0.25, top: '#0d0f53', bot: '#08093a', glow: '#553b7e', glowA: 0.58, bloom: 0.16, dust: 0.85, warm: 0.32, birds: 0.6 },
  dusk: { az: 266, el: 8, sun: '#ff9257', sunI: 2.3, sky: '#8f94e2', ground: '#4a3328', hemiI: 0.44, fillI: 0.55, exp: 1.08, env: 0.3, lamps: 1, top: '#0a0b46', bot: '#0d0a34', glow: '#7b3f63', glowA: 0.62, bloom: 0.42, dust: 1, warm: 0.16, birds: 0 },
};
const NUM = ['az', 'el', 'sunI', 'hemiI', 'fillI', 'exp', 'env', 'lamps', 'glowA', 'bloom', 'dust', 'warm', 'birds'];
const COL = ['sun', 'sky', 'ground', 'top', 'bot', 'glow'];
const VEC = Object.fromEntries(Object.entries(MOODS).map(([k, m]) => {
  const v = NUM.map((n) => m[n]);
  for (const c of COL) { const cc = new THREE.Color(m[c]); v.push(cc.r, cc.g, cc.b); }
  return [k, v];
}));
const at = (v, name) => v[NUM.indexOf(name)];
const colAt = (v, name, out) => { const i = NUM.length + COL.indexOf(name) * 3; return out.setRGB(v[i], v[i + 1], v[i + 2]); };

// Inverse of three's ACES filmic curve, so the backdrop lands exactly on the brand navy after tone mapping.
const MIN = new THREE.Matrix3().set(0.59719, 0.35458, 0.04823, 0.07600, 0.90834, 0.01566, 0.02840, 0.13383, 0.83777);
const MOUT = new THREE.Matrix3().set(1.60475, -0.53108, -0.07367, -0.10208, 1.10813, -0.00605, -0.00327, -0.07276, 1.07602);
const MIN_I = MIN.clone().invert(), MOUT_I = MOUT.clone().invert();
const _v = new THREE.Vector3();
function invACES(c, exposure, out) {
  _v.set(c.r, c.g, c.b).applyMatrix3(MOUT_I);
  for (const k of ['x', 'y', 'z']) {
    const z = Math.min(Math.max(_v[k], 0), 0.98);
    const A = 1 - 0.983729 * z, B = 0.0245786 - 0.432951 * z, C = -(0.000090537 + 0.238081 * z);
    _v[k] = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A);
  }
  _v.applyMatrix3(MIN_I).multiplyScalar(0.6 / exposure);
  return out.setRGB(Math.max(0, _v.x), Math.max(0, _v.y), Math.max(0, _v.z));
}

export function createStage(canvas, { seats, mobile, reduced, quality }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  setAnisotropy(renderer.capabilities.getMaxAnisotropy());

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.5;

  // backdrop: a soft gradient with a glow behind the house, redrawn as the light changes
  const bgC = document.createElement('canvas'); bgC.width = 160; bgC.height = 100;
  const bgG = bgC.getContext('2d');
  const bgT = new THREE.CanvasTexture(bgC); bgT.colorSpace = THREE.SRGBColorSpace;
  scene.background = bgT;
  let bgKey = '';
  const cT = new THREE.Color(), cB = new THREE.Color(), cG = new THREE.Color(), cTmp = new THREE.Color();
  function drawBg(v, exposure, gx, gy) {
    const key = v.slice(NUM.length).map((x) => x.toFixed(3)).join() + exposure.toFixed(3) + at(v, 'glowA').toFixed(3) + gx.toFixed(2) + gy.toFixed(2);
    if (key === bgKey) return;
    bgKey = key;
    const w = bgC.width, h = bgC.height;
    invACES(colAt(v, 'top', cTmp), exposure, cT);
    invACES(colAt(v, 'bot', cTmp), exposure, cB);
    invACES(colAt(v, 'glow', cTmp), exposure, cG);
    const lg = bgG.createLinearGradient(0, 0, 0, h);
    lg.addColorStop(0, '#' + cT.getHexString()); lg.addColorStop(1, '#' + cB.getHexString());
    bgG.fillStyle = lg; bgG.fillRect(0, 0, w, h);
    const r = Math.max(w, h) * 0.62, x = gx * w, y = gy * h;
    const rg = bgG.createRadialGradient(x, y, 0, x, y, r);
    const [R, G, B] = [cG.r, cG.g, cG.b].map((c) => Math.round(THREE.MathUtils.clamp(c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055, 0, 1) * 255));
    const a = at(v, 'glowA');
    rg.addColorStop(0, `rgba(${R},${G},${B},${a})`); rg.addColorStop(0.45, `rgba(${R},${G},${B},${a * 0.45})`); rg.addColorStop(1, `rgba(${R},${G},${B},0)`);
    bgG.fillStyle = rg; bgG.fillRect(0, 0, w, h);
    bgT.needsUpdate = true;
  }

  // ---------- lights ----------
  const hemi = new THREE.HemisphereLight('#e6ecff', '#5a4632', 0.78);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ffeed6', 3.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 90 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.035; sun.shadow.radius = 3;
  scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight('#9fb2ff', 0.45);
  fill.position.set(-14, 10, -12);
  scene.add(fill);

  const house = buildHouse({ seats });
  scene.add(house.root);
  const pools = house.lights.slice(0, mobile ? 2 : 5).map((p) => {
    const l = new THREE.PointLight('#ffb466', 0, 8.5, 1.4); l.position.copy(p); scene.add(l); return l;
  });

  const people = buildPeople(house);
  scene.add(people.group);
  const life = buildLife({ mobile });
  scene.add(life.group);

  // ---------- camera ----------
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 400);
  const cur = { tx: 0, ty: 0, tz: 0, r: 70, polar: 8, az: 20, fov: 28, ox: 0.3, oy: 0, tilt: 0, focusLift: 0 };
  let goal = { ...cur };
  let user = { az: 0, polar: 0 }, userGoal = { az: 0, polar: 0 };
  let par = { x: 0, y: 0 }, parGoal = { x: 0, y: 0 };
  let first = true;
  let introUntil = 0;
  let clock = 0;

  // mood: blended vector, damped like the camera
  const moodV = VEC.morning.slice();
  let moodGoal = VEC.morning.slice();

  function setShot(s) {
    goal = { tx: s.target[0], ty: s.target[1], tz: s.target[2], r: s.r, polar: s.polar, az: s.az, fov: s.fov, ox: s.ox ?? 0, oy: s.oy ?? 0, tilt: s.tilt ?? 0, focusLift: s.focusLift ?? 0 };
    if (first) { Object.assign(cur, goal); first = false; }
    if (s.moodA) {
      const A = VEC[s.moodA], B = VEC[s.moodB || s.moodA], k = s.moodT || 0;
      for (let i = 0; i < A.length; i++) moodGoal[i] = A[i] + (B[i] - A[i]) * k;
    }
  }
  function intro(seconds = 3.2) {
    if (reduced) return;
    Object.assign(cur, { r: goal.r * 2.4, polar: 1, az: goal.az - 110, fov: goal.fov + 6 });
    introUntil = clock + seconds;
  }
  function dragBy(dx, dy) {
    userGoal.az = Math.max(-75, Math.min(75, userGoal.az - dx * 0.25));
    userGoal.polar = Math.max(-25, Math.min(22, userGoal.polar - dy * 0.15));
  }
  function resetDrag() { userGoal = { az: 0, polar: 0 }; }
  function setPointer(nx, ny) { parGoal.x = nx; parGoal.y = ny; }

  // highlights
  const floorGlow = {}; for (const k of Object.keys(house.floors)) floorGlow[k] = { v: 0, goal: 0 };
  const seatGlow = house.seats.map(() => ({ v: 0, goal: 0 }));
  function highlightRoom(key) { for (const k in floorGlow) floorGlow[k].goal = k === key ? 1 : 0; }
  function highlightSeat(i) { seatGlow.forEach((g, k) => (g.goal = k === i ? 1 : 0)); people.setSpeaker(i); }

  // picking
  const ray = new THREE.Raycaster();
  const pickPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.6);
  const hit = new THREE.Vector3();
  function pickRoom(ndcX, ndcY) {
    ray.setFromCamera({ x: ndcX, y: ndcY }, camera);
    if (!ray.ray.intersectPlane(pickPlane, hit)) return null;
    for (const [k, b] of Object.entries(BOUNDS)) if (hit.x >= b.x0 && hit.x <= b.x1 && hit.z >= b.z0 && hit.z <= b.z1) return k;
    return null;
  }
  function pickSeat(ndcX, ndcY) {
    ray.setFromCamera({ x: ndcX, y: ndcY }, camera);
    const objs = house.seats.map((s) => s.chair);
    const hits = ray.intersectObjects(objs, true);
    if (!hits.length) return -1;
    let o = hits[0].object; while (o.parent && !objs.includes(o)) o = o.parent;
    return objs.indexOf(o);
  }

  const v = new THREE.Vector3();
  let W = 1, Hh = 1;
  function project(p) {
    v.copy(p).project(camera);
    return { x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * Hh, behind: v.z > 1 };
  }

  // ---------- post + quality ----------
  const locked = ['high', 'medium', 'low'].includes(quality);
  const post = createPost(renderer, scene, camera, { tier: locked ? quality : mobile ? 'low' : 'high', noAO: [house.shadowCatcher, life.group] });
  post.init();
  const perf = { n: 0, sum: 0, last: 0, wait: 0 };

  function resize() {
    W = window.innerWidth; Hh = window.innerHeight;
    camera.aspect = W / Hh;
    bgC.height = Math.round(THREE.MathUtils.clamp(160 / camera.aspect, 40, 360)); bgKey = '';
    post.resize();
  }
  resize();

  let youMode = false;
  const sunDir = new THREE.Vector3();
  const centre = new THREE.Vector3(0, 0, 0);

  function update(dt) {
    clock += dt;
    const intro = clock < introUntil;
    const k = reduced ? 9 : intro ? 1.15 : 3.2;
    cur.tx = damp(cur.tx, goal.tx, k, dt); cur.ty = damp(cur.ty, goal.ty, k, dt); cur.tz = damp(cur.tz, goal.tz, k, dt);
    cur.r = damp(cur.r, goal.r, k, dt); cur.polar = damp(cur.polar, goal.polar, k, dt);
    cur.az = cur.az + wrapDeg(goal.az - cur.az) * (1 - Math.exp(-k * dt));
    cur.fov = damp(cur.fov, goal.fov, k, dt); cur.ox = damp(cur.ox, goal.ox, k, dt); cur.oy = damp(cur.oy, goal.oy, k, dt);
    cur.tilt = damp(cur.tilt, goal.tilt, k, dt); cur.focusLift = damp(cur.focusLift, goal.focusLift, k, dt);
    user.az = damp(user.az, userGoal.az, 6, dt); user.polar = damp(user.polar, userGoal.polar, 6, dt);
    par.x = damp(par.x, reduced ? 0 : parGoal.x, 2.2, dt); par.y = damp(par.y, reduced ? 0 : parGoal.y, 2.2, dt);

    const polar = Math.max(0.5, Math.min(88, cur.polar + user.polar - par.y * 1.6)) * DEG;
    const az = (cur.az + user.az + par.x * 2.4) * DEG;
    camera.position.set(
      cur.tx + cur.r * Math.sin(polar) * Math.sin(az),
      cur.ty + cur.r * Math.cos(polar),
      cur.tz + cur.r * Math.sin(polar) * Math.cos(az),
    );
    camera.lookAt(cur.tx, cur.ty, cur.tz);
    camera.fov = cur.fov;
    camera.near = Math.max(0.08, cur.r * 0.08);
    camera.far = cur.r + 90;
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8] = -cur.ox;
    camera.projectionMatrix.elements[9] = -cur.oy;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();

    // mood
    const km = reduced ? 9 : 2.4;
    for (let i = 0; i < moodV.length; i++) moodV[i] = damp(moodV[i], moodGoal[i], km, dt);
    const m = moodV;
    const saz = at(m, 'az') * DEG, sel = at(m, 'el') * DEG;
    sunDir.set(Math.sin(saz) * Math.cos(sel), Math.sin(sel), Math.cos(saz) * Math.cos(sel));
    sun.position.copy(centre).addScaledVector(sunDir, 40);
    sun.target.position.copy(centre);
    colAt(m, 'sun', sun.color); sun.intensity = at(m, 'sunI');
    colAt(m, 'sky', hemi.color); colAt(m, 'ground', hemi.groundColor); hemi.intensity = at(m, 'hemiI');
    fill.intensity = at(m, 'fillI');
    const exposure = at(m, 'exp');
    renderer.toneMappingExposure = exposure;
    scene.environmentIntensity = at(m, 'env');
    const lamps = Math.max(at(m, 'lamps'), youMode ? 1 : 0);
    const flicker = 1 + Math.sin(clock * 11.3) * 0.02 + Math.sin(clock * 7.1) * 0.02;
    house.materials.lantern.emissiveIntensity = 0.12 + lamps * 3.2 * flicker;
    house.materials.bulb.emissiveIntensity = lamps * 4.2;
    pools.forEach((l) => (l.intensity = lamps * 5.5 * flicker));

    // backdrop glow sits behind the house on screen
    v.set(0, 0, 0).project(camera);
    drawBg(m, exposure, v.x * 0.5 + 0.5, 1 - (v.y * 0.5 + 0.5));

    // highlights
    for (const kk in floorGlow) {
      const g = floorGlow[kk]; g.v = damp(g.v, g.goal, 8, dt);
      house.floors[kk].material.emissiveIntensity = g.v * 0.32;
    }
    seatGlow.forEach((g, i) => { g.v = damp(g.v, g.goal, 8, dt); house.seats[i].seatMat.emissiveIntensity = g.v * 0.9 + (house.seats[i].you && youMode ? 0.25 : 0); });

    // life
    house.update(clock, dt);
    people.update(clock, dt);
    life.update(clock, { dust: at(m, 'dust') * (youMode ? 1.4 : 1), pixelRatio: renderer.getPixelRatio(), birds: at(m, 'birds') });

    // tilt-shift: keep the target in focus, blur more for far, high shots
    v.set(cur.tx, cur.ty + cur.focusLift, cur.tz).project(camera);
    const height = Math.cos(polar);
    const farness = THREE.MathUtils.clamp((cur.r - 8) / 60, 0, 1);
    const amount = reduced ? 0 : (mobile ? 0.7 : 1) * (1.2 + farness * 5.5 + height * 1.5) * (1 - Math.min(1, cur.tilt));
    post.set({
      focus: THREE.MathUtils.clamp(v.y * 0.5 + 0.5, 0.15, 0.85),
      band: 0.1 + (1 - farness) * 0.12,
      amount,
      bloomStrength: at(m, 'bloom') + (youMode ? 0.15 : 0),
      time: clock,
      warmth: at(m, 'warm'),
    });
  }

  function render() {
    const now = performance.now();
    post.render();
    // adaptive quality: step down if frames are consistently slow
    if (!locked && post.tier !== 'low' && clock > introUntil + 1.5) {
      const d = now - perf.last; perf.last = now;
      if (d > 0 && d < 250) { perf.sum += d; perf.n++; }
      if (perf.n >= 90) {
        if (perf.sum / perf.n > 27) post.setTier(post.tier === 'high' ? 'medium' : 'low');
        perf.n = 0; perf.sum = 0;
      }
    } else perf.last = now;
  }

  return {
    renderer, scene, camera, house, people,
    setShot, intro, dragBy, resetDrag, setPointer, highlightRoom, highlightSeat, pickRoom, pickSeat, project, resize, update, render,
    setYou(on) { youMode = on; people.lookAtYou(on, clock); },
    roomLabelPos: (k) => { const b = BOUNDS[k]; return new THREE.Vector3((b.x0 + b.x1) / 2, H + 0.4, (b.z0 + b.z1) / 2); },
    seatLabelPos: (i) => house.seats[i].pos.clone().setY(1.55),
    get tier() { return post.tier; },
    get cur() { return cur; },
    peopleCount: people.count,
    TABLE,
  };
}
