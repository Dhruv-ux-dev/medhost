// Builds dist/index.html: one self-contained file with compiled Tailwind CSS and the
// QR library inlined, so the page works without the Tailwind/jsDelivr CDNs.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const src = readFileSync('src/index.html', 'utf8');
const css = execFileSync('npx', ['tailwindcss', '-c', 'tailwind.config.js', '-i', 'tailwind.input.css', '--minify'], { encoding: 'utf8' });
const qrLib = readFileSync('node_modules/qrcode-generator/qrcode.js', 'utf8');

let out = src
  .replace(/\s*<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>/, '')
  .replace(/\s*<script>\s*tailwind\.config = [\s\S]*?<\/script>/, `\n  <style>${css}</style>`)
  .replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/qrcode-generator@1\.4\.4\/qrcode\.js" defer><\/script>/,
    () => `<script>/* qrcode-generator 1.4.4 (MIT, Kazuhiko Arase) */\n${qrLib.replace(/<\/script/gi, '<\\/script')}</script>`);

if (out.includes('cdn.tailwindcss.com') || out.includes('cdn.jsdelivr.net')) throw new Error('CDN tag not replaced');
mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', out);
console.log(`dist/index.html written (${(out.length / 1024).toFixed(1)} KB)`);
