/* Vaste producten: controleert opnieuw of het recept is veranderd. Bewaart bewust geen ingrediënten: een oude lijst zou actueel lijken. */
import { beoordeel } from './check.js';
import { som } from './settings.js';

const SLEUTEL = 'allergenen-vast-1';
export const MAX_VAST = 60;   // ruim onder de limiet van 100 producten per minuut bij Open Food Facts

export function leesVast(opslag = globalThis.localStorage) {
  try { const l = JSON.parse(opslag.getItem(SLEUTEL)); return Array.isArray(l) ? l.filter((v) => /^\d{8,13}$/.test(v?.code)) : []; } catch { return []; }
}
export function bewaarVast(lijst, opslag = globalThis.localStorage) { try { opslag.setItem(SLEUTEL, JSON.stringify(lijst)); return true; } catch { return false; } }

const kaal = (s) => String(s || '').toLowerCase().replace(/<\/?[a-z][^<>]*>/g, '').normalize('NFD').replace(/[^\p{L}\p{N}]+/gu, '');
const afdruk = (p) => { const t = [kaal(p.ingredients_text_nl || p.ingredients_text), [...(p.allergens_tags || [])].sort(), [...(p.traces_tags || [])].sort()].join('|'); return `${t.length}-${som(t)}`; };

export function maakVast(code, product, inst, nu = Date.now()) {
  const r = beoordeel(product, inst);
  return { code, naam: product.product_name_nl || product.product_name || 'Product zonder naam', merk: product.brands || '', afdruk: afdruk(product), niveau: r.niveau, treffers: r.treffers.map((t) => [t.id, t.niveau]), sinds: nu };
}

/** soort: 'zelfde', 'recept' (gegevens gewijzigd), 'uitslag' (zelfde gegevens, ander oordeel) of 'weg'. */
export function vergelijk(v, product, inst) {
  if (!product) return { soort: 'weg', niveau: 'onbekend', nieuw: [] };
  const r = beoordeel(product, inst), had = new Map(v.treffers || []);
  const nieuw = [...new Set(r.treffers.filter((t) => !had.has(t.id) || (t.niveau === 'rood' && had.get(t.id) !== 'rood')).map((t) => t.naam))];
  return { soort: afdruk(product) !== v.afdruk ? 'recept' : r.niveau !== v.niveau || nieuw.length ? 'uitslag' : 'zelfde', niveau: r.niveau, nieuw };
}

/** Nieuwe lijst, of null als die vol is. */
export function voegToe(lijst, v) {
  const rest = haalWeg(lijst, v.code);
  return rest.length >= MAX_VAST ? null : [v, ...rest];
}
export const haalWeg = (lijst, code) => lijst.filter((v) => v.code !== code);
