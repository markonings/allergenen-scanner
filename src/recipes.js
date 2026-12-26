/* Recepten en ingrediënten.
   ingredient: id|naam|zit er altijd in|kan erin zitten, dus etiket lezen
   recept: naam|moment|minuten|voor hoeveel|hoeveelheid id; hoeveelheid id/ander id|stap > stap
   Bij "a/b" kiest de app het eerste ingrediënt dat past. */
const ingredient = `
havermout|havermout|gluten|tarwe
rijstvlokken|rijstvlokken||gluten,tarwe
rijstdrink|rijstdrink||soja,erwt
haverdrink|haverdrink|gluten|soja,erwt
kokosyoghurt|kokosyoghurt|kokos|melk,soja,erwt,johannes,guar
yoghurt|yoghurt van koemelk|melk|
appel|appel|appel|
banaan|rijpe banaan|banaan|
peer|peer|peer|
kiwi|kiwi|kiwi|
mango|mango|mango|
aardbei|aardbeien|aardbei|
framboos|frambozen|framboos|
bosbes|blauwe bessen|bosbes|
citroen|citroensap|citrus|sulfiet
rozijn|rozijnen|druif|sulfiet
dadel|ontpitte dadels||sulfiet
kaneel|kaneel||
ahornsiroop|ahornsiroop||
suiker|suiker||
vanillesuiker|vanillesuiker||melk,gluten,mais
cacao|cacaopoeder, ongezoet||melk,soja
chocola|pure chocolade||melk,soja,hazelnoot,amandel,pinda,gluten
zonnebloempit|zonnebloempitten||pinda,sesam,amandel,hazelnoot
pompoenpit|pompoenpitten|pompoen|pinda,sesam,amandel,hazelnoot
chiazaad|chiazaad||sesam
ei|eieren|ei|
olie|olijfolie of zonnebloemolie||
zout|zout||
water|water||
brood|brood|gluten,tarwe|melk,soja,erwt,bonen,lupine,sesam,ei
gvbrood|glutenvrij brood||melk,soja,erwt,bonen,lupine,ei,mais,boekweit,guar
wrap|tarwewraps|tarwe,gluten|melk,soja,erwt,lupine,guar
maiswrap|maistortilla's|mais|gluten,tarwe,melk,soja,guar
pasta|gedroogde pasta|gluten,tarwe|ei,soja
gvpasta|glutenvrije pasta||mais,erwt,linzen,kikkererwt,soja,lupine,boekweit,ei
couscous|couscous|gluten,tarwe|
quinoa|quinoa||
rijst|rijst||
paprijst|dessertrijst of risottorijst||
rijstwafel|rijstwafels||melk,soja,sesam,mais
aardappel|aardappels|aardappel|
zoeteaardappel|zoete aardappels|aardappel|
bloem|tarwebloem|gluten,tarwe|lupine,soja
gvmeel|glutenvrij meel||mais,boekweit,soja,erwt,bonen,lupine,kikkererwt,melk,aardappel,guar
maizena|maizena|mais|gluten
zetmeel|aardappelzetmeel|aardappel|gluten,sulfiet
bakpoeder|bakpoeder||gluten,tarwe,mais
baksoda|baksoda (zuiveringszout)||
gist|gedroogde gist||gluten
azijn|appelazijn|appel|sulfiet
agar|agar-agarpoeder||
kokosmelk|kokosmelk|kokos|guar,sulfiet,melk
tomaat|tomaten|tomaat|
tomaatblik|tomatenblokjes uit blik|tomaat|ui,knoflook
passata|gezeefde tomaten|tomaat|
ui|ui|ui|
prei|prei|ui|
knoflook|teentjes knoflook|knoflook|
wortel|wortel|wortel|
paprika|paprika|paprika|
komkommer|komkommer|komkommer|
courgette|courgette|pompoen|
pompoen|pompoenblokjes|pompoen|
avocado|rijpe avocado|avocado|
spinazie|verse spinazie|spinazie|
broccoli|broccoli|kool|
spitskool|spitskool|kool|
champignon|champignons|paddenstoel|
maiskorrel|maiskorrels uit blik|mais|
popcorn|popcornmais|mais|
kip|kipfilet, naturel|kip|melk,soja,gluten,erwt
kipdij|kippendijen, naturel|kip|melk,soja,gluten,erwt
gehakt|rundergehakt, ongekruid|rund|gluten,tarwe,melk,soja,ei,erwt
zalm|zalmfilet, naturel|vis|
kabeljauw|kabeljauwfilet, naturel|vis|gluten,sulfiet
tonijn|tonijn uit blik op water|vis|soja,melk,selderij
basilicum|basilicum||
munt|verse munt||
tijm|gedroogde tijm||
komijn|gemalen komijn||mosterd,selderij
kurkuma|kurkuma||mosterd,selderij
paprikapoeder|paprikapoeder|paprika|mosterd,selderij
gember|verse gember||
`;

export const MOMENTEN = [['ontbijt', 'Ontbijt'], ['lunch', 'Lunch'], ['diner', 'Diner'], ['toetje', 'Toetje'], ['tussendoor', 'Tussendoor'], ['bakken', 'Bakken']].map(([id, naam]) => ({ id, naam }));

const recept = `
Warme pap met appel en kaneel|ontbijt|10|2 personen|100 g havermout/rijstvlokken; 500 ml rijstdrink/haverdrink; 1 appel; 1 tl kaneel; 1 el ahornsiroop|Snijd de appel in kleine blokjes. > Breng de vlokken met het drinken, de appel en de kaneel zachtjes aan de kook. > Laat 5 minuten pruttelen en blijf roeren. > Verdeel over twee kommen en schenk de siroop erover.
Bananenpannenkoekjes|ontbijt|15|2 personen|2 banaan; 2 ei; 60 g havermout/rijstvlokken; 1 el olie|Prak de bananen fijn. > Roer de eieren en de vlokken erdoor en laat 5 minuten staan. > Verhit de olie in een koekenpan op middelhoog vuur. > Bak kleine pannenkoekjes, 2 tot 3 minuten per kant.
Koude haver met frambozen|ontbijt|10|2 personen|100 g havermout; 250 ml rijstdrink/haverdrink; 2 el chiazaad; 125 g framboos; 1 el ahornsiroop|Meng de haver, het drinken, het chiazaad en de siroop in een bakje. > Zet afgedekt een nacht in de koelkast. > Roer los en schep de frambozen erop.
Yoghurt met fruit en pitten|ontbijt|5|2 personen|400 g kokosyoghurt/yoghurt; 1 kiwi; 100 g aardbei; 2 el zonnebloempit|Snijd het fruit in stukjes. > Verdeel de yoghurt over twee kommen. > Schep het fruit en de pitten erop.
Roerei met tomaat op toast|ontbijt|10|2 personen|4 ei; 1 tomaat; 2 sneetjes brood/gvbrood; 1 el olie; 1 snuf zout|Snijd de tomaat in blokjes en rooster het brood. > Klop de eieren los met het zout. > Verhit de olie op laag vuur en roer de eieren tot ze gestold zijn. > Schep de tomaat erdoor en verdeel over de toast.
Groene smoothie|ontbijt|5|2 personen|1 banaan; 1 mango; 50 g spinazie; 300 ml rijstdrink/haverdrink|Schil het fruit en snijd het in stukken. > Mix alles 1 minuut in de blender tot het glad is.
Zelfgemaakte granola|ontbijt|35|8 personen|300 g havermout; 50 g zonnebloempit; 50 g pompoenpit; 4 el ahornsiroop; 3 el olie; 75 g rozijn|Verwarm de oven voor op 160 graden. > Meng alles behalve de rozijnen en spreid uit op bakpapier. > Bak 25 minuten en schep halverwege om. > Laat helemaal afkoelen en meng de rozijnen erdoor.
Rijstepap met kaneel|ontbijt|40|2 personen|100 g paprijst; 700 ml rijstdrink/haverdrink; 1 el suiker; 1 tl kaneel|Breng het drinken met de rijst al roerend aan de kook. > Laat op laag vuur 30 tot 35 minuten garen en roer vaak. > Schep de suiker erdoor en bestrooi met kaneel.

Tomatensoep|lunch|30|4 personen|800 g tomaatblik; 1 ui; 1 knoflook; 1 wortel; 500 ml water; 2 el olie; 1 tl zout; 1 handje basilicum|Snijd de ui, knoflook en wortel klein. > Bak ze 5 minuten in de olie. > Voeg de tomaten, het water en het zout toe en kook 15 minuten. > Pureer met het basilicum tot een gladde soep.
Wraps met kip en avocado|lunch|20|4 stuks|4 wrap/maiswrap; 300 g kip; 1 avocado; 0,5 komkommer; 1 el citroen; 1 el olie; 1 snuf zout|Snijd de kip in reepjes en bak die in de olie in 6 tot 8 minuten gaar. > Prak de avocado met het citroensap en het zout. > Snijd de komkommer in reepjes. > Besmeer de wraps met avocado, beleg ze en rol ze op.
Pastasalade met tonijn|lunch|20|4 personen|300 g pasta/gvpasta; 1 blik tonijn; 150 g maiskorrel; 250 g tomaat; 3 el olie; 1 el azijn; 1 snuf zout|Kook de pasta gaar en spoel koud af. > Snijd de tomaten klein en laat de tonijn en mais uitlekken. > Klop de olie met de azijn en het zout. > Meng alles door elkaar.
Omelet met paprika en courgette|lunch|15|2 personen|4 ei; 1 paprika; 0,5 courgette; 1 el olie; 1 snuf zout|Snijd de groente in kleine blokjes. > Bak de groente 5 minuten in de olie. > Klop de eieren los met het zout en schenk ze erover. > Laat op laag vuur met een deksel in 5 minuten stollen.
Salade met geroosterde groente|lunch|35|4 personen|250 g couscous/quinoa; 1 courgette; 2 paprika; 0,5 komkommer; 3 el olie; 2 el citroen; 1 handje munt; 1 tl zout|Verwarm de oven voor op 200 graden. > Snijd de courgette en paprika in stukken, meng met 1 lepel olie en rooster 25 minuten. > Maak het graan gaar zoals op de verpakking staat. > Snijd de komkommer en munt klein en meng alles met de rest van de olie, het citroensap en het zout.
Gevulde zoete aardappel met kip en mais|lunch|50|2 personen|2 zoeteaardappel; 200 g kip; 100 g maiskorrel; 1 tomaat; 1 el olie; 1 tl paprikapoeder; 1 snuf zout|Verwarm de oven voor op 200 graden. > Prik gaatjes in de aardappels en bak ze in 45 minuten zacht. > Snijd de kip in blokjes en bak die met de olie en het paprikapoeder in 8 minuten gaar. > Meng de kip met de mais, tomaat en het zout en vul de opengesneden aardappels.
Pompoensoep met kokosmelk|lunch|35|4 personen|800 g pompoen; 1 ui; 1 knoflook; 400 ml kokosmelk; 400 ml water; 2 cm gember; 1 el olie; 1 tl zout|Snijd de ui, knoflook en gember klein en bak ze 3 minuten in de olie. > Voeg de pompoen, het water en het zout toe en kook 20 minuten. > Schenk de kokosmelk erbij, verwarm goed en pureer glad.
Brood met avocado en ei|lunch|12|2 personen|4 sneetjes brood/gvbrood; 1 avocado; 2 ei; 1 el citroen; 1 snuf zout|Kook de eieren 8 minuten en laat ze schrikken onder koud water. > Prak de avocado met het citroensap en het zout. > Besmeer het brood en beleg met plakjes ei.

Spaghetti bolognese|diner|40|4 personen|400 g pasta/gvpasta; 400 g gehakt; 1 ui; 2 knoflook; 1 wortel; 700 g passata; 1 el olie; 1 tl zout; 1 handje basilicum|Snijd de ui, knoflook en wortel fijn en bak ze 5 minuten in de olie. > Voeg het gehakt toe en bak het rul en helemaal bruin. > Schenk de tomaten erbij en laat met het zout 25 minuten pruttelen. > Kook de pasta gaar en serveer met de saus en het basilicum.
Kip uit de oven met aardappel en wortel|diner|55|4 personen|8 kipdij; 800 g aardappel; 4 wortel; 3 el olie; 2 tl tijm; 1 tl zout|Verwarm de oven voor op 200 graden. > Snijd de aardappels en wortels in stukken van 2 cm. > Meng alles met de olie, tijm en het zout op een bakplaat. > Bak 45 minuten, tot de kip van binnen niet meer roze is.
Zalm met rijst en broccoli|diner|25|4 personen|4 zalm; 300 g rijst; 500 g broccoli; 2 el olie; 1 el citroen; 1 tl zout|Verwarm de oven voor op 200 graden en kook de rijst gaar. > Leg de zalm op bakpapier met de helft van de olie, het citroensap en het zout en bak 12 tot 15 minuten. > Kook de broccoli in 5 minuten beetgaar. > Serveer met de rest van de olie.
Gele kokoscurry met kip|diner|35|4 personen|500 g kip; 400 ml kokosmelk; 1 ui; 2 knoflook; 2 cm gember; 2 paprika; 2 tl kurkuma; 1 tl komijn; 300 g rijst; 1 el olie; 1 tl zout|Snijd alles klein en kook de rijst gaar. > Bak de ui, knoflook en gember 3 minuten in de olie met de specerijen. > Voeg de kip toe en bak 5 minuten. > Voeg de paprika, kokosmelk en het zout toe en laat 15 minuten zachtjes koken.
Gehaktballetjes in tomatensaus met puree|diner|45|4 personen|400 g gehakt; 30 g havermout/rijstvlokken; 700 g passata; 1 ui; 1 kg aardappel; 100 ml rijstdrink/haverdrink; 3 el olie; 2 tl zout|Kook de geschilde aardappels in 20 minuten gaar. > Kneed het gehakt met de vlokken en de helft van het zout en draai er 20 balletjes van. > Bak de balletjes rondom bruin in 1 lepel olie met de gesnipperde ui. > Voeg de tomaten toe en laat 15 minuten zachtjes koken. > Stamp de aardappels met het drinken en de rest van de olie en het zout.
Gebakken rijst met ei en groente|diner|25|4 personen|300 g rijst; 4 ei; 1 prei; 2 wortel; 300 g spitskool; 2 knoflook; 2 cm gember; 3 el olie; 1 tl zout|Kook de rijst gaar, spoel meteen koud af en laat uitlekken. > Snijd de groente fijn. > Roerbak de groente met de knoflook en gember 6 minuten in de olie. > Schuif opzij, roerbak de losgeklopte eieren gaar en meng de rijst en het zout erdoor tot alles goed heet is.
Kabeljauw met tomaat en courgette|diner|40|4 personen|4 kabeljauw; 500 g tomaat; 1 courgette; 800 g aardappel; 3 el olie; 1 el citroen; 1 tl tijm; 1 tl zout|Verwarm de oven voor op 200 graden. > Kook de aardappels gaar. > Snijd de tomaat en courgette in plakken en leg ze in een ovenschaal met de helft van de olie. > Leg de vis erop met het citroensap, de tijm, het zout en de rest van de olie. > Bak 20 minuten, tot de vis makkelijk uit elkaar valt.
Pizza met groente|diner|90|4 personen|500 g bloem; 7 g gist; 300 ml water; 4 el olie; 300 g passata; 1 paprika; 200 g champignon; 1 ui; 2 tl zout|Kneed de bloem, gist, lauw water, 2 lepels olie en het zout in 10 minuten tot soepel deeg. > Laat afgedekt 1 uur rijzen. > Verwarm de oven voor op 230 graden en rol twee bodems uit. > Verdeel de tomaten en de dun gesneden groente erover en besprenkel met olie. > Bak 12 tot 15 minuten.
Milde chili met rijst|diner|40|4 personen|400 g gehakt; 2 paprika; 1 ui; 2 knoflook; 400 g tomaatblik; 250 g maiskorrel; 2 tl komijn; 1 tl paprikapoeder; 300 g rijst; 1 el olie; 1 tl zout|Snijd de ui, knoflook en paprika klein en bak ze 5 minuten in de olie. > Voeg het gehakt en de specerijen toe en bak helemaal bruin. > Voeg de tomaten, mais en het zout toe en laat 20 minuten pruttelen. > Kook intussen de rijst gaar.

Bananenijs|toetje|10|4 personen|4 banaan; 3 el rijstdrink/haverdrink; 1 el cacao|Snijd de bananen in plakjes en vries ze minstens 4 uur in. > Mix de bevroren plakjes met het drinken en de cacao tot romig ijs. > Serveer meteen.
Chocolademousse van avocado|toetje|10|4 personen|2 avocado; 4 el cacao; 5 el ahornsiroop; 4 el rijstdrink/haverdrink|Schep het vruchtvlees uit de avocado's. > Mix alles 2 minuten tot een gladde mousse. > Laat een uur opstijven in de koelkast.
Appelcrumble|toetje|50|6 personen|4 appel; 100 g havermout/rijstvlokken; 75 g bloem/gvmeel; 60 g suiker; 60 ml olie; 2 tl kaneel|Verwarm de oven voor op 180 graden. > Snijd de appels in blokjes en meng met de helft van de kaneel in een ovenschaal. > Meng de vlokken, het meel, de suiker, olie en rest van de kaneel tot kruimels. > Verdeel over de appel en bak 35 minuten goudbruin.
Vanillepudding|toetje|15|4 personen|500 ml rijstdrink/haverdrink; 40 g maizena/zetmeel; 40 g suiker; 1 zakje vanillesuiker|Roer het zetmeel los met een scheut koud drinken. > Verwarm de rest met de suiker en vanillesuiker. > Giet het papje erbij en blijf roeren tot het bindt en 1 minuut zachtjes kookt. > Laat afkoelen in schaaltjes.
Snel aardbeienijs|toetje|10|4 personen|500 g aardbei; 3 el ahornsiroop; 1 el citroen|Vries de schoongemaakte aardbeien minstens 4 uur in. > Mix ze met de siroop en het citroensap tot glad ijs. > Serveer meteen.
Kokospudding met frambozen|toetje|15|4 personen|400 ml kokosmelk; 2 g agar; 2 el suiker; 125 g framboos|Klop de agar en suiker door de koude kokosmelk. > Breng roerend aan de kook en laat 2 minuten zachtjes koken. > Giet in schaaltjes en laat 2 uur opstijven in de koelkast. > Serveer met de frambozen.
Warme peer met kaneel|toetje|20|4 personen|4 peer; 2 el ahornsiroop; 1 tl kaneel; 1 el olie|Schil de peren en snijd ze in parten. > Bak ze 8 tot 10 minuten in de olie tot ze zacht zijn. > Voeg de siroop en kaneel toe en laat 1 minuut glanzen.
Kokosrijst met mango|toetje|35|4 personen|200 g paprijst; 400 ml kokosmelk; 300 ml water; 3 el suiker; 1 mango|Breng de rijst met de kokosmelk en het water aan de kook. > Laat op laag vuur in 25 minuten gaar worden en roer vaak. > Schep de suiker erdoor. > Serveer met stukjes mango.

Popcorn|tussendoor|10|4 personen|100 g popcorn; 2 el olie; 1 snuf zout|Verhit de olie met drie korrels in een grote pan met deksel. > Voeg de rest toe als die korrels gepoft zijn en schud de pan regelmatig. > Haal van het vuur als het ploffen stopt en strooi het zout erover. > Geef popcorn niet aan kinderen jonger dan 4 jaar: ze kunnen zich verslikken.
Banaankoekjes|tussendoor|25|12 stuks|2 banaan; 150 g havermout/rijstvlokken; 50 g rozijn; 1 tl kaneel|Verwarm de oven voor op 180 graden. > Prak de bananen en meng alles door elkaar. > Laat 10 minuten staan en druk er 12 koekjes van op bakpapier. > Bak 15 minuten goudbruin.
Groentestokjes met avocadodip|tussendoor|10|4 personen|1 komkommer; 2 wortel; 1 paprika; 1 avocado; 1 el citroen; 1 snuf zout|Snijd de komkommer, wortel en paprika in dunne reepjes. > Prak de avocado met het citroensap en het zout. > Serveer de dip bij de groente.
Dadelballetjes met cacao|tussendoor|15|16 stuks|200 g dadel; 75 g havermout/rijstvlokken; 50 g zonnebloempit; 2 el cacao; 1 el water|Week de dadels 10 minuten in warm water en laat ze uitlekken. > Maal alles met 1 lepel water in de keukenmachine tot een plakkend deeg. > Draai er 16 balletjes van en laat ze opstijven in de koelkast.
Zoete-aardappelfrietjes|tussendoor|40|4 personen|800 g zoeteaardappel; 2 el olie; 1 tl paprikapoeder; 1 snuf zout|Verwarm de oven voor op 210 graden. > Snijd de aardappels in frietjes en meng met de olie en het paprikapoeder. > Spreid uit op bakpapier en bak 30 minuten. Keer ze halverwege. > Strooi het zout erover.
Waterijsjes van fruit|tussendoor|10|6 stuks|1 mango; 200 g aardbei; 150 ml water; 1 el citroen|Mix alles tot een gladde massa. > Giet in ijsvormpjes. > Vries minstens 5 uur in.
Rijstwafel met avocado en tomaat|tussendoor|5|2 personen|4 rijstwafel; 1 avocado; 1 tomaat; 1 snuf zout|Prak de avocado met het zout. > Besmeer de rijstwafels en beleg met plakjes tomaat.
Gebakken appelpartjes|tussendoor|12|2 personen|2 appel; 1 el olie; 1 tl kaneel; 1 el rozijn|Snijd de appels in partjes. > Bak ze 6 minuten in de olie. > Voeg de kaneel en rozijnen toe en bak nog 2 minuten.

Chocoladecake|bakken|50|12 stukken|200 g bloem; 200 g suiker; 40 g cacao; 1 tl baksoda; 0,5 tl zout; 75 ml olie; 1 el azijn; 250 ml water|Verwarm de oven voor op 180 graden en vet een vorm van 20 cm in. > Meng de droge ingrediënten. > Roer de olie, azijn en het water er kort door. > Giet meteen in de vorm en bak 30 tot 35 minuten, tot een prikker er droog uitkomt.
Bananenbrood|bakken|65|10 plakken|3 banaan; 250 g bloem; 100 g suiker; 80 ml olie; 60 ml rijstdrink/haverdrink; 3 tl bakpoeder; 1 tl kaneel|Verwarm de oven voor op 175 graden. > Prak de bananen en roer de olie, suiker en het drinken erdoor. > Spatel de bloem, het bakpoeder en de kaneel erdoor. > Bak in een cakeblik in 50 tot 55 minuten gaar.
Muffins met blauwe bessen|bakken|35|12 stuks|250 g bloem; 120 g suiker; 3 tl bakpoeder; 200 ml rijstdrink/haverdrink; 80 ml olie; 1 el azijn; 150 g bosbes|Verwarm de oven voor op 190 graden en zet 12 vormpjes klaar. > Meng de droge ingrediënten en roer het drinken, de olie en azijn er kort door. > Spatel de bessen erdoor en verdeel over de vormpjes. > Bak 20 tot 25 minuten.
Vanillekoekjes|bakken|30|20 stuks|200 g bloem/gvmeel; 70 g suiker; 80 ml olie; 1 zakje vanillesuiker; 2 el water; 1 snuf zout|Verwarm de oven voor op 175 graden. > Kneed alles tot een samenhangend deeg. Is het te droog, voeg dan een theelepel water toe. > Rol balletjes en druk ze plat op bakpapier. > Bak 12 tot 14 minuten en laat op de plaat afkoelen.
Wortelmuffins|bakken|40|12 stuks|200 g bloem; 150 g suiker; 2 tl bakpoeder; 2 tl kaneel; 2 ei; 120 ml olie; 200 g wortel|Verwarm de oven voor op 180 graden en zet 12 vormpjes klaar. > Rasp de wortel fijn. > Klop de eieren met de suiker en olie en roer de bloem, het bakpoeder en de kaneel erdoor. > Spatel de wortel erdoor en bak 22 tot 25 minuten.
Pannenkoeken|bakken|30|8 stuks|250 g bloem/gvmeel; 500 ml rijstdrink/haverdrink; 2 ei; 1 snuf zout; 3 el olie|Klop het meel met de helft van het drinken glad. > Klop de eieren, het zout en de rest van het drinken erdoor. > Bak dunne pannenkoeken in een beetje olie, ongeveer 2 minuten per kant.
Platbrood uit de pan|bakken|35|6 stuks|300 g bloem; 180 ml water; 2 el olie; 1 tl zout|Kneed alles 5 minuten tot een soepel deeg. > Laat 15 minuten afgedekt rusten. > Rol 6 dunne rondjes uit. > Bak ze in een droge, hete pan 1 tot 2 minuten per kant.
Rijstwafels met chocolade|bakken|15|10 stuks|10 rijstwafel; 150 g chocola; 100 g aardbei|Smelt de chocolade in een kom boven zacht kokend water. > Bestrijk de rijstwafels. > Leg er kleine stukjes aardbei op en laat opstijven in de koelkast.
`;

const lijst = (s) => (s || '').split(',').map((x) => x.trim()).filter(Boolean);
export const INGREDIENTEN = Object.fromEntries(ingredient.trim().split('\n').map((r) => {
  const [id, naam, bevat, check] = r.split('|');
  return [id, { id, naam, bevat: lijst(bevat), check: lijst(check) }];
}));
export const RECEPTEN = recept.trim().split('\n').filter(Boolean).map((r) => {
  const [naam, moment, minuten, voor, ingr, stappen] = r.split('|');
  return {
    id: naam.toLowerCase().replace(/[^a-z0-9]+/g, '-'), naam, moment, minuten: Number(minuten), voor,
    ingredienten: ingr.split(';').map((x) => { const d = x.trim().split(' '), opties = d.pop().split('/'); return { hoeveel: d.join(' '), opties }; }),
    stappen: stappen.split(' > '),
  };
});
