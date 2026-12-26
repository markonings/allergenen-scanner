/* Teksten voor de kaart voor de keuken. Per taal: een kopregel, tien zinnen en tien regels met namen.
   De namen staan in de volgorde van RIJEN. Vertaald zonder controle door een moedertaalspreker; zie docs/ontwerp.md. */
export const ZINNEN = ['kop', 'intro', 'melk', 'soja', 'erwt', 'check', 'sporenRood', 'sporenLetop', 'ook', 'slot'];
export const RIJEN = [
  'melk soja erwt pinda lupine kikkererwt linzen bonen', 'johannes guar tara fenegriek arabisch zoethout', 'gluten tarwe mais boekweit',
  'amandel hazelnoot walnoot cashew pecan para pistache macadamia kokos pijnboompit', 'sesam mosterd selderij ei vis schaaldier weekdier',
  'aardbei appel peer perzik abrikoos kers pruim banaan kiwi mango', 'ananas citrus druif framboos bosbes meloen avocado vijg tomaat',
  'wortel paprika ui knoflook aardappel spinazie kool komkommer pompoen', 'aubergine biet asperge paddenstoel', 'rund varken kip lam wild gelatine sulfiet',
].map((r) => r.split(' '));

export const TEKST = `
nl|Nederlands|Nederlands
Voedselallergie
Deze persoon mag niets eten of drinken waar dit in zit:
Ook geen boter, kaas, room, yoghurt of wei. Lactosevrije zuivel mag ook niet.
Ook geen sojasaus, tofu of sojameel.
Ook geen erwteneiwit.
Controleer ook de saus, bouillon, marinade, het brood en het frituurvet.
Ook sporen mogen niet. Gebruik schone pannen en schoon keukengerei.
Vertel het ons als er sporen in kunnen zitten.
Vertel het ons ook als dit erin zit:
Twijfel je? Zeg het gerust, dan kiezen we iets anders. Dank je wel!
melk|soja|erwt|pinda|lupine|kikkererwten|linzen|bonen en andere peulvruchten
johannesbroodpitmeel (E410)|guarpitmeel (E412)|taragom (E417)|fenegriek|arabische gom (E414)|zoethout, drop
gluten|tarwe|mais|boekweit
amandel|hazelnoot|walnoot|cashewnoot|pecannoot|paranoot|pistache|macadamia|kokos|pijnboompitten
sesam|mosterd|selderij|ei|vis|schaaldieren (garnaal, krab)|weekdieren (mossel, inktvis)
aardbei|appel|peer|perzik, nectarine|abrikoos|kers|pruim|banaan|kiwi|mango
ananas|citrusvruchten|druif|framboos, braam|bosbes, cranberry|meloen|avocado|vijg|tomaat
wortel|paprika, chilipeper|ui, prei, bieslook|knoflook|aardappel|spinazie|kool, broccoli, bloemkool|komkommer, augurk|pompoen, courgette
aubergine|biet|asperge|paddenstoelen
rund, kalf|varken|kip, gevogelte|lam, schaap, geit|wild, konijn, paard|gelatine|sulfiet

en|Engels|English
Food allergy
This person must not eat or drink anything that contains:
Also no butter, cheese, cream, yoghurt or whey. Lactose-free dairy is not allowed either.
Also no soy sauce, tofu or soy flour.
Also no pea protein.
Please also check the sauce, stock, marinade, bread and frying oil.
Traces are not allowed either. Please use clean pans and utensils.
Please tell us if it may contain traces.
Please also tell us if it contains:
Not sure? Please tell us and we will choose something else. Thank you!
milk|soy|peas|peanut|lupin|chickpeas|lentils|beans and other legumes
locust bean gum (E410)|guar gum (E412)|tara gum (E417)|fenugreek|gum arabic (E414)|liquorice
gluten|wheat|corn (maize)|buckwheat
almond|hazelnut|walnut|cashew|pecan|Brazil nut|pistachio|macadamia|coconut|pine nuts
sesame|mustard|celery|egg|fish|crustaceans (shrimp, crab)|molluscs (mussels, squid)
strawberry|apple|pear|peach, nectarine|apricot|cherry|plum|banana|kiwi|mango
pineapple|citrus fruit|grape|raspberry, blackberry|blueberry, cranberry|melon|avocado|fig|tomato
carrot|bell pepper, chilli|onion, leek, chives|garlic|potato|spinach|cabbage, broccoli, cauliflower|cucumber, gherkin|pumpkin, courgette
aubergine (eggplant)|beetroot|asparagus|mushrooms
beef, veal|pork|chicken, poultry|lamb, mutton, goat|game, rabbit, horse|gelatine|sulphites

de|Duits|Deutsch
Lebensmittelallergie
Diese Person darf nichts essen oder trinken, das Folgendes enthält:
Auch keine Butter, Käse, Sahne, Joghurt oder Molke. Laktosefreie Milchprodukte sind auch nicht erlaubt.
Auch keine Sojasauce, Tofu oder Sojamehl.
Auch kein Erbsenprotein.
Bitte prüfen Sie auch Sauce, Brühe, Marinade, Brot und Frittierfett.
Auch Spuren sind nicht erlaubt. Bitte saubere Pfannen und sauberes Besteck verwenden.
Bitte sagen Sie uns, wenn Spuren enthalten sein können.
Bitte sagen Sie uns auch, wenn Folgendes enthalten ist:
Nicht sicher? Bitte sagen Sie es uns, dann wählen wir etwas anderes. Vielen Dank!
Milch|Soja|Erbsen|Erdnuss|Lupine|Kichererbsen|Linsen|Bohnen und andere Hülsenfrüchte
Johannisbrotkernmehl (E410)|Guarkernmehl (E412)|Tarakernmehl (E417)|Bockshornklee|Gummi arabicum (E414)|Süßholz, Lakritz
Gluten|Weizen|Mais|Buchweizen
Mandel|Haselnuss|Walnuss|Cashewnuss|Pekannuss|Paranuss|Pistazie|Macadamianuss|Kokosnuss|Pinienkerne
Sesam|Senf|Sellerie|Ei|Fisch|Krebstiere (Garnelen, Krabben)|Weichtiere (Muscheln, Tintenfisch)
Erdbeere|Apfel|Birne|Pfirsich, Nektarine|Aprikose|Kirsche|Pflaume|Banane|Kiwi|Mango
Ananas|Zitrusfrüchte|Traube|Himbeere, Brombeere|Heidelbeere, Cranberry|Melone|Avocado|Feige|Tomate
Karotte|Paprika, Chili|Zwiebel, Lauch, Schnittlauch|Knoblauch|Kartoffel|Spinat|Kohl, Brokkoli, Blumenkohl|Gurke, Gewürzgurke|Kürbis, Zucchini
Aubergine|Rote Bete|Spargel|Pilze
Rind, Kalb|Schwein|Huhn, Geflügel|Lamm, Schaf, Ziege|Wild, Kaninchen, Pferd|Gelatine|Sulfite

fr|Frans|Français
Allergie alimentaire
Cette personne ne doit rien manger ni boire qui contient :
Pas de beurre, fromage, crème, yaourt ni lactosérum. Les produits laitiers sans lactose sont aussi interdits.
Pas de sauce soja, de tofu ni de farine de soja.
Pas de protéines de pois.
Merci de vérifier aussi la sauce, le bouillon, la marinade, le pain et l'huile de friture.
Les traces sont aussi interdites. Merci d'utiliser des poêles et des ustensiles propres.
Merci de nous dire s'il peut y avoir des traces.
Merci de nous dire aussi si le plat contient :
Un doute ? Dites-le-nous et nous choisirons autre chose. Merci !
lait|soja|petits pois, pois|arachide (cacahuète)|lupin|pois chiches|lentilles|haricots et autres légumineuses
farine de graines de caroube (E410)|gomme de guar (E412)|gomme de tara (E417)|fenugrec|gomme arabique (E414)|réglisse
gluten|blé|maïs|sarrasin
amande|noisette|noix|noix de cajou|noix de pécan|noix du Brésil|pistache|noix de macadamia|noix de coco|pignons de pin
sésame|moutarde|céleri|œuf|poisson|crustacés (crevettes, crabe)|mollusques (moules, calamar)
fraise|pomme|poire|pêche, nectarine|abricot|cerise|prune|banane|kiwi|mangue
ananas|agrumes|raisin|framboise, mûre|myrtille, canneberge|melon|avocat|figue|tomate
carotte|poivron, piment|oignon, poireau, ciboulette|ail|pomme de terre|épinards|chou, brocoli, chou-fleur|concombre, cornichon|citrouille, courgette
aubergine|betterave|asperge|champignons
bœuf, veau|porc|poulet, volaille|agneau, mouton, chèvre|gibier, lapin, cheval|gélatine|sulfites

es|Spaans|Español
Alergia alimentaria
Esta persona no puede comer ni beber nada que contenga:
Tampoco mantequilla, queso, nata, yogur ni suero de leche. Los lácteos sin lactosa tampoco están permitidos.
Tampoco salsa de soja, tofu ni harina de soja.
Tampoco proteína de guisante.
Por favor, compruebe también la salsa, el caldo, el adobo, el pan y el aceite de freír.
Tampoco se permiten trazas. Por favor, use sartenes y utensilios limpios.
Por favor, avísenos si puede contener trazas.
Por favor, avísenos también si contiene:
¿No está seguro? Díganoslo y elegiremos otra cosa. ¡Muchas gracias!
leche|soja|guisantes|cacahuete (maní)|altramuz|garbanzos|lentejas|alubias (frijoles) y otras legumbres
goma garrofín (E410)|goma guar (E412)|goma tara (E417)|fenogreco|goma arábiga (E414)|regaliz
gluten|trigo|maíz|trigo sarraceno
almendra|avellana|nuez|anacardo|nuez pecana|nuez de Brasil|pistacho|nuez de macadamia|coco|piñones
sésamo|mostaza|apio|huevo|pescado|crustáceos (gambas, cangrejo)|moluscos (mejillones, calamar)
fresa|manzana|pera|melocotón, nectarina|albaricoque|cereza|ciruela|plátano|kiwi|mango
piña|cítricos|uva|frambuesa, mora|arándano, arándano rojo|melón|aguacate|higo|tomate
zanahoria|pimiento, chile|cebolla, puerro, cebollino|ajo|patata|espinacas|col, brócoli, coliflor|pepino, pepinillo|calabaza, calabacín
berenjena|remolacha|espárragos|setas, champiñones
vacuno, ternera|cerdo|pollo, aves|cordero, oveja, cabra|caza, conejo, caballo|gelatina|sulfitos

it|Italiaans|Italiano
Allergia alimentare
Questa persona non può mangiare o bere nulla che contenga:
Neanche burro, formaggio, panna, yogurt o siero di latte. Non sono ammessi neanche i latticini senza lattosio.
Neanche salsa di soia, tofu o farina di soia.
Neanche proteine di pisello.
Per favore, controllate anche la salsa, il brodo, la marinata, il pane e l'olio per friggere.
Non sono ammesse neanche le tracce. Per favore, usate padelle e utensili puliti.
Per favore, diteci se può contenere tracce.
Per favore, diteci anche se contiene:
Non siete sicuri? Ditecelo e sceglieremo qualcos'altro. Grazie!
latte|soia|piselli|arachidi|lupini|ceci|lenticchie|fagioli e altri legumi
farina di semi di carrube (E410)|gomma di guar (E412)|gomma di tara (E417)|fieno greco|gomma arabica (E414)|liquirizia
glutine|frumento, grano|mais|grano saraceno
mandorla|nocciola|noce|anacardi|noce pecan|noce del Brasile|pistacchio|noce macadamia|cocco|pinoli
sesamo|senape|sedano|uovo|pesce|crostacei (gamberi, granchio)|molluschi (cozze, calamari)
fragola|mela|pera|pesca, nettarina|albicocca|ciliegia|prugna|banana|kiwi|mango
ananas|agrumi|uva|lampone, mora|mirtillo, mirtillo rosso|melone|avocado|fico|pomodoro
carota|peperone, peperoncino|cipolla, porro, erba cipollina|aglio|patata|spinaci|cavolo, broccoli, cavolfiore|cetriolo, cetriolini|zucca, zucchine
melanzana|barbabietola|asparagi|funghi
manzo, vitello|maiale|pollo, pollame|agnello, pecora, capra|selvaggina, coniglio, cavallo|gelatina|solfiti

pt|Portugees|Português
Alergia alimentar
Esta pessoa não pode comer nem beber nada que contenha:
Também não pode manteiga, queijo, natas, iogurte nem soro de leite. Os laticínios sem lactose também não são permitidos.
Também não pode molho de soja, tofu nem farinha de soja.
Também não pode proteína de ervilha.
Por favor, verifique também o molho, o caldo, a marinada, o pão e o óleo de fritar.
Vestígios também não são permitidos. Por favor, use frigideiras e utensílios limpos.
Por favor, avise-nos se puder conter vestígios.
Por favor, avise-nos também se contiver:
Não tem a certeza? Diga-nos e escolhemos outra coisa. Muito obrigado!
leite|soja|ervilhas|amendoim|tremoço|grão-de-bico|lentilhas|feijão e outras leguminosas
goma de alfarroba (E410)|goma de guar (E412)|goma de tara (E417)|feno-grego|goma arábica (E414)|alcaçuz
glúten|trigo|milho|trigo sarraceno
amêndoa|avelã|noz|caju|noz-pecã|castanha-do-pará (castanha-do-brasil)|pistácio (pistache)|macadâmia|coco|pinhões
sésamo (gergelim)|mostarda|aipo|ovo|peixe|crustáceos (camarão, caranguejo)|moluscos (mexilhão, lula)
morango|maçã|pera|pêssego, nectarina|damasco (alperce)|cereja|ameixa|banana|kiwi|manga
ananás (abacaxi)|citrinos (frutas cítricas)|uva|framboesa, amora|mirtilo, arando|melão|abacate|figo|tomate
cenoura|pimento, malagueta|cebola, alho-francês, cebolinho|alho|batata|espinafres|couve, brócolos, couve-flor|pepino, pepino em conserva|abóbora, curgete
beringela|beterraba|espargos|cogumelos
vaca, vitela|porco|frango, aves|borrego, ovelha, cabra|caça, coelho, cavalo|gelatina|sulfitos

da|Deens|Dansk
Fødevareallergi
Denne person må ikke spise eller drikke noget, der indeholder:
Heller ikke smør, ost, fløde, yoghurt eller valle. Laktosefri mælkeprodukter er heller ikke tilladt.
Heller ikke sojasauce, tofu eller sojamel.
Heller ikke ærteprotein.
Tjek venligst også sauce, bouillon, marinade, brød og friturefedt.
Spor er heller ikke tilladt. Brug venligst rene pander og redskaber.
Sig venligst til, hvis der kan være spor.
Sig venligst også til, hvis maden indeholder:
Er du i tvivl? Så sig det, så vælger vi noget andet. Mange tak!
mælk|soja|ærter|jordnødder (peanuts)|lupin|kikærter|linser|bønner og andre bælgfrugter
johannesbrødkernemel (E410)|guargummi (E412)|taragummi (E417)|bukkehorn|gummi arabicum (E414)|lakrids
gluten|hvede|majs|boghvede
mandel|hasselnød|valnød|cashewnød|pekannød|paranød|pistacienød|macadamianød|kokosnød|pinjekerner
sesam|sennep|selleri|æg|fisk|krebsdyr (rejer, krabber)|bløddyr (muslinger, blæksprutte)
jordbær|æble|pære|fersken, nektarin|abrikos|kirsebær|blomme|banan|kiwi|mango
ananas|citrusfrugter|vindrue|hindbær, brombær|blåbær, tranebær|melon|avocado|figen|tomat
gulerod|peberfrugt, chili|løg, porre, purløg|hvidløg|kartoffel|spinat|kål, broccoli, blomkål|agurk, syltet agurk|græskar, squash
aubergine|rødbede|asparges|svampe
oksekød, kalvekød|svinekød|kylling, fjerkræ|lam, får, ged|vildt, kanin, hest|gelatine|sulfitter

sv|Zweeds|Svenska
Matallergi
Den här personen får inte äta eller dricka något som innehåller:
Inte heller smör, ost, grädde, yoghurt eller vassle. Laktosfria mejeriprodukter är inte heller tillåtna.
Inte heller sojasås, tofu eller sojamjöl.
Inte heller ärtprotein.
Kontrollera gärna även såsen, buljongen, marinaden, brödet och frityroljan.
Spår är inte heller tillåtna. Använd rena stekpannor och redskap.
Säg till oss om det kan finnas spår.
Säg också till oss om maten innehåller:
Osäker? Säg till, så väljer vi något annat. Tack så mycket!
mjölk|soja|ärtor|jordnötter|lupin|kikärtor|linser|bönor och andra baljväxter
fruktkärnmjöl (E410)|guarkärnmjöl (E412)|taragummi (E417)|bockhornsklöver|gummi arabicum (E414)|lakrits
gluten|vete|majs|bovete
mandel|hasselnöt|valnöt|cashewnöt|pekannöt|paranöt|pistagenöt|macadamianöt|kokosnöt|pinjenötter
sesam|senap|selleri|ägg|fisk|kräftdjur (räkor, krabba)|blötdjur (musslor, bläckfisk)
jordgubbe|äpple|päron|persika, nektarin|aprikos|körsbär|plommon|banan|kiwi|mango
ananas|citrusfrukter|vindruva|hallon, björnbär|blåbär, tranbär|melon|avokado|fikon|tomat
morot|paprika, chili|lök, purjolök, gräslök|vitlök|potatis|spenat|kål, broccoli, blomkål|gurka, ättiksgurka|pumpa, zucchini
aubergine|rödbeta|sparris|svamp
nötkött, kalv|fläsk (griskött)|kyckling, fågel|lamm, får, get|vilt, kanin, häst|gelatin|sulfiter

no|Noors|Norsk
Matallergi
Denne personen må ikke spise eller drikke noe som inneholder:
Heller ikke smør, ost, fløte, yoghurt eller myse. Laktosefrie meieriprodukter er heller ikke tillatt.
Heller ikke soyasaus, tofu eller soyamel.
Heller ikke erteprotein.
Vennligst sjekk også sausen, buljongen, marinaden, brødet og frityroljen.
Spor er heller ikke tillatt. Vennligst bruk rene panner og redskaper.
Vennligst si fra hvis det kan være spor.
Vennligst si også fra hvis maten inneholder:
Er du usikker? Si fra, så velger vi noe annet. Tusen takk!
melk|soya|erter|peanøtter|lupin|kikerter|linser|bønner og andre belgfrukter
johannesbrødkjernemel (E410)|guarkjernemel (E412)|taragummi (E417)|bukkehornkløver|gummi arabicum (E414)|lakris
gluten|hvete|mais|bokhvete
mandel|hasselnøtt|valnøtt|cashewnøtt|pekannøtt|paranøtt|pistasjnøtt|macadamianøtt|kokosnøtt|pinjekjerner
sesam|sennep|selleri|egg|fisk|skalldyr, krepsdyr (reker, krabbe)|bløtdyr (blåskjell, blekksprut)
jordbær|eple|pære|fersken, nektarin|aprikos|kirsebær|plomme|banan|kiwi|mango
ananas|sitrusfrukter|drue|bringebær, bjørnebær|blåbær, tranebær|melon|avokado|fiken|tomat
gulrot|paprika, chili|løk, purre, gressløk|hvitløk|potet|spinat|kål, brokkoli, blomkål|agurk, sylteagurk|gresskar, squash
aubergine|rødbete|asparges|sopp
storfekjøtt, kalvekjøtt|svinekjøtt|kylling, fjærfe|lam, sau, geit|vilt, kanin, hest|gelatin|sulfitter

fi|Fins|Suomi
Ruoka-allergia
Tämä henkilö ei saa syödä eikä juoda mitään, mikä sisältää:
Ei myöskään voita, juustoa, kermaa, jogurttia eikä heraa. Myös laktoosittomat maitotuotteet ovat kiellettyjä.
Ei myöskään soijakastiketta, tofua eikä soijajauhoa.
Ei myöskään herneproteiinia.
Tarkistakaa myös kastike, liemi, marinadi, leipä ja uppopaistoöljy.
Pienetkin jäämät ovat kiellettyjä. Käyttäkää puhtaita pannuja ja välineitä.
Kertokaa meille, jos ruoka voi sisältää pieniä määriä näitä.
Kertokaa meille myös, jos ruoka sisältää:
Oletteko epävarma? Kertokaa meille, niin valitsemme jotain muuta. Kiitos!
maito|soija|herne|maapähkinä|lupiini|kikherne|linssit|pavut ja muut palkokasvit
johanneksenleipäpuujauhe (E410)|guarkumi (E412)|tarakumi (E417)|sarviapila|arabikumi (E414)|lakritsi
gluteeni|vehnä|maissi|tattari
manteli|hasselpähkinä|saksanpähkinä|cashewpähkinä|pekaanipähkinä|parapähkinä|pistaasipähkinä|macadamiapähkinä|kookospähkinä|pinjansiemenet
seesami|sinappi|selleri|kananmuna|kala|äyriäiset (katkarapu, rapu)|nilviäiset (simpukka, mustekala)
mansikka|omena|päärynä|persikka, nektariini|aprikoosi|kirsikka|luumu|banaani|kiivi|mango
ananas|sitrushedelmät|viinirypäle|vadelma, karhunvatukka|mustikka, karpalo|meloni|avokado|viikuna|tomaatti
porkkana|paprika, chili|sipuli, purjo, ruohosipuli|valkosipuli|peruna|pinaatti|kaali, parsakaali, kukkakaali|kurkku, maustekurkku|kurpitsa, kesäkurpitsa
munakoiso|punajuuri|parsa|sienet
naudanliha, vasikanliha|sianliha|kana, siipikarja|karitsa, lammas, vuohi|riista, kani, hevonen|liivate|sulfiitit

pl|Pools|Polski
Alergia pokarmowa
Ta osoba nie może jeść ani pić niczego, co zawiera:
Także żadnego masła, sera, śmietany, jogurtu ani serwatki. Nabiał bez laktozy też jest niedozwolony.
Także żadnego sosu sojowego, tofu ani mąki sojowej.
Także żadnego białka grochu.
Proszę sprawdzić też sos, bulion, marynatę, pieczywo i olej do smażenia.
Niedozwolone są także śladowe ilości. Proszę użyć czystych patelni i przyborów.
Proszę nam powiedzieć, jeśli danie może zawierać śladowe ilości.
Proszę nam też powiedzieć, jeśli danie zawiera:
Nie ma pewności? Proszę nam powiedzieć, wybierzemy coś innego. Dziękujemy!
mleko|soja|groch, groszek|orzeszki ziemne|łubin|ciecierzyca|soczewica|fasola i inne rośliny strączkowe
mączka chleba świętojańskiego (E410)|guma guar (E412)|guma tara (E417)|kozieradka|guma arabska (E414)|lukrecja
gluten|pszenica|kukurydza|gryka
migdały|orzechy laskowe|orzechy włoskie|orzechy nerkowca|orzechy pekan|orzechy brazylijskie|pistacje|orzechy makadamia|kokos|orzeszki piniowe
sezam|gorczyca, musztarda|seler|jajko|ryba|skorupiaki (krewetki, kraby)|mięczaki (małże, kalmary)
truskawka|jabłko|gruszka|brzoskwinia, nektarynka|morela|wiśnia, czereśnia|śliwka|banan|kiwi|mango
ananas|owoce cytrusowe|winogrona|malina, jeżyna|borówka, żurawina|melon|awokado|figa|pomidor
marchew|papryka, chili|cebula, por, szczypiorek|czosnek|ziemniak|szpinak|kapusta, brokuł, kalafior|ogórek, ogórek kiszony|dynia, cukinia
bakłażan|burak|szparagi|grzyby
wołowina, cielęcina|wieprzowina|kurczak, drób|jagnięcina, baranina, koza|dziczyzna, królik, konina|żelatyna|siarczyny

cs|Tsjechisch|Čeština
Potravinová alergie
Tato osoba nesmí jíst ani pít nic, co obsahuje:
Ani máslo, sýr, smetanu, jogurt nebo syrovátku. Ani bezlaktózové mléčné výrobky nejsou povoleny.
Ani sójovou omáčku, tofu nebo sójovou mouku.
Ani hrachový protein.
Zkontrolujte prosím také omáčku, vývar, marinádu, chléb a olej na smažení.
Nejsou povolena ani stopová množství. Použijte prosím čisté pánve a náčiní.
Řekněte nám prosím, pokud jídlo může obsahovat stopy.
Řekněte nám prosím také, pokud jídlo obsahuje:
Nejste si jisti? Řekněte nám to a vybereme něco jiného. Děkujeme!
mléko|sója|hrách|arašídy|vlčí bob (lupina)|cizrna|čočka|fazole a jiné luštěniny
karubin (E410)|guarová guma (E412)|guma tara (E417)|pískavice řecké seno|arabská guma (E414)|lékořice
lepek|pšenice|kukuřice|pohanka
mandle|lískové ořechy|vlašské ořechy|kešu|pekanové ořechy|para ořechy|pistácie|makadamové ořechy|kokos|piniové oříšky
sezam|hořčice|celer|vejce|ryba|korýši (krevety, krab)|měkkýši (slávky, kalamáry)
jahoda|jablko|hruška|broskev, nektarinka|meruňka|třešeň|švestka|banán|kiwi|mango
ananas|citrusové plody|hroznové víno|malina, ostružina|borůvka, brusinka|meloun|avokádo|fík|rajče
mrkev|paprika, chilli|cibule, pórek, pažitka|česnek|brambory|špenát|zelí, brokolice, květák|okurka, nakládaná okurka|dýně, cuketa
lilek|červená řepa|chřest|houby
hovězí, telecí|vepřové|kuře, drůbež|jehněčí, skopové, kozí|zvěřina, králík, koňské maso|želatina|siřičitany

sk|Slowaaks|Slovenčina
Potravinová alergia
Táto osoba nesmie jesť ani piť nič, čo obsahuje:
Ani maslo, syr, smotanu, jogurt alebo srvátku. Nie sú povolené ani bezlaktózové mliečne výrobky.
Ani sójovú omáčku, tofu alebo sójovú múku.
Ani hrachový proteín.
Skontrolujte prosím aj omáčku, vývar, marinádu, chlieb a olej na vyprážanie.
Nie sú povolené ani stopové množstvá. Použite prosím čisté panvice a náčinie.
Povedzte nám prosím, ak jedlo môže obsahovať stopy.
Povedzte nám prosím aj to, ak jedlo obsahuje:
Nie ste si istí? Povedzte nám to a vyberieme si niečo iné. Ďakujeme!
mlieko|sója|hrach|arašidy|vlčí bôb (lupina)|cícer|šošovica|fazuľa a iné strukoviny
karubín (E410)|guarová guma (E412)|guma tara (E417)|senovka grécka|arabská guma (E414)|sladké drievko
lepok|pšenica|kukurica|pohánka
mandle|lieskové orechy|vlašské orechy|kešu|pekanové orechy|para orechy|pistácie|makadamové orechy|kokos|píniové oriešky
sezam|horčica|zeler|vajce|ryba|kôrovce (krevety, krab)|mäkkýše (mušle, kalamáre)
jahoda|jablko|hruška|broskyňa, nektárinka|marhuľa|čerešňa|slivka|banán|kivi|mango
ananás|citrusové plody|hrozno|malina, černica|čučoriedka, brusnica|melón|avokádo|figa|paradajka
mrkva|paprika, čili|cibuľa, pór, pažítka|cesnak|zemiaky|špenát|kapusta, brokolica, karfiol|uhorka, nakladaná uhorka|tekvica, cuketa
baklažán|cvikla|špargľa|huby
hovädzie, teľacie|bravčové|kurča, hydina|jahňacie, baranie, kozie|divina, králik, konské mäso|želatína|siričitany

hu|Hongaars|Magyar
Ételallergia
Ez a személy nem ehet és nem ihat semmit, ami a következőket tartalmazza:
Vajat, sajtot, tejszínt, joghurtot és tejsavót sem. A laktózmentes tejtermékek sem megengedettek.
Szójaszószt, tofut és szójalisztet sem.
Borsófehérjét sem.
Kérjük, ellenőrizzék a szószt, az alaplevet, a pácot, a kenyeret és a sütőolajat is.
Nyomokban sem megengedett. Kérjük, használjanak tiszta serpenyőt és eszközöket.
Kérjük, szóljanak, ha az étel nyomokban tartalmazhatja ezeket.
Kérjük, akkor is szóljanak, ha az étel a következőket tartalmazza:
Nem biztosak benne? Szóljanak, és mást választunk. Köszönjük!
tej|szója|borsó|földimogyoró|csillagfürt|csicseriborsó|lencse|bab és más hüvelyesek
szentjánoskenyérmag-liszt (E410)|guargumi (E412)|taragumi (E417)|görögszéna|gumiarábikum (E414)|édesgyökér
glutén|búza|kukorica|hajdina
mandula|mogyoró|dió|kesudió|pekándió|paradió|pisztácia|makadámdió|kókusz|fenyőmag
szezám|mustár|zeller|tojás|hal|rákfélék (garnéla, rák)|puhatestűek (kagyló, tintahal)
eper|alma|körte|őszibarack, nektarin|sárgabarack|cseresznye|szilva|banán|kivi|mangó
ananász|citrusfélék|szőlő|málna, szeder|áfonya, tőzegáfonya|dinnye|avokádó|füge|paradicsom
sárgarépa|paprika, csili|hagyma, póréhagyma, metélőhagyma|fokhagyma|burgonya|spenót|káposzta, brokkoli, karfiol|uborka, csemegeuborka|tök, cukkini
padlizsán|cékla|spárga|gomba
marha, borjú|sertés|csirke, baromfi|bárány, birka, kecske|vadhús, nyúl, ló|zselatin|szulfitok

ro|Roemeens|Română
Alergie alimentară
Această persoană nu are voie să mănânce sau să bea nimic care conține:
Nici unt, brânză, smântână, iaurt sau zer. Nici lactatele fără lactoză nu sunt permise.
Nici sos de soia, tofu sau făină de soia.
Nici proteine din mazăre.
Vă rugăm să verificați și sosul, supa, marinada, pâinea și uleiul de prăjit.
Nici urmele nu sunt permise. Vă rugăm să folosiți tigăi și ustensile curate.
Vă rugăm să ne spuneți dacă poate conține urme.
Vă rugăm să ne spuneți și dacă mâncarea conține:
Nu sunteți siguri? Spuneți-ne și vom alege altceva. Mulțumim!
lapte|soia|mazăre|arahide|lupin|năut|linte|fasole și alte leguminoase
gumă din semințe de roșcove (E410)|gumă de guar (E412)|gumă de tara (E417)|schinduf|gumă arabică (E414)|lemn dulce
gluten|grâu|porumb|hrișcă
migdale|alune de pădure|nuci|caju|nuci pecan|nuci de Brazilia|fistic|nuci de macadamia|nucă de cocos|semințe de pin
susan|muștar|țelină|ou|pește|crustacee (creveți, crab)|moluște (midii, calamar)
căpșună|măr|pară|piersică, nectarină|caisă|cireașă|prună|banană|kiwi|mango
ananas|citrice|struguri|zmeură, mură|afine, merișoare|pepene galben|avocado|smochină|roșie
morcov|ardei, ardei iute|ceapă, praz, arpagic|usturoi|cartof|spanac|varză, broccoli, conopidă|castravete, castravete murat|dovleac, dovlecel
vânătă|sfeclă roșie|sparanghel|ciuperci
vită, vițel|porc|pui, pasăre|miel, oaie, capră|vânat, iepure, cal|gelatină|sulfiți

bg|Bulgaars|Български
Хранителна алергия
Този човек не може да яде или пие нищо, което съдържа:
Също и масло, сирене, сметана, кисело мляко или суроватка. Безлактозните млечни продукти също не са позволени.
Също и соев сос, тофу или соево брашно.
Също и грахов протеин.
Моля, проверете също соса, бульона, маринатата, хляба и олиото за пържене.
Следи също не са позволени. Моля, използвайте чисти тигани и прибори.
Моля, кажете ни, ако е възможно да има следи.
Моля, кажете ни също, ако ястието съдържа:
Не сте сигурни? Кажете ни и ще изберем нещо друго. Благодарим!
мляко|соя|грах|фъстъци|лупина|нахут|леща|боб и други бобови
гума от рожков (E410)|гума гуар (E412)|гума тара (E417)|сминдух|гума арабика (E414)|сладник, женско биле
глутен|пшеница|царевица|елда
бадеми|лешници|орехи|кашу|пекан|бразилски орех|шамфъстък|макадамия|кокос|кедрови ядки
сусам|горчица|целина|яйце|риба|ракообразни (скариди, раци)|мекотели (миди, калмари)
ягода|ябълка|круша|праскова, нектарина|кайсия|череша|слива|банан|киви|манго
ананас|цитрусови плодове|грозде|малина, къпина|боровинка, червена боровинка|пъпеш|авокадо|смокиня|домат
морков|чушка, люта чушка|лук, праз, див лук|чесън|картоф|спанак|зеле, броколи, карфиол|краставица, кисела краставичка|тиква, тиквичка
патладжан|червено цвекло|аспержи|гъби
говеждо, телешко|свинско|пилешко, птиче месо|агнешко, овче, козе месо|дивеч, заешко, конско|желатин|сулфити

hr|Kroatisch|Hrvatski
Alergija na hranu
Ova osoba ne smije jesti ni piti ništa što sadrži:
Ni maslac, sir, vrhnje, jogurt ni sirutku. Nisu dopušteni ni mliječni proizvodi bez laktoze.
Ni soja umak, tofu ni sojino brašno.
Ni protein graška.
Molimo provjerite i umak, temeljac, marinadu, kruh i ulje za prženje.
Nisu dopušteni ni tragovi. Molimo koristite čiste tave i pribor.
Molimo recite nam ako jelo može sadržavati tragove.
Molimo recite nam i ako jelo sadrži:
Niste sigurni? Recite nam pa ćemo odabrati nešto drugo. Hvala!
mlijeko|soja|grašak|kikiriki|lupina|slanutak|leća|grah i druge mahunarke
guma rogača (E410)|guar guma (E412)|tara guma (E417)|piskavica|arapska guma (E414)|sladić
gluten|pšenica|kukuruz|heljda
bademi|lješnjaci|orasi|indijski oraščići|pekan orasi|brazilski orasi|pistacije|makadamija|kokos|pinjoli
sezam|senf, gorušica|celer|jaje|riba|rakovi (kozice, rak)|mekušci (dagnje, lignje)
jagoda|jabuka|kruška|breskva, nektarina|marelica|trešnja|šljiva|banana|kivi|mango
ananas|agrumi|grožđe|malina, kupina|borovnica, brusnica|dinja|avokado|smokva|rajčica
mrkva|paprika, čili|luk, poriluk, vlasac|češnjak|krumpir|špinat|kupus, brokula, cvjetača|krastavac, kiseli krastavac|bundeva, tikvica
patlidžan|cikla|šparoge|gljive
govedina, teletina|svinjetina|piletina, perad|janjetina, ovčetina, kozletina|divljač, kunić, konjetina|želatina|sulfiti

sl|Sloveens|Slovenščina
Alergija na hrano
Ta oseba ne sme jesti ali piti ničesar, kar vsebuje:
Tudi masla, sira, smetane, jogurta ali sirotke ne. Prav tako niso dovoljeni mlečni izdelki brez laktoze.
Tudi sojine omake, tofuja ali sojine moke ne.
Tudi grahovih beljakovin ne.
Prosimo, preverite tudi omako, jušno osnovo, marinado, kruh in olje za cvrtje.
Tudi sledi niso dovoljene. Prosimo, uporabite čiste ponve in pribor.
Prosimo, povejte nam, če jed lahko vsebuje sledi.
Prosimo, povejte nam tudi, če jed vsebuje:
Niste prepričani? Povejte nam in izbrali bomo kaj drugega. Hvala!
mleko|soja|grah|arašidi|volčji bob|čičerika|leča|fižol in druge stročnice
gumi iz zrn rožičevca (E410)|guar gumi (E412)|tara gumi (E417)|triplat, sabljasti triplat|arabski gumi (E414)|sladki koren
gluten|pšenica|koruza|ajda
mandlji|lešniki|orehi|indijski oreščki|pekan orehi|brazilski oreščki|pistacije|makadamija|kokos|pinjole
sezam|gorčica|zelena|jajce|riba|raki (kozice, rakovica)|mehkužci (školjke, lignji)
jagoda|jabolko|hruška|breskev, nektarina|marelica|češnja|sliva|banana|kivi|mango
ananas|agrumi|grozdje|malina, robida|borovnica, brusnica|melona|avokado|figa|paradižnik
korenje|paprika, čili|čebula, por, drobnjak|česen|krompir|špinača|zelje, brokoli, cvetača|kumara, kisla kumarica|buča, bučka
jajčevec|rdeča pesa|šparglji|gobe
govedina, teletina|svinjina|piščanec, perutnina|jagnjetina, ovčetina, kozje meso|divjačina, kunec, konjsko meso|želatina|sulfiti

el|Grieks|Ελληνικά
Τροφική αλλεργία
Αυτό το άτομο δεν πρέπει να φάει ή να πιει τίποτα που περιέχει:
Ούτε βούτυρο, τυρί, κρέμα γάλακτος, γιαούρτι ή ορό γάλακτος. Δεν επιτρέπονται ούτε τα γαλακτοκομικά χωρίς λακτόζη.
Ούτε σάλτσα σόγιας, τόφου ή αλεύρι σόγιας.
Ούτε πρωτεΐνη μπιζελιού.
Παρακαλώ ελέγξτε και τη σάλτσα, τον ζωμό, τη μαρινάδα, το ψωμί και το λάδι τηγανίσματος.
Δεν επιτρέπονται ούτε ίχνη. Παρακαλώ χρησιμοποιήστε καθαρά τηγάνια και σκεύη.
Παρακαλώ πείτε μας αν μπορεί να περιέχει ίχνη.
Παρακαλώ πείτε μας επίσης αν το φαγητό περιέχει:
Δεν είστε σίγουροι; Πείτε μας και θα διαλέξουμε κάτι άλλο. Ευχαριστούμε!
γάλα|σόγια|αρακάς, μπιζέλια|αράπικο φιστίκι (αραχίδες)|λούπινο|ρεβίθια|φακές|φασόλια και άλλα όσπρια
κόμμι χαρουπιού (E410)|κόμμι γκουάρ (E412)|κόμμι τάρα (E417)|τριγωνέλλα, μοσχοσίταρο|αραβικό κόμμι (E414)|γλυκόριζα
γλουτένη|σιτάρι|καλαμπόκι|φαγόπυρο
αμύγδαλο|φουντούκι|καρύδι|κάσιους|πεκάν|καρύδι Βραζιλίας|φιστίκι Αιγίνης|μακαντάμια|καρύδα|κουκουνάρι
σουσάμι|μουστάρδα|σέλινο|αυγό|ψάρι|καρκινοειδή (γαρίδες, καβούρια)|μαλάκια (μύδια, καλαμάρι)
φράουλα|μήλο|αχλάδι|ροδάκινο, νεκταρίνι|βερίκοκο|κεράσι|δαμάσκηνο|μπανάνα|ακτινίδιο|μάνγκο
ανανάς|εσπεριδοειδή|σταφύλι|σμέουρο, βατόμουρο|μύρτιλο, κράνμπερι|πεπόνι|αβοκάντο|σύκο|ντομάτα
καρότο|πιπεριά, τσίλι|κρεμμύδι, πράσο, σχοινόπρασο|σκόρδο|πατάτα|σπανάκι|λάχανο, μπρόκολο, κουνουπίδι|αγγούρι, αγγουράκι τουρσί|κολοκύθα, κολοκυθάκι
μελιτζάνα|παντζάρι|σπαράγγια|μανιτάρια
βοδινό, μοσχάρι|χοιρινό|κοτόπουλο, πουλερικά|αρνί, πρόβατο, κατσίκι|κυνήγι, κουνέλι, άλογο|ζελατίνη|θειώδη

tr|Turks|Türkçe
Gıda alerjisi
Bu kişi, aşağıdakileri içeren hiçbir şeyi yememeli ve içmemelidir:
Tereyağı, peynir, krema, yoğurt ve peynir altı suyu da olmaz. Laktozsuz süt ürünleri de olmaz.
Soya sosu, tofu ve soya unu da olmaz.
Bezelye proteini de olmaz.
Lütfen sosu, et veya sebze suyunu, marinasyonu, ekmeği ve kızartma yağını da kontrol edin.
Eser miktarda bile olmamalıdır. Lütfen temiz tava ve mutfak gereçleri kullanın.
Eser miktarda içerebilirse lütfen bize söyleyin.
Yemekte bunlar varsa lütfen onu da bize söyleyin:
Emin değil misiniz? Lütfen söyleyin, başka bir şey seçelim. Teşekkür ederiz!
süt|soya|bezelye|yer fıstığı|acı bakla (lüpen)|nohut|mercimek|fasulye ve diğer baklagiller
keçiboynuzu gamı (E410)|guar gam (E412)|tara gam (E417)|çemen otu|arap zamkı (E414)|meyan kökü
gluten|buğday|mısır|karabuğday
badem|fındık|ceviz|kaju|pikan cevizi|Brezilya cevizi|Antep fıstığı|makademya|hindistan cevizi|çam fıstığı
susam|hardal|kereviz|yumurta|balık|kabuklular (karides, yengeç)|yumuşakçalar (midye, kalamar)
çilek|elma|armut|şeftali, nektarin|kayısı|kiraz|erik|muz|kivi|mango
ananas|narenciye|üzüm|ahududu, böğürtlen|yaban mersini, kızılcık (cranberry)|kavun|avokado|incir|domates
havuç|biber, acı biber|soğan, pırasa, frenk soğanı|sarımsak|patates|ıspanak|lahana, brokoli, karnabahar|salatalık, kornişon|balkabağı, kabak
patlıcan|pancar|kuşkonmaz|mantar
sığır eti, dana eti|domuz eti|tavuk, kümes hayvanları|kuzu, koyun, keçi|av eti, tavşan, at eti|jelatin|sülfitler

uk|Oekraïens|Українська
Харчова алергія
Цій людині не можна їсти або пити нічого, що містить:
Також не можна масло, сир, вершки, йогурт і сироватку. Безлактозні молочні продукти теж не можна.
Також не можна соєвий соус, тофу і соєве борошно.
Також не можна гороховий білок.
Будь ласка, перевірте також соус, бульйон, маринад, хліб і олію для смаження.
Навіть сліди не допускаються. Будь ласка, використовуйте чисті сковорідки та посуд.
Будь ласка, скажіть нам, якщо страва може містити сліди.
Будь ласка, скажіть нам також, якщо страва містить:
Не впевнені? Скажіть нам, і ми виберемо щось інше. Дякуємо!
молоко|соя|горох|арахіс|люпин|нут|сочевиця|квасоля та інші бобові
камедь ріжкового дерева (E410)|гуарова камедь (E412)|камедь тари (E417)|пажитник, гуньба|гуміарабік (E414)|солодка, лакриця
глютен|пшениця|кукурудза|гречка
мигдаль|фундук|волоський горіх|кеш'ю|пекан|бразильський горіх|фісташки|макадамія|кокос|кедрові горіхи
кунжут|гірчиця|селера|яйце|риба|ракоподібні (креветки, краб)|молюски (мідії, кальмар)
полуниця|яблуко|груша|персик, нектарин|абрикос|вишня, черешня|слива|банан|ківі|манго
ананас|цитрусові|виноград|малина, ожина|чорниця, журавлина|диня|авокадо|інжир|помідор
морква|солодкий перець, чилі|цибуля, цибуля-порей, шніт-цибуля|часник|картопля|шпинат|капуста, броколі, цвітна капуста|огірок, корнішон|гарбуз, кабачок
баклажан|буряк|спаржа|гриби
яловичина, телятина|свинина|курка, птиця|ягнятина, баранина, козлятина|дичина, кролик, конина|желатин|сульфіти

ru|Russisch|Русский
Пищевая аллергия
Этому человеку нельзя есть или пить ничего, что содержит:
Также нельзя сливочное масло, сыр, сливки, йогурт и сыворотку. Безлактозные молочные продукты тоже нельзя.
Также нельзя соевый соус, тофу и соевую муку.
Также нельзя гороховый белок.
Пожалуйста, проверьте также соус, бульон, маринад, хлеб и масло для жарки.
Даже следы недопустимы. Пожалуйста, используйте чистые сковороды и посуду.
Пожалуйста, скажите нам, если блюдо может содержать следы.
Пожалуйста, скажите нам также, если блюдо содержит:
Не уверены? Скажите нам, и мы выберем что-нибудь другое. Спасибо!
молоко|соя|горох|арахис|люпин|нут|чечевица|фасоль и другие бобовые
камедь рожкового дерева (E410)|гуаровая камедь (E412)|камедь тары (E417)|пажитник|гуммиарабик (E414)|солодка, лакрица
глютен|пшеница|кукуруза|гречка
миндаль|фундук|грецкий орех|кешью|пекан|бразильский орех|фисташки|макадамия|кокос|кедровые орехи
кунжут|горчица|сельдерей|яйцо|рыба|ракообразные (креветки, краб)|моллюски (мидии, кальмар)
клубника|яблоко|груша|персик, нектарин|абрикос|вишня, черешня|слива|банан|киви|манго
ананас|цитрусовые|виноград|малина, ежевика|черника, клюква|дыня|авокадо|инжир|помидор
морковь|сладкий перец, чили|лук, лук-порей, шнитт-лук|чеснок|картофель|шпинат|капуста, брокколи, цветная капуста|огурец, корнишон|тыква, кабачок
баклажан|свёкла|спаржа|грибы
говядина, телятина|свинина|курица, птица|ягнёнок, баранина, козлятина|дичь, кролик, конина|желатин|сульфиты

ar|Arabisch|العربية
حساسية من الطعام
يجب ألا يأكل هذا الشخص أو يشرب أي شيء يحتوي على:
ممنوع أيضًا الزبدة والجبن والكريمة والزبادي ومصل اللبن. منتجات الألبان الخالية من اللاكتوز ممنوعة أيضًا.
ممنوع أيضًا صلصة الصويا والتوفو ودقيق الصويا.
ممنوع أيضًا بروتين البازلاء.
يرجى التحقق أيضًا من الصلصة والمرق والتتبيلة والخبز وزيت القلي.
حتى الكميات الضئيلة ممنوعة. يرجى استخدام مقالٍ وأدوات نظيفة.
يرجى إخبارنا إذا كان الطعام قد يحتوي على آثار منها.
يرجى إخبارنا أيضًا إذا كان الطعام يحتوي على:
لستم متأكدين؟ أخبرونا وسنختار شيئًا آخر. شكرًا لكم!
حليب|صويا|بازلاء|فول سوداني|ترمس|حمص|عدس|فاصوليا وبقوليات أخرى
صمغ الخروب (E410)|صمغ الغوار (E412)|صمغ التارا (E417)|حلبة|صمغ عربي (E414)|عرق السوس
غلوتين|قمح|ذرة|حنطة سوداء
لوز|بندق|جوز|كاجو|جوز البيكان|جوز برازيلي|فستق|مكاديميا|جوز الهند|صنوبر
سمسم|خردل|كرفس|بيض|سمك|قشريات (روبيان، سلطعون)|رخويات (بلح البحر، حبار)
فراولة|تفاح|كمثرى|خوخ (دراق)، نكتارين|مشمش|كرز|برقوق|موز|كيوي|مانجو
أناناس|حمضيات|عنب|توت العليق، توت أسود|توت أزرق، توت بري|شمام|أفوكادو|تين|طماطم
جزر|فلفل حلو، فلفل حار|بصل، كراث، ثوم معمر|ثوم|بطاطس|سبانخ|ملفوف، بروكلي، قرنبيط|خيار، خيار مخلل|يقطين، كوسا
باذنجان|شمندر|هليون|فطر
لحم بقر، لحم عجل|لحم خنزير|دجاج، دواجن|لحم حمل، غنم، ماعز|لحم صيد، أرنب، حصان|جيلاتين|كبريتيت

zh|Chinees (vereenvoudigd)|简体中文
食物过敏
这位客人不能吃或喝任何含有以下成分的食物：
黄油、奶酪、奶油、酸奶和乳清也不可以。无乳糖的奶制品也不可以。
酱油、豆腐和大豆粉也不可以。
豌豆蛋白也不可以。
请同时检查酱汁、高汤、腌料、面包和炸油。
微量也不可以。请使用干净的锅和厨具。
如果可能含有微量，请告诉我们。
如果含有以下成分，也请告诉我们：
不确定吗？请告诉我们，我们会选别的。谢谢！
牛奶|大豆（黄豆）|豌豆|花生|羽扇豆|鹰嘴豆|小扁豆（兵豆）|菜豆和其他豆类
刺槐豆胶 (E410)|瓜尔胶 (E412)|刺云实胶 (E417)|葫芦巴|阿拉伯胶 (E414)|甘草
麸质|小麦|玉米|荞麦
杏仁|榛子|核桃|腰果|碧根果|巴西坚果|开心果|夏威夷果|椰子|松子
芝麻|芥末|芹菜|鸡蛋|鱼|甲壳类（虾、蟹）|软体动物（贻贝、鱿鱼）
草莓|苹果|梨|桃子、油桃|杏|樱桃|李子|香蕉|猕猴桃|芒果
菠萝|柑橘类水果|葡萄|覆盆子、黑莓|蓝莓、蔓越莓|甜瓜|牛油果|无花果|番茄
胡萝卜|甜椒、辣椒|洋葱、韭葱、细香葱|大蒜|土豆|菠菜|卷心菜、西兰花、花椰菜|黄瓜、腌黄瓜|南瓜、西葫芦
茄子|甜菜根|芦笋|蘑菇
牛肉、小牛肉|猪肉|鸡肉、禽肉|羊羔肉、绵羊肉、山羊肉|野味、兔肉、马肉|明胶|亚硫酸盐

ja|Japans|日本語
食物アレルギー
この人は、次のものが入った食べ物や飲み物を一切口にできません：
バター、チーズ、生クリーム、ヨーグルト、ホエイもだめです。乳糖フリーの乳製品もだめです。
しょうゆ、豆腐、大豆粉もだめです。
えんどう豆たんぱくもだめです。
ソース、だし、漬けだれ、パン、揚げ油も確認してください。
ごく微量でもだめです。きれいなフライパンと調理器具を使ってください。
微量でも入る可能性があれば、教えてください。
次のものが入っている場合も教えてください：
わからない場合は教えてください。別のものを選びます。ありがとうございます！
牛乳・乳製品|大豆|えんどう豆、グリーンピース|落花生（ピーナッツ）|ルピナス豆|ひよこ豆|レンズ豆|いんげん豆などの豆類
ローカストビーンガム (E410)|グァーガム (E412)|タラガム (E417)|フェヌグリーク|アラビアガム (E414)|甘草（リコリス）
グルテン|小麦|とうもろこし|そば
アーモンド|ヘーゼルナッツ|くるみ|カシューナッツ|ピーカンナッツ|ブラジルナッツ|ピスタチオ|マカダミアナッツ|ココナッツ|松の実
ごま|マスタード（からし）|セロリ|卵|魚|甲殻類（えび、かに）|軟体動物（ムール貝、いか）
いちご|りんご|洋なし、なし|もも、ネクタリン|あんず|さくらんぼ|プラム、すもも|バナナ|キウイ|マンゴー
パイナップル|柑橘類|ぶどう|ラズベリー、ブラックベリー|ブルーベリー、クランベリー|メロン|アボカド|いちじく|トマト
にんじん|ピーマン、唐辛子|玉ねぎ、長ねぎ、チャイブ|にんにく|じゃがいも|ほうれん草|キャベツ、ブロッコリー、カリフラワー|きゅうり、ピクルス|かぼちゃ、ズッキーニ
なす|ビーツ|アスパラガス|きのこ
牛肉、子牛肉|豚肉|鶏肉、家禽|子羊、羊、やぎ|ジビエ、うさぎ、馬肉|ゼラチン|亜硫酸塩

ko|Koreaans|한국어
음식 알레르기
이 사람은 다음 재료가 들어간 음식이나 음료를 절대 먹으면 안 됩니다:
버터, 치즈, 크림, 요구르트, 유청도 안 됩니다. 유당을 제거한 유제품도 안 됩니다.
간장, 두부, 콩가루도 안 됩니다.
완두 단백질도 안 됩니다.
소스, 육수, 양념, 빵, 튀김 기름도 확인해 주세요.
아주 적은 양도 안 됩니다. 깨끗한 팬과 조리 도구를 사용해 주세요.
미량이라도 들어갈 수 있으면 알려 주세요.
다음 재료가 들어 있으면 알려 주세요:
확실하지 않으면 말씀해 주세요. 다른 음식을 고르겠습니다. 감사합니다!
우유|대두(콩)|완두콩|땅콩|루핀콩|병아리콩|렌틸콩|강낭콩 및 기타 콩류
로커스트콩검 (E410)|구아검 (E412)|타라검 (E417)|호로파|아라비아검 (E414)|감초
글루텐|밀|옥수수|메밀
아몬드|헤이즐넛|호두|캐슈넛|피칸|브라질너트|피스타치오|마카다미아|코코넛|잣
참깨|겨자|셀러리|달걀|생선|갑각류(새우, 게)|연체동물(홍합, 오징어)
딸기|사과|배|복숭아, 천도복숭아|살구|체리|자두|바나나|키위|망고
파인애플|감귤류|포도|라즈베리, 블랙베리|블루베리, 크랜베리|멜론|아보카도|무화과|토마토
당근|파프리카, 고추|양파, 대파, 차이브|마늘|감자|시금치|양배추, 브로콜리, 콜리플라워|오이, 오이피클|호박, 주키니
가지|비트|아스파라거스|버섯
소고기, 송아지고기|돼지고기|닭고기, 가금류|양고기, 염소고기|야생 고기, 토끼고기, 말고기|젤라틴|아황산염

th|Thais|ไทย
แพ้อาหาร
คนนี้ห้ามกินหรือดื่มอะไรก็ตามที่มีส่วนผสมของ:
ห้ามเนย ชีส ครีม โยเกิร์ต และเวย์ด้วย ผลิตภัณฑ์นมที่ไม่มีแลคโตสก็ห้ามเช่นกัน
ห้ามซีอิ๊ว เต้าหู้ และแป้งถั่วเหลืองด้วย
ห้ามโปรตีนถั่วลันเตาด้วย
กรุณาตรวจสอบซอส น้ำซุป น้ำหมัก ขนมปัง และน้ำมันทอดด้วย
แม้ปริมาณเพียงเล็กน้อยก็ห้าม กรุณาใช้กระทะและอุปกรณ์ที่สะอาด
กรุณาบอกเราถ้าอาจมีปนเปื้อนแม้เพียงเล็กน้อย
กรุณาบอกเราด้วยถ้าอาหารมี:
ไม่แน่ใจใช่ไหม กรุณาบอกเรา เราจะเลือกอย่างอื่น ขอบคุณมาก
นม|ถั่วเหลือง|ถั่วลันเตา|ถั่วลิสง|ถั่วลูพิน|ถั่วลูกไก่ (ถั่วหัวช้าง)|ถั่วเลนทิล|ถั่วแดง ถั่วขาว และถั่วชนิดอื่น
โลคัสบีนกัม (E410)|กัวร์กัม (E412)|ทารากัม (E417)|ลูกซัด|กัมอารบิก (E414)|ชะเอมเทศ
กลูเตน|ข้าวสาลี|ข้าวโพด|บัควีท
อัลมอนด์|เฮเซลนัท|วอลนัท|เม็ดมะม่วงหิมพานต์|พีแคน|บราซิลนัท|พิสตาชิโอ|แมคคาเดเมีย|มะพร้าว|เมล็ดสน
งา|มัสตาร์ด|ขึ้นฉ่าย|ไข่|ปลา|สัตว์น้ำมีเปลือก (กุ้ง ปู)|หอยและปลาหมึก
สตรอว์เบอร์รี|แอปเปิล|ลูกแพร์|ลูกพีช เนคทารีน|แอปริคอต|เชอร์รี|ลูกพลัม|กล้วย|กีวี|มะม่วง
สับปะรด|ผลไม้ตระกูลส้ม|องุ่น|ราสป์เบอร์รี แบล็กเบอร์รี|บลูเบอร์รี แครนเบอร์รี|เมลอน|อะโวคาโด|มะเดื่อ|มะเขือเทศ
แครอท|พริกหวาน พริก|หัวหอม ต้นหอม กุยช่ายฝรั่ง|กระเทียม|มันฝรั่ง|ผักโขม|กะหล่ำปลี บรอกโคลี กะหล่ำดอก|แตงกวา แตงกวาดอง|ฟักทอง ซูกินี
มะเขือยาว|บีทรูท|หน่อไม้ฝรั่ง|เห็ด
เนื้อวัว เนื้อลูกวัว|เนื้อหมู|เนื้อไก่ สัตว์ปีก|เนื้อแกะ เนื้อแพะ|เนื้อสัตว์ป่า กระต่าย ม้า|เจลาติน|ซัลไฟต์

vi|Vietnamees|Tiếng Việt
Dị ứng thực phẩm
Người này không được ăn hoặc uống bất cứ thứ gì có chứa:
Cũng không được dùng bơ, phô mai, kem sữa, sữa chua và whey. Sản phẩm sữa không lactose cũng không được.
Cũng không được dùng nước tương, đậu phụ và bột đậu nành.
Cũng không được dùng protein đậu Hà Lan.
Xin kiểm tra cả nước sốt, nước dùng, nước ướp, bánh mì và dầu chiên.
Một lượng rất nhỏ cũng không được. Xin dùng chảo và dụng cụ sạch.
Xin báo cho chúng tôi nếu món ăn có thể lẫn một lượng nhỏ.
Xin báo cho chúng tôi nếu món ăn có chứa cả:
Không chắc chắn? Xin cho chúng tôi biết, chúng tôi sẽ chọn món khác. Xin cảm ơn!
sữa|đậu nành (đậu tương)|đậu Hà Lan|đậu phộng (lạc)|đậu lupin|đậu gà|đậu lăng|đậu tây và các loại đậu khác
gôm đậu carob (E410)|gôm guar (E412)|gôm tara (E417)|cỏ cà ri|gôm arabic (E414)|cam thảo
gluten|lúa mì|ngô (bắp)|kiều mạch
hạnh nhân|hạt phỉ|quả óc chó|hạt điều|hạt hồ đào|hạt Brazil|hạt dẻ cười|hạt mắc ca|dừa|hạt thông
mè (vừng)|mù tạt|cần tây|trứng|cá|động vật giáp xác (tôm, cua)|động vật thân mềm (vẹm, mực)
dâu tây|táo|lê|đào, xuân đào|mơ|anh đào|mận|chuối|kiwi|xoài
dứa (thơm)|trái cây họ cam quýt|nho|mâm xôi, mâm xôi đen|việt quất, nam việt quất|dưa lưới|bơ (trái bơ)|sung (vả)|cà chua
cà rốt|ớt chuông, ớt|hành tây, tỏi tây, hẹ tây|tỏi|khoai tây|rau chân vịt (cải bó xôi)|bắp cải, bông cải xanh, súp lơ|dưa chuột, dưa chuột muối|bí đỏ, bí ngòi
cà tím|củ dền|măng tây|nấm
thịt bò, thịt bê|thịt heo (lợn)|thịt gà, gia cầm|thịt cừu, thịt dê|thịt thú rừng, thỏ, ngựa|gelatin|sulfit

id|Indonesisch|Bahasa Indonesia
Alergi makanan
Orang ini tidak boleh makan atau minum apa pun yang mengandung:
Mentega, keju, krim, yoghurt, dan whey juga tidak boleh. Produk susu bebas laktosa juga tidak boleh.
Kecap, tahu, tempe, dan tepung kedelai juga tidak boleh.
Protein kacang polong juga tidak boleh.
Mohon periksa juga saus, kaldu, bumbu rendaman, roti, dan minyak goreng.
Sedikit pun tidak boleh. Mohon gunakan wajan dan peralatan yang bersih.
Mohon beri tahu kami jika makanan mungkin mengandung sedikit bahan ini.
Mohon beri tahu kami juga jika makanan mengandung:
Tidak yakin? Mohon beri tahu kami, kami akan memilih yang lain. Terima kasih!
susu|kedelai|kacang polong|kacang tanah|kacang lupin|kacang arab|lentil|buncis, kacang merah, dan kacang-kacangan lain
gom biji karob (E410)|gom guar (E412)|gom tara (E417)|kelabat (klabet)|gom arab (E414)|akar manis
gluten|gandum|jagung|soba (buckwheat)
almond|hazelnut|kenari (walnut)|kacang mete|kacang pecan|kacang Brasil|pistachio|makadamia|kelapa|kacang pinus
wijen|mustar|seledri|telur|ikan|krustasea (udang, kepiting)|moluska (kerang, cumi-cumi)
stroberi|apel|pir|persik, nektarin|aprikot|ceri|plum|pisang|kiwi|mangga
nanas|buah jeruk (sitrus)|anggur|rasberi, blackberry|bluberi, kranberi|melon|alpukat|ara (tin)|tomat
wortel|paprika, cabai|bawang bombai, daun bawang, kucai|bawang putih|kentang|bayam|kubis, brokoli, kembang kol|mentimun, acar mentimun|labu, zukini
terong|bit|asparagus|jamur
daging sapi, daging anak sapi|daging babi|ayam, unggas|daging domba, daging kambing|daging buruan, kelinci, kuda|gelatin|sulfit

hi|Hindi|हिन्दी
खाने से एलर्जी
इस व्यक्ति को ऐसा कुछ भी खाना या पीना मना है जिसमें यह हो:
मक्खन, घी, पनीर, चीज़, क्रीम, दही और व्हे भी मना है। लैक्टोज़-मुक्त दूध उत्पाद भी मना हैं।
सोया सॉस, टोफू और सोया आटा भी मना है।
मटर प्रोटीन भी मना है।
कृपया सॉस, शोरबा, मैरिनेड, ब्रेड और तलने का तेल भी जाँच लें।
थोड़ी सी मात्रा भी मना है। कृपया साफ़ कड़ाही और बर्तन इस्तेमाल करें।
अगर इनका थोड़ा भी अंश हो सकता है तो कृपया हमें बताएँ।
अगर खाने में यह हो तो भी कृपया हमें बताएँ:
पक्का नहीं पता? कृपया हमें बताएँ, हम कुछ और चुन लेंगे। धन्यवाद!
दूध|सोया|मटर|मूँगफली|लुपिन|काबुली चना, चना, बेसन|मसूर दाल|राजमा और अन्य दालें, फलियाँ
लोकस्ट बीन गम (E410)|ग्वार गम (E412)|तारा गम (E417)|मेथी|गोंद अरबी (E414)|मुलेठी
ग्लूटेन|गेहूँ|मक्का|कुट्टू
बादाम|हेज़लनट|अखरोट|काजू|पेकान|ब्राज़ील नट|पिस्ता|मैकाडामिया|नारियल|चिलगोज़ा
तिल|सरसों|सेलरी (अजमोद)|अंडा|मछली|झींगा, केकड़ा|सीप, स्क्विड
स्ट्रॉबेरी|सेब|नाशपाती|आड़ू, नेक्टरीन|खुबानी|चेरी|आलूबुखारा|केला|कीवी|आम
अनानास|खट्टे फल (नींबू, संतरा)|अंगूर|रसभरी, ब्लैकबेरी|ब्लूबेरी, क्रैनबेरी|खरबूजा|एवोकाडो|अंजीर|टमाटर
गाजर|शिमला मिर्च, मिर्च|प्याज़, लीक, चाइव्स|लहसुन|आलू|पालक|पत्ता गोभी, ब्रोकली, फूलगोभी|खीरा, अचारी खीरा|कद्दू, ज़ुकीनी
बैंगन|चुकंदर|शतावरी|मशरूम
गाय का मांस, बछड़े का मांस|सूअर का मांस|मुर्गा, पोल्ट्री|मेमना, भेड़, बकरी का मांस|जंगली जानवर, खरगोश, घोड़े का मांस|जिलेटिन|सल्फाइट
`;

/** "Voedselintolerantie" per taal: titel als er alleen intoleranties zijn, anders label bij het ingrediënt. */
export const INTOLERANTIE = {
  nl: 'Voedselintolerantie', en: 'Food intolerance', de: 'Lebensmittelunverträglichkeit', fr: 'Intolérance alimentaire', es: 'Intolerancia alimentaria', it: 'Intolleranza alimentare', pt: 'Intolerância alimentar',
  da: 'Fødevareintolerance', sv: 'Matintolerans', no: 'Matintoleranse', fi: 'Ruoka-intoleranssi', pl: 'Nietolerancja pokarmowa', cs: 'Potravinová intolerance', sk: 'Potravinová intolerancia', hu: 'Ételintolerancia', ro: 'Intoleranță alimentară',
  bg: 'Хранителна непоносимост', hr: 'Intolerancija na hranu', sl: 'Intoleranca na hrano', el: 'Τροφική δυσανεξία', tr: 'Gıda intoleransı', uk: 'Харчова непереносимість', ru: 'Пищевая непереносимость', ar: 'عدم تحمل الطعام',
  zh: '食物不耐受', ja: '食物不耐症', ko: '음식 불내증', th: 'ภาวะไม่ทนต่ออาหาร', vi: 'Không dung nạp thực phẩm', id: 'Intoleransi makanan', hi: 'खाद्य असहिष्णुता',
};
