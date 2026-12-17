# Schakel

Een leerplatform waarmee je snapt hoe techniek werkt: hoe een computer rekent (van één lampje tot een eigen computer), hoe AI leert, hoe een netwerk werkt en hoe je een pc samenstelt, plus programmeren met de micro:bit, Pico en ESP32. Je probeert alles eerst op je scherm; waar het kan bouw je het daarna echt. Voor iedereen vanaf 8 jaar die zelf leert, thuis, in een club of op het werk, op een telefoon te volgen. Een organisatie kan Schakel voor haar medewerkers neerzetten; voortgang staat op het eigen toestel.

**Live:** https://renevanes.github.io/schakel/

**Status: bèta (0.x).** Ongeveer 370 lessen in tien paden werken op het scherm. De schakelingen zijn doorgerekend door automatische tests; nog geen enkele les is met echte onderdelen nagebouwd. Dat is geen voorwaarde voor versie 1.0.

## Wat erin zit

- **Een korte startpagina**: de carrousel met vragen, meteen daaronder de seinlamp om zelf te proberen, dan de paden en de uitdaging van de maand. Op een telefoon past alles in ongeveer drie schermen. De routes staan onder Lessen.
- **Tien leerpaden**: twee hoofdroutes, Computer bouwen en Hoe AI werkt, en daarnaast Netwerk en veiligheid, Pc samenstellen, Programmeren (micro:bit), Robots, Sensoren en slim huis, Pico op het prikbord, ESP32 en Hoe apparaten werken. Elk pad heeft een eigen pagina met voortgang.
- **Begin met een vraag** op Start is een carrousel met twaalf vragen, zonder kop of teller in beeld (voor een schermlezer heet hij Begin met een vraag), elk met een eigen tekening, het pad en de geschatte lesduur. Er staat één vraag tegelijk in beeld; na drie seconden komt vanzelf de volgende. De carrousel stopt bij aanraken, hover en toetsenbordfocus, en staat stil bij minder beweging. Blader met de pijl terug en vooruit onder de vraag, veeg, of gebruik de pijltjestoetsen. Een tik op de vraag opent de bijbehorende les.
- **Vindbaar**: bij elke build komt er een gewone pagina per pad, les en begrip (`les/`, `pad/`, `begrip/`, overzicht `lessen/`) plus `sitemap.xml`, zodat zoekmachines elke les vinden. Zie `src/vindbaar.ts`.
- **Computer bouwen in acht hoofdstukken**: Voor je begint, Licht, Slimme schakelingen, Rekenmachine, Geheugen, Computer, De grote rekenmachine en Eigen chips. Je leert eerst je spullen en het prikbord kennen. Daarna maak je onder meer een seinlamp, een nachtlampje, een alarm, een geheim slot, een rekenmachine die optelt tot 30, een tikker, een geheugenvakje, een register voor een heel getal en een rekenmachine die ook aftrekt.
- **Uitleg bij alles**: elke les begint met wat je maakt, wat er gaat gebeuren, het bouwplan en wat je leert. Elke bouwstap zegt waarom hij nodig is en wat er gebeurt als je hem weglaat.
- **Een doorlopende leerlijn onder Leren**: acht hoofdstukken van stroomkring tot programma, met drie niveaus, bronverwijzingen en teruglinks vanuit bestaande bouwopdrachten. Theorievoortgang staat los van afgeronde bouwlessen.
- **Elke les in zeven korte fasen**: doel, proberen op het scherm, voorspellen, bouwen, testen, snappen, verder. Het vakwoord komt pas na het snappen.
- **Tekeningen van de echte onderdelen**, zodat je ze herkent: in de les Je spullen, in de bestellijst en bij Leg dit klaar.
- **Een draaibaar prikbord in 3D.** Per bouwstap licht het nieuwe onderdeel op, de gaatjes zijn gemarkeerd en de rest van het bord is vervaagd. Bewegende lichtjes laten zien hoe de stroom loopt.
- **Bestellen**: kies één of meer lessen en krijg één bestellijst met aantallen, prijzen en links per winkel, om te kopiëren en te delen.
- **Mijn voortgang**: wat je gedaan hebt, badges en welke woorden je kent, op je eigen toestel. Met een overzetcode neem je het mee naar een ander toestel. Een Schakel-account voor ouders met kindcodes is gebouwd, maar staat nog uit (zie `docs/accounts.md`).
- **Samen maken**: een uitdaging per maand, een galerij met voorbeelden, delen via een link of QR-code en leren in een groep, zonder server.
- **Drie niveaus per les**: Gewone woorden, Met vakwoorden en Technisch. Je wisselt per les, zonder leeftijden.
- **Te installeren en offline te gebruiken**: na één bezoek werken de lessen zonder internet. De site haalt niets op bij andere bedrijven, behalve het reactievak als je daar zelf om vraagt.
- **Hulp als het niet werkt**: vragen die elk één oorzaak uitsluiten.
- **Begrippen in lagen**: het gewone woord, de echte naam en de uitleg voor bouwers.
- **Nederlands en Engels**: alle lessen en schermen in twee talen, met een knop om te wisselen. De taal volgt het toestel.
- **Reacties en ideeën**: per les en algemeen, via GitHub Discussions en giscus. Zie [CONTRIBUTING.md](CONTRIBUTING.md).
- **Wat is er nieuw**: elke versie met zijn wijzigingen, ook in de app.
- **Een bouwtest voor testers** (`#bouwtest`): per les een afvinklijst, wat er hoort te gebeuren, de uitslag en een verslag om te kopiëren.

## Starten

Node 22 of nieuwer.

```bash
npm install
npm run dev      # ontwikkelserver
npm test         # schakelingen en inhoud controleren
npm run build    # typecheck en productiebuild in dist/
npm run build:organisatie   # pakket voor organisaties: zip in dist-pakketten/ (src/pakket.ts)
```

## Opbouw

| Pad | Wat |
| --- | --- |
| `src/core.ts` | Het prikbord, de onderdelen, de simulatie, het stroompad en de controles. Geen DOM, geen 3D. |
| `src/content/nl.ts` | Alle Nederlandse inhoud: begrippen, onderdelen en hoofdstukken, en de lessen bij elkaar. |
| `src/content/nl-lessen-*.ts` | De Nederlandse bouwlessen met hun schakelingen, in drie delen. |
| `src/content/nl-uitleg.ts` | De inleiding per les en het waarom per bouwstap. |
| `src/content/rekenmachine.ts` | De lessen van de grote rekenmachine over meer borden, in beide talen, met de logica waartegen de bedrading wordt nagerekend. |
| `src/content/types.ts` | De vorm van de inhoud. |
| `src/content/en.ts`, `en-lessen-*.ts` | De Engelse tekst van lessen, begrippen en onderdelen. De schakelingen blijven uit `nl-lessen-*.ts` komen. |
| `src/content/en-ui.ts`, `src/i18n.ts` | De Engelse schermteksten en de taalkeuze. |
| `src/stage.ts` | De 3D-weergave (three.js). Wordt pas geladen als je een les opent. |
| `src/start.ts` | Het begin van de site: laadt bij Engels eerst het taalpakket (`src/content/en-pack.ts`, via `src/lang-pack.ts`) en start dan `main.ts`. Wie Nederlands gebruikt, downloadt de Engelse tekst niet. |
| `src/pakket.ts`, `src/pakket-start.ts` | Pakketten om zelf neer te zetten, zoals het organisatiepakket: de hele site in één map, zonder statistiek, reacties, chatmaatje, galerij, accounts, Google-login en winkellinks. `scripts/pakket.mjs` maakt de zip, `tests/pakket.test.ts` kijkt na dat er geen adres van buiten in staat. |
| `src/main.ts` | De lessen, het woordenboek en de navigatie. |
| `src/paths.ts` | De vijf leerpaden en de status van een les. |
| `src/code.ts`, `src/code-core.ts` | De blokkeneditor, het bordje en de robotauto op het scherm, en de vertaling naar Python. |
| `src/content/code-lessen.ts`, `robot-lessen.ts`, `sensor-lessen.ts`, `pico-lessen.ts` | De programmeerlessen per pad. |
| `src/pages.ts` | Start, leerpad, bestellen, voortgang, meer, over en wat is er nieuw. |
| `src/order.ts` | Rekent de bestellijst uit voor een keuze van lessen. |
| `src/transfer.ts` | De overzetcode voor voortgang. |
| `src/bouwtest.ts` | De bouwtest voor testers. |
| `src/shared.ts` | Wat de schermen delen: inhoud, opslag en opmaak. |
| `vite.config.ts` | De build, met de stap die de site offline bruikbaar maakt. |
| `tests/` | De tests voor schakelingen, inhoud, bestellijst, overzetcode en versies. |
| `changelog.json`, `wijzigingen/` | De versies en de regels voor de volgende versie. |
| `docs/ontwerpregels.md` | De acht ontwerpregels en het onderzoek erachter. |

Eén beschrijving van een schakeling voedt het 3D-beeld, de simulatie, het stroompad en de tests. Een fout kan zo niet op één plek goed staan en op een andere plek fout.

## Hoe een les wordt gecontroleerd

`npm test` controleert voor elke les en voor elke stand van de knoppen en draadjes:

- geen twee pootjes in hetzelfde gat, en niets buiten het bord;
- geen kortsluiting tussen plus en min;
- elke chip heeft voeding;
- bij lessen met chips: de lampjes die uit de bedrading volgen zijn dezelfde als die de les belooft, inclusief alle 256 sommen van de rekenmachine;
- bij lessen met geheugen: hetzelfde, maar dan voor een reeks standen achter elkaar, zodat ook het onthouden wordt nagerekend;
- bij lessen met meer dan twaalf ingangen, zoals Rekenen tot 255: een vaste lijst sommen (`cases`) met de randen, elk bit apart en sommen waarbij de één doorreist. Een aparte test rekent elk getal van 0 tot 255 na tegen 0, 1, 127 en 255;
- bij de lessen van de grote rekenmachine, die over meer borden lopen: een reeks drukken op de knoppen, waarbij de simulatie van de bedrading stap voor stap hetzelfde moet geven als de les belooft. Deze lessen staan in `src/content/rekenmachine.ts`, dat de gaatjes zelf kiest en de teksten per stap maakt;
- waar de logica het niet kan zien: of de juiste weerstand, condensator of sensor tussen de juiste punten zit;
- elk brandend lampje heeft een gesloten kring van plus naar min;
- elke verwijzing naar een begrip of onderdeel bestaat.

De tests controleren ook zichzelf: een verkeerd gestoken draadje, een chip zonder voeding en een dubbel gebruikt gat moeten een fout geven.

## Bekende beperkingen

- De lessen zijn nog niet fysiek nagebouwd, alleen op het scherm nagerekend. Met de bouwtest in de app (`#bouwtest`) kan iemand een les nabouwen en een verslag sturen.
- Van de tikker en het nachtlampje is alleen de bedrading gecontroleerd. Het tempo en de lichtgevoeligheid zijn berekend, niet gemeten.
- De les Jouw eerste programma gebruikt een prikbord van 60 rijen; volg de aparte materiaalkeuze in die bouwles.
- De les De computer op je scherm draait alleen op het scherm. Een bouwles voor een echte computer op het prikbord komt nog.
- De programmeerlessen zijn niet op een echte micro:bit, robotauto of Pico getest.
- De voeding heeft nog geen prijs in de bestellijst; die staat op de pagina van de winkel.
- Er zijn nog geen dozen te koop; bestellen gaat per onderdeel. De winkels hebben geen link die een heel mandje vult, dus de bestellijst opent elk onderdeel apart.
- De Engelse versie is een vertaling die niet door een moedertaalspreker is nagelezen. De winkels in de bestellijst zijn Nederlands, en de wijzigingsregels ook.
- Het 3D-deel is ongeveer 570 kB (143 kB gecomprimeerd) en laadt pas bij het openen van een les.

## Versies en wijzigingen

Elke wijziging die een gebruiker merkt krijgt een eigen bestand in `wijzigingen/`, met één Nederlandse regel per wijziging. Bij een push naar `main` doet de workflow Publiceren de rest: testen, het versienummer verhogen, de regels in `changelog.json` zetten, de tag `versie-<nummer>` en een release maken, en de site live zetten. `changelog.json` en het versienummer pas je dus nooit met de hand aan. De app laat dezelfde lijst zien onder Meer > Wat is er nieuw.

De afspraken voor wie aan de code werkt staan in [AGENTS.md](AGENTS.md).

## Live zetten

De workflow Publiceren zet elke push naar `main` op GitHub Pages. Pages staat aan via Settings > Pages > Source: GitHub Actions.

## Licentie

MIT. Zie [LICENSE](LICENSE).
