import { test } from 'node:test';
import assert from 'node:assert/strict';
import { KETENS, zoekKeten } from '../src/ketens.js';

test('elke keten heeft een naam en een https-adres', () => { for (const k of KETENS) { assert.ok(k.naam); assert.match(k.url, /^https:\/\//); } });
test('een keten wordt herkend in wat je typt', () => {
  for (const [t, naam] of [["cheeseburger bij McDonald's", "McDonald's"], ['mcdonalds', "McDonald's"], ['Whopper Burger King', 'Burger King'], ['new york pizza', 'New York Pizza']]) assert.equal(zoekKeten(t)?.naam, naam, t);
});
test('gewone gerechten zijn geen keten', () => { for (const t of ['pizza margherita', 'hamburger', 'laplacesalade', '']) assert.equal(zoekKeten(t), null, t); });
