# Meedoen met Schakel

Fijn dat je wilt helpen. Schakel is een leerplatform waarmee je snapt hoe techniek werkt, voor iedereen vanaf 8 jaar.

## Reageren en ideeën delen

- **Bij een les**: open de les en tik op Reageer (in de rij icoontjes bovenin; op een telefoon achter ⋯). Elke les heeft een eigen gesprek.
- **Algemeen**: ga naar Meer en kies Reacties en ideeën. Daar kun je een idee, een vraag of een gevonden fout kwijt.
- Alle reacties staan in [GitHub Discussions](https://github.com/renevanes/schakel/discussions). Lezen kan iedereen; om te schrijven heb je een gratis GitHub-account nodig.
- Het reactievak komt van [giscus](https://giscus.app). Schakel laadt het pas als je op Toon reacties tikt, zodat er niets van buiten wordt opgehaald zolang je er niet om vraagt.
- In de Android-app kun je niet inloggen bij GitHub. Daar opent Reageer de pagina in je browser.
- Ben vriendelijk. Schakel wordt ook gebruikt door kinderen. Reacties die daar niet bij passen worden verwijderd.

## Een fout melden of iets voorstellen

- Kleine fout in een les, zoals een tikfout of een uitleg die niet klopt: reageer bij die les.
- Een groter idee of een nieuwe les: zet het bij Ideeën in Discussions.
- Een programma voor de galerij: gebruik het formulier onder [Issues](https://github.com/renevanes/schakel/issues/new/choose).

## Zelf aan de code werken

Lees eerst [AGENTS.md](AGENTS.md): daar staan de afspraken over taal, uitleg, schermen en tests. In het kort:

- Nederlands is de bron, Engels een vertaling (`src/content/en-ui.ts` voor schermtekst).
- Elke wijziging die een gebruiker merkt krijgt een regel in `wijzigingen/` (zie `wijzigingen/LEESMIJ.md`).
- `npm test` en `npm run build` moeten slagen.

## Voor beheerders: reacties aanzetten

Reageren werkt zodra deze drie dingen klaarstaan. Tot die tijd laat de site het knopje Reageer weg.

1. **Discussions aan**: Settings → General → Features → Discussions.
2. **giscus-app installeren** op deze repository: <https://github.com/apps/giscus>.
3. **Categorieën**: de site gebruikt voor lessen de categorie Reacties op lessen (soort Announcement) en anders Announcements; voor ideeën de categorie Ideeën en anders Ideas. Die laatste twee maakt GitHub zelf aan.

De workflow Publiceren zoekt bij elke publicatie de id's van die categorieën op (`vite.config.ts`, functie `giscus`). `giscus.json` zorgt dat het reactievak alleen op de eigen site werkt.

## Een les insturen

Wil je een les delen in de bibliotheek van Schakel? Zet hem in een eigen map in `bibliotheek/` en open een pull request. Hoe dat gaat staat in [docs/insturen.md](docs/insturen.md). Ingestuurde lessen staan onder CC BY-SA 4.0 (`bibliotheek/LICENTIE.md`).
