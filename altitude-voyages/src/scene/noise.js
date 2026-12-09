// GLSL helpers shared by the shaders: 2D simplex noise (Ashima Arts, MIT) and fBm variants.
export const NOISE = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
float fbm3(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 3; i++) { s += a * snoise(p); p = p * 2.02 + 17.1; a *= 0.5; } return s; }
float fbm5(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * snoise(p); p = p * 2.03 + 31.7; a *= 0.5; } return s; }
float ridged(vec2 p) { float s = 0.0, a = 0.55, prev = 1.0; for (int i = 0; i < 5; i++) { float n = 1.0 - abs(snoise(p)); n *= n; s += n * a * prev; prev = n; p = p * 2.07 + 11.3; a *= 0.5; } return s; }
// ridged with distance level-of-detail: far terrain keeps only the broad octaves (no aliasing spikes)
float ridgedL(vec2 p, float d) { float s = 0.0, a = 0.55, prev = 1.0; for (int i = 0; i < 5; i++) { float w = clamp(d * 4.0 - float(i) + 2.0, 0.0, 1.0); float sn = snoise(p); float n = 1.0 - sqrt(sn * sn + 0.012); n *= n; s += n * a * prev * w; prev = mix(prev, n, w); p = p * 2.07 + 11.3; a *= 0.5; } return s; }
`;
