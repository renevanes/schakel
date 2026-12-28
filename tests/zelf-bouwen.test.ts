import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { SELF_BUILD } from '../src/content/zelf-bouwen.ts';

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

import { INSIDE, twinOf } from '../src/content/zelf-bouwen.ts';
describe('met blokje of van binnen', () => {
  it('koppelt elke les met blokje aan een les van binnen in Eigen chips, en terug', () => {
    for (const [chip, inside] of Object.entries(INSIDE)) {
      expect(nl.lessons.find((l) => l.slug === chip)?.chapter, chip).not.toBe(6);
      expect(nl.lessons.find((l) => l.slug === inside)?.chapter, inside).toBe(6);
      expect(twinOf(inside)).toEqual({ slug: chip, inside: false });
      expect(twinOf(chip)).toEqual({ slug: inside, inside: true });
    }
  });
});
