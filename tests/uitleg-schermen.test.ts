import { describe, expect, it } from 'vitest';
import { KIJK_DATA } from '../src/content/kijk-index.gen';
import { KIJK_LOAD } from '../src/content/kijk-index';

/*
 * Meer uitleg vóór de vragen (wens Rene, 18 dec 2026): elke kijkles heeft minstens vijf uitlegschermen,
 * en geen uitlegkaart is een kaal zinnetje. Extra kaarten staan in src/content/meer-uitleg/,
 * achter de kaarten die de les al had.
 */
const MIN = 5;
/** Engels is van zichzelf wat korter dan Nederlands. */
const MIN_TEKENS = { nl: 150, en: 130 };
/**
 * Ook leesbaar op een telefoon (wens Rene, 20 dec 2026): meer uitleg komt in meer kaarten, niet in één lange lap.
 * Een kaart is in elk niveau hooguit zoveel tekens, zodat hij met zijn tekening op een klein scherm te overzien blijft.
 */
const MAX_TEKENS = 600;

describe('uitleg vóór de vragen', () => {
  const lessons = KIJK_DATA.flatMap((c) => c.lessons);
  it('geeft elke kijkles minstens vijf uitlegschermen', () => {
    expect(lessons.length).toBeGreaterThan(400);
    expect(lessons.filter((l) => l.n[0] < MIN).map((l) => l.slug + ': ' + l.n[0])).toEqual([]);
  });
  it('geeft elke uitlegkaart minstens een paar zinnen tekst, in het Nederlands en het Engels', async () => {
    const kort: string[] = [];
    for (const load of Object.values(KIJK_LOAD)) for (const l of await load()) l.cards.forEach((c, i) => {
      for (const [taal, p] of [['nl', c.p[0]], ['en', c.p[1]]] as const) if (p.length < MIN_TEKENS[taal]) kort.push(l.slug + ':' + i + ' ' + taal + ' ' + p.length);
    });
    expect([...new Set(kort)]).toEqual([]);
  });
  it('houdt elke uitlegkaart kort genoeg voor een klein scherm, in elk niveau', async () => {
    const lang: string[] = [];
    for (const load of Object.values(KIJK_LOAD)) for (const l of await load()) l.cards.forEach((c, i) => {
      for (const p of [c.p, c.levels?.bouwer, c.levels?.maker]) for (const s of p ?? []) if (s.length > MAX_TEKENS) lang.push(l.slug + ':' + i + ' ' + s.length);
    });
    expect([...new Set(lang)]).toEqual([]);
  });
});
