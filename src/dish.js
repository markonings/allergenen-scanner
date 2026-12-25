import { ALLERGENEN } from './rules.js';
import { DELEN, GERECHTEN } from './dishes.js';
import { basis, normaal, zoekAllergenen, eigenRegels } from './check.js';

const schoon = (s) => basis(s).replace(/[^\w\s,]/g, ' ').replace(/\s+/g, ' ').trim();
const DIER = ['melk', 'ei', 'vis', 'schaaldier', 'weekdier', 'rund', 'varken', 'kip', 'lam', 'wild', 'gelatine'];
const VEGAN = /\b(?:vegan|veganistische?|plantaardige?)\b/g;
const VULWOORD = new Set('met en of een de het van in op uit bij voor zonder geen a la al extra klein kleine groot grote portie bord bakje glas kop kopje stuk stukje van vers verse warm warme koud koude  gerookte huisgemaakt huisgemaakte lekker lekkere erbij graag dubbel dubbele'.split(' '));

// Alle namen, langste eerst: "pizza margherita" gaat voor "pizza".
const NAMEN = [
  ...GERECHTEN.flatMap((g) => g.namen.map((n) => ({ naam: schoon(n), gerecht: g }))),
  ...Object.entries(DELEN).flatMap(([id, d]) => [d.naam, ...d.namen].map((n) => ({ naam: schoon(n), deel: id }))),
].filter((n) => n.naam).sort((a, b) => b.naam.length - a.naam.length);

function afstandEen(a, b) {   // hooguit één letter verschil, ontbrekend of te veel
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}

function pluk(tekst, bij) {
  let t = ` ${tekst} `;
  for (const n of NAMEN) {
    const plek = t.search(new RegExp(`(?<!\\w)${n.naam}(?!\\w)`));
    if (plek < 0) continue;
    t = `${t.slice(0, plek)}, ${t.slice(plek + n.naam.length)}`;
    bij(n);
  }
  return t;
}

/** Zet een ingetypt gerecht om in aannames: welke delen zitten er meestal en soms in. */
export function herken(invoer) {
  let tekst = schoon(invoer);
  const vegan = VEGAN.test(tekst); VEGAN.lastIndex = 0;
  tekst = tekst.replace(VEGAN, ' ');
  const zonder = [];
  tekst = tekst.replace(/\b(?:zonder|geen)\s+([^,]+?)(?=\s+met\b|,|$)/g, (heel, wat) => {
    if (/^patat(je)?$/.test(wat)) return heel;
    zonder.push(...wat.split(/\s+(?:en|of)\s+/)); return ' ';
  });
  const gerechten = [], meestal = new Set(), soms = new Set();
  const neem = (n) => {
    if (n.deel) return meestal.add(n.deel);
    if (!gerechten.includes(n.gerecht.naam)) gerechten.push(n.gerecht.naam);
    n.gerecht.met.forEach((d) => meestal.add(d)); n.gerecht.soms.forEach((d) => soms.add(d));
  };
  let rest = pluk(tekst, neem);
  // Samenstellingen: "aardbeienijs" bevat ijs. Het eerste deel blijft staan voor de allergenenwoorden.
  for (const w of new Set(rest.split(/[\s,]+/))) {
    const n = w.length > 4 && NAMEN.find((x) => x.naam.length > 2 && x.naam.length < w.length && !x.naam.includes(' ') && w.endsWith(x.naam));
    if (!n) continue;
    neem(n);
    const begin = w.slice(0, -n.naam.length).replace(/(?:en|e|s)$/, '');
    const eerste = NAMEN.find((x) => x.naam === begin || x.naam === w.slice(0, -n.naam.length));
    if (eerste) neem(eerste);
    rest = rest.replace(w, eerste ? '' : w.slice(0, -n.naam.length));
  }
  // Tikfouten, alleen bij langere woorden.
  const gok = [];
  rest = rest.split(/[\s,]+/).map((w) => {
    const n = w.length >= 5 && !VULWOORD.has(w) && !zoekAllergenen(w).length && NAMEN.find((x) => x.naam.length >= 5 && afstandEen(w, x.naam));
    if (!n) return w;
    neem(n); gok.push([w, n.naam]); return '';
  }).join(' ');
  const los = zoekAllergenen(rest);
  const onbekend = rest.split(/\s+/).filter((w) => w.length > 1 && !VULWOORD.has(w) && !zoekAllergenen(w).length);
  const weg = (d) => zonder.some((z) => schoon(DELEN[d].naam).split(' ').includes(z) || DELEN[d].namen.includes(z));
  const maak = (ids, vast) => ids.filter((d) => !weg(d)).map((d) => ({ id: d, naam: DELEN[d].naam, vast, ja: DELEN[d].ja, soms: DELEN[d].soms }));
  let delen = [...maak([...meestal], true), ...maak([...soms].filter((d) => !meestal.has(d)), false)];
  if (delen.some((d) => ['havermelk', 'sojamelk'].includes(d.id))) delen = delen.map((d) => (d.id === 'melk' ? { ...d, vast: false } : d));
  if (vegan && (delen.length || gerechten.length)) {
    const plant = (l) => l.filter((a) => !DIER.includes(a));
    const somsVegan = (d) => (d.id === 'frituur' ? d.soms : plant(d.soms));   // gedeeld vet blijft gedeeld
    const dierlijk = (d) => d.ja.some((a) => DIER.includes(a));
    const vervang = delen.some((d) => d.vast && dierlijk(d));
    delen = delen.filter((d) => !dierlijk(d) || plant(d.ja).length).map((d) => ({ ...d, ja: plant(d.ja), soms: somsVegan(d) }));
    if (vervang) delen.unshift({ id: 'vegan', naam: DELEN.vegan.naam, vast: true, ja: [], soms: DELEN.vegan.soms });
  }
  return { tekst, gerechten, delen, los, onbekend, gok, vegan, herkend: delen.length > 0 || los.length > 0 || gerechten.length > 0 };
}

/** uit: ids van delen waarvan de gebruiker weet dat ze er niet in zitten. */
export function beoordeelGerecht(h, { keuzes, eigen }, uit = new Set()) {
  const aan = h.delen.filter((d) => !uit.has(d.id));
  const treffers = [];
  const actief = ALLERGENEN.filter((a) => ['ja', 'onzeker'].includes(keuzes[a.id])), eigenLijst = eigenRegels(eigen);
  for (const a of actief) {
    const onzeker = keuzes[a.id] === 'onzeker', vast = a.mild && onzeker ? 'letop' : 'rood';
    const zeker = aan.filter((d) => d.vast && d.ja.includes(a.id)).map((d) => d.naam);
    const woord = h.los.find((l) => l.id === a.id)?.woord;
    if (woord) zeker.push(woord);
    const mogelijk = aan.filter((d) => d.soms.includes(a.id) || (!d.vast && d.ja.includes(a.id))).map((d) => d.naam);
    if (zeker.length) treffers.push({ id: a.id, naam: a.naam, niveau: vast, delen: zeker, zeker: true, onzeker });
    else if (mogelijk.length) treffers.push({ id: a.id, naam: a.naam, niveau: 'letop', delen: mogelijk, zeker: false, onzeker });
  }
  for (const r of eigenLijst) {
    const raak = (s) => { r.rx.lastIndex = 0; return r.rx.test(normaal(s)); };
    const zeker = aan.filter((d) => d.vast && raak(d.naam)), mogelijk = aan.filter((d) => !d.vast && raak(d.naam));
    if (zeker.length || raak(h.tekst)) treffers.push({ id: r.id, naam: r.naam, niveau: 'rood', delen: zeker.length ? zeker.map((d) => d.naam) : [r.naam], zeker: true, onzeker: false });
    else if (mogelijk.length) treffers.push({ id: r.id, naam: r.naam, niveau: 'letop', delen: mogelijk.map((d) => d.naam), zeker: false, onzeker: false });
  }
  treffers.sort((a, b) => (a.niveau === 'rood' ? 0 : 1) - (b.niveau === 'rood' ? 0 : 1));
  const leeg = !actief.length && !eigenLijst.length;
  let niveau = 'niets';
  if (treffers.some((t) => t.niveau === 'rood')) niveau = 'rood';
  else if (leeg || !h.herkend) niveau = 'onbekend';
  else if (treffers.length || h.onbekend.length || h.gok.length) niveau = 'letop';
  return { niveau, treffers, leeg };
}

export function suggesties(invoer) {
  const t = schoon(invoer);
  if (t.length < 2) return [];
  const scoor = (g) => Math.min(...g.namen.map((n) => { const s = schoon(n); return s.startsWith(t) ? 0 : s.includes(` ${t}`) ? 1 : 9; }));
  return GERECHTEN.map((g) => [scoor(g), g.naam]).filter(([s]) => s < 9).sort((a, b) => a[0] - b[0]).slice(0, 6).map(([, n]) => n);
}

const opsomming = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} of ${l.at(-1)}`);
/** Vraag voor de bediening. nietVerplicht: hier hoeft een restaurant wettelijk niets over te weten. */
export function vraag({ keuzes, eigen }) {
  const kies = (k) => ALLERGENEN.filter((a) => keuzes[a.id] === k);
  const klein = (a) => a.naam.toLowerCase().replace(/\s*\(e(\d+)\)/, '');
  const ja = kies('ja'), extra = eigenRegels(eigen).map((r) => r.naam), misschien = kies('onzeker').filter((a) => !a.mild);
  const hoofd = ja.length || extra.length ? [...ja.map(klein), ...extra] : misschien.map(klein);
  if (!hoofd.length) return null;
  const noten = ['amandel', 'hazelnoot', 'walnoot', 'cashew', 'pecan', 'para', 'pistache', 'macadamia', 'tarwe'];
  return {
    tekst: `Zit hier ${opsomming(hoofd)} in? Ook in het brood, de saus, de marinade of het bakvet?`,
    ook: ja.length || extra.length ? misschien.map(klein) : [],
    nietVerplicht: [...[...ja, ...misschien].filter((a) => !a.tags && !noten.includes(a.id)).map(klein), ...extra],
  };
}
