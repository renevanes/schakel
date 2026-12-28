import { describe, expect, it } from 'vitest';
import { VOORBEELDEN, vanVoorbeeld } from '../src/modellenlab-core.ts';
import { MAX_UITLEG, STAPPEN, type Bank } from '../src/modellenlab-gemeen.ts';
import { GETAL } from '../src/modellenlab-getal.ts';
import { NAAM } from '../src/modellenlab-naam.ts';
import { PRAAT } from '../src/modellenlab-praat.ts';
import { SOORT } from '../src/modellenlab-soort.ts';

describe('Modellenlab: de uitleg over de fout', () => {
  it('elk voorbeeld van elke werkbank heeft fouten die kleiner worden door te trainen', () => {
    for (const b of [GETAL, SOORT, NAAM, PRAAT] as unknown as Bank[]) for (const v of b.voorbeelden) {
      const f = b.fouten(v.maak()), begin = f.verloop[0][1], eind = f.verloop[f.verloop.length - 1][1];
      expect(f.rijen.length, v.sleutel).toBeGreaterThan(5);
      expect(f.rijen.length, v.sleutel).toBeLessThanOrEqual(MAX_UITLEG);
      expect(f.stappen).toBe(0);
      expect(f.rijen.every((r) => r.fout >= 0 && r.in && r.goed)).toBe(true);
      expect(eind, v.sleutel).toBeLessThan(begin);
    }
  });
  it('de totale fout is het gemiddelde van de voorbeelden', () => {
    const p = vanVoorbeeld(VOORBEELDEN.find((v) => v.sleutel === 'laden')!, 0), f = GETAL.fouten({ ...p, m: { w: [-1], b: 100, n: 5 } });
    expect(f.meer).toBe(0);
    expect(f.verloop[0][1]).toBeCloseTo(f.rijen.reduce((s, r) => s + r.fout, 0) / f.rijen.length, 8);
    expect(f.stappen).toBe(5);
  });
  it('elke stap behalve trainen heeft een zin over de werkbank zelf', () => {
    for (const b of [GETAL, SOORT, NAAM, PRAAT]) for (const s of STAPPEN) if (s !== 'trainen') expect(b.uitleg(s)).toMatch(/\.$/);
  });
});
