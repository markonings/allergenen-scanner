/* Haalt recepten op en bewaart ze een week op de telefoon, zodat ze ook zonder internet werken.
   Nederlands: Lekkere Maaltijd en MyCasa. Engels: TheMealDB. */
import { VOEDSEL } from './foods.js';
import { ontleed } from './eten.js';
import { metrisch } from './metriek.js';
import { deelIn } from './filter.js';
import { kopieen, mistIets } from './kwaliteit.js';

const LETTERS = [...'abcdefghijklmnopqrstuvwyz'];
const KAST = 'recepten-3', WEEK = 7 * 864e5;
export const RECEPTTALEN = [{ code: 'nl', naam: 'Nederlands' }, { code: 'en', naam: 'Engels' }];

/** `onder`: staat als map binnen een andere maaltijd, niet op het keuzescherm. */
export const MOMENTEN = [['ontbijt', 'Ontbijt'], ['lunch', 'Lunch'], ['diner', 'Diner'], ['bijgerecht', 'Bijgerecht'], ['soep', 'Soep en salade'], ['tussendoor', 'Tussendoor'], ['toetje', 'Toetje'], ['bakken', 'Bakken'], ['saus', 'Sauzen en dips', 'diner'], ['drinken', 'Drinken']].map(([id, naam, onder = '']) => ({ id, naam, onder }));

/** TheMealDB kent geen lunch of bakken; dat leiden we af uit categorie en naam. */
export function momenten(cat, naam) {
  const n = naam.toLowerCase(), uit = new Set(), zoet = cat === 'Dessert';
  if (cat === 'Breakfast' || /\b(pancakes?|granola|porridge|oatmeal|breakfast|smoothie|muesli)\b/.test(n)) uit.add('ontbijt');
  if (!zoet && (cat === 'Starter' || /\b(soup|salad|sandwich|wraps?|burgers?|toast|tacos?|quesadillas?|omelette|bruschetta|frittata|toastie|chowder|broth|gazpacho)\b/.test(n))) uit.add('lunch');
  if (!zoet && /\b(soup|salad|chowder|broth|gazpacho)\b/.test(n)) uit.add('soep');
  if (cat === 'Starter' || cat === 'Side') uit.add('tussendoor');
  if (zoet) uit.add('toetje');
  if (/\b(cakes?|cookies?|biscuits?|breads?|flatbreads?|muffins?|scones?|brownies?|loaf|shortbread|crumble|buns?|tarts?|pies?|gingerbread)\b/.test(n) && (zoet || /bread|buns?|loaf|scones?|muffin/.test(n))) uit.add('bakken');
  if (cat === 'Side') uit.add('bijgerecht');
  if (['Beef', 'Chicken', 'Lamb', 'Pork', 'Goat', 'Seafood', 'Pasta', 'Vegetarian', 'Vegan', 'Miscellaneous'].includes(cat)) uit.add('diner');
  return [...uit];
}

const maat = (s) => (s || '').trim().replace(/\b(?:tbsps?|tblsps?|tbs|tablespoons?)\b\.?/gi, 'el').replace(/\b(?:tsps?|teaspoons?)\b\.?/gi, 'tl').replace(/\bcloves?\b/gi, 'teen').replace(/\bpinch(?: of)?\b/gi, 'snufje').replace(/\bto taste\b/gi, 'naar smaak').replace(/\bcups?\b/gi, 'cup').replace(/(\d)(el|tl)\b/g, '$1 $2');
const https = (u) => (/^https:\/\//.test(u || '') ? u : '');

/** Een recept van TheMealDB in onze vorm. `delen` zijn de ingrediënten in een regel; onbekende krijgen bekend: false. */
export function zet(m) {
  const ingredienten = [];
  for (let i = 1; i <= 20; i++) {
    const en = (m[`strIngredient${i}`] || '').trim(), hoeveel = (m[`strMeasure${i}`] || '').trim();
    if (!en) continue;
    const v = VOEDSEL.get(en.toLowerCase());
    ingredienten.push({ en, hoeveel: maat(metrisch(hoeveel)), ruw: hoeveel, naam: v ? v.naam : en, delen: v ? [{ en, ...v }] : [], bekend: !!v });
  }
  return {
    id: `db-${m.idMeal}`, taal: 'en', naam: (m.strMeal || '').trim(), land: m.strArea || m.strCountry || '', momenten: momenten(m.strCategory, m.strMeal || ''), ingredienten,
    stappen: metrisch(m.strInstructions || '').split(/\r?\n/).map((x) => x.replace(/^[\s▢•*-]+/, '').trim()).filter((x) => x && !/^(?:step\s*)?\d+[.):]?$/i.test(x)),
    foto: /^https:\/\/www\.themealdb\.com\/images\//.test(m.strMealThumb || '') ? m.strMealThumb : '', maten: true,
    bron: { naam: 'TheMealDB', url: `https://www.themealdb.com/meal/${encodeURIComponent(m.idMeal)}` }, origineel: https(m.strSource),
  };
}

/* ── Nederlandse recepten ── */
const MAAT = /^((?:(?:ca\.?|circa|ongeveer)\s+)?[\d½¼¾⅓⅔⅛][\d½¼¾⅓⅔⅛.,/\s-]*(?:(?:à|tot|x)\s*[\d½¼¾⅓⅔⅛.,/]+\s*)?(?:(?:gram|gr|g|kg|kilo|ml|milliliters?|dl|deciliter|cl|l|liter|el|eetlepels?|tl|theelepels?|kopjes?|snuf(?:je)?s?|blik(?:je)?s?|tee?n(?:tje)?s?|tenen|plak(?:je)?s?|plakken|takjes?|stuks?|cm|pak(?:je)?s?|zak(?:je)?s?|bos(?:je)?s?|scheut(?:je)?s?|handje(?:s|vol)?)\b\.?)?)\s*(.+)$/i;
const schoon = (t) => t.replace(/\[product:\d+\]/g, '').replace(/https?:\S+/g, '').replace(/[{}*_#]/g, '').replace(/[ \t]+/g, ' ').trim();

function regel(tekst, hoeveel = '') {
  const t = metrisch(schoon(tekst)), { delen, vreemd } = ontleed(t);
  // "Voor de saus:" is een kopje. De woorden daarin tellen niet als ingrediënt.
  const kop = !hoeveel && /:$/.test(t) && !/\d/.test(t), m = hoeveel ? null : t.match(MAAT);
  return { hoeveel: hoeveel || (m ? m[1].trim() : ''), naam: m ? m[2] : t, ruw: t, delen: kop ? [] : delen, kop, bekend: kop || !vreemd.length };
}
const inTitel = (naam, uit) => {
  const n = naam.toLowerCase();
  if (/\b\w*(?:soep|salade|bouillon|gazpacho)\b/.test(n)) uit.add('soep');
  if (/ontbijt|pannenkoek|havermout|granola|smoothie|omelet|roerei|wentelteef|\bbowl/.test(n) && !/poke/.test(n)) uit.add('ontbijt');
  if (/\b\w*(?:broodje|sandwich|tosti|wrap|toast|quiche|bagel)\b/.test(n)) uit.add('lunch');
  return uit;
};
const RUBRIEK = { ontbijt: 'ontbijt', lunch: 'lunch', hoofdgerecht: 'diner', bbq: 'diner', bijgerecht: 'bijgerecht', saus_dip: 'saus', kruidenmengsel: 'saus', diversen: 'bijgerecht', salade: 'soep', soep: 'soep', voorgerecht: 'tussendoor', snack: 'tussendoor', borrelhapjes: 'tussendoor', tussendoortje: 'tussendoor', dranken: 'drinken', warme_dranken: 'drinken', koude_dranken: 'drinken', dessert: 'toetje', nagerecht: 'toetje', gebak: 'bakken', koek: 'bakken', brood_en_deegwaren: 'bakken' };

/** Een recept van mycasa.nl (Oma's wereld recepten). */
export function zetMyCasa(r) {
  const naam = schoon(r.title || '').replace(/^Oma'?s\s*-\s*/i, '');
  return {
    id: `mc-${r.id}`, taal: 'nl', naam, land: r.country || '', momenten: [...inTitel(naam, new Set((r.categories || []).map((c) => RUBRIEK[c]).filter(Boolean)))],
    ingredienten: (r.ingredients || '').split(/\r?\n/).map((t) => t.replace(/^\s*[-•▢]\s*/, '')).filter((t) => schoon(t)).map((t) => regel(t)),
    stappen: metrisch(r.instructions || '').split(/\r?\n/).map((t) => schoon(t).replace(/^(?:stap\s*)?\d+[.)]\s*/i, '').replace(/^[-•]\s*/, '').trim()).filter((t) => t && !/^[\d.\s-]+$/.test(t)),
    foto: /^\/api\/storage\/public-objects\/[\w./-]+$/.test(r.image_url || '') ? `https://mycasa.nl${r.image_url}` : '', minuten: r.prep_time_minutes || 0,
    bron: { naam: 'MyCasa', url: `https://mycasa.nl/recepten/${encodeURIComponent(r.id)}` },
  };
}

/** Een recept van lekkeremaaltijd.nl. */
export function zetMaaltijd(r) {
  const naam = schoon(r.titel || '').replace(/:.*$/, ''), uit = inTitel(naam, new Set([r.rubriek === 'Bijgerechten' ? 'bijgerecht' : 'diner']));
  return {
    id: `lm-${r.id}`, taal: 'nl', naam, land: r.keuken || '', momenten: [...uit], porties: r.porties || 0, minuten: r.tijden?.totaal_min || 0, foto: '',
    ingredienten: (r.ingredienten || []).map((i) => { const h = [i.hoeveelheid, i.eenheid].filter(Boolean).join(' ').trim(); return h ? regel(i.naam || '', h) : regel(i.naam || ''); }),
    stappen: (r.stappen || []).map((s) => schoon([s.kop, s.tekst].filter(Boolean).join(': '))).filter(Boolean),
    bron: { naam: 'Lekkere Maaltijd', url: /^https:\/\/www\.lekkeremaaltijd\.nl\//.test(r.url || '') ? r.url : 'https://www.lekkeremaaltijd.nl/' },
  };
}

/* ── Ophalen ── */
const kies = (velden) => (m) => Object.fromEntries(velden.filter((k) => m[k]).map((k) => [k, m[k]]));
async function haal(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(20000), credentials: 'omit', referrerPolicy: 'no-referrer' });
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}
/** Voert `taak` uit voor elk item in de rij, met een paar tegelijk. Een taak mag de rij aanvullen of leegmaken. */
const tegelijk = (rij, aantal, taak) => Promise.all(Array.from({ length: aantal }, async () => { for (let x = rij.shift(); x !== undefined; x = rij.shift()) await taak(x); }));

const VAK = 200;   // MyCasa geeft 50 recepten per keer; we lezen een paar stukken van 200 nummers naast elkaar
const BRONNEN = {
  mealdb: {
    zet, haal: async () => { const uit = []; await tegelijk([...LETTERS], 5, async (l) => { const d = await haal(`https://www.themealdb.com/api/json/v1/1/search.php?f=${l}`); if (Array.isArray(d.meals)) uit.push(...d.meals); }); return uit.map(kies(['idMeal', 'strMeal', 'strCategory', 'strInstructions', 'strMealThumb', 'strSource', 'strArea', 'strCountry', ...Array.from({ length: 20 }, (_, i) => [`strIngredient${i + 1}`, `strMeasure${i + 1}`]).flat()])); },
  },
  maaltijd: { zet: zetMaaltijd, haal: async () => (await haal('https://www.lekkeremaaltijd.nl/api/recepten.json')).recepten.map(kies(['id', 'titel', 'url', 'rubriek', 'porties', 'tijden', 'keuken', 'ingredienten', 'stappen'])) },
  mycasa: {
    zet: zetMyCasa, streng: true,
    haal: async () => {
      const uit = new Map(); let volgend = 0, klaar = false;
      await Promise.all(Array.from({ length: 4 }, async () => {
        while (!klaar) {
          const van = volgend; volgend += VAK;
          for (let na = van; na < van + VAK;) {
            const d = await haal(`https://mycasa.nl/api/owr/v1/recipes?limit=50${na ? `&after=${na}` : ''}`);
            for (const r of d.items) uit.set(r.id, r);
            if (!d.next_cursor) { klaar = true; break; }
            if (d.next_cursor <= na) throw new Error('cursor'); else na = d.next_cursor;
          }
        }
      }));
      return [...uit.values()].map(kies(['id', 'title', 'categories', 'ingredients', 'instructions', 'image_url', 'prep_time_minutes', 'country']));
    },
  },
};
const PER_TAAL = { nl: ['maaltijd', 'mycasa'], en: ['mealdb'] };

async function uitKast(naam) { try { return await (await (await caches.open(KAST)).match(`${naam}.json`))?.json() ?? null; } catch { return null; } }
async function inKast(naam, items) { try { await caches.delete('recepten-2'); await (await caches.open(KAST)).put(`${naam}.json`, new Response(JSON.stringify({ datum: Date.now(), items }), { headers: { 'content-type': 'application/json' } })); } catch { /* dan halen we ze de volgende keer weer op */ } }

/** Zet ruwe gegevens om, laat onbetrouwbare recepten weg en deelt de rest in. */
export function maakRecepten(items, vorm, streng = false) {
  const alle = items.map(vorm), weg = streng ? kopieen(alle) : new Set();
  return alle.filter((r) => !weg.has(r) && !mistIets(r)).map((r) => { r.momenten = deelIn(r); return r; });
}

async function laadBron(naam) {
  const { zet: vorm, haal: ophalen, streng } = BRONNEN[naam], oud = await uitKast(naam), maak = (items) => maakRecepten(items, vorm, streng);
  if (oud?.items?.length && Date.now() - oud.datum < WEEK) return maak(oud.items);
  try { const items = await ophalen(); if (!items.length) throw new Error('leeg'); await inKast(naam, items); return maak(items); }
  catch (e) { if (oud?.items?.length) return maak(oud.items); throw e; }
}

const bezig = new Map();
/** Alle recepten in een taal. Valt een bron weg, dan krijg je de andere; pas zonder alle bronnen volgt een fout. */
export function laadRecepten(taal = 'nl') {
  if (!bezig.has(taal)) {
    bezig.set(taal, Promise.allSettled(PER_TAAL[taal].map(laadBron)).then((uit) => {
      const goed = uit.filter((u) => u.status === 'fulfilled').flatMap((u) => u.value);
      if (goed.length < 1 || uit.some((u) => u.status === 'rejected')) bezig.delete(taal);
      if (!goed.length) throw new Error('De recepten ophalen lukt nu niet. Controleer je internet en probeer het opnieuw.');
      return goed;
    }));
  }
  return bezig.get(taal);
}
