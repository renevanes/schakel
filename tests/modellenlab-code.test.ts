import { describe, expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';
import { VOORBEELDEN, beste, oefenRijen, uitkomst, vanVoorbeeld } from '../src/modellenlab-core.ts';
import { SOORT_VOORBEELDEN, begin, kans, samples, stap, vanSoortVoorbeeld, verdeel } from '../src/modellenlab-soort-core.ts';
import { codeGetal, codeSoort, variabelen } from '../src/modellenlab-code.ts';

/** Draait de Python-code echt, als er Python is. */
const draai = (code: string): number | null => { const r = spawnSync('python3', ['-I', '-c', code], { encoding: 'utf8' }); if (r.error) return null; expect(r.stderr).toBe(''); return Number(r.stdout); };
const laatste = (code: string): number => Number(/(?:#|\/\/) (\S+)\n(?:\}|$)/.exec(code.slice(code.search(/print/)))![1]);

describe('Modellenlab, een model als programma', () => {
  it('maakt namen die in Python en C++ mogen', () => {
    expect(variabelen(['Kilometers tegenwind', 'Coördinaat', '2e meting', 'if', '温度', 'Water', 'water', 'a1'])).toEqual(['kilometers_tegenwind', 'coordinaat', 'x3_2e_meting', 'if_4', 'x5', 'water', 'water_7', 'a1_8']);
  });
  it('een getal voorspellen: het programma geeft hetzelfde antwoord als het lab', () => {
    for (const v of VOORBEELDEN) {
      const p = vanVoorbeeld(v, 0), m = beste(oefenRijen(p), p.aan), [py, ino] = codeGetal(p, m), echt = uitkomst(m, p.rijen[0]), uit = draai(py.tekst);
      expect(laatste(py.tekst)).toBeCloseTo(echt, 1); expect(laatste(ino.tekst)).toBe(laatste(py.tekst)); if (uit !== null) expect(uit).toBeCloseTo(echt, 3);
    }
  });
  it('soorten herkennen: ook met nul, een en twee verborgen lagen', () => {
    for (const [neuronen, laag2] of [[0, 0], [4, 0], [4, 4]]) {
      const p = { ...vanSoortVoorbeeld(SOORT_VOORBEELDEN[0], 1), neuronen, laag2 }, d = samples(p, verdeel(p).oefen); let n = begin(p); for (let i = 0; i < 50; i++) n = stap(n, d, 1);
      const [py, ino] = codeSoort(p, n), echt = kans(n, p, p.stippen[0][0], p.stippen[0][1]), uit = draai(py.tekst);
      expect(laatste(py.tekst)).toBeCloseTo(echt, 2); if (uit !== null) expect(uit).toBeCloseTo(echt, 4); expect((ino.tekst.match(/const float/g) ?? []).length).toBe(n.w.length * 2);
    }
  });
});
