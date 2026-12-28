import { describe, expect, it } from 'vitest';
import { rng } from '../src/ai-nn.ts';
import { BREED, GROOT, KLEIN, KUIL, MODDER, NIEUWSGIERIG, VAKKEN, VELDEN, bereikbaar, doel, leegKennis, leerstap, loop, naar, toets, vanVeld, zuiverVeld, type Kennis, type Veld } from '../src/modellenlab-spel-core.ts';

const leer = (veld: Veld, n: number, zaad: number): [Kennis, () => number] => { const k = leegKennis(), r = rng(zaad); for (let i = 0; i < n; i++) loop(veld, k, r, true); return [k, r]; };
const eind = (veld: Veld, n: number, zaad: number): number => { const [k, r] = leer(veld, n, zaad), { pad } = loop(veld, k, r, false); return veld.v[pad[pad.length - 1]]; };
const veld = (sleutel: string): Veld => vanVeld(VELDEN.findIndex((v) => v.sleutel === sleutel));
const zaden = Array.from({ length: 30 }, (_, i) => i + 1);

describe('Modellenlab, leren door te spelen', () => {
  it('heeft velden die kloppen en waar een schat bereikbaar is', () => {
    for (const [i, x] of VELDEN.entries()) { const v = vanVeld(i); expect(v.v, x.sleutel).toHaveLength(VAKKEN); expect(zuiverVeld(v), x.sleutel).toEqual(v); expect(bereikbaar(v), x.sleutel).toBe(true); expect(NIEUWSGIERIG).toContain(v.gok); }
    const dicht = veld('schatten'); dicht.v = dicht.v.map((v) => (v === KLEIN || v === GROOT ? 0 : v)); expect(bereikbaar(dicht)).toBe(false);
    expect(zuiverVeld({ ...dicht, start: -1 })).toBeNull(); expect(zuiverVeld({ v: [9] })).toBeNull();
  });
  it('blijft staan bij een muur en bij de rand', () => {
    const v = veld('doolhof').v; expect(naar(v, 0, 0)).toBe(0); expect(naar(v, 0, 2)).toBe(BREED); expect(naar(v, 1, 1)).toBe(1); expect(naar(v, BREED - 1, 1)).toBe(BREED - 1);
  });
  it('schuift een verwachting naar de punten nu plus wat er nog komt', () => {
    const v = { ...veld('schatten'), gok: 0, start: 15 }, k = leegKennis(); k.q[15 * 4 + 3] = 1;
    loop(v, k, rng(3), true);
    expect(v.v[14]).toBe(KLEIN); expect(k.q[15 * 4 + 3]).toBe(1 + leerstap(v) * (3 - 1)); expect(doel(v, k.q, 15)).toBeCloseTo(0.9 * 2);
  });
  it('doolhof: vindt na 500 rondes de schat en loopt om de modder heen', () => {
    for (const z of zaden) { const v = veld('doolhof'), [k, r] = leer(v, 500, z), { pad, raak } = loop(v, k, r, false); expect(raak, 'zaad ' + z).toBe(true); expect(pad.some((s) => v.v[s] === MODDER || v.v[s] === KUIL)).toBe(false); }
  });
  it('twee schatten: met weinig nieuwsgierigheid blijft hij meestal bij de kleine, met veel vindt hij de grote', () => {
    const groot = (gok: number): number => zaden.filter((z) => eind({ ...veld('schatten'), gok }, 500, z) === GROOT).length;
    expect(groot(0)).toBeLessThan(4); expect(groot(10)).toBeLessThan(9); expect(groot(60)).toBeGreaterThan(26);
  });
  it('langs de kuilen: wordt de vloer glad, dan leert hij verder van de kuilen te blijven', () => {
    const laagste = (v: Veld, k: Kennis): number => { let s = v.start, som = 0, n = 0; for (; n < 40 && v.v[s] !== GROOT; n++) { let a = 0; for (let b = 1; b < 4; b++) if (k.q[s * 4 + b] > k.q[s * 4 + a]) a = b; s = naar(v.v, s, a); som += Math.floor(s / BREED); } return som / n; };
    const verder = zaden.filter((z) => { const v = veld('afgrond'), [k, r] = leer(v, 500, z), droog = laagste(v, k); expect(toets(v, k, r).raak).toBe(100); v.glad = true; for (let i = 0; i < 500; i++) loop(v, k, r, true); return laagste(v, k) < droog; });
    expect(verder.length).toBeGreaterThan(24);
  });
});
