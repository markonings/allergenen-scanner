import { ALLERGENEN } from './rules.js';

const SLEUTEL = 'allergenen-v1';
const JA = ['melk', 'soja', 'erwt'];
const ONZEKER = ['pinda', 'lupine', 'kikkererwt', 'linzen', 'bonen', 'johannes', 'guar', 'tara', 'fenegriek', 'arabisch', 'zoethout'];
const KEUZES = ['nee', 'onzeker', 'ja'];

export const STANDAARD = {
  keuzes: Object.fromEntries(ALLERGENEN.map((a) => [a.id, JA.includes(a.id) ? 'ja' : ONZEKER.includes(a.id) ? 'onzeker' : 'nee'])),
  sporen: 'letop',
  eigen: '',
  soort: {},   // { id: 'intolerantie' }; wat er niet in staat is een allergie
};

export function lees(opslag = globalThis.localStorage) {
  let r = null;
  try { r = JSON.parse(opslag.getItem(SLEUTEL)); } catch { /* geblokkeerd of kapot: standaard */ }
  const keuzes = { ...STANDAARD.keuzes };
  for (const id of Object.keys(keuzes)) if (KEUZES.includes(r?.keuzes?.[id])) keuzes[id] = r.keuzes[id];
  return { keuzes, sporen: r?.sporen === 'rood' ? 'rood' : 'letop', eigen: typeof r?.eigen === 'string' ? r.eigen : '', soort: Object.fromEntries(Object.keys(keuzes).filter((id) => r?.soort?.[id] === 'intolerantie').map((id) => [id, 'intolerantie'])) };
}

/** false als de browser niet wil bewaren. */
export function bewaar(instellingen, opslag = globalThis.localStorage) {
  try { opslag.setItem(SLEUTEL, JSON.stringify(instellingen)); return true; } catch { return false; }
}

export function samenvatting({ keuzes, eigen }) {
  const met = (k) => ALLERGENEN.filter((a) => keuzes[a.id] === k).map((a) => a.naam);
  return { ja: [...met('ja'), ...eigen.split(/[,;\n]/).map((w) => w.trim()).filter((w) => w.length > 1)], onzeker: met('onzeker') };
}

// Verhoog het nummer als de tekst van de waarschuwing wezenlijk verandert: dan vraagt de app opnieuw om bevestiging.
const GELEZEN = 'allergenen-waarschuwing-1';
export function isGelezen(opslag = globalThis.localStorage) { try { return opslag.getItem(GELEZEN) === 'ja'; } catch { return false; } }
export function zetGelezen(opslag = globalThis.localStorage) { try { opslag.setItem(GELEZEN, 'ja'); } catch { /* dan vraagt de app het de volgende keer weer */ } }

// Stap 1 gedaan: daarna opent de app op het startscherm.
const KLAAR = 'allergenen-klaar-1';
export function isKlaar(opslag = globalThis.localStorage) { try { return opslag.getItem(KLAAR) === 'ja'; } catch { return false; } }
export function zetKlaar(opslag = globalThis.localStorage) { try { opslag.setItem(KLAAR, 'ja'); } catch { /* dan begint de app weer bij stap 1 */ } }

const TAAL = 'allergenen-taal';
export function leesTaal(opslag = globalThis.localStorage) { try { return opslag.getItem(TAAL) || 'nl'; } catch { return 'nl'; } }
export function bewaarTaal(code, opslag = globalThis.localStorage) { try { opslag.setItem(TAAL, code); } catch { /* dan begint de kaart weer in het Nederlands */ } }

// Taal van de recepten. Nederlands en Engels komen uit verschillende bronnen.
const RECEPTTAAL = 'allergenen-recepttaal';
export function leesReceptTaal(opslag = globalThis.localStorage) { try { return opslag.getItem(RECEPTTAAL) === 'en' ? 'en' : 'nl'; } catch { return 'nl'; } }
export function bewaarReceptTaal(code, opslag = globalThis.localStorage) { try { opslag.setItem(RECEPTTAAL, code); } catch { /* dan blijft het Nederlands */ } }

/* Code om instellingen naar een andere telefoon te brengen. Met controlegetal: een half geplakte code mag nooit ongemerkt allergenen missen. */
export const som = (s) => { let h = 5381; for (const c of s) h = (h * 33 + c.codePointAt(0)) >>> 0; return h.toString(36); };

export function naarCode({ keuzes, sporen, eigen, soort = {} }) {
  const met = (k) => ALLERGENEN.filter((a) => keuzes[a.id] === k).map((a) => a.id).join(',');
  const mild = ALLERGENEN.filter((a) => soort[a.id] === 'intolerantie').map((a) => a.id).join(',');
  const kern = `${mild ? `AS2;${mild}` : 'AS1'};${met('ja')};${met('onzeker')};${sporen};${encodeURIComponent(eigen)}`;
  return `${kern};${som(kern)}`;
}

/** Instellingen uit een code, of null als die niet helemaal klopt. */
export function vanCode(tekst) {
  const m = String(tekst).match(/((?:AS1|AS2;([a-z,]+));([a-z,]*);([a-z,]*);(letop|rood);([^;\s]*));([a-z0-9]+)(?![a-z0-9])/);
  if (!m || som(m[1]) !== m[7]) return null;
  const keuzes = Object.fromEntries(ALLERGENEN.map((a) => [a.id, 'nee']));
  for (const [lijst, k] of [[m[3], 'ja'], [m[4], 'onzeker']]) for (const id of lijst.split(',').filter(Boolean)) { if (!(id in keuzes)) return null; keuzes[id] = k; }
  const mild = (m[2] || '').split(',').filter(Boolean);
  if (mild.some((id) => !(id in keuzes))) return null;
  try { return { keuzes, sporen: m[5], eigen: decodeURIComponent(m[6]), soort: Object.fromEntries(mild.map((id) => [id, 'intolerantie'])) }; } catch { return null; }
}
