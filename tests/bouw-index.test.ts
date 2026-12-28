/** De bouwlessen laden pas als je ze opent; tot dan zijn nl.lessons en en.lessons hulzen uit de lijst (src/content/bouw-index.gen.ts, gemaakt door scripts/lijsten.mjs). */
import { describe, expect, it } from 'vitest';
import { bouwNl } from '../src/content/nl-bouw.ts';

describe('hulzen van de bouwlessen', () => {
  it('geven een duidelijke fout zolang de les niet geladen is, en zijn daarna de echte les', async () => {
    const { bouwHulzen, vulBouw, stapAantal } = await import('../src/content/bouw.ts');
    const hulzen = bouwHulzen('nl'), lessen = bouwNl();
    expect(hulzen.map((h) => h.slug)).toEqual(lessen.map((l) => l.slug));
    expect(() => hulzen[0].steps).toThrow('Bouwles nog niet geladen');
    expect(stapAantal(hulzen[0])).toBe(lessen[0].steps.length);
    vulBouw(hulzen, lessen);
    expect(hulzen[0].steps).toBe(lessen[0].steps);
    expect({ ...hulzen[5] }).toEqual({ ...lessen[5] });
  });
});
