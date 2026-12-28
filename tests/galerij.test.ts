import { describe, expect, it } from 'vitest';
import { Runner, decodeProgram, encodeProgram, toPython } from '../src/code-core.ts';
import { GALLERY } from '../src/content/galerij.ts';
import { robotWorld, ROBOT_WORLDS } from '../src/content/robot-lessen.ts';

describe('de galerij', () => {
  it.each(GALLERY.map((g) => [g.key, g] as const))('%s: draait zonder vast te lopen en past in een deellink', (_, g) => {
    if (g.world) expect(ROBOT_WORLDS.some((x) => x.key === g.world)).toBe(true);
    const r = new Runner(g.program, 1, g.world ? robotWorld(g.world).world : undefined);
    r.press('A'); r.shake(); r.advance(10000);
    expect(decodeProgram(encodeProgram(g.program))).toEqual(g.program);
    expect(toPython(g.program)).toContain('while True');
    expect(g.title[0] && g.title[1] && g.about[0] && g.about[1]).toBeTruthy();
  });
  it('laat de robots in de galerij niet botsen', () => {
    for (const g of GALLERY.filter((x) => x.world)) {
      const r = new Runner(g.program, 1, robotWorld(g.world!).world); r.advance(20000);
      expect(r.robot!.bumps, g.key).toBe(0);
      expect(r.robot!.odo, g.key).toBeGreaterThan(100);
    }
  });
});
