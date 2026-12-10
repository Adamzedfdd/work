// 3D relief map of Morocco (Sahara included): extruded coastline, Atlas / Rif / Anti-Atlas relief,
// topographic contour lines, light-beam pins for each stop, and animated route arcs for the circuit.
import * as THREE from 'three';
import { NOISE } from './noise.js';
import ring from '../data/morocco.json';

const LON_C = -9.08, LAT_C = 28.37, KX = Math.cos(LAT_C * Math.PI / 180);
export const toXZ = (lon, lat) => [(lon - LON_C) * KX, -(lat - LAT_C)];
const S = 17.5; // size of the relief plane (units)

// Mountain ranges as soft ridges along segments: [lon1, lat1, lon2, lat2, height, width]
const RIDGES = [
  [-9.75, 30.65, -8.6, 31.0, 0.7, 0.5], [-8.6, 31.0, -7.4, 31.25, 0.8, 0.55], [-7.4, 31.25, -6.0, 31.75, 0.78, 0.55],
  [-6.0, 31.75, -4.3, 32.35, 0.68, 0.55], [-4.3, 32.35, -2.6, 32.6, 0.5, 0.5],
  [-7.92, 31.06, -7.92, 31.06, 0.5, 0.3], [-6.45, 31.5, -6.45, 31.5, 0.32, 0.35],
  [-6.0, 32.7, -4.9, 33.3, 0.48, 0.5], [-4.9, 33.3, -3.9, 34.0, 0.45, 0.45],
  [-5.8, 35.25, -4.8, 35.05, 0.42, 0.32], [-4.8, 35.05, -3.7, 35.0, 0.36, 0.3],
  [-9.7, 29.5, -8.2, 29.9, 0.32, 0.5], [-8.2, 29.9, -6.4, 30.45, 0.34, 0.5],
  [-5.6, 31.2, -5.0, 31.3, 0.2, 0.35], [-4.02, 31.1, -3.95, 31.2, 0.12, 0.25], [-2.5, 33.6, -1.6, 34.1, 0.28, 0.45],
].map(([lo1, la1, lo2, la2, h, w]) => { const a = toXZ(lo1, la1), b = toXZ(lo2, la2); return { a, b, h, w }; });

function relief(x, z) {
  let s = 0;
  for (const r of RIDGES) {
    const bax = r.b[0] - r.a[0], baz = r.b[1] - r.a[1], pax = x - r.a[0], paz = z - r.a[1];
    const t = Math.max(0, Math.min(1, (pax * bax + paz * baz) / Math.max(bax * bax + baz * baz, 1e-5)));
    const d = Math.hypot(pax - bax * t, paz - baz * t);
    const v = r.h * Math.exp(-((d / r.w) ** 2));
    s = s + v - s * v;
  }
  return s;
}

export function createMoroccoMap(container, { lowPower = false } = {}) {
  const canvas = document.createElement('canvas');
  canvas.className = 'map-canvas';
  container.prepend(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
  const map = new THREE.Group();
  scene.add(map);

  // ---- coastline mask (drawn once on a 2D canvas, sampled by the shaders)
  const MASK = 1024;
  const mc = document.createElement('canvas'); mc.width = mc.height = MASK;
  const g = mc.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, MASK, MASK);
  g.filter = 'blur(2px)';
  g.fillStyle = '#fff';
  g.beginPath();
  ring.forEach(([lon, lat], i) => { const [x, z] = toXZ(lon, lat); const px = (x / S + 0.5) * MASK, py = (z / S + 0.5) * MASK; i ? g.lineTo(px, py) : g.moveTo(px, py); });
  g.closePath(); g.fill();
  const maskTex = new THREE.CanvasTexture(mc);
  maskTex.colorSpace = THREE.NoColorSpace;

  const U = {
    uMask: { value: maskTex }, uH: { value: 0 }, uTime: { value: 0 },
    uSeg: { value: RIDGES.map((r) => new THREE.Vector4(r.a[0], r.a[1], r.b[0], r.b[1])) },
    uSegP: { value: RIDGES.map((r) => new THREE.Vector2(r.h, r.w)) },
  };
  const RELIEF_GLSL = /* glsl */ `
    uniform vec4 uSeg[${RIDGES.length}]; uniform vec2 uSegP[${RIDGES.length}];
    float segd(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0); return length(pa - ba * h); }
    float relief(vec2 p){ float s = 0.0; for (int i = 0; i < ${RIDGES.length}; i++){ float d = segd(p, uSeg[i].xy, uSeg[i].zw) / uSegP[i].y; float v = uSegP[i].x * exp(-d * d); s = s + v - s * v; } return s; }`;

  // ---- relief surface
  const N = lowPower ? 220 : 340;
  const surf = new THREE.Mesh(new THREE.PlaneGeometry(S, S, N, N).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: /* glsl */ `
      ${NOISE}
      ${RELIEF_GLSL}
      uniform sampler2D uMask; uniform float uH;
      varying float vH; varying vec3 vN; varying vec2 vUv; varying vec2 vP;
      float height(vec2 p){
        vec2 uv = vec2(p.x / ${S.toFixed(2)} + 0.5, 0.5 - p.y / ${S.toFixed(2)});
        float m = texture2D(uMask, uv).r;
        float r = relief(p);
        float h = r + (fbm3(p * 1.6) * 0.5 + 0.5) * 0.05 * (0.35 + r) + abs(sin(p.x * 3.1 + p.y * 1.3 + fbm3(p * 0.7) * 2.0)) * 0.025 * smoothstep(-1.0, 4.0, p.y);
        return h * smoothstep(0.35, 0.75, m) * uH;
      }
      void main(){
        vec2 p = position.xz; vP = p; vUv = uv;
        float e = 0.06;
        float h = height(p), hx = height(p + vec2(e, 0.0)), hz = height(p + vec2(0.0, e));
        vN = normalize(vec3(h - hx, e, h - hz)); vH = h;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, h, p.y, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMask; uniform float uH, uTime;
      varying float vH; varying vec3 vN; varying vec2 vUv; varying vec2 vP;
      float gridLine(float v, float w){ float f = abs(fract(v) - 0.5); return 1.0 - smoothstep(0.5 - w, 0.5, f); }
      void main(){
        float m = texture2D(uMask, vUv).r;
        if (m < 0.5) discard;
        vec3 n = normalize(vN);
        vec3 L = normalize(vec3(-0.55, 0.75, 0.35));
        float dif = clamp(dot(n, L) * 0.75 + 0.42, 0.0, 1.25);
        vec3 north = vec3(0.04, 0.085, 0.12), mid = vec3(0.055, 0.085, 0.15), south = vec3(0.085, 0.11, 0.19);
        vec3 col = mix(north, mid, smoothstep(-6.0, -2.5, vP.y));
        col = mix(col, south, smoothstep(-1.5, 3.0, vP.y));
        float hh = vH / max(uH, 0.001);
        col = mix(col, vec3(0.2, 0.25, 0.36), smoothstep(0.3, 0.7, hh));
        float snowN = sin(vP.x * 9.0 + sin(vP.y * 7.0)) * 0.03;
        col = mix(col, vec3(0.93, 0.93, 0.95), smoothstep(0.92 + snowN, 0.98 + snowN, hh) * smoothstep(0.3, 0.75, n.y));
        col *= dif;
        float c = vH * 16.0;
        float d = min(fract(c), 1.0 - fract(c));
        float contour = 1.0 - smoothstep(0.0, fwidth(c) * 1.1, d);
        col = mix(col, col * 0.62, contour * 0.45 * smoothstep(0.02, 0.08, vH));
        float lon = vP.x / ${KX.toFixed(4)} + ${LON_C.toFixed(2)}, lat = -vP.y + ${LAT_C.toFixed(2)};
        float gl = max(1.0 - smoothstep(0.0, fwidth(lon) * 1.2, min(fract(lon * 0.5), 1.0 - fract(lon * 0.5)) * 2.0),
                       1.0 - smoothstep(0.0, fwidth(lat) * 1.2, min(fract(lat * 0.5), 1.0 - fract(lat * 0.5)) * 2.0));
        col += vec3(0.7, 0.82, 1.0) * gl * 0.08;
        float edge = 1.0 - smoothstep(0.5, 0.6, m);
        col = mix(col, vec3(0.72, 0.84, 1.0), edge * 0.85);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  map.add(surf);

  // ---- walls (extruded coastline below the surface)
  const D = 0.55;
  {
    const shape = new THREE.Shape();
    ring.forEach(([lon, lat], i) => { const [x, z] = toXZ(lon, lat); i ? shape.lineTo(x, -z) : shape.moveTo(x, -z); });
    const geo = new THREE.ExtrudeGeometry(shape, { depth: D, bevelEnabled: false, curveSegments: 1 });
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, -D - 0.02, 0);
    const side = new THREE.ShaderMaterial({
      vertexShader: `varying float vY; void main(){ vY = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: /* glsl */ `varying float vY; void main(){ float t = clamp((vY + ${D.toFixed(3)}) / ${D.toFixed(3)}, 0.0, 1.0);
        vec3 c = mix(vec3(0.04, 0.07, 0.16), vec3(0.3, 0.38, 0.56), pow(t, 2.2)); c += vec3(0.7, 0.82, 1.0) * smoothstep(0.9, 1.0, t) * 0.6; gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
    });
    const cap = new THREE.MeshBasicMaterial({ color: 0x0a1228 });
    map.add(new THREE.Mesh(geo, [cap, side]));
  }

  // ---- ocean: dotted plane with a soft shadow under the country
  const ocean = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false,
    vertexShader: `varying vec2 vP; varying vec2 vUv; void main(){ vP = position.xz; vUv = vec2(position.x / ${S.toFixed(2)} + 0.5, 0.5 - position.z / ${S.toFixed(2)}); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: /* glsl */ `uniform sampler2D uMask; uniform float uTime; varying vec2 vP; varying vec2 vUv;
      void main(){
        vec2 g = vP * 2.2; vec2 f = abs(fract(g) - 0.5);
        float dotA = 1.0 - smoothstep(0.06, 0.12, length(f));
        float fade = 1.0 - smoothstep(4.0, 17.0, length(vP));
        float wave = 0.6 + 0.4 * sin(length(vP) * 1.6 - uTime * 1.2);
        float inside = (vUv.x > 0.0 && vUv.x < 1.0 && vUv.y > 0.0 && vUv.y < 1.0) ? texture2D(uMask, vUv).r : 0.0;
        vec3 c = vec3(0.62, 0.74, 1.0);
        float a = dotA * fade * 0.22 * wave * (1.0 - inside);
        gl_FragColor = vec4(c, a);
      }`,
  }));
  ocean.position.y = -D - 0.02;
  map.add(ocean);

  // ---- pins
  const pinGroup = new THREE.Group();
  map.add(pinGroup);
  const beamMat = new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color('#9cc0ff') }, uTime: U.uTime }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `varying float vY; void main(){ vY = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 uColor; varying float vY; void main(){ gl_FragColor = vec4(uColor, pow(1.0 - vY, 2.2) * 0.85); }`,
  });
  const pins = new Map();
  function setCities(list) {
    pinGroup.clear(); pins.clear();
    list.forEach((c) => {
      const [x, z] = toXZ(c.lon, c.lat);
      const y = relief(x, z) + 0.04;
      const grp = new THREE.Group();
      grp.position.set(x, y, z);
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 10, 1, true).translate(0, 0.5, 0), beamMat.clone());
      beam.material.uniforms.uTime = U.uTime;
      beam.scale.y = 0.8;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), new THREE.MeshBasicMaterial({ color: c.id === 'rabat' ? '#ff3d50' : '#ffffff' }));
      const ringM = new THREE.Mesh(new THREE.RingGeometry(0.12, 0.15, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#9cc0ff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      ringM.position.y = 0.01;
      grp.add(beam, head, ringM);
      pinGroup.add(grp);
      pins.set(c.id, { c, grp, beam, head, ring: ringM, base: y, scale: 0.8, phase: Math.random() * 6 });
    });
  }

  // ---- route (circuit) arcs with travelling dashes + a moving traveller
  const routeGroup = new THREE.Group();
  map.add(routeGroup);
  const traveller = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  traveller.visible = false;
  map.add(traveller);
  let routeCurve = null, routeLen = 0;
  function setRoute(ids) {
    routeGroup.clear(); routeCurve = null;
    const pts = ids.map((id) => pins.get(id)).filter(Boolean).map((p) => p.grp.position.clone());
    traveller.visible = pts.length > 1;
    if (pts.length < 2) return;
    const path = new THREE.CurvePath();
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], d = a.distanceTo(b);
      const mid = a.clone().add(b).multiplyScalar(0.5); mid.y += 0.35 + d * 0.18;
      path.add(new THREE.QuadraticBezierCurve3(a, mid, b));
    }
    const P = path.getSpacedPoints(Math.max(60, pts.length * 50));
    const pos = new Float32Array(P.length * 3), t = new Float32Array(P.length);
    P.forEach((p, i) => { pos.set([p.x, p.y, p.z], i * 3); t[i] = i / (P.length - 1); });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('t', new THREE.BufferAttribute(t, 1));
    routeLen = path.getLength();
    routeGroup.add(new THREE.Line(geo, new THREE.ShaderMaterial({
      uniforms: { uTime: U.uTime, uLen: { value: routeLen } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute float t; varying float vT; void main(){ vT = t; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform float uTime, uLen; varying float vT; void main(){ float dash = step(0.5, fract(vT * uLen * 2.2 - uTime * 1.4)); gl_FragColor = vec4(vec3(1.0, 0.28, 0.36), 0.35 + dash * 0.65); }`,
    })));
    routeCurve = path;
  }

  // ---- camera rig
  const HOME = { x: 2.7, z: -4.3 };
  const rig = { az: 0.5, pol: 0.82, dist: 15, taz: 0.5, tpol: 0.82, baseAz: 0.5, tx: HOME.x, tz: HOME.z, ttx: HOME.x, ttz: HOME.z };
  let narrow = false, W = 1, H = 1;
  function resize() {
    const r = container.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    narrow = W < 700;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    const aspect = W / H;
    map.rotation.y = 0;
    if (narrow) { rig.baseAz = -0.95; rig.tpol = 0.62; rig.dist = 20.5; }
    else { rig.baseAz = 0.5; rig.tpol = 0.82; rig.dist = Math.max(13, 18.5 / Math.min(aspect, 1.45)); }
    rig.taz = rig.az = rig.baseAz;
  }
  // drag to orbit
  let drag = null;
  container.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; drag = { x: e.clientX, y: e.clientY, az: rig.taz, pol: rig.tpol }; container.setPointerCapture(e.pointerId); container.classList.add('grabbing'); });
  container.addEventListener('pointermove', (e) => {
    if (!drag) return;
    drag.moved = Math.max(drag.moved || 0, Math.hypot(e.clientX - drag.x, e.clientY - drag.y));
    rig.taz = Math.max(rig.baseAz - 0.9, Math.min(rig.baseAz + 0.9, drag.az - (e.clientX - drag.x) * 0.005));
    rig.tpol = Math.max(0.4, Math.min(1.15, drag.pol - (e.clientY - drag.y) * 0.004));
  });
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let onPick = null;
  const end = (e) => {
    const d = drag; drag = null; container.classList.remove('grabbing');
    if (!d || (d.moved || 0) > 6 || e.type !== 'pointerup' || !onPick) return;
    const r = container.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    let best = null, bd = Infinity;
    pins.forEach((p, id) => {
      const w = p.grp.getWorldPosition(new THREE.Vector3());
      const dist = ray.ray.distanceToPoint(w);
      if (dist < 0.45 && dist < bd) { bd = dist; best = id; }
    });
    if (best) onPick(best);
  };
  container.addEventListener('pointerup', end); container.addEventListener('pointercancel', end);

  let selected = null, circuit = [], visible = false, revealed = false, revealT = 0;
  const v = new THREE.Vector3();
  const clock = new THREE.Clock();
  let onFrame = null;
  function frame() {
    requestAnimationFrame(frame);
    if (!visible) { clock.getDelta(); return; }
    const dt = Math.min(clock.getDelta(), 0.05), time = clock.elapsedTime;
    U.uTime.value = time;
    if (revealed && revealT < 1) revealT = Math.min(1, revealT + dt * 0.55);
    U.uH.value = 1.35 * (1 - Math.pow(1 - revealT, 3));
    const k = 1 - Math.exp(-dt * 4);
    rig.az += (rig.taz + (drag ? 0 : Math.sin(time * 0.15) * 0.04) - rig.az) * k;
    rig.pol += (rig.tpol - rig.pol) * k;
    rig.tx += (rig.ttx - rig.tx) * k; rig.tz += (rig.ttz - rig.tz) * k;
    const target = new THREE.Vector3(rig.tx, 0, rig.tz).applyAxisAngle(new THREE.Vector3(0, 1, 0), map.rotation.y);
    camera.position.set(target.x + Math.sin(rig.az) * Math.sin(rig.pol) * rig.dist, Math.cos(rig.pol) * rig.dist, target.z + Math.cos(rig.az) * Math.sin(rig.pol) * rig.dist);
    camera.lookAt(target.x, 0.2, target.z);
    pins.forEach((p, id) => {
      const on = id === selected, inC = circuit.includes(id);
      const s = on ? 1.9 : inC ? 1.3 : 0.75;
      p.scale += (s - p.scale) * k;
      p.beam.scale.y = p.scale * Math.min(1, revealT * 1.5);
      p.grp.position.y = p.base * U.uH.value + 0.04;
      const ph = (time * 0.7 + p.phase) % 1;
      p.ring.scale.setScalar(1 + ph * (on ? 3 : 1.6));
      p.ring.material.opacity = (1 - ph) * (on ? 1 : 0.55);
      p.head.scale.setScalar(on ? 1.5 : 1);
    });
    if (routeCurve && traveller.visible) {
      const u = (time * 0.06 * (10 / Math.max(routeLen, 4))) % 1;
      traveller.position.copy(routeCurve.getPointAt(u));
    }
    renderer.render(scene, camera);
    if (onFrame) onFrame();
  }

  function project(id) {
    const p = pins.get(id);
    if (!p) return null;
    v.copy(p.grp.position); v.y += 0.12;
    v.applyMatrix4(map.matrixWorld).project(camera);
    return { x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H, z: v.z };
  }

  resize();
  frame();
  return {
    setCities, setRoute, project, resize,
    onFrame(fn) { onFrame = fn; },
    onPick(fn) { onPick = fn; },
    select(id) {
      selected = id;
      const p = pins.get(id);
      if (p) { rig.ttx = HOME.x + (p.grp.position.x - HOME.x) * 0.35; rig.ttz = HOME.z + (p.grp.position.z - HOME.z) * 0.35; }
    },
    setCircuit(ids) { circuit = ids.slice(); setRoute(ids); },
    setVisible(vv) { visible = vv; if (vv) revealed = true; },
  };
}
