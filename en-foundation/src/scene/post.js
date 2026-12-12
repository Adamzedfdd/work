// Post-processing: ambient occlusion, bloom, tilt-shift miniature blur and a film grade.
// Three quality tiers; the stage can step down at runtime if frames are slow.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const VERT = /* glsl */`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

// Separable 13-tap gaussian whose radius grows with the distance from a horizontal focus band.
const TiltShiftShader = {
  uniforms: {
    tDiffuse: { value: null },
    dir: { value: new THREE.Vector2(1, 0) },
    focus: { value: 0.5 },
    band: { value: 0.14 },
    amount: { value: 0 },
    resolution: { value: new THREE.Vector2(1, 1) },
  },
  vertexShader: VERT,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform vec2 dir; uniform float focus; uniform float band; uniform float amount; uniform vec2 resolution;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      float k = smoothstep(band, band + 0.34, abs(vUv.y - focus));
      float r = amount * k;
      if (r < 0.08) { gl_FragColor = c; return; }
      vec2 s = dir / resolution * (r / 5.176);
      vec4 acc = c * 0.19648;
      acc += (texture2D(tDiffuse, vUv + s * 1.41176) + texture2D(tDiffuse, vUv - s * 1.41176)) * 0.29691;
      acc += (texture2D(tDiffuse, vUv + s * 3.29412) + texture2D(tDiffuse, vUv - s * 3.29412)) * 0.09447;
      acc += (texture2D(tDiffuse, vUv + s * 5.17647) + texture2D(tDiffuse, vUv - s * 5.17647)) * 0.01038;
      gl_FragColor = acc;
    }`,
};

// Final grade: subtle chromatic fringe at the edges, vignette, lift and animated grain.
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    time: { value: 0 },
    vignette: { value: 0.32 },
    grain: { value: 0.045 },
    fringe: { value: 0.006 },
    warmth: { value: 0 },
    resolution: { value: new THREE.Vector2(1, 1) },
  },
  vertexShader: VERT,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform float time; uniform float vignette; uniform float grain; uniform float fringe; uniform float warmth; uniform vec2 resolution;
    varying vec2 vUv;
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    void main() {
      vec2 cc = vUv - 0.5;
      float d2 = dot(cc, cc);
      vec2 off = cc * d2 * fringe;
      vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      col *= mix(1.0, smoothstep(0.92, 0.2, length(cc * vec2(1.0, 0.86))), vignette);
      col = mix(col, col * vec3(1.04, 1.0, 0.93), warmth);
      float n = hash(floor(vUv * resolution) + fract(time * 7.3) * 91.7) - 0.5;
      col += n * grain * (1.0 - dot(col, vec3(0.3333)) * 0.6);
      gl_FragColor = vec4(col, 1.0);
    }`,
};

export function createPost(renderer, scene, camera, { tier, noAO = [] }) {
  const size = new THREE.Vector2();
  const canMSAA = renderer.capabilities.isWebGL2 && renderer.extensions.has('EXT_color_buffer_float');
  const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: tier === 'low' || !canMSAA ? 0 : 4 });
  const composer = new EffectComposer(renderer, rt);

  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const gtao = new GTAOPass(scene, camera, 1, 1);
  gtao.updateGtaoMaterial({ radius: 0.55, distanceExponent: 1.4, thickness: 1.2, scale: 1.15, samples: 12, distanceFallOff: 1 });
  gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
  gtao.blendIntensity = 0.9;
  // keep sprites, the floating shadow and other helpers out of the AO buffer
  const origRender = gtao.render.bind(gtao);
  gtao.render = (...a) => {
    const vis = noAO.map((o) => o.visible);
    noAO.forEach((o) => (o.visible = false));
    origRender(...a);
    noAO.forEach((o, i) => (o.visible = vis[i]));
  };
  composer.addPass(gtao);

  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.3, 0.55, 0.92);
  composer.addPass(bloom);

  composer.addPass(new OutputPass());

  const tiltH = new ShaderPass(TiltShiftShader);
  const tiltV = new ShaderPass(TiltShiftShader);
  tiltV.uniforms.dir.value.set(0, 1);
  composer.addPass(tiltH);
  composer.addPass(tiltV);

  const grade = new ShaderPass(GradeShader);
  composer.addPass(grade);

  let pr = 1;
  let current = tier;
  function applyTier(t) {
    current = t;
    gtao.enabled = t === 'high';
    bloom.enabled = t !== 'low';
    const dpr = window.devicePixelRatio || 1;
    pr = t === 'high' ? Math.min(dpr, 1.5) : t === 'medium' ? Math.min(dpr, 1.25) : Math.min(dpr, 1.6);
    resize();
  }
  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(pr);
    composer.setSize(w, h);
    renderer.getDrawingBufferSize(size);
    tiltH.uniforms.resolution.value.copy(size);
    tiltV.uniforms.resolution.value.copy(size);
    grade.uniforms.resolution.value.copy(size);
  }

  return {
    composer,
    get tier() { return current; },
    setTier: applyTier,
    resize,
    // focus: screen-space y (0 bottom .. 1 top) of the sharp band; amount: blur radius in CSS px
    set({ focus, band, amount, bloomStrength, time, warmth }) {
      const scale = pr;
      for (const p of [tiltH, tiltV]) {
        p.uniforms.focus.value = focus;
        p.uniforms.band.value = band;
        p.uniforms.amount.value = amount * scale;
      }
      const tiltOn = amount > 0.05;
      tiltH.enabled = tiltOn; tiltV.enabled = tiltOn;
      bloom.strength = bloomStrength;
      grade.uniforms.time.value = time;
      grade.uniforms.warmth.value = warmth;
    },
    render() { composer.render(); },
    init() { applyTier(tier); },
  };
}
