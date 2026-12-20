# Een les insturen voor de bibliotheek

Iedereen kan een les insturen voor de bibliotheek van Schakel, bijvoorbeeld een organisatie die een les heeft geschreven voor haar eigen mensen en die met iedereen wil delen. Wij lezen elke les na. Na het nalezen staat hij op de site in de bibliotheek op Lessen, met jouw naam op het voorblad.

Er zijn twee wegen:

- **Met de knop Insturen in de lesmaker** (`#lesmaker`): de makkelijke weg, zonder GitHub. Je hebt alleen een Schakel-account nodig. Zie [Insturen vanuit de lesmaker](#insturen-vanuit-de-lesmaker).
- **Met een pull request op GitHub**: je zet zelf een map in `bibliotheek/`. Zie [Insturen via GitHub](#insturen-via-github).

Beide wegen komen uit op dezelfde map en dezelfde controle, en wij lezen alles na in een pull request.

## Wat je instuurt

Een eigen map `bibliotheek/<maker>/`, met een korte naam in kleine letters en streepjes, zoals `bakkerij-de-korst`:

```
bibliotheek/bakkerij-de-korst/
  maker.md
  lessen/bakkerij-de-korst-hoe-de-oven-warm-blijft.md
  lessen/bakkerij-de-korst-hoe-de-oven-warm-blijft.en.md   (mag, de Engelse vertaling)
  begrippen.md                                             (mag)
```

Elk lesbestand begint met de naam van je map. Zo heeft elke les in de bibliotheek een eigen naam.

### maker.md

```
# Bakkerij De Korst
Licentie: CC BY-SA 4.0

## bakkerij-de-korst-hoe-de-oven-warm-blijft
Onderwerp: energie
Beroep: installatie
Niveau: kern
Duur: 10
```

- De naam bovenaan staat op het voorblad van elke les: Gemaakt door Bakkerij De Korst.
- Licentie: altijd CC BY-SA 4.0 (zie `bibliotheek/LICENTIE.md`). Iedereen mag je les gebruiken en aanpassen, met jouw naam erbij.
- Per les een `##` kopje met de naam van het lesbestand, met daaronder waarop je de les vindt in de bibliotheek:
  - Onderwerp (verplicht, één of meer, met komma's): rekenen, ai, netwerk, software, apparaten, geschiedenis, data, natuurkunde, energie.
  - Beroep (mag): elektronica, installatie, ict, cyber, software, data-ai, energie, zorg, media, ruimtevaart.
  - Niveau: kennismaken, kern of verdieping.
  - Duur: hoeveel minuten de les ongeveer duurt, tussen 3 en 60.

### De lessen

Een les schrijf je in hetzelfde formaat als de eigen lessen van een organisatie: zie [Een les in docs/organisaties.md](organisaties.md#een-les). Kort: een titel, Doel:, uitlegschermen als `##` kopjes (elk minstens 150 tekens), een Opdracht, vragen over de inhoud en drie kernpunten. Een les in de lesmaker kun je ook downloaden en hier neerzetten.

Een compleet voorbeeld staat in [docs/bibliotheek-voorbeeld/](bibliotheek-voorbeeld/).

## Insturen vanuit de lesmaker

1. Schrijf je lessen in de lesmaker (`#lesmaker`) en tik op **Insturen**. De knop staat er als er minstens één eigen les is; in het organisatiepakket staat hij er niet, want dat praat met geen enkele server.
2. Schakel kijkt eerst je lessen na. Heeft een les nog fouten, dan zie je welke en herstel je ze in de lesmaker.
3. Zonder Schakel-account vraagt het scherm je in te loggen of een account te maken (zonder e-mailadres). Daarna kom je terug. Alleen wie het account beheert, kan insturen; een lid met een inlogcode niet.
4. Vul de naam van de maker in (die komt op het voorblad) en kies per les het onderwerp, eventueel een beroep, het niveau en de duur. Zet het vinkje: je hebt de lessen zelf geschreven of mag ze delen, en je geeft ze onder CC BY-SA 4.0.
5. Tik op **Insturen**. De lesmaker maakt zelf `maker.md`, geeft elke les het voorvoegsel `<maker>-` en neemt alleen je eigen lessen mee (met hun Engelse vertaling en `begrippen.md`), niet je indeling en niet de lessen van Schakel daarin. Vóór het versturen draait dezelfde controle als `npm test -- bibliotheek-insturen`.

Wat er daarna gebeurt:

- De server van Schakel (`buddy/src/lessen.ts`, de Worker van het chatmaatje) kijkt de vorm en de grootte na en bewaart de inzending met status *nieuw*. Hooguit 5 inzendingen per account per dag, 10 tegelijk wachtend, 20 lessen per inzending en 300.000 tekens samen. We bewaren geen e-mailadres of andere contactgegevens; wie zijn account weghaalt, haalt ook zijn inzendingen weg die nog niet in een pull request staan.
- Elke ochtend (en met Run workflow) haalt de workflow **Ingestuurde lessen** (`.github/workflows/inzendingen.yml`) de nieuwe inzendingen op met de beheersleutel. Per inzending zet hij de bestanden in `bibliotheek/<maker>/`, een regel in `wijzigingen/`, draait `npm test -- bibliotheek-insturen` en opent een pull request *Ingestuurde les: …* met de maker en de toestemming in de beschrijving. Faalt de controle, dan wordt het een concept. De status op de server wordt *pr*.
- Na het mergen wordt de status *gepubliceerd*, na het sluiten *afgewezen*. De workflow kijkt dat elke dag na.

Het beheer van de server heeft daarvoor `GET /beheer/lessen?status=nieuw` en `POST /beheer/lessen/<id>/status`, met dezelfde beheersleutel als de rest van het beheer.

## Insturen via GitHub

1. Maak een fork van de repository op GitHub en zet je map in `bibliotheek/`.
2. Kijk je lessen na met `npm test -- bibliotheek-insturen`. Een fout zegt in welk bestand en op welke regel iets mis is.
3. Open een pull request naar `main`. Zet erin wie je bent en waarvoor je de les hebt geschreven.

## Wat wij nalezen

De controle kijkt de vorm na. Wij lezen daarnaast of de les klopt, in gewone woorden uitlegt hoe iets werkt, geen reclame is en past bij Schakel: snap hoe techniek werkt, voor iedereen die zelf leert. Soms stellen we een aanpassing voor in de pull request, of passen we bij een les uit de lesmaker zelf iets kleins aan. Is alles goed, dan mergen we hem en staat de les bij de volgende versie op de site.

Je kunt een les later aanpassen of laten weghalen met een nieuwe pull request, of door hem opnieuw in te sturen vanuit de lesmaker met dezelfde naam van de maker.
