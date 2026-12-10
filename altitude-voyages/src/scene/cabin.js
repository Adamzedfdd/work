// The opening shot: a bright, modern cabin wall with one window, drawn as a full-screen shader
// over the flight. Being a shader, it stays sharp at any zoom, so scrolling can carry the viewer
// straight through the window and out into the sky.
import * as THREE from 'three';

const BEZEL = 0.36; // width of the window well, as a share of the pane's half-width

// Pane geometry in CSS pixels (centre, half-size, corner radius), shared with the HTML hit area.
export function windowRect(W, H) {
  if (W >= 900) {
    const hh = Math.max(165, Math.min(H * 0.27, 290)), hw = hh / 1.45;
    return { cx: W * 0.765, cy: H * 0.52, hw, hh, r: hw * 0.82, bez: hw * BEZEL };
  }
  const hh = Math.max(92, Math.min(H * 0.12, 140)), hw = hh / 1.45;
  return { cx: W * 0.5, cy: Math.max(H * 0.22, hh + hw * BEZEL + 78), hw, hh, r: hw * 0.82, bez: hw * BEZEL };
}

const sdRB = (x, y, bx, by, r) => {
  const qx = Math.abs(x) - bx + r, qy = Math.abs(y) - by + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
};

// Smallest zoom at which the pane covers the whole screen.
function coverScale(rect, W, H) {
  const corners = [[0, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => [x - rect.cx, y - rect.cy]);
  let lo = 1, hi = 200;
  for (let i = 0; i < 40; i++) {
    const s = (lo + hi) / 2;
    const inside = corners.every(([x, y]) => sdRB(x / s, y / s, rect.hw, rect.hh, rect.r) < -6 / s);
    if (inside) hi = s; else lo = s;
  }
  return hi * 1.06;
}

export function createCabin(renderer) {
  const U = {
    uRes: { value: new THREE.Vector2(1, 1) },
    uC: { value: new THREE.Vector2() },
    uB: { value: new THREE.Vector2(100, 140) },
    uR: { value: 80 },
    uS: { value: 1 },
    uPar: { value: new THREE.Vector2() },
    uShade: { value: 1 },
    uFade: { value: 1 },
    uDpr: { value: 1 },
    uSky: { value: new THREE.Color(0.85, 0.9, 1) },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: /* glsl */ `void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform vec2 uRes, uC, uB, uPar; uniform float uR, uS, uShade, uFade, uDpr; uniform vec3 uSky;
      float sdRB(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
      float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
      vec4 over(vec4 a, vec3 c, float al){ return vec4(c * al + a.rgb * (1.0 - al), al + a.a * (1.0 - al)); }  // premultiplied
      void main(){
        vec2 p = (gl_FragCoord.xy - uC - uPar) / uS;     // window space, device px at rest
        float aa = 1.1 / uS;
        float bez = uB.x * ${BEZEL.toFixed(2)};
        float dP = sdRB(p, uB, uR);                     // glass pane
        float dO = dP - bez;                            // outer edge of the well
        vec2 e = vec2(0.75, 0.0);
        vec2 g = normalize(vec2(sdRB(p + e.xy, uB, uR) - sdRB(p - e.xy, uB, uR), sdRB(p + e.yx, uB, uR) - sdRB(p - e.yx, uB, uR)) + 1e-6);
        float open = 1.0 - uShade;
        float day = 0.3 + 0.7 * open;                   // daylight coming in, less when the shade is down

        // ---- sidewall: soft white panel, curving away at the top, lit by the window
        float vy = p.y / (uB.y * 4.2);
        vec3 wall = vec3(0.925, 0.933, 0.947) * (1.0 - 0.075 * pow(abs(vy - 0.12), 1.6)) - 0.035 * smoothstep(0.55, 1.6, vy);
        float far = max(dO, 0.0);
        wall += uSky * exp(-far / (uB.x * 1.7)) * 0.075 * day;
        wall *= 1.0 - 0.13 * exp(-far / (bez * 0.2));                       // contact shadow round the trim
        wall += (hash(floor(gl_FragCoord.xy)) - 0.5) * 0.012;                // fine moulded texture

        // ---- the well: a smooth funnel from the trim down to the pane
        float t = clamp(1.0 - dP / bez, 0.0, 1.0);
        vec3 N = normalize(vec3(-g * 0.9, 1.0));
        float dif = clamp(dot(N, normalize(vec3(-0.2, 0.78, 0.6))), 0.0, 1.0);
        vec3 well = vec3(0.885, 0.895, 0.915) * (0.7 + 0.34 * dif);
        well += uSky * pow(t, 2.4) * 0.22 * day;
        float trim = 1.0 - smoothstep(0.0, 0.11, t);
        well = mix(well, vec3(0.958, 0.962, 0.972) * (0.86 + 0.18 * dif), trim * 0.75);
        well *= 1.0 - 0.06 * smoothstep(0.1, 0.0, abs(t - 0.115) * 9.0);   // crisp line where trim meets well
        well *= 1.0 - 0.5 * smoothstep(0.88, 1.0, t);                       // rubber gasket at the pane

        vec3 solid = mix(well, wall, smoothstep(-aa, aa, dO));

        // ---- the pane: see-through, with the details that make it a real window
        vec4 pane = vec4(0.0);
        float inside = -dP;
        pane = over(pane, vec3(0.02, 0.04, 0.09), exp(-max(inside, 0.0) / (uB.x * 0.09)) * 0.5);        // thick acrylic edge
        float fm = exp(-max(inside, 0.0) / (uB.x * 0.09)) * smoothstep(0.0, -0.8, p.y / uB.y);
        float cr = vnoise(p / (uDpr * 1.6)) * 0.5 + vnoise(p / (uDpr * 5.0)) * 0.6;
        pane = over(pane, vec3(0.93, 0.96, 1.0), fm * smoothstep(0.7, 0.95, cr) * 0.32);                 // frost
        float band = (p.x * 0.6 + p.y) / uB.y;
        pane = over(pane, vec3(1.0), (1.0 - smoothstep(0.0, 0.22, abs(band - 0.42))) * 0.055);          // reflection on the acrylic
        pane = over(pane, vec3(1.0), (1.0 - smoothstep(0.0, 0.06, abs(band + 0.05))) * 0.035);
        float hole = length(p - vec2(0.0, -uB.y * 0.76)) - 2.1 * uDpr;                                // breather hole
        pane = over(pane, vec3(0.05, 0.07, 0.12), (1.0 - smoothstep(-aa, aa, hole)) * 0.75);
        pane = over(pane, vec3(1.0), (1.0 - smoothstep(0.0, aa * 1.4, abs(hole - 0.9 * uDpr))) * 0.25);

        // ---- the shade, sliding down from the top
        float edgeY = mix(uB.y + 4.0 * uDpr, -uB.y - 1.0, uShade);
        float by = p.y - edgeY;
        pane = over(pane, vec3(0.0, 0.02, 0.06), smoothstep(-10.0 * uDpr, 0.0, by) * step(by, 0.0) * 0.28 * step(0.001, uShade + 0.02));
        if (by > 0.0) {
          float lipH = 12.0 * uDpr;
          vec3 bl = vec3(0.935, 0.94, 0.948) * (0.9 + 0.1 * smoothstep(0.0, uB.y * 1.6, by));
          bl += uSky * 0.05 * open;
          float lip = 1.0 - smoothstep(lipH - aa, lipH + aa, by);
          bl = mix(bl, vec3(0.87, 0.878, 0.892), lip);
          bl += 0.05 * (1.0 - smoothstep(0.0, 1.6 * uDpr, abs(by - lipH)));
          float grip = sdRB(vec2(p.x, by - lipH * 0.5), vec2(uB.x * 0.3, lipH * 0.16), lipH * 0.16);
          bl *= 1.0 - 0.2 * (1.0 - smoothstep(-aa, aa, grip));
          bl *= 1.0 - 0.05 * smoothstep(0.0, aa, by) * (1.0 - smoothstep(0.0, 3.0 * uDpr, by));
          pane = over(pane, bl, smoothstep(0.0, aa, by));
        }

        float k = smoothstep(-aa, aa, dP);               // 0 inside the pane, 1 on the well and wall
        vec3 col = mix(pane.rgb / max(pane.a, 1e-4), solid, k);
        float a = mix(pane.a, 1.0, k);
        gl_FragColor = vec4(col, a * uFade);
      }`,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  quad.frustumCulled = false;
  const scene = new THREE.Scene();
  scene.add(quad);
  const camera = new THREE.Camera();

  let rect = windowRect(1, 1), maxS = 2, W = 1, H = 1;
  const tmp = new THREE.Color();
  return {
    get rect() { return rect; },
    resize(w, h) {
      W = w; H = h;
      rect = windowRect(W, H);
      maxS = coverScale(rect, W, H);
      const dpr = renderer.getPixelRatio();
      U.uRes.value.set(W * dpr, H * dpr);
      U.uDpr.value = dpr;
      U.uB.value.set(rect.hw * dpr, rect.hh * dpr);
      U.uR.value = rect.r * dpr;
      U.uC.value.set(rect.cx * dpr, (H - rect.cy) * dpr);
    },
    // p: 0 at rest → 1 through the window. shade: 0 open → 1 closed. sky: linear colour of the daylight.
    render(p, shade, par, sky) {
      if (p >= 0.999) return;
      const dpr = renderer.getPixelRatio();
      const z = p * p * (3 - 2 * p);
      U.uS.value = Math.exp(Math.log(maxS) * Math.pow(z, 1.35));
      U.uFade.value = 1 - Math.max(0, Math.min(1, (p - 0.86) / 0.13));
      U.uShade.value = shade;
      U.uPar.value.set(par.x * dpr, par.y * dpr);
      U.uSky.value.copy(tmp.copy(sky).convertLinearToSRGB());
      renderer.render(scene, camera);
    },
  };
}
