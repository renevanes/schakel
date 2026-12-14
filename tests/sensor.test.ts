import { describe, expect, it } from 'vitest';
import { Runner, emptyProgram, toPython, type Kit, type Program } from '../src/code-core';
import { SENSOR_CHAPTERS, SENSOR_LESSONS } from '../src/content/sensor-lessen';
import { PATHS, findCodeLesson, pathItems } from '../src/paths';
import { nl } from '../src/content/nl';
import { PAD_VERHALEN } from '../src/content/pad-verhaal';
const verhaal = (k: string): string[] => PAD_VERHALEN.find((v) => v.pad === k)!.lessons.map((l) => l.slug);

describe('de aansluitingen', () => {
  it('zet een aansluiting aan en uit en draait een servo', () => {
    const p: Program = { ...emptyProgram(), knopA: [{ k: 'pin', p: 1, aan: true }, { k: 'servo', p: 2, hoek: 200 }], knopB: [{ k: 'pin', p: 1, aan: false }] };
    const r = new Runner(p); r.advance(50); r.press('A'); r.advance(100);
    expect(r.board.out[1]).toBe(1);
    expect(r.board.servo[2]).toBe(180);
    r.press('B'); r.advance(100);
    expect(r.board.out[1]).toBe(0);
  });
  it('maakt de grond natter zolang de pomp aanstaat', () => {
    const kit: Kit = { parts: [{ pin: 0, kind: 'vocht' }, { pin: 1, kind: 'pomp' }] };
    const r = new Runner({ ...emptyProgram(), start: [{ k: 'pin', p: 1, aan: true }] }, 1, undefined, kit);
    r.set('pin0', 100); r.advance(2000);
    expect(r.board.pin0).toBeGreaterThan(550);
    expect(r.board.pin0).toBeLessThan(650);
  });
  it('maakt Python met read_analog, write_digital en een servohulpje', () => {
    const py = toPython(SENSOR_LESSONS.find((l) => l.slug === 'codeslot')!.solution);
    expect(py).toContain('def servo(pin, hoek):');
    expect(py).toContain('servo(pin2, 90)');
    expect(toPython(SENSOR_LESSONS.find((l) => l.slug === 'plantenwachter')!.solution)).toMatch(/pin0\.read_analog\(\) < 300[\s\S]*pin1\.write_digital\(1\)/);
  });
});

describe('de sensorlessen', () => {
  it.each(SENSOR_LESSONS.map((l) => [l.slug, l] as const))('%s: het voorbeeld slaagt, een leeg programma niet', (_, l) => {
    expect(l.check(() => new Runner(l.solution, 1, undefined, l.kit))).toBeNull();
    expect(l.check(() => new Runner(emptyProgram(), 1, undefined, l.kit))).not.toBeNull();
  });
  it('heeft geldige hoofdstukken en staat in het pad Sensoren', () => {
    for (const l of SENSOR_LESSONS) expect(SENSOR_CHAPTERS.some((c) => c.key === l.chapter), l.slug).toBe(true);
    const items = pathItems(nl, PATHS.find((p) => p.key === 'sensoren')!);
    expect(items.map((i) => i.slug)).toEqual([...verhaal('sensoren'), ...SENSOR_LESSONS.map((l) => l.slug)]);
    expect(findCodeLesson('plantenwachter')?.path.key).toBe('sensoren');
  });
});
