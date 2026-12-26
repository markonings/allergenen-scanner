// Legt recepten naast de instellingen. Bij twijfel valt een recept af.
import { ALLERGENEN } from './rules.js';
import { eigenRegels, normaal, zoekAllergenen } from './check.js';
import { vervanging } from './swaps.js';

const NAAM = Object.fromEntries(ALLERGENEN.map((a) => [a.id, a.naam]));
// De scanner kent etiketwoorden; in een bereiding heet tarwe gewoon "flour" of "bread".
const MEEL = /(?<!\b(?:rice|corn|almond|chickpea|coconut|gluten[ -]free)\s)\b(?:flour|bread\w*|toast|pasta|spaghetti|noodles?|couscous|crackers?|tortillas?)\b/i;
// Woorden die op een allergeen lijken maar het niet zijn.
const SCHIJN = /\b(?:egg\s?plants?|oyster mushrooms?|butter\s?nut|butter beans?|beef tomato(?:es)?|grape tomato(?:es)?|self[- ]raising|peppercorns?|rice wine|creamy|cream of tartar|cream(?:ing)?(?: together)?(?: the)? (?:butter|sugar|margarine)|cream together|chilled|chill|ice cream scoop)\b/gi;

const schoonmaak = (t) => t.replace(SCHIJN, (w) => (/^cream.*butter$/i.test(w) ? ' butter ' : ' '));
const inWoorden = (t) => {
  const schoon = schoonmaak(t), uit = new Set(zoekAllergenen(schoon).map((x) => x.id));
  if (MEEL.test(schoon)) { uit.add('gluten'); uit.add('tarwe'); }
  return uit;
};
const tekst = (r) => [r.naam, ...r.stappen, ...r.ingredienten.map((i) => i.ruw)].join('\n');
const inTekst = (r) => (r.woorden ??= inWoorden(tekst(r)));
const MAX_VERVANGEN = 3;

/** Past het recept? Met `ruil` mogen tot drie ingrediënten vervangen worden; die krijgen dan `ruil: [opties]`. */
export function pas(r, inst, ruil = false) {
  const gekozen = (id) => ['ja', 'onzeker'].includes(inst.keuzes[id]), eigen = eigenRegels(inst.eigen);
  const raaktEigen = (t) => { const n = normaal(t); return eigen.some((e) => { e.rx.lastIndex = 0; return e.rx.test(n); }); };
  if (!r.ingredienten.length || !r.stappen.length || r.ingredienten.some((i) => !i.bekend)) return null;
  const lees = (c) => { c = c.filter(gekozen); return [...c.filter((id) => inst.keuzes[id] === 'ja').map((id) => NAAM[id]), ...c.filter((id) => inst.keuzes[id] === 'onzeker').map((id) => `${NAAM[id]}?`)]; };
  const fout = r.ingredienten.filter((i) => i.bevat.some(gekozen)), nieuw = new Map(), woorden = [];
  if (raaktEigen([r.naam, ...r.stappen, ...r.ingredienten.flatMap((i) => [i.en, i.naam, i.ruw])].join('\n'))) return null;
  if (!fout.length) { if ([...inTekst(r)].some(gekozen)) return null; }
  else {
    // Staat het in de naam, dan draait het gerecht erom en is vervangen geen goed idee.
    if (!ruil || new Set(fout.map((i) => i.naam)).size > MAX_VERVANGEN || [...inWoorden(r.naam)].some(gekozen)) return null;
    for (const i of fout) {
      const v = vervanging(i), opties = (v?.opties || []).filter((o) => !o.bevat.some(gekozen) && !raaktEigen(o.naam)).map((o) => ({ naam: o.naam, tip: o.tip, check: lees(o.check) }));
      if (!opties.length) return null;
      nieuw.set(i, opties); woorden.push(v.woorden, new RegExp(`\\b${i.en.replace(/[^\p{L}\p{N} -]/gu, '.')}\\b`, 'giu'));
    }
    // Alles wat na het weghalen van de vervangen ingrediënten nog in de tekst staat, is niet afgedekt.
    if ([...inWoorden(woorden.reduce((t, w) => t.replace(w, ' '), schoonmaak(tekst(r))))].some(gekozen)) return null;
  }
  return { ...r, vervangen: woorden, ingredienten: r.ingredienten.map((i) => ({ ...i, check: nieuw.has(i) ? [] : lees(i.check), ruil: nieuw.get(i) })) };
}

/** Recepten die zo passen en recepten die passen na vervangen. "Niet zeker" telt net zo streng als "mag niet". */
export function zoekRecepten(recepten, inst, moment) {
  const alle = recepten.filter((r) => r.momenten.includes(moment)), past = [], ruil = [];
  for (const r of alle) { const p = pas(r, inst, true); if (p) (p.vervangen.length ? ruil : past).push(p); }
  const aantal = (r) => r.ingredienten.filter((i) => i.check.length).length, ruilt = (r) => new Set(r.ingredienten.filter((i) => i.ruil).map((i) => i.naam)).size;
  const volg = (a, b) => ruilt(a) - ruilt(b) || aantal(a) - aantal(b) || a.naam.localeCompare(b.naam);
  return { leeg: !Object.values(inst.keuzes).some((k) => k !== 'nee') && !eigenRegels(inst.eigen).length, past: past.sort(volg), ruil: ruil.sort(volg), afgevallen: alle.length - past.length - ruil.length };
}
