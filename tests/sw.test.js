import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { maakSw, BESTANDEN } from '../scripts/sw.mjs';

test('sw.js hoort bij de huidige bestanden (anders: npm run sw)', () => assert.equal(readFileSync('sw.js', 'utf8'), maakSw()));
// Adressen die met / beginnen (meten.js, cookies.html) horen bij de hoofdsite. Zonder internet werkt de app zonder.
test('alle bestanden die de app laadt zijn offline beschikbaar', () => {
  for (const f of readdirSync('src')) assert.ok(BESTANDEN.includes(`src/${f}`), f);
  const html = readFileSync('index.html', 'utf8');
  for (const [, f] of html.matchAll(/(?:href|src)="([^"#:/][^"#:]*\.\w+)"/g)) assert.ok(BESTANDEN.includes(f), f);
  for (const { src } of JSON.parse(readFileSync('manifest.webmanifest', 'utf8')).icons) assert.ok(BESTANDEN.includes(src), src);
});
