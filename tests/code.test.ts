import { describe, expect, it } from 'vitest';
import { IMAGES, Runner, decodeProgram, emptyProgram, encodeProgram, glyph, isGlyph, isImage, screen, toPython, type Program } from '../src/code-core.ts';
import { CODE_CHAPTERS, CODE_LESSONS } from '../src/content/code-lessen.ts';

describe('het nagebootste bordje', () => {
  it('laat een plaatje zien bij start', () => {
    const p = emptyProgram(); p.start.push({ k: 'plaatje', p: 'hart' });
    const r = new Runner(p); r.advance(50);
    expect(isImage(r.board.leds, 'hart')).toBe(true);
  });
  it('reageert op knoppen en onthoudt een variabele', () => {
    const p: Program = { ...emptyProgram(), knopA: [{ k: 'verhoog', n: 'x', e: { k: 'getal', v: 2 } }, { k: 'toongetal', e: { k: 'var', n: 'x' } }] };
    const r = new Runner(p); r.advance(50);
    r.press('A'); r.advance(100); expect(isGlyph(r.board.leds, '2')).toBe(true);
    r.press('A'); r.advance(100); expect(isGlyph(r.board.leds, '4')).toBe(true);
  });
  it('wacht echt, en een lus zonder wachten loopt niet vast', () => {
    const p: Program = { ...emptyProgram(), steeds: [{ k: 'plaatje', p: 'ja' }, { k: 'wacht', ms: 1000 }, { k: 'plaatje', p: 'nee' }, { k: 'wacht', ms: 1000 }] };
    const r = new Runner(p); r.advance(500); expect(isImage(r.board.leds, 'ja')).toBe(true);
    r.advance(1000); expect(isImage(r.board.leds, 'nee')).toBe(true);
    const busy = new Runner({ ...emptyProgram(), steeds: [{ k: 'verhoog', n: 'x', e: { k: 'getal', v: 1 } }] });
    busy.advance(1000); expect(busy.board.vars.x).toBeGreaterThan(10);
  });
  it('heeft een lettertype voor alle cijfers en letters, allemaal anders', () => {
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    expect(new Set(chars.map(glyph)).size).toBe(chars.length);
    for (const p of Object.values(IMAGES)) expect(p).toMatch(/^([0-9]{5}:){4}[0-9]{5}$/);
  });
  it('schrijft Python voor de micro:bit', () => {
    const py = toPython(CODE_LESSONS.find((l) => l.slug === 'teller')!.solution);
    expect(py).toContain('from microbit import *');
    expect(py).toContain('if button_a.was_pressed():');
    expect(py).toContain('tellen += 1');
    expect(py).toMatch(/while True:\n/);
    expect(toPython(CODE_LESSONS.find((l) => l.slug === 'dobbelsteen')!.solution)).toContain('random.randint(1, 6)');
    expect(toPython(emptyProgram())).toContain('    sleep(20)');
  });
  it('deelt een programma als code en leest het terug', () => {
    for (const l of CODE_LESSONS) expect(decodeProgram(encodeProgram(l.solution))).toEqual(l.solution);
    expect(decodeProgram('onzin')).toBeNull();
  });
});

describe('de lessen Programmeren', () => {
  it('halen met het voorbeeldprogramma allemaal hun doel', () => {
    for (const l of CODE_LESSONS) expect(l.check(() => new Runner(l.solution, 1, l.world, l.kit, l.omgeving)), l.slug).toBeNull();
  });
  it('keuren een leeg programma af, met uitleg in beide talen', () => {
    for (const l of CODE_LESSONS) {
      const why = l.check(() => new Runner(emptyProgram(), 1, l.world, l.kit, l.omgeving));
      expect(why, l.slug).not.toBeNull();
      expect(why![0].length).toBeGreaterThan(20); expect(why![1].length).toBeGreaterThan(20); expect(why![0]).not.toBe(why![1]);
    }
  });
  it('hebben unieke namen, een bestaand hoofdstuk en uitleg bij elke stap', () => {
    expect(new Set(CODE_LESSONS.map((l) => l.slug)).size).toBe(CODE_LESSONS.length);
    for (const l of CODE_LESSONS) {
      expect(CODE_CHAPTERS.some((c) => c.key === l.chapter), l.slug).toBe(true);
      expect(l.steps.length).toBeGreaterThanOrEqual(2);
      for (const s of l.steps) for (const w of [s.text, s.why]) { expect(w[0]).not.toBe(w[1]); expect(w[1].length).toBeGreaterThan(10); }
      for (const lv of ['bouwer', 'maker'] as const) for (const k of ['learn', 'snap'] as const) expect(l.levels[lv][k][0]).not.toBe(l.levels[lv][k][1]);
    }
    for (const c of CODE_CHAPTERS) expect(CODE_LESSONS.some((l) => l.chapter === c.key), c.key).toBe(true);
  });
  it('herkent een programma dat net niet klopt', () => {
    const dice = CODE_LESSONS.find((l) => l.slug === 'dobbelsteen')!;
    const wrong: Program = { ...emptyProgram(), schud: [{ k: 'toongetal', e: { k: 'willekeurig', min: 1, max: 9 } }] };
    expect(dice.check(() => new Runner(wrong))).not.toBeNull();
    expect(screen(new Runner(wrong).board.leds)).toBe('00000:00000:00000:00000:00000');
  });
});
