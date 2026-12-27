import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ontleedPagina, links, voegSamen, codesIn } from '../scripts/nvwa.mjs';
import { zoekTerugroep, isOud, raakt, keur } from '../src/terugroep.js';
import { STANDAARD } from '../src/settings.js';

const URL1 = 'https://www.nvwa.nl/actueel/nieuws/2026/12/23/veiligheidswaarschuwing-calve-pindakaas';
const pagina = (titel, intro, lijst, over = 'levensmiddelen en diervoeders') => `<h1 class="x" lang="nl">Veiligheidswaarschuwing ${titel}</h1><main id="main-content"><div class="meta-data"><span>Nieuwsbericht</span><span>23-12-2026 | 08:44</span></div><div class="intro"><p>${intro}</p>\n<p><a href="https://x">Bekijk de waarschuwing<svg><path d="M1 8711200431571"/></svg></a></p></div><h2>Om welk product gaat het?</h2>${lijst}<p>Wilt u op de hoogte blijven van veiligheidswaarschuwingen over ${over}? Meld u aan</p></main>`;

test('een waarschuwing wordt gelezen met titel, datum, uitleg en streepjescode', () => {
  const w = ontleedPagina(pagina('Calv&eacute; pindakaas', 'Eet de pindakaas niet.', '<ul><li>Streepjescode: 8711200431571</li><li>Batchnummer: L610700A69</li></ul>'), URL1);
  assert.deepEqual(w, { url: URL1, datum: '2026-12-23', titel: 'Calvé pindakaas', tekst: 'Eet de pindakaas niet.', codes: ['8711200431571'] });
});
test('bij een update telt de hele toelichting mee', () =>
  assert.equal(ontleedPagina(pagina('Reep', 'Update 17-12: datum gewijzigd.</p><p>Bevat\u2060 melk.', ''), URL1).tekst, 'Update 17-12: datum gewijzigd. Bevat melk.'));
test('streepjescodes: alle vormen die de NVWA gebruikt', () => {
  assert.deepEqual(codesIn('EAN: 8711521160525, 8711521160501 en 8711521160518'), ['8711521160525', '8711521160501', '8711521160518']);
  assert.deepEqual(codesIn('Streepjescode (EAN): 08716739197561'), ['8716739197561']);
  assert.deepEqual(codesIn('Streepjescode: 837328000029'), ['0837328000029']);
  assert.deepEqual(codesIn('8721249779589 (losse reep)'), ['8721249779589']);
  assert.deepEqual(codesIn('Bel 0800-0488 of 030 1234567. Batch 12345678901'), []);
});
test('spullen die geen eten zijn vallen af, bij twijfel blijft het staan', () => {
  assert.equal(ontleedPagina(pagina('Handwarmer', 'x', '', 'consumentenartikelen'), URL1), null);
  assert.ok(ontleedPagina(pagina('Pesto', 'x', '', 'iets anders'), URL1));
});
test('een pagina zonder titel of tekst is een fout en geen lege waarschuwing', () => assert.throws(() => ontleedPagina('<html></html>', URL1)));
test('links uit een sitemap', () => assert.deepEqual(links(`<loc>${URL1}</loc><loc>https://www.nvwa.nl/actueel/nieuws/2026/12/23/iets-anders</loc><loc>https://kwaad.nl/actueel/nieuws/2026/12/23/veiligheidswaarschuwing-x</loc>`), [URL1]));
test('samenvoegen gooit nooit iets weg en zet de nieuwste voorop', () => {
  const a = { url: 'a', datum: '2026-10-01', titel: 'A' }, b = { url: 'b', datum: '2026-12-01', titel: 'B' };
  assert.deepEqual(voegSamen([a], [b, { ...a, titel: 'A2' }]).map((x) => x.titel), ['B', 'A2']);
});

const lijst = [
  { url: 'u1', datum: '2026-12-23', titel: 'Calvé pindakaas 650 gram', tekst: 'Afwijkende smaak.', codes: ['8711200431571'] },
  { url: 'u2', datum: '2026-10-24', titel: 'AH Pokebowl sticky tempeh (allergenen)', tekst: 'Albert Heijn waarschuwt. Het product bevat ei.', codes: [] },
  { url: 'u3', datum: '2026-10-02', titel: 'Biologische brie van PLUS', tekst: 'Listeria.', codes: ['2398141000000'] },
  { url: 'u4', datum: '2026-10-02', titel: 'Reep', tekst: 'Bevat melk.', codes: ['0837328000029'] },
];
test('zelfde streepjescode is raak, ook als UPC van 12 cijfers', () => {
  assert.deepEqual(zoekTerugroep(lijst, '8711200431571').map((x) => [x.url, x.zeker]), [['u1', true]]);
  assert.deepEqual(zoekTerugroep(lijst, '837328000029').map((x) => x.url), ['u4']);
  assert.deepEqual(zoekTerugroep(lijst, '3017620422003', { product_name: 'Nutella' }), []);
});
test('winkelcode met gewicht of prijs erin is mogelijk raak', () =>
  assert.deepEqual(zoekTerugroep(lijst, '2398141004572').map((x) => [x.url, x.zeker]), [['u3', false]]));
test('zonder streepjescode in de waarschuwing telt de naam als mogelijk', () => {
  assert.deepEqual(zoekTerugroep(lijst, '8718907000001', { product_name: 'Pokebowl sticky tempeh', brands: 'AH' }).map((x) => [x.url, x.zeker]), [['u2', false]]);
  assert.deepEqual(zoekTerugroep(lijst, '8718907000001', { product_name: 'Tempeh naturel', brands: 'AH' }), []);
});
test('waarschuwing noemt een gekozen allergeen', () => {
  assert.deepEqual(raakt(lijst[3], STANDAARD), ['Melk']); assert.deepEqual(raakt(lijst[1], STANDAARD), ['Soja']);
});
test('een lijst die een week niet is bijgewerkt is oud, en een lijst zonder datum ook', () => {
  const nu = Date.parse('2026-12-28');
  assert.equal(isOud({ opgehaald: '2026-12-25' }, nu), false); assert.equal(isOud({ opgehaald: '2026-12-15' }, nu), true); assert.equal(isOud({}, nu), true);
});
test('een kapot bestand wordt geweigerd', () => { for (const x of [null, {}, { opgehaald: '2026-12-01', items: [] }, []]) assert.throws(() => keur(x)); });
test('het bestand in de repo klopt', () => {
  const d = keur(JSON.parse(readFileSync('data/terugroep.json', 'utf8')));
  assert.ok(d.items.length > 50);
  for (const w of d.items) { assert.match(w.url, /^https:\/\/www\.nvwa\.nl\/actueel\/nieuws\//); assert.match(w.datum, /^20\d\d-\d\d-\d\d$/); assert.ok(w.titel); assert.ok(w.codes.every((c) => /^\d{8}$|^\d{13}$/.test(c))); }
});
