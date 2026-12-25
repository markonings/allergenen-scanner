import { ALLERGENEN } from './rules.js';

const SLEUTEL = 'allergenen-v1';
const JA = ['melk', 'soja', 'erwt'];
const ONZEKER = ['pinda', 'lupine', 'kikkererwt', 'linzen', 'bonen', 'johannes', 'guar', 'tara', 'fenegriek', 'arabisch', 'zoethout'];
const KEUZES = ['nee', 'onzeker', 'ja'];

export const STANDAARD = {
  keuzes: Object.fromEntries(ALLERGENEN.map((a) => [a.id, JA.includes(a.id) ? 'ja' : ONZEKER.includes(a.id) ? 'onzeker' : 'nee'])),
  sporen: 'letop',
  eigen: '',
};

export function lees(opslag = globalThis.localStorage) {
  let r = null;
  try { r = JSON.parse(opslag.getItem(SLEUTEL)); } catch { /* geblokkeerd of kapot: standaard */ }
  const keuzes = { ...STANDAARD.keuzes };
  for (const id of Object.keys(keuzes)) if (KEUZES.includes(r?.keuzes?.[id])) keuzes[id] = r.keuzes[id];
  return { keuzes, sporen: r?.sporen === 'rood' ? 'rood' : 'letop', eigen: typeof r?.eigen === 'string' ? r.eigen : '' };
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
