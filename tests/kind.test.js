import { test } from 'node:test';
import assert from 'node:assert/strict';
import { beoordeel } from '../src/check.js';
import { STANDAARD, lees, naarCode, vanCode } from '../src/settings.js';
import { kaart, TALEN } from '../src/card.js';

const inst = (soort, sporen = 'rood') => ({ ...STANDAARD, sporen, soort });
const spoor = { ingredients_text_nl: 'suiker, water. Kan sporen van melk bevatten.' }, melk = { ingredients_text_nl: 'suiker, melkpoeder' };

test('intolerantie maakt alleen sporen milder, nooit een ingrediënt', () => {
  assert.equal(beoordeel(spoor, inst({})).niveau, 'rood');
  assert.equal(beoordeel(spoor, inst({ melk: 'intolerantie' })).niveau, 'letop');
  assert.equal(beoordeel(spoor, inst({ soja: 'intolerantie' })).niveau, 'rood');
  const r = beoordeel(melk, inst({ melk: 'intolerantie' }));
  assert.equal(r.niveau, 'rood'); assert.equal(r.treffers[0].intolerantie, true);
});
test('oude instellingen gelden als allergie; onzin wordt genegeerd', () => {
  const op = (o) => ({ getItem: () => JSON.stringify(o) });
  assert.deepEqual(lees(op({ keuzes: { melk: 'ja' } })).soort, {});
  assert.deepEqual(lees(op({ soort: { melk: 'intolerantie', soja: 'x', bestaatniet: 'intolerantie' } })).soort, { melk: 'intolerantie' });
});
test('de code neemt het soort mee en oude codes blijven werken', () => {
  const i = inst({ melk: 'intolerantie', pinda: 'intolerantie' });
  assert.deepEqual(vanCode(naarCode(i)), i);
  assert.match(naarCode(STANDAARD), /^AS1;/); assert.deepEqual(vanCode(naarCode(STANDAARD)).soort, {});
  assert.equal(vanCode(naarCode(i).replace('melk,pinda', 'melk')), null);
});
test('kaart: allergie voorop, intolerantie erbij vermeld in elke taal', () => {
  for (const { code } of TALEN) {
    const k = kaart(inst({ melk: 'intolerantie' }), code);
    assert.deepEqual(k.ja.map((x) => x.id), ['soja', 'erwt', 'melk']);
    assert.ok(k.ja[2].soort.length > 2 && !k.ja[0].soort, code);
    const alleen = kaart({ ...inst({ melk: 'intolerantie' }), keuzes: { melk: 'ja' } }, code);
    assert.notEqual(alleen.kop, k.kop); assert.equal(alleen.ja[0].soort, '');
    assert.notEqual(alleen.sporen, k.sporen, code);
  }
});
