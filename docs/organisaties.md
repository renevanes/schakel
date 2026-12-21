# Eigen lessen voor organisaties

Een organisatie kan Schakel neerzetten met haar eigen lessen en haar eigen indeling: hoofdstukken met lessen over het eigen werk, door elkaar met lessen van Schakel zelf. Alles staat in één map, `organisatie/`, in gewone tekstbestanden (Markdown). Programmeren is niet nodig.

Schakel kijkt de map na met dezelfde regels als zijn eigen lessen en bouwt er het organisatiepakket mee: de zip voor het intranet of een gedeelde schijf. De eigen inhoud komt alleen in dat pakket, nooit op de openbare site. Er komen geen accounts, geen beheerdersscherm en geen scores bij: de voortgang blijft in de browser van wie leert.

## Beginnen

```bash
npm run organisatie:nieuw        # zet het voorbeeld neer in organisatie/
npm run organisatie:controle     # kijkt organisatie/ na
npm run build:organisatie        # bouwt het pakket in dist-pakketten/
```

Of schrijf de lessen in de lesmaker in de browser (zie onder). Het voorbeeld staat in [`docs/organisatie-voorbeeld/`](organisatie-voorbeeld/): een werkplaats die niet bestaat, met twee hoofdstukken, drie eigen lessen in het Nederlands en Engels, en vier begrippen. De tests houden het voorbeeld foutloos, dus het is altijd een goed beginpunt.

## De map

```
organisatie/
  organisatie.md        naam, intro en de hoofdstukken
  organisatie.en.md     Engelse vertaling (mag ontbreken)
  begrippen.md          eigen vakwoorden met uitleg (mag ontbreken)
  begrippen.en.md
  lessen/
    onze-oven.md        één les per bestand; de bestandsnaam komt in het adres
    onze-oven.en.md     Engelse vertaling (mag ontbreken)
```

Een bestandsnaam heeft alleen kleine letters, cijfers en streepjes. Kies een naam die Schakel zelf niet gebruikt; de controle meldt het als dat toch zo is. Zet er bijvoorbeeld de naam van je organisatie voor: `werkplaats-onze-oven.md`.

## De indeling: organisatie.md

```markdown
# Inwerken in de werkplaats
Wat je hier leert, in een of twee zinnen.

## Meten en regelen
Vraag: Hoe weet een oven hoe warm hij moet worden?
Aan het eind: Je kunt uitleggen hoe de oven zijn temperatuur vasthoudt.
- les: verhaal-sensoren-meten
- eigen: werkplaats-de-oven-houdt-zijn-warmte
```

- `#` is de naam, de tekst eronder de intro.
- Elk `##` is een hoofdstuk, met 3 tot 8 lessen.
- `Vraag:` is de vraag die je na het hoofdstuk kunt beantwoorden. Hij gaat over de inhoud, niet over de lessen.
- `Aan het eind:` zegt rustig wat je dan begrijpt of kunt. Het is geen toets.
- `- les: <naam>` is een les van Schakel. De naam staat in het adres van de les, na `#`. Bij een tikfout stelt de controle de juiste naam voor.
- `- eigen: <bestandsnaam>` is een les uit `lessen/`, zonder `.md`.

In `organisatie.en.md` staan dezelfde kopjes in het Engels (`Question:`, `At the end:`), zonder de lijst met lessen.

## Een les

```markdown
# Hoe onze oven op temperatuur blijft
Doel: Je snapt waarom de oven vanzelf aan en uit gaat.
Je leert: hoe een thermostaat meet, vergelijkt en bijstuurt.

## Meten
Gewone tekst voor iedereen, minstens 150 tekens, met een voorbeeld.
### Met vakwoorden
Dezelfde uitleg met de vakwoorden erbij (mag ontbreken).
### Technisch
Voor wie het precies wil weten (mag ontbreken).

## Opdracht
Iets wat je op de werkplek of op papier doet.

## Vraag: Wat doet de thermostaat als de oven te heet wordt?
- Hij zet de verwarming harder
- [x] Hij zet de verwarming uit
- Hij draait de knop lager
- Hij doet niets
Waarom: Te warm betekent: verwarming uit tot het weer koeler is.

## Volgorde: Zet de stappen in de goede volgorde.
1. De sensor meet
2. De thermostaat vergelijkt
3. De verwarming gaat aan of uit
Waarom: Eerst meten, dan vergelijken, dan bijsturen.

## Kernpunten
- Een sensor meet hoe warm de oven is.
- De thermostaat vergelijkt die meting met de stand.
- Meten, vergelijken en bijsturen houdt de oven op temperatuur.
```

- Elk `##` kopje dat geen vaste naam heeft is een uitlegscherm. Zet ze allemaal bovenaan, drie tot vijf per les.
- De drie niveaus van Schakel heten Gewone woorden, Met vakwoorden en Technisch. Ontbreekt een niveau, dan ziet iedereen de gewone tekst.
- `## Opdracht` komt in plaats van het proefje op het scherm. Een eigen proefje kan een organisatie niet maken.
- Een meerkeuzevraag heeft vier antwoorden; `[x]` zet je voor het goede (bij meer goede: voor elk goed antwoord). Maak de foute antwoorden even lang en even geloofwaardig als het goede.
- Een volgordevraag (`## Volgorde:`) heeft minstens drie stappen, in de goede volgorde; Schakel husselt ze.
- Elke vraag heeft `Waarom:` met de uitleg die je na het antwoord ziet.
- Drie kernpunten, die je aan het eind van de les ziet.

In de Engelse vertaling heten de vaste kopjes `With technical words`, `Technical`, `Task`, `Question:`, `Order:`, `Key points`, en de regels `Goal:`, `You learn:` en `Why:`. De vertaling heeft precies dezelfde opbouw: evenveel uitlegschermen, vragen, antwoorden en kernpunten, met dezelfde goede antwoorden.

## Begrippen: begrippen.md

```markdown
## Thermostaat
Een regelaar die de temperatuur meet en de verwarming aan of uit zet.
```

Een begrip legt een woord uit dat in een eigen les voorkomt. In de les is het woord aan te tikken.

## De controle

`npm run organisatie:controle` meldt per bestand en per regel wat er mis is. Een **fout** houdt het bouwen tegen, bijvoorbeeld een vraag zonder goed antwoord, een les van Schakel die niet bestaat of een vraag over de les zelf ("Wat leer je in deze les?"). Een **let op** houdt niets tegen, maar maakt de les beter, bijvoorbeeld een kort uitlegscherm of een ontbrekende vertaling.

De controle zegt ook wanneer een les van Schakel na een nieuwe versie verhuisd of verdwenen is, zodat je eigen indeling blijft kloppen.

## De lesmaker

Wie liever niet met bestanden werkt, schrijft in de lesmaker (Meer › Lesmaker, adres `#lesmaker`). Hij gebruikt dezelfde tekst en dezelfde controle:

- Begin met het voorbeeld, begin leeg of open bestanden (losse `.md` of een zip).
- Elk bestand heeft een eigen scherm met de tekst en eronder wat er mis is, per regel. Een vertaling open je vanuit het Nederlandse bestand.
- Bekijk toont de indeling en de lessen precies zoals ze in het pakket komen (`#lesmaker-bekijk`).
- Alles blijft in de browser tot je Opslaan als zip kiest. Die zip pak je uit in `organisatie/`.

In de Android-app kan de lesmaker niets openen of opslaan; daar staat hij niet in Meer.

## In het pakket

Met een map `organisatie/` staat bovenaan Start een blok Voor jouw organisatie. Dat leidt naar `#organisatie`: de indeling met hoofdstukken, net als een route. Eigen lessen hebben het adres `#eigen-<bestandsnaam>` en gebruiken de lesspeler van Schakel: Uitleg, Opdracht, Vragen en Klaar met de kernpunten. Een les van Schakel die je vanuit de indeling opent, gaat met Volgende les verder in de indeling. Eigen begrippen zijn in de lessen aan te tikken.

## Zonder eigen computer

Maak op GitHub een kopie (fork) van Schakel, zet je map `organisatie/` erin (uploaden of bewerken in de browser) en start bij Actions de workflow **Organisatiepakket bouwen** met Run workflow. Die kijkt de lessen na en zet de zip bij de run klaar om te downloaden. Een nieuwe versie van Schakel haal je op met Sync fork; je map blijft dan staan, en de controle meldt het als een les van Schakel verhuisd is.

## In je leerplatform (SCORM)

Gebruikt je organisatie een leerplatform (LMS) zoals Moodle, Totara, TalentLMS of Docebo, bouw dan het SCORM-pakket:

```bash
npm run build:scorm                                  # alle routes, of je eigen hoofdstukken als er een map organisatie/ is
npm run build:scorm -- --routes=ai-op-het-werk,digitaal-veilig --maat=kort
```

De zip komt in `dist-pakketten/` en laad je als SCORM 1.2-pakket in het leerplatform. Elk eigen hoofdstuk, of elke gekozen route, is daar een eigen onderdeel. Bij een route kies jij de maat (`kort` = Kennismaken, `volledig`, `vak` = Technisch; standaard Volledig); wie leert ziet die keuze dan niet.

Schakel geeft het leerplatform alleen twee dingen door:

- **afgerond** zodra alle lessen van het onderdeel klaar zijn (anders: bezig);
- **tijd**: hoe lang het onderdeel open stond.

Nooit antwoorden, pogingen, voorspellingen of scores (`tests/scorm.test.ts` bewaakt dat). De voortgang per les blijft in de browser van wie leert. De workflow **Organisatiepakket bouwen** kan het SCORM-pakket ook maken: kies bij Run workflow de soort `scorm`.

## Wat er nog komt

cmi5 (de opvolger van SCORM) als een organisatie erom vraagt.
