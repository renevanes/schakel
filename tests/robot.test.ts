import { describe, expect, it } from 'vitest';
import { Robot, Runner, emptyProgram, toPython, box, type World } from '../src/code-core.ts';
import { ROBOT_CHAPTERS, ROBOT_LESSONS } from '../src/content/robot-lessen.ts';
import { PATHS, findCodeLesson, pathItems } from '../src/paths.ts';
import { nl } from '../src/content/nl.ts';
import { PAD_VERHALEN } from '../src/content/pad-verhaal.ts';
const verhaal = (k: string): string[] => PAD_VERHALEN.find((v) => v.pad === k)!.lessons.map((l) => l.slug);

const open: World = { w: 200, h: 200, walls: box(0, 0, 200, 200), start: { x: 100, y: 100, h: 0 } };

describe('de robotauto', () => {
  it('rijdt rechtdoor als beide wielen even hard draaien', () => {
    const r = new Robot(open);
    r.drive(50, 50);
    for (let i = 0; i < 100; i++) r.step(10);
    expect(r.x).toBeCloseTo(115, 0);
    expect(r.y).toBeCloseTo(100, 5);
  });
  it('draait op zijn plek als de wielen tegen elkaar in draaien', () => {
    const r = new Robot(open);
    r.drive(30, -30);
    for (let i = 0; i < 70; i++) r.step(10);
    expect(Math.hypot(r.x - 100, r.y - 100)).toBeLessThan(0.5);
    expect(Math.abs(r.h)).toBeCloseTo(Math.PI / 2, 1);
  });
  it('botst tegen een muur en meet de afstand ernaartoe', () => {
    const r = new Robot({ ...open, start: { x: 170, y: 100, h: 0 } });
    expect(r.sense('afstand')).toBeGreaterThan(20);
    expect(r.sense('afstand')).toBeLessThan(35);
    r.drive(80, 80);
    for (let i = 0; i < 300; i++) r.step(10);
    expect(r.bumps).toBe(1);
    expect(r.x).toBeLessThan(200);
  });
});

describe('de robotlessen', () => {
  it.each(ROBOT_LESSONS.map((l) => [l.slug, l] as const))('%s: het voorbeeld slaagt, een leeg programma niet', (_, l) => {
    expect(l.check(() => new Runner(l.solution, 1, l.world))).toBeNull();
    expect(l.check(() => new Runner(emptyProgram(), 1, l.world))).not.toBeNull();
  });
  it('heeft bij elke les een speelveld, een geldig hoofdstuk en uitleg in twee talen', () => {
    for (const l of ROBOT_LESSONS) {
      expect(l.world, l.slug).toBeTruthy();
      expect(ROBOT_CHAPTERS.some((c) => c.key === l.chapter), l.slug).toBe(true);
      for (const s of l.steps) { expect(s.text[0] && s.text[1] && s.why[0] && s.why[1], l.slug).toBeTruthy(); }
      expect(l.snap[1].length, l.slug).toBeGreaterThan(20);
    }
  });
  it('maakt Python voor de Cutebot met de motorhulp erbij', () => {
    const py = toPython(ROBOT_LESSONS.find((l) => l.slug === 'stop-voor-de-muur')!.solution);
    expect(py).toContain('def motoren(');
    expect(py).toContain('def afstand(');
    expect(py).toContain('motoren(50, 50)');
  });
  it('staan in Zelf apparaten maken en zijn te vinden', () => {
    const maken = PATHS.find((p) => p.key === 'maken')!, mine = [...verhaal('robots'), ...ROBOT_LESSONS.map((l) => l.slug)];
    const items = pathItems(nl, maken).filter((i) => mine.includes(i.slug));
    expect(items.map((i) => i.slug)).toEqual(mine);
    expect(items.every((i) => i.href === (i.slug.startsWith('verhaal-') ? '#' : '#code-') + i.slug)).toBe(true);
    expect(findCodeLesson('volg-de-lijn')?.path.key).toBe('maken');
    expect(findCodeLesson('hallo-bordje')?.path.key).toBe('maken');
  });
});
