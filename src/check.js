import { ALLERGENEN, BEKEND, TWIJFEL, VREEMD } from './rules.js';

export const TALEN = ['nl', 'en', 'de', 'fr', 'es', 'it'];
const alles = (delen) => (delen?.length ? new RegExp(delen.join('|'), 'g') : null);
const maak = (r) => ({ ...r, rx: alles(r.rx), niet: alles(r.niet) });
const REGELS = ALLERGENEN.map(maak);
const TWIJFELS = TWIJFEL.map(maak);

const NIET_EROP = /\b(?:geen|zonder|no|without|keine?|ohne|sans|sin|senza)\s+\w+/g;
const VRIJ_VAN = /\b(?:lactose|laktose|gluten|soja|melk|zuivel|noten)(?:vrije?|frei\w*)\b/g;

// Alleen echte opmaak; "<2%, melk, >3%" is gewone tekst.
const OPMAAK = /<\/?(?:span|b|i|u|em|strong|br|p|div|font|small|sup|sub|a|ul|ol|li)(?:\s[^<>]*)?\/?>/gi;

export function basis(s) {
  return String(s ?? '')
    .replace(OPMAAK, ' ')
    .toLowerCase()
    .replace(/légumes?/g, 'groente')            // Frans voor groente; Engels "legumes" is wel een peulvrucht
    .replace(/ß/g, 'ss').replace(/œ/g, 'oe').replace(/æ/g, 'ae')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/_/g, ' ').replace(/[^\S\n]+/g, ' ')
    .replace(/[\w]+-(?:vrije?|free|frei\w*)\b/g, ' ')
    .replace(VRIJ_VAN, ' ');
}

/** Zoals basis(), maar zonder ontkenningen op het etiket ("geen pinda"). */
export function normaal(s) {
  return basis(s)
    .replace(/\bsenza\s+latte,?\s+(?:e\s+)?(?:suoi\s+)?derivati(?:\s+del\s+latte)?/g, ' ')
    // Ontkenning: alleen het eerstvolgende woord, zodat "zonder suiker, melk" rood blijft.
    .replace(NIET_EROP, ' ');
}

// Uitzonderingen gelden per regel: "amandel" en "melk" onder elkaar zijn twee ingrediënten.
// Een regel die eindigt op een koppelteken of een woord als "de" loopt door.
const REGELEINDE = /(?<!(?:-|\b(?:de|di|du|d.|of|van))[^\S\n]*)\n/;
const zonderSchijn = (tekst, niet, door) => (niet ? tekst.split(REGELEINDE).map((r) => r.replace(niet, door)).join('\n') : tekst);

const zoek = (regel, tekst) => {
  if (!regel.rx) return null;
  const t = zonderSchijn(tekst, regel.niet, ' | ');
  return t.match(regel.rx)?.[0].trim() ?? null;
};

/** Allergenen die letterlijk in een korte tekst staan. */
export const zoekAllergenen = (tekst) => { const n = normaal(tekst); return REGELS.map((r) => ({ id: r.id, woord: zoek(r, n) })).filter((t) => t.woord); };

// "Kan sporen van X bevatten" en varianten, tot het einde van de zin. Stopt ook bij een haakje:
// liever een spoor te streng beoordelen dan een ingrediënt te soepel.
const BEGIN = [
  '\\bkan\\b[^.;\\n]{0,140}?\\bbevatten', '\\bkan\\s+(?:sporen|bevatten)', '\\bbevat\\s+mogelijk', '\\bsporen\\s+van', '\\b(?:geproduceerd|gemaakt|verwerkt|bereid|verpakt)\\s+in\\s+een',
  '\\bmay\\s+(?:also\\s+)?contain', '\\btraces?\\s+of', '\\b(?:made|produced|manufactured|packed)\\s+in\\s+a',
  '\\bkann\\b[^.;\\n]{0,140}?\\benthalten', '\\bkann\\s+spuren', '\\bspuren\\s+von',
  '\\bpeut\\s+contenir', '\\btraces\\s+(?:eventuelles\\s+)?d', '\\bpuede\\s+contener', '\\btrazas', '\\bpuo\\s+contenere', '\\btracce',
].join('|');
const SPOREN = new RegExp(`(?:${BEGIN})(?:[^.;)\\n]|\\.(?=\\d))*?(?=[;)\\n]|\\.(?!\\d)|\\bingredi|\\bzutaten|$)`, 'g');
export function splits(tekst) {
  const sporen = [];
  const rest = tekst.replace(SPOREN, (m) => { sporen.push(m); return ' . '; });
  return { rest, sporen: sporen.join('\n') };
}

const alsTekst = (tags) => (tags || []).map((t) => String(t).replace(/^\w\w:/, '').replace(/-/g, ' ')).join('\n');
const GEWOON = /\b(?:water|suiker|zout|\w*olie|\w*meel|bloem|sugar|salt|oil|flour|zucker|\w*salz|ol|\w*mehl|wasser|eau|sucre|sel|huile|farine|agua|azucar|sal|aceite|harina|acqua|zucchero|sale|olio|farina|cacao|cocoa|kakao)\b/g;

// Grenzen gemeten op ruim 600 echte etiketten in tien talen.
const MIN_BEGREPEN = 0.5, MAX_VREEMD = 0.1;
const KENT = new RegExp([...BEKEND, ...[...ALLERGENEN, ...TWIJFEL].flatMap((r) => r.rx || [])].join('|'), 'g');
const ANDERS = new RegExp(VREEMD.join('|'));

/** Hoeveel van de ingrediënten kent de app zelf? `deel` van 0 tot 1; `vreemd` is het aandeel uit een taal die de app niet leest. */
export function begrepen(tekst) {
  const stukken = tekst.split(/[,;:.()[\]{}*\n%|/\u2022]|\s-\s/).map((x) => x.trim()).filter((x) => /\p{L}{2}/u.test(x) || /\be\s?\d{3}/.test(x));
  // Een lang stuk zonder leestekens telt zwaarder: één bekend woord maakt het niet leesbaar.
  let n = 0, deel = 0, vreemd = 0;
  for (const x of stukken) {
    const gewicht = Math.ceil(x.split(' ').length / 5);
    n += gewicht;
    if (ANDERS.test(x)) vreemd += gewicht; else deel += Math.min(gewicht, x.match(KENT)?.length ?? 0);
  }
  return { deel: deel / (n || 1), vreemd: vreemd / (n || 1) };
}

// 'goed', 'deels', 'onleesbaar' of 'ontbreekt'
function leesbaar(tekst, product) {
  if (!tekst.trim()) return 'ontbreekt';
  const bekend = Number(product.known_ingredients_n) || 0, totaal = bekend + (Number(product.unknown_ingredients_n) || 0);
  // Zonder de herkende ingrediënten van de database moet de app het met de tekst zelf doen.
  const { deel, vreemd } = begrepen(tekst), zelf = deel >= MIN_BEGREPEN && vreemd < MAX_VREEMD;
  if (!totaal) return zelf ? 'goed' : 'onleesbaar';
  if (!product.ingredients_original_tags?.length && vreemd >= MAX_VREEMD) return 'onleesbaar';
  if (bekend / totaal >= 0.75) return 'goed';
  return new Set(tekst.match(GEWOON)).size >= 3 ? 'deels' : 'onleesbaar';
}

export const eigenRegels = (eigen) => String(eigen || '').split(/[,;\n]/).map((w) => w.trim()).filter((w) => w.length > 1)
  .map((w) => ({ id: `eigen:${w}`, naam: w, rx: new RegExp(`(?<!\\w)${normaal(w).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\w*`, 'g') }));

/** Beoordeelt een product van Open Food Facts. niveau: 'rood' | 'onbekend' | 'letop' | 'niets'. */
export function beoordeel(product, { keuzes, sporen: sporenNiveau, eigen, soort = {} }) {
  const bronTekst = [product.ingredients_text, ...TALEN.map((t) => product[`ingredients_text_${t}`])].filter(Boolean);
  const tekst = normaal([...new Set(bronTekst)].join('\n'));
  const status = leesbaar(tekst, product);
  const ingredienten = splits(`${tekst}\n${normaal(alsTekst(product.ingredients_original_tags))}`);
  const lijst = normaal(alsTekst(product.allergens_tags)), sporenlijst = normaal(alsTekst(product.traces_tags));
  const naam = normaal(product.product_name);
  const heeft = (tags, r) => (r.tags || []).some((t) => (tags || []).includes(t));

  const actief = [...REGELS.filter((r) => ['ja', 'onzeker'].includes(keuzes[r.id])), ...eigenRegels(eigen)];
  const treffers = [];
  const meld = (r, niveau, bron, woord) => treffers.push({ id: r.id, naam: r.naam, uitleg: r.uitleg, niveau, bron, woord, onzeker: keuzes[r.id] === 'onzeker', intolerantie: soort[r.id] === 'intolerantie' });

  for (const r of actief) {
    const vast = r.mild && keuzes[r.id] === 'onzeker' ? 'letop' : 'rood';
    const inIngredient = zoek(r, ingredienten.rest);
    const inSpoor = zoek(r, ingredienten.sporen);
    const opLijst = heeft(product.allergens_tags, r) || zoek(r, lijst);
    const opSporenlijst = heeft(product.traces_tags, r) || zoek(r, sporenlijst);
    if (inIngredient) meld(r, vast, 'ingredient', inIngredient);
    else if (opLijst && !(inSpoor && opSporenlijst)) meld(r, vast, 'allergenenlijst');
    else if (inSpoor || opSporenlijst) meld(r, sporenNiveau === 'rood' && vast === 'rood' && soort[r.id] !== 'intolerantie' ? 'rood' : 'letop', 'sporen', inSpoor);
    else if (zoek(r, naam)) meld(r, 'letop', 'naam', zoek(r, naam));
  }
  const rood = new Set(treffers.filter((t) => t.niveau === 'rood').map((t) => t.id));
  for (const r of TWIJFELS) {
    const gekozen = r.voor.filter((id) => ['ja', 'onzeker'].includes(keuzes[id]));
    if (!gekozen.length || r.voor.some((id) => rood.has(id))) continue;
    const woord = zoek(r, splits(tekst).rest);
    if (woord || heeft(product.allergens_tags, r)) meld(r, 'letop', 'twijfel', woord);
    else if (zoek(r, ingredienten.sporen) || heeft(product.traces_tags, r)) meld(r, 'letop', 'sporen');
  }
  treffers.sort((a, b) => (a.niveau === 'rood' ? 0 : 1) - (b.niveau === 'rood' ? 0 : 1));

  let niveau = 'niets';
  if (rood.size) niveau = 'rood';
  else if (!actief.length || status === 'ontbreekt' || status === 'onleesbaar') niveau = 'onbekend';
  else if (treffers.length || status === 'deels') niveau = 'letop';
  return { niveau, treffers, status: actief.length ? status : 'leeg' };
}

/** Overgenomen etikettekst als product. Bij een afbreekstreepje lezen we het woord ook aan elkaar. */
export function vanEtiket(tekst) {
  const t = String(tekst).trim(), heel = t.replace(/[-\u00ad\u2010\u2011]\s*\n\s*/g, '');
  return { ingredients_text: t, ingredients_text_nl: heel === t ? '' : heel };
}

/** Posities [begin, eind] van gevonden woorden in de oorspronkelijke tekst. Alleen om te tonen; het oordeel komt uit beoordeel(). */
export function vindplaatsen(tekst, { keuzes, eigen }) {
  // Letter voor letter omzetten, zodat elke plek in de kale tekst terug te vinden is.
  let kaal = '';
  const plek = [];
  [...tekst].reduce((i, c) => {
    const k = c.toLowerCase().replace('ß', 'ss').replace('œ', 'oe').replace('æ', 'ae').replace('_', ' ').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    for (const _ of k) plek.push([i, i + c.length]);
    kaal += k;
    return i + c.length;
  }, 0);
  const streep = (m) => '|'.repeat(m.length), dek = (t, rx) => t.replace(rx, streep);
  kaal = dek(dek(kaal, NIET_EROP), VRIJ_VAN);
  const kies = (id) => ['ja', 'onzeker'].includes(keuzes[id]);
  const stukken = [];
  for (const r of [...REGELS.filter((x) => kies(x.id)), ...TWIJFELS.filter((x) => x.voor.some(kies)), ...eigenRegels(eigen)]) {
    if (!r.rx) continue;
    for (const m of zonderSchijn(kaal, r.niet, streep).matchAll(r.rx)) if (m[0].trim()) stukken.push([plek[m.index][0], plek[m.index + m[0].length - 1][1]]);
  }
  return stukken.sort((a, b) => a[0] - b[0]).reduce((uit, s) => {
    const vorig = uit.at(-1);
    if (vorig && s[0] <= vorig[1]) vorig[1] = Math.max(vorig[1], s[1]); else uit.push([...s]);
    return uit;
  }, []);
}
