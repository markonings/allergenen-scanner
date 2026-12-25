import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALLERGENEN } from '../src/rules.js';
import { STANDAARD } from '../src/settings.js';
import { TALEN, kaart, platteTekst, vertaalLink } from '../src/card.js';

const alles = (k) => ({ keuzes: Object.fromEntries(ALLERGENEN.map((a) => [a.id, k])), sporen: 'letop', eigen: '' });
const SCHRIFT = { bg: 'Cyrillic', uk: 'Cyrillic', ru: 'Cyrillic', el: 'Greek', ar: 'Arabic', zh: 'Han', ja: 'Han}\\p{Script=Hiragana}\\p{Script=Katakana', ko: 'Hangul', th: 'Thai', hi: 'Devanagari' };

test('elke taal vertaalt elk allergeen en elke zin, zonder dubbele namen', () => {
  assert.equal(TALEN.length, 31);
  for (const { code } of TALEN) {
    const k = kaart(alles('ja'), code);
    assert.deepEqual(k.ja.map((x) => x.id), ALLERGENEN.map((a) => a.id), code);
    assert.ok(k.ja.every((x) => x.naam.trim()), code);
    assert.equal(new Set(k.ja.map((x) => x.naam)).size, ALLERGENEN.length, code);
    for (const z of ['kop', 'intro', 'check', 'sporen', 'slot']) assert.ok(k[z].length > 1, `${code} ${z}`);
  }
});
test('elke taal staat in het juiste schrift', () => {
  for (const { code } of TALEN) {
    const rx = new RegExp(`[\\p{Script=${SCHRIFT[code] || 'Latin'}}]`, 'u');
    for (const x of kaart(alles('ja'), code).ja) assert.match(x.naam, rx, `${code} ${x.id}`);
  }
});
test('E-nummers staan in elke taal bij het juiste allergeen', () => {
  for (const { code } of TALEN) for (const [id, e] of [['johannes', 'E410'], ['guar', 'E412'], ['tara', 'E417'], ['arabisch', 'E414']]) assert.ok(kaart(alles('ja'), code).ja.find((x) => x.id === id).naam.includes(e), `${code} ${id}`);
});
test('beginstand: vaste keuzes voorop, niet zeker apart en uit te zetten', () => {
  const k = kaart(STANDAARD, 'en');
  assert.deepEqual(k.ja.map((x) => x.naam), ['milk', 'soy', 'peas']);
  assert.match(k.ja[0].ook, /Lactose-free/);
  assert.equal(k.onzeker.length, 11); assert.ok(k.vraag);
  const zonder = kaart(STANDAARD, 'en', { onzeker: false });
  assert.deepEqual(zonder.onzeker, []); assert.equal(zonder.vraag, '');
});
test('sporen volgt de instelling', () => {
  assert.match(kaart(STANDAARD, 'en').sporen, /tell us/);
  assert.match(kaart({ ...STANDAARD, sporen: 'rood' }, 'en').sporen, /not allowed/);
});
test('eigen ingrediënten staan erop en worden als onvertaald gemeld', () => {
  const i = { ...STANDAARD, eigen: 'kaneel, x, maanzaad' };
  assert.deepEqual(kaart(i, 'en').onvertaald, ['kaneel', 'maanzaad']);
  assert.ok(kaart(i, 'en').ja.some((x) => x.naam === 'maanzaad'));
  assert.deepEqual(kaart(i, 'nl').onvertaald, []);
});
test('alleen niet zeker: geen lege lijst met "mag niet"', () => {
  const i = alles('nee'); i.keuzes.melk = 'onzeker';
  const k = kaart(i, 'en');
  assert.equal(k.intro, ''); assert.equal(k.sporen, ''); assert.equal(k.onzeker[0].naam, 'milk');
  assert.equal(kaart(alles('nee'), 'en').leeg, true);
  assert.equal(kaart(i, 'en', { onzeker: false }).leeg, true);
});
test('onbekende taalcode valt terug op Nederlands; vertaallink bevat de Engelse tekst', () => {
  assert.equal(kaart(STANDAARD, 'xx').code, 'nl');
  assert.match(platteTekst(kaart(STANDAARD, 'en')), /milk[\s\S]*soy[\s\S]*peas/);
  const u = new URL(vertaalLink(STANDAARD));
  assert.equal(u.host, 'translate.google.com'); assert.match(u.searchParams.get('text'), /peas/);
});
