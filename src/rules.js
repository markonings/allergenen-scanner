// Woordenlijsten. Alles is kleine letters zonder accenten (zie normaal() in check.js).
// rx: treffer. niet: lijkt erop maar is het niet, wordt eerst weggehaald. tags: namen in de allergenenlijst van Open Food Facts.
// Bij twijfel hoort een woord erin: onterecht rood is vervelend, onterecht niets is gevaarlijk.

const plant = '(?:kokos(?:noot)?|coco(?:nut)?|amandel|almond|mandel|haver|oat|hafer|rijst|rice|reis|soja|soya?|noten|nut|hennep|hemp|cashew|hazelnoot|hazelnut|haselnuss|erwten|pea)';

const MELK = [
  '\\w*melk\\w*', '\\w*milk\\w*', '\\w*milch\\w*', '\\blaits?\\b', '\\blaiti\\w*', '\\bleche\\w*', '\\blatte\\w*', '\\blacte[oa]s?\\b', 'lattiero\\w*',
  '\\w*zuivel\\w*', '\\bdairy\\b', '\\bwei(?:poeder|eiwit\\w*|prote\\w*|permeaat|concentraat|producten?)?\\b', '\\bwhey\\w*', '\\w*molke\\w*', 'lactoserum', 'petit[\\s-]lait', 'babeurre', '\\bsuero\\b', '\\bsiero\\b',
  '\\w*[ck]asein\\w*', 'caseina\\w*', '\\bla[ck]to(?:se?|sio|globulin\\w*|albumin\\w*|ferrin\\w*)\\b', '\\bla[ck]talbumin\\w*', '\\blattosio\\b', 'e[\\s-]?966',
  '\\w*boter\\w*', '\\bbutter\\w*', '\\bghee\\b', '\\bbeurre\\w*', 'mantequilla', '\\bburro\\b',
  '\\b(?:slag|zure\\s|kook)?room(?:poeder|kaas|ijs|boter)?\\b', '\\bcream\\w*', '\\bcremes?\\b', '\\w*sahne\\w*', '\\brahm\\w*', '\\bnata\\b', '\\bpanna\\b',
  '\\w*kaas\\w*', '\\w*cheese\\w*', '\\w*kase\\b', '\\bkase\\w*', '\\bfromages?\\b', '\\bquesos?\\b', 'formaggi\\w*', 'mozzarella', 'parm[ie]\\w*(?:san|giano)\\w*', 'cheddar', '\\bgouda\\b', 'emment\\w*', '\\bfeta\\b', 'ricotta', 'mascarpone', '\\bgrana\\s+padano', 'pecorino', '\\bbrie\\b', 'camembert', '\\bedammer', 'gorgonzola', 'gruyere',
  '\\byog\\w*', '\\bjog\\w*', 'yaourt\\w*', '\\bkwark\\w*', '\\bquark\\w*', '\\bskyr\\b', '\\bke[fp]h?ir\\b',
];
const MELK_NIET = [
  `\\b${plant}[\\s-]*(?:melk|milk|milch|drink|cream|room|boter|butter)\\b(?!\\s*(?:choc|schok|powder|poeder|pulver))`,
  '\\b(?:cacao|kakao|cocoa|shea|karite|mango|pinda|peanut|erdnuss|appel|apple)[\\s-]*(?:boter|butter)\\b', 'pindakaas',
  '\\bbeurre\\s+(?:de\\s+|d.\\s*)(?:cacao|karite|cacahuetes?)', '\\bburro\\s+di\\s+(?:cacao|karite|arachidi)', '\\bmantequilla\\s+de\\s+(?:cacao|cacahuetes?)',
  '\\blaits?\\s+(?:de\\s+|d.\\s*)(?:coco|amandes?|avoine|soja|riz)\\b', '\\bleche\\s+de\\s+(?:coco|almendras?|avena|soja|arroz)\\b', '\\blatte\\s+di\\s+(?:cocco|mandorl[ae]|avena|soia|riso)\\b',
  '\\bcremes?\\s+de\\s+(?:coco|cassis|tartre)\\b', '\\bnata\\s+de\\s+coco\\b', '\\bcream\\s+of\\s+tartar\\b', '\\bcreamed\\s+coconut\\b',
  '\\bmelkzu\\w*', '\\b[yj]og\\w*\\s*[ck]ult\\w*', '\\bmilchsaure\\w*', '\\bbutternut\\w*', '\\bbutter\\s*beans?\\b', '\\bboterbo\\w+', '\\bboterham\\w*', '\\bmilk\\s+thistle', '\\broom\\s+temp\\w*',
];

export const GROEPEN = [
  { id: 'melk', naam: 'Melk' },
  { id: 'peul', naam: 'Peulvruchten' },
  { id: 'verwant', naam: 'Verwant aan peulvruchten', uitleg: 'Vaak in kleine hoeveelheden, bijvoorbeeld als verdikkingsmiddel. "Niet zeker" geeft hier oranje, "ja" geeft rood.' },
  { id: 'granen', naam: 'Granen' },
  { id: 'noten', naam: 'Noten' },
  { id: 'zaden', naam: 'Zaden, kruiden en groente' },
  { id: 'dier', naam: 'Ei, vis en schaaldieren' },
  { id: 'overig', naam: 'Overig' },
];

export const ALLERGENEN = [
  { id: 'melk', groep: 'melk', naam: 'Melk', uitleg: 'Melkeiwit en lactose. Ook lactosevrije melk, geiten- en schapenmelk worden rood.', tags: ['en:milk'], rx: MELK, niet: MELK_NIET, voorbeelden: ['volle melk', 'caseïne', 'wei'] },

  { id: 'soja', groep: 'peul', naam: 'Soja', tags: ['en:soybeans'], voorbeelden: ['sojasaus', 'tofu'],
    rx: ['\\w*soi?j\\w*(?:\\s+(?:bon|bohn)\\w+)?', '\\bsoy\\w*(?:\\s+beans?)?', '\\bsoia\\b', '\\btofu\\b', '\\btempeh?\\b', '\\bedamame\\b', '\\bmiso\\b', '\\bnatto\\b', '\\btamari\\b', '\\bshoyu\\b', '\\bokara\\b', '\\btvp\\b', '\\be[\\s-]?426\\b'] },
  { id: 'erwt', groep: 'peul', naam: 'Erwt', uitleg: 'Ook erwteneiwit, doperwten en peultjes.', voorbeelden: ['erwtenvezel', 'peultjes'],
    rx: ['\\w*erwt\\w*', '\\bpeas?\\b', '\\w*erbse\\w*', '\\bpois\\b', 'guisante\\w*', 'pisell\\w*', '\\bpeul(?:tjes|en)\\b'],
    niet: ['\\w*kikker[\\s-]*erwt\\w*', '\\bchick[\\s-]*peas?\\b', '\\w*kichererbse\\w*', '\\bpois[\\s-]+chiches?\\b'] },
  { id: 'pinda', groep: 'peul', naam: 'Pinda', tags: ['en:peanuts'], voorbeelden: ['pinda', 'arachideolie'],
    rx: ['\\w*pinda\\w*', '\\bpeanut\\w*', '\\bground\\s?nuts?\\b', '\\baardno\\w*', '\\barachi\\w*', '\\w*erdnu\\w*', 'cacahu\\w*', '\\bmani\\b', '\\bsatay\\b', '\\bsate(?:saus)?\\b'] },
  { id: 'lupine', groep: 'peul', naam: 'Lupine', tags: ['en:lupin'], voorbeelden: ['lupinemeel'], rx: ['\\w*lupin\\w*', 'altramu\\w*'] },
  { id: 'kikkererwt', groep: 'peul', naam: 'Kikkererwt', voorbeelden: ['kikkererwtenmeel', 'hummus'],
    rx: ['\\w*kikker[\\s-]*erwt\\w*', '\\bchick[\\s-]*peas?\\b', '\\w*kichererbse\\w*', '\\bpois[\\s-]+chiches?\\b', 'garbanzo\\w*', '\\bceci\\b', '\\bh(?:o?u)m+o?us\\b', '\\bgram\\s+flour\\b', '\\bbesan\\b', '\\bfalafel\\w*'] },
  { id: 'linzen', groep: 'peul', naam: 'Linzen', voorbeelden: ['rode linzen'], rx: ['\\blinze\\w*', '\\blentil\\w*', '\\blinsen\\w*', '\\blentej\\w*', '\\blenticchi\\w*', '\\burad\\b', '\\bdh?als?\\b'] },
  { id: 'bonen', groep: 'peul', naam: 'Bonen en overige', uitleg: 'Ook sperziebonen, tuinbonen, taugé en "peulvruchten" zonder soort.', voorbeelden: ['witte bonen', 'taugé'],
    rx: ['\\w*bonen\\w*', '\\w*boon\\b', '\\w*boontjes?\\b', '\\bbeans?\\b', '\\w*bohne\\w*', '\\bharicots?\\b', '\\bflageolets?\\b', '\\bfeves?\\b', '\\bfeverol\\w*', '\\bjudias?\\b', '\\balubias?\\b', '\\bfrijol\\w*', '\\bhabas?\\b', '\\bfagiol\\w*', '\\bfav[ae]\\b', '\\bfaba\\b', '\\bmung\\w*', '\\btauge\\b', '\\bpeulvrucht\\w*', '\\blegumes?\\b', '\\blegumineu\\w*', '\\w*hulsenfr\\w*', '\\blegumbre\\w*', '\\blegumi\\b', '\\bpulses?\\b'],
    niet: ['\\b(?:cacao|cocoa|kakao|koffie|coffee|kaffee|vanille|vanilla|soja|soya?|tonka|locust|carob|jelly)[\\s-]*(?:bo(?:on|nen|ontjes)|beans?|bohnen?)\\b', '\\bbonenkruid\\b', '\\bfeves?\\s+de\\s+(?:cacao|soja|tonka)', '\\bhabas?\\s+de\\s+(?:cacao|soja)', '\\bfav[ae]\\s+di\\s+(?:cacao|soia)'] },

  { id: 'johannes', groep: 'verwant', mild: true, naam: 'Johannesbroodpitmeel (E410)', voorbeelden: ['johannesbroodpitmeel', 'carob'], rx: ['johannesbrood\\w*', 'johannisbrot\\w*', '\\blocust\\s+bean\\w*', '\\bcarob\\w*', 'caroub\\w*', '\\bgarrof\\w*', 'algarrob\\w*', '\\bcarrub\\w*', '\\be[\\s-]?410\\b'] },
  { id: 'guar', groep: 'verwant', mild: true, naam: 'Guarpitmeel (E412)', voorbeelden: ['guargom'], rx: ['\\bguar\\w*', '\\be[\\s-]?412\\b'], niet: ['\\bguarana\\w*'] },
  { id: 'tara', groep: 'verwant', mild: true, naam: 'Taragom (E417)', voorbeelden: ['taragom'], rx: ['\\btara\\s*(?:gom|gum|pit|kern)\\w*', '\\bgom[me]*\\s+(?:de\\s+)?tara\\b', '\\be[\\s-]?417\\b'] },
  { id: 'fenegriek', groep: 'verwant', mild: true, naam: 'Fenegriek', uitleg: 'Zit vaak in kerrie en kruidenkaas.', voorbeelden: ['fenegriek'], rx: ['fenegriek\\w*', 'fenugr\\w*', 'bockshornklee\\w*', 'fieno\\s+greco', 'fenogreco', 'alholva'] },
  { id: 'arabisch', groep: 'verwant', mild: true, naam: 'Arabische gom (E414)', voorbeelden: ['arabische gom'], rx: ['arabisch\\w*\\s+gom', 'gom\\s+arabi\\w*', 'gum\\s+arabic', 'gummi\\s*arabicum', 'gomme\\s+arabique', 'goma\\s+arabiga', 'gomma\\s+arabica', '\\bacacia\\w*', '\\be[\\s-]?414\\b'] },
  { id: 'zoethout', groep: 'verwant', mild: true, naam: 'Zoethout en drop', voorbeelden: ['zoethoutwortel'], rx: ['zoethout\\w*', 'liquorice', 'licorice', 'sussholz\\w*', 'reglisse', 'regaliz', 'liquirizia'] },

  { id: 'gluten', groep: 'granen', naam: 'Gluten', uitleg: 'Tarwe, rogge, gerst, haver en spelt.', tags: ['en:gluten'], voorbeelden: ['tarwebloem', 'gerstemout'], niet: ['\\bble\\s+noir\\b'],
    rx: ['\\w*gluten\\w*', '\\w*tarwe\\w*', '\\bwheat\\w*', '\\w*weizen\\w*', '\\bbles?\\b', '\\btrigo\\b', '\\bfrumento\\b', '\\bgrano\\b', '\\w*rogge\\w*', '\\brye\\b', '\\bseigle\\b', '\\bcenteno\\b', '\\bsegale\\b', '\\w*gerst\\w*', '\\bbarley\\w*', '\\borges?\\b', '\\bcebada\\b', '\\borzo\\b', '\\bhaver\\w*', '\\boat\\w*', '\\bhafer\\w*', '\\bavoine\\b', '\\bavena\\b', '\\w*spelt\\w*', '\\w*dinkel\\w*', 'epeautre', '\\bfarro\\b', 'kamut', 'khorasan', '\\bmalt\\b', '\\w*malz\\w*', '\\bmout(?:extract\\w*|azijn|meel)?\\b', 'seitan', 'griesmeel', 'semolina', 'semoule', 'couscous', 'bulgur', 'triticale'] },
  { id: 'tarwe', groep: 'granen', naam: 'Alleen tarwe', voorbeelden: ['tarwezetmeel'], rx: ['\\w*tarwe\\w*', '\\bwheat\\w*', '\\w*weizen\\w*', '\\bbles?\\b', '\\btrigo\\b', '\\bfrumento\\b', '\\bgrano\\b', '\\w*spelt\\w*', '\\w*dinkel\\w*', 'epeautre', '\\bfarro\\b', 'kamut', 'seitan', 'griesmeel', 'semolina', 'semoule', 'couscous', 'bulgur'], niet: ['\\bble\\s+noir\\b'] },
  { id: 'mais', groep: 'granen', naam: 'Mais', voorbeelden: ['maïszetmeel'], rx: ['\\bmais\\w*', '\\bmaiz\\w*', '\\bcorn\\w*', '\\bmaize\\b', 'polenta'] },
  { id: 'boekweit', groep: 'granen', naam: 'Boekweit', voorbeelden: ['boekweitmeel'], rx: ['\\w*boekweit\\w*', 'buckwheat', 'buchweizen\\w*', 'sarrasin', '\\bble\\s+noir\\b', 'sarraceno'] },

  { id: 'amandel', groep: 'noten', naam: 'Amandel', voorbeelden: ['amandelspijs'], rx: ['\\w*amandel\\w*', '\\balmond\\w*', '\\bmandel\\w*', '\\bamandes?\\b', '\\balmendr\\w*', '\\bmandorl\\w*', '\\bmar[sz][ie]pan\\w*'] },
  { id: 'hazelnoot', groep: 'noten', naam: 'Hazelnoot', voorbeelden: ['hazelnoten'], rx: ['hazelno\\w*', 'hazelnut\\w*', '\\w*haselnu\\w*', 'noisettes?', 'avellana\\w*', 'nocciol\\w*', 'praline\\w*', 'gianduja'] },
  { id: 'walnoot', groep: 'noten', naam: 'Walnoot', voorbeelden: ['walnoten'], rx: ['walno\\w*', 'walnut\\w*', 'walnu\\w*', '\\bnoix\\b', '\\bnuez\\b', '\\bnueces\\b', '\\bnoc[ei]\\b'], niet: ['\\bnoix\\s+(?:de\\s+|du\\s+)(?:coco|cajou|pecan|macadamia|muscade|bresil)', '\\bnue(?:z|ces)\\s+(?:de\\s+|del?\\s+)?(?:moscada|brasil|macadamia|pecan)', '\\bnoc[ei]\\s+(?:di\\s+|del\\s+)?(?:cocco|moscata|brasile|pecan|macadamia)'] },
  { id: 'cashew', groep: 'noten', naam: 'Cashewnoot', voorbeelden: ['cashewnoten'], rx: ['cashew\\w*', '\\bcajou\\b', 'anacard\\w*'] },
  { id: 'pecan', groep: 'noten', naam: 'Pecannoot', voorbeelden: ['pecannoten'], rx: ['\\bpe[ck]an\\w*'] },
  { id: 'para', groep: 'noten', naam: 'Paranoot', voorbeelden: ['paranoten'], rx: ['\\bparano\\w*', '\\bparanu\\w*', 'brazil\\s+nuts?', 'noix\\s+du\\s+bresil', 'nue(?:z|ces)\\s+de\\s+brasil', 'noc[ei]\\s+del\\s+brasile'] },
  { id: 'pistache', groep: 'noten', naam: 'Pistache', voorbeelden: ['pistachenoten'], rx: ['pista[ck]\\w*', 'pistazie\\w*'] },
  { id: 'macadamia', groep: 'noten', naam: 'Macadamia', voorbeelden: ['macadamianoten'], rx: ['macadamia\\w*'] },
  { id: 'kokos', groep: 'noten', naam: 'Kokos', voorbeelden: ['kokosmelk'], rx: ['\\w*kokos\\w*', 'coconut\\w*', '\\bcoco\\b', '\\bcocco\\b'] },
  { id: 'pijnboompit', groep: 'noten', naam: 'Pijnboompit', voorbeelden: ['pijnboompitten'], rx: ['pijnboompit\\w*', 'pine\\s+nuts?', 'pinienkern\\w*', 'pignons?', 'pinones', 'pinoli'] },

  { id: 'sesam', groep: 'zaden', naam: 'Sesam', tags: ['en:sesame-seeds'], voorbeelden: ['sesamzaad', 'tahin'], rx: ['\\w*sesam\\w*', 'tahin\\w*', 'ajonjoli'] },
  { id: 'mosterd', groep: 'zaden', naam: 'Mosterd', tags: ['en:mustard'], voorbeelden: ['mosterdzaad'], rx: ['\\w*mosterd\\w*', 'mustard\\w*', '\\bsenf\\w*', 'moutarde', 'mostaza', '\\bsenape\\b', 'mostarda'] },
  { id: 'selderij', groep: 'zaden', naam: 'Selderij', tags: ['en:celery'], voorbeelden: ['knolselderij', 'selderie'], rx: ['\\w*selder\\w*', '\\bceler[yi]\\w*', 'sellerie\\w*', '\\bapio\\b', '\\bsedano\\b'] },

  { id: 'ei', groep: 'dier', naam: 'Ei', tags: ['en:eggs'], voorbeelden: ['ei', 'eieren', 'eigeel'], rx: ['\\w*\\bei(?:er\\w*|geel\\w*|gelb\\w*|klar\\w*|wit\\w*|weiss\\w*|poeder)?\\b', '\\beggs?\\b', '\\boeufs?\\b', 'huevos?', '\\buov[ao]\\b', '\\w*ovalbumin\\w*', 'lysozym\\w*', '\\be[\\s-]?1105\\b', 'mayonaise', 'mayonnaise'], niet: ['\\b(?:plantaardige?|dierlijke?|pflanzliches)\\s+ei(?:wit|weiss)\\w*'] },
  { id: 'vis', groep: 'dier', naam: 'Vis', tags: ['en:fish'], voorbeelden: ['visolie', 'zalm'], rx: ['\\bvis(?:sen|saus|olie|gelatine|eiwit|meel|bouillon)?\\b', '\\bfish\\w*', '\\w*fisch\\w*', '\\bpoissons?\\b', 'pescado', '\\bpesce\\b', '\\bzalm\\w*', 'salmon', '\\w*lachs\\w*', 'tonijn\\w*', '\\btuna\\b', '\\bthon\\b', 'kabeljauw\\w*', '\\bcod\\b', 'koolvis', 'ansjovis\\w*', 'anchov\\w*', 'anchois', '\\bharing\\w*', 'makreel\\w*', 'sardin\\w*', 'surimi'], niet: ['tintenfisch\\w*'] },
  { id: 'schaaldier', groep: 'dier', naam: 'Schaaldieren', uitleg: 'Garnaal, krab en kreeft.', tags: ['en:crustaceans'], voorbeelden: ['garnalen'], rx: ['schaaldier\\w*', '\\w*garna\\w*', '\\w*garnele\\w*', 'shrimps?', 'prawns?', '\\bkrab\\w*', '\\bcrabe?s?\\b', '\\w*kreeft\\w*', 'lobster', '\\w*krebs\\w*', 'crevettes?', 'crusta\\w*', 'krustentier\\w*', 'gambas?', 'gamber\\w*', 'crostace\\w*'] },
  { id: 'weekdier', groep: 'dier', naam: 'Weekdieren', uitleg: 'Mossel, oester en inktvis.', tags: ['en:molluscs'], voorbeelden: ['mosselen', 'inktvis'], rx: ['weekdier\\w*', '\\w*mossel\\w*', 'mussels?', '\\w*muschel\\w*', '\\bmoules?\\b', 'oester\\w*', 'oysters?', 'huitres?', 'inktvis\\w*', 'tintenfisch\\w*', 'squid', '[ck]alamar\\w*', 'octopus', 'mollus\\w*', 'weichtier\\w*', 'scallops?', '\\bslakk?en\\b'] },

  { id: 'sulfiet', groep: 'overig', naam: 'Sulfiet', uitleg: 'E220 tot en met E228, onder meer in wijn en gedroogd fruit.', tags: ['en:sulphur-dioxide-and-sulphites'], voorbeelden: ['natriumsulfiet', 'E220'], rx: ['\\w*sul(?:f|ph)it?i?e?t\\w*', '\\be[\\s-]?22[0-8]\\b', 'zwaveldioxide', 'sul(?:f|ph)ur\\s+dioxide', 'schwefeldioxid', 'anhydride\\s+sulfureux', 'solfit\\w*', 'anidride\\s+solforosa'] },
];

const bron = '(?:zonnebloem|sunflower|sonnenblumen?|tournesol|girasole?|koolzaad|raapzaad|rapeseed|canola|raps|colza)';
const lec = '(?:\\w*lecit\\w*|e[\\s-]?322)';
const anderEiwit = '(?:tarwe|aardappel|rijst|mais|wheat|potato|rice|corn|weizen|kartoffel|reis)';
const plantEiwit = '(?:plantaardige?\\s+(?:eiwit|vezel|protein)\\w*|(?:vegetable|plant)[\\s-]+(?:protein|fib)\\w*|pflanzliche?s?\\s+(?:eiweiss|protein|faser)\\w*|(?:proteines?|fibres?)\\s+vegetales?|proteinas?\\s+vegetal(?:es)?|proteine\\s+vegetali)';
// Kan het gekozen allergeen bevatten, maar het etiket zegt het niet.
export const TWIJFEL = [
  { id: 'lecithine', naam: 'Lecithine zonder bron', uitleg: 'kan van soja zijn', voor: ['soja'], rx: [`\\b${lec}\\b`],
    niet: [`\\b${bron}[\\s-]*${lec}`, `\\b${lec}\\s*(?:[(\\[]?\\s*e[\\s-]?322\\s*[)\\]]?)?\\s*[(\\[:]?\\s*(?:uit|van|from|aus|de|di)?\\s*${bron}(?:pitten|kernen)?\\b`] },
  { id: 'eiwit', naam: 'Plantaardig eiwit of vezel', uitleg: 'kan van soja, erwt of een andere peulvrucht zijn', voor: ['soja', 'erwt', 'lupine', 'bonen', 'kikkererwt'], rx: [plantEiwit], niet: [`${plantEiwit}\\s*[(\\[:]\\s*${anderEiwit}\\w*\\s*[)\\]]`] },
  { id: 'peul', naam: 'Peulvruchten, soort niet genoemd', uitleg: 'controleer welke', voor: ['soja', 'erwt', 'pinda', 'lupine', 'kikkererwt', 'linzen'], rx: ['\\bpeulvrucht\\w*', '\\blegumes\\b', '\\w*hulsenfr\\w*', '\\blegumineu\\w*', '\\bpulses\\b'] },
  { id: 'noten', naam: 'Noten, soort niet genoemd', uitleg: 'controleer welke', voor: ['amandel', 'hazelnoot', 'walnoot', 'cashew', 'pecan', 'para', 'pistache', 'macadamia'], tags: ['en:nuts'], rx: ['\\bnoten\\b', '\\b(?:tree\\s+)?nuts\\b', '\\bnusse\\b', '\\bschalenfr\\w*', 'fruits\\s+a\\s+coque', 'frutos\\s+de\\s+cascara', 'frutta\\s+a\\s+guscio'] },
];
