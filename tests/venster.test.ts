import { describe, expect, it } from 'vitest';
import { MIN_H, MIN_W, startVenster, velHoogte, vensterInBeeld } from '../src/venster.ts';

describe('het uitlegvenster', () => {
  it('blijft helemaal in beeld, hoe ver je het ook sleept', () => {
    expect(vensterInBeeld({ x: 2000, y: -50, w: 400, h: 300 }, 1366, 800)).toEqual({ x: 958, y: 8, w: 400, h: 300 });
    expect(vensterInBeeld({ x: -300, y: 900, w: 400, h: 300 }, 1366, 800)).toEqual({ x: 8, y: 492, w: 400, h: 300 });
  });
  it('wordt niet kleiner dan leesbaar en niet groter dan het scherm', () => {
    const small = vensterInBeeld({ x: 100, y: 100, w: 50, h: 40 }, 1366, 800);
    expect([small.w, small.h]).toEqual([MIN_W, MIN_H]);
    const big = vensterInBeeld({ x: 0, y: 0, w: 5000, h: 5000 }, 1366, 800);
    expect([big.w, big.h]).toEqual([1350, 784]);
  });
  it('begint rechts naast de les, en op een telefoon tussen een kwart en bijna het hele scherm', () => {
    const r = startVenster(1366, 800);
    expect(r.x + r.w).toBeLessThanOrEqual(1366 - 8);
    expect(r.x).toBeGreaterThan(683);
    expect(velHoogte(0.1)).toBe(0.25);
    expect(velHoogte(2)).toBe(0.95);
  });
});
