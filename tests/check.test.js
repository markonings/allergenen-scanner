import { test } from 'node:test';
import assert from 'node:assert/strict';
import { beoordeel } from '../src/check.js';
import { ALLERGENEN } from '../src/rules.js';
import { STANDAARD } from '../src/settings.js';

const p = (tekst, extra = {}) => ({ ingredients_text_nl: tekst, known_ingredients_n: 10, unknown_ingredients_n: 0, ...extra });
const met = (keuzes, extra = {}) => ({ keuzes, sporen: 'letop', eigen: '', ...extra });
const niveau = (tekst, extra, inst = STANDAARD) => beoordeel(p(tekst, extra), inst).niveau;
const ids = (tekst, extra, inst = STANDAARD) => beoordeel(p(tekst, extra), inst).treffers.filter(t => t.niveau === 'rood').map(t => t.id);

test('melk in zes talen en in samenstellingen is rood', () => {
  for (const t of ['magere MELKPOEDER', 'karne_melk_', 'wei-eiwit', 'weipoeder', 'room', 'slagroom', 'boter', 'geitenkaas', 'caseïnaat', 'lactose',
    'whey powder', 'skimmed milk', 'cream', 'cheddar', 'Vollmilchpulver', 'Molkenerzeugnis', 'Süßmolkenpulver', 'Butterreinfett', 'Sahne', 'lait écrémé', 'beurre', 'crème', 'lactosérum',
    'leche en polvo', 'mantequilla', 'latte intero', 'burro', 'siero di latte'])
    assert.deepEqual(ids(`suiker, ${t}, zout`), ['melk'], t);
});
test('lijkt op melk maar is het niet', () => {
  for (const t of ['cacaoboter', 'cocoa butter', 'beurre de cacao', 'Kakaobutter', 'kokosmelk', 'kokos_melk_', 'coconut milk', 'lait de coco', 'Kokosmilch', 'melkzuur',
    'melkzuurbacteriën', 'Milchsäure', 'acide lactique', 'laitue', 'butternut', 'Wein', 'Weizen', 'boekweit', 'sheaboter', 'manteca de cacao', 'burro di cacao', 'amandelmelk', 'mushroom', 'cream of tartar', 'nootmuskaat'])
    assert.equal(niveau(`water, ${t}, zout`), 'niets', t);
});
test('lactosevrije melk blijft rood, want het melkeiwit zit er nog in', () => assert.deepEqual(ids('lactosevrije melk'), ['melk']));
test('soja in meerdere talen', () => {
  for (const t of ['sojabonen', 'soja_lecithine_', 'soy sauce', 'SOYA', 'graines de soja', 'Sojabohnen', 'tofu', 'edamame', 'soia', 'E426'])
    assert.deepEqual(ids(`water, ${t}`), ['soja'], t);
});
test('erwt in meerdere talen', () => {
  for (const t of ['erwteneiwit', 'doperwten', 'pea protein', 'Erbsenprotein', 'protéine de pois', 'proteína de guisante', 'proteine di piselli'])
    assert.deepEqual(ids(`water, ${t}`), ['erwt'], t);
});
test('kikkererwt is geen erwt en meldt dat het nog niet zeker is', () => {
  for (const t of ['kikkererwten', 'chickpeas', 'chick peas', 'pois chiches', 'Kichererbsen', 'garbanzos'])
    assert.deepEqual(ids(`water, ${t}`), ['kikkererwt'], t);
  assert.equal(beoordeel(p('kikkererwten'), STANDAARD).treffers[0].onzeker, true);
  assert.equal(beoordeel(p('erwten'), STANDAARD).treffers[0].onzeker, false);
});
test('andere peulvruchten', () => {
  for (const [t, id] of [['linzenmeel', 'linzen'], ['lentils', 'linzen'], ['Linsen', 'linzen'], ['kidneybonen', 'bonen'], ['haricots', 'bonen'], ['fava bean', 'bonen'],
    ['pindakaas', 'pinda'], ['peanuts', 'pinda'], ['cacahuètes', 'pinda'], ['Erdnüsse', 'pinda'], ['lupinemeel', 'lupine'], ['peulvruchtenmeel', 'bonen']])
    assert.deepEqual(ids(`water, ${t}`), [id], t);
});
test('cacaobonen, vis en Franse groenten zijn geen peulvrucht', () => {
  for (const t of ['cacaobonen', 'cocoa beans', 'koffiebonen', 'fèves de cacao', 'Kakaobohnen', 'vanilla bean', 'poisson', 'légumes', 'poids net'])
    assert.equal(niveau(`water, ${t}`), 'niets', t);
});
test('sporen zijn oranje en worden benoemd', () => {
  for (const t of ['Kan sporen van melk bevatten.', 'May contain MILK because of the facility.', 'Kann Spuren von Milch enthalten.', 'Peut contenir du lait.', 'Può contenere latte.', 'Puede contener leche.', 'Kan melk bevatten.']) {
    const r = beoordeel(p(`suiker, zout. ${t}`), STANDAARD);
    assert.equal(r.niveau, 'letop', t);
    assert.deepEqual(r.treffers.map(x => [x.id, x.bron]), [['melk', 'sporen']], t);
  }
});
test('sporen kunnen op niet geven staan', () => assert.equal(niveau('suiker. Kan melk bevatten.', {}, { ...STANDAARD, sporen: 'rood' }), 'rood'));
test('ingredient na een sporenzin blijft rood', () => {
  assert.equal(niveau('Kan sporen van noten bevatten. Ingrediënten: suiker, melk'), 'rood');
  assert.equal(niveau('chocolade (suiker, kan sporen van soja bevatten), melkpoeder 7.4%'), 'rood');
});
test('allergenenlijst en sporenlijst tellen mee, ook in andere talen', () => {
  assert.equal(niveau('suiker, zout', { allergens_tags: ['en:milk'] }), 'rood');
  assert.equal(niveau('suiker, zout', { traces_tags: ['en:soybeans'] }), 'letop');
  assert.equal(niveau('suiker, zout', { traces_tags: ['en:Lait'] }), 'letop');
  assert.equal(niveau('suiker, zout', { allergens_tags: ['fr:Lait'] }), 'rood');
});
test('allergenenlijst die alleen de sporenzin herhaalt blijft sporen', () =>
  assert.equal(niveau('suiker. Kan melk bevatten.', { allergens_tags: ['en:milk'], traces_tags: ['en:milk'] }), 'letop'));
test('herkende ingrediënten werken ook bij een onbekende taal', () =>
  assert.deepEqual(ids('cukier, bialko', { ingredients_original_tags: ['en:sugar', 'en:pea-protein'] }), ['erwt']));
test('alle taalversies worden gelezen', () => assert.equal(niveau('suiker', { ingredients_text_en: 'sugar, milk' }), 'rood'));
test('lecithine: bron bepaalt', () => {
  assert.equal(niveau('suiker, emulgator: lecithine, zonnebloemolie'), 'letop');
  assert.equal(niveau('suiker, zonnebloemlecithine'), 'niets');
  assert.equal(niveau('water, emulgator (lecithinen (zonnebloem))'), 'niets');
  assert.equal(niveau('sugar, sunflower lecithin'), 'niets');
  assert.equal(niveau('suiker, E322'), 'letop');
});
test('verwante stoffen: oranje bij niet zeker, rood bij ja', () => {
  for (const t of ['guarpitmeel', 'johannesbroodpitmeel', 'E410', 'E 412', 'guar gum']) assert.equal(niveau(`water, ${t}`), 'letop', t);
  assert.equal(niveau('water, guarpitmeel', {}, met({ guar: 'ja' })), 'rood');
});
test('plantaardig eiwit is een twijfelgeval', () => assert.equal(niveau('water, plantaardig eiwit'), 'letop'));
test('geen of onleesbare ingrediënten is onbekend, nooit goed', () => {
  assert.equal(niveau(''), 'onbekend');
  assert.equal(beoordeel({}, STANDAARD).niveau, 'onbekend');
  assert.equal(niveau('xq zzk wpr', { known_ingredients_n: 0, unknown_ingredients_n: 3 }), 'onbekend');
  assert.equal(niveau('сахар, соль', { known_ingredients_n: undefined, unknown_ingredients_n: undefined }), 'onbekend');
});
test('onbekend noemt gevonden sporen wel', () => {
  const r = beoordeel({ traces_tags: ['en:milk'] }, STANDAARD);
  assert.equal(r.niveau, 'onbekend'); assert.equal(r.treffers.length, 1);
});
test('deels herkende lijst is let op', () => assert.equal(niveau('water, suiker, zout, qqq, zzz', { known_ingredients_n: 3, unknown_ingredients_n: 2 }), 'letop'));
test('rood wint van ontbrekende gegevens', () => assert.equal(beoordeel({ allergens_tags: ['en:milk'] }, STANDAARD).niveau, 'rood'));
test('alleen in de productnaam is let op', () => assert.equal(niveau('water, zout', { product_name: 'Smaakt als kaas' }), 'letop'));
test('niets gekozen is onbekend', () => assert.equal(niveau('water, zout', {}, met({})), 'onbekend'));
test('uitgezet allergeen telt niet', () => assert.equal(niveau('water, melk', {}, met({ soja: 'ja' })), 'niets'));
test('eigen woorden', () => {
  assert.equal(niveau('water, aardbeien', {}, met({}, { eigen: 'aardbei, kiwi' })), 'rood');
  assert.equal(niveau('water, zout', {}, met({}, { eigen: 'aardbei, (kiwi' })), 'niets');
  assert.equal(niveau('water. Kan aardbeien bevatten.', {}, met({}, { eigen: 'aardbei' })), 'letop');
});
test('noten zonder soort zijn let op', () => assert.equal(niveau('water, zout', { allergens_tags: ['en:nuts'] }, met({ walnoot: 'ja' })), 'letop'));
test('elk allergeen herkent zijn eigen voorbeeld en de EU-code', () => {
  for (const a of ALLERGENEN) {
    for (const v of a.voorbeelden) assert.ok(ids(`water, ${v}`, {}, met({ [a.id]: 'ja' })).includes(a.id), `${a.id}: ${v}`);
    for (const t of a.tags || []) assert.equal(niveau('water, zout', { allergens_tags: [t] }, met({ [a.id]: 'ja' })), 'rood', t);
  }
});

// Gevonden bij het nalopen van echte producten.
test('ontkenning geldt alleen voor het eerstvolgende woord', () => {
  for (const t of ['May contain traces of nuts (no peanuts).', 'Schalenfrüchten (keine Erdnüsse)', 'Senza latte, derivati del latte e glutine.', 'zonder soja', 'sans lait'])
    assert.equal(niveau(`water, zout. ${t}`), 'niets', t);
  assert.equal(niveau('zonder suiker, melk'), 'rood');
  assert.equal(niveau('ohne Zucker Milch'), 'rood');
  assert.equal(niveau('no added sugar milk'), 'rood');
});
test('kokosnootmelk en yoghurtculturen zijn geen melk', () => {
  for (const t of ['kokosnootmelk', 'yoghurtculturen', 'Joghurtkulturen', 'yogurt cultures']) assert.equal(niveau(`water, zout, ${t}`), 'niets', t);
  assert.equal(niveau('water, yoghurt'), 'rood');
});
test('Duits eiklar is ei', () => assert.equal(niveau('Zucker, EIKLAR', {}, met({ ei: 'ja' })), 'rood'));
test('Arabische gom en zoethout staan standaard op niet zeker', () => {
  for (const t of ['E414', 'arabische gom', 'zoethoutwortel']) assert.equal(niveau(`water, ${t}`), 'letop', t);
});

const NIEUW = {
  aardbei: 'aardbeien strawberries Erdbeeren fraises fresas fragole', kiwi: 'kiwi', appel: 'appelsap apple Apfelsaft pommes manzana mela', peer: 'perensap pear Birnen poires pera',
  perzik: 'perziken peach Pfirsich pêche melocotón nectarine', abrikoos: 'abrikozen apricot Aprikosen abricots albaricoque albicocca', kers: 'kersen cherries Sauerkirschen cerises cerezas ciliegia',
  pruim: 'pruimen plums Pflaumen prunes ciruela prugne', banaan: 'bananenpuree banaan banana Bananen plátano', mango: 'mangopuree', ananas: 'ananas pineapple piña',
  citrus: 'citroensap sinaasappel lemon orange Zitronensaft citron limón arancia limoen grapefruit', druif: 'druivensap rozijnen grapes raisins Trauben Rosinen uva wijnazijn', framboos: 'frambozen raspberry Himbeeren framboises frambuesa lampone bramen',
  bosbes: 'bosbessen blueberries cranberry Heidelbeeren myrtilles arándanos mirtilli', meloen: 'watermeloen melon Wassermelone sandía', avocado: 'avocado avocat aguacate', vijg: 'vijgen figs Feigen figues higos fichi',
  tomaat: 'tomatenpuree kerstomaten tomato Tomatenmark tomates pomodoro ketchup', wortel: 'wortelsap wortelen carrots Karotten Möhren carottes zanahoria carota', paprika: 'paprikapoeder poivron cayennepeper pimiento peperoncino chili',
  ui: 'uienpoeder ui onion Zwiebeln oignons cebolla cipolla prei sjalot', knoflook: 'knoflookpoeder garlic Knoblauch ail ajo aglio', aardappel: 'aardappelzetmeel potato Kartoffelstärke patatas',
  spinazie: 'spinazie spinach Spinat épinards espinacas spinaci', kool: 'bloemkool broccoli zuurkool cabbage Blumenkohl chou coliflor cavolo', komkommer: 'komkommer augurken cucumber Gurken concombre pepino cetriolo',
  pompoen: 'pompoen courgette pumpkin Kürbis potiron calabaza zucca', aubergine: 'aubergine eggplant berenjena melanzane', biet: 'bietensap beetroot betterave remolacha barbabietola E162', asperge: 'asperges asparagus Spargel espárragos asparagi',
  paddenstoel: 'champignons paddenstoelen mushrooms Pilze shiitake funghi',
  rund: 'rundvlees kalfsvlees beef Rindfleisch bœuf ternera manzo', varken: 'varkensvlees spek ham pork Schweinefleisch porc jambon cerdo maiale', kip: 'kipfilet kippenvlees chicken Hähnchen Hühnerfleisch poulet pollo kalkoen',
  lam: 'lamsvlees lamb Lammfleisch agneau cordero agnello', wild: 'konijn rabbit paardenvlees Kaninchen hertenvlees', gelatine: 'rundergelatine gelatin Gelatine collageen E441',
};
test('fruit, groente en vlees in zes talen', () => {
  for (const [id, woorden] of Object.entries(NIEUW)) {
    assert.ok(ALLERGENEN.some(a => a.id === id), id);
    assert.equal(STANDAARD.keuzes[id], 'nee', id);
    for (const w of woorden.split(' ')) assert.ok(ids(`water, ${w}, zout`, {}, met({ [id]: 'ja' })).includes(id), `${id}: ${w}`);
  }
});
test('lijkt op fruit, groente of vlees maar is het niet', () => {
  const lijkt = {
    appel: ['aardappel', 'sinaasappel', 'pineapple', 'pommes de terre', 'appelzuur', 'Apfelsäure'], citrus: ['citroenzuur', 'Zitronensäure', 'citric acid', 'citroengras'],
    kers: ['kerstomaten', 'kerststol', 'cherry tomatoes', 'tomates cerises'], druif: ['wijnsteenzuur', 'Traubenzucker', 'druivensuiker', 'grapefruit', 'weinig', 'Weinsäure', 'blackcurrant'], mango: ['Mangold'],
    ui: ['uit', 'Preiselbeeren', 'suiker'], kool: ['koolzaadolie', 'koolhydraten', 'koolzuur', 'koolvis', 'Alkohol'], wortel: ['zoethoutwortel', 'caroteen'], aardappel: ['zoete aardappel', 'sweet potato'], biet: ['suikerbiet', 'sugar beet'],
    kip: ['chickpeas', 'kippeneieren', 'Hühnerei'], varken: ['speculaas', 'hamburgerbroodje', 'porcini'], rund: ['œufs'], lam: ['lambrusco'], peer: ['peper'],
  };
  for (const [id, woorden] of Object.entries(lijkt)) for (const w of woorden) assert.deepEqual(ids(`water, ${w}, zout`, {}, met({ [id]: 'ja' })), [], `${id}: ${w}`);
});
test('niet genoemde soort is let op', () => {
  for (const [id, t] of [['appel', 'vruchtensap'], ['tomaat', 'groenten'], ['tomaat', 'légumes'], ['rund', 'vlees'], ['varken', 'gelatine'], ['kip', 'dierlijk vet'], ['knoflook', 'specerijen']])
    assert.equal(niveau(`water, ${t}, zout`, {}, met({ [id]: 'ja' })), 'letop', `${id}: ${t}`);
  for (const [id, t] of [['appel', 'fruits à coque'], ['tomaat', 'vegetable oil'], ['rund', 'vleesvervanger']])
    assert.equal(niveau(`water, ${t}, zout`, {}, met({ [id]: 'ja' })), 'niets', `${id}: ${t}`);
});
