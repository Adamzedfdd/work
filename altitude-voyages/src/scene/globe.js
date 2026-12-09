// The dotted globe seen from orbit: land as points, Morocco in gold, flight arcs from Rabat
// to every destination, drag to spin, click a destination to fly to it.
import * as THREE from 'three';
import dots from '../data/dots.json';

const RABAT = { lat: 34.02, lon: -6.84 };
const D2R = Math.PI / 180;

export function ll(lat, lon, r = 1) {
  const p = lat * D2R, l = lon * D2R;
  return new THREE.Vector3(Math.cos(p) * Math.cos(l) * r, Math.sin(p) * r, -Math.cos(p) * Math.sin(l) * r);
}
function unpack(b64) {
  const bin = atob(b64), buf = new ArrayBuffer(bin.length), u8 = new Uint8Array(buf);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  return new Int16Array(buf);
}
const wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export function createGlobe(renderer, { lowPower = false } = {}) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 3.4);
  const root = new THREE.Group();
  const earth = new THREE.Group();
  root.add(earth);
  scene.add(root);
  const uAlpha = { value: 0 };
  const uTime = { value: 0 };
  const uPR = { value: renderer.getPixelRatio() };

  // ocean sphere
  const ocean = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), new THREE.ShaderMaterial({
    uniforms: { uAlpha }, transparent: true,
    vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: /* glsl */ `uniform float uAlpha; varying vec3 vN; varying vec3 vV;
      void main(){
        float f = 1.0 - max(dot(vN, vV), 0.0);
        float light = clamp(dot(vN, normalize(vec3(-0.6, 0.5, 0.8))) * 0.5 + 0.5, 0.0, 1.0);
        vec3 c = mix(vec3(0.016, 0.03, 0.07), vec3(0.05, 0.1, 0.2), light);
        c += vec3(0.95, 0.66, 0.38) * pow(f, 3.2) * 0.55 + vec3(0.3, 0.5, 1.0) * pow(f, 6.0) * 0.4;
        gl_FragColor = vec4(c, uAlpha);
      }`,
  }));
  earth.add(ocean);

  // atmosphere halo
  const halo = new THREE.Mesh(new THREE.SphereGeometry(1.18, 64, 32), new THREE.ShaderMaterial({
    uniforms: { uAlpha }, transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: /* glsl */ `uniform float uAlpha; varying vec3 vN; varying vec3 vV;
      void main(){ float i = pow(max(0.0, 0.62 + dot(vN, vV)), 3.0); gl_FragColor = vec4(mix(vec3(0.35,0.55,1.0), vec3(0.98,0.7,0.42), 0.35) * i * 1.4, i * uAlpha); }`,
  }));
  root.add(halo);

  // land dots
  {
    const land = unpack(dots.land), ma = unpack(dots.ma);
    const n = land.length / 2 + ma.length / 2;
    const pos = new Float32Array(n * 3), kind = new Float32Array(n);
    let j = 0;
    const put = (arr, k) => { for (let i = 0; i < arr.length; i += 2) { const v = ll(arr[i] / 10, arr[i + 1] / 10, 1.004); pos.set([v.x, v.y, v.z], j * 3); kind[j++] = k; } };
    put(land, 0); put(ma, 1);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('kind', new THREE.BufferAttribute(kind, 1));
    earth.add(new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: { uAlpha, uPR, uTime }, transparent: true, depthWrite: false,
      vertexShader: /* glsl */ `attribute float kind; uniform float uPR, uTime; varying float vK; varying float vF;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
          vec3 n = normalize(normalMatrix * position); vF = clamp(dot(n, normalize(-mv.xyz)) * 2.2, 0.0, 1.0); vK = kind;
          gl_PointSize = (kind > 0.5 ? 3.6 + sin(uTime * 2.0) * 0.4 : 2.1) * uPR * (3.4 / -mv.z); }`,
      fragmentShader: /* glsl */ `uniform float uAlpha; varying float vK; varying float vF;
        void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; float a = 1.0 - smoothstep(0.3, 0.5, d);
          vec3 c = vK > 0.5 ? vec3(1.0, 0.72, 0.38) : vec3(0.86, 0.84, 0.8);
          gl_FragColor = vec4(c, a * uAlpha * vF * (vK > 0.5 ? 1.0 : 0.55)); }`,
    })));
  }

  // destinations: pins + arcs from Rabat
  const arcMat = (color) => new THREE.ShaderMaterial({
    uniforms: { uAlpha, uTime, uActive: { value: 0 }, uPhase: { value: Math.random() }, uColor: { value: new THREE.Color(color) } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float t; varying float vT; void main(){ vT = t; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: /* glsl */ `uniform float uAlpha, uTime, uActive, uPhase; uniform vec3 uColor; varying float vT;
      void main(){ float head = fract(uTime * (0.22 + uActive * 0.18) + uPhase);
        float d = head - vT; float tail = d >= 0.0 ? exp(-d * 9.0) : 0.0;
        float a = 0.12 + uActive * 0.35 + tail * (0.9 + uActive);
        gl_FragColor = vec4(uColor * (1.0 + uActive * 0.4), a * uAlpha * smoothstep(0.0, 0.04, vT)); }`,
  });
  const pinGroup = new THREE.Group();
  earth.add(pinGroup);
  let dests = [], arcs = [];

  function setDestinations(list) {
    dests = list;
    pinGroup.clear(); arcs = [];
    const from = ll(RABAT.lat, RABAT.lon, 1);
    list.forEach((d) => {
      const to = ll(d.lat, d.lon, 1);
      const ang = from.angleTo(to);
      if (ang > 0.02) {
        const N = 80, pos = new Float32Array(N * 3), t = new Float32Array(N);
        for (let i = 0; i < N; i++) {
          const k = i / (N - 1);
          const v = new THREE.Vector3().copy(from).lerp(to, k).normalize();
          // slerp-ish along the great circle, lifted in the middle
          const s = Math.sin(ang), a = Math.sin((1 - k) * ang) / s, b = Math.sin(k * ang) / s;
          v.copy(from).multiplyScalar(a).add(to.clone().multiplyScalar(b));
          v.multiplyScalar(1.006 + Math.sin(Math.PI * k) * (0.04 + ang * 0.085));
          pos.set([v.x, v.y, v.z], i * 3); t[i] = k;
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        g.setAttribute('t', new THREE.BufferAttribute(t, 1));
        const line = new THREE.Line(g, arcMat(d.ma ? '#ffbe7a' : '#f3dcc0'));
        line.userData.id = d.id;
        pinGroup.add(line); arcs.push(line);
      }
    });
    // pins
    const P = list.concat([{ id: 'rabat', lat: RABAT.lat, lon: RABAT.lon, home: true }]);
    const pos = new Float32Array(P.length * 3), home = new Float32Array(P.length);
    P.forEach((d, i) => { const v = ll(d.lat, d.lon, 1.012); pos.set([v.x, v.y, v.z], i * 3); home[i] = d.home ? 1 : 0; });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('home', new THREE.BufferAttribute(home, 1));
    pinGroup.add(new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: { uAlpha, uPR, uTime }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `attribute float home; uniform float uPR, uTime; varying float vH; varying float vF;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; vH = home;
          vec3 n = normalize(normalMatrix * position); vF = clamp(dot(n, normalize(-mv.xyz)) * 3.0, 0.0, 1.0);
          gl_PointSize = (home > 0.5 ? 26.0 : 16.0) * uPR * (3.4 / -mv.z); }`,
      fragmentShader: /* glsl */ `uniform float uAlpha, uTime; varying float vH; varying float vF;
        void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float core = 1.0 - smoothstep(0.12, 0.26, d);
          float ring = fract(uTime * 0.6 + vH * 0.5); float r = (1.0 - smoothstep(0.0, 0.08, abs(d - ring))) * (1.0 - ring);
          vec3 c = vH > 0.5 ? vec3(1.0, 0.6, 0.32) : vec3(1.0, 0.86, 0.66);
          gl_FragColor = vec4(c, (core + r * 0.9) * uAlpha * vF); }`,
    })));
  }

  // ---------- rotation, drag, focus ----------
  const rot = { x: 0.35, y: -Math.PI / 2 + 6.84 * D2R, vx: 0, vy: 0 };
  let focus = null, dragging = false, activeId = null, narrow = false;
  earth.rotation.order = 'XYZ';
  function focusOn(lat, lon) { focus = { x: lat * D2R * 0.85, y: -Math.PI / 2 - lon * D2R }; }

  function attach(el) {
    let lx = 0, ly = 0;
    el.addEventListener('pointerdown', (e) => { if (e.target.closest('button, a, input')) return; dragging = true; focus = null; lx = e.clientX; ly = e.clientY; el.setPointerCapture(e.pointerId); el.classList.add('grabbing'); });
    el.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
      rot.vy = dx * 0.005; rot.vx = dy * 0.004;
      rot.y += rot.vy; rot.x = Math.max(-0.9, Math.min(0.9, rot.x + rot.vx));
    });
    const up = () => { dragging = false; el.classList.remove('grabbing'); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }

  const v3 = new THREE.Vector3(), camDir = new THREE.Vector3();
  function project(lat, lon) {
    v3.copy(ll(lat, lon, 1.02)).applyMatrix4(earth.matrixWorld);
    const n = v3.clone().sub(root.position).normalize();
    camDir.copy(camera.position).sub(v3).normalize();
    const facing = n.dot(camDir);
    v3.project(camera);
    return { x: (v3.x * 0.5 + 0.5) * W, y: (-v3.y * 0.5 + 0.5) * H, facing };
  }

  let W = 1, H = 1, zoom = 3.4;
  return {
    setDestinations, focusOn, attach, project,
    setActive(id) { activeId = id; arcs.forEach((a) => { a.material.uniforms.uActive.value = a.userData.id === id ? 1 : 0; }); },
    resize(w, h) { W = w; H = h; narrow = w < 900; camera.aspect = w / h; camera.fov = narrow ? 44 : 32; camera.updateProjectionMatrix(); uPR.value = renderer.getPixelRatio(); },
    render(dt, time, alpha, offsetX, z, focusAmt, offsetY = 0) {
      uAlpha.value = narrow && focusAmt > 0.5 ? alpha * (1 - focusAmt * 0.55) : alpha; uTime.value = time;
      if (focusAmt > 0.5 && !dragging) focusOn(RABAT.lat, RABAT.lon);
      if (focus) {
        rot.y += wrapAngle(focus.y - rot.y) * (1 - Math.exp(-dt * 2.6));
        rot.x += (focus.x - rot.x) * (1 - Math.exp(-dt * 2.6));
      } else if (!dragging) {
        rot.y += dt * 0.045 + rot.vy; rot.vy *= 0.94; rot.vx *= 0.9;
      }
      earth.rotation.set(rot.x, rot.y, 0);
      root.position.x = narrow ? 0 : offsetX;
      root.position.y = narrow && focusAmt > 0.5 ? -1.9 : offsetY;
      zoom += ((narrow ? z + 0.9 : z) - zoom) * (1 - Math.exp(-dt * 3));
      camera.position.z = zoom;
      halo.scale.setScalar(1);
      renderer.render(scene, camera);
    },
    get activeId() { return activeId; },
  };
}
