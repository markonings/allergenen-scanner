/* Ingrediënten van TheMealDB: Engelse namen (;)|Nederlands|zit erin|kan erin zitten.
   Een ingrediënt dat hier niet staat, laat het recept afvallen. @namen zijn vaste groepen, zie GROEP. */
const GROEP = {
  '@tarwe': 'gluten,tarwe', '@brood': 'melk,soja,erwt,bonen,lupine,sesam,ei', '@deeg': 'melk,soja,ei,erwt', '@bouillon': 'melk,soja,erwt,gluten,tarwe,selderij,ui,wortel,ei',
  '@saus': 'soja,gluten,tarwe,melk,selderij,mosterd,ui,knoflook,ei', '@worst': 'melk,soja,erwt,gluten,tarwe,mosterd,selderij,ei', '@kruiden': 'mosterd,selderij,gluten,sesam',
  '@choco': 'melk,soja,hazelnoot,amandel,pinda,gluten,tarwe', '@noten': 'amandel,hazelnoot,walnoot,cashew,pecan,para,pistache,macadamia,pinda',
};
const tekst = `
salt;kosher salt;sea salt;coarse salt|zout||
pepper;black pepper;ground black pepper;peppercorns;whole black peppercorns;kampot pepper|peper||
sichuan pepper;szechuan peppercorns|sichuanpeper||
water;cold water;warm water;boiling water;ice cubes;soda water|water||
sugar;caster sugar;granulated sugar;brown sugar;demerara sugar;ground sugar;icing sugar;powdered sugar;muscovado sugar;dark brown sugar;dark brown soft sugar;light brown soft sugar;dark soft brown sugar;golden caster sugar;palm sugar;sugar syrup|suiker||
coco sugar|kokosbloesemsuiker|kokos|
vanilla sugar;vanilla powder;vanilla extract;vanilla;vanilla pod;vanilla bean paste|vanille||
honey;clear honey|honing||
maple syrup|ahornsiroop||
golden syrup;black treacle;molasses;dutch stroop;sirop de liège|stroop||sulfiet,appel,peer
date molasses|dadelstroop||
pomegranate molasses|granaatappelstroop||
caramelized sugar sauce|karamelsaus van suiker||melk
caramel;caramel sauce|karamel|melk|soja
dulce de leche|dulce de leche|melk|
olive oil;extra virgin olive oil|olijfolie||
sunflower oil|zonnebloemolie||
rapeseed oil;canola oil|koolzaadolie||
vegetable oil;oil;high heat cooking oil|plantaardige olie||soja,pinda
coconut oil|kokosolie|kokos|
sesame seed oil|sesamolie|sesam|
peanut oil;ground nut oil|pindaolie|pinda|
truffle oil|truffelolie|paddenstoel|
goose fat|ganzenvet|kip|
lard|reuzel|varken|
suet|niervet|rund|gluten,tarwe
lamb fat|lamsvet|lam|
shortening;vegetable shortening|plantaardig bakvet||melk,soja
butter;unsalted butter;salted butter;melted butter;chilled butter;ghee|boter|melk|
vegan butter|plantaardige boter||soja,erwt,melk
milk;whole milk;semi-skimmed milk;sour milk;buttermilk|melk|melk|
condensed milk;evaporated milk;sweetened condensed milk|gecondenseerde melk|melk|
cream;double cream;heavy cream;single cream;whipping cream;clotted cream;malai|room|melk|johannes
sour cream;full fat sour cream;creme fraiche;fromage frais|zure room|melk|
soured cream and chive dip|dip van zure room en bieslook|melk,ui|@saus
greek yogurt;natural yoghurt;yogurt;full fat yogurt;strained yoghurt;sweet quark|yoghurt of kwark|melk|
mozzarella;mozzarella balls;cheese;mascarpone;goats cheese;brie;ricotta;cheddar cheese;feta;parmesan;stilton cheese;bryndza cheese;cream cheese;gouda cheese;emmentaler cheese;parmesan cheese;shredded monterey jack cheese;gruyere cheese;farmers cheese;cottage cheese;shredded mexican cheese;swiss cheese;mature cheddar;gruyère;cubed feta cheese;monterey jack cheese;colby jack cheese;västerbottensost cheese;panquehue cheese;cheese curds;pecorino;parmigiano-reggiano;gruyere;liquid cheese;queso fresco;manchego;paneer|kaas|melk|
almond milk|amandeldrink|amandel|soja,erwt
soya milk|sojadrink|soja|
vegetable millk|plantaardige drink||soja,erwt,amandel,gluten
ice cream|roomijs|melk|ei,soja,johannes,guar
egg;eggs;egg yolks;egg white;free-range eggs, beaten;free-range egg, beaten;egg wash|ei|ei|
flax eggs|lijnzaad met water||
mayonnaise;smoky aïoli|mayonaise|ei,mosterd|melk,soja,knoflook
meringue nests|schuimgebak|ei|melk
custard;custard powder|custard|melk|ei,mais,gluten,tarwe
plain flour;flour;all purpose flour;self-raising flour;white flour;wheat flour;strong white bread flour;strong white flour;bread flour;farine;whole wheat;strong wholemeal flour|tarwebloem|@tarwe|lupine,soja
semolina;semolina flour|griesmeel|@tarwe|
bulgur wheat;freekeh|bulgur|@tarwe|
couscous|couscous|@tarwe|
rye grain;rye flour;rye|rogge|gluten|tarwe
porridge oats;rolled oats;oats;ground oats;oatmeal|havermout|gluten|tarwe
mixed grain|gemengde granen|@tarwe|mais,boekweit
buckwheat;buckwheat flour|boekweit|boekweit|gluten
quinoa|quinoa||
rice flour;sticky rice flour|rijstmeel||
tempura flour|tempurameel|@tarwe|ei,mais
almond flour;ground almonds;almonds;flaked almonds|amandel|amandel|
almond extract;almond essence|amandelessence|amandel|
almond paste;marzipan|amandelspijs|amandel|ei
chickpea flour|kikkererwtenmeel|kikkererwt|
cassava;cassaba;yuca;raw yucca;cassava flour;casabe;tapioca|cassave||
cornstarch;corn flour|maizena|mais|gluten
potato starch|aardappelzetmeel|aardappel|
starch|zetmeel|@tarwe,mais,aardappel|
cornmeal;fine yellow cornmeal;white cornmeal;yellow masarepa;grits;dried white corn;sweetcorn;corn on the cob|mais|mais|
creamed corn|maisroom uit blik|mais,melk|
corn arepa filled with mozarella cheese|maisbroodje met kaas|mais,melk|
corn tortillas;hard taco shells|maistortilla|mais|gluten,tarwe,melk,soja,guar
flour tortilla;tortillas|tortilla|@tarwe,mais|@brood,guar
baking powder|bakpoeder||gluten,tarwe,mais
bicarbonate of soda;cream of tartar|zuiveringszout||
yeast;instant yeast;fast action yeast|gist||gluten
breadcrumbs;bread;white bread;crusty bread;baguette;rye bread;stale bread;wholegrain bread;toast;ciabatta;bread rolls;bun;cuban bread;english muffins;pita bread;naan bread;white bread mix|brood|@tarwe|@brood
sesame seed burger buns|hamburgerbroodje met sesam|@tarwe,sesam|melk,soja,erwt,bonen,lupine,ei
puff pastry;filo pastry;phyllo dough;shortcrust pastry;ready rolled shortcrust pastry;knafeh|deeg|@tarwe,melk|@deeg
egg roll wrappers;wonton skin;egg rolls|loempiavellen|@tarwe,ei|soja
rice paper sheets|rijstpapier||
rice flour pancakes|rijstpannenkoekjes||gluten,ei
digestive biscuits;graham cracker crumbs;maria cookies;pretzels|koekjes|@tarwe|melk,soja,ei,lupine
oreo cream biscuits|chocoladekoekjes met vulling|@tarwe,soja,melk|
peanut cookies|pindakoekjes|pinda,@tarwe|melk,ei,soja
rice krispies|gepofte rijst|gluten|melk,soja
grape nut cereal|ontbijtgranen|@tarwe|soja,melk
christmas pudding;mincemeat|kerstpudding of vruchtenvulling|druif,@tarwe|melk,ei,amandel,sulfiet,citrus,appel
rice;basmati rice;jasmine rice;paella rice;sushi rice;brown rice;glutinous rice;dessert rice|rijst||
rice noodles;flat rice noodles;rice stick noodles;vermicelli rice noodles;brown rice noodle;rice vermicelli|rijstnoedels||gluten
noodles;udon noodles;sevaiiya|noedels|@tarwe|ei,soja
egg noodles|eiernoedels|@tarwe,ei|
macaroni;linguine pasta;bowtie pasta;fettuccine;lasagne sheets;farfalle;spaghetti;rigatoni;vermicelli pasta;penne rigate;paccheri pasta|pasta|@tarwe|ei,soja
potatoes;baby new potatoes;red potatoes;new potatoes;russet potato;small potatoes;floury potatoes;charlotte potatoes;jersey royal potatoes|aardappel|aardappel|
sweet potatoes|zoete aardappel|aardappel|
fries|friet|aardappel|soja,melk,gluten,tarwe
taro;yautia;white yam;jerusalem artichokes;breadfruit;water chestnut;bamboo shoot;palm hearts|knolgroente||
plantain;banana;cocoy banana|banaan|banaan|
fried ripe bananas|gebakken banaan|banaan|soja
banana leaves|bananenblad|banaan|
garlic;garlic clove;minced garlic;garlic bulb;garlic granules;garlic powder;wild garlic leaves;pickled garlics|knoflook|knoflook|
ginger garlic paste|gember-knoflookpasta|knoflook|sulfiet
garlic sauce|knoflooksaus|knoflook,ei,mosterd|melk,soja
onion;onions;red onions;spring onions;scallions;shallots;challots;leek;chives;chopped onion;chopped chive;ground onion;onion salt|ui|ui|
pickled scallion heads;pickled scallion head brine|ingelegde bosui|ui|sulfiet
tomato;tomatoes;plum tomatoes;tinned tomatos;cherry tomatoes;beef tomatoes;chopped tomatoes;grape tomatoes;baby plum tomatoes;canned tomatoes;vine tomatoes;diced tomatoes;sun-dried tomatoes;tomato puree;tomato purée;passata|tomaat|tomaat|sulfiet
tomato ketchup;tomato sauce|tomatensaus|tomaat|@saus
salsa;pico de gallo sauce;green salsa|salsa|tomaat,ui,paprika|knoflook,citrus,gluten
carrots;carrot|wortel|wortel|
celery;celeriac;celery salt|selderij|selderij|
paprika;smoked paprika;sweet smoked paprika;smoky paprika;hot smoked paprika;red pepper;green pepper;yellow pepper;mixed peppers;romano pepper;sweet red peppers;roasted pepper;sweet peppadew peppers;padron peppers;banana pepper;red chilli;green chilli;chilli;chilli powder;chili powder;red chilli powder;hot chilli powder;chilli flakes;red chilli flakes;red pepper flakes;cayenne pepper;jalapeno;habanero pepper;scotch bonnet;birds-eye chillies;ancho chillies;dried chillies;dried red chillies;pul biber|paprika of chilipeper|paprika|
red pepper paste;red pepper sauce;tabasco sauce;tobasco sauce;hotsauce;chilli sauce;sweet chilli sauce;sriracha;harissa spice|pittige saus|paprika|@saus,sulfiet
thai chilli jam|thaise chilipasta|paprika,schaaldier,ui,knoflook|soja,vis
chilli bean paste;doubanjiang|chilibonenpasta|bonen,soja,paprika,@tarwe|
gochujang|gochujang|soja,paprika|@tarwe
cucumber;dill pickles|komkommer of augurk|komkommer|mosterd,sulfiet
pickle juice|augurkennat|komkommer|mosterd,sulfiet
courgettes;zucchini;pumpkin;pumpkin puree;squash;zapallo squash;butternut squash|pompoen of courgette|pompoen|
aubergine;baby aubergine;egg plants|aubergine|aubergine|
spinach|spinazie|spinazie|
callaloo;morning glory;mulukhiyah|bladgroente|spinazie|
cabbage;red cabbage;savoy cabbage;white cabbage;cabbage leaves;kale;napa cabbage;hispi (sweetheart) cabbage;chinese cabbage;chinese leaf;chinese broccoli;broccoli;purple sprouting broccoli;pak choi;baby pak koi;bok choi|kool|kool|
sauerkraut;white sauerkraut|zuurkool|kool|sulfiet
swede;turnips;radish;daikon radish;rocket;horseradish|koolraap, radijs of rucola|kool|sulfiet
lettuce;iceberg lettuce;little gem lettuce;baby lettuce leaves|sla||
beetroot;cooked beetroot;beets|biet|biet|
asparagus;white asparagus|asperge|asperge|
fennel;fennel bulb;parsnips|venkel of pastinaak||
mushrooms;chestnut mushroom;shiitake mushrooms;wood ear mushrooms;wild mushrooms;oyster mushrooms|paddenstoelen|paddenstoel|
avocado|avocado|avocado|
black olives;green olives;pitted black olives|olijven||sulfiet
pimento stuffed olives|olijven met paprika|paprika|sulfiet,vis
capers|kappertjes||sulfiet
rhubarb;sorrel jam;dried sorrel|rabarber of zuring||
vegetables;stir-fry vegetables;raw vegetables;roasted vegetables|gemengde groente|erwt,bonen,mais,wortel,paprika,ui,kool,paddenstoel,pompoen,tomaat,selderij,aubergine|soja
pickled grape leaves;vine leaves|druivenblad|druif|sulfiet
peas;frozen peas;petit pois;sugar snap peas;snow peas|erwt|erwt|
yellow split peas|spliterwt|erwt|
black eyed peas|zwarteogenbonen|bonen,erwt|
black beans;dried white beans;butter beans;green beans;cannellini beans;kidney beans;borlotti beans;canned beans;refried beans;broad beans;dried white navy beans;mung bean paste;haricot beans;great northern beans;lima beans;runner beans;chinese long beans;pinto beans|bonen|bonen|
baked beans|bonen in tomatensaus|bonen,tomaat|gluten,tarwe,soja
bean sprouts;mung bean sprouts|taugé|bonen|soja
soya bean;tofu;silken tofu;marinated tofu;tempeh|soja|soja|gluten,tarwe
fermented black beans|gefermenteerde sojabonen|soja,bonen|@tarwe
chickpeas;can of chickpeas|kikkererwten|kikkererwt|
hummus|hummus|kikkererwt,sesam|knoflook,citrus,soja
falafel|falafel|kikkererwt,ui,knoflook|@tarwe,soja,bonen,sesam,ei
lentils;french lentils;brown lentils;green red lentils;toor dal|linzen|linzen|
peanuts;roasted peanut;unsalted peanuts|pinda|pinda|
peanut butter|pindakaas|pinda|soja,@noten
peanut brittle|pindakaramel|pinda|melk,soja
walnuts;ground walnuts|walnoot|walnoot|
pecan nuts|pecannoot|pecan|
cashew nuts;cashews|cashewnoot|cashew|
pistachio;ground pistachios;unsalted pistachio|pistache|pistache|
pistachio paste|pistachepasta|pistache|melk,soja,amandel
shelled hazelnuts;hazlenuts|hazelnoot|hazelnoot|
nougatine|nougatine|amandel,hazelnoot|melk,ei
pine nuts|pijnboompitten|pijnboompit|
chestnuts;cooked chestnut|tamme kastanje||
sesame seed|sesamzaad|sesam|
tahini;tahini paste|tahin|sesam|
chinese sesame sauce|sesamsaus|sesam|soja,pinda,@tarwe
poppy seeds;ground poppy seeds|maanzaad||
seeds|zaden|sesam|mosterd
desiccated coconut;coconut;coconut flakes;shredded coconut|kokos|kokos|sulfiet
coconut milk;coconut cream;unsweetened coconut milk|kokosmelk|kokos|guar,melk,sulfiet
chicken;chicken thighs;chicken legs;chicken breast;chicken breasts;chicken liver;chicken wings;chicken drumsticks;duck legs;turkey;turkey mince|kip of ander gevogelte|kip|melk,soja,erwt,gluten
turkey ham|kalkoenham|kip|@worst
beef;ground beef;mixed beef cuts;beef shin;beef brisket;beef tenderloin;beef fillet;minced beef;lean minced beef;lean minced steak;feather blade beef;beef flank steak;beef cutlet;veal;sirloin steak;sirloin steak tips;flank steak;chuck roast;fillet of steak;skirty steak;oxtail;hind shank|rundvlees|rund|@worst
corned beef|cornedbeef|rund|@worst
lamb;lamb mince;lamb loin chops;lamb shoulder;lamb leg;lamb kidney;lamb shanks;goat meat|lams- of geitenvlees|lam|
pork;ground pork;minced pork;pork belly slices;pork shoulder;pork shoulder steaks;pork back ribs;pork chops;pork knuckle;pork tenderloin;pigs trotters|varkensvlees|varken|@worst
bacon;bacon lardon;streaky bacon;ham;deli ham;parma ham;prosciutto;serrano ham;jamón ibérico;smoked ham|spek of ham|varken|@worst
sausages;german sausages;italian fennel sausages;kielbasa;polish kabanos;kabanos sausages;chorizo;sour pork sausage;black pudding;morcilla|worst|varken|@worst,paprika,ui,knoflook,rund
doner meat;shredded meat|vlees, soort onbekend|rund,lam,kip,varken|@worst,ui,knoflook
frogs legs|kikkerbillen||
fish fillet;salmon;white fish;white fish fillets;cod;tuna;hake;haddock;mackerel;herring;trout;rainbow trout;monkfish;sea bass fillets;red snapper;barramundi;pilchards;sardines|vis|vis|soja,melk
salt cod;codfish bulljaw;smoked salmon;hot smoked flaked salmon;smoked haddock;anchovy fillet|gezouten of gerookte vis|vis|
fish sauce;thai fish sauce;prahok|vissaus|vis|@tarwe,schaaldier
raw tiger prawns;raw king prawns;prawns;lobster;king prawns;shrimp;crab meay;jumbo shrimp;tiger prawns;raw frozen prawns;dried shrimp;shrimp paste|garnalen, krab of kreeft|schaaldier|sulfiet,vis
squid;baby squid;oysters;mussels;clams;conchs|schelpdieren of inktvis|weekdier|sulfiet
frozen seafood mix|zeevruchtenmix|schaaldier,weekdier,vis|sulfiet
oyster sauce|oestersaus|weekdier,soja,@tarwe|vis
chicken stock;chicken stock cube;chicken bouillon powder|kippenbouillon|kip,selderij,ui|@bouillon
beef stock;beef stock concentrate;beef stock cubes;unsalted beef stock;hot beef stock;beef gravy|runderbouillon|rund,selderij,ui|@bouillon
lamb stock|lamsbouillon|lam,selderij,ui|@bouillon
fish stock|visbouillon|vis,selderij,ui|@bouillon,schaaldier,weekdier
shrimp stock;seafood stock|schaaldierenbouillon|schaaldier,vis,selderij,ui|@bouillon,weekdier
vegetable stock;vegetable stock cube|groentebouillon|selderij,ui|@bouillon
bouillon cubes|bouillonblokje|selderij,ui,rund,kip|@bouillon
soy sauce;dark soy sauce|sojasaus|soja,@tarwe|
hoisin sauce|hoisinsaus|soja,@tarwe,knoflook,sesam|paprika,bonen
duck sauce;plum sauce|pruimensaus|pruim,abrikoos|soja,@tarwe,sulfiet,perzik,paprika
worcestershire sauce;salsa lizano|worcestersaus|vis,ui,knoflook,gluten|soja,tarwe,selderij,mosterd
barbeque sauce|barbecuesaus|tomaat,ui,knoflook|@saus,vis
enchilada sauce|enchiladasaus|tomaat,paprika,ui,knoflook|@saus
alinos sauce;chimichurri sauce|kruidensaus|knoflook,ui,paprika|@saus,sulfiet
vinaigrette dressing|vinaigrette|mosterd,druif|@saus,sulfiet
english mustard;mustard;dijon mustard;wholegrain mustard;mustard powder;ground mustard;mustard seeds|mosterd|mosterd|gluten,tarwe,sulfiet
red wine vinegar;white wine vinegar;vegan white wine vinegar;sherry vinegar;balsamic vinegar|wijnazijn|druif|sulfiet
apple cider vinegar;cider vinegar|appelazijn|appel|sulfiet
malt vinegar|moutazijn|gluten|sulfiet
vinegar;white vinegar|azijn||sulfiet,gluten
rice vinegar;seasoned rice vinegar|rijstazijn||gluten,tarwe
white wine;red wine;dry white wine;cooking wine;dry sherry;sherry;sweet sherry;brandy|wijn|druif|sulfiet,ei,melk
red wine jelly|wijngelei|druif|gelatine,sulfiet
rice wine;sake;mirin;shaoxing wine|rijstwijn||gluten,tarwe
beer;stout;dark beer|bier|gluten|tarwe
cider|cider|appel|sulfiet
dark rum|rum||
grand marnier|sinaasappellikeur|citrus,druif|
cafe la llave|koffie||
lemon;lemons;unwaxed lemon;lemon juice;lemon zest;lime;unwaxed lime;lime juice;orange;orange juice;orange zest;grapefruit;kaffir lime leaves;makrut lime leaves;lime leaves|citrusfruit|citrus|sulfiet
orange blossom water|oranjebloesemwater|citrus|
rose water|rozenwater||
candied peel;mixed peel|gekonfijte schil|citrus|sulfiet
braeburn apples;apples;bramley apples;cooking apples|appel|appel|
pears|peer|peer|
peaches;peach juice|perzik|perzik|
apricot;dried apricots|abrikoos|abrikoos|sulfiet
apricot jam|abrikozenjam|abrikoos|sulfiet,citrus
prunes|pruimen|pruim|sulfiet
plum jam|pruimenjam|pruim|sulfiet,citrus
raisins;sultanas;light raisins;currants|rozijnen|druif|sulfiet
dried fruit;fruit mix|gemengd gedroogd fruit|druif,abrikoos,pruim,appel,citrus|sulfiet
strawberries|aardbei|aardbei|
raspberries;blackberries|framboos of braam|framboos|
raspberry jam|frambozenjam|framboos|citrus,sulfiet
frozen mixed berries|gemengd bosfruit|aardbei,framboos,bosbes,kers,druif|
jam|jam|aardbei,framboos,abrikoos,kers,pruim|citrus,sulfiet
blueberries;cranberry;dried cranberries;saskatoon berries|bessen|bosbes|sulfiet
redcurrants;blackcurrant jam|aalbessen||citrus,sulfiet
juniper berries|jeneverbes||
cherry;dried cherries;glace cherry|kersen|kers|sulfiet
mango|mango|mango|
pineapple chunks;pineapple juice|ananas|ananas|
figs|vijg|vijg|sulfiet
pitted dates;medjool dates;stoned dates|dadels||sulfiet
pomegranate;passion fruit pulp;green papaya;longan;ackee|exotisch fruit||
tamarind paste;tamarind pulp;tamarind ball|tamarinde|bonen|
dark chocolate;plain chocolate;dark chocolate chips;chocolate chips|chocolade|soja|@choco
milk chocolate;white chocolate;white chocolate chips;mars bar|melkchocolade|melk,soja|@choco,ei
cocoa powder;unsweetened cocoa;cacao;cocoa|cacaopoeder||melk,soja
miniature marshmallows|marshmallows|gelatine|mais,gluten
turkish delight|turks fruit||gelatine,pistache,hazelnoot,mais
toffee popcorn|karamelpopcorn|mais,melk|soja
gelatine leafs;unflavoured gelatin|gelatine|gelatine|
pink food colouring;yellow food colouring|kleurstof||
ginger;ground ginger;ginger paste;galangal;galangal paste|gember||sulfiet
ginger cordial|gembersiroop||citrus,sulfiet
cinnamon;ground cinnamon;cinnamon stick|kaneel||
cumin;ground cumin;cumin seeds|komijn||@kruiden
coriander;cilantro;cilantro leaves;coriander leaves|verse koriander||
ground coriander;coriander seeds|korianderzaad||@kruiden
turmeric;ground turmeric;turmeric powder;saffron|kurkuma of saffraan||@kruiden
cardamom;ground cardomom;nutmeg;ground nutmeg;cloves;clove;ground clove;allspice;ground allspice;allspice berries;star anise;caraway seed;fennel seeds;sumac;ground mahleb;mixed spice|specerij||@kruiden
speculaas spice mix;gingerbread spice|speculaaskruiden||@kruiden,soja
achiote seeds;ground annatto;achiote paste|annatto||@saus
basil;basil leaves;fresh basil;thyme;fresh thyme;rosemary;oregano;dried oregano;parsley;freshly chopped parsley;chopped parsley;mint;dried mint;hot mint;dill;dried dill;sage;marjoram;tarragon leaves;bay leaf;bay leaves;dried leaves of summer savoury;summer savoury;lemongrass;lemongrass stalks;pandan leaves;bouquet garni;khus khus|kruiden||selderij
italian seasoning;seasoning;all-purpose seasoning;cajun;jerk;fajita seasoning;sazon;sazon goya with azafran|kruidenmix|paprika,ui,knoflook|@kruiden,melk,soja,tarwe
curry powder;jamaican curry powder;madras paste|kerrie|fenegriek,mosterd,paprika|@kruiden,knoflook,ui,erwt,linzen
fenugreek|fenegriek|fenegriek|
garam masala;biryani masala;kabse spice;ras el hanout;chinese five spice powder;five spice powder|specerijenmix||@kruiden,fenegriek,paprika,knoflook,ui
red curry paste;thai red curry paste;thai green curry paste;massaman curry paste;panang curry paste|thaise currypasta|paprika,ui,knoflook,schaaldier|vis,soja,pinda
`;

export const lijst = (s) => [...new Set((s || '').split(',').flatMap((x) => (GROEP[x.trim()] || x).split(',')).map((x) => x.trim()).filter(Boolean))];
/** Engelse naam (kleine letters) → { naam, bevat, check } */
export const VOEDSEL = new Map(tekst.trim().split('\n').flatMap((r) => {
  const [namen, naam, bevat, check] = r.split('|'), b = lijst(bevat), item = { naam, bevat: b, check: lijst(check).filter((x) => !b.includes(x)) };
  return namen.split(';').map((n) => [n.trim(), item]);
}));
