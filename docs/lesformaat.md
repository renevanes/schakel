# Eén lesformaat

Ontwerp voor fase 1 van het plan Schakel 1.0 (keuze Rene, 19 dec 2026). Doel: een nieuwe les is één bestand plus zijn tekeningen, de site laadt per pad, en er staan geen gegenereerde bestanden meer in de repository.

## Waarom

Een nieuw hoofdstuk raakte in december steeds 19 tot 20 bestanden: de lessen, de kernpunten, de tekeningen (`lesson-art*.ts`), Engelse schermteksten, begrippen, gewone woorden, het padprogramma, de denkpuzzel en de gegenereerde lijsten (`kijk-*.gen.ts`, `bouw-index.gen.ts`). Die lijsten botsen bij bijna elke merge. Vijf soorten lessen (bouwles, kijkles, codeles, theoriemodule, verhaal) hebben elk een eigen weergave.

## Het formaat

Elke les staat in `src/lessen/<pad>/<hoofdstuk>/<slug>.ts` en heeft één `export default`:

```ts
import { les } from '../../les';
import { tekening } from './tekeningen';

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

Een Vite-plugin (`lessen()` in `vite.config.ts`) leest bij het bouwen alle `src/lessen/**` en maakt twee virtuele modules:

- `virtual:lessen-index`: per pad en hoofdstuk de lichte gegevens (titel, doel, aantal kaarten en vragen, begrippen per niveau) voor Start, padpagina's, Lessen en zoeken.
- `virtual:les/<pad>`: de lessen van één pad, die pas laden als je een les uit dat pad opent. Zo wordt elk pad vanzelf een eigen pakket.

De tests gebruiken dezelfde functie als de plugin, dus wat de tests nakijken is wat de site toont. `SCHRIJF=1` voor `kijk-index` en `bouw-index` vervalt na de omzetting.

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
6. Oude bestanden, `*.gen.ts` en `NEW_IDS` weg; AGENTS.md beschrijft alleen nog het nieuwe formaat.

Tot en met stap 6 komen er geen nieuwe paden of hoofdstukken bij (keuze Rene, 19 dec 2026); fouten herstellen gaat door, in het formaat waarin de les op dat moment staat.
