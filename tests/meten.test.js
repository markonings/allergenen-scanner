import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

test('metingen bevatten alleen een vaste naam, nooit gegevens van de gebruiker', () => {
  const namen = [];
  for (const f of readdirSync('src')) {
    const js = readFileSync(`src/${f}`, 'utf8').replace("const meet = (naam) => window.meet?.(naam);", '');
    assert.doesNotMatch(js, /window\.meet|dataLayer|gtag/, f);
    for (const [, inhoud] of js.matchAll(/\bmeet\(([^)]*)\)/g)) { assert.match(inhoud, /^'[a-z_]+'$/, `${f}: ${inhoud}`); namen.push(inhoud.slice(1, -1)); }
  }
  assert.deepEqual(namen.sort(), ['etiket_gecontroleerd', 'gerecht_bekeken', 'keukenkaart_geopend', 'product_gecontroleerd', 'recept_bekeken']);
});
test('de CSP laat geen andere trackers toe dan Google Analytics', () => {
  const csp = readFileSync('index.html', 'utf8').match(/Content-Security-Policy" content="([^"]+)"/)[1];
  assert.match(csp, /script-src 'self' 'wasm-unsafe-eval' https:\/\/www\.googletagmanager\.com;/);
  assert.doesNotMatch(csp, /unsafe-inline|'unsafe-eval'|doubleclick|facebook/);
});
