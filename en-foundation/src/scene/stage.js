// Renderer, camera rig, picking and highlights for the house.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildHouse, BOUNDS, TABLE, H } from './house.js';
import { setAnisotropy } from './textures.js';

const DEG = Math.PI / 180;
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const wrapDeg = (d) => ((d + 540) % 360) - 180;

export function createStage(canvas, { seats, mobile, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.6 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  setAnisotropy(renderer.capabilities.getMaxAnisotropy());

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#080b45');
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.5;

  const hemi = new THREE.HemisphereLight('#e6ecff', '#5a4632', 0.78);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ffeed6', 3.5);
  sun.position.set(13, 22, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 60 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
  scene.add(sun);
  const fill = new THREE.DirectionalLight('#9fb2ff', 0.45);
  fill.position.set(-14, 10, -12);
  scene.add(fill);

  const house = buildHouse({ seats });
  scene.add(house.root);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 400);
  // camera state (spherical around a target, plus a lens shift ox/oy in NDC)
  const cur = { tx: 0, ty: 0, tz: 0, r: 70, polar: 8, az: 20, fov: 28, ox: 0.3, oy: 0 };
  let goal = { ...cur };
  let user = { az: 0, polar: 0 };           // drag offsets in room mode
  let userGoal = { az: 0, polar: 0 };
  let first = true;

  function setShot(s) {
    goal = { tx: s.target[0], ty: s.target[1], tz: s.target[2], r: s.r, polar: s.polar, az: s.az, fov: s.fov, ox: s.ox ?? 0, oy: s.oy ?? 0 };
    if (first) { Object.assign(cur, goal); first = false; }
  }
  function dragBy(dx, dy) {
    userGoal.az = Math.max(-75, Math.min(75, userGoal.az - dx * 0.25));
    userGoal.polar = Math.max(-25, Math.min(22, userGoal.polar - dy * 0.15));
  }
  function resetDrag() { userGoal = { az: 0, polar: 0 }; }

  // highlights
  const floorGlow = {}; for (const k of Object.keys(house.floors)) floorGlow[k] = { v: 0, goal: 0 };
  const seatGlow = house.seats.map(() => ({ v: 0, goal: 0 }));
  function highlightRoom(key) { for (const k in floorGlow) floorGlow[k].goal = k === key ? 1 : 0; }
  function highlightSeat(i) { seatGlow.forEach((g, k) => (g.goal = k === i ? 1 : 0)); }

  // picking: ray against a horizontal plane at mid-furniture height, then room bounds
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
  function project(p) {
    v.copy(p).project(camera);
    return { x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * Hh, behind: v.z > 1 };
  }

  let W = 1, Hh = 1;
  function resize() {
    W = window.innerWidth; Hh = window.innerHeight;
    renderer.setSize(W, Hh, false);
    camera.aspect = W / Hh;
  }
  resize();

  function update(dt) {
    const k = reduced ? 9 : 3.2;
    cur.tx = damp(cur.tx, goal.tx, k, dt); cur.ty = damp(cur.ty, goal.ty, k, dt); cur.tz = damp(cur.tz, goal.tz, k, dt);
    cur.r = damp(cur.r, goal.r, k, dt); cur.polar = damp(cur.polar, goal.polar, k, dt);
    cur.az = cur.az + wrapDeg(goal.az - cur.az) * (1 - Math.exp(-k * dt));
    cur.fov = damp(cur.fov, goal.fov, k, dt); cur.ox = damp(cur.ox, goal.ox, k, dt); cur.oy = damp(cur.oy, goal.oy, k, dt);
    user.az = damp(user.az, userGoal.az, 6, dt); user.polar = damp(user.polar, userGoal.polar, 6, dt);

    const polar = Math.max(1, Math.min(88, cur.polar + user.polar)) * DEG, az = (cur.az + user.az) * DEG;
    camera.position.set(
      cur.tx + cur.r * Math.sin(polar) * Math.sin(az),
      cur.ty + cur.r * Math.cos(polar),
      cur.tz + cur.r * Math.sin(polar) * Math.cos(az),
    );
    camera.lookAt(cur.tx, cur.ty, cur.tz);
    camera.fov = cur.fov;
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8] = -cur.ox;
    camera.projectionMatrix.elements[9] = -cur.oy;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();

    for (const k in floorGlow) {
      const g = floorGlow[k]; g.v = damp(g.v, g.goal, 8, dt);
      house.floors[k].material.emissiveIntensity = g.v * 0.32;
    }
    seatGlow.forEach((g, i) => { g.v = damp(g.v, g.goal, 8, dt); house.seats[i].seatMat.emissiveIntensity = g.v * 0.9; });
  }

  function render() { renderer.render(scene, camera); }

  return {
    renderer, scene, camera, house,
    setShot, dragBy, resetDrag, highlightRoom, highlightSeat, pickRoom, pickSeat, project, resize, update, render,
    roomLabelPos: (k) => { const b = BOUNDS[k]; return new THREE.Vector3((b.x0 + b.x1) / 2, H + 0.4, (b.z0 + b.z1) / 2); },
    seatLabelPos: (i) => house.seats[i].pos.clone().setY(1.55),
    get cur() { return cur; },
    TABLE,
  };
}
