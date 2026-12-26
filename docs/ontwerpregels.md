# Ontwerpregels

Schakel moet makkelijk en leuk zijn zonder diepgang te verliezen. Deze acht regels volgen uit onderzoek naar hoe mensen leren en naar vergelijkbare producten. Toets elk nieuw scherm eraan.

1. **Eerst laten werken, dan uitleggen, dan benoemen.** Binnen een minuut brandt er een lampje op het scherm, zonder account en zonder aankoop. Het vakwoord komt als laatste.
2. **Begin bij wat je maakt.** Een les heet Het geheime slot, niet AND-poort.
3. **Eén ding per scherm.** Eén handeling per bouwstap, één gedachte per kaart.
4. **Drie lagen, één tik uit elkaar.** Doen, snappen, doorgronden. De eerste laag bevat geen formules. De derde bevat alles: pinbezetting, berekeningen, datasheet.
5. **Fouten kunnen geen kwaad en zijn op te lossen.** Eerst op het scherm. Bij het bouwen een hulp die één oorzaak tegelijk uitsluit.
6. **Het plezier zit in het ding zelf.** Geen versiering naast de bouwtekening, geen ranglijsten.
7. **Eén doos, één knop.** Bestellen per hoofdstuk; de losse lijst is voor wie zelf wil samenstellen.
8. **Een bouwdoos, geen laboratorium.** Licht en rustig. Chipnummers en symbolen pas in de tweede laag.

## De vijf fasen van een les

Uitleg, Proberen, Bouwen (of Programmeren of Maken), Testen en Klaar. Elke les, in elk pad, heeft deze vijf fasen. Uitleg vertelt eerst het verhaal en de theorie, stap voor stap met een voorbeeld en een tekening. Bij Proberen doe je het zelf op het scherm, één proef tegelijk. Daarna bouw of maak je het, je test of het werkt, en Klaar zet de drie kernpunten en de nieuwe begrippen op een rij. Vragen gaan altijd over de inhoud. Het vakwoord staat er tussen haakjes bij, en per les kies je Gewone woorden, Met vakwoorden of Technisch.

## Plaatjes die meegroeien met het niveau

De plaatjes volgen het niveau dat je het laatst koos (keuze Rene, 21 dec 2026). Het onderwerp en de opbouw blijven gelijk; alleen de toon wordt zakelijker. Wie nog geen niveau koos, ziet Helder. De stijl staat als `data-beeld` op de pagina (`src/beeld.ts`).

| Niveau | Beeldstijl | Regels |
| --- | --- | --- |
| Gewone woorden | Speels | Ronde vormen, dikke lijn, felle kleuren. Gezichtjes mogen. Geen tekst in het plaatje. |
| Met vakwoorden (en nog niets gekozen) | Helder | Echte verhoudingen, geen gezichtjes, inkt met één rustig accent. Hooguit twee korte labels in de gewone letter. |
| Technisch | Schema | Dunne lijn op ruitjespapier, één accentkleur. Onderdelen benoemd, met een getal of formule, in de monoletter. |

Start laat dit zien (keuze Rene, 26 dec 2026): boven de grote vraag staan drie knoppen, en bij elke vraag staat een kort antwoord per niveau (`src/content/startvragen-uitleg.ts`). Wie nog niets koos, ziet elke vraag vanzelf langs de drie niveaus lopen; daarna komt de volgende vraag. Een aangetikt niveau blijft staan en geldt voor heel Schakel. Scrol je voorbij de knoppen, dan staan ze in de kop, en die blijft op Start staan. Op de andere pagina's waar tekeningen met het niveau meegaan (Ontdekken, Lessen, Begrippen, Zoeken, en die van paden, routes, onderwerpen en vragen) staat de keuze altijd in de kop: breed als drie knoppen, smal als één knopje met een menu (`MET_NIVEAU` in `src/main.ts`). `tests/start-niveaus.test.ts` bewaakt dit.

Welke plaatjes hoe meegaan:

- De vragen op Start hebben drie getekende versies (`start-art.ts`, `start-art-helder.ts`, `start-art-schema.ts`).
- De plaatjes van paden en routes zijn al getekend zoals Helder het vraagt; Speels toont ze ook. Technisch heeft per pad en route een eigen schema (`path-art-schema.ts`).
- De zes ingangen van Alles over AI hebben een eigen plaatje in Speels en Helder (`ai-ingang-art.ts`); Technisch toont het schema van het pad. Op een telefoon vallen de zijkanten weg, dus het hoofdonderwerp staat in het midden. De padkaarten en padpagina's van de AI-paden gebruiken dezelfde tekeningen.
- De tekeningen in lessen en bij begrippen gaan mee via de opmaak (`term-art.css`): Speels maakt de lijnen dikker, Schema zet ze dun op ruitjespapier. Kleuren en betekenis blijven gelijk.

Tekst in een plaatje is minstens 7 eenheden hoog (op een tekening van 200 breed), staat in `t('…')` en heeft een Engelse vertaling. Is het plaatje zo klein dat tekst niet te lezen is, dan verbergt de opmaak de tekst. `tests/beeldstijl.test.ts` bewaakt dit.

## Waar dit op rust

- Gewone taal vóór vaktaal: [What Works Clearinghouse over Brown en Ryoo (2008)](https://ies.ed.gov/ncee/WWC/Docs/QuickReview/teachscience_120408.pdf)
- Van tastbaar naar symbool: [Fyfe en Nathan (2018)](https://scholarworks.iu.edu/dspace/items/f1ea5994-0d9f-4215-abec-152a03149277)
- Simuleren helpt ook bij echt bouwen: [Finkelstein e.a. (2005)](https://spot.colorado.edu/~finkelsn/cck_abst.html)
- Bouwtekeningen per handeling: [Heiser e.a. (2004)](https://graphics.stanford.edu/papers/assembly_instructions_study/)
- Kleine stukken, niets overbodigs: [Mayers principes](https://medicine.nus.edu.sg/medixperience/scholarly-article/mayers-12-principles-of-multimedia-instruction/)
- Leuk mag, afleiding niet: [Sundar en Adesope (2020)](https://news.wsu.edu/2020/03/19/seductive-details-inhibit-learning/)
- Spelelementen en verhaal: [Sailer en Homner](https://gamification-research.org/2019/08/does-gamification-of-learning-work/)
- Hulp moet meegroeien: [Kalyuga, expertise-omkeereffect](https://my.chartered.college/impact_article/expertise-reversal-effect-and-its-instructional-implications/)
- De uitstraling bepaalt wie blijft: [Cheryan e.a. (2009)](https://pubmed.ncbi.nlm.nih.gov/19968418/)
- Lage drempel, brede muren: [Resnick en Silverman (2005)](https://www-prod.media.mit.edu/publications/some-reflections-on-designing-construction-kits-for-kids-2/)

Het onderzoek geeft de richting, niet de zekerheid. De studies over simuleren en uitstraling gingen over studenten, niet over kinderen van acht. Test daarom met echte gebruikers voordat een keuze vaststaat.
