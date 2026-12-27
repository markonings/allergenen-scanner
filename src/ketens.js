// Officiële pagina's met allergeneninformatie van ketens in Nederland. Alleen links: overgenomen lijsten verouderen.
export const KETENS = [
  { naam: 'Burger King', rx: /\bburger ?king\b/, url: 'https://www.burgerking.nl/faq' },
  { naam: "Domino's", rx: /\bdominos?\b/, url: 'https://www.dominos.nl/menu/glutenvrije-pizzas' },
  { naam: 'FEBO', rx: /\bfebo\b/, url: 'https://www.febo.nl/producten/' },
  { naam: 'IKEA', rx: /\bikea\b/, url: 'https://www.ikea.com/nl/en/customer-service/knowledge/articles/8gf08602-7dcb-453e-87eb-g08cd6278eg4.html' },
  { naam: 'KFC', rx: /\bkfc\b/, url: 'https://gastenservice.kfc.nl/hc/nl/articles/204654267-Ik-eet-graag-bewust-Waar-kan-ik-informatie-over-de-voedingswaarde-van-de-KFC-producten-vinden' },
  { naam: 'La Place', rx: /\bla ?place\b/, url: 'https://www.laplace.com/foodstories/allergenen-pagina' },
  { naam: "McDonald's", rx: /\b(?:mc ?donalds?|mac ?donalds?|mcdo)\b/, url: 'https://www.mcdonalds.nl/node/102' },
  { naam: 'New York Pizza', rx: /\bnew york pizza\b/, url: 'https://service.newyorkpizza.nl/hc/nl/articles/25490066734749-Waar-kan-ik-de-allergenen-informatie-vinden' },
  { naam: 'Subway', rx: /\bsubway\b/, url: 'https://www.subway.com/nl-nl/menunutrition/nutrition' },
];
const kaal = (t) => t.toLowerCase().replace(/['’`]/g, '').replace(/[^a-z\s]/g, ' ');
export const zoekKeten = (tekst) => KETENS.find((k) => k.rx.test(kaal(tekst))) ?? null;
/** De tekst zonder de naam van de keten, zodat alleen het gerecht overblijft. */
export const zonderKeten = (tekst, keten) => (keten ? kaal(tekst).replace(keten.rx, ' ').replace(/\b(?:bij|van|de)\s*$/, ' ').trim() : tekst);
