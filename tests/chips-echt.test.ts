import { describe, expect, it } from 'vitest';
import { CHIP, LED, PWR, TG, W, settle, type Circuit, type Mem, type State } from '../src/core.ts';

/**
 * De simulator doet wat de echte chip doet, ook bij de pootjes die een les niet gebruikt.
 * Zo werkt een schakeling die op het scherm klopt ook op het prikbord.
 */
const circuit = (add: Circuit['steps'][number]['add']): Circuit => ({ steps: [{ add: [PWR('L'), ...add] }], inputs: [], logic: () => ({}), checks: [] });
const run = (c: Circuit) => {
  let mem: Mem = {};
  return (st: State) => { const r = settle(c, st, mem); mem = r.mem; return r.leds; };
};
const pulse = (step: (st: State) => unknown, st: State, n: number): void => {
  for (let i = 0; i < n; i++) { step({ ...st, K: false }); step({ ...st, K: true }); }
};

describe('echte chipgedrag', () => {
  it('74HC74: PRE en CLR allebei laag maakt Q en niet-Q allebei hoog', () => {
    const c = circuit([CHIP('74HC74', 1, 'U1'), W('j1', 'L+'), W('a7', 'L-'), W('a1', 'L-'), W('a4', 'L-'), W('a2', 'L-'), W('a3', 'L-'),
      LED('a5', 'L-', 'red', 'Q'), LED('a6', 'L-', 'red', 'NQ')]);
    const leds = run(c)({});
    expect([leds.Q, leds.NQ]).toEqual([1, 1]);
  });

  it('74HC161: RCO wordt hoog bij 15, alleen als ENT hoog is', () => {
    const c = circuit([CHIP('74HC161', 1, 'U1'), W('j1', 'L+'), W('a8', 'L-'), W('a1', 'L+'), TG('a2', 'K', 'L'),
      W('a3', 'L-'), W('a4', 'L-'), W('a5', 'L-'), W('a6', 'L-'), W('a7', 'L+'), W('j8', 'L+'), TG('j7', 'T', 'L'),
      LED('j2', 'L-', 'red', 'RCO')]);
    const step = run(c);
    step({ K: false, T: true });
    pulse(step, { T: true }, 14);
    expect(step({ K: true, T: true }).RCO).toBe(0);
    pulse(step, { T: true }, 1);
    expect(step({ K: true, T: true }).RCO).toBe(1);
    expect(step({ K: true, T: false }).RCO).toBe(0);
    pulse(step, { T: true }, 1);
    expect(step({ K: true, T: true }).RCO).toBe(0);
  });

  it('74HC4017: CO is hoog bij 0 tot en met 4 en laag bij 5 tot en met 9', () => {
    const c = circuit([CHIP('74HC4017', 1, 'U1'), W('j1', 'L+'), W('a8', 'L-'), TG('j3', 'K', 'L'), W('j4', 'L-'), W('j2', 'L-'),
      LED('j5', 'L-', 'red', 'CO')]);
    const step = run(c), co: number[] = [];
    step({ K: false });
    for (let i = 0; i < 10; i++) { co.push(step({ K: false }).CO); step({ K: true }); }
    expect(co).toEqual([1, 1, 1, 1, 1, 0, 0, 0, 0, 0]);
  });
});

describe('het lettervenster (HD44780)', () => {
  it('laat de tweede regel pas zien na commando 56', async () => {
    const { LCD_START, lcdApply, lcdLeds } = await import('../src/core.ts');
    let st = lcdApply(LCD_START(), 0, 12);
    st = lcdApply(st, 0, 192);
    st = lcdApply(st, 1, 72);
    expect(lcdLeds('S', st)['~S.16']).toBe(32);
    st = lcdApply(st, 0, 56);
    expect(lcdLeds('S', st)['~S.16']).toBe(72);
  });
});
