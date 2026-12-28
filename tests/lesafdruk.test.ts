/**
 * Lesafdruk: het vangnet voor het omzetten naar één lesformaat (plan Schakel 1.0, fase 1).
 * Per kijkles, theoriemodule, codeles en bouwles een vingerafdruk van alles wat je in de les ziet: titel, doel, uitlegkaarten met de drie niveaus,
 * proefje, vragen, Maak het zelf, kernpunten en tekeningen. Verandert de vorm van de code maar niet de les,
 * dan blijft de vingerafdruk gelijk.
 *
 * Zo gebruik je het bij een omzetting:
 *   AFDRUK=/tmp/voor.json npx vitest run tests/lesafdruk.test.ts   (op main)
 *   AFDRUK=/tmp/na.json npx vitest run tests/lesafdruk.test.ts     (op je branch)
 *   node scripts/lesafdruk.mjs /tmp/voor.json /tmp/na.json
 * Zonder AFDRUK kijkt de test alleen na dat elke kijkles één keer voorkomt en een afdruk heeft.
 */
import { describe, expect, it } from 'vitest';
import { createHash } from 'crypto';
import { writeFileSync } from 'fs';
import { KIJK_LOAD } from '../src/content/kijk-index.ts';
import { KERNPUNTEN } from '../src/content/kernpunten.ts';
import { lessonArt, makeArt } from '../src/lesson-art.ts';
import type { PcLesson } from '../src/content/pc-lessen.ts';
import { theory, THEORY_BASE } from '../src/content/theorie.ts';
import { partTitles, theoryEn } from '../src/content/en-theorie.ts';
import { CODE_LESSONS } from '../src/content/code-lessen.ts';
import { ROBOT_LESSONS } from '../src/content/robot-lessen.ts';
import { SENSOR_LESSONS } from '../src/content/sensor-lessen.ts';
import { PICO_LESSONS } from '../src/content/pico-lessen.ts';
import { ESP32_LESSONS } from '../src/content/esp32-lessen.ts';
import { bouwNl } from '../src/content/nl-bouw.ts';
import { bouwEn } from '../src/content/en-bouw.ts';

/** Een codeles bevat functies (check): daarvan telt de tekst, zonder witruimte en zonder de namen die vitest aan imports geeft. */
const fn = (x: unknown): unknown => (typeof x === 'function' ? String(x).replace(/\(0,\s*__vite?_(?:ssr_)?import_\d+__\.(\w+)\)/g, '$1').replace(/__vite?_(?:ssr_)?import_\d+__\./g, '').replace(/\s+/g, '') : Array.isArray(x) ? x.map(fn) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, fn(v)])) : x);

/** JSON met gesorteerde sleutels: de volgorde van velden in de code zie je in de les niet, en mag dus veranderen. */
const vast = (x: unknown): unknown => (Array.isArray(x) ? x.map(vast) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).filter((k) => (x as Record<string, unknown>)[k] !== undefined).sort().map((k) => [k, vast((x as Record<string, unknown>)[k])])) : x);
const hash = (x: unknown): string => createHash('sha256').update(JSON.stringify(vast(x))).digest('hex').slice(0, 16);

/** Alles wat de les toont, in een vaste volgorde. */
const afdruk = (l: PcLesson): string => hash({
  les: l,
  kern: KERNPUNTEN[l.slug] ?? null,
  kaarten: l.cards.map((_, n) => lessonArt(l.slug, n)),
  maak: (l.make?.steps ?? []).map((_, n) => makeArt(l.slug, n)),
});

describe('lesafdruk', () => {
  it('geeft elke kijkles één afdruk', async () => {
    const uit: Record<string, string> = {};
    for (const mod of Object.keys(KIJK_LOAD).sort()) {
      for (const l of await KIJK_LOAD[mod]()) {
        const a = afdruk(l);
        expect(uit[l.slug] === undefined || uit[l.slug] === a, l.slug + ' staat twee keer met een andere inhoud').toBe(true);
        uit[l.slug] = a;
      }
    }
    /* De theoriemodules: Nederlands, Engels, deeltitel, waar de extra kaarten beginnen en de kernpunten. */
    theory.forEach((deel, i) => {
      for (const m of deel.modules) uit['theorie:' + m.slug] = hash({ m, en: theoryEn[m.slug], deel: [deel.title, partTitles[i]], basis: THEORY_BASE[m.slug], kern: KERNPUNTEN[m.slug] ?? null });
    });
    /* De codelessen: tekst, programma's, speelveld en onderdelen, en de tekst van de controle. */
    for (const [pad, lijst] of Object.entries({ code: CODE_LESSONS, robots: ROBOT_LESSONS, sensoren: SENSOR_LESSONS, pico: PICO_LESSONS, esp32: ESP32_LESSONS }))
      lijst.forEach((l, i) => { uit['code:' + l.slug] = hash({ l: fn(l), pad, i, kern: KERNPUNTEN[l.slug] ?? null }); });
    /* De bouwlessen: schakeling, stappen, uitleg, hulp en verdieping in beide talen, en de tekst van de functies. */
    const nl = bouwNl(), en = bouwEn(nl);
    nl.forEach((l, i) => { uit['bouw:' + l.slug] = hash({ nl: fn(l), en: fn(en[i]), kern: KERNPUNTEN[l.slug] ?? null }); });
    expect(Object.keys(uit).length).toBeGreaterThan(400);
    if (process.env.AFDRUK) writeFileSync(process.env.AFDRUK, JSON.stringify(Object.fromEntries(Object.entries(uit).sort()), null, 1) + '\n');
  }, 120_000);
});
