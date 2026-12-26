// Rekent Amerikaanse en Britse maten om naar gram, milliliter, centimeter en graden Celsius.
const BREUK = { '½': .5, '¼': .25, '¾': .75, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': .125, '⅜': .375, '⅝': .625, '⅞': .875 };
const EEN = String.raw`(?:\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:[.,]\d+)?\s?[½¼¾⅓⅔⅛⅜⅝⅞]?|[½¼¾⅓⅔⅛⅜⅝⅞])`;
const getal = (s) => {
  s = s.trim(); let n = 0;
  s = s.replace(/[½¼¾⅓⅔⅛⅜⅝⅞]/, (c) => { n += BREUK[c]; return ' '; }).trim();
  for (const d of s.split(/\s+/).filter(Boolean)) { const [a, b] = d.split('/'); n += b ? a / b : Number(d.replace(',', '.')); }
  return n;
};
const mooi = (n) => String(n >= 100 ? Math.round(n / 10) * 10 : n >= 20 ? Math.round(n / 5) * 5 : n >= 5 ? Math.round(n) : Math.round(n * 2) / 2 || Math.round(n * 10) / 10).replace('.', ',');
const EENHEDEN = [
  ['(?:fl\\.? ?oz|fluid ounces?)\\.?', 30, 'ml'], ['(?:cups?|kopjes? \\(cup\\))', 240, 'ml'], ['(?:pints?)', 475, 'ml'], ['(?:quarts?|qt)', 950, 'ml'], ['(?:gallons?)', 3800, 'ml'],
  ['(?:oz|ounces?|ounce)\\.?', 28, 'g'], ['(?:lbs?|pounds?)\\.?', 450, 'g'], ['(?:sticks?)(?= (?:of )?butter)', 113, 'g'], ['(?:inch(?:es)?|")', 2.5, 'cm'],
].map(([e, maal, naar]) => ({ rx: new RegExp(`(${EEN})(?:\\s?(?:-|–|to|tot|à)\\s?(${EEN}))?\\s?-?${e}(?![a-z])`, 'gi'), maal, naar }));
const graden = (f) => Math.round((f - 32) / 1.8 / 5) * 5;

export function metrisch(t) {
  // Staat de Celsius er al bij, dan is Fahrenheit alleen maar verwarrend.
  t = t.replace(/(\d+)\s?(?:°|º|degrees?|graden)?\s?C(?:elsius)?\b\s?[/(,]\s?\d+\s?(?:°|º|degrees?)?\s?F(?:ahrenheit)?\b\)?/g, '$1 °C')
    .replace(/(\d+)\s?(?:°|º|degrees?|graden)?\s?F(?:ahrenheit)?\b\s?[/(]\s?(\d+)\s?(?:°|º|degrees?|graden)?\s?C(?:elsius)?\b\)?/g, '$2 °C')
    .replace(/(\d{2,3})\s?(?:°|º|degrees?|graden)?\s?F(?:ahrenheit)?\b/g, (_, f) => `${graden(+f)} °C`);
  for (const { rx, maal, naar } of EENHEDEN) t = t.replace(rx, (_, a, b) => `${mooi(getal(a) * maal)}${b ? `-${mooi(getal(b) * maal)}` : ''} ${naar}`);
  return t;
}
