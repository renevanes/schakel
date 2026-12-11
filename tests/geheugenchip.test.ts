import { describe, expect, it } from 'vitest';
import { CHIP, LED, POWER_OFF, PWR, TG, W, allParts, checkCircuit, numState, onBoard, parseHole, pinHole, settle, type Chip, type Circuit, type Mem, type Part, type State } from '../src/core';
import { computer } from '../src/content/computer';

/**
 * Een geheugenchip (AS6C1008) met een poortje (74HC245) ervoor. P1-P4 kiezen de plek, D1-D8 het getal.
 * R hoog is lezen; R laag is schrijven: dan gaat het poortje open en zet het de draadjes D op de chip.
 */
function memoryBoard(gateAlwaysOpen = false): Circuit {
  const parts: Part[] = [
    PWR('L'), W('L+:40', 'R+:40'), W('L-:41', 'R-:41'),
    CHIP('AS6C1008', 1, 'M'),
    TG('a12', 'P1', 'L'), TG('a11', 'P2', 'L'), TG('a10', 'P3', 'L'), TG('a9', 'P4', 'L'),
    ...['a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a16'].map((h) => W(h, 'L-')),
    ...['j2', 'j5', 'j6', 'j7', 'j8', 'j9', 'j10', 'j11'].map((h) => W(h, 'R-')),
    W('j1', 'R+'), W('j3', 'R+'), TG('j4', 'R', 'R'),
    CHIP('74HC245', 20, 'G'),
    W('a20', 'L+'), W('a29', 'L-'), W('j20', 'R+'), gateAlwaysOpen ? W('j21', 'R-') : W('j21', 'i4'),
    ...Array.from({ length: 8 }, (_, i) => TG('a' + (21 + i), 'D' + (i + 1), 'L')),
    W('j22', 'b13'), W('j23', 'b14'), W('j24', 'b15'), W('j25', 'i16'), W('j26', 'i15'), W('j27', 'i14'), W('j28', 'i13'), W('j29', 'i12'),
    LED('a13', 'L-', 'red', 'Q1'), LED('a14', 'L-', 'red', 'Q2'), LED('a15', 'L-', 'red', 'Q3'),
    LED('j16', 'R-', 'red', 'Q4'), LED('j15', 'R-', 'red', 'Q5'), LED('j14', 'R-', 'red', 'Q6'), LED('j13', 'R-', 'red', 'Q7'), LED('j12', 'R-', 'red', 'Q8'),
  ];
  return { rows: 60, steps: [{ add: parts }], inputs: [], logic: () => ({}), checks: [], simulate: true };
}
const shown = (leds: Record<string, number>): number => Array.from({ length: 8 }, (_, i) => leds['Q' + (i + 1)] << i).reduce((a, b) => a + b, 0);
const at = (place: number, value: number, read: boolean): State => ({ ...numState('P', place, 4), ...numState('D', value), R: read });

describe('geheugenchip', () => {
  it('onthoudt per plek een getal en laat het bij lezen zien', () => {
    const c = memoryBoard();
    let mem: Mem = {};
    const run = (st: State): number => { const r = settle(c, st, mem); mem = r.mem; return shown(r.leds); };
    expect(run(at(3, 5, false))).toBe(5);
    run(at(3, 5, true));
    expect(run(at(9, 200, false))).toBe(200);
    run(at(9, 200, true));
    expect(run(at(3, 77, true))).toBe(5);
    expect(run(at(9, 0, true))).toBe(200);
    expect(run(at(0, 255, true))).toBe(0);
  });
  it('geeft een fout als het poortje en de chip tegelijk op de draadjes zetten', () => {
    expect(() => settle(memoryBoard(true), at(3, 5, true))).toThrow(/Twee uitgangen tegelijk/);
  });
  it('vergeet alles als de stroom eraf gaat', () => {
    const c = memoryBoard();
    let mem: Mem = settle(c, at(3, 5, false)).mem;
    mem = settle(c, at(3, 5, true), mem).mem;
    const off = settle(c, { ...at(3, 5, true), [POWER_OFF]: true }, mem);
    expect(shown(off.leds)).toBe(0);
    expect(shown(settle(c, at(3, 5, true), off.mem).leds)).toBe(0);
  });
});

describe('geheugen dat blijft', () => {
  const L = computer().nl.find((l) => l.slug === 'geheugen-dat-blijft')!;
  it('rekent zonder fouten na, ook na stroom eraf', () => {
    expect(L.sequence!.some((st) => st[POWER_OFF])).toBe(true);
    expect(checkCircuit(L)).toEqual([]);
  });
  it('schrijft niet als pootje 22 laag blijft', () => {
    const parts = allParts(L), eeprom = parts.find((p) => p.t === 'chip' && p.type === 'AT28C256') as Chip;
    const row = parseHole(pinHole(eeprom, 22));
    const toOe = (h: string) => { const x = parseHole(h); return x.board === row.board && x.row === row.row && 'fghij'.includes(x.col); };
    const wrong = parts.map((p) => (p.t === 'wire' && p.to && toOe(p.to) && parseHole(p.from).board === 2 ? W(p.to, onBoard(1, 'R-')) : p));
    expect(wrong.filter((p, i) => p !== parts[i])).toHaveLength(1);
    expect(checkCircuit({ ...L, steps: [{ add: wrong }] }).some((e) => e.includes('wijkt af'))).toBe(true);
  });
});

/** Eén chip met voeding links en rechts; elke ingang is een omzetdraadje, elke uitgang een lampje. */
function single(type: '74HC157' | '74HC138', inputs: Record<number, string>, outputs: number[], pins: number): Circuit {
  const half = pins / 2, hole = (n: number, col: 'a' | 'j') => col + (n <= half ? n : pins + 1 - n);
  const parts: Part[] = [PWR('L'), W('L+:40', 'R+:40'), W('L-:41', 'R-:41'), CHIP(type, 1, 'U'), W('a' + half, 'L-'), W('j1', 'R+')];
  for (const [n, id] of Object.entries(inputs)) { const p = +n; parts.push(TG(hole(p, p <= half ? 'a' : 'j'), id, p <= half ? 'L' : 'R')); }
  for (const p of outputs) parts.push(LED(hole(p, p <= half ? 'a' : 'j'), p <= half ? 'L-' : 'R-', 'red', 'Y' + p));
  return { steps: [{ add: parts }], inputs: [], logic: () => ({}), checks: [], simulate: true };
}

describe('kiezer 74HC157', () => {
  const c = single('74HC157', { 1: 'S', 15: 'E', 2: 'A1', 3: 'B1', 5: 'A2', 6: 'B2', 11: 'A3', 10: 'B3', 14: 'A4', 13: 'B4' }, [4, 7, 9, 12], 16);
  const y = (st: State) => { const l = settle(c, st).leds; return [4, 7, 9, 12].map((p) => l['Y' + p]).reduce((a, b, i) => a + (b << i), 0); };
  it('kiest A als S laag is en B als S hoog is', () => {
    expect(y({ ...numState('A', 5, 4), ...numState('B', 10, 4), S: false })).toBe(5);
    expect(y({ ...numState('A', 5, 4), ...numState('B', 10, 4), S: true })).toBe(10);
  });
  it('zet alles laag als E hoog is', () => expect(y({ ...numState('A', 15, 4), E: true })).toBe(0));
});

describe('vertaler 74HC138', () => {
  const ys = [15, 14, 13, 12, 11, 10, 9, 7];
  const c = single('74HC138', { 1: 'A1', 2: 'A2', 3: 'A3', 4: 'E1', 5: 'E2', 6: 'E3' }, ys, 16);
  it('maakt alleen de uitgang met het gekozen nummer laag', () => {
    for (let n = 0; n < 8; n++) {
      const l = settle(c, { ...numState('A', n, 3), E3: true }).leds;
      expect(ys.map((p) => l['Y' + p])).toEqual(ys.map((_, i) => (i === n ? 0 : 1)));
    }
  });
  it('houdt alles hoog als hij niet aan staat', () => {
    const l = settle(c, { ...numState('A', 2, 3), E3: false }).leds;
    expect(ys.every((p) => l['Y' + p] === 1)).toBe(true);
  });
});
