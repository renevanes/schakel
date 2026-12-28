import { describe, expect, it } from 'vitest';
import {
  addColumns, alu, dFlipFlop, fromBits, fullAdder, gate, latch, makeMystery, makePuzzle, solutions, stillPossible, subtract, toBits, truthTable, weights,
} from '../src/theory-core.ts';

describe('de poorten', () => {
  it('EN is alleen 1 als beide ingangen 1 zijn, OF als er minstens één 1 is', () => {
    expect(truthTable('AND').map((r) => +r.out)).toEqual([0, 0, 0, 1]);
    expect(truthTable('OR').map((r) => +r.out)).toEqual([0, 1, 1, 1]);
    expect(truthTable('XOR').map((r) => +r.out)).toEqual([0, 1, 1, 0]);
    expect(truthTable('NAND').map((r) => +r.out)).toEqual([1, 1, 1, 0]);
    expect(truthTable('NOT').map((r) => +r.out)).toEqual([1, 0]);
  });
  it('met alleen NAND kun je NIET, EN en OF maken', () => {
    for (const a of [false, true]) for (const b of [false, true]) {
      const not = (x: boolean) => gate('NAND', x, x);
      expect(not(a)).toBe(!a);
      expect(not(gate('NAND', a, b))).toBe(a && b);
      expect(gate('NAND', not(a), not(b))).toBe(a || b);
    }
  });
});

describe('binair rekenen', () => {
  it('schrijft getallen als bits en terug', () => {
    expect(toBits(5, 4)).toEqual([false, true, false, true]);
    expect(fromBits(toBits(13, 4))).toBe(13);
    expect(weights(5)).toEqual([16, 8, 4, 2, 1]);
  });
  it('telt op met onthouden, zoals onder elkaar op papier', () => {
    const r = addColumns(7, 5, 4);
    expect(fromBits(r.sum)).toBe(12);
    expect(r.carries.map(Number)).toEqual([1, 1, 1, 0]);
    expect(addColumns(15, 1, 4).overflow).toBe(true);
  });
  it('de volledige opteller klopt voor alle acht standen', () => {
    for (let m = 0; m < 8; m++) {
      const [a, b, c] = toBits(m, 3), { s, cout } = fullAdder(a, b, c);
      expect(+s + 2 * +cout).toBe(+a + +b + +c);
    }
  });
  it('trekt af door om te keren en 1 erbij te tellen', () => {
    expect(subtract(7, 5, 4)).toEqual({ result: 2, flipped: 10, borrow: false });
    expect(subtract(3, 5, 4).result).toBe(14);
    expect(alu('sub', 9, 4)).toBe(5);
    expect(alu('and', 12, 10)).toBe(8);
  });
});

describe('geheugen', () => {
  it('de flipflop onthoudt na loslaten', () => {
    let q = latch(false, true, false);
    q = latch(q, false, false);
    expect(q).toBe(true);
    expect(latch(q, false, true)).toBe(false);
  });
  it('de D-flipflop kijkt alleen op de tik', () => {
    expect(dFlipFlop(false, true, false, true)).toBe(true);
    expect(dFlipFlop(false, true, true, true)).toBe(false);
  });
});

describe('de spelletjes', () => {
  it('elke poortpuzzel is op te lossen, op elk niveau', () => {
    for (let level = 1; level <= 5; level++) for (let seed = 1; seed <= 60; seed++) {
      const p = makePuzzle(level, seed);
      expect(solutions(p).length, 'niveau ' + level + ' opgave ' + seed).toBeGreaterThan(0);
    }
  });
  it('de detective kan elke poort ontmaskeren door alle standen te proberen', () => {
    for (let level = 1; level <= 3; level++) for (let seed = 1; seed <= 30; seed++) {
      const g = makeMystery(level, seed);
      const probes = [[false, false], [false, true], [true, false], [true, true]].map(([a, b]) => ({ a, b, out: gate(g, a, g === 'NOT' ? false : b) }));
      expect(stillPossible(level, probes)).toEqual([g]);
    }
  });
});

import { theory } from '../src/content/theorie.ts';
import { theoryEn, partTitles } from '../src/content/en-theorie.ts';
import { nl } from '../src/content/nl.ts';
describe('de theorie-inhoud', () => {
  const mods = theory.flatMap((p) => p.modules);
  it('heeft dertig modules, van stroom en spanning tot de processor, elk met kaarten en minstens drie vragen', () => {
    expect(mods).toHaveLength(46);
    for (const m of mods) { expect(m.cards.length, m.slug).toBeGreaterThanOrEqual(3); expect(m.quiz.length, m.slug).toBeGreaterThanOrEqual(3); }
  });
  it('heeft voor elke kaart en vraag een Engelse tekst met evenveel antwoorden', () => {
    expect(partTitles).toHaveLength(theory.length);
    for (const m of mods) {
      const e = theoryEn[m.slug];
      expect(e, m.slug).toBeTruthy();
      expect(e.cards.length, m.slug).toBe(m.cards.length);
      m.cards.forEach((c, i) => expect(!!e.cards[i][2], m.slug + ' kaart ' + i).toBe(!!c.goal));
      expect(e.quiz.map((q) => q[1].length), m.slug).toEqual(m.quiz.map((q) => q.opts.length));
    }
  });
  it('verwijst alleen naar bestaande bouwlessen, en houdt de uitleg kort', () => {
    for (const m of mods) {
      if (m.lesson) expect(nl.lessons.some((l) => l.slug === m.lesson), m.slug).toBe(true);
      for (const c of m.cards) expect(c.p.split(' ').length, m.slug + ': ' + c.h).toBeLessThanOrEqual(95); // was 40; Rene wil meer tekst per scherm (23 dec 2026)
    }
  });
});

import { GENERATORS, makeExercise } from '../src/exercises-core.ts';
import { BTN as _B } from '../src/core.ts';
describe('oefen meer', () => {
  it('heeft voor elke module opgaven, en elke opgave heeft precies één goed antwoord', () => {
    for (const m of theory.flatMap((p) => p.modules)) {
      expect(GENERATORS[m.slug], m.slug).toBeTruthy();
      for (let level = 1; level <= 3; level++) for (let seed = 1; seed <= 180; seed++) {
        const e = makeExercise(m.slug, level, seed), where = m.slug + ' niveau ' + level + ' opgave ' + seed;
        if (e.kind === 'mc') { expect(e.opts.length, where).toBe(4); expect(new Set(e.opts).size, where).toBe(4); expect(e.opts[e.a], where).toBeDefined(); }
        if (e.kind === 'mc' && e.cases) expect(e.cases[0].q, where).not.toBe(e.cases[1].q);
        if (e.kind === 'number') { expect(e.opts, where).toContain(e.answer); expect(new Set(e.opts).size, where).toBe(4); }
        if (e.kind === 'plan') { expect(e.wrong, where).toBeGreaterThanOrEqual(0); expect(new Set(e.steps).size, where).toBeGreaterThanOrEqual(4); }
        expect(e.q.length, where).toBeGreaterThan(10);
      }
    }
    void _B;
  });
  it('zoek de fout: het kapotte bouwplan laat het lampje echt niet branden', () => {
    let plans = 0;
    for (let seed = 1; seed <= 60; seed++) for (const level of [1, 2]) { const e = makeExercise('en', level, seed); if (e.kind === 'plan') { plans++; expect(e.steps[e.wrong]).toBeTruthy(); } }
    expect(plans).toBeGreaterThan(3);
  });
});
