#!/usr/bin/env node
/* Bundles Nook Travel into a single self-contained page for a claude.ai artifact.
 * Usage: node tools/build-artifact.js [out.html]   (default: dist/nook-travel.html) */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

const css = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map((m) => read(m[1])).join('\n');
const scripts = [...html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)].map((m) => (m[1] ? read(m[1]) : m[2]));
const body = html.match(/<body>([\s\S]*?)\n\s*<script/)[1].trim();
const head = html.match(/<title>[\s\S]*?<\/title>/)[0];
const fonts = [...html.matchAll(/<link rel="preconnect"[^>]*>|<link href="https:\/\/fonts\.googleapis\.com[^>]*>/g)].map((m) => m[0]).join('\n');

const safe = (js) => js.replace(/<\/script/gi, '<\\/script');
const out = `${head}
${fonts}
<style>
${css}
</style>
${body}
${scripts.map((s) => `<script>\n${safe(s)}\n</script>`).join('\n')}
`;
const dest = process.argv[2] || path.join(root, 'dist', 'nook-travel.html');
fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.writeFileSync(dest, out);
console.log(`Wrote ${dest} (${(out.length / 1024).toFixed(1)} KB, ${scripts.length} scripts)`);
