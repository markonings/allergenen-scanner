// Zoekt recepten bij de instellingen. Valt een ingrediënt af en is er geen vervanger, dan valt het hele recept af.
import { ALLERGENEN } from './rules.js';
import { INGREDIENTEN, RECEPTEN } from './recipes.js';
import { eigenRegels, normaal } from './check.js';

const NAAM = Object.fromEntries(ALLERGENEN.map((a) => [a.id, a.naam]));

function pas(recept, inst) {
  const gekozen = (id) => ['ja', 'onzeker'].includes(inst.keuzes[id]);
  const eigen = eigenRegels(inst.eigen), raak = (t) => eigen.filter((r) => { r.rx.lastIndex = 0; return r.rx.test(normaal(t)); }).map((r) => r.naam);
  const botst = new Set(raak(`${recept.naam}\n${recept.stappen.join('\n')}`));
  const ingredienten = recept.ingredienten.map(({ hoeveel, opties }) => {
    const alle = opties.map((id) => INGREDIENTEN[id]);
    const nee = (i) => [...i.bevat.filter(gekozen).map((id) => NAAM[id]), ...raak(i.naam)];
    const keus = alle.find((i) => !nee(i).length);
    if (!keus) nee(alle[0]).forEach((n) => botst.add(n));
    const i = keus || alle[0], check = i.check.filter(gekozen);
    return { hoeveel, naam: i.naam, check: [...check.filter((id) => inst.keuzes[id] === 'ja').map((id) => NAAM[id]), ...check.filter((id) => inst.keuzes[id] === 'onzeker').map((id) => `${NAAM[id]}?`)] };
  });
  return { ...recept, ingredienten, botst: [...botst], past: !botst.size };
}

/** Recepten voor een moment. "Niet zeker" telt net zo streng als "ja". */
export function zoekRecepten(inst, moment) {
  const alle = RECEPTEN.filter((r) => r.moment === moment).map((r) => pas(r, inst));
  const past = alle.filter((r) => r.past);
  return { leeg: !Object.values(inst.keuzes).some((k) => k !== 'nee') && !eigenRegels(inst.eigen).length, past, afgevallen: alle.length - past.length };
}
