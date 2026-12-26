// Houdt recepten tegen waarvan de ingrediëntenlijst niet compleet is: dan is een controle op allergenen zinloos.
import { ontleed } from './eten.js';

/** Noemt de titel eten dat niet in de lijst staat? Dan is de lijst niet compleet. */
export function mistIets(r) {
  const heeft = new Set(r.ingredienten.flatMap((i) => i.delen.flatMap((d) => [...d.bevat, ...d.check])));
  return ontleed(r.naam).delen.some((d) => d.bevat.length && !d.bevat.some((a) => heeft.has(a)));
}
