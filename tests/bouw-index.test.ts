/**
 * Maakt src/content/bouw-index.gen.ts: de lijst van alle bouwlessen zonder hun schakeling, stappen en uitleg.
 * Start, Lessen en de padpagina's hebben genoeg aan deze lijst; de lessen zelf (nl-bouw.ts) laden pas als je ze opent.
 * Klopt het bestand niet meer met de lessen, dan faalt deze test. Maak het opnieuw met: SCHRIJF=1 npx vitest run tests/bouw-index.test.ts
 */
import { describe, expect, it } from 'vitest';
import { readFileSync, writeFileSync } from 'fs';
import { bouwNl } from '../src/content/nl-bouw';
import { bouwEn } from '../src/content/en-bouw';
import { rekenArtId } from '../src/item-art';
import type { BouwInfo } from '../src/content/bouw';

const FILE = 'src/content/bouw-index.gen.ts';

function make(): string {
  const nl = bouwNl(), en = bouwEn(nl);
  const list: BouwInfo[] = nl.map((l, i) => {
    const e = en[i];
    if (e.slug !== l.slug) throw new Error('Engelse les in een andere volgorde: ' + l.slug);
    const art = rekenArtId(l);
    return {
      id: l.id, slug: l.slug, chapter: l.chapter, estimate: l.estimate, parts: l.parts, stappen: l.steps.length,
      title: [l.title, e.title], tech: [l.tech, e.tech], goal: [l.goal, e.goal],
      ...(l.play ? { play: l.play } : {}), ...(l.own ? { own: true } : {}), ...(l.tour ? { tour: true } : {}), ...(art ? { art } : {}),
    };
  });
  return '/* Gemaakt door tests/bouw-index.test.ts. Niet met de hand aanpassen: SCHRIJF=1 npx vitest run tests/bouw-index.test.ts */\n' +
    "import type { BouwInfo } from './bouw';\n" +
    'export const BOUW_INDEX: BouwInfo[] = ' + JSON.stringify(list) + ';\n';
}

describe('lijst van de bouwlessen', () => {
  it('klopt met de lessen zelf', () => {
    const want = make();
    if (process.env.SCHRIJF) writeFileSync(FILE, want);
    expect(readFileSync(FILE, 'utf8')).toBe(want);
  });
});

describe('hulzen van de bouwlessen', () => {
  it('geven een duidelijke fout zolang de les niet geladen is, en zijn daarna de echte les', async () => {
    const { bouwHulzen, vulBouw, stapAantal } = await import('../src/content/bouw');
    const hulzen = bouwHulzen('nl'), lessen = bouwNl();
    expect(hulzen.map((h) => h.slug)).toEqual(lessen.map((l) => l.slug));
    expect(() => hulzen[0].steps).toThrow('Bouwles nog niet geladen');
    expect(stapAantal(hulzen[0])).toBe(lessen[0].steps.length);
    vulBouw(hulzen, lessen);
    expect(hulzen[0].steps).toBe(lessen[0].steps);
    expect({ ...hulzen[5] }).toEqual({ ...lessen[5] });
  });
});
