import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl';
import { allParts, settle, type Mem, type State, type Wire } from '../src/core';
import { orderList } from '../src/order';

describe('de fysieke bouwroute', () => {
  it('bewaart oude adressen en voegt beide optelproeven in vóór de rekenmachine', () => {
    /* Na geheime slot volgen deurbel (27) en alleen-de-voordeur (28); daarna traplamp. Optelproeven blijven vóór de rekenmachine. */
    expect(nl.lessons.map((l) => l.id).slice(12, 16)).toEqual([11, 18, 19, 12]);
    /* Jouw eerste programma komt na De computer op je scherm, en vóór de extra route Eigen chips. */
    const ids = nl.lessons.map((l) => l.id);
    expect(ids.indexOf(20)).toBe(ids.indexOf(23) + 1);
    expect(nl.lessons.filter((l) => l.chapter === 6).every((l) => ids.indexOf(l.id) > ids.indexOf(20))).toBe(true);
  });
  it('bestelt één zakje voor de twee losse knoppen van het alarm', () => {
    expect(orderList(nl, ['het-alarm']).find((l) => l.id === 'btn')?.n).toBe(1);
  });
  it('verandert de aflezing van 3 naar 2 als de bouwer twee programmadraadjes wisselt', () => {
    const l = nl.lessons.find((l) => l.id === 20)!;
    function run(swapped: boolean) {
      const c = { ...l, steps: l.steps.map((s) => ({ ...s, add: s.add.map((p) => ({ ...p })) })) };
      const fromStep = (label: string, index: number) =>
        c.steps.find((s) => s.text.includes(label))!.add[index] as Wire;
      const add = fromStep('opdracht 2', 0),
        show = fromStep('opdracht 3', 2);
      if (swapped) [add.from, show.from] = [show.from, add.from];
      let mem: Mem = {};
      const read = (st: State) => {
        const result = settle(c, st, mem);
        mem = result.mem;
        return result.leds;
      };
      read({ R: true });
      read({});
      for (let i = 0; i < 5; i++) {
        read({ K: true });
        read({});
      }
      const out = read({});
      expect(out.P4).toBe(1);
      expect(out.A0 + 2 * out.A1).toBe(3);
      return out.D0 + 2 * out.D1;
    }
    expect(run(false)).toBe(3);
    expect(run(true)).toBe(2);
    expect(allParts(l).filter((p) => p.t === 'cap').length).toBe(
      l.parts.find(([key]) => key === 'cer')?.[1],
    );
  });
});
