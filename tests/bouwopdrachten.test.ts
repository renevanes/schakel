import { describe, expect, it } from 'vitest';
import { BTN, CHIP, LED, R, W, allParts, type Part } from '../src/core.ts';
import { nl } from '../src/content/nl.ts';
import { boardGoals, boardSim } from '../src/bouwopdrachten.ts';

const goal = (key: string) => boardGoals().find((g) => g.key === key)!;
const lessonParts = (title: string): Part[] => allParts(nl.lessons.find((l) => l.title === title)!).filter((p) => p.t !== 'power');
/** Een knop met plus erop en een stroomrem van 10k naar min: ingedrukt geeft hij plus door aan rij row + 2. */
const button = (row: number, id: string, to: string): Part[] => [BTN(row, id), W('R+', 'j' + row), R('a' + (row + 2), 'L-', 10000), W('c' + (row + 2), to)];

const lamp = [R('L+:5', 'a5', 220), LED('c5', 'c8', 'red', 'D1'), W('a8', 'L-:8')];
const pressLamp = [BTN(3, 'K1'), W('R+', 'j3'), R('a5', 'a9', 220), LED('c9', 'c12', 'red', 'D1'), W('a12', 'L-:12')];

const adder = (): Part[] => lessonParts('Optellen met lampjes')
  .filter((p) => !(p.t === 'wire' && p.toggle))
  .concat(button(22, 'K1', 'a3'), button(26, 'K2', 'a4'));

const SOLUTIONS: Record<string, () => Part[]> = {
  lampje: () => lamp,
  knop: () => pressLamp,
  optellen: adder,
  gelijk: () => {
    /* Eerste XOR zegt "verschillend"; de tweede XOR met één ingang op plus keert dat om. */
    const keep = adder().filter((p) => p.t !== 'led' && !(p.t === 'res' && p.from === 'b5') && !(p.t === 'wire' && (p.from === 'a6' || p.from === 'a7')));
    return [...keep, W('c5', 'c6'), W('a7', 'L+:7'), R('b8', 'b11', 1000), LED('a11', 'L-', 'green', 'G')];
  },
  kiezer: () => [
    CHIP('74HC157', 3, 'U1'), W('R+', 'j3'), W('a10', 'L-'), W('j4', 'R-'),
    W('a7', 'L-'), W('a8', 'L-'), W('j5', 'R-'), W('j6', 'R-'), W('j8', 'R-'), W('j9', 'R-'),
    ...button(13, 'K1', 'b4'), ...button(17, 'K2', 'b5'), ...button(21, 'K3', 'b3'),
    R('d6', 'd11', 1000), LED('a11', 'L-', 'red', 'D1'),
  ],
  onthoud: () => lessonParts('Het lampje dat onthoudt'),
};

describe('bouwopdrachten op het vrije proefbord', () => {
  it('heeft unieke sleutels en elke opdracht een titel en tip', () => {
    const goals = boardGoals();
    expect(new Set(goals.map((g) => g.key)).size).toBe(goals.length);
    for (const g of goals) expect(g.title.length * g.hint.length).toBeGreaterThan(0);
    expect(goals.filter((g) => g.level === 'computer').length).toBeGreaterThanOrEqual(6);
  });

  it('een leeg bord haalt geen enkele opdracht', () => {
    for (const g of boardGoals()) expect(g.check(boardSim([])), g.key).toBe(false);
  });

  for (const [key, parts] of Object.entries(SOLUTIONS)) {
    it('de voorbeeldoplossing haalt ' + key, () => {
      expect(goal(key).check(boardSim(parts()))).toBe(true);
    });
  }

  it('keurt een schakeling af die iets anders doet', () => {
    expect(goal('gelijk').check(boardSim(adder()))).toBe(false);
    expect(goal('optellen').check(boardSim(SOLUTIONS.kiezer()))).toBe(false);
    /* Lampje zonder stroomrem: brandt wel, maar haalt de opdracht niet. */
    expect(goal('lampje').check(boardSim([LED('L+:5', 'L-:5', 'red', 'D1')]))).toBe(false);
    /* Een gewone knop onthoudt niets. */
    expect(goal('onthoud').check(boardSim(pressLamp))).toBe(false);
  });
});
