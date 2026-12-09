// Build: bundle JS (IIFE, works from file:// too), minify CSS, copy fonts + public assets into dist/.
import * as esbuild from 'esbuild';
import { cp, mkdir, copyFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const watch = process.argv.includes('--watch');

const FONTS = [
  'node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',
  'node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2',
  'node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2',
];

async function copyStatic() {
  await mkdir(join(dist, 'assets/fonts'), { recursive: true });
  for (const f of FONTS) await copyFile(join(root, f), join(dist, 'assets/fonts', f.split('/').pop()));
  await cp(join(root, 'public'), dist, { recursive: true });
  await copyFile(join(root, 'src/index.html'), join(dist, 'index.html'));
}

if (existsSync(join(dist, 'assets'))) await rm(join(dist, 'assets'), { recursive: true });
await copyStatic();

const js = {
  entryPoints: [join(root, 'src/main.js')], bundle: true, format: 'iife', target: ['es2020'],
  minify: !watch, sourcemap: watch, outfile: join(dist, 'assets/app.js'), loader: { '.json': 'json' },
  legalComments: 'none', logLevel: 'info',
};
const css = {
  entryPoints: [join(root, 'src/styles.css')], bundle: false, minify: !watch, outfile: join(dist, 'assets/app.css'),
  loader: { '.woff2': 'file' }, logLevel: 'info',
};

if (watch) {
  const a = await esbuild.context(js), b = await esbuild.context(css);
  await Promise.all([a.watch(), b.watch()]);
  console.log('watching src/ … (index.html and public/ are copied on start)');
} else {
  await Promise.all([esbuild.build(js), esbuild.build(css)]);
}
