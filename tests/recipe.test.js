import { test } from 'node:test';
import assert from 'node:assert/strict';
import { VOEDSEL } from '../src/foods.js';
import { zet, zetMyCasa, zetMaaltijd, momenten, laadRecepten } from '../src/recepten.js';
import { ontleed, NL_WOORDEN } from '../src/eten.js';
import { metrisch } from '../src/metriek.js';
import { zoekRecepten, pas } from '../src/recipe.js';
import { VERVANGINGEN } from '../src/swaps.js';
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
  assert.deepEqual(r.stappen, ['Fry.', 'Serve.']); assert.equal(r.origineel, ''); assert.equal(r.foto, '');
});
test('beginstand en lege keuze', () => {
  const lijst = [maal(['Beef', 'Rice']), maal(['Beef', 'Milk'])];
  const z = zoekRecepten(lijst, STANDAARD, 'diner');
  assert.equal(z.past.length, 1); assert.equal(z.ruil.length, 1); assert.equal(zoekRecepten(lijst, inst({}), 'diner').leeg, true);
});
test('ophalen: fout geeft een melding en daarna kan het opnieuw', async () => {
  const echt = globalThis.fetch;
  try {
    globalThis.fetch = async () => { throw new TypeError('offline'); };
    await assert.rejects(laadRecepten('en'), /internet/);
    globalThis.fetch = async (u) => new Response(JSON.stringify({ meals: String(u).endsWith('f=b') ? [{ idMeal: '7', strMeal: 'Beef', strCategory: 'Beef', strInstructions: 'Fry.', strIngredient1: 'Beef' }] : null }));
    assert.equal((await laadRecepten('en'))[0].id, 'db-7');
  } finally { globalThis.fetch = echt; }
});

test('vervangingen: bestaande namen en allergenen, en eerlijk over wat erin zit', () => {
  const ids = new Set(ALLERGENEN.map((a) => a.id)), namen = new Set([...VOEDSEL.values(), ...NL_WOORDEN.values()].map((v) => v.naam));
  for (const [k, v] of VERVANGINGEN) {
    assert.ok(k[0] === '=' ? VOEDSEL.has(k.slice(1)) : namen.has(k), k);
    for (const o of v.opties) {
      for (const a of [...o.bevat, ...o.check]) assert.ok(ids.has(a), `${k}: ${a}`);
      for (const h of zoekAllergenen(o.naam)) assert.ok(o.bevat.includes(h.id) || o.check.includes(h.id), `${k}: ${o.naam} mist ${h.id}`);
    }
  }
});
const ruil = (ingr, stappen, i, extra) => pas(maal(ingr, stappen, extra), i, true);
test('vervangen: alleen opties die zelf mogen', () => {
  const r = ruil(['Beef', 'Milk'], 'Add the milk.', inst({ melk: 'ja', gluten: 'ja' }));
  assert.deepEqual(r.ingredienten[1].ruil[0].opties.map((o) => o.naam), ['rijstdrank', 'kokosmelk, verdund met water']);
  assert.equal(pas(maal(['Beef', 'Milk'], 'Add the milk.'), inst({ melk: 'ja' })), null);
  assert.deepEqual(ruil(['Butter'], 'Melt the butter.', inst({ melk: 'ja', soja: 'ja', erwt: 'onzeker' })).ingredienten[0].ruil[0].opties[0].check, ['Melk', 'Soja', 'Erwt?']);
});
test('vervangen: wat alleen in de bereiding staat is niet afgedekt', () => {
  const m = inst({ melk: 'ja' });
  assert.ok(ruil(['Butter'], 'Cream the butter and sugar.', m));
  assert.equal(ruil(['Butter'], 'Melt the butter, add parmesan.', m), null);
  assert.equal(ruil(['Double Cream'], 'Whip the cream. Serve with ice cream.', m), null);
  assert.equal(ruil(['Beef'], 'Cream the butter.', m), null);
});
test('vervangen: niet als het gerecht erom draait, en hooguit drie', () => {
  const m = inst({ melk: 'ja' });
  assert.equal(ruil(['Cheese'], 'Bake it.', m, { strMeal: 'Cheese pie' }), null);
  assert.equal(ruil(['Butter', 'Milk', 'Cheese', 'Yogurt'], 'Mix it.', m), null);
});
test('zoeken scheidt wat zo past van wat vervanging nodig heeft', () => {
  const z = zoekRecepten([maal(['Beef']), maal(['Beef', 'Milk']), maal(['Mystery'])], STANDAARD, 'diner');
  assert.deepEqual([z.past.length, z.ruil.length, z.afgevallen], [1, 1, 1]);
});

/* ── Nederlands ── */
const casa = (ingredients, instructions = '1. Meng alles.\n2. Bak het.', title = "Oma's - Test") => zetMyCasa({ id: 9, title, categories: ['hoofdgerecht'], ingredients, instructions, image_url: '/api/storage/public-objects/x.jpg' });
test('Nederlandse woordenlijst: bestaande allergenen, en niets wat de scanner wel ziet', () => {
  const ids = new Set(ALLERGENEN.map((a) => a.id));
  // Woorden die op een ander allergeen lijken, bewust nagekeken.
  const schijn = { botersla: 'melk', oesterzwammen: 'weekdier', oesterzwam: 'weekdier', edamameboontjes: 'bonen', 'corned beef': 'mais', cornedbeef: 'mais', varkensoester: 'weekdier', varkensoesters: 'weekdier', krabbetjes: 'schaaldier', piment: 'paprika', pimentkorrels: 'paprika', citroentijm: 'citrus', 'plantaardige boter': 'melk', 'vegan boter': 'melk', appelstroop: 'appel' };
  for (const [w, v] of NL_WOORDEN) {
    for (const a of [...v.bevat, ...v.check]) assert.ok(ids.has(a), `${w}: ${a}`);
    for (const { id } of zoekAllergenen(w)) assert.ok(v.bevat.includes(id) || schijn[w] === id || /shaoxing/.test(w), `${w} mist ${id}`);
  }
});
test('ontleden: langste woord wint, onbekende woorden vallen op', () => {
  const n = (t) => ontleed(t).delen.map((d) => d.naam);
  assert.deepEqual(n('250 ml kokosmelk'), ['kokosmelk']);
  assert.deepEqual(n('2 el roomboter of olijfolie'), ['boter', 'olijfolie']);
  assert.deepEqual(n('100 g geraspte Parmezaanse kaas'), ['kaas']);
  assert.deepEqual(n('150 ml crème fraîche'), ['zure room']);
  assert.deepEqual(n("handje pinda's"), ['pinda']);
  assert.ok(n('kippen- of groentebouillon').includes('kippenbouillon'));
  assert.deepEqual(ontleed('1 zak flurpsaus').vreemd, ['flurpsaus']);
});
test('Nederlands recept: vorm, kopjes en adressen', () => {
  const r = casa('Voor de saus:\n200 gram bloem\n1 ui [product:3]', "1. Snijd de ui.\n[product:12]\n2.\nStap 3. Bak.");
  assert.equal(r.naam, 'Test'); assert.deepEqual(r.momenten, ['diner']); assert.deepEqual(r.stappen, ['Snijd de ui.', 'Bak.']);
  assert.equal(r.ingredienten[0].kop, true); assert.deepEqual([r.ingredienten[1].hoeveel, r.ingredienten[1].naam], ['200 gram', 'bloem']);
  assert.equal(r.foto, 'https://mycasa.nl/api/storage/public-objects/x.jpg'); assert.equal(r.bron.url, 'https://mycasa.nl/recepten/9');
  assert.equal(zetMyCasa({ id: 1, title: 'x', image_url: 'https://evil.example/x.jpg' }).foto, '');
  assert.equal(zetMaaltijd({ id: 1, titel: 'Nasi: snel', url: 'javascript:alert(1)' }).bron.url, 'https://www.lekkeremaaltijd.nl/');
});
test('Nederlands recept: filter en vervanging', () => {
  const m = inst({ melk: 'ja' });
  assert.ok(pas(casa('1 ui\n2 el olijfolie'), m));
  assert.equal(pas(casa('1 ui\n1 zak flurpsaus'), m), null);
  assert.equal(pas(casa('1 ui', 'Bak de ui in boter.'), m), null);
  assert.equal(pas(casa('50 g boter\n1 ui', 'Smelt de roomboter.'), m), null);
  const r = pas(casa('50 g boter of olie\n1 ui', 'Smelt de roomboter.'), m, true);
  assert.equal(r.ingredienten[0].ruil[0].naam, 'boter'); assert.equal(r.ingredienten[1].ruil, undefined);
  assert.equal(pas(casa('50 g boter\n1 ui', 'Smelt de boter. Strooi er kaas over.'), m, true), null);
  assert.equal(pas(casa('50 g kaas\n1 ui', undefined, 'Kaassoep'), m, true), null);
});
test('maten worden metrisch', () => {
  for (const [a, b] of [['1 1/2 cups', '360 ml'], ['½ cup', '120 ml'], ['8 oz', '220 g'], ['2 lbs', '900 g'], ['350°F', '175 °C'], ['180°C (350°F)', '180 °C'], ['2 1/2 inch', '6 cm'], ['1 to 2 cups', '240-480 ml'], ['200 g', '200 g'], ['2 el', '2 el']]) assert.equal(metrisch(a), b, a);
});
test('valt een Nederlandse bron weg, dan blijft de andere over', async () => {
  const echt = globalThis.fetch;
  try {
    globalThis.fetch = async (u) => { if (String(u).includes('mycasa')) throw new TypeError('stuk'); return new Response(JSON.stringify({ recepten: [{ id: 3, titel: 'Nasi' }] })); };
    assert.deepEqual((await laadRecepten('nl')).map((r) => r.id), ['lm-3']);
    globalThis.fetch = async (u) => { u = new URL(u); if (!u.host.includes('mycasa')) return new Response(JSON.stringify({ recepten: [{ id: 3, titel: 'Nasi' }] })); const na = Number(u.searchParams.get('after') || 0), items = Array.from({ length: 430 }, (_, i) => ({ id: i + 1, title: 'x' })).filter((r) => r.id > na).slice(0, 50); return new Response(JSON.stringify({ items, next_cursor: items.length && items.at(-1).id < 430 ? items.at(-1).id : null })); };
    assert.equal((await laadRecepten('nl')).length, 431);
  } finally { globalThis.fetch = echt; }
});

test('de scanner kent ook namen waar het allergeen niet letterlijk in staat', () => {
  for (const [w, id] of [['ketjap manis', 'soja'], ['tahoe', 'soja'], ['tahu', 'soja'], ['teriyakisaus', 'soja'], ['hoisinsaus', 'soja'], ['Parmezaan', 'melk'], ['burrata', 'melk'], ['halloumi', 'melk'], ['paneer', 'melk'], ['manchego', 'melk'], ['tzatziki', 'melk'], ['sugarsnaps', 'erwt'], ['kapucijners', 'erwt'], ['kousenband', 'bonen'], ['taugeh', 'bonen'], ['kidneybeans', 'bonen']]) assert.ok(zoekAllergenen(w).some((x) => x.id === id), `${w}: ${id}`);
});
test('ingrediënt dat alleen in de bereiding staat, ook als de scanner het woord niet kent', () => {
  assert.equal(pas(casa('1 ui', 'Bak de ui met een scheut ketjap.'), inst({ soja: 'ja' })), null);
  assert.equal(pas(casa('1 ui', 'Leg de ui op het bladerdeeg.'), inst({ melk: 'ja' })), null);
  assert.equal(pas(casa('1 ui', 'Serveer met brood.'), inst({ gluten: 'ja' })), null);
  assert.ok(pas(casa('1 ui', 'Bak de groente gaar.'), inst({ erwt: 'ja' })));
  assert.equal(pas(maal(['Beef'], 'Serve with paneer.'), inst({ melk: 'ja' })), null);
});
