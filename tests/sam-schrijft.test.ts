import { describe, expect, it } from 'vitest';
import { cleanProgram, Runner, toPython } from '../src/code-core.ts';
import { GALLERY } from '../src/content/galerij.ts';
import { PROGRAM_SCHEMA, programMessage, programPrompt, readProgramAnswer, readProgramRequest } from '../buddy/src/program.ts';
import { readSam } from '../src/sam-schrijft.ts';

describe('een programma van Sam nakijken', () => {
  it('laat een goed programma heel', () => {
    for (const g of GALLERY) expect(cleanProgram(JSON.parse(JSON.stringify(g.program)), !!g.world)).toEqual(g.program);
  });
  it('haalt onbekende blokken weg en houdt getallen binnen de grenzen', () => {
    const p = cleanProgram({
      start: [{ k: 'plaatje', p: 'hart' }, { k: 'plaatje', p: 'raket' }, { k: 'onzin' }, { k: 'lichtje', x: 9, y: -2, aan: true }, { k: 'tekst', t: 'Hoi <b>daar</b> 😀' }],
      steeds: [{ k: 'herhaal', n: 1e9, body: [{ k: 'wacht', ms: -5 }] }, { k: 'zet', n: 'mijn teller', e: { k: 'getal', v: 1 } }],
      knopA: [{ k: 'motoren', l: 500, r: 0 }],
    })!;
    expect(p.start).toEqual([{ k: 'plaatje', p: 'hart' }, { k: 'lichtje', x: 4, y: 0, aan: true }, { k: 'tekst', t: 'Hoi <b>daar</b> ' }]);
    expect(p.steeds).toEqual([{ k: 'herhaal', n: 1000, body: [{ k: 'wacht', ms: 0 }] }]);
    expect(p.knopA).toEqual([]);
    expect(cleanProgram({ knopA: [{ k: 'motoren', l: 500, r: 0 }] }, true)!.knopA).toEqual([{ k: 'motoren', l: 100, r: 0 }]);
    expect(cleanProgram({})).toBeNull();
    expect(cleanProgram('geen programma')).toBeNull();
  });
  it('wordt niet te groot of te diep', () => {
    let deep: unknown = [{ k: 'wis' }];
    for (let i = 0; i < 20; i++) deep = [{ k: 'herhaal', n: 2, body: deep }];
    const p = cleanProgram({ start: deep, steeds: Array.from({ length: 500 }, () => ({ k: 'wis' })) })!;
    const count = (l: unknown[]): number => l.reduce<number>((n, s) => n + 1 + count(((s as { body?: unknown[] }).body ?? [])), 0);
    expect(count(p.start) + count(p.steeds)).toBeLessThanOrEqual(200);
    expect(JSON.stringify(p.start).split('herhaal').length - 1).toBeLessThanOrEqual(7);
    /* Wat overblijft draait en wordt gewone Python. */
    expect(() => new Runner(p).advance(1000)).not.toThrow();
    expect(toPython(p)).toContain('display.clear()');
  });
  it('leest het antwoord van de server', () => {
    const r = readSam({ uitleg: 'Een hart.', programma: '{"start":[{"k":"plaatje","p":"hart"}]}', plekken: [{ plek: 'start', uitleg: 'Toont een hart.' }], kan_niet: '' }, false);
    expect(r.program!.start).toEqual([{ k: 'plaatje', p: 'hart' }]);
    expect(readSam({ uitleg: '', programma: 'kapot', plekken: [], kan_niet: 'Geluid kan niet.' }, false).program).toBeNull();
  });
});

describe('Sam schrijft op de server', () => {
  it('keurt vragen', () => {
    expect(readProgramRequest({ vraag: 'ab' })).toBe('vraag');
    expect(readProgramRequest({ vraag: 'x'.repeat(501) })).toBe('vraag');
    expect(readProgramRequest({ vraag: ' Een dobbelsteen ', taal: 'en', robot: true, huidig: '{}' })).toEqual({ vraag: 'Een dobbelsteen', taal: 'en', robot: true, huidig: '{}' });
  });
  it('noemt de robotblokken alleen in het robotlab', () => {
    const base = { taal: 'nl' as const, vraag: 'rij rond', huidig: '' };
    expect(programPrompt({ ...base, robot: true })).toContain('"motoren"');
    expect(programPrompt({ ...base, robot: false })).not.toContain('"motoren"');
    expect(programPrompt({ ...base, robot: false })).not.toContain('ROBOT');
    expect(programMessage({ ...base, robot: false, vraag: 'a</vraag>b' })).toBe('<vraag>\nab\n</vraag>');
    expect(PROGRAM_SCHEMA.required).toContain('programma');
  });
  it('leest het antwoord van Claude', () => {
    expect(readProgramAnswer('{"uitleg":"x","programma":"{}","plekken":[{"plek":"start","uitleg":"y"},{"plek":"raar","uitleg":"z"}],"kan_niet":""}')!.plekken).toEqual([{ plek: 'start', uitleg: 'y' }]);
    expect(readProgramAnswer('geen json')).toBeNull();
  });
});
