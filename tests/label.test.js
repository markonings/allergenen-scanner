import { test } from 'node:test';
import assert from 'node:assert/strict';
import { beoordeel, vanEtiket, vindplaatsen } from '../src/check.js';
import { STANDAARD, naarCode, vanCode } from '../src/settings.js';
import { ALLERGENEN } from '../src/rules.js';

const etiket = (t) => beoordeel(vanEtiket(t), STANDAARD);
const gemarkeerd = (t, inst = STANDAARD) => vindplaatsen(t, inst).map(([a, b]) => t.slice(a, b));

test('etikettekst: afgebroken woorden worden herkend', () => {
  assert.equal(etiket('Ingrediënten: suiker, mager mel-\nkpoeder, zout').niveau, 'rood');
  assert.equal(etiket('suiker, so-\n  jalecithine').niveau, 'rood');
  assert.equal(etiket('suiker, plantaardig\neiwit').niveau, 'letop');
});
test('etikettekst: sporen, niets en onleesbaar', () => {
  assert.equal(etiket('suiker, zout.\nKan sporen van melk bevatten.').niveau, 'letop');
  assert.equal(etiket('Kan melk bevatten\nsuiker, sojameel').niveau, 'rood');
  assert.equal(etiket('tomaten, water, zout').niveau, 'niets');
  assert.equal(etiket('xq zzk').niveau, 'onbekend');
  assert.equal(etiket('  ').niveau, 'onbekend');
});
test('markeren: het juiste stuk van de oorspronkelijke tekst', () => {
  assert.deepEqual(gemarkeerd('Suiker, cacaoboter, magere MELKPOEDER, caseïne, zout'), ['MELKPOEDER', 'caseïne']);
  assert.deepEqual(gemarkeerd('cocoa butter, Süßmolkenpulver, Erbsenprotein'), ['Süßmolkenpulver', 'Erbsenprotein']);
  assert.deepEqual(gemarkeerd('zout (geen pinda), kikkererwten'), ['kikkererwten']);
  assert.deepEqual(gemarkeerd('emulgator: lecithine, zonnebloemlecithine'), ['lecithine']);
  assert.deepEqual(gemarkeerd('water, zout'), []);
  assert.deepEqual(gemarkeerd('water, kiwi', { keuzes: {}, sporen: 'letop', eigen: 'kiwi' }), ['kiwi']);
});
test('instellingencode: heen en terug', () => {
  const i = { keuzes: { ...STANDAARD.keuzes, ei: 'ja', melk: 'nee' }, sporen: 'rood', eigen: 'kiwi, crème|é', soort: {} };
  assert.deepEqual(vanCode(naarCode(i)), i);
  assert.deepEqual(vanCode(`Hier: \n ${naarCode(STANDAARD)} \n`), STANDAARD);
});
test('kapotte, afgekapte of onbekende code wordt geweigerd', () => {
  const c = naarCode(STANDAARD);
  for (const x of ['', 'hallo', c.slice(0, -3), c.slice(0, 40), c.replace('soja', 'soia'), c.replace('melk,', '')]) assert.equal(vanCode(x), null, x);
});
test('elk allergeen komt mee in de code', () => {
  const alles = { keuzes: Object.fromEntries(ALLERGENEN.map((a, n) => [a.id, n % 2 ? 'ja' : 'onzeker'])), sporen: 'letop', eigen: '', soort: {} };
  assert.deepEqual(vanCode(naarCode(alles)), alles);
});
