import { describe, expect, it } from 'vitest';
import { EXAMPLES, fresh, run, tick } from '../src/cpu8.ts';

const memory = (i: number): number[] => {
  const mem = Array<number>(16).fill(0);
  EXAMPLES[i][1].forEach(([p, v]) => { mem[p] = v; });
  return mem;
};

describe('de computer van Schakel op je scherm', () => {
  it('rekent 6 × 7 uit met hetzelfde programma als de les Jouw programma', () => {
    const c = run(memory(0));
    expect(c.halted).toBe(true);
    expect(c.out).toBe(42);
  });

  it('telt af van 9 naar 0 en stopt dan', () => {
    const mem = memory(2), shown: number[] = [];
    let c = fresh();
    while (!c.halted && c.ticks < 500) {
      const show = !c.fetch && c.ir >> 4 === 5;
      c = tick(c, mem);
      if (show) shown.push(c.out);
    }
    expect(shown).toEqual([9, 8, 7, 6, 5, 4, 3, 2, 1, 0]);
    expect(c.halted).toBe(true);
  });

  it('wisselt Halen en Doen af en stopt op opdracht 0', () => {
    const mem = Array<number>(16).fill(0);
    mem[0] = 0x2f; mem[1] = 0x2f; mem[15] = 200;
    let c = tick(fresh(), mem);
    expect(c.fetch).toBe(false);
    c = tick(c, mem);
    expect(c.a).toBe(200);
    c = tick(tick(c, mem), mem);
    expect(c.a).toBe(144);
    expect(c.over).toBe(1);
    expect(run(Array<number>(16).fill(0)).ticks).toBe(1);
  });
});

describe('spring als nul op je scherm', () => {
  it('rekent 6 × 7 met hetzelfde programma als de les Spring als nul, en 0 × 7 = 0', () => {
    const i = EXAMPLES.findIndex(([label]) => label.includes('Spring als nul'));
    expect(run(memory(i)).out).toBe(42);
    const zero = memory(i); zero[12] = 0;
    const c = run(zero);
    expect(c.halted).toBe(true);
    expect(c.out).toBe(0);
  });
});
