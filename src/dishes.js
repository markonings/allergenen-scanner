// Aannames over wat er meestal in een gerecht zit. Geen recept van een echte keuken.
// Delen: id | naam | andere namen | zit er in | zit er soms in (ook via bakvet, marinade of kant-en-klaar product)
const deel = `
brood|Brood|broodje,boterham,stokbrood,bruinbrood,witbrood,ciabatta,toast,baguette,bol,pistolet|gluten,tarwe|melk,soja,erwt,bonen,lupine,sesam
burgerbrood|Zacht broodje|brioche,burgerbroodje,hotdogbroodje|gluten,tarwe|melk,ei,soja,erwt,bonen,sesam
plat|Platbrood of wrap|wrap,pita,pitabrood,tortilla,naan,naanbrood,durum|gluten,tarwe|melk,soja,mais
boter|Boter of margarine|boter,margarine,roomboter,kruidenboter,gebakken,gegrild,gegrilde||melk,soja,erwt
kaas|Kaas|cheese,oude kaas,jonge kaas,smeltkaas,cheddar,brie,camembert,geitenkaas,blauwe kaas,gorgonzola,roomkaas|melk|
mozzarella|Mozzarella (kaas)|burrata|melk|
parmezaan|Parmezaanse kaas|parmezaan,parmezaanse,pecorino|melk|ei
feta|Feta (kaas)|feta|melk|
yoghurt|Yoghurt|tzatziki,kwark|melk|guar,johannes
room|Room|slagroom,roomsaus,creme fraiche,zure room,mascarpone,ricotta|melk|guar,johannes
melk|Melk|gestoomde melk|melk|
ham|Ham|beenham,schouderham,achterham|varken|melk,soja,erwt
spek|Spek|bacon,ontbijtspek,spekjes,pancetta,guanciale|varken|melk,soja
worst|Worst|salami,chorizo,rookworst,braadworst,knakworst|varken|melk,soja,erwt,rund,mosterd,paprika,knoflook,selderij
kip|Kip|kipfilet,kippendij,kippenpoot,kippenvleugels|kip|melk,soja,erwt
rund|Rundvlees|rundvlees,biefstuk,carpaccio,entrecote,steak,ossenhaas,rosbief|rund|melk,soja
gehakt|Gehakt|rundergehakt|rund|varken,gluten,tarwe,ei,melk,soja,erwt,ui
varken|Varkensvlees|varkensvlees,varkenshaas,spareribs,ribs|varken|soja,melk,mosterd
lam|Lamsvlees|lamsvlees|lam|melk
eend|Eend||kip|soja
vlees|Vlees, soort onbekend|||rund,varken,kip,lam,melk,soja,erwt
gelatine|Gelatine||gelatine|varken,rund
vis|Vis|kabeljauw,schol,zeebaars,forel,haring,kibbeling vis,ansjovis|vis|melk,gluten,tarwe
zalm|Zalm|gerookte zalm|vis|melk
tonijn|Tonijn||vis|soja
garnaal|Garnalen|garnaal,gamba,gambas,scampi|schaaldier|knoflook,melk
mossel|Mosselen|mossel|weekdier|melk,selderij,ui,druif
inktvis|Inktvis|calamaris,calamari|weekdier|gluten,tarwe,melk,soja,erwt
ei|Ei|eieren,gebakken ei,spiegelei,gekookt ei|ei|melk
mayo|Mayonaise|mayo,mayonaise|ei,mosterd|melk,soja,guar
ketchup|Ketchup||tomaat|selderij,ui,knoflook
curry|Currysaus of kerrie|curry,kerrie,currysaus|paprika|mosterd,selderij,fenegriek,soja,tomaat,ui
knoflooksaus|Knoflooksaus|aioli|knoflook|ei,mosterd,melk,soja,guar
burgersaus|Saus op de burger|||ei,mosterd,melk,soja,tomaat,ui
dressing|Dressing|vinaigrette|mosterd|ei,melk,soja,knoflook,druif
mosterd|Mosterd||mosterd|
saus|Saus, soort onbekend|saus||melk,soja,gluten,tarwe,ei,mosterd,selderij,ui,knoflook,erwt
soep|Soep, soort onbekend|soep,dagsoep||melk,soja,gluten,tarwe,selderij,ui,erwt,bonen,linzen
bbq|Barbecuesaus|barbecuesaus,bbq saus|tomaat|soja,mosterd,selderij,ui,knoflook
jus|Jus of vleessaus|vleesjus,jus|ui|melk,soja,gluten,tarwe,selderij,rund,erwt
bearnaise|Botersaus|bearnaisesaus,hollandaise,hollandaisesaus|melk,ei|soja,mosterd
bouillon|Bouillon||ui,selderij|soja,melk,gluten,erwt,rund,kip,wortel
frituur|Frituurvet (gedeeld met andere snacks)|||melk,soja,erwt,gluten,tarwe,vis,ei
friet|Friet||aardappel|gluten
aardappel|Aardappel|aardappels,aardappelen,krieltjes,puree,aardappelpuree|aardappel|melk
rijst|Rijst|witte rijst,sushirijst||melk
pasta|Pasta|spaghetti,penne,tagliatelle,macaroni,fusilli,linguine|gluten,tarwe|ei,melk
noedels|Noedels|noedel,mie,udon,ramennoedels|gluten,tarwe|ei,soja
pizzadeeg|Pizzabodem|pizzabodem|gluten,tarwe|melk,soja
bladerdeeg|Bladerdeeg||gluten,tarwe|melk,soja,erwt,ei
beslag|Beslag van meel, melk en ei||gluten,tarwe,melk,ei|soja
gebakdeeg|Deeg of cake||gluten,tarwe,ei,melk|soja,erwt,lupine,amandel
paneer|Paneerlaag|gepaneerd|gluten,tarwe|melk,ei,soja,erwt
ragout|Ragout|vleesragout|gluten,tarwe|melk,soja,ei,selderij,mosterd,ui,erwt
crouton|Croutons|crouton|gluten,tarwe|melk,soja,knoflook
tomatensaus|Tomatensaus|marinara|tomaat,ui,knoflook|melk,selderij,wortel
pesto|Pesto||melk,knoflook|cashew,pijnboompit
sojasaus|Sojasaus of ketjap|sojasaus,ketjap,teriyaki,teriyakisaus,ketjap manis|soja,gluten,tarwe|
satesaus|Satésaus|satesaus,pindasaus|pinda,soja|gluten,tarwe,melk,knoflook,paprika,schaaldier,kokos
pindakaas|Pindakaas|pinda,pindas|pinda|soja
sambal|Sambal||paprika|schaaldier,ui,knoflook
vissaus|Vissaus||vis|
oestersaus|Oestersaus|hoisinsaus|weekdier,soja|gluten,tarwe
currypasta|Currypasta||paprika,knoflook,ui|schaaldier,vis,fenegriek
kokosmelk|Kokosmelk|kokos|kokos|melk,guar
tofu|Tofu|tahoe|soja|
tempe|Tempé|tempe,tempeh|soja|
edamame|Edamame|sojabonen|soja|
miso|Miso|misopasta|soja|gluten
tauge|Taugé|tauge|bonen|soja
erwten|Erwten|erwt,doperwten,doperwtjes,peultjes,spliterwten|erwt|melk
bonen|Bonen|bruine bonen,witte bonen,kidneybonen,zwarte bonen,sperziebonen,snijbonen,tuinbonen|bonen|melk
kikker|Kikkererwten|kikkererwt|kikkererwt|
hummus|Hummus|houmous|kikkererwt,sesam,knoflook|soja
linzen|Linzen|linze|linzen|
vegavlees|Vleesvervanger|vegaburger,vegetarische burger,vleesvervanger,vegaschijf,vega,vegetarisch,vegetarische||soja,erwt,gluten,tarwe,ei,melk,bonen,kikkererwt,lupine
vegan|Plantaardige vervanger|||soja,erwt,lupine,bonen,kikkererwt,kokos,cashew,amandel,guar,johannes
sla|Sla|ijsbergsla,rucola,salade blad||
tomaat|Tomaat|tomaten,tomaatjes|tomaat|
komkommer|Komkommer||komkommer|
augurk|Augurk|augurken|komkommer|mosterd,ui
ui|Ui|uien,rode ui,gebakken uitjes,uitjes,bosui,prei|ui|gluten,soja
knoflook|Knoflook||knoflook|
wortel|Wortel|worteltjes,wortels|wortel|melk
paprika|Paprika|chilipeper,peper|paprika|
champignon|Champignons|champignon,paddenstoelen,truffel|paddenstoel|melk
spinazie|Spinazie||spinazie|melk
kool|Kool|broccoli,bloemkool,zuurkool,boerenkool,rode kool,koolsla|kool|melk
courgette|Courgette|pompoen|pompoen|melk
aubergine|Aubergine||aubergine|melk
asperge|Asperges|asperge|asperge|melk,ei
biet|Rode biet|bieten,bietjes|biet|melk
selderij|Selderij|bleekselderij|selderij|
groente|Gemengde groente|groente,groenten|ui,wortel,paprika|erwt,bonen,kool,selderij,tomaat,mais,paddenstoel
mais|Mais||mais|melk
nacho|Tortillachips|tortillachips|mais|melk,soja
avocado|Avocado|guacamole|avocado|melk,ui,tomaat
olijf|Olijven of olijfolie|olijven,olijf,olijfolie||
kruiden|Kruidenmix|||selderij,mosterd,fenegriek,paprika,knoflook,ui
kaneel|Kaneel|||
suiker|Suiker of stroop|suiker,stroop,poedersuiker,honing,siroop||
jam|Jam|||aardbei,kers,framboos,abrikoos
appel|Appel|appels,appelmoes|appel|
aardbei|Aardbei|aardbeien|aardbei|
banaan|Banaan||banaan|
citrus|Sinaasappel of citroen|citroen,sinaasappel,limoen|citrus|
fruit|Gemengd fruit|fruit||appel,peer,druif,meloen,aardbei,kiwi,ananas,citrus,banaan,mango,bosbes,framboos
rozijn|Rozijnen||druif|sulfiet
chocola|Chocolade|chocolade,chocola,nutella,chocoladepasta,hagelslag|soja|melk,hazelnoot,amandel
ijs|Roomijs|ijs,ijsje,softijs,vanille ijs,vanilleijs,bolletje ijs|melk|ei,soja,guar,johannes,hazelnoot,pistache,gluten
sorbet|Waterijs of sorbet|sorbet,sorbetijs,waterijs,waterijsje||melk,guar,johannes,citrus,aardbei
amandel|Amandel|amandelen,amandelspijs,marsepein|amandel|bonen,ei
walnoot|Walnoten|walnoot,walnoten|walnoot|
noten|Noten|noten,nootjes||amandel,hazelnoot,walnoot,cashew,pecan,para,pistache,macadamia,pinda
sesam|Sesam|sesamzaad,tahin|sesam|
wijn|Wijn|rode wijn,witte wijn|druif,sulfiet|ei,melk
bier|Bier|biertje,pils|gluten|tarwe
snoep|Gelatine, zoetstof en verdikker|||gelatine,arabisch,soja,melk
zoethout|Zoethout||zoethout|
water|Water|spa rood,spa blauw,mineraalwater||
koffie|Koffie|espresso,zwarte koffie,americano||
thee|Thee|muntthee,gemberthee||
fris|Frisdrank|cola,fanta,sprite,limonade,frisdrank,cassis,ice tea,icetea||citrus
sap|Vruchtensap|sap,jus d orange,sinaasappelsap,appelsap,verse jus||citrus,appel,druif
havermelk|Haverdrank|havermelk,haverdrank|gluten|erwt
sojamelk|Sojadrank|sojamelk,sojadrank|soja|`;

// Gerechten: naam | andere namen | zit er meestal in | zit er soms in
const gerecht = `
Tosti ham-kaas|tosti,croque monsieur|brood,kaas,ham,boter|ketchup
Tosti hawaii|tosti hawai|brood,kaas,ham,boter|
Eggs benedict|eggs florentine|brood,ei,ham,bearnaise|spek,zalm
Bao bun|bao,bapao|plat,varken,sojasaus|kip,melk,sesam
Steak tartaar|filet americain,tartaar|rund,ei,mosterd,ui|mayo,brood
Rijstwafel|rijstwafels,rijstwafeltje|rijst|chocola,yoghurt
Tosti kaas|kaastosti|brood,kaas,boter|ketchup
Broodje gezond||brood,kaas,ham,ei,sla,tomaat,komkommer,boter|mayo
Broodje kroket||brood,ragout,paneer,rund,frituur|boter,mosterd
Broodje hamburger|hamburger,burger,cheeseburger|burgerbrood,gehakt,kaas,sla,tomaat,ui,burgersaus|augurk,spek
Vegaburger|broodje vegaburger,vega burger|burgerbrood,vegavlees,sla,tomaat,burgersaus|kaas,ui,augurk
Broodje kaas||brood,kaas,boter|
Broodje ham||brood,ham,boter|
Broodje tonijn|tonijnsalade,broodje tonijnsalade|brood,tonijn,mayo|ui,augurk,boter
Broodje zalm||brood,zalm,boter|room,ui
Broodje carpaccio|carpaccio salade|rund,parmezaan,sla,dressing,brood|pesto,noten
Broodje bal|broodje gehaktbal,gehaktbal|brood,gehakt,jus|mosterd,boter
Broodje pindakaas|boterham met pindakaas|brood,pindakaas|boter
Broodje shoarma|shoarma,shoarmaschotel,doner,broodje doner,kebab,doner kebab,kapsalon|plat,vlees,knoflooksaus,sla,kruiden|kaas,friet,frituur
Broodje falafel|falafel|plat,kikker,frituur,sla,knoflook|hummus,bonen,knoflooksaus,sesam
Broodje frikandel|frikandelbroodje|bladerdeeg,varken,kip,curry|ui,gelatine
Saucijzenbroodje|worstenbroodje|bladerdeeg,gehakt|ei
Kaasbroodje||bladerdeeg,kaas,room|ei
Hotdog|hot dog|burgerbrood,worst|mosterd,ketchup,ui
Clubsandwich|club sandwich|brood,kip,spek,ei,mayo,sla,tomaat|kaas,friet
Uitsmijter|uitsmijter ham kaas|brood,ei,ham,kaas,boter|
Omelet|omelet met kaas,roerei|ei,melk,boter|kaas,brood,champignon
Croissant||bladerdeeg|kaas,ham,ei
Wrap kip|kipwrap,wrap met kip|plat,kip,sla,tomaat|kaas,mayo,avocado,bonen
Friet met mayonaise|patat met,friet met,patatje met|friet,frituur,mayo|
Friet|patat zonder,bakje friet,patat,patatje,frites,frietjes|friet,frituur|
Friet speciaal|patat speciaal,patatje speciaal|friet,frituur,mayo,curry,ui|
Patatje oorlog|friet oorlog|friet,frituur,mayo,satesaus,ui|
Frikandel|frikandel speciaal,frikadel|varken,kip,kruiden,frituur|curry,mayo,ui,vegavlees
Kroket|bitterbal,bitterballen,kroketten|ragout,paneer,rund,frituur|mosterd
Kaassouffle|kaassoufle,kaasstengels|kaas,paneer,frituur|
Bamischijf|bamihap,nasischijf|noedels,paneer,sojasaus,groente,frituur|ham,ei
Loempia|mini loempia,vietnamese loempia|bladerdeeg,tauge,groente,sojasaus,frituur|kip,varken,ei
Kipnuggets|nuggets,kip nuggets,kipkorn,kipcorn|kip,paneer,frituur|vegavlees
Kibbeling|gebakken vis|vis,beslag,frituur|knoflooksaus,mayo
Fish and chips|vis met friet|vis,beslag,friet,frituur|mayo,erwten
Lekkerbek||vis,beslag,frituur|knoflooksaus
Bittergarnituur|borrelplank,borrelhapjes|ragout,paneer,kaas,worst,frituur|noten,olijf,brood,mosterd
Nachos|nacho s|nacho,kaas,avocado,tomaat|room,bonen,gehakt
Kipsate|kip sate,sate,sate van kip,sate ajam|kip,satesaus,sojasaus|friet,frituur,brood,ui
Schnitzel|wiener schnitzel,kipschnitzel|varken,paneer,ei,boter|friet,champignon,room
Biefstuk met jus|biefstuk van de haas,steak met saus|rund,boter,jus|friet,champignon
Spareribs|spare ribs|varken,bbq|sojasaus,knoflooksaus
Kip van de grill|halve kip,gegrilde kip|kip,kruiden|boter,friet
Stamppot|boerenkool met worst,hutspot,stamppot boerenkool,zuurkoolstamppot|aardappel,melk,boter,kool,worst|jus,spek,wortel,ui
Spaghetti bolognese|pasta bolognese,bolognese,macaroni met gehakt|pasta,gehakt,tomatensaus|parmezaan,wijn,selderij
Spaghetti carbonara|pasta carbonara,carbonara|pasta,ei,parmezaan,spek|room
Pasta pesto|spaghetti pesto|pasta,pesto|kip,room,tomaat
Pasta met tomatensaus|pasta pomodoro,spaghetti met tomatensaus,pasta arrabiata|pasta,tomatensaus|parmezaan
Lasagne|lasagna|pasta,gehakt,tomatensaus,melk,kaas,boter|spinazie
Ravioli|tortellini|pasta,ei,kaas|spinazie,vlees,boter
Risotto|risotto met paddenstoelen|rijst,parmezaan,boter,bouillon,ui|wijn,champignon,erwten
Gnocchi||aardappel,pasta,ei|kaas,tomatensaus,pesto
Pizza margherita|pizza,margherita,pizza margarita|pizzadeeg,tomatensaus,mozzarella|
Pizza salami|pizza pepperoni|pizzadeeg,tomatensaus,mozzarella,worst|
Pizza hawaii||pizzadeeg,tomatensaus,mozzarella,ham|
Pizza quattro formaggi|pizza vier kazen|pizzadeeg,mozzarella,kaas,parmezaan|tomatensaus
Pizza tonno|pizza tonijn|pizzadeeg,tomatensaus,mozzarella,tonijn,ui|
Pizza marinara||pizzadeeg,tomatensaus,knoflook|vis
Caesarsalade|caesar salade,caesar salad,salade caesar|sla,kip,parmezaan,crouton,ei,vis,dressing|spek,mayo
Griekse salade||sla,feta,tomaat,komkommer,ui,olijf|dressing
Salade geitenkaas|salade met geitenkaas|sla,kaas,dressing,suiker|noten,walnoot,spek,appel
Gemengde salade|salade,groene salade|sla,tomaat,komkommer,dressing|kaas,ei,bonen,kikker,noten,crouton
Huzarensalade|aardappelsalade,russisch ei|aardappel,mayo,ei,erwten,augurk|vlees,appel,wortel
Pokebowl|poke bowl,poke|rijst,zalm,sojasaus,edamame,avocado,mayo|sesam,tofu
Tomatensoep||tomaat,bouillon,ui|room,gehakt,brood
Groentesoep||groente,bouillon|gehakt,noedels
Kippensoep|kipsoep|kip,bouillon,wortel|noedels
Erwtensoep|snert|erwten,worst,spek,selderij,wortel,ui,bouillon|brood
Uiensoep||ui,bouillon,brood,kaas,boter|wijn
Mosterdsoep||mosterd,room,bouillon,boter|spek
Pompoensoep||courgette,bouillon,ui|room,kokosmelk
Champignonsoep||champignon,room,bouillon,boter|
Bonensoep|bruine bonensoep,minestrone|bonen,bouillon,groente,tomaat|pasta,spek,parmezaan
Linzensoep|dal,dahl,daal|linzen,ui,knoflook,kruiden|yoghurt,kokosmelk,bouillon
Nasi goreng|nasi,gebakken rijst|rijst,sojasaus,ei,ui,knoflook,groente|kip,ham,satesaus,sambal,garnaal
Bami goreng|bami|noedels,sojasaus,ei,ui,knoflook,groente|kip,ham,satesaus,sambal,garnaal
Rijsttafel||rijst,satesaus,sojasaus,groente,kip,rund|tempe,ei,garnaal,kokosmelk
Rendang||rund,kokosmelk,currypasta|sojasaus
Gado gado|gadogado|satesaus,groente,tauge,bonen,ei,tofu|tempe
Babi pangang|foe yong hai|varken,tomaat,sojasaus,frituur|ei,erwten,paneer
Kip kerrie|kip curry,curry met kip|kip,curry,ui|room,kokosmelk,rijst
Thaise curry|groene curry,rode curry,pad thai curry|kokosmelk,currypasta,vissaus,groente|kip,garnaal,sojasaus,rijst
Pad thai||noedels,ei,vissaus,pindakaas,tauge|garnaal,tofu,sojasaus
Tikka masala|butter chicken,kip tikka masala|kip,room,yoghurt,tomaat,kruiden|boter,noten,rijst
Sushi|maki,nigiri,california roll|rijst,vis,sojasaus|mayo,sesam,garnaal,avocado,ei
Ramen||noedels,sojasaus,miso,ei,bouillon|varken,tauge
Misosoep||miso,tofu|vis
Gyoza|dumplings,dimsum,dim sum|noedels,sojasaus,varken,kool|garnaal,kip
Wok|roerbakschotel,wokgerecht|sojasaus,groente,oestersaus|noedels,rijst,kip,garnaal
Chili con carne|chili sin carne|bonen,gehakt,tomaat,ui,paprika|kaas,room,mais
Taco|tacos,burrito,quesadilla,enchilada,fajita|plat,gehakt,kaas,bonen|room,avocado,tomaat
Gyros|souvlaki,gyrosschotel|varken,kruiden,yoghurt|plat,friet,frituur,feta
Moussaka||aubergine,gehakt,tomaat,melk,kaas|aardappel
Couscous|tabouleh,bulgur|pasta,groente|kikker,rozijn,bouillon,lam
Tajine|tagine|lam,ui,kruiden|kikker,rozijn,amandel,kip
Paella||rijst,garnaal,mossel,kip,paprika,bouillon|erwten,bonen,worst
Tapas||worst,kaas,ham,garnaal,knoflooksaus,brood|olijf,frituur,noten
Mosselen met friet|moules frites|mossel,friet,frituur,wijn,ui|knoflooksaus,boter
Gebakken zalm|zalmfilet|zalm,boter|bearnaise,groente
Quiche|hartige taart|bladerdeeg,ei,room,kaas|spek,groente
Kaasfondue|fondue|kaas,brood,wijn|
Raclette||kaas,aardappel|ham,augurk
Pannenkoek|pannenkoeken,pannekoek,flensje,crepe|beslag,boter,suiker|spek,kaas,appel
Poffertjes||beslag,boter,suiker|
Wafel|wafels,stroopwafel|gebakdeeg,suiker|room,aardbei,chocola
Wentelteefjes|french toast|brood,ei,melk,boter,suiker|kaneel
Appeltaart|appelgebak,appelpunt|gebakdeeg,boter,appel,kaneel|room,rozijn,amandel,ijs
Taart|gebak,gebakje,slagroomtaart,cake,muffin,cupcake|gebakdeeg,room,suiker|chocola,amandel,gelatine,aardbei
Cheesecake|kwarktaart|gebakdeeg,kaas,room|gelatine,aardbei
Brownie|chocoladetaart|gebakdeeg,chocola,boter|walnoot,ijs
Tiramisu||room,ei,gebakdeeg,koffie|wijn,chocola
Koekje|koekjes,koek,speculaas,stroopkoek|gebakdeeg,boter,suiker|chocola,amandel,noten
Donut|donuts,berliner,oliebol,oliebollen|beslag,frituur,suiker|chocola,rozijn,jam
Churros||gebakdeeg,frituur,suiker|chocola
IJscoupe|sorbetcoupe,dame blanche,milkshake|ijs,room|chocola,aardbei,noten
Panna cotta|pannacotta|room,gelatine|aardbei
Creme brulee||room,ei,suiker|
Chocolademousse|chocomousse|chocola,room,ei|gelatine
Yoghurt met muesli|yoghurt met granola,granola,muesli|yoghurt,gebakdeeg|noten,fruit,rozijn,suiker
Havermout|havermoutpap,pap|havermelk,melk|banaan,noten,kaneel
Fruitsalade|vers fruit|fruit|suiker,yoghurt
Smoothie||fruit|yoghurt,melk,sojamelk
Scone|scones,high tea|gebakdeeg,boter,room,jam|rozijn
Drop|dropjes|zoethout,snoep,suiker|
Snoepjes|snoep,winegums,spekjes snoep|snoep,suiker|
Popcorn||mais,suiker|boter
Chips|zakje chips|aardappel,kruiden|kaas
Cappuccino|latte,latte macchiato,koffie verkeerd,flat white,cortado|koffie,melk|
Warme chocolademelk|chocomel,chocolademelk,warme choco|melk,chocola|room
Babyccino|warme melk|melk|
Glas water|kraanwater|water|`;

const lijst = (s) => (s ? s.split(',') : []);
export const DELEN = Object.fromEntries(deel.trim().split('\n').map((r) => {
  const [id, naam, ook, ja, soms] = r.split('|');
  return [id, { naam, namen: lijst(ook), ja: lijst(ja), soms: lijst(soms) }];
}));
export const GERECHTEN = gerecht.trim().split('\n').map((r) => {
  const [naam, ook, met, soms] = r.split('|');
  return { naam, namen: [naam.toLowerCase().replace(/-/g, ' '), ...lijst(ook)], met: lijst(met), soms: lijst(soms) };
});
