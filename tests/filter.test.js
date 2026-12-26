import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deelIn, soorten, filter, tel } from '../src/filter.js';
import { keukens, gerechten } from '../src/keuken.js';
import { kopieen, mistIets } from '../src/kwaliteit.js';
import { zetMyCasa } from '../src/recepten.js';

const r = (title, ingredients, cat = 'hoofdgerecht', min = 0) => zetMyCasa({ id: 1, title, categories: [cat], ingredients, instructions: 'Meng.', prep_time_minutes: min });
const waar = (...a) => deelIn(r(...a));
test('sauzen, dips en marinades staan niet onder diner', () => {
  for (const t of ['Piri piri saus', 'BBQ-marinade Churrasco', 'Chimichurri uit Argentinië', 'Pesto alla Trapanese', 'Cranberrycompote', 'Alïolie', 'Sambal brandal', 'Muhammara-burratadip met ciabatta', 'Gremolata']) assert.deepEqual(waar(t, '1 ui\n2 el olijfolie'), ['saus'], t);
  assert.deepEqual(waar('Iets', '1 ui', 'saus_dip'), ['saus']);
});
test('gerechten met saus blijven diner', () => {
  for (const t of ['Kip in romige wittewijnsaus', 'Pasta gele pesto met rivierkreeftjes', 'Indische macaroni met sambalsaus', 'SAMBAL GORENG OEDANG (garnalen)', 'Tagliatelle met groene pesto', 'Pizza met kip en barbecuesaus']) assert.ok(waar(t, '1 ui\n200 g pasta').includes('diner'), t);
});
test('woorden die op een saus lijken, zijn geen saus', () => {
  for (const t of ['Ajam pedis', 'Ajam ketjap', 'Hummus Bowl met zoete aardappel', 'Sambal udang']) assert.ok(waar(t, '1 ui').includes('diner'), t);
  assert.ok(waar('Waldorfsalade', '1 appel\n1 el honing').includes('diner'));
});
test('drankjes en zoet staan niet onder diner', () => {
  assert.deepEqual(waar('Cocktail Brazil', '200 gram ananas\n400 ml sinaasappelsap'), ['drinken']);
  assert.deepEqual(waar('Braziliaanse snoepjes', '225 gram stroop\n100 gram boter'), ['toetje']);
  assert.deepEqual(waar('Garnalencocktail', '200 g garnalen\n1 ui'), ['tussendoor']);
  assert.ok(waar('Pannenkoeken', '200 g bloem\n1 el suiker').includes('diner'));
  assert.ok(waar('Honing soja kip', '1 kip\n2 el honing').includes('diner'));
});
test('soorten: bouillon en vissaus maken een gerecht niet vegetarisch', () => {
  assert.deepEqual(soorten(r('a', '1 ui\n2 wortels')), ['vega', 'vegan']);
  assert.deepEqual(soorten(r('a', '1 ui\n500 ml kippenbouillon')), []);
  assert.deepEqual(soorten(r('a', '1 el vissaus')), []);
  assert.deepEqual(soorten(r('a', '300 g kipfilet\n100 g spekjes')), ['kip', 'vlees']);
  assert.deepEqual(soorten(r('a', '300 g zalm')), ['vis']);
});
test('korte zoekwoorden tellen alleen als heel woord', () => {
  const l = [r('Soep uit de pan', '1 el kruiden'), r('A', '2 uien'), r('B', '1 ui'), r('C', '2 eieren')];
  assert.deepEqual(filter(l, { zoek: 'ui' }).map((x) => x.naam), ['A', 'B']);
  assert.deepEqual(filter(l, { zoek: 'ei' }).map((x) => x.naam), ['C']);
  assert.equal(filter(l, { zoek: '(' }).length, 4);
  assert.deepEqual(filter(l, { zoek: 'ui,' }).map((x) => x.naam), ['A', 'B']);
});
test('filteren op soort, tijd en zoekwoorden samen', () => {
  const l = [r('Kerrie', '300 g kipfilet\n1 ui', 'lunch', 20), r('Stoof', '300 g kipfilet', 'lunch', 90), r('Salade', '1 krop sla', 'lunch', 0)];
  assert.equal(filter(l, {}).length, 3); assert.equal(filter(l, { soort: 'kip' }).length, 2); assert.equal(filter(l, { soort: 'kip', tijd: '30' }).length, 1);
  assert.equal(filter(l, { zoek: 'KIPFILET ui' }).length, 1); assert.equal(filter(l, { zoek: 'kérrie' }).length, 1); assert.equal(filter(l, { zoek: 'xyz' }).length, 0);
});

test('sauzen zonder saus in de naam, bijgerechten en zoet staan niet los onder diner', () => {
  for (const [t, m] of [['Baba ganoush', 'saus'], ['Chermoula', 'saus'], ['Pico de gallo', 'saus'], ['Oven frietjes', 'bijgerecht'], ['Pavlova roll met chocopasta', 'toetje'], ['Poffertjes', 'ontbijt']]) {
    const w = waar(t, '1 ui'); assert.ok(w.includes(m) && !w.includes('diner'), `${t}: ${w}`);
  }
});
test('vegan is strenger dan vegetarisch, en kijkt ook in de bereiding', () => {
  assert.deepEqual(soorten(r('a', '1 ui\n50 g boter')), ['vega']);
  assert.deepEqual(soorten(r('a', '1 ui\n2 eieren')), ['vega']);
  assert.deepEqual(soorten(r('a', '1 ui\n1 el honing')), ['vega']);
  const x = r('a', '1 ui'); x.stappen = ['Bak de ui met de spekjes.'];
  assert.deepEqual(soorten(x), []);
});
test('keuken: de titel gaat voor het land van de bron', () => {
  const k = (naam, land) => keukens({ ...r(naam, '1 ui'), land });
  assert.deepEqual(k('Nasi goreng', 'Nederland').sort(), ['indonesisch', 'oosters']);
  assert.deepEqual(k('Kipschotel', 'Japan').sort(), ['japans', 'oosters']);
  assert.deepEqual(k('Kipschotel', 'Nederland'), ['hollands']);
  assert.deepEqual(k('Kipschotel', ''), []);
  assert.ok(gerechten(r('Iets', '200 g spaghetti')).includes('pasta'));
});
test('aantallen per keuze houden rekening met de andere filters', () => {
  const l = [r('Nasi', '300 g kipfilet'), r('Nasi vis', '300 g zalm'), r('Stamppot', '300 g kipfilet')];
  assert.equal(tel(l, { soort: 'kip' }, 'keuken').oosters, 1);
  assert.equal(tel(l, { soort: 'kip', keuken: 'oosters' }, 'soort').vis, 1);
});
test('recepten met een gekopieerde lijst vallen af', () => {
  const lijst = '1 courgette\n1 aubergine\n1 ui\n2 tenen knoflook\n2 el olijfolie';
  const a = r('Spicy Hamburger', lijst), b = r('Garnalenwraps', lijst), c = r('Kip kerrie', '300 g kipfilet\n1 ui\n1 el kerrie\n1 appel\n2 el olijfolie');
  assert.deepEqual([...kopieen([a, b, c])], [a, b]);
  const d = r('Guacamole klassiek', lijst), e = r('Guacamole anders', lijst);
  assert.equal(kopieen([d, e]).size, 0);
});
test('eten in de titel dat niet in de lijst staat: recept valt af', () => {
  assert.equal(mistIets(r('Pap van mungbonen', '200 g rundvlees\n1 ui')), true);
  assert.equal(mistIets(r('Garnalen spiesjes', '1 courgette')), true);
  assert.equal(mistIets(r('Kip met ui', '300 g kipfilet\n1 ui')), false);
});
