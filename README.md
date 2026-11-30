# Schakel

Leer zelf een computer bouwen: van één lampje tot een rekenmachine, en later een complete 8-bit computer. Voor iedereen vanaf 8 jaar, op een telefoon te volgen.

**Status: prototype.** Dertien lessen werken. De schakelingen zijn doorgerekend door automatische tests, maar nog niet fysiek gebouwd.

## Wat erin zit

- **Dertien lessen in vier hoofdstukken**: Licht, Slimme schakelingen, Rekenmachine en Geheugen. Je maakt onder meer een seinlamp, een nachtlampje, een alarm, een geheim slot, een rekenmachine die optelt tot 30, een tikker en een geheugenvakje.
- **Uitleg bij alles**: elke les begint met wat je maakt, wat er gaat gebeuren, het bouwplan en wat je leert. Elke bouwstap zegt waarom hij nodig is en wat er gebeurt als je hem weglaat.
- **Elke les in zeven korte fasen**: doel, proberen op het scherm, voorspellen, bouwen, testen, snappen, verder. Het vakwoord komt pas na het snappen.
- **Een draaibaar prikbord in 3D.** Per bouwstap licht het nieuwe onderdeel op, de gaatjes zijn gemarkeerd en de rest van het bord is vervaagd. Bewegende lichtjes laten zien hoe de stroom loopt.
- **Hulp als het niet werkt**: vragen die elk één oorzaak uitsluiten.
- **Begrippen in lagen**: het gewone woord, de echte naam en de uitleg voor bouwers.
- **Onderdelen per hoofdstuk**, met bestellinks naar Nederlandse winkels.
- **Een bouwtest voor testers** (`#bouwtest`): per les een afvinklijst, wat er hoort te gebeuren, de uitslag en een verslag om te kopiëren.

## Starten

Node 22 of nieuwer.

```bash
npm install
npm run dev      # ontwikkelserver
npm test         # schakelingen en inhoud controleren
npm run build    # typecheck en productiebuild in dist/
```

## Opbouw

| Pad | Wat |
| --- | --- |
| `src/core.ts` | Het prikbord, de onderdelen, de simulatie, het stroompad en de controles. Geen DOM, geen 3D. |
| `src/content/nl.ts` | Alle Nederlandse inhoud: lessen, begrippen, onderdelen, hoofdstukken. |
| `src/content/nl-uitleg.ts` | De inleiding per les en het waarom per bouwstap. |
| `src/content/types.ts` | De vorm van de inhoud. Een vertaling is een tweede bestand met dezelfde vorm. |
| `src/stage.ts` | De 3D-weergave (three.js). Wordt pas geladen als je een les opent. |
| `src/main.ts` | De schermen en de lesfasen. |
| `tests/circuits.test.ts` | De tests. |
| `docs/ontwerpregels.md` | De acht ontwerpregels en het onderzoek erachter. |

Eén beschrijving van een schakeling voedt het 3D-beeld, de simulatie, het stroompad en de tests. Een fout kan zo niet op één plek goed staan en op een andere plek fout.

## Hoe een les wordt gecontroleerd

`npm test` controleert voor elke les en voor elke stand van de knoppen en draadjes:

- geen twee pootjes in hetzelfde gat, en niets buiten het bord;
- geen kortsluiting tussen plus en min;
- elke chip heeft voeding;
- bij lessen met chips: de lampjes die uit de bedrading volgen zijn dezelfde als die de les belooft, inclusief alle 256 sommen van de rekenmachine;
- bij lessen met geheugen: hetzelfde, maar dan voor een reeks standen achter elkaar, zodat ook het onthouden wordt nagerekend;
- waar de logica het niet kan zien: of de juiste weerstand, condensator of sensor tussen de juiste punten zit;
- elk brandend lampje heeft een gesloten kring van plus naar min;
- elke verwijzing naar een begrip of onderdeel bestaat.

De tests controleren ook zichzelf: een verkeerd gestoken draadje, een chip zonder voeding en een dubbel gebruikt gat moeten een fout geven.

## Bekende beperkingen

- De lessen zijn niet fysiek nagebouwd. Dat is de eerste stap vóór een publieke versie; de bouwtest in de app is daarvoor gemaakt.
- Van de tikker en het nachtlampje is alleen de bedrading gecontroleerd. Het tempo en de lichtgevoeligheid zijn berekend, niet gemeten.
- Ongebruikte ingangen van chips vastzetten staat alleen als tip in de verdieping, nog niet in de bouwstappen.
- De drukknop heeft nog geen gecontroleerde bestellink en de voeding nog geen prijs.
- De startdozen bestaan nog niet als product; bestellen gaat nu per onderdeel.
- Alleen Nederlands, geen accounts, nog niet offline te gebruiken.
- Het 3D-deel is ongeveer 570 kB (143 kB gecomprimeerd) en laadt pas bij het openen van een les.

## Live zetten

`.github/workflows/pages.yml` zet elke push naar `main` op GitHub Pages zodra de repository openbaar is. Zet het één keer aan via Settings > Pages > Source: GitHub Actions.

## Licentie

MIT. Zie [LICENSE](LICENSE).
