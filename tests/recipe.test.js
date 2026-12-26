import { test } from 'node:test';
import assert from 'node:assert/strict';
import { INGREDIENTEN, RECEPTEN, MOMENTEN } from '../src/recipes.js';
import { zoekRecepten } from '../src/recipe.js';
import { zoekAllergenen } from '../src/check.js';
import { ALLERGENEN } from '../src/rules.js';
import { STANDAARD } from '../src/settings.js';

const met = (keuzes, eigen = '') => ({ ...STANDAARD, keuzes: { ...STANDAARD.keuzes, ...keuzes }, eigen });
const alle = (inst) => MOMENTEN.flatMap((m) => zoekRecepten(inst, m.id).past);

test('lijsten kloppen: bestaande allergenen en ingrediënten, geen dubbele recepten', () => {
  const ids = new Set(ALLERGENEN.map((a) => a.id));
  for (const i of Object.values(INGREDIENTEN)) for (const a of [...i.bevat, ...i.check]) assert.ok(ids.has(a), `${i.id}: ${a}`);
  for (const r of RECEPTEN) {
    assert.ok(MOMENTEN.some((m) => m.id === r.moment), r.naam); assert.ok(r.minuten > 0 && r.stappen.length > 1, r.naam);
    for (const { hoeveel, opties } of r.ingredienten) { assert.match(hoeveel, /^\d/, r.naam); for (const o of opties) assert.ok(INGREDIENTEN[o], `${r.naam}: ${o}`); }
  }
  assert.equal(new Set(RECEPTEN.map((r) => r.id)).size, RECEPTEN.length);
  const gebruikt = new Set(RECEPTEN.flatMap((r) => r.ingredienten.flatMap((i) => i.opties)));
  assert.deepEqual(Object.keys(INGREDIENTEN).filter((i) => !gebruikt.has(i)), []);
});
test('controle met de scanner: elk allergeen in een naam staat ook in de lijst', () => {
  for (const i of Object.values(INGREDIENTEN)) for (const { id, woord } of zoekAllergenen(i.naam)) assert.ok(i.bevat.includes(id), `${i.id} mist ${id} (${woord})`);
});
test('titel en stappen noemen geen allergeen dat niet bij de ingrediënten staat', () => {
  for (const r of RECEPTEN) {
    const bekend = new Set(r.ingredienten.flatMap((i) => i.opties.flatMap((o) => INGREDIENTEN[o].bevat)));
    for (const { id, woord } of zoekAllergenen([r.naam, ...r.stappen].join('\n'))) assert.ok(bekend.has(id), `${r.naam} mist ${id} (${woord})`);
  }
});
test('beginstand: genoeg keuze en nergens een gekozen allergeen', () => {
  for (const m of MOMENTEN) assert.ok(zoekRecepten(STANDAARD, m.id).past.length >= 6, m.id);
  for (const r of alle(STANDAARD)) for (const i of r.ingredienten) for (const { id } of zoekAllergenen(i.naam)) assert.equal(STANDAARD.keuzes[id], 'nee', `${r.naam}: ${i.naam}`);
});
test('elk allergeen los: geen enkel passend recept bevat het', () => {
  for (const a of ALLERGENEN) for (const k of ['ja', 'onzeker']) for (const r of alle(met({ [a.id]: k }))) for (const i of r.ingredienten) {
    const bron = Object.values(INGREDIENTEN).find((x) => x.naam === i.naam);
    assert.ok(!bron.bevat.includes(a.id), `${a.id}: ${r.naam}`);
  }
});
test('vervangt een ingrediënt als dat kan', () => {
  const r = alle(met({ gluten: 'ja' })).find((x) => x.naam === 'Spaghetti bolognese');
  assert.equal(r.ingredienten[0].naam, 'glutenvrije pasta');
  assert.ok(!alle(met({ gluten: 'ja' })).some((x) => x.naam === 'Pizza met groente'));
});
test('noemt wat je op het etiket moet nalezen', () => {
  const r = alle(STANDAARD).find((x) => x.naam === 'Roerei met tomaat op toast');
  assert.deepEqual(r.ingredienten.find((i) => i.naam === 'brood').check.slice(0, 3), ['Melk', 'Soja', 'Erwt']);
});
test('eigen woorden vallen ook af', () => {
  assert.ok(!alle(met({}, 'kaneel')).some((r) => r.ingredienten.some((i) => i.naam === 'kaneel')));
  assert.equal(zoekRecepten({ ...STANDAARD, keuzes: Object.fromEntries(ALLERGENEN.map((a) => [a.id, 'nee'])) }, 'lunch').leeg, true);
});
