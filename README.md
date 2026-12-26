# Schakel

Een leerplatform waarmee je snapt hoe techniek werkt: hoe een computer rekent (van één lampje tot een eigen computer), hoe AI leert, hoe een netwerk werkt en hoe je een pc samenstelt, plus programmeren met de micro:bit, Pico en ESP32. Je probeert alles eerst op je scherm; waar het kan bouw je het daarna echt. Voor iedereen vanaf 8 jaar die zelf leert, thuis, in een club of op het werk, op een telefoon te volgen. Een organisatie kan Schakel voor haar medewerkers neerzetten; voortgang staat op het eigen toestel.

**Live:** https://renevanes.github.io/schakel/

**Status: versie 1 (sinds 20 december 2026).** Ruim 600 lessen in acht paden werken op het scherm en zijn allemaal nagelezen. De schakelingen zijn doorgerekend door automatische tests; nog geen enkele les is met echte onderdelen nagebouwd.

## Wat erin zit

- **Acht leerpaden**, elk met dezelfde opbouw: eerst een kort verhaal, dan de praktische introductie, dan hoofdstukken in **Kern** (telt voor je voortgang) en **Verdieping** (tot op Technisch niveau). De paden: Computer bouwen, Hoe AI werkt, Zelf apparaten maken (micro:bit, robotauto, Pico, ESP32), Hoe apparaten werken, Beveiliging, Netwerk en internet, Pc samenstellen en Ruimtevaart. Samen ruim 600 lessen.
- **Routes over paden heen**, zoals AI van chip tot chatbot, Datacenters en AI op het werk, in de maten Kennismaken, Volledig en Technisch. Een les heeft één thuis (een pad) en kan in meer routes voorkomen.
- **Een korte startpagina met drie ingangen**: onderwerpen, paden (met routes) en zoeken, plus de carrousel met vragen, Ga verder en de seinlamp om zelf te proberen. Alles wat je gedaan hebt staat op één plek: Mijn voortgang, met herhalen, de puzzel van de dag, Schakelstad en je bouwpas.
- **Elke les in vijf fasen**: Uitleg, Proberen, Bouwen (of Programmeren of Maken), Testen en Klaar. Een kort voorblad, uitlegschermen met een eigen tekening, proefjes op het scherm, vragen over de inhoud en op het eind drie kernpunten.
- **Drie niveaus per les**: Gewone woorden, Met vakwoorden en Technisch. Je wisselt per les, zonder leeftijden.
- **Uitleg bij alles**: elk begrip, vakwoord, elke afkorting en elke chip wordt uitgelegd vóór of bij het eerste gebruik en is aan te tikken. De begrippenlijst rekent Schakel uit de lessen zelf uit.
- **Een draaibaar prikbord in 3D** voor de bouwlessen, met nakijken per stap. Elke schakeling wordt nagerekend door de tests.
- **Bestellen**: kies lessen en krijg één bestellijst met aantallen, prijzen en links per winkel.
- **Herhalen en denkpuzzels**: korte herhaalvragen met gespreide herhaling, en een denkpuzzel per hoofdstuk.
- **Sam, het chatmaatje**, voorlezen, reacties per les (giscus, pas na een tik), een account om voortgang te bewaren (optioneel), en groepen via een link (zonder overzicht van anderen).
- **Vindbaar**: bij elke build een gewone pagina per pad, les, begrip en route, plus `sitemap.xml` (`src/vindbaar.ts`).
- **Te installeren en offline te gebruiken**, ook als Android-app. De site haalt niets op bij andere bedrijven, met twee vastgelegde uitzonderingen (zie AGENTS.md).
- **Nederlands en Engels**: alle lessen en schermen in twee talen.
- **Wat is er nieuw**: elke versie met zijn wijzigingen, ook in de app.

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
| `src/lessen/<pad>/<deel>/<les>.ts` | Elke les in één bestand: titel, doel, uitlegkaarten met drie niveaus, proefje, vragen en kernpunten, in het Nederlands en het Engels (`les()` in `src/lessen/les.ts`, uitleg in `docs/lesformaat.md`). Theoriemodules gebruiken `theorie()`, codelessen `codeles()` (in `src/lessen/maken/code-*`). `scripts/lijsten.mjs` maakt er bij install, dev, test en build de lijsten van (`*.gen.ts`, niet in git). |
| `src/lessen/computer/bouw/<les>.ts` | De geschreven bouwlessen, elk in één bestand: schakeling, stappen, uitleg, Engelse tekst en kernpunten (`bouwles()` in `src/lessen/bouwles.ts`). `nl-bouw.ts` en `en-bouw.ts` maken er de lessen van. |
| `src/content/rekenmachine.ts` | De lessen van de grote rekenmachine over meer borden, in beide talen, met de logica waartegen de bedrading wordt nagerekend. |
| `src/content/types.ts` | De vorm van de inhoud. |
| `src/content/en.ts` | De Engelse tekst van begrippen en onderdelen. |
| `src/content/en-ui.ts`, `src/i18n.ts` | De Engelse schermteksten en de taalkeuze. |
| `src/stage.ts` | De 3D-weergave (three.js). Wordt pas geladen als je een les opent. |
| `src/start.ts` | Het begin van de site: laadt bij Engels eerst het taalpakket (`src/content/en-pack.ts`, via `src/lang-pack.ts`) en start dan `main.ts`. Wie Nederlands gebruikt, downloadt de Engelse tekst niet. |
| `src/pakket.ts`, `src/pakket-start.ts` | Pakketten om zelf neer te zetten, zoals het organisatiepakket: de hele site in één map, zonder statistiek, reacties, chatmaatje, galerij, accounts, Google-login en winkellinks. `scripts/pakket.mjs` maakt de zip, `tests/pakket.test.ts` kijkt na dat er geen adres van buiten in staat. |
| `src/main.ts` | De lessen, het woordenboek en de navigatie. |
| `src/paths.ts` | De leerpaden, hun hoofdstukken (Kern en Verdieping), de routes en de status van een les. |
| `src/code.ts`, `src/code-core.ts` | De blokkeneditor, het bordje en de robotauto op het scherm, en de vertaling naar Python. |
| `src/content/code-lessen.ts`, `robot-lessen.ts`, `sensor-lessen.ts`, `pico-lessen.ts` | Zetten de codelessen uit `src/lessen/maken/code-*` per bordje op een rij. |
| `src/pages.ts` | Start, leerpad, bestellen, voortgang, meer, over en wat is er nieuw. |
| `src/order.ts` | Rekent de bestellijst uit voor een keuze van lessen. |
| `src/transfer.ts` | De overzetcode voor voortgang. |
| `src/bouwtest.ts` | De bouwtest voor testers. |
| `src/shared.ts` | Wat de schermen delen: inhoud, opslag en opmaak. |
| `vite.config.ts` | De build, met de stap die de site offline bruikbaar maakt. |
| `tests/` | De tests voor schakelingen, inhoud, bestellijst, overzetcode en versies. |
| `changelog.json`, `wijzigingen/` | De versies en de regels voor de volgende versie. |
| `versies/` | De versies van elke les en wat er veranderde; de workflow Publiceren werkt dit bij. |
| `docs/ontwerpregels.md` | De ontwerpregels, de vijf lesfasen en het onderzoek erachter. |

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
- De programmeerlessen zijn niet op een echte micro:bit, robotauto, Pico of ESP32 getest.
- De voeding heeft nog geen prijs in de bestellijst; die staat op de pagina van de winkel.
- Er zijn nog geen dozen te koop; bestellen gaat per onderdeel. Alleen DigiKey heeft een link die een heel mandje vult; bij de andere winkels opent de bestellijst elk onderdeel apart.
- De Engelse versie is een vertaling; ze is inhoudelijk nagelezen, maar niet door een moedertaalspreker. De winkels in de bestellijst zijn Nederlands, en de wijzigingsregels ook.
- Het 3D-deel is ongeveer 570 kB (143 kB gecomprimeerd) en laadt pas bij het openen van een les.

## Versies en wijzigingen

Elke wijziging die een gebruiker merkt krijgt een eigen bestand in `wijzigingen/`, met één Nederlandse regel per wijziging. Bij een push naar `main` doet de workflow Publiceren de rest: testen, het versienummer verhogen, de regels in `changelog.json` zetten, de tag `versie-<nummer>` en een release maken, en de site live zetten. `changelog.json` en het versienummer pas je dus nooit met de hand aan. De app laat dezelfde lijst zien onder Meer > Wat is er nieuw.

De afspraken voor wie aan de code werkt staan in [AGENTS.md](AGENTS.md).

## Live zetten

De workflow Publiceren zet elke push naar `main` op GitHub Pages. Pages staat aan via Settings > Pages > Source: GitHub Actions.

## Licentie

MIT. Zie [LICENSE](LICENSE).
