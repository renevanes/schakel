import { describe, expect, it } from 'vitest';
import { paramCount } from '../src/ai-nn.ts';
import { zuiver } from '../src/modellenlab-pak.ts';
import { netBeeld, netSvg, praatNetSvg } from '../src/modellenlab-net.ts';
import { plaatsen, type Beeld3 } from '../src/net3d-core.ts';
import { SOORT_VOORBEELDEN, begin, bewaarNet, goed, netVan, samples, stap, vanSoortVoorbeeld, verdeel, type Soort } from '../src/modellenlab-soort-core.ts';
import { PRAAT_VOORBEELDEN, beginPraat, vanPraatVoorbeeld, zeg } from '../src/modellenlab-praat-core.ts';

const plant = (): Soort => ({ ...vanSoortVoorbeeld(SOORT_VOORBEELDEN.find((v) => v.sleutel === 'plant')!, 0), laag2: 4 });

describe('Modellenlab: het neurale netwerk als tekening', () => {
  it('elke parameter is één lijn, en het gekozen neuron toont al zijn gewichten', () => {
    for (const [neuronen, laag2] of [[0, 0], [2, 0], [8, 0], [8, 4]]) {
      const net = begin({ ...plant(), neuronen, laag2 }), s = netSvg(net, [0.2, -0.4], { in: ['a', 'b'], uit: 'c' }, [1, 0], 340);
      expect(s.match(/<path /g)).toHaveLength(paramCount(net));
      expect(s.match(/class="gewicht"/g)).toHaveLength(3);
      expect(s).not.toMatch(/NaN|undefined/);
    }
  });
  it('een netwerk met twee verborgen lagen leert het voorbeeld en blijft heel in de opslag', () => {
    const p = plant(), d = verdeel(p), data = samples(p, d.oefen); let net = begin(p);
    expect(net.sizes).toEqual([2, 4, 4, 1]);
    for (let i = 0; i < 1500; i++) net = stap(net, data, p.maat);
    expect(goed(net, p, d.oefen) / d.oefen.length).toBeGreaterThan(0.95);
    p.m = bewaarNet(net, 1500);
    const terug = zuiver(JSON.parse(JSON.stringify(p))) as Soort;
    expect(terug).toEqual(p);
    expect(netVan(terug).sizes).toEqual([2, 4, 4, 1]);
    expect((zuiver({ ...p, laag2: undefined }) as Soort).m).toBeUndefined();
    expect(zuiver({ ...p, laag2: 99 })).toBeNull();
  });
  it('het netwerk in het tekstmodel rekent hetzelfde als het model zelf', () => {
    const l = beginPraat(vanPraatVoorbeeld(PRAAT_VOORBEELDEN[0], 0)), z = zeg(l, 'wat eet de leeuw');
    for (const j of [0, 7, 47]) {
      const r = praatNetSvg(l.net, z.code.slice(0, z.start + 1), z.start, z.start, j, (k) => l.lijst[k], 340);
      expect(r.uit).toBeCloseTo(Math.max(0, r.som), 4);
      expect(r.zwaar).toHaveLength(4);
      expect(r.svg).not.toMatch(/NaN|undefined/);
    }
  });
  it('in 3D staat elke parameter ook in beeld, en geen twee bollen op dezelfde plek', () => {
    const heel = (b: Beeld3): void => {
      for (const staand of [false, true]) for (const [l, laag] of plaatsen(b, staand).punten.entries()) {
        expect(laag).toHaveLength(b.lagen[l].bollen.length);
        for (const [i, p] of laag.entries()) for (const q of laag.slice(i + 1)) expect(Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), 'laag ' + l).toBeGreaterThan(b.klein ? 0.7 : 1.1);
      }
      for (const x of b.lijnen) { expect(b.lagen[x.laag].bollen[x.van]).toBeDefined(); expect(b.lagen[x.laag + 1].bollen[x.naar]).toBeDefined(); }
    };
    for (const [neuronen, laag2] of [[0, 0], [2, 0], [4, 4], [8, 4]]) {
      const net = begin({ ...plant(), neuronen, laag2 }), b = netBeeld(net, [0.2, -0.4], { in: ['a', 'b'], uit: 'c' }, [1, 0]);
      heel(b); expect(b.lijnen).toHaveLength(paramCount(net)); expect(b.lijnen.filter((x) => x.nu)).toHaveLength(3);
    }
    const l = beginPraat(vanPraatVoorbeeld(PRAAT_VOORBEELDEN[0], 0)), z = zeg(l, 'wat eet de leeuw');
    heel(praatNetSvg(l.net, z.code.slice(0, z.start + 1), z.start, z.start, 3, (k) => l.lijst[k], 340).beeld);
  });
});
