import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EIGEN } from '../src/eigen.js';
import { zetEigen, MOMENTEN } from '../src/recepten.js';
import { mistIets } from '../src/kwaliteit.js';
import { ontleed } from '../src/eten.js';
import { pas } from '../src/recipe.js';
import { STANDAARD } from '../src/settings.js';

test('40 eigen recepten, elk met eigen id en geldige momenten', () => {
  assert.equal(EIGEN.length, 40);
  assert.equal(new Set(EIGEN.map((r) => zetEigen(r).id)).size, 40);
  for (const r of EIGEN) {
    assert.ok(r.momenten.every((m) => MOMENTEN.some((x) => x.id === m)), r.titel);
    assert.ok(r.porties > 0 && r.minuten > 0 && r.stappen.length > 1 && r.ingredienten.every((i) => i.hoeveel && i.naam), r.titel);
  }
});
test('alle eigen recepten passen zonder vervanging bij de standaardinstellingen', () => {
  for (const r of EIGEN.map(zetEigen)) {
    assert.deepEqual(r.ingredienten.filter((i) => !i.bekend).map((i) => i.naam), [], r.naam);
    assert.ok(!mistIets(r), `${r.naam}: titel noemt iets dat niet in de lijst staat`);
    assert.ok(pas(r, STANDAARD), r.naam);
  }
});
test('elk ingrediënt met een allergeen uit de stappen staat ook in de lijst', () => {
  for (const r of EIGEN.map(zetEigen)) {
    const heeft = new Set(r.ingredienten.flatMap((i) => i.delen.flatMap((d) => d.bevat)));
    for (const s of r.stappen) for (const d of ontleed(s).delen) for (const a of d.bevat) assert.ok(heeft.has(a), `${r.naam}: ${d.naam} (${a})`);
  }
});
test('eigen recepten vallen af bij andere keuzes', () => {
  const ei = { ...STANDAARD, keuzes: { ...STANDAARD.keuzes, ei: 'ja' } }, r = EIGEN.map(zetEigen);
  assert.equal(pas(r.find((x) => x.naam === 'Roerei met tomaat en bieslook'), ei), null);
  assert.ok(pas(r.find((x) => x.naam === 'Bananenijs'), ei));
});
