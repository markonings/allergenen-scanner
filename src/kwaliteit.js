// Houdt recepten tegen waarvan de ingrediëntenlijst niet bij het gerecht hoort.
// Bij MyCasa staat onder veel titels dezelfde ingevulde tekst: "Spicy Hamburger" en "Garnalenwraps" hebben allebei een groenteschotel.
// Dan zegt de lijst niets over het gerecht, en is een controle op allergenen zinloos.
import { kaal, ontleed } from './eten.js';

const DIER = ['rund', 'varken', 'kip', 'lam', 'vis', 'schaaldier', 'weekdier', 'wild'];
const HERKOMST = /^(?:japanse?|spaanse?|oosterse?|franse?|recept|basisrecept|zelf|omas|maken)$/;
const titelwoorden = (r) => new Set((kaal(r.naam).match(/[a-z]{4,}/g) || []).filter((x) => !HERKOMST.test(x)));
const erbij = (m, k, r) => { const s = m.get(k); if (s) s.add(r); else m.set(k, new Set([r])); };

/** Recepten die hun ingrediënten of bereiding delen met recepten met een andere titel. */
export function kopieen(recepten) {
  const weg = new Set(), gelijk = new Map(), kern = new Map(), zinnen = new Map(), teller = new Map();
  for (const r of recepten) {
    const delen = r.ingredienten.flatMap((i) => i.delen), alle = [...new Set(delen.map((d) => d.naam))].sort();
    if (alle.length >= 4) erbij(gelijk, alle.join(), r);
    // Zonder vlees of vis: "konijn", "kip" en "chorizo" in verder dezelfde lijst zijn ook kopieën.
    const basis = [...new Set(delen.filter((d) => !d.bevat.some((a) => DIER.includes(a)) || /bouillon/.test(d.naam)).map((d) => d.naam))].sort();
    if (basis.length >= 7) erbij(kern, basis.join(), r);
    for (const z of new Set(r.stappen.flatMap((s) => kaal(s).split(/[.;]\s*/)).filter((z) => z.length > 40))) erbij(zinnen, z, r);
  }
  for (const g of [...gelijk.values(), ...kern.values()]) {
    const [a, b] = g;
    if (g.size > 2 || (g.size === 2 && ![...titelwoorden(a)].some((w) => titelwoorden(b).has(w)))) for (const r of g) weg.add(r);
  }
  for (const g of zinnen.values()) if (g.size > 2) for (const r of g) teller.set(r, (teller.get(r) || 0) + 1);
  for (const [r, n] of teller) if (n > 1) weg.add(r);
  return weg;
}

/** Noemt de titel eten dat niet in de lijst staat? Dan is de lijst niet compleet. */
export function mistIets(r) {
  const heeft = new Set(r.ingredienten.flatMap((i) => i.delen.flatMap((d) => [...d.bevat, ...d.check])));
  return ontleed(r.naam).delen.some((d) => d.bevat.length && !d.bevat.some((a) => heeft.has(a)));
}
