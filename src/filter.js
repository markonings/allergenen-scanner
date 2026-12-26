// Deelt recepten in en filtert de lijst. Rubrieken van de receptensites kloppen vaak niet, dus titel en ingrediënten tellen mee.
const SAUS = /(?:saus|sauzen|sausje|dip|dips|dipje|dressing|marinade|pesto|chutney|compote|mayonaise|mayo|aioli|aliolie|gremolata|chimichurri|vinaigrette|guacamole|hummus|humus|houmous|tapenade|salsa|relish|ketchup|kruidenmix|rub|spread|boemboe|tzatziki|muhammara|(?<!a)jam|confituur|gomasio|sauce|pickle|seasoning)$/;
const DRANK = /^(?:cocktail|mocktail|lassi|smoothies?|limonade|ijsthee|icetea|frappe|milkshake|punch|sangria|koffie|thee|chai|mojito|lemonade|caipirinha|gluhwein|(?:choco|chocolade|amandel|haver|kurkuma)melk)$/;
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
  const titel = plat(r.naam), kop = titel.split(/\s+(?:met|in|uit|van|voor|op|with|for|and|en|&)\s+|[(,:]|\s-\s/)[0].trim(), woorden = kop.split(/[\s/-]+/).filter(Boolean);
  const eerste = woorden[0] || '', laatste = woorden.at(-1) || '', n = namen(r), hartig = [...n].some((x) => HARTIG.has(x)), rand = (rx) => rx.test(eerste) || rx.test(laatste);
  if (r.momenten.includes('drinken') || rand(DRANK)) return ['drinken', ...(/smoothie/.test(titel) ? ['ontbijt'] : [])];
  if (!HOOFD.test(kop) && (rand(SAUS) || woorden.some((w) => /marinade$/.test(w)) || (eerste === 'sambal' && !/goreng/.test(kop)))) return ['saus'];
  if (r.momenten.includes('saus')) return r.momenten.length > 1 && !hartig ? r.momenten : ['saus'];
  if (/deeg$/.test(laatste) && woorden.length < 4) return ['bakken'];
  if (r.momenten.includes('diner') && !hartig && !/pannenk|pannek|poffert|wentelteef|salad|khachapuri|msemen|vetkoek|bread|dumpling|pizza|pasta|risotto|quiche/.test(titel) && [...n].some((x) => ZOET.has(x))) {
    const rest = r.momenten.filter((m) => m !== 'diner'); return rest.some((m) => m === 'toetje' || m === 'bakken') ? rest : [...rest, 'toetje'];
  }
  return r.momenten;
}

export const SOORTEN = [['vega', 'Vegetarisch'], ['kip', 'Kip'], ['vlees', 'Vlees'], ['vis', 'Vis']].map(([id, naam]) => ({ id, naam }));
export function soorten(r) {
  const n = [...namen(r)], uit = [];
  if (n.some((x) => KIP.has(x))) uit.push('kip');
  if (n.some((x) => VLEES.has(x))) uit.push('vlees');
  if (n.some((x) => VIS.has(x))) uit.push('vis');
  if (!r.ingredienten.some((i) => i.delen.some((d) => d.bevat.some((a) => DIER.includes(a))))) uit.push('vega');
  return uit;
}

/** keuze = { soort, snel, zoek }. Elk zoekwoord moet in de titel of een ingrediënt staan. Korte woorden (ui, ei) tellen alleen als heel woord, anders vindt "ui" ook "kruiden". */
export function filter(lijst, { soort = '', snel = false, zoek = '' }) {
  const w = plat(zoek).split(/[^a-z0-9]+/).filter(Boolean);
  return lijst.filter((r) => (!soort || soorten(r).includes(soort)) && (!snel || (r.minuten > 0 && r.minuten <= 30))
    && (!w.length || (() => { const t = plat([r.naam, ...r.ingredienten.map((i) => `${i.naam} ${i.en || ''}`)].join(' ')); return w.every((x) => (x.length > 2 ? t.includes(x) : new RegExp(`(?<![a-z])${x}(?:en|eren)?(?![a-z])`).test(t))); })()));
}
