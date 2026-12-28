import { describe, expect, it } from 'vitest';
import { coverDescription } from '../src/computer-cover.ts';
import { circuitTeaserFrames } from '../src/lesson-teaser.ts';
import { nl } from '../src/content/nl.ts';
import { pathItems, pathOf } from '../src/paths.ts';

describe('Voorblad Computer bouwen', () => {
  it('herhaalt het doel en leerresultaat niet, maar behoudt de uitleg erbij', () => {
    expect(coverDescription('Maak een teller.', 'Lees vier groene lampjes.', 'Maak een teller. Een tik geeft het sein om verder te tellen.', 'Lees vier groene lampjes. Tussen de tikken blijft het getal staan.'))
      .toEqual(['Een tik geeft het sein om verder te tellen.', 'Tussen de tikken blijft het getal staan.']);
  });
  it('gebruikt de echte lesingangen voor het voorbeeld en bewaart de scope van het pad', () => {
    const lesson = nl.lessons.find(l => l.slug === 'de-teller')!;
    const frames = circuitTeaserFrames(lesson);
    expect(frames.some(s => s.tick)).toBe(true);
    expect(pathItems(nl, pathOf('computer')!).map(x => x.href)).toContain('#les-22');
    expect(pathItems(nl, pathOf('netwerk')!).map(x => x.href)).not.toContain('#les-22');
  });
});
