// Deelt recepten in en filtert de lijst. Rubrieken van de receptensites kloppen vaak niet, dus titel en ingrediënten tellen mee.
import { inLopendeTekst } from './eten.js';
import { KEUKENS, GERECHTEN, keukens, gerechten } from './keuken.js';

const SAUS = /(?:saus|sauzen|sausje|dip|dips|dipje|dressing|marinade|pesto|chutney|compote|mayonaise|mayo|aioli|aliolie|gremolata|chimichurri|vinaigrette|guacamole|hummus|humus|houmous|tapenade|salsa|relish|ketchup|kruidenmix|rub|spread|boemboe|tzatziki|muhammara|(?<!a)jam|confituur|gomasio|sauce|pickle|seasoning)$/;
const DRANK = /^(?:cocktail|mocktail|lassi|smoothies?|limonade|ijsthee|icetea|frappe|milkshake|punch|sangria|koffie|thee|chai|mojito|lemonade|caipirinha|gluhwein|(?:choco|chocolade|amandel|haver|kurkuma)melk)$/;
// Titels die de receptensites op een verkeerde plek zetten. De eerste regel die past, telt.
const PLEK = [
  [/^\d+ (?:\w+ )?recepten/, []],
  [/^(?:baba ganoush|chermoula|pico de gallo|mole\b|raita|harissa|ezme|hollandaise|basisrecept hollandaise|jus$|ravigote|roux$|aji de aguacate|achiote oil|creamy aji|prahok|zigeuner)/, ['saus']],
  [/^(?:oven ?friet|friet|hete friet|geroosterde (?:aardappel|pompoen|broccoli|tomaat)|gebakken safraan rijst|filipijnse sinangag|mexicaanse rijst|amerikaanse barbecuerijst|pilaf|kouseband met|chips anders|warmoes|frijoles refritos|aardappelgratin|gratin dauphinois|patatas asadas|champinones al ajillo|milho cozido|esquites|prei en groene asperges|gegrilde aubergine van|yorkshire pudding|carciofi alla|bakbana|komkommer-dillesalade|oosterse koolsalade)/, ['bijgerecht']],
  [/^(?:garnalencocktail|gerookte kipcocktail|meloen met ham|tartaar van|carpaccio|escargots|badrijani|gravlax|gevulde druivenbladeren|provoleta|croquetas|bolinhos|gegrild stokbrood|camembertfondue)/, ['tussendoor']],
  [/^(?:pavlova|suspiros|waldorf(?!s)|macaroni pudding)/, ['toetje']],
  [/^(?:poffertjes|wentelteefjes|crepes|beghrir|msemen|american pancakes|luchtige pannenkoekjes met karnemelk|pannenkoek spiesjes)/, ['ontbijt', 'toetje']],
];
const BROOD = /\b(?:focaccia|naan|injera|khobz|paratha|manakish|piadina|msemen|pide|pissaladiere|quiche|empanadas?|pizza)\b|(?<!krenten)\b[a-z]*brood\b(?! met)/;
const HOOFD = /bowl|salade|salad\b|udang|pasta|spaghetti|macaroni|tagliatelle|penne|orzo|rijst|noedels|\bkip\b|zalm|gehakt|garnalen|friet|burger|chicken|beef|pork|lamb|fish|prawns?|noodles|rice|\begg/;
const ZOET = new Set(['suiker', 'honing', 'vanille', 'vanillesuiker', 'ahornsiroop', 'stroop', 'chocolade', 'melkchocolade', 'gecondenseerde melk', 'cacaopoeder', 'dulce de leche', 'koekjes', 'jam']);
const VLEES = new Set(['rundvlees', 'lams- of geitenvlees', 'varkensvlees', 'spek of ham', 'worst', 'cornedbeef', 'vlees, soort onbekend', 'gehakt (vaak rund en varken)', 'wild']);
const KIP = new Set(['kip of ander gevogelte', 'kalkoenham']);
const VIS = new Set(['vis', 'gezouten of gerookte vis', 'garnalen, krab of kreeft', 'schelpdieren of inktvis', 'zeevruchtenmix', 'surimi']);
const HARTIG = new Set([...VLEES, ...KIP, ...VIS, 'ui', 'knoflook', 'kippenbouillon', 'runderbouillon', 'groentebouillon', 'bouillonblokje', 'visbouillon', 'sojasaus', 'mosterd', 'tomaat', 'tomatensaus', 'kool', 'spinazie', 'paddenstoelen', 'pittige saus', 'kerrie', 'olijven', 'bonen', 'linzen', 'kikkererwten', 'erwt', 'aardappel', 'wortel', 'paprika of chilipeper', 'vissaus']);
const DIER = ['rund', 'varken', 'kip', 'lam', 'wild', 'vis', 'schaaldier', 'weekdier', 'gelatine'];

const namen = (r) => new Set(r.ingredienten.flatMap((i) => i.delen.map((d) => d.naam)));
const plat = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '');

/** Verbetert de momenten van een recept: een saus is geen diner, een cocktail ook niet. */
export function deelIn(r) {
  const uit = plek(r);
  if (r.taal !== 'nl' || !uit.some((m) => m === 'diner' || m === 'bijgerecht')) return uit;
  // De Nederlandse bron kent geen lunch of bakken: soep, salade, belegd brood en hartige taart zijn ook lunch.
  const t = plat(r.naam), soort = gerechten({ ...r, ingredienten: [] });
  return [...new Set([...uit, ...(soort.some((g) => ['soep', 'salade', 'brood', 'pizza'].includes(g)) ? ['lunch'] : []), ...(soort.includes('soep') || (soort.includes('salade') && !/bowl/.test(t)) ? ['soep'] : []), ...(BROOD.test(t) ? ['bakken'] : [])])];
}
function plek(r) {
  const titel = plat(r.naam), kop = titel.split(/\s+(?:met|in|uit|van|voor|op|with|for|and|en|&)\s+|[(,:]|\s-\s/)[0].trim(), woorden = kop.split(/[\s/-]+/).filter(Boolean);
  const eerste = woorden[0] || '', laatste = woorden.at(-1) || '', n = namen(r), hartig = [...n].some((x) => HARTIG.has(x)), rand = (rx) => rx.test(eerste) || rx.test(laatste);
  const vast = PLEK.find(([rx]) => rx.test(titel.replace(/^oma'?s?[\s:-]+/, '')));
  if (vast) return vast[1];
  if (r.momenten.includes('drinken') || rand(DRANK)) return ['drinken', ...(/smoothie/.test(titel) ? ['ontbijt'] : [])];
  if (!HOOFD.test(kop) && (rand(SAUS) || woorden.some((w) => /marinade$/.test(w)) || (eerste === 'sambal' && !/goreng/.test(kop)))) return ['saus'];
  if (r.momenten.includes('saus')) return r.momenten.length > 1 && !hartig ? r.momenten : ['saus'];
  if (/deeg$/.test(laatste) && woorden.length < 4) return ['bakken'];
  if (r.momenten.includes('diner') && !hartig && !/pannenk|pannek|poffert|wentelteef|salad|khachapuri|msemen|vetkoek|bread|dumpling|pizza|pasta|risotto|quiche/.test(titel) && [...n].some((x) => ZOET.has(x))) {
    const rest = r.momenten.filter((m) => m !== 'diner'); return rest.some((m) => m === 'toetje' || m === 'bakken') ? rest : [...rest, 'toetje'];
  }
  return r.momenten;
}

/* ── Filters ── */
const nogDier = new WeakMap();
/** Dierlijke stoffen uit de ingrediënten, de titel en de bereiding samen. */
function dierlijk(r) {
  if (!nogDier.has(r)) nogDier.set(r, new Set([...r.ingredienten.flatMap((i) => i.delen.flatMap((d) => d.bevat)), ...inLopendeTekst(r.stappen.join('\n'), r.taal)]));
  return nogDier.get(r);
}
export const SOORTEN = [['vegan', 'Vegan'], ['vega', 'Vegetarisch'], ['kip', 'Kip'], ['vlees', 'Vlees'], ['vis', 'Vis']].map(([id, naam]) => ({ id, naam }));
export function soorten(r) {
  const n = [...namen(r)], uit = [];
  if (n.some((x) => KIP.has(x))) uit.push('kip');
  if (n.some((x) => VLEES.has(x))) uit.push('vlees');
  if (n.some((x) => VIS.has(x))) uit.push('vis');
  if (uit.length || n.includes('kikkerbillen')) return uit;
  const d = dierlijk(r);
  if (DIER.some((a) => d.has(a))) return uit;
  uit.push('vega');
  // Vegan is strenger: ook geen producten waar vaak melk of ei in zit, zoals margarine en brood met onbekend recept.
  if (!d.has('melk') && !d.has('ei') && !n.includes('honing')) uit.push('vegan');
  return uit;
}
export const TIJDEN = [20, 30, 45, 60].map((n) => ({ id: String(n), naam: `Tot ${n} minuten` }));

const GROEPEN = { soort: soorten, keuken: keukens, gerecht: gerechten, tijd: (r) => TIJDEN.filter((t) => r.minuten > 0 && r.minuten <= +t.id).map((t) => t.id) };
const bewaard = Object.fromEntries(Object.keys(GROEPEN).map((k) => [k, new WeakMap()]));
const label = (groep, r) => { const m = bewaard[groep]; if (!m.has(r)) m.set(r, GROEPEN[groep](r)); return m.get(r); };
/** De filters van het scherm, in volgorde. */
export const FILTERS = [
  { id: 'soort', naam: 'Eten', alles: 'Alles', opties: SOORTEN }, { id: 'keuken', naam: 'Keuken', alles: 'Alle keukens', opties: KEUKENS },
  { id: 'gerecht', naam: 'Gerecht', alles: 'Alle gerechten', opties: GERECHTEN }, { id: 'tijd', naam: 'Tijd', alles: 'Maakt niet uit', opties: TIJDEN },
];
/** Hoeveel recepten elke optie van een groep oplevert, met de andere filters aan. */
export function tel(lijst, keuze, groep) {
  const uit = {};
  for (const r of filter(lijst, { ...keuze, [groep]: '' })) for (const x of label(groep, r)) uit[x] = (uit[x] || 0) + 1;
  return uit;
}

/** keuze = { soort, keuken, gerecht, tijd, zoek }. Elk zoekwoord moet in de titel of een ingrediënt staan. Korte woorden (ui, ei) tellen alleen als heel woord, anders vindt "ui" ook "kruiden". */
export function filter(lijst, keuze) {
  const w = plat(keuze.zoek || '').split(/[^a-z0-9]+/).filter(Boolean), aan = Object.keys(GROEPEN).filter((g) => keuze[g]);
  return lijst.filter((r) => aan.every((g) => label(g, r).includes(keuze[g]))
    && (!w.length || (() => { const t = plat([r.naam, ...r.ingredienten.map((i) => `${i.naam} ${i.en || ''}`)].join(' ')); return w.every((x) => (x.length > 2 ? t.includes(x) : new RegExp(`(?<![a-z])${x}(?:en|eren)?(?![a-z])`).test(t))); })()));
}
