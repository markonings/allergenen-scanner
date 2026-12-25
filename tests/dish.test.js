import { test } from 'node:test';
import assert from 'node:assert/strict';
import { herken, beoordeelGerecht, suggesties, vraag } from '../src/dish.js';
import { DELEN, GERECHTEN } from '../src/dishes.js';
import { ALLERGENEN } from '../src/rules.js';
import { STANDAARD } from '../src/settings.js';

const met = (keuzes, extra = {}) => ({ keuzes, sporen: 'letop', eigen: '', ...extra });
const oordeel = (t, inst = STANDAARD, uit) => beoordeelGerecht(herken(t), inst, uit);
const rood = (t, inst) => oordeel(t, inst).treffers.filter(x => x.niveau === 'rood').map(x => x.id);
const oranje = (t, inst) => oordeel(t, inst).treffers.filter(x => x.niveau === 'letop').map(x => x.id);

test('de receptenlijst klopt technisch', () => {
  const ids = new Set(ALLERGENEN.map(a => a.id)), namen = new Map();
  for (const [id, d] of Object.entries(DELEN)) for (const a of [...d.ja, ...d.soms]) assert.ok(ids.has(a), `${id}: ${a}`);
  for (const g of GERECHTEN) {
    for (const d of [...g.met, ...g.soms]) assert.ok(DELEN[d], `${g.naam}: ${d}`);
    for (const n of g.namen) { assert.ok(!namen.has(n), `dubbel: ${n}`); namen.set(n, g); }
    assert.equal(herken(g.naam).gerechten[0], g.naam);
    assert.deepEqual(herken(g.naam).onbekend, [], g.naam);
  }
});
test('tosti: melk rood, soja in het brood navragen', () => {
  assert.equal(oordeel('tosti').niveau, 'rood');
  assert.deepEqual(rood('Tosti'), ['melk']);
  assert.ok(oranje('tosti').includes('soja'));
});
test('bekende gerechten', () => {
  for (const [t, id] of [['kipsaté', 'soja'], ['kip sate met friet', 'soja'], ['erwtensoep', 'erwt'], ['snert', 'erwt'], ['pannenkoek', 'melk'], ['pizza margherita', 'melk'], ['cappuccino', 'melk'],
    ['sushi', 'soja'], ['hummus', 'kikkererwt'], ['chili con carne', 'bonen'], ['linzensoep', 'linzen'], ['nasi goreng', 'soja'], ['spaghetti carbonara', 'melk'], ['broodje pindakaas', 'pinda']])
    assert.ok(rood(t).includes(id), `${t}: ${rood(t)}`);
});
test('niet zeker blijft vermeld', () => assert.equal(oordeel('hummus').treffers.find(t => t.id === 'kikkererwt').onzeker, true));
test('friet is navragen vanwege het frituurvet', () => { assert.equal(oordeel('friet').niveau, 'letop'); assert.deepEqual(rood('friet'), []); });
test('zonder kaas haalt de kaas weg, maar melk blijft een vraag', () => {
  assert.deepEqual(rood('tosti zonder kaas'), []);
  assert.ok(oranje('tosti zonder kaas').includes('melk'));
  assert.deepEqual(rood('pizza margherita zonder kaas'), []);
});
test('vegan: geen melk aannemen, wel soja en erwt navragen', () => {
  const r = oordeel('vegan tosti');
  assert.equal(r.niveau, 'letop');
  assert.deepEqual(rood('vegan tosti'), []);
  assert.ok(oranje('veganistische burger').includes('erwt'));
  assert.ok(rood('vegan hummus').includes('kikkererwt'));
});
test('uitgetikt ingrediënt telt niet mee', () => {
  assert.ok(!oordeel('tosti', STANDAARD, new Set(['kaas'])).treffers.some(t => t.id === 'melk' && t.niveau === 'rood'));
});
test('losse ingrediënten en samenstellingen worden herkend', () => {
  assert.ok(rood('salade met feta').includes('melk'));
  assert.ok(rood('stokbrood met brie').includes('melk'));
  assert.ok(rood('friet met sojasaus').includes('soja'));
  assert.ok(rood('broodje', met({ tarwe: 'ja' })).includes('tarwe'));
});
test('tikfout', () => assert.deepEqual(herken('tossti').gerechten, herken('tosti').gerechten));
test('onbekend gerecht is onbekend, deels onbekend is nooit goed', () => {
  assert.equal(oordeel('xyzzy').niveau, 'onbekend');
  assert.equal(oordeel('').niveau, 'onbekend');
  assert.equal(oordeel('water met xyzzy').niveau, 'letop');
  assert.deepEqual(herken('water met xyzzy').onbekend, ['xyzzy']);
});
test('niets gekozen is onbekend', () => assert.equal(oordeel('tosti', met({})).niveau, 'onbekend'));
test('water is niet verwacht', () => assert.equal(oordeel('glas water').niveau, 'niets'));
test('verwante stof op niet zeker is oranje, op ja rood', () => {
  assert.ok(!rood('drop').includes('zoethout')); assert.ok(oranje('drop').includes('zoethout'));
  assert.ok(rood('drop', met({ zoethout: 'ja' })).includes('zoethout'));
});
test('eigen woorden', () => {
  assert.equal(oordeel('appeltaart', met({}, { eigen: 'kaneel' })).niveau, 'rood');
  assert.equal(oordeel('friet met kaneel', met({}, { eigen: 'kaneel' })).niveau, 'rood');
});
test('suggesties', () => {
  assert.ok(suggesties('tos').some(n => /tosti/i.test(n)));
  assert.ok(suggesties('pan').length <= 6);
  assert.deepEqual(suggesties(''), []);
});
test('vraag voor de bediening noemt de keuzes en wat niet verplicht is', () => {
  const v = vraag(STANDAARD);
  assert.match(v.tekst, /melk, soja of erwt/);
  assert.ok(v.nietVerplicht.includes('erwt')); assert.ok(!v.nietVerplicht.includes('melk'));
  assert.equal(vraag(met({})), null);
});
test('gedeeld frituurvet blijft een melkvraag, ook bij vegan', () => assert.ok(oranje('vegan burger met friet').includes('melk')));

// Gevonden met willekeurige bestellingen.
test('patat en frietjes tellen het frituurvet mee', () => { for (const t of ['patat', 'frietjes met appelmoes', 'frites']) assert.equal(oordeel(t).niveau, 'letop', t); });
test('samengestelde woorden: het laatste deel telt ook', () => {
  for (const t of ['aardbeienijs', 'kipburger', 'champignonroomsaus']) assert.ok(rood(t).includes('melk'), t);
});
test('een vermoede tikfout wordt gemeld en geeft nooit blauw', () => {
  assert.deepEqual(herken('kofie').gok, [['kofie', 'koffie']]);
  assert.equal(oordeel('kofie').niveau, 'letop');
  assert.deepEqual(herken('rijstwafel').gok, []);
});
test('vage woorden zijn navragen', () => { for (const t of ['aardappel met saus', 'soep van de dag', 'gebakken aardappel', 'vegetarisch menu', 'rijst met jus']) assert.equal(oordeel(t).niveau, 'letop', t); });
test('koffie met plantaardige melk: melk navragen, niet aannemen', () => {
  assert.ok(!rood('cappuccino met havermelk').includes('melk')); assert.ok(oranje('cappuccino met havermelk').includes('melk'));
  assert.ok(rood('cappuccino met sojamelk').includes('soja'));
});
test('bereide gerechten zijn navragen: boter, beslag en marinade', () => { for (const t of ['pasta', 'asperges', 'calamaris', 'rijst', 'noedels', 'aubergine', 'courgette', 'wortels', 'mais', 'gebakken uitjes']) assert.equal(oordeel(t).niveau, 'letop', t); });
test('blauw kan alleen bij gerechten die we bewust kennen', () => assert.deepEqual(GERECHTEN.map(g => g.naam).filter(n => oordeel(n).niveau === 'niets'), ['Glas water']));
