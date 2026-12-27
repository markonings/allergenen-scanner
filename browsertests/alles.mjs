// Draait alle browsertests tegelijk tegen een lokale server. Gebruik: npm run browser (vereist Playwright met Chromium).
// Recepten van andere sites staan niet in deze repo; ze worden eenmalig opgehaald naar browsertests/uit (niet in git).
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';

const hier = fileURLToPath(new URL('.', import.meta.url)), uit = `${hier}uit/`, wortel = fileURLToPath(new URL('../', import.meta.url));
const TESTS = ['flow', 'card', 'add', 'lab', 'not', 'dish', 'off', 'e2e', 'vast'];
mkdirSync(uit, { recursive: true });

async function haal(naam, url) {
  if (existsSync(uit + naam)) return;
  const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  const tekst = await r.text(); JSON.parse(tekst); writeFileSync(uit + naam, tekst);
}
const letters = [...'abcdefghijklmnopqrstuvwxyz'];
await Promise.all([haal('recepten.json', 'https://www.lekkeremaaltijd.nl/api/recepten.json'),
  ...Array.from({ length: 5 }, async () => { for (let l; (l = letters.shift());) await haal(`l-${l}.json`, `https://www.themealdb.com/api/json/v1/1/search.php?f=${l}`); })]);
if (!existsSync(`${uit}camera.y4m`)) writeFileSync(`${uit}camera.y4m`, gunzipSync(readFileSync(`${hier}camera.y4m.gz`)));

const server = spawn('python3', ['-m', 'http.server', '8766', '-d', wortel], { stdio: 'ignore' });
let gestopt = false; server.on('exit', () => { gestopt = true; });
await new Promise((r) => setTimeout(r, 1000));
if (gestopt) { console.log('Poort 8766 is al in gebruik.'); process.exit(1); }
const goed = await Promise.all(TESTS.map((t) => new Promise((klaar) => {
  let tekst = ''; const p = spawn('node', [`${hier}${t}.cjs`], { cwd: uit, timeout: 60000 });
  p.stdout.on('data', (d) => { tekst += d; }); p.stderr.on('data', (d) => { tekst += d; });
  p.on('close', (code) => { console.log(`${t}: ${code === 0 ? 'geslaagd' : 'FOUT'}`); if (code !== 0) console.log(tekst.slice(-1500)); klaar(code === 0); });
})));
server.kill();
process.exit(goed.every(Boolean) ? 0 : 1);
