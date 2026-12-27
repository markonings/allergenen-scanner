/* Terugroepacties van de NVWA. De lijst staat in data/terugroep.json en wordt elke dag ververst (scripts/nvwa.mjs).
   Geen treffer is nooit goed nieuws: een kwart van de waarschuwingen noemt geen streepjescode. */
import { ALLERGENEN } from './rules.js';
import { zoekAllergenen } from './check.js';

const DAG = 864e5, NAAM = Object.fromEntries(ALLERGENEN.map((a) => [a.id, a.naam]));

/** Controleert het bestand. Een lege of kapotte lijst is een fout, anders lijkt het alsof er niets speelt. */
export function keur(d) {
  if (!d || !Date.parse(d.opgehaald) || !Array.isArray(d.items) || !d.items.length) throw new Error('De terugroepacties zijn nu niet te lezen.');
  return { opgehaald: d.opgehaald, items: d.items.filter((w) => w?.titel && Array.isArray(w.codes) && /^https:\/\/www\.nvwa\.nl\//.test(w.url)) };
}
export const isOud = (d, nu = Date.now()) => !(nu - Date.parse(d?.opgehaald) < 7 * DAG);

let bewaard = null, tijd = 0;
export async function laadTerugroep() {
  if (bewaard && Date.now() - tijd < DAG / 4) return bewaard;
  const r = await fetch('data/terugroep.json', { cache: 'no-cache', signal: AbortSignal.timeout(5000) });
  if (!r.ok) throw new Error(String(r.status));
  bewaard = keur(await r.json()); tijd = Date.now();
  return bewaard;
}

const LEEG = new Set('albert heijn jumbo aldi lidl plus gram stuks diverse verschillende allergenen biologische biologisch supermarkten waarschuwing product producten'.split(' '));
const woorden = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z]{4,}/g) || [];

/** Waarschuwingen bij een product. `zeker`: zelfde streepjescode. Anders lijkt de naam of het winkelnummer erop. */
export function zoekTerugroep(items, code, product, nu = 0) {
  const c = code.length === 12 ? `0${code}` : code, naam = new Set(woorden(`${product?.brands || ''} ${product?.product_name_nl || ''} ${product?.product_name || ''}`));
  const uit = [];
  for (const w of items) {
    if (nu && nu - Date.parse(w.datum) > 365 * DAG) continue;
    if (w.codes.includes(c)) { uit.push({ ...w, zeker: true }); continue; }
    // Winkelnummers met 2 vooraan bevatten het gewicht of de prijs: alleen het begin is vast.
    if (/^2\d{12}$/.test(c) && w.codes.some((x) => /^2\d{12}$/.test(x) && x.slice(0, 7) === c.slice(0, 7))) { uit.push({ ...w, zeker: false }); continue; }
    const kern = woorden(w.titel).filter((x) => !LEEG.has(x));
    if (!w.codes.length && kern.join('').length >= 10 && kern.every((x) => naam.has(x))) uit.push({ ...w, zeker: false });
  }
  return uit;
}

/** Namen van gekozen allergenen die in de waarschuwing staan. */
export const raakt = (w, { keuzes }) => zoekAllergenen(`${w.titel}\n${w.tekst || ''}`).filter((t) => ['ja', 'onzeker'].includes(keuzes[t.id])).map((t) => NAAM[t.id]);
