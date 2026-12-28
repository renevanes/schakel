import { describe, expect, it } from 'vitest';
import { foutLijn, meestVerschoven, metPunt, vanNaar, type FoutPunt } from '../src/modellenlab-train.ts';
import { NAAM_VOORBEELDEN, beginLeren, besteStap, leerVerder, vanNaamVoorbeeld } from '../src/modellenlab-naam-core.ts';

describe('Het scherm Trainen van het Modellenlab', () => {
  it('bewaart de weg van de fout zonder dat de lijst blijft groeien', () => {
    let l: FoutPunt[] = [];
    for (let n = 0; n <= 5000; n++) l = metPunt(l, [n, 1 / (n + 1)]);
    expect(l.length).toBeLessThan(420);
    expect(l[0]).toEqual([0, 1]);
    expect(l[l.length - 1][0]).toBe(5000);
    expect(metPunt(l, [5000, 7])).toHaveLength(l.length);
  });
  it('wijst het getal aan dat het meest verschoof', () => {
    expect(meestVerschoven([1, 2, 3], [1.1, 1.5, 3])).toBe(1);
    expect(meestVerschoven([1, 2], [1, 2])).toBe(-1);
    const [a, b] = vanNaar(0.1234, 0.1239);
    expect(a).not.toBe(b);
  });
  it('geeft de stippellijn een naam, en laat hem weg als er geen beste moment is', () => {
    const l: FoutPunt[] = [[0, 3, 3], [60, 2, 2.4], [200, 1.8, 2.6]];
    expect(foutLijn(l, ['a', 'b'], 60)).toMatch(/bestnaam">[^<]*60</);
    expect(foutLijn(l, ['a', 'b'], null)).not.toContain('bestnaam');
    expect(foutLijn([], ['a'], null)).not.toContain('NaN');
  });
  it('komt bij opnieuw trainen tot de beste stap op hetzelfde model uit', () => {
    const p = vanNaamVoorbeeld(NAAM_VOORBEELDEN[0], 0), l = beginLeren(p);
    while (l.n < 200) leerVerder(l);
    const best = besteStap(l), terug = beginLeren(p);
    expect(best).toBeGreaterThan(0); expect(best).toBeLessThan(200);
    while (terug.n < best) leerVerder(terug);
    expect(terug.lijn[terug.lijn.length - 1]).toEqual(l.lijn.find((r) => r[0] === best));
  });
});
