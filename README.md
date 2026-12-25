# Allergenenscanner

Webapp voor op je telefoon: scan een streepjescode en zie of er iets in zit dat niet mag. De app vervangt het etiket niet.

- **Oordeel:** niet geven (rood), let op (oranje), onbekend (grijs) of niets gevonden (blauw). Er is bewust geen groen vinkje.
- **Gerecht:** typ wat je in een restaurant wilt bestellen. De app doet een aanname over de ingrediënten en geeft een vraag voor de bediening.
- **Instellingen:** per allergeen nee, niet zeker of ja, plus sporen en eigen woorden. Ze staan alleen op je eigen telefoon.
- **Gegevens:** [Open Food Facts](https://world.openfoodfacts.org) (ODbL), ingevuld door vrijwilligers. Alleen het productnummer wordt verstuurd.
- **Geheimen:** geen. Er is geen sleutel of account nodig.

## Draaien

```bash
npm start   # http://localhost:8766
npm test
```

De camera werkt alleen via `localhost` of `https`.

## Structuur

- `src/rules.js`: woordenlijsten per allergeen
- `src/check.js`: het oordeel
- `src/dishes.js`, `src/dish.js`: gerechten met aannames, en het herkennen daarvan
- `src/settings.js`, `src/api.js`, `src/scan.js`, `src/app.js`: opslag, productdatabase, camera, scherm
- `vendor/zxing/`: [zxing-wasm](https://github.com/Sec-ant/zxing-wasm) 3.1.9 (MIT)
- `docs/ontwerp.md`: keuzes en grenzen

Lettertypen: Anybody en Hanken Grotesk (SIL Open Font License).
