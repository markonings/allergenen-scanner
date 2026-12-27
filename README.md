# Allergenenscanner

Webapp voor op je telefoon: scan een streepjescode en zie of er iets in zit dat niet mag. De app vervangt het etiket niet.

> **Waarschuwing.** Dit is een privéproject, niet gecontroleerd door een arts of diëtist. De gegevens en aannames kunnen fout of onvolledig zijn. Vertrouw er bij een allergie nooit alleen op: lees altijd het etiket en vraag het in een restaurant na. De beginstand is een voorbeeld en controleert niet op alle allergenen. Gebruik is op eigen risico; de maker is niet aansprakelijk voor schade door het gebruik, voor zover de wet dat toelaat.

- **Oordeel:** niet geven (rood), let op (oranje), onbekend (grijs) of niets gevonden (blauw). Er is bewust geen groen vinkje.
- **Product toevoegen:** staat een product of de ingrediëntenlijst niet in Open Food Facts, dan brengt de app je naar het formulier daar.
- **Eerst je allergieën:** kies wat niet mag, met per allergeen een schuif voor allergie of intolerantie. Daarna kies je: scannen of recepten zoeken.
- **Recepten:** ruim 450 Nederlandse recepten van [Lekkere Maaltijd](https://www.lekkeremaaltijd.nl) en 40 eigen recepten (door AI geschreven, `src/eigen.js`), of Engelse van [TheMealDB](https://www.themealdb.com), gefilterd op je keuzes. Zoek op naam of ingrediënt, of filter op eten (vegan, vegetarisch, kip, vlees, vis), keuken (bijvoorbeeld oosters), gerecht en tijd. Je kiest de taal in de instellingen. Maten zijn omgerekend naar gram, milliliter en °C. Eenmaal opgehaald werken ze ook zonder internet.
- **Vervangingen:** zit er iets in wat niet mag, dan geeft de app een vervanging die wel bij je keuzes past, tot drie ingrediënten per recept.
- **Etiket:** typ of plak de ingrediënten als een product niet in de database staat. Werkt ook zonder internet.
- **Gerecht:** typ wat je in een restaurant wilt bestellen. De app doet een aanname over de ingrediënten en geeft een vraag voor de bediening.
- **Vaste producten:** bewaar wat je vaak koopt (tot 60). De app zoekt ze opnieuw op en meldt als de gegevens of de uitslag zijn veranderd. De lijst staat alleen op je telefoon.
- **Terugroepacties:** voedselwaarschuwingen van de [NVWA](https://www.nvwa.nl/actueel/veiligheidswaarschuwingen) sinds juli 2026, in een lijst en bij elke scan. Een deel noemt geen streepjescode; dan kijkt de app of de naam erop lijkt.
- **Restaurantketens:** links naar de eigen allergenenpagina's (`src/ketens.js`).
- **Kaart voor de keuken:** je allergenen in 31 talen, om aan de bediening te laten zien. Werkt ook zonder internet. Vertaald met AI en niet nagekeken door moedertaalsprekers.
- **Instellingen:** per allergeen nee, niet zeker of ja, plus sporen en eigen woorden. Ze staan alleen op je eigen telefoon; met een code zet je ze over naar een andere.
- **Gegevens:** [Open Food Facts](https://world.openfoodfacts.org) (ODbL), ingevuld door vrijwilligers. Naar die database gaat alleen het productnummer.
- **Metingen:** alleen na akkoord, met Google Analytics (`G-5G71NJF93Y`, via `GTM-TDCP7X9Q`). De app telt `product_gecontroleerd`, `etiket_gecontroleerd`, `gerecht_bekeken`, `recept_bekeken` en `keukenkaart_geopend`. Allergieën, producten, gerechten, recepten en uitslagen gaan nooit mee; `tests/meten.test.js` bewaakt dat. Laat "Verbeterde meting" in GA4 uit: die stuurt aangeklikte links mee, en in de vertaallink van de kaart staan de allergenen. Het script staat in [markonings.github.io](https://github.com/markonings/markonings.github.io) (`meten.js`).
- **Geheimen:** geen. Er is geen sleutel of account nodig.

## Draaien

```bash
npm start   # http://localhost:8766
npm test
npm run browser   # browsertests; schermafbeeldingen komen in browsertests/uit
npm run nvwa      # haalt de terugroepacties op naar data/terugroep.json
npm run live      # telt de recepten op de live site
```

De camera werkt alleen via `localhost` of `https`.

## Zonder internet

De app zet zichzelf klaar voor offline gebruik (`sw.js`). Gerecht en Instellingen werken dan volledig; een product opzoeken niet. Draai `npm run sw` na elke wijziging en vóór het publiceren, anders krijgen telefoons de nieuwe versie niet. `npm test` controleert dit.

## Terugroepacties verversen

`.github/workflows/terugroep.yml` draait twee keer per dag, slaat nieuws op in `data/terugroep.json` en publiceert de site. Vindt de taak te weinig, dan mislukt hij en mailt GitHub de eigenaar. Is de lijst ouder dan een week, dan meldt de app dat terugroepacties niet zijn gecontroleerd.

## Structuur

- `src/rules.js`: woordenlijsten per allergeen
- `src/check.js`: het oordeel
- `src/dishes.js`, `src/dish.js`: gerechten met aannames, en het herkennen daarvan
- `src/cards.js`, `src/card.js`: vertalingen en opbouw van de kaart voor de keuken
- `src/recepten.js`, `src/foods.js`, `src/eten.js`, `src/metriek.js`, `src/filter.js`, `src/keuken.js`, `src/kwaliteit.js`, `src/recipe.js`, `src/swaps.js`: recepten ophalen, hun ingrediënten koppelen aan allergenen, het filter en de vervangingen
- `src/vast.js`, `src/terugroep.js`, `src/ketens.js`: vaste producten, terugroepacties en ketens
- `src/settings.js`, `src/api.js`, `src/scan.js`, `src/app.js`: opslag, productdatabase, camera, scherm
- `vendor/zxing/`: [zxing-wasm](https://github.com/Sec-ant/zxing-wasm) 3.1.9 (MIT)
- `browsertests/`: tests in een echte browser (Playwright). `producten.json` komt van Open Food Facts (ODbL)
- `docs/ontwerp.md`: keuzes en grenzen

Lettertypen: Anybody en Hanken Grotesk (SIL Open Font License).
