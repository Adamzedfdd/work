// Procedural canvas textures for the house: zellige, floors, flags, nameplates, boards.
import * as THREE from 'three';

export const C = {
  navy: '#0b0f5c', navyDeep: '#070a3d', gold: '#a8843f', goldLight: '#d4b26a',
  plaster: '#f3ede3', green: '#1f6b55', red: '#c1272d', terracotta: '#c47a52',
};

let maxAniso = 4;
export function setAnisotropy(n) { maxAniso = Math.min(8, n || 4); }

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}
function tex(c, { repeat = [1, 1], srgb = true } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = maxAniso;
  if (repeat[0] !== 1 || repeat[1] !== 1) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  return t;
}

function star8(g, x, y, r) {
  g.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + Math.PI / 8;
    const rr = i % 2 ? r * 0.72 : r;
    g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  g.closePath();
}

// Zellige: 8-point stars on white with navy, green and gold, one tile = 1 repeat.
export function zellige(repeat = 4) {
  const [c, g] = canvas(512, 512);
  g.fillStyle = '#f6f1e7'; g.fillRect(0, 0, 512, 512);
  const S = 256;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const x = i * S, y = j * S;
    // corner stars
    g.fillStyle = C.navy; star8(g, x, y, 92); g.fill();
    g.fillStyle = '#f6f1e7'; star8(g, x, y, 66); g.fill();
    g.fillStyle = C.green; star8(g, x, y, 46); g.fill();
    g.fillStyle = C.gold; star8(g, x, y, 16); g.fill();
    // centre rosette
    g.save(); g.translate(x + S / 2, y + S / 2); g.rotate(Math.PI / 8);
    g.fillStyle = C.gold; g.fillRect(-30, -30, 60, 60);
    g.rotate(Math.PI / 4); g.fillRect(-30, -30, 60, 60);
    g.fillStyle = '#f6f1e7'; g.beginPath(); g.arc(0, 0, 18, 0, Math.PI * 2); g.fill();
    g.fillStyle = C.navy; g.beginPath(); g.arc(0, 0, 9, 0, Math.PI * 2); g.fill();
    g.restore();
    // connecting bands
    g.strokeStyle = 'rgba(11,15,92,.55)'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(x + 92, y); g.lineTo(x + S - 92, y); g.moveTo(x, y + 92); g.lineTo(x, y + S - 92); g.stroke();
  }
  // grout
  g.strokeStyle = 'rgba(0,0,0,.08)'; g.lineWidth = 1;
  for (let k = 0; k <= 512; k += 32) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 512); g.moveTo(0, k); g.lineTo(512, k); g.stroke(); }
  return tex(c, { repeat: [repeat, repeat] });
}

function planks(base, vary, w = 512, h = 512, plankH = 32, repeat = [3, 3]) {
  const [c, g] = canvas(w, h);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let y = 0; y < h; y += plankH) {
    let x = -rnd() * 200;
    while (x < w) {
      const len = 140 + rnd() * 200;
      const l = (rnd() - 0.5) * vary;
      g.fillStyle = shade(base, l);
      g.fillRect(x, y, len, plankH);
      g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(x, y, 1.5, plankH);
      x += len;
    }
    g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(0, y, w, 1.5);
  }
  return tex(c, { repeat });
}
function shade(hex, l) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(v * (1 + l))));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
export const woodFloor = () => planks('#b98c5f', 0.22, 512, 512, 32, [4, 2]);
export const lightWood = () => planks('#dcc39c', 0.14, 512, 512, 28, [2, 4]);

export function tiles(base, grout, n = 8, repeat = [4, 2], vary = 0.08) {
  const [c, g] = canvas(512, 512);
  g.fillStyle = grout; g.fillRect(0, 0, 512, 512);
  const s = 512 / n;
  let seed = 3;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    g.fillStyle = shade(base, (rnd() - 0.5) * vary);
    g.fillRect(i * s + 1.5, j * s + 1.5, s - 3, s - 3);
  }
  return tex(c, { repeat });
}

// Round rug: navy field, gold rings and an eight-point star medallion.
export function rugRound() {
  const [c, g] = canvas(512, 512);
  g.fillStyle = '#efe6d3'; g.beginPath(); g.arc(256, 256, 255, 0, Math.PI * 2); g.fill();
  g.strokeStyle = C.navy; g.lineWidth = 16; g.beginPath(); g.arc(256, 256, 244, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = C.gold; g.lineWidth = 3; g.beginPath(); g.arc(256, 256, 228, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    g.fillStyle = C.navy; g.save(); g.translate(256 + Math.cos(a) * 214, 256 + Math.sin(a) * 214); g.rotate(a + Math.PI / 4); g.fillRect(-4, -4, 8, 8); g.restore();
  }
  return tex(c);
}
export function rugRect() {
  const [c, g] = canvas(512, 384);
  g.fillStyle = '#b5573a'; g.fillRect(0, 0, 512, 384);
  g.strokeStyle = '#f0dcc0'; g.lineWidth = 8; g.strokeRect(16, 16, 480, 352);
  g.lineWidth = 2; g.strokeRect(34, 34, 444, 316);
  g.fillStyle = '#f0dcc0';
  for (let x = 70; x < 470; x += 62) for (let y = 70; y < 340; y += 62) {
    g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-8, -8, 16, 16); g.restore();
  }
  g.fillStyle = C.navy; star8(g, 256, 192, 46); g.fill();
  g.fillStyle = '#f0dcc0'; star8(g, 256, 192, 24); g.fill();
  return tex(c);
}

// Flags: 'ma' Morocco, 'us', 'ie' Ireland, 'en' foundation, 'blue' neutral partner.
const flagCache = {};
export function flag(kind) {
  if (flagCache[kind]) return flagCache[kind];
  const [c, g] = canvas(240, 160);
  if (kind === 'ma') {
    g.fillStyle = '#c1272d'; g.fillRect(0, 0, 240, 160);
    g.strokeStyle = '#006233'; g.lineWidth = 7; g.beginPath();
    for (let i = 0; i <= 5; i++) {
      const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5;
      g.lineTo(120 + Math.cos(a) * 42, 82 + Math.sin(a) * 42);
    }
    g.closePath(); g.stroke();
  } else if (kind === 'us') {
    for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#b22234'; g.fillRect(0, (i * 160) / 13, 240, 160 / 13 + 1); }
    g.fillStyle = '#3c3b6e'; g.fillRect(0, 0, 100, 86);
    g.fillStyle = '#fff';
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { g.beginPath(); g.arc(9 + i * 16.4, 9 + j * 17, 3, 0, Math.PI * 2); g.fill(); }
  } else if (kind === 'ie') {
    g.fillStyle = '#169b62'; g.fillRect(0, 0, 80, 160);
    g.fillStyle = '#ffffff'; g.fillRect(80, 0, 80, 160);
    g.fillStyle = '#ff883e'; g.fillRect(160, 0, 80, 160);
  } else if (kind === 'en') {
    g.fillStyle = C.navy; g.fillRect(0, 0, 240, 160);
    g.strokeStyle = C.goldLight; g.lineWidth = 5; g.beginPath(); g.arc(120, 80, 52, 0, Math.PI * 2); g.stroke();
    g.fillStyle = C.goldLight; g.font = '700 46px Archivo, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('EN', 120, 83);
  } else {
    g.fillStyle = '#2a8fd6'; g.fillRect(0, 0, 240, 160);
    g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.arc(120, 80, 40, 0, Math.PI * 2); g.stroke();
  }
  return (flagCache[kind] = tex(c));
}

// Nameplate: two lines on white (partners) or gold (host / your seat). Returns { texture, draw(name, sub) }.
export function nameplate(name, sub, style = 'white') {
  const [c, g] = canvas(512, 128);
  const t = tex(c);
  const draw = (n, s) => {
    const gold = style === 'gold', navy = style === 'navy';
    g.fillStyle = gold ? '#d8b86d' : navy ? C.navy : '#fbf8f2';
    g.fillRect(0, 0, 512, 128);
    g.strokeStyle = gold ? '#8f6c2c' : navy ? C.goldLight : '#c9b48a'; g.lineWidth = 6; g.strokeRect(8, 8, 496, 112);
    g.fillStyle = navy ? '#ffffff' : C.navy; g.textAlign = 'center'; g.textBaseline = 'middle';
    let size = 46;
    g.font = `800 ${size}px Archivo, Arial, sans-serif`;
    const label = (n || '').toUpperCase();
    while (g.measureText(label).width > 460 && size > 20) { size -= 2; g.font = `800 ${size}px Archivo, Arial, sans-serif`; }
    g.fillText(label, 256, s ? 52 : 66);
    if (s) {
      g.font = '600 24px Archivo, Arial, sans-serif';
      g.fillStyle = navy ? C.goldLight : gold ? '#5a4318' : '#8a6a2f';
      g.fillText(s.toUpperCase(), 256, 94);
    }
    t.needsUpdate = true;
  };
  draw(name, sub);
  return { texture: t, draw };
}

export function whiteboard() {
  const [c, g] = canvas(768, 336);
  g.fillStyle = '#fbfbf9'; g.fillRect(0, 0, 768, 336);
  g.strokeStyle = '#b9bcc4'; g.lineWidth = 10; g.strokeRect(5, 5, 758, 326);
  g.textBaseline = 'middle';
  const words = [['EN', 'courage'], ['EN', 'able'], ['EN', 'vision'], ['EN', 'gage']];
  words.forEach(([a, b], i) => {
    const x = 50 + (i % 2) * 370, y = 100 + Math.floor(i / 2) * 120;
    g.font = '800 64px Archivo, Arial, sans-serif'; g.fillStyle = '#a8843f'; g.fillText(a, x, y);
    const w = g.measureText(a).width;
    g.font = '500 60px Archivo, Arial, sans-serif'; g.fillStyle = C.navy; g.fillText(b, x + w + 4, y);
  });
  g.strokeStyle = '#a8843f'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(50, 300); g.bezierCurveTo(250, 280, 450, 318, 700, 292); g.stroke();
  return tex(c);
}

export function banner(lines, sub) {
  const [c, g] = canvas(256, 600);
  g.fillStyle = C.navy; g.fillRect(0, 0, 256, 600);
  g.fillStyle = C.goldLight; g.fillRect(0, 0, 256, 10); g.fillRect(0, 590, 256, 10);
  g.textAlign = 'center'; g.fillStyle = '#fff';
  g.font = '800 46px Archivo, Arial, sans-serif';
  lines.forEach((l, i) => g.fillText(l.toUpperCase(), 128, 230 + i * 52));
  g.font = '600 20px Archivo, Arial, sans-serif'; g.fillStyle = C.goldLight;
  g.fillText(sub.toUpperCase(), 128, 470);
  g.strokeStyle = C.goldLight; g.lineWidth = 4; g.beginPath(); g.arc(128, 110, 46, 0, Math.PI * 2); g.stroke();
  g.font = '800 34px Archivo, Arial, sans-serif'; g.fillText('EN', 128, 122);
  return tex(c);
}

// Image textures (posters, seal); returned immediately, filled when loaded.
const loader = new THREE.TextureLoader();
export function image(url, onLoad) {
  const t = loader.load(url, onLoad);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = maxAniso;
  return t;
}

// Soft round shadow used under the floating plinth.
export function softShadow() {
  const [c, g] = canvas(256, 256);
  const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128);
  gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(0.6, 'rgba(0,0,0,.18)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  return tex(c, { srgb: false });
}

// Brass plaque on the plinth, like the label on an architect's model.
export function plaque(title, sub) {
  const [c, g] = canvas(1024, 128);
  const gr = g.createLinearGradient(0, 0, 0, 128);
  gr.addColorStop(0, '#e2c482'); gr.addColorStop(0.5, '#c9a457'); gr.addColorStop(1, '#a8843f');
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 128);
  g.strokeStyle = 'rgba(70,48,12,.55)'; g.lineWidth = 3; g.strokeRect(10, 10, 1004, 108);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1b1d52';
  g.font = '800 46px Archivo, Arial, sans-serif';
  g.fillText(title.toUpperCase().split('').join(String.fromCharCode(8202)), 512, 52);
  g.font = '600 20px Archivo, Arial, sans-serif'; g.fillStyle = '#3d2e12';
  g.fillText(sub.toUpperCase().split('').join(String.fromCharCode(8202)), 512, 94);
  return tex(c);
}

// Falling-water streaks for the fountain overflow (alpha map, scrolled at runtime).
export function streaks() {
  const [c, g] = canvas(128, 128);
  g.fillStyle = '#000'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 70; i++) {
    const x = Math.random() * 128, w = 1 + Math.random() * 2.5, l = 20 + Math.random() * 70, y = Math.random() * 128;
    const a = 0.25 + Math.random() * 0.6;
    const gr = g.createLinearGradient(0, y, 0, y + l);
    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(x, y, w, l); g.fillRect(x, y - 128, w, l);
  }
  const t = tex(c, { srgb: false, repeat: [5, 1] });
  return t;
}

