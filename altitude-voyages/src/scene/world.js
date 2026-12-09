// The persistent background: one WebGL canvas behind the whole page.
// Scroll drives a continuous "stage" (0 → 8). Each stage is a keyframe of the flight:
// dunes at golden hour → Atlas peaks → above a sea of clouds → dusk in the stratosphere → orbit (globe).
import * as THREE from 'three';
import { NOISE } from './noise.js';
import { createGlobe } from './globe.js';

const C = (hex) => new THREE.Color(hex);
// One keyframe per section: accueil, maison, services, maroc, billetterie, evenements, monde, partenaires, contact
const KEYS = [
  { y: 46,   pitch: -3,  zenith: '#1a2650', horizon: '#f39a58', sun: '#ffc489', sunElev: 2.5, sunAz: 8,  glow: 1.0, fog: 0.00016, dunes: 1, mount: 0,    cloud: 0, stars: 0,    space: 0, speed: 26 },
  { y: 150,  pitch: -6,  zenith: '#1d2c5a', horizon: '#ef9d62', sun: '#ffc995', sunElev: 4,   sunAz: 18,  glow: 1.0, fog: 0.00015, dunes: 1, mount: 0,    cloud: 0, stars: 0,    space: 0, speed: 34 },
  { y: 420,  pitch: -9,  zenith: '#203568', horizon: '#e3a273', sun: '#ffd2a6', sunElev: 7,   sunAz: 24, glow: 0.9, fog: 0.00012, dunes: 1, mount: 0.12, cloud: 0, stars: 0,    space: 0, speed: 48 },
  { y: 1320, pitch: -15, zenith: '#1b3a72', horizon: '#b9b2b0', sun: '#ffe9cf', sunElev: 11,  sunAz: 20, glow: 0.7, fog: 0.00009, dunes: 0, mount: 1,    cloud: 0, stars: 0,    space: 0, speed: 60 },
  { y: 2500, pitch: -7,  zenith: '#08214f', horizon: '#7f95b9', sun: '#ffe1b8', sunElev: 8,   sunAz: 16, glow: 0.75, fog: 0.00005, dunes: 0, mount: 1,    cloud: 1, stars: 0,    space: 0, speed: 80 },
  { y: 3300, pitch: 2,   zenith: '#060b26', horizon: '#b8583a', sun: '#ff9e66', sunElev: -1.5, sunAz: 14, glow: 1.1, fog: 0.00005, dunes: 0, mount: 1,   cloud: 1, stars: 0.85, space: 0, speed: 70 },
  { y: 3600, pitch: 6,   zenith: '#02040b', horizon: '#060b1a', sun: '#9fb6ff', sunElev: -6,  sunAz: 6,  glow: 0.2, fog: 0.00005, dunes: 0, mount: 1,    cloud: 0, stars: 1,    space: 1, speed: 40 },
  { y: 3600, pitch: 6,   zenith: '#02040b', horizon: '#060b1a', sun: '#9fb6ff', sunElev: -6,  sunAz: 6,  glow: 0.2, fog: 0.00005, dunes: 0, mount: 1,    cloud: 0, stars: 1,    space: 1, speed: 40 },
  { y: 3600, pitch: 6,   zenith: '#02040b', horizon: '#060b1a', sun: '#9fb6ff', sunElev: -6,  sunAz: 6,  glow: 0.2, fog: 0.00005, dunes: 0, mount: 1,    cloud: 0, stars: 1,    space: 1, speed: 40 },
].map((k) => ({ ...k, zenith: C(k.zenith), horizon: C(k.horizon), sun: C(k.sun) }));
// Globe placement per stage: visibility, horizontal offset (in globe radii), distance, focus on Morocco
const GLOBE = [
  ...Array(6).fill({ a: 0, x: 0, y: -0.3, z: 6.5, focus: 0 }),
  { a: 1, x: 0, y: -0.3, z: 4.7, focus: 0 },
  { a: 1, x: 0, y: -0.3, z: 4.7, focus: 0 },
  { a: 1, x: 1.25, y: -0.95, z: 5.2, focus: 1 },
];

const ease = (t) => t * t * (3 - 2 * t);

export function createWorld(canvas, { lowPower = false, reducedMotion = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowPower, powerPreference: 'high-performance', alpha: false });
  let dprCap = lowPower ? 1.25 : 1.75;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.autoClear = false;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(52, 1, 1, 40000);
  camera.position.set(0, 46, 0);

  const U = {
    uTime: { value: 0 },
    uOffset: { value: new THREE.Vector2(0, 0) },
    uSunDir: { value: new THREE.Vector3(0, 0.05, -1).normalize() },
    uZenith: { value: KEYS[0].zenith.clone() },
    uHorizon: { value: KEYS[0].horizon.clone() },
    uSunColor: { value: KEYS[0].sun.clone() },
    uGlow: { value: 1 },
    uFog: { value: 0.00016 },
    uDunes: { value: 1 },
    uMount: { value: 0 },
    uCloud: { value: 0 },
    uStars: { value: 0 },
    uSpace: { value: 0 },
  };

  // ---------- sky dome ----------
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(30000, 48, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, uniforms: U,
      vertexShader: /* glsl */ `varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uZenith, uHorizon, uSunColor, uSunDir; uniform float uGlow;
        varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir);
          float h = d.y;
          vec3 col = mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.42));
          col = mix(col, uHorizon * 0.82, smoothstep(0.0, 0.25, -h));
          float s = max(dot(d, normalize(uSunDir)), 0.0);
          col += uSunColor * (pow(s, 1400.0) * 6.0 + pow(s, 16.0) * 0.32 * uGlow + pow(s, 3.0) * 0.14 * uGlow);
          col += uSunColor * 0.16 * uGlow * exp(-abs(h) * 14.0) * (0.5 + 0.5 * s);
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
  );
  sky.renderOrder = -10;
  scene.add(sky);

  // ---------- terrain: infinite dunes + ridged Atlas, displaced in the vertex shader ----------
  const SEG = lowPower ? 260 : 420, R = 14000;
  const tGeo = new THREE.PlaneGeometry(2, 2, SEG, SEG);
  tGeo.rotateX(-Math.PI / 2);
  {
    // squeeze the grid toward the centre: dense under the camera, coarse at the horizon
    const p = tGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      p.setX(i, Math.sign(x) * x * x * R);
      p.setZ(i, Math.sign(z) * z * z * R);
    }
    tGeo.computeBoundingSphere();
    tGeo.boundingSphere.radius = R * 2;
  }
  const terrain = new THREE.Mesh(tGeo, new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: /* glsl */ `
      ${NOISE}
      uniform vec2 uOffset; uniform float uDunes, uMount;
      varying vec3 vWorld; varying vec3 vN; varying float vH; varying float vM;
      float dunes(vec2 p){
        vec2 q = p * 0.0024;
        float w = fbm3(q * 1.2) * 2.4;
        float r = 1.0 - abs(sin(q.x * 8.0 + q.y * 2.6 + w));
        r = r * r * (3.0 - 2.0 * r);
        float big = fbm3(q * 0.33) * 0.5 + 0.5;
        return (r * 30.0 + fbm3(q * 3.3) * 7.0) * (0.45 + big);
      }
      float mweight(vec2 local){ return max(1.0 - smoothstep(-7000.0, -2600.0, local.y), uMount); }
      float height(vec2 local){
        vec2 p = local + uOffset;
        float m = mweight(local);
        float h = dunes(p) * uDunes * (1.0 - m * 0.85);
        if (m > 0.001) {
          // far range (seen from the dunes): broad and soft; full Atlas detail only once we are among the peaks
          float lod = 1.0 - smoothstep(900.0, 4200.0, length(vec3(local.x, cameraPosition.y, local.y)));
          float t = smoothstep(0.05, 0.95, uMount), mh = 0.0;
          if (t < 0.999) mh += (1.0 - t) * pow(ridgedL(p * 0.00026, 0.0), 1.5) * 1050.0;
          if (t > 0.001) mh += t * pow(ridgedL(p * 0.00034, lod), 1.35) * 1150.0;
          h += mh * m - 60.0 * m;
        }
        return h;
      }
      void main(){
        vec2 local = position.xz;
        float e = 2.5 + length(local) * 0.006;
        float h = height(local);
        float hx = height(local + vec2(e, 0.0));
        float hz = height(local + vec2(0.0, e));
        vN = normalize(vec3(h - hx, e, h - hz));
        vH = h; vM = mweight(local);
        vec4 wp = modelMatrix * vec4(local.x, h, local.y, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: /* glsl */ `
      ${NOISE}
      uniform vec3 uSunDir, uSunColor, uZenith, uHorizon; uniform float uFog, uGlow; uniform vec2 uOffset;
      varying vec3 vWorld; varying vec3 vN; varying float vH; varying float vM;
      void main(){
        vec3 n = normalize(vN);
        vec3 L = normalize(uSunDir);
        float ndl = dot(n, L);
        float wrap = clamp((ndl + 0.3) / 1.3, 0.0, 1.0);
        float slope = 1.0 - n.y;
        vec2 wp = vWorld.xz + uOffset;
        float grain = snoise(wp * 0.09) * 0.04 + snoise(wp * 0.6) * 0.025;
        vec3 sandLit = vec3(0.98, 0.63, 0.33), sandShade = vec3(0.42, 0.17, 0.12);
        vec3 sand = mix(sandShade, sandLit, pow(wrap, 1.25)) + grain;
        vec3 rock = mix(vec3(0.22, 0.15, 0.14), vec3(0.66, 0.47, 0.36), pow(wrap, 1.1)) + grain * 0.6;
        float rockAmt = clamp(vM * 1.4 - 0.15 + slope * 0.5, 0.0, 1.0);
        vec3 col = mix(sand, rock, rockAmt);
        float snowLine = 455.0 + snoise(wp * 0.004) * 80.0;
        float snow = smoothstep(snowLine, snowLine + 150.0, vH) * (1.0 - smoothstep(0.42, 0.78, slope)) * vM;
        col = mix(col, vec3(0.94, 0.93, 0.95) * (0.35 + 0.75 * wrap), snow);
        vec3 light = uSunColor * (0.35 + 0.95 * wrap) + uZenith * 0.25;
        col *= light;
        float dist = length(vWorld - cameraPosition);
        float fog = 1.0 - exp(-pow(dist * uFog, 1.5));
        vec3 V = normalize(vWorld - cameraPosition);
        float sunAmt = pow(max(dot(V, L), 0.0), 6.0);
        vec3 fogCol = mix(uHorizon, uSunColor, sunAmt * 0.45 * uGlow);
        col = mix(col, fogCol, fog);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  terrain.frustumCulled = false;
  scene.add(terrain);

  // ---------- sea of clouds ----------
  const CLOUD_Y = 1900;
  const clouds = new THREE.Mesh(new THREE.PlaneGeometry(60000, 60000, 1, 1).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: /* glsl */ `varying vec3 vWorld; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vWorld = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: /* glsl */ `
      ${NOISE}
      uniform float uTime, uCloud, uGlow; uniform vec2 uOffset; uniform vec3 uSunDir, uSunColor, uHorizon, uZenith;
      varying vec3 vWorld;
      void main(){
        if (uCloud < 0.002) discard;
        vec2 p = (vWorld.xz + uOffset * 0.85) * 0.00042 + vec2(uTime * 0.004, 0.0);
        float d = fbm5(p) * 0.5 + 0.5;
        float d2 = fbm3(p * 3.1 + 4.0) * 0.5 + 0.5;
        float dens = smoothstep(0.34, 0.62, d * 0.8 + d2 * 0.25);
        vec3 L = normalize(uSunDir);
        float lit = clamp(d2 * 1.15 - 0.1 + L.y * 0.6, 0.0, 1.0);
        vec3 shade = mix(uZenith * 0.7 + vec3(0.18, 0.2, 0.26), uHorizon * 0.6, 0.35);
        vec3 col = mix(shade, mix(vec3(0.86, 0.88, 0.94), uSunColor, 0.6 * uGlow), lit * 0.92);
        float dist = length(vWorld - cameraPosition);
        float far = 1.0 - exp(-dist * 0.00009);
        vec3 V = normalize(vWorld - cameraPosition);
        col = mix(col, mix(uHorizon, uSunColor, pow(max(dot(V, L), 0.0), 5.0) * 0.6 * uGlow), far * 0.85);
        gl_FragColor = vec4(col, dens * uCloud * (1.0 - far * 0.25));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  clouds.position.y = CLOUD_Y;
  clouds.renderOrder = 2;
  clouds.frustumCulled = false;
  scene.add(clouds);

  // ---------- space veil (fades the planet surface away) + stars ----------
  const veil = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: /* glsl */ `uniform float uSpace; varying vec2 vUv; void main(){ vec3 c = mix(vec3(0.01,0.016,0.04), vec3(0.03,0.05,0.11), vUv.y*0.6 + 0.2*(1.0-distance(vUv, vec2(0.5)))); gl_FragColor = vec4(c, uSpace); }`,
  }));
  veil.frustumCulled = false;
  veil.renderOrder = 5;
  scene.add(veil);

  const starGeo = new THREE.BufferGeometry();
  {
    const N = lowPower ? 1400 : 2600, pos = new Float32Array(N * 3), seed = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u);
      pos.set([r * Math.cos(th) * 20000, Math.abs(u) * 20000, r * Math.sin(th) * 20000], i * 3);
      seed[i] = Math.random();
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    starGeo.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  }
  const stars = new THREE.Points(starGeo, new THREE.ShaderMaterial({
    uniforms: { ...U, uPR: { value: renderer.getPixelRatio() } }, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `attribute float seed; uniform float uTime, uPR; varying float vA; varying float vY;
      void main(){ vY = position.y / 20000.0; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = (0.8 + pow(seed, 6.0) * 2.6) * uPR; vA = 0.45 + 0.55 * sin(uTime * (0.6 + seed * 2.0) + seed * 40.0); }`,
    fragmentShader: /* glsl */ `uniform float uStars; varying float vA; varying float vY; void main(){ float d = length(gl_PointCoord - 0.5); float a = 1.0 - smoothstep(0.0, 0.5, d); gl_FragColor = vec4(vec3(0.92,0.94,1.0), a * vA * uStars * smoothstep(0.02, 0.2, vY)); }`,
  }));
  stars.renderOrder = 6;
  stars.frustumCulled = false;
  scene.add(stars);

  // ---------- globe (its own scene, composited on top) ----------
  const globe = createGlobe(renderer, { lowPower });

  // ---------- state ----------
  let target = 0, stage = 0, W = 1, H = 1;
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const tmp = { zenith: new THREE.Color(), horizon: new THREE.Color(), sun: new THREE.Color() };

  function sample(s) {
    const i = Math.max(0, Math.min(KEYS.length - 2, Math.floor(s)));
    const t = ease(Math.max(0, Math.min(1, s - i)));
    const a = KEYS[i], b = KEYS[i + 1];
    const l = (k) => a[k] + (b[k] - a[k]) * t;
    tmp.zenith.copy(a.zenith).lerp(b.zenith, t);
    tmp.horizon.copy(a.horizon).lerp(b.horizon, t);
    tmp.sun.copy(a.sun).lerp(b.sun, t);
    const ga = GLOBE[i], gb = GLOBE[i + 1];
    const g = (k) => ga[k] + (gb[k] - ga[k]) * t;
    return { y: l('y'), pitch: l('pitch'), sunElev: l('sunElev'), sunAz: l('sunAz'), glow: l('glow'), fog: l('fog'), dunes: l('dunes'), mount: l('mount'), cloud: l('cloud'), stars: l('stars'), space: l('space'), speed: l('speed'), ga: g('a'), gx: g('x'), gz: g('z'), gf: g('focus'), gy: g('y') };
  }

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.fov = W < 700 ? 64 : 52;
    camera.updateProjectionMatrix();
    globe.resize(W, H);
  }
  resize();

  const clock = new THREE.Clock();
  let travel = 0, running = true, raf = 0, slowFrames = 0, onFrame = null;
  function frame() {
    raf = requestAnimationFrame(frame);
    if (!running) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const time = clock.elapsedTime;
    U.uTime.value = time;
    stage += (target - stage) * (1 - Math.exp(-dt * 3.2));
    const k = sample(stage);

    // forward motion through an endless landscape
    travel += dt * (reducedMotion ? 0 : k.speed);
    U.uOffset.value.set(Math.sin(time * 0.03) * 120, -travel);

    pointer.sx += (pointer.x - pointer.sx) * (1 - Math.exp(-dt * 2.5));
    pointer.sy += (pointer.y - pointer.sy) * (1 - Math.exp(-dt * 2.5));
    const bob = reducedMotion ? 0 : Math.sin(time * 0.6) * 2.5;
    camera.position.set(pointer.sx * -18, k.y + bob, 0);
    const pitch = THREE.MathUtils.degToRad(k.pitch + pointer.sy * -2.2);
    const yaw = THREE.MathUtils.degToRad(pointer.sx * -3.5);
    camera.rotation.set(pitch, yaw, pointer.sx * -0.012, 'YXZ');

    const el = THREE.MathUtils.degToRad(k.sunElev), az = THREE.MathUtils.degToRad(k.sunAz);
    U.uSunDir.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
    U.uZenith.value.copy(tmp.zenith); U.uHorizon.value.copy(tmp.horizon); U.uSunColor.value.copy(tmp.sun);
    U.uGlow.value = k.glow; U.uFog.value = k.fog; U.uDunes.value = k.dunes; U.uMount.value = k.mount;
    U.uCloud.value = k.cloud; U.uStars.value = k.stars; U.uSpace.value = k.space;

    sky.position.copy(camera.position);
    stars.position.copy(camera.position);
    terrain.visible = k.space < 0.999;
    clouds.visible = k.cloud > 0.002 && k.space < 0.999;
    renderer.clear();
    renderer.render(scene, camera);
    if (k.ga > 0.002) {
      renderer.clearDepth();
      globe.render(dt, time, k.ga, k.gx, k.gz, k.gf, k.gy);
    }
    if (onFrame) onFrame(k, stage);

    // adaptive quality: drop resolution if frames are consistently slow
    if (dt > 0.034) slowFrames++; else slowFrames = Math.max(0, slowFrames - 1);
    if (slowFrames > 90 && dprCap > 1) { dprCap = Math.max(1, dprCap - 0.35); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap)); resize(); slowFrames = 0; }
  }

  return {
    renderer, globe,
    start() { clock.start(); frame(); },
    setStage(s) { target = s; },
    getStage: () => stage,
    jump(s) { target = s; stage = s; },
    setPointer(x, y) { pointer.x = x; pointer.y = y; },
    resize,
    onFrame(fn) { onFrame = fn; },
    pause(v) { running = !v; if (!v) clock.getDelta(); },
    renderOnce() { frame(); cancelAnimationFrame(raf); },
  };
}
