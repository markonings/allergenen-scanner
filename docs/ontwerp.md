# Ontwerp allergenenscanner

**Doel:** in de winkel een streepjescode scannen en zien of er iets in zit dat iemand niet mag hebben.
**Grens:** de app vervangt het etiket niet. Er is geen groen vinkje en ontbrekende gegevens zijn nooit goed nieuws.

## Oordeel (strengste wint)
| Niveau | Wanneer |
| --- | --- |
| Rood, niet geven | Gekozen allergeen in de ingrediënten of de allergenenlijst |
| Grijs, onbekend | Product niet gevonden, geen of onleesbare ingrediënten, of niets gekozen. Gevonden sporen worden wel genoemd |
| Oranje, let op | Sporen, twijfelgevallen (lecithine zonder bron, "plantaardig eiwit", guarpitmeel), allergeen alleen in de productnaam, of deels onleesbare lijst |
| Blauw, niets gevonden | Volledige lijst, geen treffer. Etiket blijft leidend |

Een netwerkfout is een foutmelding en nooit een oordeel.

Leesbaarheid van geplakte tekst: de app moet minstens de helft van de ingrediënten kennen, en minder dan een tiende mag uit een taal komen die hij niet leest. Anders is het oordeel "onbekend". De grens is gemeten op ruim 600 etiketten in tien talen. Uitzonderingen zoals amandelmelk gelden per regel, want "amandel" en "melk" onder elkaar zijn twee ingrediënten. Een afgebroken "cacao / boter" zonder koppelteken wordt daardoor onterecht rood; dat is de strenge kant.

## Instellingen
- 74 keuzes in inklapbare groepen; fruit, groente en vlees staan standaard op nee.
- Per allergeen: nee, niet zeker, ja. "Niet zeker" is net zo streng als "ja", maar staat erbij vermeld. Bij verwante stoffen (guar, johannesbrood) geeft "niet zeker" oranje en "ja" rood.
- Standaard: melk, soja en erwt op ja; andere peulvruchten en verwanten op niet zeker.
- Sporen: let op (standaard) of niet geven.
- Eigen woorden voor wat niet in de lijst staat. Alleen die letterlijke woorden worden gezocht.
- Opslag in de browser, dus per telefoon. Het scanscherm toont waarop gecontroleerd wordt.

## Aanpak
- Gekozen: statische webapp zonder build-stap, zoals Meet in the Middle.
- Afgevallen: native app (appwinkel en kosten) en alleen het allergenenveld van de database gebruiken (erwt en andere peulvruchten staan daar niet in).
- Woorden worden gezocht in Nederlands, Engels, Duits, Frans, Spaans en Italiaans, in alle beschikbare taalversies.
- Streepjescodes: zxing (lokaal meegeleverd), want iPhones hebben geen ingebouwde herkenning. Een code telt pas na twee gelijke lezingen.

## Bouwvolgorde
1. `src/rules.js` en `src/check.js`: woordenlijsten en oordeel, test eerst.
2. `src/settings.js`, `src/api.js`: opslag, controlecijfer en ophalen, test eerst.
3. Scherm, camera en vormgeving, getest in een browser met nagebootste camera.

## Databron
Open Food Facts is gekozen omdat die gratis en open is. GS1 Data Source en LEDA (Voedingscentrum) bevatten gegevens van fabrikanten, maar zijn niet vrij op te vragen. Google heeft geen bron met ingrediënten per streepjescode; een zoekresultaat kan een andere variant zijn. Daarom staat er een zoekknop en telt Google nooit mee in het oordeel.

Nummers die met 2, 02 of 04 beginnen deelt elke winkel zelf uit. Die zoekt de app niet op.

## Gerechten
Tabblad voor de horeca. De app herkent een ingetypt gerecht in een ingebouwde lijst (`src/dishes.js`) en rekent met aannames: wat zit er meestal in, wat soms.
- Rood: zit er meestal in. Oranje: kan erin zitten, of niet alles is herkend. Grijs: onbekend gerecht. Blauw heet hier "Niet verwacht" en vraagt altijd om navraag.
- Wat de gebruiker uittikt telt niet meer mee. Een vermoede tikfout wordt gemeld en geeft nooit blauw.
- Geen AI: die vraagt een server met sleutel, kost geld per vraag en kan elke keer iets anders antwoorden. De lijst is te controleren.
- De recepten zijn algemene kennis en niet door een kok of diëtist nagekeken.

## Zonder internet
De hele app staat op de telefoon. Productgegevens worden bewust niet bewaard: een oud recept zou dan actueel lijken. Een nieuwe versie wordt alleen compleet geïnstalleerd en gaat pas aan als er geen resultaat of camera open is.

## Metingen
Wie deze app gebruikt, zegt daarmee mogelijk iets over zijn gezondheid. Daarom telt de app alleen dát een onderdeel is gebruikt, na akkoord en zonder verdere gegevens. De CSP laat geen andere diensten toe dan Google Tag Manager en Google Analytics, dus een marketingpixel werkt hier niet. Plaats in de GTM-container geen eigen scripts: die kunnen bij de opgeslagen allergieën.

## Waarschuwing
De app is voor eigen gebruik, maar staat openbaar. Een nieuwe bezoeker moet daarom eerst de waarschuwing bevestigen en komt dan bij de instellingen uit. De belangrijkste reden is de beginstand: wie een andere allergie heeft en niets instelt, krijgt anders ten onrechte "Niets gevonden".

## Etiket, markering en overzetten
- Etiket: zelfde oordeel als bij een product, maar op ingevoerde tekst. Afgebroken woorden worden ook aan elkaar gelezen. Geen tekstherkenning in de app: telefoons kunnen zelf al tekst uit een foto kopiëren.
- Markering toont waar een woord staat. Het oordeel hangt er niet van af.
- Overzetten gaat met een tekstcode en niet met een link: een link opent op iPhone in Safari en niet in de app op het beginscherm. Een controlegetal weigert afgekapte codes.

## Kaart voor de keuken
- 31 talen met alle 74 allergenen, in de app zelf, dus ook offline. Bij elk allergeen staat klein de Nederlandse naam, zodat je kunt nagaan wat er staat.
- De namen zijn met AI vertaald en vergeleken met de meertalige ingrediëntenlijst van Open Food Facts. De zinnen zijn niet nagekeken. Dat staat ook onder de kaart.
- "Niet zeker" staat elke keer weer aan als je de kaart opent. Eigen ingrediënten kunnen niet worden vertaald; de app meldt dat.
- Overige talen gaan via Google Translate, alleen als je daar zelf op tikt.

## Product toevoegen
Een link naar het formulier van Open Food Facts, met de streepjescode ingevuld. De app stuurt zelf niets: dat zou een wachtwoord in de app vragen. Winkelcodes krijgen geen link, want die horen niet bij één product.

## Stap 1, startscherm en recepten
- De app begint met de allergieën. Pas na "Verder" komen het startscherm en de tabs. Daarna opent de app op het startscherm.
- Allergie of intolerantie: een schuif per gekozen allergeen, standaard allergie. Intolerantie maakt alleen sporen milder (nooit rood) en past de tekst op de keukenkaart aan. Een ingrediënt dat er echt in zit, blijft rood. "Melk" blijft ook lactosevrije melk afkeuren, want daar zit melkeiwit in.

## Recepten
- Nederlands komt van Lekkere Maaltijd, Engels van TheMealDB. Beide hebben een open API zonder sleutel die vanuit de browser werkt.
- Lekkere Maaltijd staat overnemen toe met bronvermelding en link. Er staat geen recepttekst in deze repo: de app haalt alles live op en linkt naar het origineel. Voor een app in een appstore vraagt TheMealDB een betaalde sleutel.
- Albert Heijn en Jumbo hebben geen openbare recepten-API en weren geautomatiseerd verkeer.
- Er wordt niet automatisch vertaald: een verkeerd vertaald ingrediënt is bij een allergie een risico. Per taal is er een bron in die taal.
- Geen bron geeft allergenen per ingrediënt. `src/foods.js` (Engels) en `src/eten.js` (Nederlands) koppelen elk ingrediënt aan wat er altijd in zit en wat erin kan zitten. Staat er een woord in een regel dat de app niet kent, dan valt het recept af.
- Ook de titel en de bereiding gaan door de scanner. Dat vangt recepten met een onvolledige ingrediëntenlijst.
- De app bewaart de recepten een week. Allergieën gaan niet naar de receptensites.
- "Mag wel / Niet zeker / Mag niet" in plaats van "Nee / Niet zeker / Ja": "ja" kon ook "ja, dat mag" betekenen.

## Vervangingen
- `src/swaps.js` is een vaste lijst, gemaakt met AI. Een optie die zelf iets bevat wat niet mag, wordt niet getoond.
- Hooguit drie verschillende ingrediënten per recept, en nooit als het allergeen in de naam van het gerecht staat.
- De app haalt de vervangen woorden uit de tekst en scant de rest opnieuw. Blijft er iets over, dan valt het recept af.

## Indeling en filters
- `src/filter.js` verbetert de rubrieken van de receptensites met titel en ingrediënten. Sauzen, dips en marinades staan in een map binnen Diner (`onder` in `MOMENTEN`). Drankjes en zoete recepten staan niet onder Diner.
- Vegetarisch: geen vlees, vis, bouillon van vlees of vis, of gelatine in ingrediënten, titel of bereiding. Vegan: ook geen melk, ei of honing. Het blijft een inschatting uit de ingrediënten.
- `src/keuken.js` bepaalt de keuken en het soort gerecht. De titel gaat voor het land dat de bron opgeeft.
- De filters staan los van de allergiecontrole. Ze maken de lijst alleen korter.

## Onbetrouwbare recepten
- MyCasa is als bron weggehaald. Onder veel titels stond dezelfde ingevulde tekst ("Spicy Hamburger" had de ingrediënten van een groenteschotel). Kopieën zijn te vinden, een verzonnen lijst die één keer voorkomt niet.
- Een recept valt af als de titel eten noemt dat niet in de ingrediënten staat (`src/kwaliteit.js`).
- Lekkere Maaltijd kent geen lunch of bakken. `deelIn` leidt dat af uit de titel. Maaltijden zonder recepten staan niet op het keuzescherm.

## Eigen recepten
- `src/eigen.js` bevat 40 recepten voor ontbijt, tussendoor en toetje, waar de bron er bijna geen heeft. Ze zijn door AI geschreven en niet nagekookt. Dat staat bij elk recept.
- Ze zijn vast, dus na te lezen, en gaan door dezelfde controle als de rest. Een test eist dat alle 40 zonder vervanging passen bij de standaardinstellingen.
- Lukt het ophalen van de andere recepten niet, dan toont de app de eigen recepten met een knop om het opnieuw te proberen.

## Vaste producten
- Bewaard worden naam, streepjescode, uitslag en een vingerafdruk van de gegevens. Ingrediënten niet: een oude lijst zou actueel lijken.
- Zijn de gegevens anders, dan blijft de melding staan tot de gebruiker "Ik heb het gelezen" kiest. Lukt het opzoeken niet, dan staat er "niet gecontroleerd" en nooit de oude uitslag.

## Terugroepacties
- Bron is nvwa.nl (tekst CC0, foto's niet). Er is geen feed en de site laat uitlezen vanuit de browser niet toe, dus een taak op GitHub leest de sitemap en de pagina's.
- Ongeveer een kwart van de voedselwaarschuwingen noemt geen streepjescode, waaronder veel van Albert Heijn. Daarom kijkt de app dan naar de naam ("mogelijk") en is er een doorzoekbare lijst.
- "Geen terugroepactie gevonden" staat klein en met voorbehoud. Een treffer maakt blauw oranje. Waarschuwingen ouder dan een jaar tellen bij een scan niet mee.

## Restaurantketens
Alleen links. Overgenomen allergenenlijsten verouderen en zouden betrouwbaarder lijken dan ze zijn.
