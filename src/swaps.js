/* Vervangingen. Per regel: ingrediënten (Nederlandse naam uit foods.js, of =Engelse naam)|Engelse woorden in de bereiding|opties.
   Een optie: naam~zit erin~kan erin zitten~tip. Opties staan op volgorde van voorkeur, gescheiden met ;; */
const tekst = String.raw`
boter|(?<!peanut |almond |cocoa )butter(?:ed|y)?|plantaardige margarine~~melk,soja,erwt~om mee te bakken en in deeg;;olijfolie~~~alleen om in te bakken: gebruik iets minder dan de boter;;kokosolie~kokos~~smaakt licht naar kokos
gemengde groente|vegetables|wortel, courgette en broccoli~wortel,pompoen,kool~~zelf snijden, zonder erwten en bonen;;courgette en paprika~pompoen,paprika~~zelf snijden, zonder erwten en bonen
karamel|caramel|karamel van suiker en water~~~zelf smelten in een droge pan
spliterwt|split peas?|zoete aardappel in blokjes~aardappel~~kook deze apart gaar
gochujang|gochujang|sambal met een beetje honing~paprika~soja,gluten,sulfiet~begin met weinig, dit is heter
fenegriek|fenugreek|mosterdzaad met een snufje selderijzout~mosterd,selderij~~gebruik weinig
margarine|margarine|plantaardige margarine~~melk,soja,erwt~kies er een zonder melk;;olijfolie~~~alleen om in te bakken
gehakt (vaak rund en varken)|mince|kipgehakt~kip~melk,soja,erwt,gluten,tarwe,ei~vraag de slager wat er doorheen zit
maggi|maggi|zout met verse peterselie en lavas~~selderij~gebruik weinig en proef
miso|miso|zout met een beetje honing~~~gebruik weinig en proef
pesto|pesto|basilicum met olijfolie, zout en pijnboompitten~pijnboompit~~zelf fijnmalen, zonder kaas;;basilicum met olijfolie en zout~~~zelf fijnmalen, zonder kaas en noten
glasnoedels|glass noodles|rijstnoedels~~gluten~week of kook volgens de verpakking
chocoladepasta met hazelnoot|nutella|pure chocolade zonder melk en soja, gesmolten~~melk,soja,hazelnoot,amandel,pinda,gluten,tarwe~minder zoet
haverdrank|oat milk|rijstdrank~~soja,erwt,amandel~dunner dan haverdrank
melk|(?<!coconut |almond |soy |soya |oat |rice |condensed |evaporated )(?:butter)?milk|rijstdrank~~soja,erwt,amandel~dunner en zoeter dan melk;;haverdrank ongezoet~gluten~soja,erwt,tarwe~past bijna overal;;kokosmelk, verdund met water~kokos~melk,guar,sulfiet~smaakt naar kokos
room|(?<!ice |ice-|sour |soured |coconut |cocoa )cream|kokosroom~kokos~melk,guar,sulfiet~ook om op te kloppen als hij koud is;;haverroom~gluten~soja,erwt,guar,tarwe~om mee te koken, niet om op te kloppen
zure room|(?:sour(?:ed)? cream|cr[eè]me fra[iî]che|fromage frais)|kokosyoghurt ongezoet met een beetje azijn~kokos~soja,erwt,melk,guar,tara,amandel,sulfiet~pas op het laatst erdoor roeren
yoghurt of kwark|(?:yogh?urt|quark)|kokosyoghurt ongezoet~kokos~soja,erwt,melk,guar,tara,amandel~smaakt licht naar kokos
kaas|(?:cheeses?|parmesan|mozzarella|cheddar|feta|ricotta|mascarpone|gruy[eè]re|pecorino|gouda|brie|manchego|paneer|parmigiano(?:-reggiano)?|emmentaler|stilton|queso fresco)|plantaardige kaas op basis van kokosolie~kokos~soja,erwt,melk,amandel,cashew,aardappel~smelt anders dan gewone kaas;;edelgistvlokken~~gluten~voor een hartige smaak, niet om te smelten
=cream cheese,=mascarpone,=ricotta,=cottage cheese,=farmers cheese,=fromage frais|(?:cream cheese|mascarpone|ricotta|cottage cheese|fromage frais|cheeses?)|plantaardige roomkaas~~soja,erwt,melk,amandel,cashew,kokos,guar,johannes~zachter dan gewone roomkaas, dus koel het gerecht goed
=paneer|paneer|kipfilet in blokjes~kip~melk,soja,erwt,gluten~goed gaar bakken;;champignons~paddenstoel~~bak ze eerst bruin
gecondenseerde melk|(?:condensed|evaporated) milk|gecondenseerde kokosmelk~kokos~melk,guar,sulfiet~let op of het recept gezoet of ongezoet vraagt
roomijs|ice[- ]cream|sorbetijs~~melk,ei,guar,johannes,soja,citrus,aardbei,framboos,mango~kies een smaak die mag
dulce de leche|dulce de leche|karamel van kokosmelk en suiker~kokos~melk,guar,sulfiet~zachtjes laten inkoken tot het dik is
deeg|(?:pastry|filo|phyllo)|kant-en-klaar deeg met plantaardige olie~gluten,tarwe~melk,soja,ei,erwt~kies hetzelfde soort deeg als in het recept
chocolade,melkchocolade|(?:milk chocolate|white chocolate|dark chocolate|plain chocolate|chocolate)|pure chocolade zonder melk en soja~~melk,soja,hazelnoot,amandel,pinda,gluten,tarwe~donkerder en minder zoet
custard|custard(?: powder)?|vanillesaus van rijstdrank en maizena~mais~soja,erwt,gluten~zelf maken met vanille en suiker
sojasaus|(?:dark |light )?soya? sauce|kokos-aminos~kokos~soja,gluten~zoeter dan sojasaus, dus voeg wat zout toe;;zout met een scheutje balsamicoazijn~druif~sulfiet~gebruik weinig en proef
oestersaus|oyster sauce|kokos-aminos met een beetje suiker~kokos~soja,gluten~laat even inkoken
hoisinsaus|hoisin(?: sauce)?|honing met kokos-aminos en knoflook~kokos,knoflook~soja,gluten~minder dik dan hoisinsaus
kerrie|(?:madras |curry )(?:powder|paste)|komijn, korianderzaad, kurkuma en gember~~mosterd,selderij,gluten,sesam,sulfiet~zelf mengen, dus zonder fenegriek
thaise currypasta|curry paste|gember, citroengras, limoen en verse koriander~citrus~sulfiet~zelf fijnmalen
bonen|(?:(?:kidney|black|white|butter|cannellini|borlotti|haricot|navy|pinto|lima|green|runner|broad|french|canned) )?beans?|zoete aardappel in blokjes~aardappel~~kook deze apart gaar;;champignons~paddenstoel~~bak ze eerst bruin
=green beans,=runner beans,=chinese long beans,=broad beans|(?:(?:green|runner|broad|french|long) )?beans?|groene asperges~asperge~~korter garen dan bonen;;courgette in reepjes~pompoen~~korter garen dan bonen;;broccoli~kool~~in kleine roosjes
erwt|(?:(?:frozen|green|sugar snap|snow) )?peas?|courgette in blokjes~pompoen~~pas op het laatst toevoegen;;mais~mais~~zoet, net als erwten
kikkererwten|(?:chickpeas?|garbanzos?)|aardappel in blokjes~aardappel~~kook deze eerst gaar;;bloemkool in kleine roosjes~kool~~korter garen
linzen|(?:lentils?|dh?al)|quinoa~~~spoel af en kook apart;;fijngesneden champignons~paddenstoel~~voor een hartige vulling
taugé|(?:mung )?bean ?sprouts?|witte kool in dunne reepjes~kool~~kort meebakken;;komkommer in dunne reepjes~komkommer~~rauw toevoegen
tamarinde|tamarind|limoensap met een beetje suiker~citrus~sulfiet~begin met weinig en proef
soja|(?:tofu|tempeh|soya? beans?)|kipfilet in blokjes~kip~soja,melk,erwt,gluten~goed gaar bakken;;champignons~paddenstoel~~bak ze eerst bruin
sojadrink|soya? milk|rijstdrank~~soja,erwt,amandel~dunner dan sojadrink;;haverdrank ongezoet~gluten~soja,erwt,tarwe~past bijna overal
pinda|(?:ground)?(?:pea)?nuts?|zonnebloempitten~~pinda,amandel,hazelnoot,sesam~eerst even roosteren;;cashewnoten~cashew~pinda,amandel,hazelnoot~alleen als noten wel mogen
pindakaas|peanut butter|zonnebloempitpasta~~pinda,amandel,hazelnoot,sesam~zelf malen kan ook
pindaolie|(?:peanut|groundnut|ground nut) oil|zonnebloemolie~~~evenveel gebruiken
ei|(?:eggs?|yolks?|egg whites?)|gemalen lijnzaad met water~~gluten,sesam~1 el lijnzaad en 3 el water per ei, alleen als bindmiddel in deeg of gehakt;;appelmoes~appel~~4 el per ei, alleen in cake
mayonaise|mayo(?:nnaise)?|plantaardige mayonaise~mosterd~soja,erwt,melk,ei~kies er een zonder ei
tarwebloem|(?<!rice |corn |almond |chickpea |coconut )flour(?:ed)?|glutenvrije meelmix~~mais,aardappel,erwt,lupine,soja,melk,guar,boekweit,kikkererwt,gluten~deeg wordt kruimeliger;;maizena~mais~gluten~alleen om te binden, gebruik de helft
brood|(?:bread(?:crumbs?)?|baguette|toast|ciabatta|buns?|naan|pitt?as?)|glutenvrij brood~~mais,aardappel,erwt,lupine,soja,melk,ei,guar,gluten~eerst even roosteren
pasta|(?:pasta|spaghetti|macaroni|linguine|fettuccine|penne|rigatoni|lasagne|farfalle|noodles?)|glutenvrije pasta~~mais,erwt,linzen,kikkererwt,soja,lupine,ei,gluten~kook niet te lang
noedels,eiernoedels|noodles?|rijstnoedels~~gluten~week of kook volgens de verpakking
couscous,bulgur|(?:couscous|bulgh?ur|freekeh)|quinoa~~~spoel af en kook ongeveer een kwartier
griesmeel|semolina|polenta~mais~gluten~wordt korreliger
amandel|(?:almonds?|almond flour|marzipan)|zonnebloempitten~~pinda,amandel,hazelnoot,sesam~fijn malen als het recept gemalen amandel vraagt
walnoot,pecannoot,cashewnoot,hazelnoot,pistache,pijnboompitten|(?:walnuts?|pecans?|cashews?|hazelnuts?|pistachios?|pine nuts?|nuts?)|zonnebloempitten~~pinda,amandel,hazelnoot,sesam~eerst even roosteren;;pompoenpitten~pompoen~pinda,amandel,hazelnoot,sesam~eerst even roosteren
sesamzaad|sesame(?: seeds?)?|zonnebloempitten~~pinda,amandel,hazelnoot,sesam~grover dan sesam;;maanzaad~~sesam~evenveel gebruiken
sesamolie|sesame(?: seed)? oil|zonnebloemolie~~~mist de notensmaak
tahin|tahini|zonnebloempitpasta~~pinda,amandel,hazelnoot,sesam~evenveel gebruiken
mosterd|mustard|azijn met een beetje kurkuma~~sulfiet,gluten~gebruik weinig
selderij|cele(?:ry|riac)|venkel~~~smaakt licht naar anijs;;komkommer~komkommer~~alleen rauw, voor de knapperigheid
vissaus|fish sauce|zout met een beetje limoensap~citrus~sulfiet~gebruik weinig en proef
vis|(?:fish|salmon|tuna|cod|haddock|hake|mackerel|trout)|kipfilet~kip~melk,soja,erwt,gluten~langer bakken, tot het vlees gaar is
garnalen, krab of kreeft|(?:prawns?|shrimps?|crab|lobster)|kipfilet in blokjes~kip~melk,soja,erwt,gluten~langer bakken, tot het vlees gaar is
kokosmelk|coconut (?:milk|cream)|haverroom~gluten~soja,erwt,guar,tarwe~minder zoet;;room~melk~johannes~minder zoet
kokosolie|coconut oil|zonnebloemolie~~~wordt niet hard in de koelkast
citrusfruit|(?:lemons?|limes?|oranges?|zest)|azijn~~sulfiet,gluten~gebruik de helft
wijn|(?:(?:white|red) )?wine|bouillon van water en kruiden~~selderij~met een scheutje azijn als dat mag
maizena|corn ?(?:starch|flour)|aardappelzetmeel~aardappel~~evenveel gebruiken
aardappel|potato(?:es)?|pastinaak~~~korter koken
`;
const lijst = (s) => (s || '').split(',').filter(Boolean);
/** Nederlandse naam of =Engelse naam → { woorden: RegExp, opties: [{ naam, bevat, check, tip }] } */
export const VERVANGINGEN = new Map(tekst.trim().split('\n').flatMap((r) => {
  // Alleen in de eerste twee velden scheidt | ook opties binnen haakjes; de lijst met opties staat achteraan.
  const een = r.indexOf('|'), twee = r.lastIndexOf('|'), namen = r.slice(0, een);
  const item = { woorden: new RegExp(`\\b(?:${r.slice(een + 1, twee)})\\b`, 'gi'), opties: r.slice(twee + 1).split(';;').map((o) => { const [naam, bevat, check, tip] = o.split('~'); return { naam, bevat: lijst(bevat), check: lijst(check), tip: tip || '' }; }) };
  return (namen === 'garnalen, krab of kreeft' ? [namen] : namen.split(',')).map((n) => [n, item]);
}));
export const vervanging = (i) => VERVANGINGEN.get(`=${(i.en || '').toLowerCase()}`) || VERVANGINGEN.get(i.naam);
