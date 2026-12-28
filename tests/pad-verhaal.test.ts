import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { PAD_VERHALEN } from '../src/content/pad-verhaal.ts';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { PATHS, pathItems, pathOf } from '../src/paths.ts';
import { PAD_PROGRAMMA } from '../src/content/pad-programma.ts';
import { beweging, shuffled } from '../src/content/pad-verhaal.ts';

/* Blauwdruk overal (Rene, 14 dec 2026): elk pad begint met Het verhaal, drie korte lessen zonder spullen. */
describe('Het verhaal in elk pad', () => {
  it('staat vooraan in elk pad met lessen en telt mee in de hoofdroute', () => {
    for (const p of PATHS) {
      const items = pathItems(nl, p);
      expect(items[0]?.slug, p.key).toMatch(/^(verhaal-|ai-verhaal-)/);
      expect(p.extra ?? [], p.key).not.toContain(p.chapters[0]);
    }
    for (const v of PAD_VERHALEN) {
      /* De verhalen van de vijf oude bordjespaden staan in Zelf apparaten maken vooraan in hun hoofdstuk (bordje per hoofdstuk). */
      const p = pathOf(v.pad)!, items = pathItems(nl, p), at = items.findIndex((i) => i.slug === v.lessons[0].slug);
      expect(items.slice(at, at + 3).map((i) => i.slug), v.pad).toEqual(v.lessons.map((l) => l.slug));
      expect(at === 0 || items[at - 1].chapter.key !== items[at].chapter.key, v.pad).toBe(true);
      for (const c of [nl, en]) expect(c.chapters.filter((x) => x.id === v.id), v.pad).toHaveLength(1);
      if (p.key === v.pad) expect(PAD_PROGRAMMA[v.pad].reis?.[0].hoofdstuk, v.pad).toBe(String(v.id));
    }
  });
  it('heeft per pad drie korte lessen, elk met uitleg op drie niveaus, een eigen proefje en drie vragen', () => {
    const widgets = new Set<string>();
    for (const v of PAD_VERHALEN) {
      expect(v.lessons, v.pad).toHaveLength(3);
      for (const l of v.lessons) {
        expect(l.slug).toMatch(new RegExp('^verhaal-' + v.pad + '-'));
        expect(l.cards.length, l.slug).toBeGreaterThanOrEqual(3);
        expect(l.cards.length, l.slug).toBeLessThanOrEqual(5);
        for (const c of l.cards) { expect(c.levels?.bouwer, l.slug).toBeTruthy(); expect(c.levels?.maker, l.slug).toBeTruthy(); }
        expect(l.quiz.length, l.slug).toBe(3);
        for (const q of l.quiz) { if (q.kind) expect(q.opts.length).toBeGreaterThanOrEqual(4); else { expect(q.a).toBe(0); expect(q.opts.length).toBe(4); } }
        expect(l.make).toBeUndefined();
        expect(v.proeven[l.widget.w], l.slug).toBeTruthy();
        expect(widgets.has(l.widget.w), l.widget.w).toBe(false);
        widgets.add(l.widget.w);
      }
    }
  });
  it('heeft sorteerspellen waarin elk stukje in een bestaande bak hoort, en elke bak gebruikt wordt', () => {
    for (const v of PAD_VERHALEN) for (const p of Object.values(v.proeven)) if (p.soort === 'sorteer') {
      for (const [, b] of p.items) expect(b).toBeLessThan(p.bakken.length);
      p.bakken.forEach((_, i) => expect(p.items.some(([, b]) => b === i)).toBe(true));
    }
  });
  it('husselt de stappen altijd anders dan de goede volgorde', () => {
    for (let n = 2; n <= 10; n++) { const s = shuffled(n); expect([...s].sort((a, b) => a - b)).toEqual([...Array(n).keys()]); expect(s).not.toEqual([...Array(n).keys()]); }
  });
  it('rekent uit wat een robotauto met twee wielen doet', () => {
    expect(beweging(1, 1)).toBe('rechtdoor');
    expect(beweging(-1, -1)).toBe('achteruit');
    expect(beweging(0, 1)).toBe('bocht-links');
    expect(beweging(1, 0)).toBe('bocht-rechts');
    expect(beweging(1, -1)).toBe('draai');
    expect(beweging(0, 0)).toBe('stil');
  });
  it('opent via het adres #verhaal-<pad>-…', () => {
    expect(readFileSync('src/verhaal.ts', 'utf8')).toContain('padVerhaalOf(slug)');
  });
});
