// Haalt de voedselwaarschuwingen van nvwa.nl op naar data/terugroep.json. Draait elke dag via .github/workflows/terugroep.yml.
// De tekst op nvwa.nl is vrij te gebruiken (CC0), foto's niet; die slaan we niet op.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { geldigeCode } from '../src/api.js';

const SITE = 'https://www.nvwa.nl', DOEL = new URL('../data/terugroep.json', import.meta.url), DAG = 864e5;

const TEKENS = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', eacute: 'é', egrave: 'è', euml: 'ë', iuml: 'ï', ouml: 'ö', uuml: 'ü', auml: 'ä', ccedil: 'ç', ecirc: 'ê', agrave: 'à' };
const teken = (s) => s.replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (h, x, d, n) => (x ? String.fromCodePoint(parseInt(x, 16)) : d ? String.fromCodePoint(Number(d)) : TEKENS[n] ?? h));
const tekst = (html) => teken(html.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/<\/(?:p|li|h\d|div|td|tr)>|<br[^>]*>/g, '\n').replace(/<[^>]+>/g, ' ')).replace(/[\u00ad\u200b\u2060]/g, '').replace(/[^\S\n]+/g, ' ').replace(/ ?\n\s*/g, '\n').trim();

/** Geldige streepjescodes, altijd als EAN-8 of EAN-13. */
export function codesIn(t) {
  const uit = new Set();
  for (const regel of t.split('\n')) {
    const kort = /streepjes|barcode|\bean\b/i.test(regel);
    for (const [n] of regel.matchAll(/(?<!\d)\d{8,14}(?!\d)/g)) {
      const c = n.length === 14 && n[0] === '0' ? n.slice(1) : n;
      if (c.length === 8 && !kort) continue;
      if (/^2\d{12}$/.test(c)) uit.add(c);   // winkelnummer: het controlecijfer klopt in de waarschuwing vaak niet
      else if (geldigeCode(c)) uit.add(c.length === 12 ? `0${c}` : c);
    }
  }
  return [...uit];
}

export const links = (xml) => [...new Set([...xml.matchAll(/https:\/\/www\.nvwa\.nl\/actueel\/nieuws\/\d{4}\/\d\d\/\d\d\/[\w-]*veiligheidswaarschuwing[\w-]*/g)].map((m) => m[0]))];

/** Eén pagina, of null als het geen eten is. */
export function ontleedPagina(html, url) {
  const titel = tekst(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || '').replace(/^veiligheidswaarschuwing:?\s*/i, '');
  const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] || '', heel = tekst(main);
  const intro = tekst(main.match(/class="intro"[^>]*>([\s\S]*?)(?=<h2|<\/main>)/)?.[1] || '').split('\n').filter((r) => r && !/^bekijk de (?:waarschuwing|mededeling)/i.test(r)).join(' ');
  if (!titel || !intro) throw new Error(`Pagina niet te lezen: ${url}`);
  if (/veiligheidswaarschuwingen over consumentenartikelen/i.test(heel) && !/veiligheidswaarschuwingen over (?:voeding|levensmiddelen)/i.test(heel)) return null;
  return { url, datum: url.match(/nieuws\/(\d{4})\/(\d\d)\/(\d\d)/).slice(1).join('-'), titel, tekst: intro.slice(0, 600), codes: codesIn(heel) };
}

export const voegSamen = (oud, nieuw) => [...new Map([...oud, ...nieuw].map((w) => [w.url, w])).values()].sort((a, b) => b.datum.localeCompare(a.datum) || a.titel.localeCompare(b.titel));

async function haal(url) {
  for (let poging = 1; ; poging++) {
    try { const r = await fetch(url, { signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(`${url}: ${r.status}`); return await r.text(); }
    catch (e) { if (poging === 3) throw e; await new Promise((ok) => setTimeout(ok, 2000 * poging)); }
  }
}
async function alle(rij, taak) { const uit = [], wacht = [...rij]; await Promise.all(Array.from({ length: 4 }, async () => { for (let x; (x = wacht.shift());) uit.push(await taak(x)); })); return uit; }

async function draai() {
  const oud = existsSync(DOEL) ? JSON.parse(readFileSync(DOEL, 'utf8')) : { items: [], geenEten: [] }, vandaag = new Date().toISOString().slice(0, 10);
  const kaarten = [...(await haal(`${SITE}/sitemap.xml`)).matchAll(/<loc>(https:\/\/www\.nvwa\.nl\/[^<]+)<\/loc>/g)].map((m) => m[1]);
  const gevonden = [...new Set((await alle([`${SITE}/actueel/veiligheidswaarschuwingen`, ...kaarten], haal)).flatMap((t) => links(t.replace(/href="\//g, `href="${SITE}/`))))];
  // Zoveel minder dan eerst betekent dat de site is veranderd. Dan liever een mislukte taak dan een stille halve lijst.
  const bekend = new Set([...oud.items.map((w) => w.url), ...(oud.geenEten || [])]);
  if (gevonden.length < 50 || gevonden.length < bekend.size * 0.5) throw new Error(`Slechts ${gevonden.length} waarschuwingen gevonden, eerder ${bekend.size}.`);
  // Nieuwe pagina's, en die van de laatste twee weken opnieuw: daar vult de NVWA nog gegevens aan.
  const vers = (u) => Date.now() - Date.parse(u.match(/nieuws\/(\d{4}\/\d\d\/\d\d)/)[1].replaceAll('/', '-')) < 14 * DAG;
  const lezen = gevonden.filter((u) => !bekend.has(u) || vers(u)), geenEten = new Set(oud.geenEten || []), nieuw = [], mislukt = [];
  await alle(lezen, async (u) => { try { const w = ontleedPagina(await haal(u), u); if (w) { nieuw.push(w); geenEten.delete(u); } else geenEten.add(u); } catch (e) { mislukt.push(e.message); } });
  if (mislukt.length > lezen.length / 4) throw new Error(`Te veel onleesbare pagina's:\n${mislukt.join('\n')}`);
  const items = voegSamen(oud.items.filter((w) => !geenEten.has(w.url)), nieuw);
  // Alleen opslaan bij nieuws, of als de datum bijna te oud is voor de app (7 dagen).
  const anders = JSON.stringify(items) !== JSON.stringify(oud.items);
  if (anders || !oud.opgehaald || Date.now() - Date.parse(oud.opgehaald) >= 3 * DAG) {
    mkdirSync(new URL('./', DOEL), { recursive: true });
    writeFileSync(DOEL, `{"opgehaald":"${vandaag}","bron":"${SITE}/actueel/veiligheidswaarschuwingen","items":[\n${items.map((w) => JSON.stringify(w)).join(',\n')}\n],"geenEten":${JSON.stringify([...geenEten].sort(), null, 0)}}\n`);
  }
  console.log(`${items.length} voedselwaarschuwingen, ${items.filter((w) => w.codes.length).length} met streepjescode, ${lezen.length} pagina's gelezen.${mislukt.length ? ` Niet gelukt:\n${mislukt.join('\n')}` : ''}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await draai();
