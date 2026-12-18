import { describe, expect, it } from 'vitest';
import { KIJK_DATA } from '../src/content/kijk-index.gen';

/*
 * Meer uitleg vóór de vragen (wens Rene, 18 dec 2026): elke kijkles heeft minstens vijf uitlegschermen.
 * Extra kaarten staan in src/content/meer-uitleg/, achter de kaarten die de les al had.
 */
const MIN = 5;

describe('uitleg vóór de vragen', () => {
  const lessons = KIJK_DATA.flatMap((c) => c.lessons);
  it('geeft elke kijkles minstens vijf uitlegschermen', () => {
    expect(lessons.length).toBeGreaterThan(400);
    expect(lessons.filter((l) => l.n[0] < MIN).map((l) => l.slug + ': ' + l.n[0])).toEqual([]);
  });
});
