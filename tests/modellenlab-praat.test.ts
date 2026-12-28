import { describe, expect, it } from 'vitest';
import { zuiver } from '../src/modellenlab-pak.ts';
import {
  MIN_BLOKKEN, PRAAT_VOORBEELDEN, antwoordWoorden, beginPraat, leegPraat, leesGesprek, maakBlok, plakWoorden, praatFout, praatGebrek, praatOordeel, praatSleutel, praatStap, praatToets, vanPraatVoorbeeld, verdeelPraat, vraagWoorden,
  woordenlijst, zeg, zuiverPraat,
} from '../src/modellenlab-praat-core.ts';

describe('Modellenlab: leren praten', () => {
  it('knipt en plakt woorden zonder iets kwijt te raken', () => {
    expect(vraagWoorden('Wat eet DE leeuw?')).toEqual(['wat', 'eet', 'de', 'leeuw']);
    expect(plakWoorden(antwoordWoorden('De leeuw eet vlees, geen gras.'))).toBe('De leeuw eet vlees, geen gras.');
  });
  it('leest een geplakt gesprek', () => {
    expect(leesGesprek('Hoe laat is het?\nWat is de tijd?\n- Het is drie uur.\n\nWie ben jij?\n- Ik ben een model.')).toEqual([{ v: ['Hoe laat is het?', 'Wat is de tijd?'], a: 'Het is drie uur.' }, { v: ['Wie ben jij?'], a: 'Ik ben een model.' }]);
    expect(maakBlok(' \n?', 'Ja.')).toBeNull();
  });
  it('de voorbeelden zijn compleet, in twee talen, en de toetsvragen zitten niet in het oefenen', () => {
    for (const v of PRAAT_VOORBEELDEN) for (const taal of [0, 1] as const) {
      const p = vanPraatVoorbeeld(v, taal), d = verdeelPraat(p);
      expect(p.titel, v.sleutel).toBe(v.titel[taal]);
      expect(p.blokken.length).toBeGreaterThanOrEqual(MIN_BLOKKEN); expect(praatGebrek(p)).toBeNull();
      const oefen = new Set(d.oefen.map((x) => vraagWoorden(x.vraag).join(' ')));
      for (const x of d.toets) expect(oefen.has(vraagWoorden(x.vraag).join(' ')), x.vraag).toBe(false);
      for (const b of p.blokken) expect(plakWoorden(antwoordWoorden(b.a)), 'antwoord past').toBe(b.a);
      expect(zuiver(JSON.parse(JSON.stringify(p)))).toEqual(p);
    }
  });
  it('bewaart alleen wat klopt', () => {
    const p = vanPraatVoorbeeld(PRAAT_VOORBEELDEN[0], 0);
    expect(zuiverPraat({ ...p, d: 999 })).toBeNull();
    expect(zuiverPraat({ ...p, blokken: [{ v: [1], a: 'x' }] })).toBeNull();
    expect(zuiverPraat({ ...p, m: { n: 1e9, o: 1, t: 1 } })!.m).toBeUndefined();
    expect(praatGebrek(leegPraat())).toBe('weinig');
    expect(praatSleutel(p)).not.toBe(praatSleutel({ ...p, d: 16 }));
  });
  it('leert antwoorden, ook op vragen die het nooit zag', { timeout: 60_000 }, () => {
    const p = { ...vanPraatVoorbeeld(PRAAT_VOORBEELDEN[0], 0), d: 16 }, l = beginPraat(p), begin = praatFout(l);
    while (l.n < 300) praatStap(l);
    const m = praatToets(p, l);
    expect(praatFout(l)).toBeLessThan(begin / 5);
    expect(m.o).toBeGreaterThan(0.8);
    expect(['goed', 'matig']).toContain(praatOordeel({ ...p, m }));
    const z = zeg(l, 'Wat eet de xylofoon?');
    expect(z.onbekend).toEqual(['xylofoon']);
    expect(z.tekst.length).toBeGreaterThan(3);
    expect(z.woorden).toHaveLength(z.kansen.length);
    expect(woordenlijst(p)).toHaveLength(l.net.woorden);
    /* Dezelfde gewichten geven na bewaren hetzelfde antwoord. */
    expect(zeg(beginPraat(p, l.net.w.slice(), l.n), 'Wat eet de leeuw?').tekst).toBe(zeg(l, 'Wat eet de leeuw?').tekst);
  });
});
