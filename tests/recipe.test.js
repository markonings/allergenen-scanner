import { test } from 'node:test';
import assert from 'node:assert/strict';
import { VOEDSEL } from '../src/foods.js';
import { zet, momenten, laadRecepten } from '../src/mealdb.js';
import { zoekRecepten, pas } from '../src/recipe.js';
import { zoekAllergenen } from '../src/check.js';
import { ALLERGENEN } from '../src/rules.js';
import { STANDAARD } from '../src/settings.js';

const geen = Object.fromEntries(ALLERGENEN.map((a) => [a.id, 'nee']));
const inst = (keuzes, eigen = '') => ({ keuzes: { ...geen, ...keuzes }, sporen: 'letop', eigen, soort: {} });
const maal = (ingr, stappen = 'Mix it.\r\nCook it.', extra = {}) => zet({ idMeal: '1', strMeal: 'Test', strCategory: 'Beef', strInstructions: stappen, ...Object.fromEntries(ingr.flatMap((x, i) => [[`strIngredient${i + 1}`, x], [`strMeasure${i + 1}`, '2 tbsp']])), ...extra });

test('ingrediëntenlijst: bestaande allergenen, en niets wat de scanner wel ziet', () => {
  const ids = new Set(ALLERGENEN.map((a) => a.id));
  // Namen die op een ander allergeen lijken, bewust nagekeken.
  const schijn = { 'chilled butter': 'paprika', 'flax eggs': 'ei', 'self-raising flour': 'druif', 'grape nut cereal': 'druif', 'fried ripe bananas': 'ananas', 'beef tomatoes': 'rund', 'grape tomatoes': 'druif', 'banana pepper': 'banaan', 'egg plants': 'ei', 'oyster mushrooms': 'weekdier', 'turkey ham': 'varken', 'corned beef': 'mais', 'duck sauce': 'kip', 'rice wine': 'druif', 'shaoxing wine': 'druif', 'vegan butter': 'melk' };
  for (const [en, v] of VOEDSEL) {
    for (const a of [...v.bevat, ...v.check]) assert.ok(ids.has(a), `${en}: ${a}`);
    for (const { id } of [...zoekAllergenen(en), ...zoekAllergenen(v.naam)]) assert.ok(v.bevat.includes(id) || schijn[en] === id, `${en} mist ${id}`);
  }
});
test('gewone Engelse woorden die de scanner niet kent', () => {
  for (const [en, id] of [['flour', 'gluten'], ['bread', 'tarwe'], ['paneer', 'melk'], ['puff pastry', 'melk'], ['mackerel', 'vis'], ['clams', 'weekdier'], ['soy sauce', 'tarwe'], ['worcestershire sauce', 'vis'], ['hoisin sauce', 'soja'], ['hummus', 'sesam'], ['bean sprouts', 'bonen'], ['black eyed peas', 'erwt'], ['mayonnaise', 'ei']]) assert.ok(VOEDSEL.get(en).bevat.includes(id), `${en}: ${id}`);
});
test('een gekozen ingrediënt valt af, ook bij niet zeker', () => {
  assert.equal(pas(maal(['Beef', 'Butter']), inst({ melk: 'ja' })), null);
  assert.equal(pas(maal(['Beef', 'Butter']), inst({ melk: 'onzeker' })), null);
  assert.ok(pas(maal(['Beef', 'Butter']), inst({ ei: 'ja' })));
});
test('een onbekend ingrediënt laat het recept altijd afvallen', () => assert.equal(pas(maal(['Beef', 'Mystery Powder']), inst({ ei: 'ja' })), null));
test('een allergeen dat alleen in de bereiding, titel of hoeveelheid staat telt mee', () => {
  assert.equal(pas(maal(['Beef'], 'Fry in butter.\nServe.'), inst({ melk: 'ja' })), null);
  assert.equal(pas(maal(['Beef'], 'Dust with flour.\nServe.'), inst({ gluten: 'ja' })), null);
  assert.equal(pas(maal(['Beef'], undefined, { strMeal: 'Beef with cheese' }), inst({ melk: 'ja' })), null);
  assert.equal(pas(maal(['Beef'], undefined, { strMeasure1: '1 lb (or tofu)' }), inst({ soja: 'ja' })), null);
  assert.ok(pas(maal(['Rice Flour'], 'Mix the rice flour until creamy.\nServe.'), inst({ gluten: 'ja', melk: 'ja' })));
});
test('zonder ingrediënten of bereiding geen recept', () => {
  assert.equal(pas(maal([]), inst({ ei: 'ja' })), null);
  assert.equal(pas(maal(['Beef'], ''), inst({ ei: 'ja' })), null);
});
test('noemt wat je moet nalezen, vaste keuzes voorop', () => {
  const r = pas(maal(['Tuna']), { ...inst({ soja: 'onzeker', melk: 'ja' }) });
  assert.deepEqual(r.ingredienten[0].check, ['Melk', 'Soja?']);
  assert.equal(r.ingredienten[0].naam, 'vis'); assert.equal(r.ingredienten[0].hoeveel, '2 el');
});
test('eigen woorden werken in het Nederlands en Engels', () => {
  assert.equal(pas(maal(['Cinnamon']), inst({}, 'kaneel')), null);
  assert.equal(pas(maal(['Cinnamon']), inst({}, 'cinnamon')), null);
});
test('moment volgt uit categorie en naam', () => {
  assert.deepEqual(momenten('Breakfast', 'Fruit bowl'), ['ontbijt']);
  assert.deepEqual(momenten('Dessert', 'Carrot Cake'), ['toetje', 'bakken']);
  assert.ok(momenten('Vegetarian', 'Leek soup').includes('lunch'));
  assert.ok(!momenten('Dessert', 'Fruit salad').includes('lunch'));
});
test('stappen: losse nummers weg, vreemde adressen geweigerd', () => {
  const r = maal(['Beef'], 'step 1\r\nFry.\r\n\r\n2.\r\nServe.', { strSource: 'javascript:alert(1)', strMealThumb: 'https://evil.example/x.jpg' });
  assert.deepEqual(r.stappen, ['Fry.', 'Serve.']); assert.equal(r.bron, ''); assert.equal(r.foto, '');
});
test('beginstand en lege keuze', () => {
  const lijst = [maal(['Beef', 'Rice']), maal(['Beef', 'Milk'])];
  const z = zoekRecepten(lijst, STANDAARD, 'diner');
  assert.equal(z.past.length, 1); assert.equal(z.afgevallen, 1); assert.equal(zoekRecepten(lijst, inst({}), 'diner').leeg, true);
});
test('ophalen: fout geeft een melding en daarna kan het opnieuw', async () => {
  const echt = globalThis.fetch;
  try {
    globalThis.fetch = async () => { throw new TypeError('offline'); };
    await assert.rejects(laadRecepten(), /internet/);
    globalThis.fetch = async (u) => new Response(JSON.stringify({ meals: String(u).endsWith('f=b') ? [{ idMeal: '7', strMeal: 'Beef', strCategory: 'Beef', strInstructions: 'Fry.', strIngredient1: 'Beef' }] : null }));
    assert.equal((await laadRecepten())[0].id, '7');
  } finally { globalThis.fetch = echt; }
});
