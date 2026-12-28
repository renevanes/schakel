import { describe, expect, it } from 'vitest';
import { rng, trainStep } from '../src/ai-nn.ts';
import { DUUR, MAAT, MAX_OPNAMES, PUNTEN, STAP_B, boots, gelijk, goedB, kenmerken, klaarOmTeLeren, nieuwNetB, omkeringen, samplesB, verdeelB, voorbeeldenB, zegtB, zuiverB, type Bron } from '../src/modellenlab-beweeg-core.ts';

const BRONNEN: Bron[] = ['telefoon', 'vlak'];
const leer = (bron: Bron, op = voorbeeldenB(bron)) => { const b = { namen: ['a', 'b', 'c'], op }, d = verdeelB(b); let n = nieuwNetB(bron); for (let i = 0; i < 400; i++) n = trainStep(n, samplesB(d.oefen), STAP_B); return { n, d, b }; };

describe('bewegingen herkennen', () => {
  it('telt omkeringen, zonder kleine rimpels mee te tellen', () => {
    const golf = (keer: number, maat: number) => Array.from({ length: 50 }, (_, i) => Math.sin((i / 50) * keer * Math.PI * 2) * maat);
    expect(omkeringen(golf(4, 10), 1)).toBeGreaterThanOrEqual(7);
    expect(omkeringen(golf(1, 10), 1)).toBeLessThanOrEqual(2);
    expect(omkeringen(golf(8, 0.3), 1)).toBe(0);
  });
  it('maakt van losse metingen vaste punten, en weigert een te korte opname', () => {
    const p = Array.from({ length: 130 }, (_, i) => ({ t: 1000 + i * 16, v: [i, -i] })), eind = 1000 + 129 * 16;
    const g = gelijk(p, eind)!;
    expect(g).toHaveLength(PUNTEN); expect(g[PUNTEN - 1]).toEqual([129, -129]);
    expect(gelijk(p.slice(60), eind)).toBeNull();
    expect(gelijk(p, eind + DUUR)).toBeNull();
    expect(gelijk([], 0)).toBeNull();
  });
  it.each(BRONNEN)('%s: leert van de voorbeelden en herkent daarna verse bewegingen', (bron) => {
    const { n, d, b } = leer(bron);
    expect(klaarOmTeLeren(b)).toBe(true);
    expect(goedB(n, d.toets)).toBe(d.toets.length);
    const r = rng(99); let goed = 0;
    for (let i = 0; i < 90; i++) { const k = kenmerken(boots(bron, i % 3, r), bron); expect(k).toHaveLength(MAAT[bron].golven * 2); if (zegtB(n, k).s === i % 3) goed++; }
    expect(goed).toBeGreaterThanOrEqual(86);
  });
  it('leert ook van maar vier opnames per beweging', () => {
    for (const bron of BRONNEN) { const { n } = leer(bron, voorbeeldenB(bron, 4)), r = rng(5); let goed = 0; for (let i = 0; i < 60; i++) if (zegtB(n, kenmerken(boots(bron, i % 3, r), bron)).s === i % 3) goed++; expect(goed, bron).toBeGreaterThanOrEqual(51); }
  });
  it('kijkt de opslag na', () => {
    const b = { namen: ['Stil', 'Schudden', 'Draaien'], op: voorbeeldenB('vlak') };
    expect(zuiverB(JSON.parse(JSON.stringify(b)), 'vlak')).toEqual(b);
    expect(zuiverB(b, 'telefoon')!.op).toEqual([]);
    expect(zuiverB({ namen: ['x'], op: [] }, 'vlak')).toBeNull();
    expect(zuiverB(null, 'vlak')).toBeNull();
    expect(zuiverB({ ...b, op: Array.from({ length: 50 }, () => ({ s: 0, k: [0, 0, 0, 0] })) }, 'vlak')!.op).toHaveLength(MAX_OPNAMES);
  });
});
