import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STANDAARD } from '../src/settings.js';
import { leesVast, bewaarVast, maakVast, vergelijk, voegToe, haalWeg, MAX_VAST } from '../src/vast.js';

const kast = (begin) => { const m = new Map(begin ? [['allergenen-vast-1', begin]] : []); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
const p = (tekst, extra = {}) => ({ product_name: 'Koekjes', brands: 'Merk', ingredients_text_nl: tekst, known_ingredients_n: 9, unknown_ingredients_n: 0, ...extra });
const CODE = '3017620422003';

test('een vast product bewaart geen ingrediënten, alleen naam, vingerafdruk en uitslag', () => {
  const v = maakVast(CODE, p('bloem, water, suiker'), STANDAARD);
  assert.equal(v.code, CODE); assert.equal(v.naam, 'Koekjes'); assert.equal(v.niveau, 'niets');
  assert.doesNotMatch(JSON.stringify(v), /bloem|suiker/);
});
test('hetzelfde recept is ongewijzigd, ook met andere hoofdletters, spaties en streepjes van de database', () => {
  const v = maakVast(CODE, p('Bloem, water, suiker'), STANDAARD);
  assert.equal(vergelijk(v, p('bloem,  _water_, SUIKER'), STANDAARD).soort, 'zelfde');
});
test('een nieuw ingrediënt is een wijziging en noemt wat erbij kwam', () => {
  const v = maakVast(CODE, p('bloem, water, suiker'), STANDAARD), r = vergelijk(v, p('bloem, water, suiker, weipoeder'), STANDAARD);
  assert.equal(r.soort, 'recept'); assert.equal(r.niveau, 'rood'); assert.deepEqual(r.nieuw, ['Melk']);
});
test('een wijziging in alleen allergenen of sporen telt ook', () => {
  const v = maakVast(CODE, p('bloem, water, suiker'), STANDAARD);
  assert.equal(vergelijk(v, p('bloem, water, suiker', { traces_tags: ['en:milk'] }), STANDAARD).soort, 'recept');
});
test('andere instellingen geven een andere uitslag, geen ander recept', () => {
  const v = maakVast(CODE, p('bloem, water, suiker, ei'), STANDAARD);
  const r = vergelijk(v, p('bloem, water, suiker, ei'), { ...STANDAARD, keuzes: { ...STANDAARD.keuzes, ei: 'ja' } });
  assert.equal(r.soort, 'uitslag'); assert.deepEqual(r.nieuw, ['Ei']);
});
test('een product dat uit de database verdween is weg, nooit ongewijzigd', () =>
  assert.equal(vergelijk(maakVast(CODE, p('bloem, water'), STANDAARD), null, STANDAARD).soort, 'weg'));
test('bewaren, dubbel toevoegen en weghalen', () => {
  const k = kast(), v = maakVast(CODE, p('bloem, water'), STANDAARD);
  assert.ok(bewaarVast(voegToe(voegToe([], v), { ...v, naam: 'Nieuw' }), k));
  assert.deepEqual(leesVast(k).map((x) => x.naam), ['Nieuw']);
  assert.deepEqual(haalWeg(leesVast(k), CODE), []);
});
test('kapotte opslag en een volle lijst', () => {
  assert.deepEqual(leesVast(kast('{kapot')), []); assert.deepEqual(leesVast(kast('{"a":1}')), []);
  assert.deepEqual(leesVast(kast('[{"code":"<b>"},null,{"code":"3017620422003"}]')).map((x) => x.code), [CODE]);
  const vol = Array.from({ length: MAX_VAST }, (_, i) => ({ code: String(i) }));
  assert.equal(voegToe(vol, { code: 'x' }), null);
});
