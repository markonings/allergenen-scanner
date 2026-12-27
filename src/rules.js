// Woordenlijsten. Alles is kleine letters zonder accenten (zie normaal() in check.js).
// rx: treffer. niet: lijkt erop maar is het niet, wordt eerst weggehaald. tags: namen in de allergenenlijst van Open Food Facts.
// Bij twijfel hoort een woord erin: onterecht rood is vervelend, onterecht niets is gevaarlijk.

const plant = '(?:kokos(?:noot)?|coco(?:nut)?|amandel|almond|mandel|haver|oat|hafer|rijst|rice|reis|soja|soya?|noten|nut|hennep|hemp|cashew|hazelnoot|hazelnut|haselnuss|erwten|pea)';

// Koppelteken direct aan het woord of een spatie. " - " scheidt twee ingrediënten.
const VAST = '(?:-\\s*|\\s*)';

const MELK = [
  '\\b(?:koffie|kook|bak|klop|slag)room\\w*', '\\broom(?:saus|poeder|ijs)\\w*', '\\bcreme(?:poeder|pulver)\\w*', '\\bwitte\\s+choco\\w*', '\\bwhite\\s+choco\\w*', '\\bchocolat\\s+blanc\\b', '\\bweisse[rn]?\\s+(?:schoko|kuvert)\\w*', '\\bchocolate\\s+blanco\\b', '\\bcioccolato\\s+bianco\\b',
  '\\bbechamel\\w*', '\\bwrongel\\w*', '\\bcurds?\\b', '\\bschmand\\w*', '\\w*topfen\\b', '\\bsmetana\\b', '\\bla[ck]tosa\\b', '\\blatticell\\w*', '\\blattich[ei]\\b', '\\blactoprot\\w*', '\\blactees?\\b', '\\b(?:vanille|chocolade)?vla\\b', '\\bayran\\b', '\\blabneh?\\b', '\\blassi\\b', '\\bweipoeder\\w*',
  '\\braclette\\w*', '\\bhavarti\\b', '\\bcomte\\b', '\\breblochon\\b', '\\btilsit\\w*', '\\bleerdammer\\b', '\\bmaasdam\\w*', '\\bold\\s+amsterdam\\b',
  '\\bparmezaan\\w*', '\\bburrata\\b', '\\bhall?oumi\\b', '\\bpaneer\\b', '\\bmanchego\\b', '\\bprovolone\\b', '\\btaleggio\\b', '\\bstilton\\b', '\\broquefort\\b', '\\bmonchou\\b', '\\bboursin\\b', '\\btzatziki\\b',
  '\\w*melk\\w*', '\\w*milk\\w*', '\\w*milch\\w*', '\\blaits?\\b', '\\blaiti\\w*', '\\bleche\\w*', '\\blatte\\w*', '\\blacte[oa]s?\\b', 'lattiero\\w*',
  '\\w*zuivel\\w*', '\\bdairy\\b', '\\bwei(?:poeder|eiwit\\w*|prote\\w*|permeaat|concentraat|producten?)?\\b', '\\bwhey\\w*', '\\w*molke\\w*', 'lactoserum', 'petit[\\s-]lait', 'babeurre', '\\bsuero\\b', '\\bsiero\\b',
  '\\w*[ck]asein\\w*', 'caseina\\w*', '\\bla[ck]to(?:se?|sio|globulin\\w*|albumin\\w*|ferrin\\w*)\\b', '\\bla[ck]talbumin\\w*', '\\blattosio\\b', 'e[\\s-]?966',
  '\\w*boter\\w*', '\\bbutter\\w*', '\\bghee\\b', '\\bbeurre\\w*', 'mantequilla', '\\bburro\\b',
  '\\b(?:slag|zure\\s|kook)?room(?:poeder|kaas|ijs|boter)?\\b', '\\bcream\\w*', '\\bcremes?\\b', '\\w*sahne\\w*', '\\brahm\\w*', '\\bnata\\b', '\\bpanna\\b',
  '\\w*kaas\\w*', '\\w*cheese\\w*', '\\w*kase\\b', '\\bkase\\w*', '\\bfromages?\\b', '\\bquesos?\\b', 'formaggi\\w*', 'mozzarella', 'parm[ie]\\w*(?:san|giano)\\w*', 'cheddar', '\\bgouda\\b', 'emment\\w*', '\\bfeta\\b', 'ricotta', 'mascarpone', '\\bgrana\\s+padano', 'pecorino', '\\bbrie\\b', 'camembert', '\\bedammer', 'gorgonzola', 'gruyere',
  '\\byog\\w*', '\\bjog\\w*', 'yaourt\\w*', '\\bkwark\\w*', '\\bquark\\w*', '\\bskyr\\b', '\\bke[fp]h?ir\\b',
];
const MELK_NIET = [
  `\\b${plant}${VAST}(?:melk|milk|milch|drink|cream|room|boter|butter)\\b(?!\\s*(?:choc|schok|powder|poeder|pulver))`,
  `\\b(?:cacao|kakao|cocoa|shea|karite|mango|pinda|peanut|erdnuss|appel|apple)${VAST}(?:boter|butter)\\b`, '\\bbean\\s+curd\\w*', 'pindakaas',
  '\\bbeurre\\s+(?:de\\s+|d.\\s*)(?:cacao|karite|cacahuetes?)', '\\bburro\\s+di\\s+(?:cacao|karite|arachidi)', '\\bmantequilla\\s+de\\s+(?:cacao|cacahuetes?)',
  '\\blaits?\\s+(?:de\\s+|d.\\s*)(?:coco|amandes?|avoine|soja|riz)\\b', '\\bleche\\s+de\\s+(?:coco|almendras?|avena|soja|arroz)\\b', '\\blatte\\s+di\\s+(?:cocco|mandorl[ae]|avena|soia|riso)\\b',
  '\\bcremes?\\s+de\\s+(?:coco|cassis|tartre)\\b', '\\bnata\\s+de\\s+coco\\b', '\\bcream\\s+of\\s+tartar\\b', '\\bcreamed\\s+coconut\\b',
  '\\bmelkzu\\w*', '\\b[yj]og\\w*\\s*[ck]ult\\w*', '\\bmilchsaure\\w*', '\\bbutternut\\w*', '\\bbutter\\s*beans?\\b', '\\bboterbo\\w+', '\\bboterham\\w*', '\\bmilk\\s+thistle', '\\broom\\s+temp\\w*',
];

export const GROEPEN = [
  { id: 'melk', naam: 'Melk' },
  { id: 'peul', naam: 'Peulvruchten' },
  { id: 'verwant', naam: 'Verwant aan peulvruchten', uitleg: 'Vaak in kleine hoeveelheden, bijvoorbeeld als verdikkingsmiddel. "Niet zeker" geeft hier oranje, "mag niet" geeft rood.' },
  { id: 'granen', naam: 'Granen' },
  { id: 'noten', naam: 'Noten' },
  { id: 'zaden', naam: 'Zaden en mosterd' },
  { id: 'dier', naam: 'Ei, vis en schaaldieren' },
  { id: 'fruit', naam: 'Fruit', uitleg: 'Een aroma hoeft niet te vermelden van welk fruit het komt. Dat kan de app dus niet zien.' },
  { id: 'groente', naam: 'Groente' },
  { id: 'vlees', naam: 'Vlees' },
  { id: 'overig', naam: 'Overig' },
];

export const ALLERGENEN = [
  { id: 'melk', groep: 'melk', naam: 'Melk', uitleg: 'Melkeiwit en lactose. Ook lactosevrije melk, geiten- en schapenmelk worden rood.', tags: ['en:milk'], rx: MELK, niet: MELK_NIET, voorbeelden: ['volle melk', 'caseïne', 'wei'] },

  { id: 'soja', groep: 'peul', naam: 'Soja', tags: ['en:soybeans'], voorbeelden: ['sojasaus', 'tofu'],
    rx: ['\\bk[et]*(?:tj|c)ap\\b', '\\byuba\\b', '\\btau(?:co|si)\\b', '\\bdouchi\\b', '\\bglycine\\s+max\\b', '\\bbean\\s+curd\\w*', '\\btah(?:oe|u)\\b', '\\bteriyaki\\w*', '\\bhoisin\\w*', '\\bponzu\\b', '\\bgochujang\\b', '\\w*soi?j\\w*(?:\\s+(?:bon|bohn)\\w+)?', '\\bsoy\\w*(?:\\s+beans?)?', '\\bsoia\\b', '\\btofu\\b', '\\btempeh?\\b', '\\bedamame\\b', '\\bmiso\\b', '\\bnatto\\b', '\\btamari\\b', '\\bshoyu\\b', '\\bokara\\b', '\\btvp\\b', '\\be[\\s-]?426\\b'] },
  { id: 'erwt', groep: 'peul', naam: 'Erwt', uitleg: 'Ook erwteneiwit, doperwten en peultjes.', voorbeelden: ['erwtenvezel', 'peultjes'],
    rx: ['\\bpea(?:prot|fib)\\w*', '\\bmange[\\s-]?tout\\b', '\\w*(?:zucker|kaiser)schote\\w*', '\\bchicharos?\\b', '\\barvejas?\\b', '\\braasdonders?\\b', '\\bpisum\\b', '\\bsugar\\s?snaps?\\b', '\\bkapucijners?\\b', '\\w*erwt\\w*', '\\bpeas?\\b', '\\w*erbse\\w*', '\\bpois\\b', 'guisante\\w*', 'pisell\\w*', '\\bpeul(?:tjes|en)\\b'],
    niet: ['\\w*kikker[\\s-]*erwt\\w*', '\\bchick[\\s-]*peas?\\b', '\\w*kichererbse\\w*', '\\bpois[\\s-]+chiches?\\b'] },
  { id: 'pinda', groep: 'peul', naam: 'Pinda', tags: ['en:peanuts'], voorbeelden: ['pinda', 'arachideolie'],
    rx: ['\\w*pinda\\w*', '\\bpeanut\\w*', '\\bground\\s?nuts?\\b', '\\baardno\\w*', '\\barachi\\w*', '\\w*erdnu\\w*', 'cacahu\\w*', '\\bmani\\b', '\\bsatay\\b', '\\bsate(?:saus)?\\b'] },
  { id: 'lupine', groep: 'peul', naam: 'Lupine', tags: ['en:lupin'], voorbeelden: ['lupinemeel'], rx: ['\\w*lupin\\w*', 'altramu\\w*'] },
  { id: 'kikkererwt', groep: 'peul', naam: 'Kikkererwt', voorbeelden: ['kikkererwtenmeel', 'hummus'],
    rx: ['\\w*kikker[\\s-]*erwt\\w*', '\\bchick[\\s-]*peas?\\b', '\\w*kichererbse\\w*', '\\bpois[\\s-]+chiches?\\b', 'garbanzo\\w*', '\\bceci\\b', '\\bh(?:o?u)m+o?us\\b', '\\bgram\\s+flour\\b', '\\bbesan\\b', '\\bfalafel\\w*'] },
  { id: 'linzen', groep: 'peul', naam: 'Linzen', voorbeelden: ['rode linzen'], rx: ['\\blinze\\w*', '\\blentil\\w*', '\\blinsen\\w*', '\\blentej\\w*', '\\blenticchi\\w*', '\\burad\\b', '\\bdh?als?\\b'] },
  { id: 'bonen', groep: 'peul', naam: 'Bonen en overige', uitleg: 'Ook sperziebonen, tuinbonen, taugé en "peulvruchten" zonder soort.', voorbeelden: ['witte bonen', 'taugé'],
    rx: ['\\bkousen?band\\b', '\\btaugeh\\b', '\\bkidney\\s?beans?\\b', '\\w*bonen\\w*', '\\w*boon\\b', '\\w*boontjes?\\b', '\\bbeans?\\b', '\\w*bohne\\w*', '\\bharicots?\\b', '\\bflageolets?\\b', '\\bfeves?\\b', '\\bfeverol\\w*', '\\bjudias?\\b', '\\balubias?\\b', '\\bfrijol\\w*', '\\bhabas?\\b', '\\bfagiol\\w*', '\\bfav[ae]\\b', '\\bfaba\\b', '\\bmung\\w*', '\\btauge\\b', '\\bpeulvrucht\\w*', '\\blegumes?\\b', '\\blegumineu\\w*', '\\w*hulsenfr\\w*', '\\blegumbre\\w*', '\\blegumi\\b', '\\bpulses?\\b'],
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
  { id: 'pijnboompit', groep: 'noten', naam: 'Pijnboompit', voorbeelden: ['pijnboompitten'], rx: ['pijnboompit\\w*', 'pine\\s+nuts?', 'pinienkern\\w*', '\\bpignons?', 'pinones', 'pinoli'] },

  { id: 'sesam', groep: 'zaden', naam: 'Sesam', tags: ['en:sesame-seeds'], voorbeelden: ['sesamzaad', 'tahin'], rx: ['\\w*sesam\\w*', 'tahin\\w*', 'ajonjoli'] },
  { id: 'mosterd', groep: 'zaden', naam: 'Mosterd', tags: ['en:mustard'], voorbeelden: ['mosterdzaad'], rx: ['\\w*mosterd\\w*', 'mustard\\w*', '\\bsenf\\w*', 'moutarde', 'mostaza', '\\bsenape\\b', 'mostarda'] },
  { id: 'selderij', groep: 'groente', naam: 'Selderij', tags: ['en:celery'], voorbeelden: ['knolselderij', 'selderie'], rx: ['\\w*selder\\w*', '\\bceler[yi]\\w*', 'sellerie\\w*', '\\bapio\\b', '\\bsedano\\b'] },

  { id: 'ei', groep: 'dier', naam: 'Ei', tags: ['en:eggs'], voorbeelden: ['ei', 'eieren', 'eigeel'], rx: ['\\w*\\bei(?:er\\w*|geel\\w*|gelb\\w*|klar\\w*|wit\\w*|weiss\\w*|poeder)?\\b', '\\beggs?\\b', '\\boeufs?\\b', 'huevos?', '\\buov[ao]\\b', '\\w*ovalbumin\\w*', 'lysozym\\w*', '\\be[\\s-]?1105\\b', 'mayonaise', 'mayonnaise'], niet: ['\\b(?:plantaardige?|dierlijke?|pflanzliches)\\s+ei(?:wit|weiss)\\w*'] },
  { id: 'vis', groep: 'dier', naam: 'Vis', tags: ['en:fish'], voorbeelden: ['visolie', 'zalm'], rx: ['\\bvis(?:sen|saus|olie|gelatine|eiwit|meel|bouillon)?\\b', '\\bfish\\w*', '\\w*fisch\\w*', '\\bpoissons?\\b', 'pescado', '\\bpesce\\b', '\\bzalm\\w*', 'salmon', '\\w*lachs\\w*', 'tonijn\\w*', '\\btuna\\b', '\\bthon\\b', 'kabeljauw\\w*', '\\bcod\\b', 'koolvis', 'ansjovis\\w*', 'anchov\\w*', 'anchois', '\\bharing\\w*', 'makreel\\w*', 'sardin\\w*', 'surimi'], niet: ['tintenfisch\\w*'] },
  { id: 'schaaldier', groep: 'dier', naam: 'Schaaldieren', uitleg: 'Garnaal, krab en kreeft.', tags: ['en:crustaceans'], voorbeelden: ['garnalen'], rx: ['schaaldier\\w*', '\\w*garna\\w*', '\\w*garnele\\w*', 'shrimps?', 'prawns?', '\\bkrab\\w*', '\\bcrabe?s?\\b', '\\w*kreeft\\w*', 'lobster', '\\w*krebs\\w*', 'crevettes?', 'crusta\\w*', 'krustentier\\w*', 'gambas?', 'gamber\\w*', 'crostace\\w*'] },
  { id: 'weekdier', groep: 'dier', naam: 'Weekdieren', uitleg: 'Mossel, oester en inktvis.', tags: ['en:molluscs'], voorbeelden: ['mosselen', 'inktvis'], rx: ['weekdier\\w*', '\\w*mossel\\w*', 'mussels?', '\\w*muschel\\w*', '\\bmoules?\\b', 'oester\\w*', 'oysters?', 'huitres?', 'inktvis\\w*', 'tintenfisch\\w*', 'squid', '[ck]alamar\\w*', 'octopus', 'mollus\\w*', 'weichtier\\w*', 'scallops?', '\\bslakk?en\\b'] },

  { id: 'aardbei', groep: 'fruit', naam: 'Aardbei', voorbeelden: [], rx: ['aardbei\\w*', 'strawberr\\w*', 'erdbeer\\w*', '\\bfraises?\\b', '\\bfresas?\\b', 'fragol\\w*'] },
  { id: 'appel', groep: 'fruit', naam: 'Appel', voorbeelden: [], rx: ['\\bappel\\w*', '\\bapples?\\b', '\\bapfel\\w*', '\\bpommes?\\b', 'manzana\\w*', '\\bmel[ae]\\b'], niet: ['\\bappelzu\\w*', '\\bapfelsaure\\w*', '\\bapfelsine\\w*', '\\bpommes?\\s+de\\s+terre\\b'] },
  { id: 'peer', groep: 'fruit', naam: 'Peer', voorbeelden: [], rx: ['\\bpeer\\b', '\\bperen\\w*', '\\bpears?\\b', '\\bbirne\\w*', '\\bpoires?\\b', '\\bperas?\\b', '\\bpere\\b'] },
  { id: 'perzik', groep: 'fruit', naam: 'Perzik en nectarine', voorbeelden: [], rx: ['perzik\\w*', 'nectarin\\w*', 'nektarine\\w*', '\\bpeach\\w*', 'pfirsich\\w*', '\\bpeches?\\b', 'melocoton\\w*', '\\bpes(?:ca|che)\\b'] },
  { id: 'abrikoos', groep: 'fruit', naam: 'Abrikoos', voorbeelden: [], rx: ['abriko\\w*', 'apricot\\w*', 'aprikose\\w*', 'abricot\\w*', 'albaricoque\\w*', 'albicocc\\w*'] },
  { id: 'kers', groep: 'fruit', naam: 'Kers', voorbeelden: [], rx: ['\\bkers\\b', '\\bkersen\\w*', '\\bmorellen\\b', '\\bcherr(?:y|ies)\\b', '\\w*kirsch\\w*', '\\bcerises?\\b', '\\bcerezas?\\b', 'ciliegi\\w*', '\\bamarena\\w*'], niet: ['\\bcherry\\s+tomat\\w*', '\\w*kirschtomat\\w*', '\\btomates?\\s+cerises?\\b'] },
  { id: 'pruim', groep: 'fruit', naam: 'Pruim', voorbeelden: [], rx: ['pruim\\w*', '\\bplums?\\b', '\\bprunes?\\b', 'pflaume\\w*', 'zwetsch\\w*', 'ciruela\\w*', 'prugn\\w*', '\\bsusin[ae]\\b'], niet: ['pruimtoma\\w*', '\\bplum\\s+tomat\\w*'] },
  { id: 'banaan', groep: 'fruit', naam: 'Banaan', voorbeelden: [], rx: ['\\w*bana(?:an|n)\\w*', 'platano\\w*'] },
  { id: 'kiwi', groep: 'fruit', naam: 'Kiwi', voorbeelden: [], rx: ['\\bkiwi\\w*'] },
  { id: 'mango', groep: 'fruit', naam: 'Mango', voorbeelden: [], rx: ['\\bmango(?!ld|sta)\\w*'] },
  { id: 'ananas', groep: 'fruit', naam: 'Ananas', voorbeelden: [], rx: ['ananas\\w*', 'pineapple\\w*', '\\bpina\\b'] },
  { id: 'citrus', groep: 'fruit', naam: 'Citrusvruchten', uitleg: 'Sinaasappel, citroen, limoen, mandarijn en grapefruit.', voorbeelden: [], rx: ['citrus\\w*', 'sinaasappel\\w*', '\\borange\\w*', 'naranja\\w*', '\\baranci\\w*', 'apfelsine\\w*', 'citroen\\w*', '\\blemons?\\b', 'zitrone\\w*', '\\bcitrons?\\b', '\\blimon(?:es|e|i)?\\b', 'limoen\\w*', '\\blimes?\\b', 'limette\\w*', 'mandari\\w*', 'clementin\\w*', 'tangerin\\w*', 'grapefruit\\w*', 'pompelmo\\w*', 'pamplemousse\\w*', 'pomelo\\w*', 'pampelmuse\\w*', '\\byuzu\\b', 'bergamot\\w*', 'agrum\\w*'], niet: ['citroenzu\\w*', 'citroengras\\w*', 'citroenmelisse', 'zitronensaure\\w*', 'zitronengras', '\\bcitrusvezel\\s+vrij'] },
  { id: 'druif', groep: 'fruit', naam: 'Druif', uitleg: 'Ook rozijnen, krenten, wijn en wijnazijn.', voorbeelden: [], rx: ['\\bdrui(?:f|ven)\\w*', 'rozijn\\w*', '\\bkrenten\\w*', '\\bgrapes?\\b', 'raisins?', '\\bsultana\\w*', '\\bcurrants?\\b', '\\w*traube\\w*', 'rosinen?', '\\buvas?\\b', '\\bpasas?\\b', '\\bwijn(?!steen)\\w*', '\\bwine\\b', '\\bwein(?!ig|st|sa)\\w*', '\\bvins?\\b', '\\bvino\\b'], niet: ['\\btraubenzucker\\w*', '\\bdruivensuiker\\w*', '\\b(?:black|red|white)[\\s-]*currants?\\b'] },
  { id: 'framboos', groep: 'fruit', naam: 'Framboos en braam', voorbeelden: [], rx: ['framboo\\w*', 'framboz\\w*', 'raspberr\\w*', 'himbeer\\w*', 'framboise\\w*', 'frambuesa\\w*', 'lampon[ei]', '\\bbra(?:am|men)\\w*', 'blackberr\\w*', 'brombeer\\w*', '\\bmures?\\b', '\\bmoras?\\b'] },
  { id: 'bosbes', groep: 'fruit', naam: 'Bosbes en cranberry', voorbeelden: [], rx: ['bosbe\\w*', '\\bblauwe\\s+bes\\w*', 'veenbes\\w*', 'blueberr\\w*', 'bilberr\\w*', 'cranberr\\w*', 'heidelbeer\\w*', 'blaubeer\\w*', 'preiselbeer\\w*', 'myrtille\\w*', '\\bairelles?\\b', 'canneberge\\w*', 'arandano\\w*', 'mirtill\\w*'] },
  { id: 'meloen', groep: 'fruit', naam: 'Meloen', voorbeelden: [], rx: ['\\w*meloen\\w*', '\\w*melons?\\b', '\\w*melone\\w*', '\\bsandia\\b', '\\banguria\\b', 'pasteque'] },
  { id: 'avocado', groep: 'fruit', naam: 'Avocado', voorbeelden: [], rx: ['avocado\\w*', '\\bavocats?\\b', 'aguacate\\w*', 'guacamole'] },
  { id: 'vijg', groep: 'fruit', naam: 'Vijg', voorbeelden: [], rx: ['vijg\\w*', '\\bfigs?\\b', '\\bfeigen?\\w*', '\\bfigues?\\b', '\\bhigos?\\b', '\\bfich[io]\\b'] },
  { id: 'tomaat', groep: 'groente', naam: 'Tomaat', voorbeelden: [], rx: ['\\w*toma(?:at|ten|tjes)\\w*', 'tomato\\w*', 'tomate\\w*', 'pomodor\\w*', 'ketchup', 'passata'] },
  { id: 'wortel', groep: 'groente', naam: 'Wortel', voorbeelden: [], rx: ['\\bwortel(?:s|en|tjes|sap\\w*|puree|poeder|concentraat|extract)?\\b', '\\b(?:winter|was|bos)?peen\\b', '\\bwinterwortel\\w*', '\\bcarrots?\\b', 'karotte\\w*', '\\bmohren?\\w*', '\\bcarottes?\\b', 'zanahoria\\w*', '\\bcarot[ae]\\b'] },
  { id: 'paprika', groep: 'groente', naam: 'Paprika en chilipeper', voorbeelden: [], rx: ['\\w*paprika\\w*', 'capsicum', '\\b(?:bell|red|green|chil[il]i?)\\s+peppers?', '\\bpoivrons?\\b', 'pimiento\\w*', '\\bpiment\\w*', 'peperon\\w*', '\\bchil[il]\\w*', 'cayenne\\w*', 'jalapeno\\w*', '\\bspaanse\\s+peper\\w*', '\\be[\\s-]?160c\\b'] },
  { id: 'ui', groep: 'groente', naam: 'Ui, prei en bieslook', voorbeelden: [], rx: ['\\b(?:bos|lente|zilver)?ui(?:en\\w*|tjes)?\\b', 'sjalot\\w*', '\\bonions?\\b', 'shallots?', '\\w*zwiebel\\w*', 'schalotte\\w*', 'oignons?', 'echalotes?', 'cebolla\\w*', 'cebollin\\w*', 'cipoll\\w*', '\\bprei(?!s)\\w*', '\\bleeks?\\b', '\\blauch\\w*', 'poireaux?', '\\bpuerros?\\b', 'bieslook\\w*', '\\bchives?\\b', 'schnittlauch\\w*', 'ciboulette'] },
  { id: 'knoflook', groep: 'groente', naam: 'Knoflook', voorbeelden: [], rx: ['knoflook\\w*', 'garlic\\w*', 'knoblauch\\w*', '\\bail\\b', '\\bajo\\b', '\\baglio\\b'] },
  { id: 'aardappel', groep: 'groente', naam: 'Aardappel', voorbeelden: [], rx: ['\\w*aardappel\\w*', 'potato\\w*', 'kartoffel\\w*', '\\bpommes?\\s+de\\s+terre\\b', '\\bpatat[ae]s?\\b'], niet: ['\\bzoete\\s+aardappel\\w*', '\\bsweet\\s+potato\\w*', 'susskartoffel\\w*', '\\bpatates?\\s+douces?\\b'] },
  { id: 'spinazie', groep: 'groente', naam: 'Spinazie', voorbeelden: [], rx: ['spinazie\\w*', 'spinach', '\\bspinat\\w*', 'epinards?', 'espinacas?', '\\bspinaci\\b'] },
  { id: 'kool', groep: 'groente', naam: 'Koolsoorten', uitleg: 'Onder meer bloemkool, broccoli, spruitjes en zuurkool.', voorbeelden: [], rx: ['\\b(?:bloem|boeren|spits|zuur|savooie|palm|spruit|raap)?kool\\b', 'spruitjes', 'broccoli\\w*', 'brokkoli\\w*', 'cabbage', 'cauliflower', '\\bkale\\b', 'brussels\\s+sprouts?', '\\w*kohl\\b', 'sauerkraut\\w*', '\\bchoux?\\b', 'coliflor', 'repollo', '\\bcavol\\w*', '\\bverza\\b', '\\bcrauti\\b'] },
  { id: 'komkommer', groep: 'groente', naam: 'Komkommer en augurk', voorbeelden: [], rx: ['komkommer\\w*', 'augurk\\w*', 'cucumber\\w*', 'gherkins?', '\\w*gurken?\\w*', 'concombres?', 'cornichons?', 'pepin(?:o|ill)\\w*', 'cetriol\\w*'] },
  { id: 'pompoen', groep: 'groente', naam: 'Pompoen en courgette', voorbeelden: [], rx: ['pompoen\\w*', 'courgette\\w*', 'pumpkin\\w*', 'zucchin\\w*', '\\bsquash\\b', 'kurbis\\w*', 'potiron\\w*', '\\bcourges?\\b', 'calabac\\w*', 'calabaza\\w*', '\\bzucca\\b'] },
  { id: 'aubergine', groep: 'groente', naam: 'Aubergine', voorbeelden: [], rx: ['aubergine\\w*', 'eggplant\\w*', 'berenjena\\w*', 'melanzan\\w*'] },
  { id: 'biet', groep: 'groente', naam: 'Biet', voorbeelden: [], rx: ['\\b(?:rode)?biet(?:en\\w*|jes)?\\b', '\\bbeet(?:s|root\\w*)?\\b', '\\brote\\s+be[et]te\\w*', 'betterave\\w*', 'remolacha\\w*', 'barbabietol\\w*', '\\be[\\s-]?162\\b'], niet: ['\\bsugar\\s+beets?\\b', '\\bbetterave\\s+sucriere'] },
  { id: 'asperge', groep: 'groente', naam: 'Asperge', voorbeelden: [], rx: ['asperge\\w*', 'asparag\\w*', 'spargel\\w*', 'esparrago\\w*'] },
  { id: 'paddenstoel', groep: 'groente', naam: 'Paddenstoelen', voorbeelden: [], rx: ['paddenstoel\\w*', 'paddestoel\\w*', 'champignon\\w*', 'mushroom\\w*', '\\w*pilze?\\b', '\\bfunghi\\b', '\\bporcini\\b', '\\bsetas?\\b', 'shiitake', '\\bcepes?\\b', 'eekhoorntjesbrood', 'mycoprot\\w*', 'quorn'] },
  { id: 'rund', groep: 'vlees', naam: 'Rund en kalf', voorbeelden: [], rx: ['\\w*\\brund\\w*', '\\bkalf\\w*', '\\bbeef\\b', '\\bveal\\b', '\\brind\\w*', '\\bkalb\\w*', '\\bboeufs?\\b', '\\bveau\\b', '\\bbovin\\w*', 'ternera', '\\bvacuno\\b', '\\bmanzo\\b', '\\bvitello\\b'] },
  { id: 'varken', groep: 'vlees', naam: 'Varken', uitleg: 'Ook ham, spek, bacon, salami en chorizo.', voorbeelden: [], rx: ['varken\\w*', '\\bspek(?:jes|vet|blok\\w*)?\\b', '\\w*\\bham(?:blok\\w*|reepjes)?\\b', '\\bpork\\b', '\\bbacon\\b', '\\bschwein\\w*', '\\bspeck\\b', '\\w*schinken\\w*', '\\bporcs?\\b', '\\bjambons?\\b', 'lardons?', '\\bcerdo\\b', '\\bjamon\\b', 'maiale', '\\bsuino\\b', 'prosciutto', 'pancetta', 'salami', 'chorizo', 'reuzel', '\\blard\\b'] },
  { id: 'kip', groep: 'vlees', naam: 'Kip en ander gevogelte', uitleg: 'Ook kalkoen en eend.', voorbeelden: [], rx: ['\\bkip\\b', '\\bkip(?:pen|fil|vlees|vet|bouillon|extract|poeder)\\w*', '\\bchicken\\w*', 'hahnchen\\w*', '\\bhuhn\\w*', '\\bpoulets?\\b', 'volailles?', '\\bpollo\\b', 'gevogelte\\w*', '\\bpoultry\\b', 'geflugel\\w*', 'kalkoen\\w*', '\\bturkey\\b', '\\bputen\\w*', 'truthahn\\w*', '\\bdinde\\b', '\\bpavo\\b', 'tacchino', '\\beend(?:en\\w*)?\\b', '\\bduck\\b', '\\bente\\b', '\\bcanard\\b', '\\bpato\\b', '\\banatra\\b'], niet: ['\\bkippenei\\w*', '\\bhuhnerei\\w*'] },
  { id: 'lam', groep: 'vlees', naam: 'Lam, schaap en geit', voorbeelden: [], rx: ['\\blam\\b', '\\blams\\w*', '\\blamb\\b', '\\blamm\\w*', '\\bagneau\\b', 'cordero', 'agnello', 'schapenvlees', 'geitenvlees', '\\bmutton\\b', '\\bmouton\\b'] },
  { id: 'wild', groep: 'vlees', naam: 'Wild, konijn en paard', voorbeelden: [], rx: ['\\bkonijn\\w*', '\\brabbit\\b', 'kaninchen\\w*', '\\blapin\\b', 'conejo', 'coniglio', '\\bpaard\\w*', '\\bhorse\\s?meat', '\\bpferd\\w*', '\\bcheval\\b', '\\bhert(?:en\\w*)?\\b', '\\breebout\\b', 'venison', '\\bhirsch\\w*', 'wildzwijn\\w*', '\\bwild\\s+boar\\b', 'wildschwein\\w*', 'sanglier'] },
  { id: 'gelatine', groep: 'vlees', naam: 'Gelatine en collageen', uitleg: 'Meestal van varken of rund, soms van vis.', voorbeelden: [], rx: ['\\w*gelatin\\w*', '\\w*collage+n\\w*', 'kollagen\\w*', '\\be[\\s-]?441\\b'] },

  { id: 'sulfiet', groep: 'overig', naam: 'Sulfiet', uitleg: 'E220 tot en met E228, onder meer in wijn en gedroogd fruit.', tags: ['en:sulphur-dioxide-and-sulphites'], voorbeelden: ['natriumsulfiet', 'E220'], rx: ['\\w*sul(?:f|ph)it?i?e?t\\w*', '\\be[\\s-]?22[0-8]\\b', 'zwaveldioxide', 'sul(?:f|ph)ur\\s+dioxide', 'schwefeldioxid', 'anhydride\\s+sulfureux', 'solfit\\w*', 'anidride\\s+solforosa'] },
];

const bron = '(?:zonnebloem|sunflower|sonnenblumen?|tournesol|girasole?|koolzaad|raapzaad|rapeseed|canola|raps|colza)';
const lec = '(?:\\w*lecit\\w*|e[\\s-]?322)';
const anderEiwit = '(?:tarwe|aardappel|rijst|mais|wheat|potato|rice|corn|weizen|kartoffel|reis)';
const plantEiwit = '(?:plantaardige?\\s+(?:gehydrolyseerde?\\s+)?(?:eiwit|vezel|protein)\\w*|pflanzen(?:eiweiss|protein|faser)\\w*|eiwit\\w*\\s+van\\s+plantaardige|gehydrolyseerde?\\s+(?:eiwit|protein)\\w*|hydroly[sz]ed\\s+protein\\w*|textured\\s+protein\\w*|(?:eiwit|protein|eiweiss)hydrolysa\\w*|(?:vegetable|plant)[\\s-]+(?:protein|fib)\\w*|pflanzliche?s?\\s+(?:eiweiss|protein|faser)\\w*|(?:proteines?|fibres?)\\s+vegetales?|proteinas?\\s+vegetal(?:es)?|proteine\\s+vegetali)';
const groep = (id) => ALLERGENEN.filter((a) => a.groep === id).map((a) => a.id);
// Kan het gekozen allergeen bevatten, maar het etiket zegt het niet.
export const TWIJFEL = [
  { id: 'zuivel', naam: 'Bevat vaak melk', uitleg: 'het etiket noemt geen melk, controleer het', voor: ['melk'], rx: ['\\bcustard\\w*', '\\broomaroma\\w*', '\\bcrema\\b', '\\bkoffiecreamer\\w*'] },
  { id: 'worcester', naam: 'Worcestersaus', uitleg: 'kan soja bevatten', voor: ['soja'], rx: ['\\bworcester\\w*'] },
  { id: 'lecithine', naam: 'Lecithine zonder bron', uitleg: 'kan van soja zijn', voor: ['soja'], rx: [`\\b${lec}\\b`],
    niet: [`\\b${bron}[\\s-]*${lec}`, `\\b${lec}\\s*(?:[(\\[]?\\s*e[\\s-]?322\\s*[)\\]]?)?\\s*[(\\[:]?\\s*(?:uit|van|from|aus|de|di)?\\s*${bron}(?:pitten|kernen)?\\b`] },
  { id: 'eiwit', naam: 'Plantaardig eiwit of vezel', uitleg: 'kan van soja, erwt of een andere peulvrucht zijn', voor: ['soja', 'erwt', 'lupine', 'bonen', 'kikkererwt'], rx: [plantEiwit], niet: [`${plantEiwit}\\s*[(\\[:]\\s*${anderEiwit}\\w*\\s*[)\\]]`] },
  { id: 'peul', naam: 'Peulvruchten, soort niet genoemd', uitleg: 'controleer welke', voor: ['soja', 'erwt', 'pinda', 'lupine', 'kikkererwt', 'linzen'], rx: ['\\bpeulvrucht\\w*', '\\blegumes\\b', '\\w*hulsenfr\\w*', '\\blegumineu\\w*', '\\bpulses\\b'] },
  { id: 'noten', naam: 'Noten, soort niet genoemd', uitleg: 'controleer welke', voor: ['amandel', 'hazelnoot', 'walnoot', 'cashew', 'pecan', 'para', 'pistache', 'macadamia'], tags: ['en:nuts'], rx: ['\\bnoten\\b', '\\b(?:tree\\s+)?nuts\\b', '\\bnusse\\b', '\\bschalenfr\\w*', 'fruits\\s+a\\s+coque', 'frutos\\s+de\\s+cascara', 'frutta\\s+a\\s+guscio'] },
  { id: 'fruit', naam: 'Fruit, soort niet genoemd', uitleg: 'controleer welk fruit', voor: groep('fruit'), rx: ['\\bvruchten\\w*', '\\bfruits?(?:sap\\w*|puree|concentraat|mix)?\\b', '\\bfruchte?\\w*', '\\bfrutas?\\b', '\\bfrutta\\b'],
    niet: ['\\bfruits?\\s+(?:a\\s+coque|de\\s+mer)', '\\bfrutta\\s+a\\s+guscio', '\\bfruchtzucker\\w*'] },
  { id: 'groente', naam: 'Groente, soort niet genoemd', uitleg: 'controleer welke groente', voor: groep('groente'), rx: ['\\bgroente\\w*', '\\bvegetables?\\b(?!\\s+(?:oil|fat|prot|fib|glyc|marg|gum))', 'gemuse\\w*', 'verduras?', '\\bverdur[ae]\\b'] },
  { id: 'kruiden', naam: 'Kruiden of specerijen, niet uitgeschreven', uitleg: 'kan ui, knoflook of paprika bevatten', voor: ['ui', 'knoflook', 'paprika', 'selderij'], rx: ['\\bspecerij\\w*', '\\bkruiden(?:mix|extract\\w*|mengsel)?\\b', '\\bspices?\\b', 'gewurz\\w*', '\\bepices?\\b', '\\bespecias?\\b', '\\bspezie\\b'] },
  { id: 'vlees', naam: 'Vlees of dierlijk vet, soort niet genoemd', uitleg: 'controleer van welk dier', voor: ['rund', 'varken', 'kip', 'lam', 'wild'], rx: ['\\bvlees\\w*', '\\bmeats?\\b', '\\bfleisch\\w*', '\\bviandes?\\b', '\\bcarnes?\\b', '\\bdierlijke?\\s+(?:eiwit|vet)\\w*', '\\banimal\\s+(?:fat|prot)\\w*', '\\btierische?s?\\s+(?:fett|eiweiss)\\w*'],
    niet: ['\\bvleesvervang\\w*', '\\bvleestoma\\w*', '\\bfleischersatz\\w*', '\\bfleischtomat\\w*', '\\bmeat\\s+(?:free|substitute|alternative)'] },
  { id: 'gelatinebron', naam: 'Gelatine zonder bron', uitleg: 'is meestal van varken of rund', voor: ['varken', 'rund'], rx: ['\\w*gelatin\\w*', '\\be[\\s-]?441\\b'] },
];

// Woorden die op veel etiketten staan, in de zes talen die de app leest. Alleen om te bepalen of een lijst leesbaar is; ze zeggen niets over allergenen.
export const BEKEND = [
  '\\b(?:water|suiker|zout|zeezout|bloem|gist|azijn|zetmeel|honing|cacao|kakao|cocoa|chocola\\w*|vanill\\w*|vainilla|vaniglia|kaneel|koffie|thee|rijst\\w*|peper\\w*|kruiden\\w*|specerij\\w*|ingredi\\w*|aroma\\w*|arom[ei]\\w*|\\w*stroop|\\w*suiker|\\w*zetmeel|\\w*bloem|\\w*meel|\\w*vezels?|\\w*olie|\\w*vet(?:ten)?|vlokken|granen|volkoren\\w*|natuurlijk\\w*|biologisch\\w*|plantaardig\\w*|gemodificeerd\\w*|gedroogd\\w*|magere?|poeder|\\w*concentraat|\\w*extract\\w*|kleurstof\\w*|conserveermiddel\\w*|\\w*middelen?|\\w*regelaars?|\\w*versterkers?|zoetstof\\w*|\\w*zuur|\\w*zuren|emulgator\\w*|stabilisator\\w*|antioxidant\\w*|palm\\w*|raapzaad|koolzaad|zonnebloem\\w*|olijf\\w*|\\w*zaad|\\w*zaden|\\w*pitten|saus|vitaminen?|mineralen|ijzer|foliumzuur|\\w*sap)\\b',
  '\\b(?:sugar|salt|flour|oil|oils|yeast|vinegar|starch|\\w*syrup|honey|cinnamon|coffee|tea|rice|pepper|herbs?|spices?|flavou?r\\w*|fats?|fibres?|fiber|natural|organic|vegetable|modified|dried|powder|\\w*concentrated?|colou?r\\w*|preservative\\w*|raising|thickeners?|sweeteners?|\\w*acid|acidity|emulsifiers?|stabili[sz]ers?|rapeseed|sunflower|olive|seeds?|sauce|vitamins?|minerals?|iron|juice|carbonated|sodium|calcium|magnesium|potassium|citric|baking|soda|water)\\b',
  '\\b(?:wasser|\\w*wasser|\\w*zucker|\\w*salz|\\w*mehl|hefe|\\w*essig|\\w*starke|honig|zimt|kaffee|reis|pfeffer|krauter|\\w*sirup|\\w*ol|ole|\\w*fett|\\w*fette|\\w*faser\\w*|naturlich\\w*|pflanzlich\\w*|modifiziert\\w*|getrocknet\\w*|\\w*pulver|\\w*konzentrat|\\w*extrakt\\w*|farbstoff\\w*|konservierungs\\w*|\\w*mittel|\\w*regulator|\\w*saure\\w*|emulgatoren|stabilisatoren|sonnenblumen\\w*|raps\\w*|\\w*samen|\\w*kerne|vitamine|eisen|\\w*saft\\w*|\\w*masse|zutaten|susstoff\\w*|sussungs\\w*|verdickungs\\w*|gewurze?)\\b',
  '\\b(?:eau|sucre|sel|farines?|levure\\w*|vinaigre|amidon\\w*|fecule|miel|cannelle|cafe|riz|poivre|herbes?|epices?|\\w*sirop|huiles?|graisses?|matieres?|naturels?|vegetales?|vegetaux|modifie\\w*|poudre|\\w*extraits?|colorants?|conservateurs?|epaississants?|edulcorants?|acides?|correcteurs?|emulsifiants?|stabilisants?|gelifiants?|tournesol|olive|graines?|vitamines?|fer|jus|pate|biologique|cereales?|affines?)\\b',
  '\\b(?:agua|azucar(?:es)?|sal|harinas?|levadura|vinagre|almidon\\w*|miel|canela|arroz|pimienta|especias|jarabe|aceites?|grasas?|natural(?:es)?|vegetal(?:es)?|modificad\\w*|polvo|extracto\\w*|colorantes?|conservador\\w*|conservantes?|espesantes?|edulcorantes?|acido|corrector\\w*|emulgentes?|emulsionantes?|estabilizantes?|estabilizadores?|gasificantes?|girasol|oliva|semillas?|vitaminas|hierro|zumo|pasta|antioxidantes?|cereales|ecologic\\w*)\\b',
  '\\b(?:acqua|zucchero|sale|farina|farine|lievito|aceto|amido|miele|cannella|riso|pepe|spezie|sciroppo|olio|oli|grassi|natural[ei]|vegetal[ei]|modificato|polvere|estratto|coloranti?|conservanti?|addensanti?|edulcoranti?|acidi|correttor\\w*|emulsionanti?|stabilizzanti?|agenti|lievitanti|girasole|oliva|semi|vitamine|ferro|succo|pasta|antiossidanti?|integrale|crusca|fiocchi|malto)\\b',
  '\\be[\\s-]?\\d{3,4}[a-z]?\\b', '\\b(?:palm\\w*|\\w*carbona\\w*|\\w*phosph\\w*|\\w*fosfa\\w*|\\w*citra\\w*|pe[ck]tin\\w*|\\w*dextrin\\w*|dextrose|glu[ck]ose\\w*|fructose|\\w*xantha\\w*|gellan\\w*|to[ck]opherol\\w*|tocoferol\\w*|curcum\\w*|[ck]ur[ck]uma|stevi\\w*|sorbitol|niacin\\w*)\\b',
];
// Letters en veelvoorkomende woorden uit talen die de app niet leest.
export const VREEMD = [
  '[\\u0370-\\u1fff\\u2c00-\\ud7ff\\uf900-\\ufaff\\ufe70-\\ufeff]', '[\\u00f8\\u0142\\u0131]',
  '\\b(?:sukker|socker|sokeri|vand|vatten|vann|hvede\\w*|hvete\\w*|vete\\w*|\\w*maelk\\w*|\\w*mjolk\\w*|\\w*melke\\w*pulver|ost|smor|flode|flote|aeg|agg|olja|gaer|jast|syre|og|och|ikke|innehaller|indeholder|majs\\w*|solsikke\\w*|kakaosmor|kakaomassa|ingredienser)\\b',
  '\\b(?:cukier|cukr|cukor|mleko|mleka|mlek\\w*|mliek\\w*|maka|maki|woda|voda|viz|sol|so|olej\\w*|tluszcz\\w*|maslo|skrobia|skrob|orzech\\w*|jaja|serwatk\\w*|syrovatk\\w*|pszenn\\w*|psenicn\\w*|skladniki|slozeni|moze|zawiera\\w*|bialk\\w*|tej|tejpor|liszt|buzaliszt|zahar|lapte|faina|seker|sut|tuz|unu|vesi|suola|maito\\w*|vehna\\w*)\\b',
  '\\b(?:acucar|leite|farinha|oleo|manteiga|ovos?|soro|amendoas|avelas|gordura|cacau|agua\\s+e|em\\s+po|trigo\\s+integral\\s+e|pode\\s+conter|fermento|cevada|queijo|sumo|noz(?:es)?|natas)\\b',
];
