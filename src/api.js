import { TALEN } from './check.js';

const VELDEN = ['code', 'product_name', 'product_name_nl', 'brands', 'ingredients_text', ...TALEN.map((t) => `ingredients_text_${t}`), 'ingredients_original_tags',
  'known_ingredients_n', 'unknown_ingredients_n', 'allergens_tags', 'traces_tags', 'last_modified_t', 'image_front_small_url', 'image_ingredients_url'].join(',');

/** De cijfers als EAN-8, UPC-A of EAN-13 met kloppend controlecijfer, anders null. */
export function geldigeCode(invoer) {
  const c = String(invoer).replace(/[\s-]/g, '');
  if (!/^(\d{8}|\d{12,13})$/.test(c)) return null;
  const som = [...c.slice(0, -1)].reverse().reduce((s, d, i) => s + d * (i % 2 ? 1 : 3), 0);
  return (10 - (som % 10)) % 10 === Number(c.at(-1)) ? c : null;
}

/** Product, of null als het niet in de database staat. Elke storing is een fout, zodat die nooit op een oordeel lijkt. */
export async function haalProduct(code, { haal = (...a) => fetch(...a), signal } = {}) {
  let r;
  try {
    r = await haal(`https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=${VELDEN}`, { signal, cache: 'no-cache' });
  } catch (e) {
    if (signal?.aborted && signal.reason?.name !== 'TimeoutError') throw e;
    throw new Error('Geen verbinding met de productdatabase. Controleer je internet en probeer het opnieuw.');
  }
  if (r.status === 429) throw new Error('Het is te druk bij de productdatabase. Wacht een minuut en probeer het opnieuw.');
  let d = null;
  try { d = await r.json(); } catch { /* geen json: storing */ }
  if (d?.status === 0) return null;
  if (r.ok && d?.status === 1 && d.product) return d.product;
  throw new Error('Storing bij de productdatabase. Probeer het later opnieuw.');
}

/** 'eigen': elke winkel deelt dit nummer zelf uit, dus niet opzoeken. 'controleer': huismerknummer dat dubbel kan voorkomen. */
export function winkelcode(code) {
  const c = code.length === 12 ? `0${code}` : code;
  if (c.length === 13 && /^(2|02|04)/.test(c)) return 'eigen';
  return c.length === 8 && /^[02]/.test(c) ? 'controleer' : null;
}

export function zoekLink(code, product) {
  const naam = [product?.brands, product?.product_name_nl || product?.product_name].filter(Boolean).join(' ');
  return `https://www.google.com/search?q=${encodeURIComponent(`${naam || code} ingrediënten`)}`;
}

/** Formulier bij Open Food Facts om een product toe te voegen of aan te vullen. Niet voor nummers die een winkel zelf bedenkt. */
export function toevoegLink(code) {
  return winkelcode(code) ? null : `https://world.openfoodfacts.org/cgi/product.pl?code=${encodeURIComponent(code)}`;
}
