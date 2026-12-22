# Werkafspraken voor Schakel

Schakel is een leerplatform waarmee je snapt hoe techniek werkt, voor iedereen vanaf 8 jaar: hoe een computer rekent, hoe AI leert, hoe een netwerk werkt en hoe je zelf iets maakt. Bouwen is een van de manieren, naast proberen op het scherm. De belofte bovenaan is "Snap hoe techniek werkt" (Rene, 15 dec 2026).
Deze afspraken gelden voor iedereen die aan de code werkt, ook voor agents.

## Taal

- Nederlands is de bron. Alles wat een gebruiker leest staat eerst in het Nederlands, in gewone woorden. Het vakwoord staat erbij tussen haakjes: stroomrem (weerstand).
- Engels is een vertaling eroverheen. Lesinhoud staat in `src/content/en*.ts`, schermteksten in `src/content/en-ui.ts`. Zet schermtekst in de code altijd in `t('…')` en voeg de Engelse tekst toe; de tests keuren een ontbrekende vertaling af.
- In het Engels heten de onderdelen: board (breadboard), light (LED), brake (resistor), button (switch), valve (transistor), block (chip), bucket (capacitor), gatekeeper (logic gate).
- Berichten aan Rene, commitberichten en wijzigingsregels zijn Nederlands.

## Versies en wijzigingen

- Elke wijziging die een gebruiker merkt krijgt een eigen bestand in `wijzigingen/`: één regel per wijziging, eindigend op een punt. Zie `wijzigingen/LEESMIJ.md`.
- Pas `changelog.json` en het versienummer in `package.json` nooit met de hand aan. De workflow Publiceren doet dat bij een push naar `main`: hij verhoogt het versienummer, zet de tag `versie-<nummer>`, maakt een release met de wijzigingen en zet de site live.
- Schakel is sinds 20 december 2026 versie 1 en heet geen bèta meer (keuze Rene). Een volgende hoofdversie komt alleen op keuze van Rene, via Run workflow met Hoofdversie omhoog.
- Controleer na een push of de run Publiceren geslaagd is en meld het nieuwe versienummer.

## Voor wie en hoe het eruitziet

- Schakel is voor iedereen die wil leren, vanaf 8 jaar. Schrijf niet kinderlijk en niet alleen voor kinderen. Zet nergens een leeftijd in beeld: niveaus heten Gewone woorden, Met vakwoorden en Technisch.
- Programmeren leren is geen hoofddoel. Het gaat om begrijpen hoe iets werkt; programmeren mag uiteindelijk de AI doen.
- Schakel is voor wie zelf leert, thuis, in een club en op het werk. Richt je niet op klassen of scholen: geen lesdoelen of kerndoelen, geen klaspakketten en geen functies voor leraren (Rene, 17 dec 2026).
- Organisaties zijn een doelgroep als zelf leren op het werk: de medewerker leert zelf, de organisatie zet Schakel neer. Er komen geen functies voor leraren of managers in Schakel zelf, geen eigen bedrijfsaccounts en geen beheerdersdashboard. Rapportage gaat alleen via het eigen leerplatform (LMS) van de organisatie, en alleen of een route afgerond is en hoeveel tijd eraan besteed is; nooit antwoorden, voorspellingen, pogingen of scores (René, 17 dec 2026).
- Elke pagina toont eerst een korte samenvatting. Meer lezen gaat met een tik naar een eigen scherm of tab. Geen lange pagina's en geen lijsten met openklapblokken; hooguit één klein uitklapblok voor bijzaken.
- Eén ding per scherm. Knoppen voor verder en terug staan op een vaste plek en verspringen niet met de inhoud.
- Een knop heeft een korte tekst: hooguit vier woorden, zoals Ga verder of Alle lessen. Een lesnaam, chipnaam of uitleg staat als gewone tekst boven de knop, niet erin. `tests/knoppen.test.ts` bewaakt dit.
- Knoppen krijgen waar het kan een icoon. Elk icoon zonder tekst legt zichzelf uit als je erop tikt (`tipAttrs` in `src/tips.ts`). Een icoon betekent iets: geen waarschuwingsvorm als het geen waarschuwing is.
- Gebruik eigen tekeningen en animaties (SVG, in de code), geen foto's of video's van buiten. Toon alleen iets als uitnodiging als het echt overtuigt.
- Alle paden hebben dezelfde opbouw: dezelfde padpagina, dezelfde lesfasen en dezelfde soort vragen. Alleen de inhoud verschilt. Nieuwe stof komt liever in een bestaand pad, als hoofdstuk in Kern of Verdieping, dan in een nieuw pad.
- Meerkeuzevragen gebruiken `answerButton` uit `src/icons.ts`.
- Vragen gaan altijd over de inhoud: hoe iets werkt, waarom, en voorbeelden. Nooit over de les, het pad of de lesstructuur zelf (geen "Wat leer je in les 8?", "Waarmee begin je in dit pad?" of de volgorde van de fasen). `tests/vragen-inhoud.test.ts` bewaakt dit voor alle lesvragen, theorievragen, oefeningen en leerdoelvragen, ook in het Engels.
- Een vraag is altijd herkenbaar: `mountQuestion` zet er het paarse label met het vraagicoon boven (Vraag 1 van 3), de fase heet Vragen en vóór de eerste vraag staat hoeveel vragen er komen.
- De ontwerpregels en het onderzoek erachter staan in `docs/ontwerpregels.md`.

## Uitleg

- Eerst het verhaal en de theorie, dan de praktijk. Begin bij wat je maakt of begrijpt, niet bij de spullen.
- Elk begrip, vakwoord, afkorting en chipnummer wordt uitgelegd vóór of bij het eerste gebruik en is aan te tikken. De tests in `tests/begrippen.test.ts` en `tests/vaktermen.test.ts` keuren een woord af dat te vroeg of zonder uitleg voorkomt.
- Elk begrip in de begrippenlijst staat in een les. Waar een begrip staat rekent Schakel uit de lessen zelf uit (`src/begrippen-plekken.ts`), dus de begrippenlijst verandert vanzelf mee met de lesinhoud. Verandert een les, kijk dan of het begrip nog in de les staat die het uitlegt; `tests/begrippen.test.ts` keurt een begrip af dat in geen enkele les meer staat. Wijs bij een nieuw begrip zonder bouwles de les aan in `TERM_LESSON` (`src/content/term-links.ts`) en zet het woord in de gewone tekst van die les.
- Noem een chip nooit kaal: altijd met wat hij doet, zoals "74HC86 · vier ANDERS-poorten".
- Poortnamen zijn Nederlands met de Engelse naam erbij: EN (AND), OF (OR), NIET (NOT), ANDERS (XOR), NEN (NAND), NOF (NOR).

## Kwaliteit

- Wie een fout vindt, herstelt hem niet alleen op die plek. Zoek dezelfde fout op de hele site en voeg waar het kan een test toe die hem voortaan tegenhoudt.
- Bekijk elke schermwijziging zelf op 320, 390, 820 en 1366 pixels breed (Playwright, taal nl-NL), ook in de lesmodus. Op een telefoon gaat het toetsenbord pas open als iemand zelf een invoerveld aantikt.
- "Alles nakijken" betekent de hele site: Start, padpagina's, lessen, Meer en Bestellen.

- Draai voor elke push `npm test` en `npm run build`. Beide moeten slagen.
- Elke schakeling wordt nagerekend door `checkCircuit` in `src/core.ts`. Een nieuwe les is pas klaar als hij daar zonder fouten doorheen komt en uitleg heeft bij het lesbegin en bij elke stap.
- Gebruik altijd de nieuwste versies van bibliotheken, tools en Actions. Dependabot stelt ze elke maandag voor; kleine updates merget de workflow Dependabot mergen zelf, een hoofdversie kijkt Claude na.
- Laden per pad: de kijklessen laden pas als je ze opent. Op Start, de padpagina's en in Lessen staat alleen hun lijst (`src/content/kijk-index.gen.ts`, met de lesgegevens verdeeld over `kijk-data-<n>.gen.ts` en de begrippen per les in `kijk-begrippen.gen.ts`). Deze lijsten staan niet in git: `scripts/lijsten.mjs` maakt ze uit de lessen bij `npm install`, `npm run dev`, `npm test`, `npm run typecheck` en `npm run build`, en alleen als er een bronbestand veranderd is (`npm run lijsten` doet het met de hand). Heb je de kaarten of vragen zelf nodig buiten de les, wacht dan op `loadKijk()` uit `src/paths.ts`. `tests/laden-per-pad.test.ts` keurt het af als de eerste keer openen toch lessen, kernpunten, denkpuzzels of de lestekeningen (`lesson-art*.ts`) laadt. De tekeningen komen via `loadLessonArt()` uit `src/item-art.ts`: een overzicht zet eerst een leeg vakje neer, een kijkles wacht erop via `kijk()` in `src/main.ts`. De bouwlessen laden ook pas als je ze opent: vooraf staat alleen hun lijst (`src/content/bouw-index.gen.ts`), en `nl.lessons` en `en.lessons` zijn tot dan hulzen met alleen nummer, naam, doel, hoofdstuk, duur en spullen (`src/content/bouw.ts`). Vraag je eerder iets anders van een bouwles op, dan geeft dat de fout Bouwles nog niet geladen. Wacht dan op `loadBouwLessen()` uit `src/shared.ts`; schermen die niet in `LICHT` in `src/main.ts` staan doen dat vanzelf. Het nummer van een bouwles (`id`, voor het adres `#les-N` en de voortgang) staat in het lesbestand zelf; een nieuwe les krijgt het eerste vrije nummer. De extra lesvragen, de theorie, de uitleg per les, de oefeningen en de begrippen per kijkles laden mee met de bouwlessen: `loadVragen()` in `src/vragen-laden.ts` en `loadLes()` in `src/les-laden.ts`. Gebruik ze in het hoofdbestand via `les()`, niet met een gewone import.
- `scripts/grootte.mjs` houdt een grootte-budget bij voor de gebouwde site. Tijdens de ontwikkeling meldt het alleen wat boven het budget komt en houdt het niets tegen (René, 17 dec 2026). Houd de site toch zo klein als het kan.
- Een bronbestand in `src/` is hooguit 150 kB. Wordt een lesbestand groter, zet de lessen dan per deel of hoofdstuk in een eigen map, zoals `src/content/apparaten/`. `tests/bestandsgrootte.test.ts` bewaakt dit; de lijst met oudere grote bestanden daarin wordt alleen korter.
- De site moet volledig werken op een telefoon, ook zonder internet. Haal niets op bij andere bedrijven: geen lettertypes, scripts of statistieken van buiten. Eén uitzondering: Cloudflare Web Analytics telt bezoeken zonder cookies (`src/statistiek.ts`). Het laadt alleen op de echte site en in de app, en niet als iemand bij Over Schakel kiest voor Tel mijn bezoeken niet mee of de browser vraagt niet te volgen. Tweede uitzondering: het reactievak van giscus (`src/reacties.ts`), en alleen na een tik op Toon reacties.

## Android-app

- De Android-app staat in `android/` en wordt door Publiceren gebouwd en uitgebracht in `app/`. Zie `android/LEESMIJ.md`.
- Pas `app/` en `NATIVE_LEVEL` nooit met de hand aan. Zet nooit onversleutelde sleutels in de repository.
- Test een wijziging in de site ook met de gedachte dat hij in een WebView draait: geen nieuwe vensters (`window.open`), geen pop-ups.

## Inhoud

- Indeling in drie lagen: pad, hoofdstuk, les (doorlichting 18 dec 2026). In een pad heten de groepen Kern (telt voor voortgang en stempel) en Verdieping (telt apart). Een hoofdstuk op Technisch niveau staat altijd bij Verdieping en heet naar zijn onderwerp, niet Vakroute. Het woord route is alleen voor routes over paden heen (`src/content/leerroutes.ts`); hun maten heten Kennismaken, Volledig en Technisch. Een hoofdstuk heeft 3 tot 8 lessen. `tests/structuur.test.ts` bewaakt dit; de lijsten met oudere uitzonderingen daarin worden alleen korter.
- Elk pad volgt dezelfde blauwdruk: eerst een kort verhaal (korte lessen zonder spullen, met een titel die zegt waar het over gaat, zoals Wat een computer doet), dan de praktische introductie (zoals Je spullen), dan de bouwhoofdstukken. Elk hoofdstuk heeft een leerdoelvraag en eindigt met iets dat daarna werkt of dat je dan begrijpt (`vragen` en `reis` in `src/content/pad-programma.ts`). Dat is geen doel op zich en nooit een toets: de padpagina noemt het rustig onder Aan het eind (Rene, 14 dec 2026). De padpagina toont het leerdoel en alle hoofdstukken (Kern, Verdieping, Oefenen) met hun mijlpaal. Op een breed scherm staan ze links en het gekozen hoofdstuk rechts, met leerdoelvraag, mijlpaal en al zijn lessen met plaatje; op een telefoon veeg je door de hoofdstukken en staat het gekozen hoofdstuk eronder (keuze Rene, 14 dec 2026). Het hoofdstuk heeft daarnaast een eigen scherm (`#pad-<pad>/<hoofdstuk>`).
- Een nieuw onderdeel wordt voorgesteld voordat een les het gebruikt: in Je spullen als het in de eerste hoofdstukken nodig is, anders bij Nieuwe spullen in dit hoofdstuk. Die lijst en Alle spullen voor dit pad (`#spullen-<pad>`) rekent Schakel zelf uit met `chapterKits` in `src/kits.ts`.
- Alle winkels, onderdelen en prijzen staan in één catalogus: `src/content/catalogus.json` (uitleg in `src/content/catalogus.ts`). Per onderdeel staan daar de naam, het merk, het typenummer en het aanbod per winkel, met link, bestelnummer, prijs inclusief btw en de datum `nagekeken`. De teksten over wat een onderdeel doet staan in `nl.ts` en `en.ts`.
- Winkellinks en prijzen zijn nagekeken. Zet bij elk aanbod dat je nakijkt de datum in `nagekeken`. De tests in `tests/catalogus.test.ts` bewaken de catalogus.
- De workflow Prijzen bijwerken haalt elke maandag de prijzen van DigiKey en TME op via hun koppeling. De andere winkels kijkt Claude wekelijks na. De Linkcontrole meldt links die niet werken en prijzen ouder dan 60 dagen.
- Eén lesformaat (plan Schakel 1.0, keuze Rene 19 dec 2026): een les staat in één bestand in `src/lessen/<pad>/<deel>/<les>.ts` met titel, doel, kaarten met niveaus, proefje, vragen en kernpunten (`les()` in `src/lessen/les.ts`). Ruimtevaart, Pc samenstellen, Netwerk en internet, Beveiliging, Hoe apparaten werken, Hoe AI werkt, de kijklessen van Computer bouwen en de kijklessen van Zelf apparaten maken de verhalen aan het begin van elk pad , de theoriemodules (`theorie()` in `src/lessen/theorie.ts`) , de codelessen (`codeles()` in `src/lessen/codeles.ts`, in `src/lessen/maken/code-*`) en de geschreven bouwlessen (`bouwles()` in `src/lessen/bouwles.ts`, in `src/lessen/computer/bouw`; de rekenmachine, de computer en de werkplaats rekenen hun lessen nog uit in `src/content`) zijn al omgezet; de rest volgt pad voor pad (`docs/lesformaat.md`). Pas een les aan in het formaat waarin hij staat. Bij een omzetting moet `scripts/lesafdruk.mjs` alles gelijk geven. Tot versie 1.0 komen er geen nieuwe paden of hoofdstukken bij.
- Bronvermelding (wens Rene, 22 dec 2026): alle bronnen staan in `src/content/bronnen.json`, en in `src/content/bronnen.ts` staat bij welk hoofdstuk en welke les ze horen. Elk hoofdstuk heeft er minstens twee. Noemt een les een onderzoek, een rapport of cijfers van een instantie, zet die bron dan bij die les. Controleer of het adres bestaat voordat je het toevoegt en zet de datum in `nagekeken`. Zeg nooit dat een les op een bron gebaseerd is als dat niet zo is: een bron is om na te kijken en verder te lezen. De index is `#bronnen`; `tests/bronnen.test.ts` bewaakt de lijst en de Linkcontrole meldt adressen die verdwenen zijn.
- Schrijf nergens dat een les echt gebouwd is als dat niet zo is.
- Organisaties zetten eigen lessen en een eigen indeling in een map `organisatie/` (Markdown) of schrijven ze in de Lesmaker (`#lesmaker`); zie `docs/organisaties.md`. Die map hoort niet in deze repository. Lezer, controle en schermen staan in `src/organisatie/`; de controle gebruikt dezelfde regels als de tests (`src/vragen-regels.ts`). Het voorbeeld in `docs/organisatie-voorbeeld/` blijft foutloos (`tests/organisatie.test.ts`). Voor hun leerplatform (LMS) is er het SCORM 1.2-pakket (`npm run build:scorm`, `src/scorm-core.ts`, `src/scorm.ts`): één onderdeel per eigen hoofdstuk of route, en het meldt alleen afgerond en tijd (`MAG_MELDEN`, `tests/scorm.test.ts`).
- Ingestuurde lessen voor de bibliotheek staan in `bibliotheek/<maker>/` (maker.md plus lessen in het Markdown-formaat van organisaties), onder CC BY-SA 4.0; zie `docs/insturen.md`. Ze komen binnen via een pull request of via de knop Insturen in de lesmaker (server `buddy/src/lessen.ts`, workflow Ingestuurde lessen die er een pull request van maakt). Lees elke ingestuurde les inhoudelijk na voordat je hem merget. `tests/bibliotheek-insturen.test.ts` houdt de map en het voorbeeld in `docs/bibliotheek-voorbeeld/` foutloos.
