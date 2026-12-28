import { describe, expect, it } from 'vitest';
import { GALERIJ_MODELLEN } from '../src/modellenlab-galerij-core.ts';
import { inpakken, uitpakken } from '../src/modellenlab-pak.ts';
import { toets as toetsGetal } from '../src/modellenlab-core.ts';
import { toets as toetsSoort } from '../src/modellenlab-soort-core.ts';
import { MIN_WOORDEN, toets as toetsNaam } from '../src/modellenlab-naam-core.ts';
import { beginPraat, praatStap, praatToets } from '../src/modellenlab-praat-core.ts';
import { GALLERY_LIMITS, decodeCode, isModel, readEntry, textsIn } from '../buddy/src/gallery.ts';

describe('de galerij van het Modellenlab', () => {
  it.each(GALERIJ_MODELLEN.flatMap((g) => [0, 1].map((taal) => [g.sleutel, taal, g] as const)))('%s (taal %i): getraind, heel en goed in de toets', async (_, taal, g) => {
    const p = g.maak(taal as 0 | 1), code = inpakken(p), terug = uitpakken(code);
    expect(terug?.m, 'komt heel uit de link').toBeTruthy();
    expect(p.bank).toBe(g.bank);
    expect(terug!.titel).toBe(p.titel);
    expect(terug!.niet).toBe(p.niet);
    if (p.bank === 'getal') { expect(toetsGetal(p).oordeel).toBe('goed'); expect(p.m!.w[0]).toBeCloseTo(0.34, 1); }
    if (p.bank === 'soort') { expect(toetsSoort(p).oordeel).toBe('goed'); expect(terug).toEqual(p); }
    if (p.bank === 'naam') { expect(p.woorden.length).toBeGreaterThan(MIN_WOORDEN * 2); expect(toetsNaam(p).oordeel).toBe('goed'); }
    if (p.bank === 'praat') {
      const l = beginPraat(p); while (l.n < p.m!.n) praatStap(l);
      const m = praatToets(p, l);
      expect(m.o, 'kent alle oefenvragen').toBeGreaterThan(0.95);
      expect(m.t, 'ook nieuwe vragen').toBeGreaterThanOrEqual(0.5);
    }
    /* Past ook in de galerij op de server, en het nakijken ziet alle tekst. */
    expect(code.length).toBeLessThan(GALLERY_LIMITS.code);
    expect(readEntry({ soort: 'model', titel: 'Mijn model', uitleg: '', code })).toMatchObject({ soort: 'model' });
    const inhoud = await decodeCode('model', code);
    expect(isModel(inhoud)).toBe(true);
    expect(textsIn(inhoud)).toContain(p.niet);
  }, 60000);
});
