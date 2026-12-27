// Gevonden in de audit van 27 december 2026: allergenen die de app miste.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { beoordeel, vanEtiket, vindplaatsen, zoekAllergenen } from '../src/check.js';
import { STANDAARD } from '../src/settings.js';

const etiket = (t) => beoordeel(vanEtiket(t), STANDAARD);
const rood = (t) => etiket(t).treffers.filter((x) => x.niveau === 'rood').map((x) => x.id);

test('twee ingrediënten op twee regels zijn geen plantaardige melk', () => {
  for (const t of ['Suiker, amandel\nmelk, zout', 'water\nkokos\nmelk\nzout', 'suiker\ncacao\nboter\nzout', 'water, noten - melk - zout'])
    assert.deepEqual(rood(t), ['melk'], t);
  const t = 'Suiker, amandel\nmelk, zout';
  assert.deepEqual(vindplaatsen(t, STANDAARD).map(([a, b]) => t.slice(a, b)), ['melk']);
});
test('afgebroken plantaardige melk blijft geen melk', () => {
  for (const t of ['water, amandel-\nmelk, zout', 'suiker, cacao-\nboter, zout', 'water, amandel-melk, zout', 'sucre, beurre de\ncacao, sel']) assert.equal(etiket(t).niveau, 'niets', t);
});
test('tekst tussen < en > op het etiket verdwijnt niet', () => {
  assert.deepEqual(rood('Water, zout <2%, melkpoeder, vezels >3%'), ['melk']);
  assert.deepEqual(rood('water, zout, <melk>'), ['melk']);
  assert.equal(etiket('water, <span class="allergen">haver</span>, zout<br>').niveau, 'niets');
});
test('een taal die de app niet kent is onbekend, ook met een bekend woord erin', () => {
  for (const t of ['Sukker, mælkepulver, salt', 'Socker, mjölk, salt', 'cukier, mleko w proszku, cacao, sal', 'Zucker сахар, молоко, соль, какао', 'açúcar, leite em pó, sal, cacau', 'Queijo fresco, sal.', 'majsmel, solsikkeolie, salt'])
    assert.equal(etiket(t).niveau, 'onbekend', t);
});
test('een taal die de app niet kent is ook bij een product onbekend als de database niets herkende', () =>
  assert.equal(beoordeel({ ingredients_text: 'Sukker, ærteprotein, salt', known_ingredients_n: 3, unknown_ingredients_n: 0 }, STANDAARD).niveau, 'onbekend'));
test('gewone etiketten zonder treffer blijven leesbaar', () => {
  for (const t of ['tomaten, water, zout', 'Tarwebloem, water, gist, zout, raapzaadolie, conserveermiddel: calciumpropionaat', 'Wheat flour, water, yeast, salt, sugar, rapeseed oil, preservative (E282)',
    'Weizenmehl, Wasser, Hefe, Salz, Säuerungsmittel: Citronensäure', 'Farine de blé, eau, levure, sel, sucre, arôme naturel', 'Harina de trigo, agua, sal, azúcar, aceite de girasol', 'Farina di grano tenero, acqua, sale, zucchero, lievito'])
    assert.equal(etiket(t).niveau, 'niets', t);
});
const WOORDEN = {
  melk: 'roomsaus|koffieroom|roomijspoeder|crèmepoeder|witte chocolade|white chocolate|chocolat blanc|weiße Schokolade|bechamelsaus|wrongel|schmand|Speisetopfen|smetana|lactosa|latticello|proteine lattiche|lactoprotéines|raclette|havarti|comté|reblochon|tilsiter|leerdammer|maasdammer|old amsterdam|vanillevla|ayran|labneh|lassi|weipoederconcentraat',
  erwt: 'peaprotein|mangetout|Zuckerschoten|Kaiserschoten|chícharos|arvejas|raasdonders|pisum sativum',
  soja: 'kecap manis|yuba|tauco|tausi|douchi|glycine max|bean curd',
};
test('woorden die ontbraken in de lijsten', () => {
  for (const [id, w] of Object.entries(WOORDEN)) for (const t of w.split('|')) assert.ok(rood(`water, ${t}, zout`).includes(id), `${id}: ${t}`);
});
test('lijkt op de nieuwe woorden maar is het niet', () => {
  for (const t of ['mushroom', 'peach', 'pear', 'acido lattico', 'fermenti lattici', 'pure chocolade', 'rooms', 'vlaai', 'room temperature'])
    assert.ok(!zoekAllergenen(t).some((x) => ['melk', 'erwt', 'soja'].includes(x.id)), t);
});
test('eiwit zonder bron en samengestelde producten zijn let op', () => {
  for (const t of ['plantaardig gehydrolyseerd eiwit', 'gehydrolyseerd eiwit', 'eiwithydrolysaat', 'eiwitten van plantaardige oorsprong', 'Pflanzeneiweiß', 'hydrolysiertes Pflanzenprotein', 'hydrolysed protein', 'textured protein', 'worcestersaus', 'custardpoeder', 'roomaroma', 'crema'])
    assert.equal(etiket(`water, ${t}, zout`).niveau, 'letop', t);
  assert.equal(etiket('water, gehydrolyseerd tarwe-eiwit, zout').niveau, 'niets');
});
test('lange onleesbare tekst met één bekend woord is onbekend', () =>
  assert.equal(etiket('UARE ALLE CAD be nutella FERRERO Da co 2252 336 KALE').niveau, 'onbekend'));
