// Maakt sw.js: de lijst met bestanden voor offline gebruik, elk met een controlegetal. Draai "npm run sw" na elke wijziging.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const wortel = new URL('../', import.meta.url);
const map = (m) => readdirSync(new URL(`${m}/`, wortel)).sort().map((f) => `${m}/${f}`);
export const BESTANDEN = ['index.html', 'style.css', 'manifest.webmanifest', 'icon.svg', 'icon-512.png', 'apple-touch-icon.png',
  ...map('src'), ...map('fonts').filter((f) => f.endsWith('.woff2')), 'vendor/zxing/zxing-reader.js', 'vendor/zxing/zxing_reader.wasm'];

export function maakSw() {
  const som = (d) => createHash('sha256').update(d).digest('hex');
  const lijst = Object.fromEntries(BESTANDEN.map((f) => [f, som(readFileSync(new URL(f, wortel)))]));
  const sjabloon = readFileSync(new URL('scripts/sw.sjabloon.js', wortel), 'utf8');
  return sjabloon.replace('__VERSIE__', som(JSON.stringify(lijst) + sjabloon).slice(0, 12)).replace('__BESTANDEN__', JSON.stringify(lijst, null, 2));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(new URL('sw.js', wortel), maakSw());
