import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deelIn, soorten, filter } from '../src/filter.js';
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
  assert.ok(waar('Garnalencocktail', '200 g garnalen\n1 ui').includes('diner'));
  assert.ok(waar('Pannenkoeken', '200 g bloem\n1 el suiker').includes('diner'));
  assert.ok(waar('Honing soja kip', '1 kip\n2 el honing').includes('diner'));
});
test('soorten: bouillon en vissaus maken een gerecht niet vegetarisch', () => {
  assert.deepEqual(soorten(r('a', '1 ui\n2 wortels')), ['vega']);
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
  assert.equal(filter(l, {}).length, 3); assert.equal(filter(l, { soort: 'kip' }).length, 2); assert.equal(filter(l, { soort: 'kip', snel: true }).length, 1);
  assert.equal(filter(l, { zoek: 'KIPFILET ui' }).length, 1); assert.equal(filter(l, { zoek: 'kérrie' }).length, 1); assert.equal(filter(l, { zoek: 'xyz' }).length, 0);
});
