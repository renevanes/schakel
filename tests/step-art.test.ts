import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { stepArts } from '../src/step-art.ts';
import { termArtIds } from '../src/term-art.ts';

describe('de tekeningen tussen de bouwstappen', () => {
  const ids = new Set(termArtIds());
  it('wijzen alleen naar bestaande tekeningen en tonen elke tekening één keer per les', () => {
    for (const L of nl.lessons) {
      const arts = stepArts(L.steps).filter((a): a is string => !!a);
      for (const a of arts) expect(ids.has(a), L.slug + ': ' + a).toBe(true);
      expect(new Set(arts).size, L.slug).toBe(arts.length);
    }
  });
  it('geven de eerste les een tekening bij de stroomrem en het lampje', () => {
    const L = nl.lessons.find((l) => l.slug === 'je-eerste-lampje')!;
    const arts = stepArts(L.steps);
    expect(arts.some((a) => a === 'led')).toBe(true);
    expect(arts.some((a) => a === 'r220' || a === 'weerstand')).toBe(true);
  });
  it('komen in de meeste bouwlessen voor', () => {
    const built = nl.lessons.filter((L) => L.steps.length && !L.tour);
    const withArt = built.filter((L) => stepArts(L.steps).some(Boolean));
    expect(withArt.length / built.length).toBeGreaterThan(0.8);
  });
});
