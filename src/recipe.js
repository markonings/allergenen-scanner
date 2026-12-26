// Legt recepten naast de instellingen. Bij twijfel valt een recept af.
import { ALLERGENEN } from './rules.js';
import { eigenRegels, normaal, zoekAllergenen } from './check.js';
import { vervanging } from './swaps.js';
import { inLopendeTekst, kaal, plat, woordenVoor } from './eten.js';

const NAAM = Object.fromEntries(ALLERGENEN.map((a) => [a.id, a.naam]));
// De scanner kent etiketwoorden; in een bereiding heet tarwe gewoon "flour" of "bread".
const MEEL = /(?<!\b(?:rice|corn|almond|chickpea|coconut|gluten[ -]free)\s)\b(?:flour|bread\w*|toast|pasta|spaghetti|noodles?|couscous|crackers?|tortillas?)\b/i;
// Woorden die op een allergeen lijken maar het niet zijn.
const SCHIJN = /\b(?:egg\s?plants?|oyster mushrooms?|butter\s?nut|butter beans?|beef tomato(?:es)?|grape tomato(?:es)?|self[- ]raising|peppercorns?|rice wine|creamy|cream of tartar|cream(?:ing)?(?: together)?(?: the)? (?:butter|sugar|margarine)|cream together|chilled|chill|ice cream scoop)\b/gi;

const schoonmaak = (t) => t.replace(SCHIJN, (w) => (/^cream.*butter$/i.test(w) ? ' butter ' : ' '));
const inWoorden = (t, taal) => {
  const schoon = schoonmaak(t), uit = new Set(zoekAllergenen(schoon).map((x) => x.id));
  if (MEEL.test(schoon)) { uit.add('gluten'); uit.add('tarwe'); }
  for (const a of inLopendeTekst(schoon, taal)) uit.add(a);
  return uit;
};
const tekst = (r) => [r.naam, ...r.stappen, ...r.ingredienten.map((i) => i.ruw)].join('\n');
const inTekst = (r) => (r.woorden ??= inWoorden(tekst(r), r.taal));
const MAX_VERVANGEN = 3;

/** Past het recept? Met `ruil` mogen tot drie ingrediënten vervangen worden; die krijgen dan `ruil: [{ naam, en, opties }]`. */
export function pas(r, inst, ruil = false) {
  const gekozen = (id) => ['ja', 'onzeker'].includes(inst.keuzes[id]), eigen = eigenRegels(inst.eigen), nl = r.taal === 'nl';
  const raaktEigen = (t) => { const n = normaal(t); return eigen.some((e) => { e.rx.lastIndex = 0; return e.rx.test(n); }); };
  const regels = r.ingredienten.filter((i) => !i.kop);
  if (!regels.some((i) => i.delen.length) || !r.stappen.length || regels.some((i) => !i.bekend)) return null;
  const lees = (c) => { c = [...new Set(c)].filter(gekozen); return [...c.filter((id) => inst.keuzes[id] === 'ja').map((id) => NAAM[id]), ...c.filter((id) => inst.keuzes[id] === 'onzeker').map((id) => `${NAAM[id]}?`)]; };
  const mis = (d) => d.bevat.some(gekozen), fout = regels.flatMap((i) => i.delen.filter(mis)), nieuw = new Map(), woorden = [];
  if (raaktEigen([r.naam, ...r.stappen, ...regels.flatMap((i) => [i.en || '', i.naam, i.ruw])].join('\n'))) return null;
  if (!fout.length) { if ([...inTekst(r)].some(gekozen)) return null; }
  else {
    // Staat het in de naam, dan draait het gerecht erom en is vervangen geen goed idee.
    if (!ruil || new Set(fout.map((d) => d.naam)).size > MAX_VERVANGEN || [...inWoorden(r.naam, r.taal)].some(gekozen)) return null;
    for (const d of fout) {
      if (nieuw.has(d.naam)) continue;
      const v = vervanging(d), opties = (v?.opties || []).filter((o) => !o.bevat.some(gekozen) && !raaktEigen(o.naam)).map((o) => ({ naam: o.naam, tip: o.tip, check: lees(o.check) }));
      if (!opties.length) return null;
      nieuw.set(d.naam, opties); woorden.push(nl ? woordenVoor(d.naam) : v.woorden);
    }
    if (!nl) for (const d of fout) woorden.push(new RegExp(`\\b${d.en.replace(/[^\p{L}\p{N} -]/gu, '.')}\\b`, 'giu'));
    // Alles wat na het weghalen van de vervangen ingrediënten nog in de tekst staat, is niet afgedekt.
    const t = schoonmaak(tekst(r));
    if ([...inWoorden(woorden.reduce((x, w) => x.replace(w, ' '), nl ? kaal(t) : t), r.taal)].some(gekozen)) return null;
  }
  return { ...r, vervangen: woorden, ingredienten: r.ingredienten.map((i) => {
    const weg = new Map(i.delen.filter(mis).map((d) => [d.naam, d]));
    return { ...i, check: lees(i.delen.filter((d) => !mis(d)).flatMap((d) => d.check)), ruil: weg.size ? [...weg.values()].map((d) => ({ naam: d.naam, en: nl ? '' : d.en, opties: nieuw.get(d.naam) })) : undefined };
  }) };
}
/** De tekst waarin je plekken zoekt: even lang als het origineel. */
export const zoektekst = (r, t) => (r.taal === 'nl' ? plat(t) : t);

/** Recepten die zo passen en recepten die passen na vervangen. "Niet zeker" telt net zo streng als "mag niet". */
export function zoekRecepten(recepten, inst, moment) {
  const alle = recepten.filter((r) => r.momenten.includes(moment)), past = [], ruil = [];
  for (const r of alle) { const p = pas(r, inst, true); if (p) (p.vervangen.length ? ruil : past).push(p); }
  const aantal = (r) => r.ingredienten.filter((i) => i.check.length).length, ruilt = (r) => new Set(r.ingredienten.flatMap((i) => (i.ruil || []).map((d) => d.naam))).size;
  const volg = (a, b) => ruilt(a) - ruilt(b) || aantal(a) - aantal(b) || a.naam.localeCompare(b.naam);
  return { leeg: !Object.values(inst.keuzes).some((k) => k !== 'nee') && !eigenRegels(inst.eigen).length, past: past.sort(volg), ruil: ruil.sort(volg), afgevallen: alle.length - past.length - ruil.length };
}
