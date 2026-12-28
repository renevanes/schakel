import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { UITSTAPJES } from '../src/content/uitstapjes.ts';
import { APP_LESSONS, APP_PARTS } from '../src/content/apparaten-lessen.ts';
import { homeOf, kijkLesson } from '../src/paths.ts';

/* Uitstapjes tussen de paden (plan Hoe apparaten werken, Rene 15 dec 2026). */
const zinnen = (s: string): number => s.split(/(?<=[.!?])\s+/).filter(Boolean).length;

describe('uitstapjes', () => {
  it('staan onder een kaart die bestaat en wijzen naar een les in een ander pad', () => {
    for (const u of UITSTAPJES) {
      const from = kijkLesson(u.from), to = homeOf(nl, u.to), home = homeOf(nl, u.from);
      expect(from, u.from).toBeDefined();
      expect(u.card, u.from).toBeLessThan(from!.cards.length);
      expect(to, u.to).toBeDefined();
      expect(to!.path.key, u.from + ' → ' + u.to).not.toBe(home!.path.key);
    }
  });

  it('komen elk één keer voor', () => {
    const keys = UITSTAPJES.map((u) => u.from + ' ' + u.to);
    expect(keys.filter((k, i) => keys.indexOf(k) !== i)).toEqual([]);
  });

  it('zeggen het kort, in beide talen', () => {
    for (const u of UITSTAPJES) for (const s of u.p) {
      expect(s.trim().length, u.from).toBeGreaterThan(20);
      expect(zinnen(s), u.from + ': ' + s).toBeLessThanOrEqual(3);
    }
    for (const u of UITSTAPJES) expect(u.p[0], u.from).not.toBe(u.p[1]);
  });

  it('noemen nergens de zelfgebouwde computer of een vorige les', () => {
    for (const u of UITSTAPJES) expect(u.p.join(' '), u.from).not.toMatch(/jouw computer|your computer|vorige les|previous lesson/i);
  });

  it('verbinden elk deel van Hoe apparaten werken met een ander pad', () => {
    const order = APP_LESSONS.map((l) => l.slug);
    const firsts = APP_PARTS.map((p) => order.indexOf(p.first));
    const partOf = (slug: string): number => { const i = order.indexOf(slug); return i < 0 ? -1 : firsts.filter((f) => f <= i).length - 1; };
    const linked = new Set(UITSTAPJES.flatMap((u) => [partOf(u.from), partOf(u.to)]));
    expect(APP_PARTS.map((p, i) => linked.has(i) ? '' : p.title[0]).filter(Boolean)).toEqual([]);
  });
});
