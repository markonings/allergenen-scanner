// Haalt recepten op bij TheMealDB en bewaart ze een week op de telefoon, zodat ze ook zonder internet werken.
import { VOEDSEL } from './foods.js';

const BASIS = 'https://www.themealdb.com/api/json/v1/1/search.php?f=';
const LETTERS = [...'abcdefghijklmnopqrstuvwyz'];
const KAST = 'recepten-1', SLEUTEL = 'recepten.json', WEEK = 7 * 864e5;

export const MOMENTEN = [['ontbijt', 'Ontbijt'], ['lunch', 'Lunch'], ['diner', 'Diner'], ['bijgerecht', 'Bijgerecht'], ['toetje', 'Toetje'], ['bakken', 'Bakken']].map(([id, naam]) => ({ id, naam }));

/** TheMealDB kent geen lunch of bakken; dat leiden we af uit categorie en naam. */
export function momenten(cat, naam) {
  const n = naam.toLowerCase(), uit = new Set(), zoet = cat === 'Dessert';
  if (cat === 'Breakfast' || /\b(pancakes?|granola|porridge|oatmeal|breakfast|smoothie|muesli)\b/.test(n)) uit.add('ontbijt');
  if (!zoet && (cat === 'Starter' || /\b(soup|salad|sandwich|wraps?|burgers?|toast|tacos?|quesadillas?|omelette|bruschetta|frittata|toastie|chowder|broth|gazpacho)\b/.test(n))) uit.add('lunch');
  if (zoet) uit.add('toetje');
  if (/\b(cakes?|cookies?|biscuits?|breads?|flatbreads?|muffins?|scones?|brownies?|loaf|shortbread|crumble|buns?|tarts?|pies?|gingerbread)\b/.test(n) && (zoet || /bread|buns?|loaf|scones?|muffin/.test(n))) uit.add('bakken');
  if (cat === 'Side') uit.add('bijgerecht');
  if (['Beef', 'Chicken', 'Lamb', 'Pork', 'Goat', 'Seafood', 'Pasta', 'Vegetarian', 'Vegan', 'Miscellaneous'].includes(cat)) uit.add('diner');
  return [...uit];
}

const maat = (s) => (s || '').trim().replace(/\b(?:tbsps?|tblsps?|tbs|tablespoons?)\b\.?/gi, 'el').replace(/\b(?:tsps?|teaspoons?)\b\.?/gi, 'tl').replace(/\bcloves?\b/gi, 'teen').replace(/\bpinch(?: of)?\b/gi, 'snufje').replace(/\bto taste\b/gi, 'naar smaak').replace(/\bcups?\b/gi, 'cup').replace(/(\d)(el|tl)\b/g, '$1 $2');
const https = (u) => (/^https:\/\//.test(u || '') ? u : '');

/** Een recept van TheMealDB in onze vorm. Onbekende ingrediënten krijgen bekend: false. */
export function zet(m) {
  const ingredienten = [];
  for (let i = 1; i <= 20; i++) {
    const en = (m[`strIngredient${i}`] || '').trim(), hoeveel = (m[`strMeasure${i}`] || '').trim();
    if (!en) continue;
    const v = VOEDSEL.get(en.toLowerCase());
    ingredienten.push({ en, hoeveel: maat(hoeveel), ruw: hoeveel, naam: v ? v.naam : en, bevat: v?.bevat || [], check: v?.check || [], bekend: !!v });
  }
  return {
    id: String(m.idMeal), naam: (m.strMeal || '').trim(), momenten: momenten(m.strCategory, m.strMeal || ''), ingredienten,
    stappen: (m.strInstructions || '').split(/\r?\n/).map((x) => x.replace(/^[\s▢•*-]+/, '').trim()).filter((x) => x && !/^(?:step\s*)?\d+[.):]?$/i.test(x)),
    foto: /^https:\/\/www\.themealdb\.com\/images\//.test(m.strMealThumb || '') ? m.strMealThumb : '', bron: https(m.strSource),
  };
}

const NODIG = ['idMeal', 'strMeal', 'strCategory', 'strInstructions', 'strMealThumb', 'strSource', ...Array.from({ length: 20 }, (_, i) => [`strIngredient${i + 1}`, `strMeasure${i + 1}`]).flat()];
const kort = (m) => Object.fromEntries(NODIG.filter((k) => m[k]).map((k) => [k, m[k]]));

async function uitKast() { try { return await (await (await caches.open(KAST)).match(SLEUTEL))?.json() ?? null; } catch { return null; } }
async function inKast(meals) { try { await (await caches.open(KAST)).put(SLEUTEL, new Response(JSON.stringify({ datum: Date.now(), meals }), { headers: { 'content-type': 'application/json' } })); } catch { /* dan halen we ze de volgende keer weer op */ } }

async function haalAlles() {
  const meals = [], rij = [...LETTERS];
  await Promise.all(Array.from({ length: 5 }, async () => {
    for (let l = rij.shift(); l; l = rij.shift()) {
      const r = await fetch(BASIS + l, { signal: AbortSignal.timeout(15000), credentials: 'omit', referrerPolicy: 'no-referrer' });
      if (!r.ok) throw new Error(String(r.status));
      const d = await r.json();
      if (Array.isArray(d.meals)) meals.push(...d.meals.map(kort));
    }
  }));
  if (!meals.length) throw new Error('leeg');
  return meals;
}

let bezig = null;
/** Alle recepten. Verse uit de API, anders de bewaarde; zonder beide een fout. */
export function laadRecepten() {
  bezig ??= (async () => {
    const oud = await uitKast();
    if (oud?.meals?.length && Date.now() - oud.datum < WEEK) return oud.meals.map(zet);
    try { const meals = await haalAlles(); await inKast(meals); return meals.map(zet); }
    catch { if (oud?.meals?.length) return oud.meals.map(zet); throw new Error('De recepten ophalen lukt nu niet. Controleer je internet en probeer het opnieuw.'); }
  })().catch((e) => { bezig = null; throw e; });
  return bezig;
}
