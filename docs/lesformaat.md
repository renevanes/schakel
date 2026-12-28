# Eén lesformaat

Ontwerp voor fase 1 van het plan Schakel 1.0 (keuze Rene, 19 dec 2026). Doel: een nieuwe les is één bestand plus zijn tekeningen, de site laadt per pad, en er staan geen gegenereerde bestanden meer in de repository.

## Waarom

Een nieuw hoofdstuk raakte in december steeds 19 tot 20 bestanden: de lessen, de kernpunten, de tekeningen (`lesson-art*.ts`), Engelse schermteksten, begrippen, gewone woorden, het padprogramma, de denkpuzzel en de gegenereerde lijsten (`kijk-*.gen.ts`, `bouw-index.gen.ts`). Die lijsten botsen bij bijna elke merge. Vijf soorten lessen (bouwles, kijkles, codeles, theoriemodule, verhaal) hebben elk een eigen weergave.

## Het formaat

Elke les staat in `src/lessen/<pad>/<hoofdstuk>/<slug>.ts` en heeft één `export default`:

```ts
import { les } from '../../les.ts';
import { tekening } from './tekeningen.ts';

export default les({
  slug: 'ruimte-waarom-een-raket-vliegt',
  titel: ['Waarom een raket vliegt', 'Why a rocket flies'],
  doel: ['…', '…'],
  leer: ['…', '…'],
  kaarten: [
    { kop: ['…', '…'], tekst: ['…', '…'], bouwer: ['…', '…'], maker: ['…', '…'], tekening: tekening.duw },
  ],
  proef: { w: 'raketDuw', kop: ['…', '…'], tekst: ['…', '…'], opdracht: ['…', '…'] },
  vragen: [ /* zelfde vorm als PcQuestion */ ],
  kern: [['…', '…'], ['…', '…'], ['…', '…']],
});
```

- Alles van één les staat bij elkaar: tekst, niveaus, Engels, vragen, kernpunten. Tekeningen per hoofdstuk in `tekeningen.ts` ernaast, omdat lessen tekenhulpjes delen.
- Proefjes blijven code (widgets per hoofdstuk), de les noemt alleen de naam.
- De volgorde van de lessen en de indeling in delen staat in `src/lessen/<pad>/<hoofdstuk>/index.ts` (titel, sub, nr, lijst slugs). Het pad zelf in `src/lessen/<pad>/index.ts`, met leerdoelvragen, eindpunten en denkpuzzels per hoofdstuk.
- Lesnamen (slugs), adressen en opgeslagen voortgang blijven precies zoals ze zijn.

## Lijsten zonder gegenereerde bestanden

Het eerste ontwerp was een Vite-plugin met virtuele modules (`virtual:lessen-index`, `virtual:les/<pad>`). Zo is het gebouwd (stap 6, keuze Rene 20 dec 2026): de lijsten heten nog `src/content/*.gen.ts`, maar staan niet meer in git. `scripts/lijsten.mjs` maakt ze in drie fasen met de module runner van Vite (eerst de kijklessen, dan de bouwlessen, dan de begrippen per kijkles), bij `npm install`, `dev`, `test`, `typecheck` en `build`, en alleen als een bronbestand veranderd is. Een plugin met virtuele modules bleek niet te kunnen, omdat `vite.config.ts` zelf de lesinhoud gebruikt voor de vindbare pagina's. `SCHRIJF=1` vervalt.

## Vangnet

`tests/lesafdruk.test.ts` maakt per kijkles een vingerafdruk van alles wat je in de les ziet (tekst, niveaus, proefje, vragen, kernpunten, tekeningen). Bij elke omzetting:

```bash
AFDRUK=/tmp/voor.json npx vitest run tests/lesafdruk.test.ts   # op main
AFDRUK=/tmp/na.json npx vitest run tests/lesafdruk.test.ts     # op de branch
node scripts/lesafdruk.mjs /tmp/voor.json /tmp/na.json         # moet "alles gelijk" zeggen
```

Daarnaast per omgezet pad: Playwright langs elke les op 390 en 1366 breed (nl-NL en en), zonder fouten in de console.

## Volgorde

1. Formaat, `les()`, de plugin en de lesspeler voor kijklessen, met Ruimtevaart als eerste pad (21 lessen, weinig verbindingen).
2. De andere kijkpaden, één pull request per pad: Pc samenstellen, Netwerk en internet, Beveiliging, Hoe apparaten werken, Hoe AI werkt, de kijklessen van Computer bouwen en Zelf apparaten maken (allemaal omgezet).
3. Verhalen en theoriemodules in hetzelfde formaat (kaarten + vragen). Omgezet: verhalen in de map `verhaal` van elk pad, theorie in `src/lessen/computer/theorie/<deel>/<module>.ts` met `theorie()`.
4. Codelessen: de les wordt het formaat, het programma en `check()` blijven code.  Omgezet: `src/lessen/maken/code-<bordje>/<les>.ts` met `codeles()`; hulpjes die meer lessen delen staan in `hulp.ts` in dezelfde map.
5. Bouwlessen als laatste: de schakeling blijft in de rekenkern (`core.ts`, `checkCircuit`), de tekst, stappen-uitleg, theorie en kernpunten gaan naar het formaat. Omgezet: de 47 geschreven bouwlessen in `src/lessen/computer/bouw/<les>.ts` met `bouwles()` (nl, uitleg, en, kern); de uitgerekende lessen (werkplaats, rekenmachine, computer) blijven code.
6. Oude bestanden, `*.gen.ts` en `NEW_IDS` weg; AGENTS.md beschrijft alleen nog het nieuwe formaat. Gedaan: de lijsten staan niet meer in git en elke bouwles heeft zijn nummer in zijn eigen bestand.

Tot en met stap 6 komen er geen nieuwe paden of hoofdstukken bij (keuze Rene, 19 dec 2026); fouten herstellen gaat door, in het formaat waarin de les op dat moment staat.
