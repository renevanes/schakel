import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { nl } from '../src/content/nl.ts';
import { PATHS, isExtra, isExtraBouw, lessonStatus, nextInPath, pathItems, pathProgress } from '../src/paths.ts';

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
      expect(src, f).toContain('lesPlek(C, L.slug');
      expect(src, f).not.toMatch(/Later verder|Continue later/);
    }
  });
  it('laat je in elke lessoort met vragen één vraag of alle vragen overslaan (Rene, 22 dec 2026)', () => {
    for (const f of ['src/pc.ts', 'src/main.ts', 'src/theory.ts']) {
      const src = readFileSync(f, 'utf8');
      expect(src, f).toContain("t('Sla over')");
      expect(src, f).toContain('skipAllRow(');
      expect(src, f).toMatch(/skipQuestions/);
      /* Wie alles overslaat, krijgt aan het eind niet meteen een herkansing voorgezet. */
      expect(src, f).toMatch(/autoRetry: !(skippedAll|noQuestions)/);
    }
    const review = readFileSync('src/question-view.ts', 'utf8');
    expect(review).toContain("word('Sla alle vragen over', 'Skip all questions')");
    expect(review).toContain("skipAllButton(at > 0 || queue.length < qs.length, 'data-q-review-stop')");
    expect(readFileSync('src/practice.ts', 'utf8')).toContain('data-skip-one');
  });
});

describe('extra bouwlessen (keuze Rene, 2 jan 2027)', () => {
  const extra = PATHS.flatMap((p) => pathItems(nl, p).filter((x) => isExtraBouw(p, x)).map((item) => ({ p, item })));
  it('telt een bouwles op het prikbord alleen in Computer bouwen mee voor Kern', () => {
    expect(extra.map((x) => x.item.slug).sort()).toEqual(['de-toonzoemer', 'het-berichtje-over-de-draad', 'het-neuron', 'het-neuron-met-stroomremmen']);
    for (const { p, item } of extra) expect(isExtra(p, item), item.slug).toBe(true);
  });
  it('gaat na een extra bouwles verder met de gewone les erna', () => {
    for (const { p, item } of extra) {
      const items = pathItems(nl, p), next = nextInPath(nl, item.slug)!;
      expect(next, item.slug).toBeDefined();
      expect(isExtra(p, next), item.slug).toBe(false);
      expect(nextInPath(nl, items[items.indexOf(items.find((x) => x.slug === item.slug)!) - 1].slug)?.slug, item.slug).toBe(next.slug);
    }
  });
});
