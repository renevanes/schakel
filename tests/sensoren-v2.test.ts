import { describe, expect, it } from 'vitest';
import { AARDVELD, MAGNEET_MAX, Runner, cleanProgram, emptyProgram, magneetVeld, toPython, verloopOp, type Omgeving, type Program } from '../src/code-core.ts';

const sensor = (s: 'geluid' | 'magneet' | 'temperatuur') => ({ k: 'sensor' as const, s });
const show = (s: 'geluid' | 'magneet' | 'temperatuur'): Program => ({ ...emptyProgram(), steeds: [{ k: 'zet', n: 'x', e: sensor(s) }] });
const THEE: Omgeving = { temperatuur: { van: 80, naar: 20, halftijd: 300 } };

describe('geluid en magneet, zoals op de micro:bit V2', () => {
  it('leest het geluidsniveau en het magneetveld', () => {
    const r = new Runner(show('geluid')); r.advance(50);
    expect(r.board.vars.x).toBe(20);
    r.set('geluid', 180); r.advance(50);
    expect(r.board.vars.x).toBe(180);
    const m = new Runner(show('magneet')); m.advance(50);
    expect(m.board.vars.x).toBe(AARDVELD);
    m.set('magneet', magneetVeld(5)); m.advance(50);
    expect(m.board.vars.x).toBe(magneetVeld(5));
  });
  it('heeft een magneetveld dat sterker wordt naarmate de magneet dichterbij komt, tot de grens van de chip', () => {
    const cms = [30, 20, 10, 5, 3, 2, 1];
    const v = cms.map(magneetVeld);
    for (let i = 1; i < v.length; i++) expect(v[i]).toBeGreaterThanOrEqual(v[i - 1]);
    expect(magneetVeld(30)).toBeLessThan(AARDVELD * 1.05);
    expect(magneetVeld(5)).toBeGreaterThan(AARDVELD * 3);
    expect(magneetVeld(1)).toBe(MAGNEET_MAX);
  });
  it('vertaalt de nieuwe sensoren naar Python voor de micro:bit', () => {
    const p: Program = { ...emptyProgram(), steeds: [{ k: 'grafiek', e: sensor('geluid') }, { k: 'als', c: { k: 'vergelijk', op: '>', a: sensor('magneet'), b: { k: 'getal', v: 100000 } }, dan: [{ k: 'plaatje', p: 'ja' }], anders: [] }] };
    const py = toPython(p);
    expect(py).toContain('print((microphone.sound_level(),))');
    expect(py).toContain('if compass.get_field_strength() > 100000:');
    expect(py).toContain('from microbit import *');
  });
  it('houdt de nieuwe sensoren bij het nakijken van een programma van buiten', () => {
    const p = cleanProgram({ steeds: [{ k: 'toongetal', e: { k: 'sensor', s: 'geluid' } }, { k: 'toongetal', e: { k: 'sensor', s: 'magneet' } }, { k: 'toongetal', e: { k: 'sensor', s: 'onzin' } }] });
    expect(p!.steeds).toEqual([{ k: 'toongetal', e: sensor('geluid') }, { k: 'toongetal', e: sensor('magneet') }]);
  });
});

describe('een temperatuur die verloopt', () => {
  it('koelt af volgens een halftijd: het verschil met de kamer halveert steeds', () => {
    const v = THEE.temperatuur!;
    expect(verloopOp(v, 0)).toBe(80);
    expect(verloopOp(v, 300000)).toBeCloseTo(50);
    expect(verloopOp(v, 600000)).toBeCloseTo(35);
    expect(verloopOp(v, 6000000)).toBeCloseTo(20, 0);
  });
  it('geeft een programma dat elke minuut meet een echte afkoelkromme', () => {
    const p: Program = { ...emptyProgram(), steeds: [{ k: 'grafiek', e: sensor('temperatuur') }, { k: 'wacht', ms: 60000 }] };
    const r = new Runner(p, 1, undefined, undefined, THEE);
    r.advance(30 * 60000);
    const v = r.board.plot;
    expect(v.length).toBe(30);
    expect(v[0]).toBe(80);
    expect(v[5]).toBe(Math.round(verloopOp(THEE.temperatuur!, 5 * 60000)));
    expect(v[29]).toBeLessThan(23);
    /* Eerst snel, dan steeds langzamer: zo ziet een afkoelkromme eruit. */
    for (let i = 1; i < v.length; i++) expect(v[i]).toBeLessThanOrEqual(v[i - 1]);
    expect(v[0] - v[5]).toBeGreaterThan(v[20] - v[25]);
  });
  it('laat het verloop winnen van een schuifje, en zet andere sensoren op hun beginwaarde', () => {
    const r = new Runner(show('temperatuur'), 1, undefined, undefined, { ...THEE, begin: { geluid: 90 } });
    expect(r.board.geluid).toBe(90);
    r.set('temperatuur', 0); r.advance(300000);
    expect(r.board.vars.x).toBe(50);
    expect(r.board.temperatuur).toBeCloseTo(50);
  });
  it('kan ook opwarmen, zoals een koud blikje in de kamer', () => {
    const r = new Runner(show('temperatuur'), 1, undefined, undefined, { temperatuur: { van: 5, naar: 20, halftijd: 600 } });
    r.advance(50); expect(r.board.vars.x).toBe(5);
    r.advance(600000); expect(r.board.vars.x).toBe(13);
  });
  it('blijft zonder verloop gewoon het schuifje volgen', () => {
    const r = new Runner(show('temperatuur')); r.set('temperatuur', 30); r.advance(50);
    expect(r.board.vars.x).toBe(30);
  });
});
