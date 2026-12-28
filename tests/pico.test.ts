import { describe, expect, it } from 'vitest';
import { Runner, emptyProgram, toPython, type Program } from '../src/code-core.ts';
import { PICO_CHAPTERS, PICO_LESSONS } from '../src/content/pico-lessen.ts';
import { PATHS, findCodeLesson, pathItems } from '../src/paths.ts';
import { nl } from '../src/content/nl.ts';
import { PAD_VERHALEN } from '../src/content/pad-verhaal.ts';
const verhaal = (k: string): string[] => PAD_VERHALEN.find((v) => v.pad === k)!.lessons.map((l) => l.slug);

const lesson = (slug: string) => PICO_LESSONS.find((l) => l.slug === slug)!;

describe('de Pico', () => {
  it('schrijft Toon getal en tekst in de shell in plaats van op een scherm', () => {
    const l = lesson('lampje-op-het-prikbord');
    const p: Program = { ...emptyProgram(), start: [{ k: 'tekst', t: 'HALLO' }, { k: 'toongetal', e: { k: 'getal', v: 42 } }] };
    const r = new Runner(p, 1, undefined, l.kit); r.advance(100);
    expect(r.board.shell).toEqual(['HALLO', '42']);
    expect(r.board.leds.every((x) => x === 0)).toBe(true);
  });
  it('maakt MicroPython voor de Pico met Pin, ADC en time', () => {
    const py = toPython(lesson('nachtlampje-pico').solution, lesson('nachtlampje-pico').kit);
    expect(py).toContain('from machine import Pin, ADC');
    expect(py).toContain('licht0 = ADC(26)');
    expect(py).toContain('lampje1 = Pin(15, Pin.OUT)');
    expect(py).toMatch(/if licht0\.read_u16\(\) \/\/ 64 < 300:\n\s+lampje1\.value\(1\)\n\s+else:\n\s+lampje1\.value\(0\)/);
    expect(py).toContain('    time.sleep_ms(20)');
    expect(py).not.toMatch(/microbit|display|pin\d\.write_digital/);
  });
  it('telt een knop alleen op het moment van indrukken, net als op het scherm', () => {
    const l = lesson('teller-in-de-shell'), py = toPython(l.solution, l.kit);
    expect(py).toContain('knop_a = Pin(16, Pin.IN, Pin.PULL_DOWN)');
    expect(py).toMatch(/nu = knop_a\.value\(\)\n {4}if nu and not was_a:\n {8}tellen \+= 1\n {8}print\(tellen\)\n {4}was_a = nu/);
    expect(py).toContain('was_a = 0');
  });
  it('gebruikt "LED" voor het lampje op de Pico zelf', () => {
    expect(toPython(lesson('hallo-pico').solution, lesson('hallo-pico').kit)).toContain('lampje0 = Pin("LED", Pin.OUT)');
  });
});

describe('de Pico-lessen', () => {
  it.each(PICO_LESSONS.map((l) => [l.slug, l] as const))('%s: het voorbeeld slaagt, een leeg programma niet', (_, l) => {
    expect(l.check(() => new Runner(l.solution, 1, undefined, l.kit))).toBeNull();
    expect(l.check(() => new Runner(emptyProgram(), 1, undefined, l.kit))).not.toBeNull();
    expect(l.kit?.board).toBe('pico');
  });
  it('gebruikt geen blokken die de Pico niet heeft', () => {
    for (const l of PICO_LESSONS) expect(JSON.stringify(l.solution), l.slug).not.toMatch(/"k":"(plaatje|lichtje|wis|motoren|servo)"|"s":"(licht|kompas|kantel)"/);
  });
  it('heeft geldige hoofdstukken en staat in Zelf apparaten maken, bij Verdieping', () => {
    for (const l of PICO_LESSONS) expect(PICO_CHAPTERS.some((c) => c.key === l.chapter), l.slug).toBe(true);
    const items = pathItems(nl, PATHS.find((p) => p.key === 'maken')!), mine = [...verhaal('pico'), ...PICO_LESSONS.map((l) => l.slug)];
    expect(items.map((i) => i.slug).filter((s) => mine.includes(s))).toEqual(mine);
    expect(findCodeLesson('stoplicht-pico')?.path.key).toBe('maken');
  });
});
