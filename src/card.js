// Kaart voor de keuken: je instellingen in de taal van het restaurant. Werkt zonder internet.
import { ALLERGENEN } from './rules.js';
import { TEKST, ZINNEN, RIJEN, INTOLERANTIE } from './cards.js';

const IDS = RIJEN.flat();
const BOEK = Object.fromEntries(TEKST.trim().split('\n\n').map((blok) => {
  const [kop, ...regels] = blok.split('\n'), [code, naam, eigen] = kop.split('|');
  const namen = regels.slice(ZINNEN.length).join('|').split('|');
  return [code, { code, naam, eigen, zin: Object.fromEntries(ZINNEN.map((z, i) => [z, regels[i]])), namen: Object.fromEntries(IDS.map((id, i) => [id, namen[i]])) }];
}));

export const TALEN = Object.values(BOEK).map(({ code, naam, eigen }) => ({ code, naam, eigen, rtl: code === 'ar' }))
  .sort((a, b) => (a.code === 'nl' ? -1 : b.code === 'nl' ? 1 : a.naam.localeCompare(b.naam, 'nl')));

/** Alles wat op de kaart staat. Met { onzeker: false } vallen de keuzes "niet zeker" weg. */
export function kaart(inst, taal, { onzeker = true } = {}) {
  const t = BOEK[taal] || BOEK.nl, z = t.zin, mild = (id) => inst.soort?.[id] === 'intolerantie';
  const kies = (k) => ALLERGENEN.filter((a) => inst.keuzes[a.id] === k).map((a) => ({ id: a.id, naam: t.namen[a.id], nl: BOEK.nl.namen[a.id], ook: k === 'ja' && ['melk', 'soja', 'erwt'].includes(a.id) ? z[a.id] : '', soort: mild(a.id) ? INTOLERANTIE[t.code] : '' }));
  const eigen = inst.eigen.split(/[,;\n]/).map((w) => w.trim()).filter((w) => w.length > 1);
  const ja = [...kies('ja'), ...eigen.map((w) => ({ id: '', naam: w, nl: w, ook: '', soort: '' }))].sort((a, b) => (a.soort ? 1 : 0) - (b.soort ? 1 : 0));
  const twijfel = onzeker ? kies('onzeker') : [];
  // Alleen intoleranties: dan staat het in de titel en niet nog eens bij elk ingrediënt.
  const allergie = [...ja, ...twijfel].some((x) => !x.soort);
  if (!allergie) for (const x of [...ja, ...twijfel]) x.soort = '';
  const streng = inst.sporen === 'rood' && (eigen.length > 0 || kies('ja').some((x) => !mild(x.id)));
  return {
    code: t.code, rtl: t.code === 'ar', leeg: !ja.length && !twijfel.length,
    kop: allergie ? z.kop : INTOLERANTIE[t.code], intro: ja.length ? z.intro : '', ja,
    check: z.check, sporen: ja.length ? (streng ? z.sporenRood : z.sporenLetop) : '',
    vraag: twijfel.length ? z.ook : '', onzeker: twijfel, slot: z.slot,
    onvertaald: t.code === 'nl' ? [] : eigen,
  };
}

export function platteTekst(k) {
  return [k.kop, k.intro, ...k.ja.map((x) => `- ${x.naam}${x.soort ? ` (${x.soort})` : ''}${x.ook ? `. ${x.ook}` : ''}`), k.check, k.sporen, k.vraag, ...k.onzeker.map((x) => `- ${x.naam}${x.soort ? ` (${x.soort})` : ''}`), k.slot].filter(Boolean).join('\n');
}

/** Voor talen die er niet bij zitten. Engels als bron: daaruit vertalen diensten het best. */
export function vertaalLink(inst, opties) {
  return `https://translate.google.com/?${new URLSearchParams({ sl: 'en', op: 'translate', text: platteTekst(kaart(inst, 'en', opties)) })}`;
}
