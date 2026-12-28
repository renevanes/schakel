import { describe, expect, it } from 'vitest';
import { Runner, emptyProgram, toPython, type Kit, type Program } from '../src/code-core.ts';
import { SENSOR_CHAPTERS, SENSOR_LESSONS } from '../src/content/sensor-lessen.ts';
import { PATHS, findCodeLesson, pathItems } from '../src/paths.ts';
import { SDATA_LESSONS } from '../src/content/sensor-data-lessen.ts';
import { nl } from '../src/content/nl.ts';
import { PAD_VERHALEN } from '../src/content/pad-verhaal.ts';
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
  it('zet getallen in de grafiek, deelt zonder komma en geeft een sensor met ruis wisselende metingen', () => {
    const p: Program = { ...emptyProgram(), steeds: [{ k: 'grafiek', e: { k: 'reken', op: '/', a: { k: 'sensor', s: 'pin0' }, b: { k: 'getal', v: 3 } } }, { k: 'wacht', ms: 100 }] };
    const calm = new Runner(p, 1, undefined, { parts: [{ pin: 0, kind: 'vocht' }] }); calm.set('pin0', 100); calm.advance(1000);
    expect(new Set(calm.board.plot)).toEqual(new Set([33]));
    const noisy = new Runner(p, 1, undefined, { parts: [{ pin: 0, kind: 'vocht', ruis: 60 }] }); noisy.set('pin0', 100); noisy.advance(1000);
    expect(new Set(noisy.board.plot).size).toBeGreaterThan(2);
    const zero: Program = { ...emptyProgram(), start: [{ k: 'grafiek', e: { k: 'reken', op: '/', a: { k: 'getal', v: 5 }, b: { k: 'getal', v: 0 } } }] };
    const r = new Runner(zero); r.advance(50);
    expect(r.board.plot).toEqual([0]);
    const py = toPython(p);
    expect(py).toContain('def deel(a, b):');
    expect(py).toContain('print((deel(pin0.read_analog(), 3),))');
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
    expect(l.check(() => new Runner(l.solution, 1, undefined, l.kit, l.omgeving))).toBeNull();
    expect(l.check(() => new Runner(emptyProgram(), 1, undefined, l.kit, l.omgeving))).not.toBeNull();
  });
  it('heeft geldige hoofdstukken en staat in Zelf apparaten maken', () => {
    for (const l of SENSOR_LESSONS) expect(SENSOR_CHAPTERS.some((c) => c.key === l.chapter), l.slug).toBe(true);
    const items = pathItems(nl, PATHS.find((p) => p.key === 'maken')!);
    const code = SENSOR_LESSONS.map((l) => l.slug), at = code.findIndex((s) => SENSOR_LESSONS.find((l) => l.slug === s)!.chapter === 'data');
    const mine = [...verhaal('sensoren'), ...code.slice(0, at), ...SDATA_LESSONS.map((l) => l.slug), ...code.slice(at)];
    expect(items.map((i) => i.slug).filter((s) => mine.includes(s))).toEqual(mine);
    expect(items.filter((i) => i.chapter.key === 'data').map((i) => i.slug)).toEqual(['data-grafiek-lezen', 'data-hoe-een-database-zoekt', 'data-tabellen-en-valkuilen', 'data-tekens-en-emojis', 'temperatuurlogger', 'vochtgrafiek']);
    expect(findCodeLesson('plantenwachter')?.path.key).toBe('maken');
  });
});
