// Ambient life above the House: white doves circling and gold dust drifting in the light.
import * as THREE from 'three';

export function buildLife({ mobile }) {
  const group = new THREE.Group();

  // ---------- doves ----------
  const N = 7;
  const white = new THREE.MeshStandardMaterial({ color: '#fbfaf6', roughness: 0.7, side: THREE.DoubleSide });
  const bodyGeo = new THREE.SphereGeometry(0.1, 10, 8); bodyGeo.scale(0.9, 0.8, 2.6);
  const tail = new THREE.ConeGeometry(0.09, 0.26, 6); tail.rotateX(-Math.PI / 2); tail.scale(1.4, 0.35, 1); tail.translate(0, 0, -0.34);
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, -0.1); wingShape.quadraticCurveTo(0.36, -0.12, 0.62, -0.02); wingShape.lineTo(0.5, 0.08); wingShape.quadraticCurveTo(0.24, 0.16, 0, 0.12); wingShape.closePath();
  const wingL = new THREE.ShapeGeometry(wingShape, 6); wingL.rotateX(-Math.PI / 2);
  const wingR = wingL.clone(); wingR.scale(-1, 1, 1);
  const mk = (g) => { const m = new THREE.InstancedMesh(g, white, N); m.castShadow = true; m.frustumCulled = false; group.add(m); return m; };
  const bodies = mk(bodyGeo), tails = mk(tail), wl = mk(wingL), wr = mk(wingR);
  const birds = Array.from({ length: N }, (_, i) => ({
    r: 10 + (i % 3) * 1.6 + Math.random() * 0.8,
    h: 9 + (i % 4) * 0.7 + Math.random() * 0.6,
    w: 0.16 + Math.random() * 0.03,
    a: (i / N) * 0.9 + Math.random() * 0.15,
    ph: Math.random() * 10,
  }));

  // ---------- dust ----------
  const D = mobile ? 140 : 260;
  const dpos = new Float32Array(D * 3), dseed = new Float32Array(D);
  for (let i = 0; i < D; i++) {
    dpos[i * 3] = (Math.random() - 0.5) * 30;
    dpos[i * 3 + 1] = 0.4 + Math.random() * 9;
    dpos[i * 3 + 2] = (Math.random() - 0.5) * 30;
    dseed[i] = Math.random();
  }
  const dg = new THREE.BufferGeometry();
  dg.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
  dg.setAttribute('seed', new THREE.BufferAttribute(dseed, 1));
  const dustU = { uT: { value: 0 }, uOpacity: { value: 0.5 }, uScale: { value: 1 }, uColor: { value: new THREE.Color('#ffd58a') } };
  const dust = new THREE.Points(dg, new THREE.ShaderMaterial({
    uniforms: dustU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      attribute float seed; uniform float uT; uniform float uScale; varying float vA;
      void main() {
        vec3 p = position;
        p.x += sin(uT * 0.13 + seed * 40.0) * 0.9;
        p.y += sin(uT * 0.21 + seed * 17.0) * 0.6;
        p.z += cos(uT * 0.11 + seed * 29.0) * 0.9;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = min(uScale * (1.2 + seed * 2.4) * (60.0 / -mv.z), 22.0 * uScale);
        vA = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(uT * (0.8 + seed * 1.7) + seed * 50.0), 3.0);
      }`,
    fragmentShader: /* glsl */`
      uniform float uOpacity; uniform vec3 uColor; varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(uColor * 1.6, a * vA * uOpacity);
      }`,
  }));
  dust.frustumCulled = false;
  group.add(dust);

  const M = new THREE.Matrix4(), W = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const TL = new THREE.Matrix4().makeTranslation(0.06, 0, 0), TR = new THREE.Matrix4().makeTranslation(-0.06, 0, 0);
  const p = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);

  function update(t, { dust: dustLevel = 0.5, pixelRatio = 1, birds: birdsOn = 1 }) {
    dustU.uT.value = t;
    dustU.uOpacity.value = dustLevel;
    dustU.uScale.value = pixelRatio;
    dust.visible = dustLevel > 0.02;
    group.children.forEach((c) => { if (c !== dust) c.visible = birdsOn > 0.01; });
    if (birdsOn <= 0.01) return;
    birds.forEach((b, i) => {
      const a = b.a + t * b.w;
      const r = b.r + Math.sin(t * 0.3 + b.ph) * 1.2;
      p.set(Math.sin(a) * r, b.h + Math.sin(t * 0.5 + b.ph) * 0.6, Math.cos(a) * r);
      // fly along the tangent, banked into the turn
      q.setFromEuler(e.set(Math.sin(t * 0.9 + b.ph) * 0.06, a + Math.PI / 2, -0.32, 'YXZ'));
      M.compose(p, q, one);
      bodies.setMatrixAt(i, M); tails.setMatrixAt(i, M);
      // flap in bursts, glide in between
      const glide = Math.sin(t * 0.7 + b.ph) > 0.35;
      const flap = glide ? 0.12 + Math.sin(t * 2 + b.ph) * 0.05 : Math.sin(t * 13 + b.ph) * 0.75;
      W.makeRotationZ(flap); W.premultiply(M); W.multiply(TL);
      wl.setMatrixAt(i, W);
      W.makeRotationZ(-flap); W.premultiply(M); W.multiply(TR);
      wr.setMatrixAt(i, W);
    });
    for (const m of [bodies, tails, wl, wr]) m.instanceMatrix.needsUpdate = true;
  }

  return { group, dust, update };
}
