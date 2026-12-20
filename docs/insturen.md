# Een les insturen voor de bibliotheek

Iedereen kan een les insturen voor de bibliotheek van Schakel, bijvoorbeeld een organisatie die een les heeft geschreven voor haar eigen mensen en die met iedereen wil delen. Wij lezen elke les na. Na het nalezen staat hij op de site in de bibliotheek op Lessen, met jouw naam op het voorblad.

Voor nu gaat insturen via GitHub, met een pull request. Later komt er een knop Insturen in de lesmaker (`#lesmaker`).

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

## Insturen

1. Maak een fork van de repository op GitHub en zet je map in `bibliotheek/`.
2. Kijk je lessen na met `npm test -- bibliotheek-insturen`. Een fout zegt in welk bestand en op welke regel iets mis is.
3. Open een pull request naar `main`. Zet erin wie je bent en waarvoor je de les hebt geschreven.

## Wat wij nalezen

De controle kijkt de vorm na. Wij lezen daarnaast of de les klopt, in gewone woorden uitlegt hoe iets werkt, geen reclame is en past bij Schakel: snap hoe techniek werkt, voor iedereen die zelf leert. Soms stellen we een aanpassing voor in de pull request. Is alles goed, dan mergen we hem en staat de les bij de volgende versie op de site.

Je kunt een les later aanpassen of laten weghalen met een nieuwe pull request.
