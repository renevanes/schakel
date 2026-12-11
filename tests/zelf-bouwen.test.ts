import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl';
import { SELF_BUILD } from '../src/content/zelf-bouwen';

describe('zelf bouwen', () => {
  it('wijst vanuit een les met een blokje naar bestaande lessen in Eigen chips', () => {
    for (const [from, to] of Object.entries(SELF_BUILD)) {
      expect(nl.lessons.some((l) => l.slug === from), from).toBe(true);
      for (const slug of to) expect(nl.lessons.find((l) => l.slug === slug)?.chapter, slug).toBe(6);
    }
  });
  it('heeft voor elke poort uit de blokjes 74HC08, 74HC32, 74HC86 en 74HC00 een les waarin je hem zelf bouwt', () => {
    const own = nl.lessons.filter((l) => l.chapter === 6).flatMap((l) => l.names);
    for (const g of ['and', 'or', 'xor', 'nand']) expect(own, g).toContain(g);
  });
});
