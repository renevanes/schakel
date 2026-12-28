import { describe, expect, it } from 'vitest';
import { Runner, emptyProgram } from '../src/code-core.ts';
import { CHALLENGES, challengeOfMonth } from '../src/content/uitdagingen.ts';
import { robotWorld, ROBOT_WORLDS } from '../src/content/robot-lessen.ts';

describe('de uitdaging van de maand', () => {
  it('heeft voor elke maand precies één uitdaging', () => {
    expect(CHALLENGES.map((c) => c.month).sort((a, b) => a - b)).toEqual([...Array(12).keys()]);
    expect(new Set(CHALLENGES.map((c) => c.key)).size).toBe(12);
    expect(challengeOfMonth(new Date(2026, 11, 8)).key).toBe('feestverlichting');
  });
  it.each(CHALLENGES.map((c) => [c.key, c] as const))('%s: de oplossing slaagt, een leeg programma niet', (_, c) => {
    const world = c.world ? robotWorld(c.world).world : undefined;
    if (c.world) expect(ROBOT_WORLDS.some((w) => w.key === c.world)).toBe(true);
    expect(c.check(() => new Runner(c.solution, 1, world))).toBeNull();
    expect(c.check(() => new Runner(emptyProgram(), 1, world))).not.toBeNull();
  });
});
