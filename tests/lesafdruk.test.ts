/**
 * Lesafdruk: het vangnet voor het omzetten naar één lesformaat (plan Schakel 1.0, fase 1).
 * Per kijkles een vingerafdruk van alles wat je in de les ziet: titel, doel, uitlegkaarten met de drie niveaus,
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
import { KIJK_LOAD } from '../src/content/kijk-index';
import { KERNPUNTEN } from '../src/content/kernpunten';
import { lessonArt, makeArt } from '../src/lesson-art';
import type { PcLesson } from '../src/content/pc-lessen';

const hash = (x: unknown): string => createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0, 16);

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
    expect(Object.keys(uit).length).toBeGreaterThan(400);
    if (process.env.AFDRUK) writeFileSync(process.env.AFDRUK, JSON.stringify(Object.fromEntries(Object.entries(uit).sort()), null, 1) + '\n');
  }, 120_000);
});
