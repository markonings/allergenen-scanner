// Uit welke keuken komt een recept, en wat voor gerecht is het? De titel telt eerst: het land dat een receptensite opgeeft klopt niet altijd.
// Per keuken: id, naam, onder welke keuken, woorden in de titel, landen zoals de bronnen ze schrijven.
const KEUKEN = [
  ['oosters', 'Oosters', '', /oosters|aziatisch|\bwok|teriyaki|hoisin|gochujang|vietnam|\bpho\b|banh|goi cuon|nuoc cham|korea|kimchi|bibimbap|bulgogi|filipijn|\badobo\b|noedels|mihoen|mie\b|buns?\b.*bbq|bapao|loempia/, 'vietnam|korea|filip|cambod|aziat|singapore|tibet|laos'],
  ['indonesisch', 'Indonesisch', 'oosters', /indonesi|indische|\bnasi|\bbami|\brendang|\bsate|\bsaté|gado gado|sambal|sambel|\bajam|\bayam|\bbabi\b|\bsoto\b|atjar|\bbali\b|sayur|sajoer|ketjap|padang|madur|\bkalio|besengeh|\bopor|ikan/, 'indonesi|maleis|malays|chinees-indisch'],
  ['chinees', 'Chinees', 'oosters', /chinese|chinees|chow mein|\bjiaozi|kung pao|mapo|char siu|sichuan|szechuan|pekingeend|peking eend|tjap tjoy|foe yong|dan dan|dim sum|congee|babi pangang/, 'china|chinese|chinees'],
  ['japans', 'Japans', 'oosters', /japan|sushi|\bramen|teriyaki|yakitori|yakisoba|\budon|tempura|\bmiso\b|tonkatsu|katsu|gyoza|karaage|okonomiyaki|gyudon|\bpoke\b|kimbap|matcha/, 'japan'],
  ['thais', 'Thais', 'oosters', /\bthai|\btom (?:kha|yum)|\bpad (?:thai|kra|see|pak)|panang|massaman|som tam|khao|\blarb\b/, 'thai'],
  ['indiaas', 'Indiaas', '', /\bindian?\b|\bindiase?\b|tikka|masala|tandoor|vindaloo|\bkorma|\bnaan|biryani|\bchana|\bpaneer|\bdahl?\b|\bdal\b|butter chicken|samosa|\braita|\baloo|\blassi|madras|jalfrezi|rogan josh|sri lanka/, 'india|bangla|nepal|sri lanka|pakistan'],
  ['italiaans', 'Italiaans', '', /itali|\bpasta|spaghetti|tagliatelle|lasagne|lasagna|\bpenne|macaroni|ravioli|orecchiette|linguine|cannelloni|gnocchi|risotto|\bpizza|pesto|carbonara|bolognese|caprese|bruschetta|focaccia|tiramis|panna cotta|minestrone|saltimbocca|burrata|panini/, 'ital'],
  ['frans', 'Frans', '', /\bfrans|quiche|ratatouille|bourguignon|tarti?flette|\bcrepes?|\bbrulee|beurre blanc|nicoise|hollandaise|gratin|bouillabai|clafoutis|bearnaise|tarte tatin|flammkuchen|provenc/, 'frank|france|frans|french'],
  ['spaans', 'Spaans en Portugees', '', /spaans|\bpaella|gazpacho|patatas|al ajillo|\btapas|tortilla de patatas|\baioli|portuge|bacalhau|salmorejo/, 'spanje|spaans|spanish|spain|portug|andorra'],
  ['grieks', 'Grieks', '', /griek|\bgreek|\bgyros|tzatziki|moussaka|souvlaki|halloumi|spanakopita|avgolemono/, 'griek|greek|greece|cyprus|mediterr'],
  ['midden', 'Turks en Midden-Oosters', '', /\bturk|marokk|morocc|libane|tunes|perzi|arabi|couscous|tajine|tagine|shoarma|shawarma|falafel|hummus|humus|kofte|\bkofta|kebab|shakshu|chakchouka|baba ganoush|tabouleh|tahini?|harissa|lahmacun|baklava|zaatar|baharat|harira|muhammara/, 'turk|marok|morocc|liban|perzi|egypt|tunis|tunes|alger|afghan|oezbek|armeni|azerb|syri|saudi|midden|arab|israel|dubai'],
  ['mexicaans', 'Mexicaans en Zuid-Amerikaans', '', /mexica|\btacos?\b|burrito|enchilada|fajita|quesadilla|\bnachos?\b|guacamole|chili con carne|chil[ie] sin|tex.?mex|pico de gallo|chimichurri|empanada|\bperu|brazil|braziliaan|ceviche|argentij|chileen/, 'mexic|chil|brazi|argent|peru|venez|venuz|urugu|colomb|bolivia|ecuador|salvador|costa ri|hondur|nigara'],
  ['surinaams', 'Surinaams en Caribisch', '', /surina|\broti\b|antilli|carib|jamaic|\bjerk\b|\bpom\b|bakkeljauw|moksi|\bcuba/, 'surina|antil|carib|jamaic|baham|bermud|arub|cuba|domini|barbad|cayman|antig'],
  ['hollands', 'Hollands en Belgisch', '', /holland|stamppot|\bsnert\b|hachee|poffertjes|boerenkool|bitterbal|kroket|vlaams|belgisch|slavinken|kibbeling|kapsalon|frikandel|saucijzen/, 'nederland|hollands|netherl|belgi'],
  ['amerikaans', 'Amerikaans en Engels', '', /amerik|american|\bburgers?\b|hamburger|pulled pork|spareribs|mac and cheese|cajun|coleslaw|brownie|cheesecake|pancakes|caesar|philly|sloppy|engels|british|yorkshire/, 'verenigde|united|amerik|canad|engeland|\\buk\\b|brit|ierl|irish|austral'],
  ['europees', 'Overig Europees', '', /duits|oostenrijk|schnitzel|zweeds|\bpools|hongaar|goulash|russisch|pierogi|bosnisch|scandin/, 'duits|pool|polish|pools|hongaar|scand|zweed|noorw|norw|denem|finl|rusl|russia|oekra|ukrain|bosni|alban|croat|slovak|bulgar|bugar|zwits|oostenr|austria|eston|denmark|georg'],
  ['afrikaans', 'Afrikaans', '', /afrikaan|ethiopi|\binjera|jollof|ghane|bobotie|bunny chow|doro wo?a?t/, 'ghana|nigeria|ethiop|eritr|kenya|kenia|afrika|mali\\b|congo|djib|maurit|botswan|angola|ghan'],
].map(([id, naam, onder, titel, land]) => ({ id, naam, onder, titel, land: new RegExp(land) }));
export const KEUKENS = KEUKEN.map(({ id, naam, onder }) => ({ id, naam, onder }));

const plat = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '');
export function keukens(r) {
  const t = plat(r.naam), l = plat(r.land).trim();
  let uit = KEUKEN.filter((k) => k.titel.test(t));
  if (!uit.length && l) uit = KEUKEN.filter((k) => k.land.test(l));
  return [...new Set(uit.flatMap((k) => (k.onder ? [k.id, k.onder] : [k.id])))];
}

// Per soort gerecht: woorden in de titel, en ingrediënten die er ook op wijzen.
const GERECHT = [
  ['pasta', 'Pasta', /\bpasta|spaghetti|tagliatelle|lasagn|penne|macaroni|ravioli|orecchiette|linguine|cannelloni|\borzo|carbonara|tortellini/, ['pasta', 'gevulde pasta']],
  ['rijst', 'Rijst', /rijst|\brice\b|risotto|\bnasi|paella|biryani|\bpilav|\bpilaf|sushi|jambalaya|jollof/, ['rijst']],
  ['noedels', 'Noedels en mie', /noedel|noodle|\bbami|mihoen|\bmie\b|\bramen|\budon|chow mein|pad thai|yakisoba|\bpho\b/, ['noedels', 'eiernoedels', 'rijstnoedels', 'glasnoedels']],
  ['aardappel', 'Aardappel en stamppot', /aardappel|stamppot|krieltjes|friet|patatas|potato|kapsalon|gratin/, ['aardappel', 'friet', 'gnocchi']],
  ['curry', 'Curry en stoofpot', /curry|kerrie|stoof|stew|hachee|goulash|tajine|tagine|rendang|masala|korma|vindaloo|tikka|chili con|bourguignon|cocido|feijoada/, ['kerrie', 'thaise currypasta']],
  ['soep', 'Soep', /soep|soup|bouillon|broth|chowder|gazpacho|\bsnert|bouillabai|minestrone|harira|\bpho\b|\btom (?:kha|yum)|\bsoto\b|ramen/, []],
  ['salade', 'Salade en bowl', /salade|salad\b|\bsla\b|slaw|bowl|tabouleh|ceviche/, []],
  ['brood', 'Brood, wraps en burgers', /brood|sandwich|wraps?\b|burger|tacos?\b|burrito|tosti|panini|\bpita|toast|quesadilla|enchilada|fajita|shoarma|gyros|kebab|\bbuns?\b|banh mi|\broti\b/, ['maistortilla', 'tortilla', 'hamburgerbroodje met sesam']],
  ['pizza', 'Pizza en hartige taart', /pizza|quiche|flammkuchen|lahmacun|hartige taart|\bpide\b|empanada|\bpies?\b/, []],
  ['bbq', 'Barbecue en grill', /\bbbq|barbecue|barbeque|gegrild|grill|spies|kebab|souvlaki|yakitori|\bsat[eé]\b|spareribs/, []],
].map(([id, naam, titel, eten]) => ({ id, naam, titel, eten: new Set(eten) }));
export const GERECHTEN = GERECHT.map(({ id, naam }) => ({ id, naam }));
export function gerechten(r) {
  const t = plat(r.naam), n = r.ingredienten.flatMap((i) => i.delen.map((d) => d.naam));
  return GERECHT.filter((g) => g.titel.test(t) || n.some((x) => g.eten.has(x))).map((g) => g.id);
}
