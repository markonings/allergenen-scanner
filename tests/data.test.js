import { test } from 'node:test';
import assert from 'node:assert/strict';
import { beoordeel } from '../src/check.js';
import { STANDAARD, lees, bewaar, samenvatting, isGelezen, zetGelezen } from '../src/settings.js';
import { toevoegLink, geldigeCode, haalProduct, winkelcode, zoekLink } from '../src/api.js';

const winkel = (v) => { const m = new Map(v ? [['allergenen-v1', v]] : []); return { getItem: k => m.get(k) ?? null, setItem: (k, x) => m.set(k, x) }; };
const antwoord = (status, json) => async () => ({ ok: status < 400, status, json: async () => json });

test('instellingen: bewaren en teruglezen', () => {
  const w = winkel(), i = { keuzes: { ei: 'ja', melk: 'nee' }, sporen: 'rood', eigen: 'kiwi' };
  bewaar(i, w); const r = lees(w);
  assert.equal(r.keuzes.ei, 'ja'); assert.equal(r.keuzes.melk, 'nee'); assert.equal(r.sporen, 'rood'); assert.equal(r.eigen, 'kiwi');
});
test('kapotte of onbekende opslag valt terug op de standaard', () => {
  assert.deepEqual(lees(winkel('{kapot')), STANDAARD);
  assert.deepEqual(lees(winkel('null')), STANDAARD);
  assert.deepEqual(lees({ getItem() { throw new Error('geblokkeerd'); } }), STANDAARD);
  assert.equal(lees(winkel('{"keuzes":{"melk":"raar"},"sporen":"uit"}')).keuzes.melk, 'ja');
});
test('mislukt bewaren wordt gemeld', () => assert.equal(bewaar(STANDAARD, { setItem() { throw new Error('vol'); } }), false));
test('samenvatting noemt de keuzes', () => {
  assert.deepEqual(samenvatting({ keuzes: { melk: 'ja', linzen: 'onzeker' }, sporen: 'letop', eigen: 'kiwi' }), { ja: ['Melk', 'kiwi'], onzeker: ['Linzen'] });
});
test('controlecijfer', () => {
  for (const c of ['3017620422003', '20003166', '036000291452', '3017 6204 22003']) assert.ok(geldigeCode(c), c);
  for (const c of ['3017620422004', '123', '', 'abc', '30176204220035']) assert.equal(geldigeCode(c), null, c);
});
test('gevonden product', async () => assert.equal((await haalProduct('1', { haal: antwoord(200, { status: 1, product: { product_name: 'X' } }) })).product_name, 'X'));
test('niet gevonden is null', async () => {
  assert.equal(await haalProduct('1', { haal: antwoord(404, { status: 0 }) }), null);
  assert.equal(await haalProduct('1', { haal: antwoord(200, { status: 0 }) }), null);
});
test('storing en geen verbinding zijn fouten, geen oordeel', async () => {
  await assert.rejects(haalProduct('1', { haal: antwoord(503, {}) }), /storing/i);
  await assert.rejects(haalProduct('1', { haal: antwoord(429, {}) }), /druk/i);
  await assert.rejects(haalProduct('1', { haal: antwoord(404, {}) }), /storing/i);
  await assert.rejects(haalProduct('1', { haal: async () => { throw new TypeError('x'); } }), /verbinding/i);
});
test('winkelcodes zijn niet uniek', () => {
  for (const c of ['2000000000008', '0200000000004', '200000000004']) assert.equal(winkelcode(c), 'eigen', c);
  assert.equal(winkelcode('20003166'), 'controleer');
  assert.equal(winkelcode('3017620422003'), null);
});
test('zoeklink gebruikt naam en merk, anders het nummer', () => {
  assert.equal(zoekLink('871', { product_name: 'Drop & co', brands: 'X' }), 'https://www.google.com/search?q=X%20Drop%20%26%20co%20ingredi%C3%ABnten');
  assert.equal(zoekLink('871', null), 'https://www.google.com/search?q=871%20ingredi%C3%ABnten');
});
test('champignons zijn geen pijnboompitten', () => {
  const { niveau } = beoordeel({ ingredients_text: 'champignons, water, zout' }, { keuzes: { pijnboompit: 'ja' }, sporen: 'letop', eigen: '' });
  assert.equal(niveau, 'niets');
});
test('de waarschuwing blijft komen tot die is bevestigd, ook als opslag niet werkt', () => {
  const w = winkel(), stuk = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  assert.equal(isGelezen(w), false); zetGelezen(w); assert.equal(isGelezen(w), true);
  zetGelezen(stuk); assert.equal(isGelezen(stuk), false);
});
test('toevoegen kan alleen bij een echte streepjescode, niet bij winkelcodes', () => {
  assert.equal(toevoegLink('8711111111119'), 'https://world.openfoodfacts.org/cgi/product.pl?code=8711111111119');
  for (const c of ['2012345000006', '0212345000008']) assert.equal(toevoegLink(c), null, c);
});
