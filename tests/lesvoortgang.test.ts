import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { nl } from '../src/content/nl';
import { PATHS, isExtra, lessonStatus, nextInPath, pathItems, pathProgress } from '../src/paths';

/*
 * Vragen overslaan en meteen door naar de volgende les (Rene, 14 dec 2026).
 * Een les die je tot het eind hebt bekeken met de vragen nog open, staat op Bekeken: niet klaar, wel gezien.
 */
describe('bekeken lessen', () => {
  it('geeft een les die je hebt bekeken maar niet af hebt de status Bekeken', () => {
    const s = { done: { a: true }, started: { b: 1, c: 1 }, looked: { b: 2, a: 1 } };
    expect(lessonStatus(s, 'b')).toBe('bekeken');
    expect(lessonStatus(s, 'a')).toBe('klaar');
    expect(lessonStatus(s, 'c')).toBe('bezig');
  });
  it('telt een bekeken les niet als klaar, maar Ga verder gaat door naar de les erna', () => {
    const p = PATHS.find((x) => x.key === 'ai')!, items = pathItems(nl, p).filter((x) => !isExtra(p, x));
    const s = { done: {}, started: { [items[0].slug]: 1 }, looked: { [items[0].slug]: 3 } };
    const pr = pathProgress(nl, s, p);
    expect(pr.done).toBe(0);
    expect(pr.next?.slug).toBe(items[1].slug);
  });
});

describe('volgende les', () => {
  it('volgt het pad, ook over de grens van een hoofdstuk', () => {
    for (const p of PATHS) {
      const items = pathItems(nl, p).filter((x) => !isExtra(p, x));
      for (let i = 0; i + 1 < items.length; i++) expect(nextInPath(nl, items[i].slug)?.slug, p.key + ' ' + items[i].slug).toBe(items[i + 1].slug);
    }
  });
  it('biedt in elke lessoort aan het eind een knop Volgende les, en nergens meer Later verder', () => {
    for (const f of ['src/pc.ts', 'src/main.ts', 'src/code.ts']) {
      const src = readFileSync(f, 'utf8');
      expect(src, f).toMatch(/data-go="next"|\? 'next'/);
      expect(src, f).toContain("t('Volgende les')");
      expect(src, f).toContain('nextLessonAfter(L.slug)');
      expect(src, f).not.toMatch(/Later verder|Continue later/);
    }
  });
  it('laat je in een kijkles de vragen overslaan', () => {
    expect(readFileSync('src/pc.ts', 'utf8')).toContain("t('Sla de vragen over')");
  });
});
