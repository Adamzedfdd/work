// The persistent background: one WebGL canvas behind the whole page.
// Scroll drives a continuous "stage" (0 → 8). Each stage is a keyframe of the flight:
// a cabin window at cruise → out over a sea of clouds → down among the Atlas peaks → back up
// → a crimson dusk → orbit (globe). The window itself is drawn by cabin.js on top.
import * as THREE from 'three';
import { NOISE } from './noise.js';
import { createGlobe } from './globe.js';
import { createCabin } from './cabin.js';

const C = (hex) => new THREE.Color(hex);
// One keyframe per section: accueil, maison, services, maroc, billetterie, evenements, monde, partenaires, contact
const KEYS = [
  { y: 2650, pitch: 1,   zenith: '#0b47b8', horizon: '#8fb4e6', sun: '#fff6ea', sunElev: 34,  sunAz: -48, glow: 0.45, fog: 0.00005, dunes: 1, mount: 0,    cloud: 1, cover: 0.1,  stars: 0,    space: 0, speed: 70 },
  { y: 2750, pitch: -5,  zenith: '#061a45', horizon: '#557aae', sun: '#aebfe0', sunElev: 4,   sunAz: 62,  glow: 0.6,  fog: 0.00006, dunes: 1, mount: 0,    cloud: 1, cover: 0.06, stars: 0,    space: 0, speed: 80 },
  { y: 2350, pitch: -8,  zenith: '#071d4a', horizon: '#6d8bba', sun: '#c3d0e8', sunElev: 6,   sunAz: 64,  glow: 0.6,  fog: 0.00007, dunes: 1, mount: 0.4,  cloud: 1, cover: 0,    stars: 0,    space: 0, speed: 76 },
  { y: 1320, pitch: -15, zenith: '#1d3a6c', horizon: '#b3bfd0', sun: '#fff1e2', sunElev: 11,  sunAz: 20,  glow: 0.6,  fog: 0.00009, dunes: 0, mount: 1,    cloud: 0, cover: 0,    stars: 0,    space: 0, speed: 60 },
  { y: 2550, pitch: -7,  zenith: '#071d47', horizon: '#7593c2', sun: '#ffe9d2', sunElev: 7,   sunAz: 16,  glow: 0.75, fog: 0.00005, dunes: 0, mount: 1,    cloud: 1, cover: 0,    stars: 0,    space: 0, speed: 80 },
  { y: 3300, pitch: 2,   zenith: '#060a2c', horizon: '#8a2b58', sun: '#ff6f6a', sunElev: -1.5, sunAz: 14, glow: 1.1,  fog: 0.00005, dunes: 0, mount: 1,    cloud: 1, cover: 0,    stars: 0.85, space: 0, speed: 70 },
  { y: 3600, pitch: 6,   zenith: '#02040b', horizon: '#060b1a', sun: '#9fb6ff', sunElev: -6,  sunAz: 6,   glow: 0.2,  fog: 0.00005, dunes: 0, mount: 1,    cloud: 0, cover: 0,    stars: 1,    space: 1, speed: 40 },
  { y: 3600, pitch: 6,   zenith: '#02040b', horizon: '#060b1a', sun: '#9fb6ff', sunElev: -6,  sunAz: 6,   glow: 0.2,  fog: 0.00005, dunes: 0, mount: 1,    cloud: 0, cover: 0,    stars: 1,    space: 1, speed: 40 },
  { y: 3600, pitch: 6,   zenith: '#02040b', horizon: '#060b1a', sun: '#9fb6ff', sunElev: -6,  sunAz: 6,   glow: 0.2,  fog: 0.00005, dunes: 0, mount: 1,    cloud: 0, cover: 0,    stars: 1,    space: 1, speed: 40 },
].map((k) => ({ ...k, zenith: C(k.zenith), horizon: C(k.horizon), sun: C(k.sun) }));
// Globe placement per stage: visibility, horizontal offset (in globe radii), distance, focus on Morocco
const GLOBE = [
  ...Array(6).fill({ a: 0, x: 0, y: -0.3, z: 6.5, focus: 0 }),
  { a: 1, x: 0, y: -0.3, z: 4.7, focus: 0 },
  { a: 1, x: 0, y: -0.3, z: 4.7, focus: 0 },
  { a: 1, x: 1.25, y: -0.95, z: 5.2, focus: 1 },
];

const ease = (t) => t * t * (3 - 2 * t);
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, v) => ease(clamp01((v - a) / (b - a)));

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
    uCover: { value: 0 },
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
      // rolling farmland and hills under the clouds
      float dunes(vec2 p){
        vec2 q = p * 0.0011;
        return (fbm3(q * 0.7) * 0.5 + 0.5) * 70.0 + fbm3(q * 2.6) * 14.0;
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
        float fields = snoise(wp * 0.0016) * 0.5 + 0.5;
        vec3 landLit = mix(vec3(0.36, 0.45, 0.33), vec3(0.55, 0.56, 0.42), fields), landShade = vec3(0.09, 0.13, 0.13);
        vec3 sand = mix(landShade, landLit, pow(wrap, 1.2)) + grain;
        vec3 rock = mix(vec3(0.15, 0.15, 0.18), vec3(0.6, 0.56, 0.54), pow(wrap, 1.1)) + grain * 0.6;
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
      uniform float uTime, uCloud, uGlow, uCover; uniform vec2 uOffset; uniform vec3 uSunDir, uSunColor, uHorizon, uZenith;
      varying vec3 vWorld;
      void main(){
        if (uCloud < 0.002) discard;
        vec2 p = (vWorld.xz + uOffset * 0.85) * 0.00042 + vec2(uTime * 0.004, 0.0);
        float d = fbm5(p) * 0.5 + 0.5;
        float d2 = fbm3(p * 3.1 + 4.0) * 0.5 + 0.5;
        float dens = smoothstep(0.34 - uCover, 0.62 - uCover, d * 0.8 + d2 * 0.25);
        vec3 L = normalize(uSunDir);
        float lit = clamp(d2 * 1.15 - 0.1 + L.y * 0.6, 0.0, 1.0);
        vec3 shade = mix(uZenith * 0.7 + vec3(0.18, 0.2, 0.26), uHorizon * 0.6, 0.35);
        float lum = dot(uSunColor, vec3(0.3, 0.6, 0.1));
        vec3 col = mix(shade, mix(vec3(0.86, 0.88, 0.94), uSunColor, 0.6 * uGlow) * (0.5 + 0.5 * min(lum, 1.0)), lit * 0.92);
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

  // ---------- the wing outside the window (left wing, seen from a seat just behind it) ----------
  // Axes: outward = -x, rearward = +z, up = +y, relative to the passenger's eye.
  const wing = new THREE.Group();
  {
    const rootLE = new THREE.Vector3(-3.6, -3.25, -6.2), rootTE = new THREE.Vector3(-3.6, -3.45, 1.4);
    const tipLE = new THREE.Vector3(-30, -1.35, 3.4), tipTE = new THREE.Vector3(-30, -1.3, 5.6);
    const NU = 28, NV = 10, pos = [], info = [], idx = [];
    const P = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3();
    for (let i = 0; i <= NU; i++) {
      const u = i / NU;
      A.lerpVectors(rootLE, tipLE, u); B.lerpVectors(rootTE, tipTE, u);
      for (let j = 0; j <= NV; j++) {
        const v = j / NV;
        P.lerpVectors(A, B, v);
        P.y += Math.sin(Math.min(1, v * 1.25) * Math.PI) * 0.22 * (1 - u * 0.65) + u * u * 0.5; // camber + in-flight flex
        pos.push(P.x, P.y, P.z); info.push(u, v, 0);
      }
    }
    const row = NV + 1;
    for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * row + j; idx.push(a, a + row, a + 1, a + 1, a + row, a + row + 1); }
    // winglet: canted up and raked back, in Altitude red
    const base = pos.length / 3, wl = [
      [tipLE.x, tipLE.y + 0.5, tipLE.z], [tipTE.x, tipTE.y + 0.5, tipTE.z],
      [tipLE.x - 0.7, tipLE.y + 3.1, tipLE.z + 2.0], [tipTE.x - 0.7, tipTE.y + 3.1, tipTE.z + 0.9],
    ];
    wl.forEach((q, k) => { pos.push(...q); info.push(1, k % 2, 1); });
    idx.push(base, base + 1, base + 2, base + 2, base + 1, base + 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('aInfo', new THREE.Float32BufferAttribute(info, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const skin = new THREE.Mesh(geo, new THREE.ShaderMaterial({
      uniforms: U, side: THREE.DoubleSide,
      vertexShader: /* glsl */ `attribute vec3 aInfo; varying vec3 vW, vN, vI;
        void main(){ vI = aInfo; vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * wp; }`,
      fragmentShader: /* glsl */ `uniform vec3 uSunDir, uSunColor, uZenith, uHorizon; varying vec3 vW, vN, vI;
        void main(){
          vec3 N = normalize(vN), V = normalize(cameraPosition - vW), L = normalize(uSunDir);
          if (dot(N, V) < 0.0) N = -N;
          float u = vI.x, v = vI.y, w = vI.z;
          vec3 paint = mix(vec3(0.8, 0.82, 0.85), vec3(0.9, 0.91, 0.92), smoothstep(0.0, 0.5, v));
          float ln = 1.0 - smoothstep(0.0, 0.007, abs(v - 0.15));
          ln += (1.0 - smoothstep(0.0, 0.007, abs(v - 0.76))) * step(u, 0.82);
          ln += (1.0 - smoothstep(0.0, 0.01, abs(fract(u * 5.0) - 0.5) * 2.0 - 0.98)) * step(0.76, v) * step(u, 0.82);
          paint *= 1.0 - 0.22 * clamp(ln, 0.0, 1.0) * (1.0 - w);
          paint = mix(paint, vec3(0.78, 0.07, 0.12), w);
          float dif = max(dot(N, L), 0.0);
          vec3 col = paint * (uSunColor * dif * 1.05 + mix(uHorizon, vec3(0.8), 0.5) * 0.5);
          vec3 R = reflect(-V, N);
          vec3 sky = mix(uHorizon, uZenith, clamp(R.y * 1.8, 0.0, 1.0));
          col = mix(col, sky, 0.05 + 0.5 * pow(1.0 - max(dot(N, V), 0.0), 4.0));
          col += uSunColor * pow(max(dot(R, L), 0.0), 90.0) * 1.4;
          col *= 0.72 + 0.28 * smoothstep(0.0, 0.06, v);
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    skin.frustumCulled = false;
    wing.add(skin);
    // navigation light (red on the left wing) and a white strobe
    const lights = new THREE.BufferGeometry();
    lights.setAttribute('position', new THREE.Float32BufferAttribute([tipLE.x - 0.2, tipLE.y + 0.62, tipLE.z + 0.4, tipTE.x - 0.4, tipTE.y + 0.6, tipTE.z + 0.2], 3));
    lights.setAttribute('kind', new THREE.Float32BufferAttribute([0, 1], 1));
    const lamp = new THREE.Points(lights, new THREE.ShaderMaterial({
      uniforms: { uTime: U.uTime, uPR: { value: renderer.getPixelRatio() } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `attribute float kind; uniform float uTime, uPR; varying float vK, vA;
        void main(){ vK = kind; float f = fract(uTime / 1.3); vA = kind > 0.5 ? (step(f, 0.05) + step(0.12, f) * step(f, 0.16)) : 0.9;
          vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = (kind > 0.5 ? 26.0 : 16.0) * uPR; }`,
      fragmentShader: /* glsl */ `varying float vK, vA; void main(){ float d = length(gl_PointCoord - 0.5); float a = exp(-d * d * 30.0) + exp(-d * d * 300.0);
        gl_FragColor = vec4(vK > 0.5 ? vec3(1.0) : vec3(1.0, 0.16, 0.2), a * vA); }`,
    }));
    lamp.frustumCulled = false;
    wing.add(lamp);
  }
  wing.renderOrder = 1;
  scene.add(wing);

  // ---------- cabin window (drawn last, over everything) ----------
  const cabin = createCabin(renderer);

  // ---------- globe (its own scene, composited on top) ----------
  const globe = createGlobe(renderer, { lowPower });

  // ---------- state ----------
  let target = 0, stage = 0, W = 1, H = 1, baseFov = 52;
  let winTarget = 0, win = 0, shade = 1;
  const daylight = new THREE.Color();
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
    return { cover: l('cover'), y: l('y'), pitch: l('pitch'), sunElev: l('sunElev'), sunAz: l('sunAz'), glow: l('glow'), fog: l('fog'), dunes: l('dunes'), mount: l('mount'), cloud: l('cloud'), stars: l('stars'), space: l('space'), speed: l('speed'), ga: g('a'), gx: g('x'), gz: g('z'), gf: g('focus'), gy: g('y') };
  }

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    baseFov = W < 700 ? 64 : 52;
    globe.resize(W, H);
    cabin.resize(W, H);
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
    win += (winTarget - win) * (1 - Math.exp(-dt * 5));
    if (Math.abs(winTarget - win) < 0.0005) win = winTarget;
    const wE = ease(clamp01(win));
    const side = 1 - smooth(0.3, 1, win);           // looking out of the left window, then turning to face the route
    const bob = reducedMotion ? 0 : Math.sin(time * 0.6) * (0.4 + 2.1 * wE);
    const sideYaw = side * 90;
    const yawDeg = sideYaw + pointer.sx * -(1 + 2.5 * wE);
    const yawR = THREE.MathUtils.degToRad(yawDeg);
    const lat = pointer.sx * -(0.15 + 17.85 * wE);   // head movement at the window, wide drift outside
    camera.position.set(Math.cos(yawR) * lat, k.y + bob, -Math.sin(yawR) * lat);
    const pitch = THREE.MathUtils.degToRad(k.pitch + pointer.sy * -(0.8 + 1.4 * wE));
    camera.rotation.set(pitch, yawR, pointer.sx * -0.012 * wE, 'YXZ');
    // field of view widens a little at the window; the view centre sits in the window, then recentres
    camera.fov = baseFov + 14 * (1 - wE);
    camera.updateProjectionMatrix();
    if (wE < 0.999) {
      const r = cabin.rect, shift = 1 - wE;
      camera.projectionMatrix.elements[8] = -((r.cx / W) * 2 - 1) * shift;
      camera.projectionMatrix.elements[9] = -(1 - (r.cy / H) * 2) * shift;
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    }
    // the plane (and its wing) falls away as we leave it
    wing.visible = win < 0.995 && stage < 1.2;
    const drop = smooth(0.4, 1, win);
    if (wing.visible) wing.position.set(0, k.y - drop * 16, drop * 26);

    const el = THREE.MathUtils.degToRad(k.sunElev), az = THREE.MathUtils.degToRad(k.sunAz);
    U.uSunDir.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
    U.uZenith.value.copy(tmp.zenith); U.uHorizon.value.copy(tmp.horizon); U.uSunColor.value.copy(tmp.sun);
    U.uGlow.value = k.glow; U.uFog.value = k.fog; U.uDunes.value = k.dunes; U.uMount.value = k.mount;
    U.uCloud.value = k.cloud; U.uStars.value = k.stars; U.uSpace.value = k.space; U.uCover.value = k.cover;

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
    if (win < 0.999) {
      daylight.copy(tmp.horizon).lerp(tmp.sun, 0.35);
      cabin.render(win, shade, { x: pointer.sx * -40 * (1 - wE), y: pointer.sy * 24 * (1 - wE) }, daylight);
    }
    k.win = win;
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
    jump(s) { target = s; stage = s; win = winTarget; },
    setWindow(p) { winTarget = clamp01(p); },
    setShade(v) { shade = clamp01(v); },
    getShade: () => shade,
    get windowRect() { return cabin.rect; },
    setPointer(x, y) { pointer.x = x; pointer.y = y; },
    resize,
    onFrame(fn) { onFrame = fn; },
    pause(v) { running = !v; if (!v) clock.getDelta(); },
    renderOnce() { frame(); cancelAnimationFrame(raf); },
  };
}
