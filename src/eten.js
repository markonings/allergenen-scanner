/* Nederlandse ingrediëntregels. Per regel: woorden = Engelse sleutel uit foods.js, of = +naam|zit erin|kan erin zitten.
   Woorden zijn genormaliseerd: kleine letters, geen accenten of apostrof. Een regel met een onbekend woord laat het recept afvallen. */
import { VOEDSEL, lijst } from './foods.js';

const eten = `
zoutflakes,tafelzout,zout,zeezout,keukenzout,zoutvlokken,natriumzout=salt
peper,peperkorrels,pepperkorrels,witte peper,zwarte peper=pepper
sichuanpeper=sichuan pepper
water,ijswater,kraanwater,bruiswater,ijsblokjes,ijsklontjes,kookvocht,kookwater,mineraalwater,ijs om te koelen=water
suiker,basterdsuiker,rietsuiker,kristalsuiker,poedersuiker,palmsuiker,kandijsuiker,parelsuiker,rietbasterdsuiker,suikerbakkerspoeder,gula djawa,goela djawa,gula jawa,djawa,gula,javaanse suiker,suikersiroop,agavesiroop,agave=sugar
kokosbloesemsuiker=coco sugar
vanille,vanillesuiker,vanille extract,vanille-extract,vanilleextract,vanillestokje,vanillestokjes,vanillestok,vanillepoeder,vanille-essence,vanille essence,vanillemerg,vanillepasta,vanille aroma,vanille-aroma=vanilla
honing=honey
ahornsiroop,maple siroop=maple syrup
stroop,schenkstroop,keukenstroop,melasse,appelstroop,golden syrup,suikerstroop=golden syrup
dadelstroop,dadelsiroop=date molasses
granaatappelstroop,granaatappelmelasse,granaatappelsiroop=pomegranate molasses
karamel,karamelsaus=caramel
dulce de leche=dulce de leche
olijfolie,olijf olie,olijolie=olive oil
zonnebloemolie,zonnebloem olie=sunflower oil
rijstolie,palmolie=sunflower oil
druivenpitolie=+druivenpitolie|druif|
avocado-olie,avocadoolie=+avocado-olie|avocado|
koolzaadolie=rapeseed oil
olie,plantaardige olie,bakolie,slaolie,frituurolie,frituurvet,neutrale olie,wokolie,zonnebloembolie=vegetable oil
kokosolie=coconut oil
sesamolie,sesam olie=sesame seed oil
arachideolie,arachide olie,pindaolie,aardnotenolie=peanut oil
truffelolie=truffle oil
walnootolie=walnuts
ganzenvet,eendenvet=goose fat
maisolie=+maisolie|mais|
reuzel,varkensvet=lard
margarine,bakboter,vloeibare margarine,vloeibare boter,vloeibare bakboter=+margarine|melk|soja,erwt
boter,roomboter,ghee,kruidenboter,klontje boter,grasboter,geklaarde boter=butter
plantaardige boter,plantaardige margarine,vegan boter=vegan butter
melk,karnemelk,halfvolle melk,melkpoeder,koemelk=milk
gecondenseerde melk,koffiemelk,gecondenseerde volle melk=condensed milk
room,slagroom,kookroom,koksroom,topping room=cream
zure room,creme fraiche,creme fraische=sour cream
yoghurt,kwark,skyr,tzatziki=greek yogurt
kaas,mozzarella,parmezaan,parmezaanse,feta,fetakaas,pecorino,pecorino romano,romano,cheddar,geitenkaas,emmentaler,gruyere,ricotta,mascarpone,roomkaas,kruidenroomkaas,boursin,philadelphia,monchou,huttenkase,cottage cheese,brie,camembert,burrata,gorgonzola,roquefort,blauwschimmelkaas,manchego,provolone,halloumi,paneer,grana padano,padano,grana,parmigiano reggiano,reggiano,parmigiano,zuivelspread,smeerkaas,kruidenkaas,edammer,goudse,jonge kaas,oude kaas,schapenkaas,taleggio,fontina,stilton,raclette,strooikaas,kaasblokjes,kaasplakken=cheese
amandelmelk,amandeldrank=almond milk
sojamelk,sojadrank=soya milk
havermelk,haverdrank,havermelk=+haverdrank|gluten|soja,erwt,tarwe
rijstdrank,rijstmelk=+rijstdrank||soja,erwt,amandel
ijs,vanille-ijs,vanilleijs,roomijs,schepijs=ice cream
ei,eieren,eitje,eitjes,scharrelei,scharreleieren,eidooier,eidooiers,eigeel,eiwit,eiwitten,eierdooiers,eierdooier,kwarteleitjes,dooier,dooiers=eggs
mayonaise,mayo,aioli=mayonnaise
schuimgebak,meringue=meringue nests
custardpoeder,custard,vla,vanillevla,banketbakkersroom=custard
bloem,tarwebloem,patentbloem,bakmeel,zelfrijzend bakmeel,tarwemeel,volkorenmeel,volkorenbloem,speltbloem,speltmeel,meel,broodmeel,boekenbloem=flour
griesmeel=semolina
bulgur=bulgur wheat
couscous,parelcouscous=couscous
gerst,parelgort,gort=+gerst|gluten|tarwe
roggemeel,roggebloem=rye flour
havermout,havervlokken,haver=oats
granola,muesli,cruesli=+granola|gluten|melk,soja,tarwe,amandel,hazelnoot,sesam
boekweitmeel,boekweit=buckwheat
teffmeel,teff=+teff||gluten
quinoa=quinoa
rijstmeel,kleefrijstmeel,rijstebloem,rijstebloem=rice flour
tempurameel,tempura beslag=tempura flour
amandelmeel,amandelpoeder,amandel,amandelen,amandelschaafsel,amandelsnippers=almonds
amandelextract,amandelessence,amaretto=almond extract
amandelspijs,spijs,marsepein=almond paste
kikkererwtenmeel=chickpea flour
cassave,tapioca,tapiocameel,maniokmeel,maniok,arrowroot=tapioca
maizena,maiszetmeel=cornstarch
aardappelzetmeel,aardappelmeel=potato starch
zetmeel=starch
maismeel,polenta,masa harina,mais,maiskolf,maiskolven,suikermais,maiskorrels=sweetcorn
tortillachips,nachos,maistortilla,maistortillas,maistortillas,taco schelpen,taco shells=corn tortillas
tortilla,tortillas,tortillawraps,tortillawrap,wrap,wraps,bloemtortillas=tortillas
bakpoeder,wijnsteenbakpoeder,baking powder=baking powder
baksoda,baking soda,zuiveringszout,natriumbicarbonaat,wijnsteenzuur,cream of tartar=bicarbonate of soda
gist,bakkersgist,gistzakje,instantgist,korrelgist=yeast
paneermeel,panko,broodkruim,broodkruimels,brood,witbrood,stokbrood,stokbroodje,stokbroodjes,volkorenbrood,ciabatta,naan,naanbrood,pitabrood,pitabroodje,pitabroodjes,pita,broodje,broodjes,bolletjes brood,hamburgerbroodjes,toast,toastjes,croutons,platbrood,turks brood,boerenbrood,baguette,focaccia,brioche,croissants,croissant,brandnewcake,beschuit,crackers,lavash,casinobrood,stokbroodjes,pistolets=bread
roggebrood=rye bread
bladerdeeg,filodeeg,kruimeldeeg,croissantdeeg,taartdeeg,hartige taartdeeg,yufka,pizzadeeg,zanddeeg,quichedeeg,pizzabodem=puff pastry
loempiavellen,loempiavel,wontonvellen,gyozavellen,dumplingvellen=wonton skin
rijstvellen,rijstvel,rijstpapier=rice paper sheets
biscuits,biscuit,digestive,digestives,koekjes,koek,lange vingers,bastognekoeken,bastogne,speculaas,speculaasjes,speculoos,mariakaakjes,bitterkoekjes,cake=digestive biscuits
oreo,oreos,oreo koekjes=oreo cream biscuits
cornflakes=+cornflakes|mais,gluten|melk,soja
paprijst,dessertrijst,rijst,basmatirijst,jasmijnrijst,sushirijst,risottorijst,paellarijst,paella-rijst,dessertrijst,kleefrijst,pandanrijst,zilvervliesrijst,basmati,arboriorijst,arborio,kortkorrelrijst,langkorrelrijst,ketan,lontong,nasi,rijstkoekjes=rice
rijstnoedels,mihoen,rijstvermicelli,rijstmie,rijstnoedeltjes=rice noodles
glasnoedels=+glasnoedels|bonen|
mie,mienestjes,noedels,udon,udonnoedels,udon-noedels,udon- noedels,ramen,ramennoedels,soba,bami,vermicelli=noodles
eiernoedels,eiermie,mie- eiernoedels=egg noodles
pasta,spaghetti,macaroni,penne,fusilli,tagliatelle,lasagnebladen,lasagnevellen,lasagne,orzo,linguine,farfalle,rigatoni,fettuccine,pappardelle,cannelloni,orecchiette,schelpjes=spaghetti
gnocchi=+gnocchi|aardappel,gluten,tarwe|ei,melk
ravioli,tortellini=+gevulde pasta|gluten,tarwe,ei,melk|soja
vastkokers,aardappel,aardappelen,aardappels,krieltjes,krieltje,aardappeltjes,piepers,aardappelpuree=potatoes
zoete aardappel,zoete aardappelen,zoete aardappels=sweet potatoes
friet,frieten,patat,aardappelpartjes=fries
chips=+chips|aardappel|melk,soja,gluten,tarwe,ui
taro,yam,waterkastanjes,waterkastanje,bamboescheuten,aardperen,aardpeer,palmharten=water chestnut
banaan,bananen,bakbanaan,bakbananen=banana
bananenblad=banana leaves
knoflook,knoflookteen,knoflooktenen,knoflookteentje,knoflookteentjes,knoflookpoeder,knoflookgranulaat,knoflookbol,look,daslook,knoflookkorrels=garlic
knoflooksaus=garlic sauce
ui,uien,uitje,uitjes,sjalot,sjalotje,sjalotjes,sjalotten,lente-ui,lenteui,lente-uien,lente-uitjes,lente-uitje,lenteuitjes,lenteuien,bosui,bosuien,bosuitje,bosuitjes,prei,preien,bieslook,uienpoeder,zilveruitjes,uipoeder,stengelui=onions
gefrituurde uitjes,gebakken uitjes,bawang goreng,krokante uitjes=+gebakken uitjes|ui|gluten,tarwe,melk
tomaat,tomaten,tomaatje,tomaatjes,cherrytomaat,cherrytomaten,cherrytomaatjes,tomatenpuree,tomatenblokjes,passata,vleestomaat,vleestomaten,trostomaten,trostomaatjes,kerstomaatjes,kerstomaten,pruimtomaten,romatomaten,roma-tomaten,tomatenpulp,tomaat-puree,pomodoro,snoeptomaatjes,polpa,gezeefde tomaten,tomatillos=tomatoes
tomatensaus,tomatenketchup,ketchup,pastasaus,pizzasaus,curry ketchup=tomato ketchup
salsa=salsa
guacamole=+guacamole|avocado|ui,tomaat,knoflook,citrus,melk
wortel,wortels,wortelen,worteltje,worteltjes,winterpeen,winterwortel,winterwortels,winterpenen,peen,bospeen,peentjes=carrots
bleekselderij,bleekselderie,knolselderij,selderij,selderie,selderijblad,snijselderij,soepselderij,bladselderij=celery
paprika,paprikas,paprikapoeder,puntpaprika,puntpaprikas,rode peper,rode pepers,groene peper,groene pepers,gele peper,pepers,pepertje,pepertjes,rode pepertjes,chilipeper,chilipepers,chilipepertje,chilipoeder,chilivlokken,chili,chilis,cayennepeper,cayennepoeder,cayenne,lombok,lomboks,rawit,rawits,jalapeno,jalapenos,jalapenopeper,madame jeanette,madame jeanette-peper,madame jeanettepeper,adjuma,chilivlok,gochugaru,piment despelette,chipotle,chipotlepoeder,peperoncino,spaanse peper,spaanse pepers,pul biber,ancho,rode peperpoeder,habanero,spaanse pepertje,chilidraadjes,pimientos de padron=paprika
sambal,sambal oelek,oelek,sambal badjak,badjak,sambal brandal,sriracha,srirachasaus,chilisaus,tabasco,harissa,piri-piri,piri piri,chilipasta,ajvar,peperpasta,paprikapasta,hot sauce,hete saus=chilli sauce
gochujang=gochujang
komkommer,komkommers,augurk,augurken,augurkjes,mini komkommers=cucumber
augurkennat=pickle juice
courgette,courgettes,pompoen,flespompoen,pompoenblokjes,pompoenpuree,hokkaido=pumpkin
aubergine,aubergines=aubergine
spinazie,bladspinazie,babyspinazie,spinazieblaadjes=spinach
kool,witte kool,rode kool,rodekool,spitskool,savooiekool,savooikool,groene kool,chinese kool,boerenkool,bloemkool,bloemkoolroosjes,broccoli,broccoliroosjes,spruiten,spruitjes,paksoi,koolrabi,cavolo nero=cabbage
zuurkool=sauerkraut
kimchi=+kimchi|kool,ui,knoflook,paprika,vis,schaaldier|soja,gluten,tarwe
radijs,radijsjes,rettich,daikon,rucola,mierikswortel,rammenas,waterkers,raap,raapstelen,koolraap,wasabi=radish
sla,ijsbergsla,kropsla,romainesla,bindsla,veldsla,slamix,gemengde sla,salade,salademix,little gem,baby gem,gem,slablaadjes,slabladeren,andijvie,witlof,radicchio,botersla,eikenbladsla,bladsla,frisee,romaine,postelein,salamblad=lettuce
biet,bieten,bietjes,rode biet,rode bieten,kroten,rode bietjes=beetroot
asperge,asperges=asparagus
venkel,venkelknol,pastinaak,pastinaken,schorseneren,artisjok,artisjokken,artisjokharten,okra=fennel
champignon,champignons,kastanjechampignon,kastanjechampignons,paddenstoelen,paddestoelen,shiitake,oesterzwammen,oesterzwam,portobello,portobellos,cantharellen,eekhoorntjesbrood,enoki,truffel=mushrooms
avocado,avocados=avocado
olijven,olijf,zwarte olijven,groene olijven=black olives
kappertjes,kappertje=capers
rabarber,zuring=rhubarb
groenten,groente,seizoensgroenten,wokgroenten,roerbakgroenten,soepgroenten,roerbakmix=vegetables
wijnbladeren,druivenbladeren,druivenblad=vine leaves
erwten,erwtjes,doperwten,doperwtjes,tuinerwten,tuinerwtjes,diepvrieserwten,diepvrieserwtjes,sugarsnaps,peultjes,kapucijners=peas
spliterwten,spliterwt=yellow split peas
bonen,witte bonen,zwarte bonen,bruine bonen,kidneybonen,kidney bonen,cannellini,cannellinibonen,borlottibonen,limabonen,reuzenbonen,mungbonen=kidney beans
sperziebonen,sperzieboontjes,haricots verts,haricots,snijbonen,boontjes,tuinbonen,kousenband,kouseband,pronkbonen,petehbonen=green beans
taugeh,tauge=bean sprouts
tofu,tahoe,tempeh,tempe,edamame,edamameboontjes,sojabonen=tofu
miso,misopasta,witte miso=+miso|soja|gluten,tarwe
kikkererwten,kikkererwt=chickpeas
hummus,humus=hummus
falafel=falafel
linzen,rode linzen,dal,dahl=lentils
pinda,pindas,borrelnootjes=peanuts
pindakaas=peanut butter
suikerpindas=peanuts
satesaus,pindasaus=+satésaus|pinda,soja|gluten,tarwe,schaaldier,ui,knoflook
walnoot,walnoten=walnuts
pecannoten,pecannoot,pecan=pecan nuts
cashewnoten,cashewnoot,cashews,cashew=cashew nuts
pistachenoten,pistachenoot,pistache,pistaches=pistachio
hazelnoot,hazelnoten,hazelnootpasta=hazlenuts
nutella,chocoladepasta=+chocoladepasta met hazelnoot|melk,hazelnoot,soja|amandel,gluten
paranoten,paranoot=+paranoot|para|amandel,hazelnoot
macadamianoten=+macadamia|macadamia|amandel,hazelnoot
noten,notenmix,gemengde noten=+gemengde noten|amandel,hazelnoot,walnoot,cashew,pecan,para,pistache,macadamia,pinda|
kemirinoten,kemirinoot,kemirie,kemiri=+kemirinoot||pinda,cashew,macadamia
nougatine=nougatine
pijnboompitten,pijnboompit=pine nuts
kastanjes,tamme kastanjes=chestnuts
pompoenpitten=+pompoenpitten|pompoen|sesam,amandel,hazelnoot,pinda
zonnebloempitten,lijnzaad,chiazaad,nigellazaad,psyllium=+zaden of pitten||sesam,amandel,hazelnoot,pinda
sesamzaad,sesamzaadjes,sesam=sesame seed
tahin,tahini,tahina=tahini
maanzaad=poppy seeds
kokos,kokosrasp,kokosnoot,kokosvlokken,geraspte kokos,seroendeng=coconut
kokosmelk,kokosroom,santen,kokoscreme,santan=coconut milk
kokoswater=+kokoswater|kokos|sulfiet
kip,kipfilet,kipfilets,kipfile,kipdijfilet,kipdijfilets,kippendij,kippendijen,kippendijfilet,kippendijfilets,kippenpoot,kippenpoten,kippenvleugels,kippenvleugel,kippenbout,kippenbouten,kipgehakt,kipstukjes,kippenlevertjes,kippenlever,kalkoen,kalkoenfilet,kalkoengehakt,eend,eendenborst,eendenborstfilet,kipdrumsticks,drumsticks,braadkip,kipblokjes,kippenvlees,kipreepjes,eendenborstfilets,soepkip,kipfiletblokjes=chicken
rundvlees,rundergehakt,biefstuk,biefstukreepjes,biefstukken,entrecote,ossenhaas,runderlappen,riblappen,riblap,sukade,sukadelap,sukadelappen,runderpoulet,rosbief,ribeye,rib-eye,kogelbiefstuk,bavette,rundergehaktballetjes,klapstuk,schenkel,runderschenkel,rund,runderstoofvlees,runderreepjes,kalfsvlees,kalfsgehakt,kalfsschenkel,picanha,tartaar,runderrib,ossenstaart,runderriblappen,kalfsfond=beef
corned beef,cornedbeef=corned beef
gehakt,half-om-half,half om half,half-om-halfgehakt,half-om-half gehakt,gehaktballetjes,gehaktballen,balletjes=+gehakt (vaak rund en varken)|rund,varken|melk,soja,erwt,gluten,tarwe,ei
lam,lamsvlees,lamsgehakt,lamsbout,lamsschouder,lamskoteletten,lamsrack,geitenvlees,lamsschenkel,lamsschenkels,lamskoteletjes,schapenvlees=lamb
varkensvlees,varkenshaas,varkensgehakt,varkensfilet,speklappen,speklap,spareribs,buikspek,hamlappen,hamlap,procureur,varkensschouder,varkensschnitzel,varkensschnitzels,schouderkarbonade,schouderkarbonades,karbonade,karbonades,varkenspoot,varkensoester,varkensoesters,varkenslappen,krabbetjes,fricandeau,varken=pork
spek,spekjes,spekblokjes,spekreepjes,ontbijtspek,bacon,ham,hamblokjes,parmaham,pancetta,prosciutto,serranoham,katenspek,guanciale,achterham,schouderham,hamreepjes,baconreepjes,ardennerham,rookspek,rauwe ham=bacon
worst,rookworst,chorizo,salami,verse worst,braadworst,knakworst,bloedworst,worstjes,merguez,saucijzen,gelderse rookworst,cervelaat,andouille,nduja=sausages
shoarma,shoarmavlees,gyros,gyrosvlees,vlees,kebab=doner meat
konijn,wild,hert,hertenvlees,haas,fazant,konijnenbouten=+wild|wild|
vis,witvis,witvisfilet,witvisfilets,visfilet,visfilets,kabeljauw,kabeljauwfilet,kabeljauwfilets,zalm,zalmfilet,zalmfilets,zalmforel,tonijn,tonijnsteak,tonijnfilet,makreel,forel,forelfilet,forelfilets,haring,haringen,sardines,sardientjes,zeebaars,zeebaarsfilet,heek,koolvis,koolvisfilet,pangasius,pangasiusfilet,tilapia,tilapiafilet,schol,scholfilet,tong,zeeduivel,schelvis,snapper,wijting,heilbot,rog,dorade,victoriabaars,baars,zeebrasem=salmon
gerookte zalm,gerookte makreel,gerookte forel,ansjovis,ansjovisfilet,ansjovisfilets,bakkeljauw,zoutevis,zoute vis,bacalhau,zoutvis,stokvis,bonito,bonitovlokken,katsuobushi,gerookte paling,paling,ikan teri,viskuit,kaviaar=smoked salmon
surimi=+surimi|vis,ei|schaaldier,soja,gluten,tarwe
vissaus,nam pla,nuoc mam=fish sauce
garnaal,garnalen,gambas,gamba,scampi,scampis,tijgergarnalen,krab,krabvlees,kreeft,rivierkreeftjes,wokgarnalen,langoustines,hollandse garnalen,noordzeegarnalen,reuzengarnalen,trassi,trassie,terasi,garnalenpasta,ebi,black tiger=prawns
kroepoek=+kroepoek|schaaldier|soja,vis
mosselen,mossel,inktvis,inktvisringen,octopus,calamaris,vongole,venusschelpen,coquilles,sint-jakobsschelpen,kokkels,oesters,pijlinktvis,mosselvlees,calamares=squid
zeevruchten,fruits de mer=frozen seafood mix
oestersaus=oyster sauce
kippenbouillon,kipbouillon,kippenbouillonblokje,kippenbouillonblokjes,kippenbouillontablet,kippenfond,kippenbouillonpoeder,gevogeltebouillon=chicken stock
runderbouillon,runderbouillonblokje,runderbouillonblokjes,vleesbouillon,runderfond,vleesbouillonblokje,wildfond,jus,vleesjus,rundvleesbouillon,ossenstaartsoep=beef stock
visbouillon,visfond,dashi,dashi-bouillon,dashibouillon,dashipoeder,visbouillonblokje,instant dashi=fish stock
groentebouillon,groentebouillonblokje,groentebouillonblokjes,groentebouillonpoeder,groentefond,groentenbouillon,bouillonpoeder groente,vegeta,groentebouillontablet,tuinkruidenbouillon=vegetable stock
bouillon,bouillonblokje,bouillonblokjes,bouillonblok,bouillontablet,bouillonpoeder,maggiblokje,maggiblokjes,fond,kruidenbouillon=bouillon cubes
maggi=+maggi|soja,gluten,tarwe,selderij|
ketjap zoet,sojasaus,soja saus,soyasaus,ketjap,ketjap manis,ketjap asin,manis,ketjap medja,tamari,ponzu,teriyakisaus,teriyaki,shoyu=soy sauce
woksaus,roerbaksaus,sataymarinade=hoisin sauce
hoisinsaus,hoisin=hoisin sauce
pruimensaus=plum sauce
worcestersaus,worcestershiresaus,worcestershire saus,worcester saus,worcestershire,worcester sauce=worcestershire sauce
barbecuesaus,bbq-saus,bbq saus,barbequesaus,bbqsaus=barbeque sauce
cocktailsaus,remouladesaus,ravigottesaus,tartaarsaus,fritessaus,frietsaus,slasaus,dressing,caesardressing=+saus met ei|ei,mosterd|melk,soja,gluten,tarwe,selderij,ui,knoflook,tomaat,sulfiet,vis
pesto,groene pesto,rode pesto,pesto genovese=+pesto|melk,cashew,pijnboompit,knoflook|tomaat,walnoot,pinda,amandel,ei
chimichurri=chimichurri sauce
mosterd,dijonmosterd,dijon-mosterd,mosterdzaad,mosterdzaadjes,mosterdpoeder,dijon mosterd,dijon,zaanse mosterd=mustard
wijnazijn,rode wijnazijn,witte wijnazijn,rodewijnazijn,wittewijnazijn,balsamicoazijn,balsamico azijn,balsamico,sherryazijn,balsamico-azijn,balsamicocreme,sherry azijn,aceto balsamico=red wine vinegar
appelazijn,appelciderazijn,ciderazijn=apple cider vinegar
azijn,natuurazijn,tafelazijn=vinegar
rijstazijn,sushiazijn,sushi-azijn,rijstwijnazijn=rice vinegar
wijn,witte wijn,rode wijn,sherry,port,marsala,madeira,cognac,brandy,champagne,prosecco,vermouth,armagnac,calvados,rose=white wine
rijstwijn,mirin,sake,shaoxing,shaoxing wijn,shaoxing rijstwijn,shaoxingwijn=rice wine
bier,donker bier,pils=beer
rum,wodka,vodka,gin,whisky,whiskey,tequila,ouzo,cachaca,jenever=dark rum
cointreau,grand marnier,limoncello,triple sec,curacao=grand marnier
likeur,baileys=+likeur||melk,amandel,citrus,ei
koffie,espresso,oploskoffie,espressopoeder,thee,groene thee=cafe la llave
citroen,citroenen,citroensap,citroenrasp,citroenschil,citroentje,limoen,limoenen,limoensap,limoenrasp,limoenschil,limoenblad,limoenblaadje,limoenblaadjes,limoenbladeren,limoenpartjes,citroenpartjes,sinaasappel,sinaasappels,sinaasappelsap,sinaasappelrasp,sinaasappelschil,mandarijn,mandarijnen,grapefruit,djeroek poeroet,djeroek,djeruk perut,djeruk,perut,poeroet,kaffir,kaffir limoen,yuzu,ingemaakte citroen,daun djeruk=lemon
oranjebloesemwater=orange blossom water
rozenwater=rose water
sukadeblokjes,oranjesnippers,bigarreaus=candied peel
citroengras,citroengrasstengel,citroenmelisse,sereh,sereh stengel,serehstengel,serehstengels,sereh-stengel=lemongrass
jonagold,granny smith,goudreinette,goudreinetten,elstar,appel,appels,appeltje,appeltjes,appelmoes,appelsap=apples
peer,peren,stoofperen,stoofpeer=pears
perzik,perziken,nectarine,nectarines=peaches
abrikoos,abrikozen=apricot
abrikozenjam=apricot jam
pruimen,pruim,pruimedanten=prunes
rozijnen,krenten,sultanas=raisins
druiven,druif,druivensap=+druiven|druif|
gedroogd fruit,tutti frutti=dried fruit
aardbei,aardbeien=strawberries
framboos,frambozen,bramen,braam=raspberries
frambozenjam=raspberry jam
bosvruchten,zomerfruit,rood fruit,bosfruit,fruit=frozen mixed berries
jam,confituur,aardbeienjam,vruchtenjam=jam
blauwe bessen,bosbessen,blauwe bes,cranberry,cranberries,cranberrys,veenbessen,cranberrycompote,bessen=blueberries
rode bessen,aalbessen,zwarte bessen,cassis=redcurrants
kers,kersen,amarenen,amarena,morellen=cherry
mango,mangos,mangoblokjes,mangopuree,mangochutney=mango
ananas,ananassap,ananasstukjes,ananasblokjes,ananasschijven=pineapple chunks
kiwi,kiwis=+kiwi|kiwi|
meloen,watermeloen,galiameloen=+meloen|meloen|
vijg,vijgen=figs
dadels,dadel,medjoul=pitted dates
granaatappel,granaatappelpitten,granaatappelpitjes,papaja,papaya,passievrucht,passievruchten,lychees,lychee,acai,mispel,kaki=pomegranate
tamarinde,tamarindepasta,assem,asem,tamarindepuree,tamarindewater=tamarind paste
chocolade,pure chocolade,chocoladevlokken,chocoladeschaafsel,chocoladedruppels,chocoladekrullen,chocola,callets,callebaut,chocoladehagelslag,hagelslag=dark chocolate
melkchocolade,witte chocolade=milk chocolate
cacao,cacaopoeder=cocoa powder
marshmallows=miniature marshmallows
gelatine,gelatineblaadjes,blaadjes gelatine,klop-fix,klopfix=gelatine leafs
agar,agar agar,agar-agar,pectine=+bindmiddel zonder gelatine||
geleisuiker=sugar
kleurstof,voedingskleurstof,voedselkleurstof=pink food colouring
gember,gemberpoeder,gemberwortel,laos,laoswortel,laospoeder,galanga,djahe,djahe poeder,gember poeder,kentjoer,kencur=ginger
stemgember,gembersiroop,gemberbolletjes,gembersiroop=ginger cordial
kaneel,kaneelstokje,kaneelstokjes,kaneelstok,kaneelpoeder,kaneelstokken=cinnamon
komijn,komijnzaad,komijnpoeder,komijnzaadjes,djinten,djintan,jinten,djinten poeder=cumin
koriander,verse koriander,korianderblad,korianderblaadjes=coriander
korianderzaad,korianderzaadjes,korianderpoeder,ketoembar,ketumbar,gemalen koriander,ketoembar poeder=ground coriander
kurkuma,saffraan,kurkumapoeder,koenjit,kunjit,kunyit,saffraandraadjes,geelwortel=turmeric
kardemom,kardemompeulen,kardemompeul,kardemompoeder,nootmuskaat,muskaatnoot,foelie,kruidnagel,kruidnagels,kruidnagelen,kruidnagelpoeder,piment,pimentkorrels,allspice,steranijs,anijs,anijszaad,karwijzaad,venkelzaad,venkelzaadjes,sumak,sumac,jeneverbessen,jeneverbes,ajowan,mahlep=allspice
speculaaskruiden,koekkruiden=speculaas spice mix
achiote,annatto,annattozaad=achiote seeds
basilicum,basilicumblaadjes,tijm,rozemarijn,oregano,marjoraan,peterselie,bladpeterselie,munt,muntblaadjes,dille,salie,salieblaadjes,majoraan,marjolein,dragon,kervel,laurier,laurierblad,laurierblaadje,laurierblaadjes,laurierbladeren,laurierbladen,kruiden,tuinkruiden,bonenkruid,pandanblad,pandan,pandanbladeren,kerrieblad,kerrieblaadjes,curryblaadjes,bouquet garni,daun salam,salam,salamblaadjes,lavas,maggiplant,lavendel,thai basilicum,thaise basilicum,peterselieblaadjes,tijmblaadjes,provencaalse kruiden,italiaanse kruiden,dillezaad,daun pandan,kruidentuiltje,shiso,citroentijm=basil
zaatar,zaatar=+za'atar|sesam|gluten,tarwe
kruidenmix,gehaktkruiden,kipkruiden,gyroskruiden,shoarmakruiden,cajunkruiden,tacokruiden,vleeskruiden,viskruiden,kruidenpasta,all-purpose kruiden,nasikruiden,bamikruiden,kebabkruiden,aromat=italian seasoning
kerriepoeder,kerrie,curry,curry massala,currypoeder,curry poeder,massala,masala=curry powder
fenegriek,fenegriekblad,fenegriekzaad,fenegriekzaadjes,kasuri methi=fenugreek
garam masala,ras el hanout,vijfkruidenpoeder,five spice,vijfkruiden,baharat,berbere,raselhanout=garam masala
currypasta,rode currypasta,groene currypasta,gele currypasta,boemboe,laksapasta=red curry paste
nori,norivel,norivellen,zeewier,wakame,kombu=+zeewier||schaaldier,weekdier,vis,soja
furikake=+furikake|sesam,vis|soja,gluten,schaaldier,ei
knoflookzout=garlic
kruidenzout=italian seasoning
emping=+emping||
injera=+injera|gluten|
aji amarillo,ajicito=paprika
zoutvlees=beef
kippen-=chicken stock
runder-,rund-=beef stock
varkens-=pork
sesampasta,sesamzaden=tahini
sojameel=tofu
esdoornsiroop,mapelsiroop=maple syrup
kidneybeans,black beans=kidney beans
peertjes,handperen=pears
handsinaasappels,perssinaasappels,citroenhelft,citroenpers=lemon
kipkarbonades,kipbouten,kipdijfiletblokjes,scharrelkip,kippenbotten=chicken
zalmblokjes,makreelfilet,zalmmoot,tonijnsteaks,forellen=salmon
maatjesharing,maatjesharingen=smoked salmon
kalfsbouillon,demi-glacesaus=beef stock
goudbouillon,kippebouillontablet=chicken stock
rijstbloem=rice flour
mariakoekjes,savoiardi,ontbijtkoek,speculoospasta=digestive biscuits
kruidenpaneermeel,boterhammen,flatbreads,panini,tosti-brood=bread
varkenskarbonade,varkensribben,varkensschenkel,varkensrib,baby-back ribs,varkensfiletlapjes=pork
zuurkoolspek=bacon
beenham=bacon
tahu=tofu
honingtomaten,tomatenpasta,tomatenpassata=tomatoes
witte-wijnazijn,witte-wijn azijn=red wine vinegar
dragonazijn=red wine vinegar
rodebessensap,zwartebessensap,vossenbessenjam,berberis=redcurrants
gierst=+gierst||gluten
snijbiet=spinach
sushi rijst=rice
haloumi=cheese
koffieroom=cream
cocoscreme=coconut milk
moutstroop=+moutstroop|gluten|
ve-tsin,vetsin,msg=+smaakversterker||
dubbeldrank,cola,frisdrank,tonic,ginger ale,sinas=sugar
`;

export const kaal = (s) => plat(s).replace(/[’'‘`]/g, '');
/** Kleine letters zonder accenten, met evenveel tekens als het origineel. Zo kun je plekken in de echte tekst markeren. */
export const plat = (s) => [...s].map((c) => { const k = c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); return k.length === c.length ? k : c; }).join('').replace(/[\u2013\u2014]/g, '-');
const EXTRA = new Map();
const WOORD = new Map(eten.trim().split('\n').flatMap((r) => {
  const [woorden, doel] = [r.slice(0, r.indexOf('=')), r.slice(r.indexOf('=') + 1)];
  let item = VOEDSEL.get(doel), en = doel;
  if (doel[0] === '+') { const [naam, bevat, check] = doel.slice(1).split('|'), b = lijst(bevat); item = { naam, bevat: b, check: lijst(check).filter((x) => !b.includes(x)) }; en = naam; EXTRA.set(naam, item); }
  if (!item) throw new Error(`Onbekende sleutel: ${doel}`);
  return woorden.split(',').map((w) => [kaal(w).trim(), { en, ...item }]);
}));
export const NL_WOORDEN = WOORD;
const veilig = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+');
const ALLES = new RegExp(`(?<![a-z0-9-])(?:${[...WOORD.keys()].sort((a, b) => b.length - a.length).map(veilig).join('|')})(?![a-z0-9])`, 'g');

/** Regex met alle Nederlandse woorden voor hetzelfde ingrediënt, voor op de genormaliseerde tekst. */
const perNaam = new Map();
export function woordenVoor(naam) {
  if (!perNaam.has(naam)) perNaam.set(naam, new RegExp(`(?<![a-z0-9-])(?:${[...WOORD].filter(([, v]) => v.naam === naam).map(([w]) => w).sort((a, b) => b.length - a.length).map(veilig).join('|') || '(?!)'})(?![a-z0-9])`, 'g'));
  return perNaam.get(naam);
}

// Woorden die geen ingrediënt zijn: maten, bewerkingen, eigenschappen, keukenspullen.
const RUIS = new Set(kaal(`of in el tl en van voor te om naar de cm een het extra met uit grof erbij zonder je per nodig fijn wat ongeveer bij op heb tot ca zie als ook keuze bijv eventueel maat aan door alleen ik iets mee is ter niet zijn kan zoals deze dat er evt dan kom toe die eraf worden verder al anders laten doe af open deel mag houdt goede mooie wens ervoor apart min zelf wilt plus tevens
ml water gram gr g kg kilo liter liters l dl cl deciliter milliliter milliliters grammen eetlepel eetlepels eetlepls theelepel theelepels lepel lepels cup cups kop kopje kopjes snuf snufje snufjes mespunt mespuntje mespunten scheut scheutje scheuten scheutjes handje handvol handjevol handjes handen druppel druppels stuk stuks stukje stukjes stukken teen teentje teentjes tenen takje takjes tak takken bos bosje bosjes stengel stengels plak plakje plakjes plakken blok blokje blokjes blokken reep repen reepje reepjes ring ringen ringetjes partje partjes parten blaadje blaadjes blad bladeren blik blikje blikjes blikken pot potje potjes pak pakje pakjes pakken zak zakje zakjes fles flesje bakje bakjes beker bekertje doos doosje krop kropjes kroppen struik struikje stronk stronken bol bollen bolletje bolletjes schijf schijfje schijfjes sneetje sneetjes snee sneden vel vellen roosje roosjes klontje klontjes klont kolf kolven steel stelen stokje stokjes kwart half halve hele heel heb dobbelsteentjes staafjes julienne centimeter centiliter millimeter mm kilogram ounce ounces oz pond milligram pitjes pit korrels korrel rol rolletje portie porties personen persoon rasp sap schil schilletje tablespoon tablespoons teaspoon ons vlokken bot been mix poeder wortel-
rode witte zwarte groene gele bruine oranje roze blauwe geel rood wit zwart groen bruin donkerbruine lichtbruine donkere lichte licht donker blanke bonte paarse
vers verse versgemalen gedroogde gedroogd gerookt gerookte gemalen gehakte gehakt- fijngehakt fijngehakte fijngesneden fijngesnipperd fijngesnipperde gesnipperd gesnipperde gesneden geraspt geraspte fijngeraspt fijngeraspte geperst geperste uitgeperst uitgeperste geplet gekneusd gekneusde geschild geschilde gepeld gepelde gewassen schoongemaakt schoongemaakte uitgelekt uitgelekte afgespoeld gespoeld geweekt gekookt gekookte ongekookt ongekookte voorgekookt voorgekookte gebakken geroosterd geroosterde gegrilde gesmolten zachte zacht koud koude warm warme heet hete lauw lauwe lauwwarm lauwwarme kokend kokende kamertemperatuur diepvries bevroren ontdooid ontdooide losgeklopt losgeklopte opgeklopt geklopt gezeefd gezeefde zeef ongezouten gezouten zoute zout- gezoet gezoete ongezoet ongezoete zoet zoete zoetzuur zoetzure zuur zure ingelegde ingelegd uitgeknepen verkruimeld verkruimelde gescheurd gescheurde gehalveerd gehalveerde ontpit ontpitte pitloze pitten verwijderd gebroken gestampt fijngestampt fijngestampte geschaafd geschaafde versnipperd fijngemalen grofgemalen grofgehakt grofgesneden fijngeknipt geknipt gekruimeld opgelost hardgekookt hardgekookte hard geweekte gemengde gemengd gekruid gekruide ongekruid halfgedroogde zongedroogde gegaard gepureerd bijgesneden platgeslagen
kleine klein klein- grote groot grotere middelgrote middelgroot middel flinke dikke dik dunne dun dunner grove volle vol mager magere halfvolle jonge jong oude oud belegen rijpe rijp stevige stevig zeer lange lang korte platte plat ronde rond fijne lekkere lekker milde mild scherpe scherp pittige pittig sterke sterk instant ander andere overige beetje paar aantal enkele twee drie vier vijf zes half-om- naturel optioneel smaak garnering garneren decoratie serveren bakken frituren bestuiven bestrijken bestrooien invetten insmeren marineren koken vulling topping beslag bodem marinade glazuur saus- deeg- kookpan keuken gebruik voorkeur hoeveelheid behoefte liefst bijvoorbeeld circa royale royaal gewone gewoon biologische biologisch bio vegan vegetarische plantaardige neutrale koosjer kosher italiaanse griekse turkse japanse chinese thaise spaanse franse indiase indonesische mexicaanse hollandse nederlandse surinaamse koreaanse amerikaanse marokkaanse baby mini jumbo zonnebloem- houdbare vloeibare kruimige kruimig vastkokende vastkokend grofkorrelige kortkorrelige langkorrelige langkorrelig vacuum kant-en-klaar kant-en-klare kantenklare zelfgemaakt zelfgemaakte neutraal pure puur steels hoofd extract aroma vergine vierge ev verge geklaarde gefermenteerde zelfrijzend zelfrijzende vetvrij oplossing korst korstjes velletje graten schoon bereid bereide gisteren weken weg nat droog droge poets overgieten- erover eroverheen erdoor erin erop ernaast losse los 
molen indisch indische titel paella- lente vetten vega volkoren gedeelte steelpannetje knoflookpers plantaardig zeeuwse kneepje tips delen zaadlijsten chinoise keukemachine handmixer timbaaltjes geschrapte geschrapt video krullen opgeloste zonnebloem doorregen ongepelde sprietjes doorsnede zakken moten mootjes la bruisend wilde bakblik schaafsel medium koppen rest sauteuse weckpotten weckpot kikkoman schuimspaan pannenlikker pollepel chinees alcoholvrije benodigdheden puddingvorm begin gerapste natuurlijk natuurlijke con minus regenboog veld ontbijt opmerking bertolli raspjes vloeibaar stronkjes onderstaand grillen stomen vetrandje punt alpro noorse flaky snuifje zeste spriet frituurpan laatste blado kookjes recept koelverse aanrecht schoongeboend quichevorm blindbakbonen lage vierkante amsterdamse vervangen magnetronbestendige magnetron euroma bonduelle anco pureestamper draadjes vermalen vlies nbsp vlaaivorm jong-belegen raspen luchtig bio- uitrollen deeghaak buisje knapperig rechthoekige kroontjes gekocht bakkwastje rustiek onbereid geschoond vriesvers gesiliconeerd staart siliconen maakt malser notities normale japans eetrijpe glad libanees sneeen hand gladde spaans zaadloos strijken decilter winkels ras versgeperst kamer uiteinden geplette geprakt geprakte onverdund ongeklopte natuurwinkel uitsteekvorm schoteltje pikant geklutst ongezoute ontdaan optie kaasdoek mortaio pestello java puntzeef molcajete comal hetzelfde pers steelpan tartelettes meer paletmes citruspers
zaadlijst edelzoet dag geslagen bewaren weggezet samen roosteren zijden geboende tafel sushikwaliteit ijskoud filet uur ontzout gespleten nerf lapjes eten schijven minuten gekoeld vierkantjes mengen vocht zo mogelijk goed ongeschild snelkokende eruit doorgesneden fijngedrukt volgens elk schouder lende kopjes prikker
bakpapier bakplaat bakspray ovenschaal springvorm bakvorm cakevorm taartvorm taartpan mixer garde staafmixer keukenmachine vijzel spatel spuitzak deegroller pan koekenpan grillpan braadpan wok oven zeef- vergiet kwast kwastje mengkom schaal schaaltje schaaltjes kommetjes glazen glas folie vershoudfolie plasticfolie aluminiumfolie keukenpapier keukentouw prikkers cocktailprikkers satestokjes satéprikkers spiesen spiesjes houten metalen stokjes- blender rasp- mes dunschiller thermometer kernthermometer rooster papier barbecue
passend title tilda patisse pme faitout grand italia conimex koopmans dr oetker ah jumbos wilton le cocotte inventum
a b bv gezeefd partjes erbij serveertip overheen middelgroot fractie 'n n t s mespuntjes snippers slierten dubbel dubbele keer x hoofdje toefje toefjes tros rijpere mals malse mooi losgesneden rauw rauwe sneeuwwitte ringetje lengte breed brede dunner schuin kruislings doormidden vieren achten tweeen drieen helften helft kwarten maantjes halvemaantjes julienne grofweg fijntjes gewogen netto schoongeboende gebraden gestoomd gestoomde gegrild geblancheerd geblancheerde restje restant resterend afhankelijk hoop ruime ruim royaal keukenweegschaal afdekken afmaken afblussen inkoken gieten- drogen besprenkelen druppelen bijpassende diverse divers soorten soort beste kwaliteit merk toko supermarkt verkrijgbaar`).split(/\s+/));

/** Ontleedt een ingrediëntregel. `delen` zijn de herkende ingrediënten, `vreemd` de woorden die de app niet kent. */
export function ontleed(regel) {
  const delen = new Map();
  const rest = kaal(regel).replace(/https?:\S+/g, ' ').replace(ALLES, (w) => { const v = WOORD.get(w.replace(/\s+/g, ' ')); delen.set(v.en, v); return ' '; });
  return { delen: [...delen.values()], vreemd: (rest.match(/[a-z][a-z-]*/g) || []).map((w) => w.replace(/^-+/, '')).filter((w) => w.length > 1 && !RUIS.has(w) && !RUIS.has(w.replace(/-+$/, ''))) };
}

// Verzamelwoorden zeggen in een bereiding niets: "bak de groente" gaat over wat al in de lijst staat.
const VAAG = new Set(['gemengde groente', 'gemengde noten', 'bouillonblokje', 'vlees, soort onbekend', 'gemengd bosfruit', 'gemengd gedroogd fruit', 'zaden', 'kruidenmix']);
const zoeker = (m) => { const w = new Map([...m].map(([k, v]) => [k, VAAG.has(v.naam) ? { bevat: [] } : v])); return { w, rx: new RegExp(`(?<![a-z0-9-])(?:${[...w.keys()].sort((a, b) => b.length - a.length).map(veilig).join('|')})(?![a-z0-9])`, 'g') }; };
const ZOEKERS = { nl: zoeker(WOORD), en: zoeker(new Map([...VOEDSEL].map(([k, v]) => [kaal(k), v]))) };
/** Allergenen van alle ingrediënten die in een titel of bereiding genoemd worden. */
export function inLopendeTekst(t, taal) {
  const { w, rx } = ZOEKERS[taal] || ZOEKERS.nl, uit = new Set();
  for (const [x] of kaal(t).matchAll(rx)) for (const a of w.get(x.replace(/\s+/g, ' ')).bevat) uit.add(a);
  return uit;
}
