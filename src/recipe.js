// Legt recepten naast de instellingen. Bij twijfel valt een recept af.
import { ALLERGENEN } from './rules.js';
import { eigenRegels, normaal, zoekAllergenen } from './check.js';

const NAAM = Object.fromEntries(ALLERGENEN.map((a) => [a.id, a.naam]));
// De scanner kent etiketwoorden; in een bereiding heet tarwe gewoon "flour" of "bread".
const MEEL = /(?<!\b(?:rice|corn|almond|chickpea|coconut|gluten[ -]free)\s)\b(?:flour|bread\w*|toast|pasta|spaghetti|noodles?|couscous|crackers?|tortillas?)\b/i;
// Woorden die op een allergeen lijken maar het niet zijn.
const SCHIJN = /\b(?:egg\s?plants?|oyster mushrooms?|butter\s?nut|butter beans?|beef tomato(?:es)?|grape tomato(?:es)?|self[- ]raising|peppercorns?|rice wine|creamy|cream of tartar|cream together|chilled|chill|ice cream scoop)\b/gi;

function inTekst(r) {
  r.woorden ??= (() => {
    const t = [r.naam, ...r.stappen, ...r.ingredienten.map((i) => i.ruw)].join('\n').replace(SCHIJN, ' ');
    const uit = new Set(zoekAllergenen(t).map((x) => x.id));
    if (MEEL.test(t)) { uit.add('gluten'); uit.add('tarwe'); }
    return uit;
  })();
  return r.woorden;
}

export function pas(r, inst) {
  const gekozen = (id) => ['ja', 'onzeker'].includes(inst.keuzes[id]);
  const alles = normaal([r.naam, ...r.stappen, ...r.ingredienten.flatMap((i) => [i.en, i.naam, i.ruw])].join('\n'));
  const past = r.ingredienten.length > 0 && r.stappen.length > 0 && r.ingredienten.every((i) => i.bekend && !i.bevat.some(gekozen))
    && ![...inTekst(r)].some(gekozen) && !eigenRegels(inst.eigen).some((e) => { e.rx.lastIndex = 0; return e.rx.test(alles); });
  if (!past) return null;
  const lees = (i) => { const c = i.check.filter(gekozen); return [...c.filter((id) => inst.keuzes[id] === 'ja').map((id) => NAAM[id]), ...c.filter((id) => inst.keuzes[id] === 'onzeker').map((id) => `${NAAM[id]}?`)]; };
  return { ...r, ingredienten: r.ingredienten.map((i) => ({ ...i, check: lees(i) })) };
}

/** Passende recepten voor een moment, met de minste etiketten voorop. "Niet zeker" telt net zo streng als "mag niet". */
export function zoekRecepten(recepten, inst, moment) {
  const alle = recepten.filter((r) => r.momenten.includes(moment)), past = alle.map((r) => pas(r, inst)).filter(Boolean);
  const aantal = (r) => r.ingredienten.filter((i) => i.check.length).length;
  return { leeg: !Object.values(inst.keuzes).some((k) => k !== 'nee') && !eigenRegels(inst.eigen).length, past: past.sort((a, b) => aantal(a) - aantal(b) || a.naam.localeCompare(b.naam)), afgevallen: alle.length - past.length };
}
