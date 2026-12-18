import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BEV_CHAPTER_ID, BEV_LESSONS, BEV_PARTS, CRIB, FEISTEL, KLADBLOK, SLEUTELWOORD, TOEVAL_RONDES, LAWINE_BEGIN, RASTER } from '../src/content/beveiliging/pad';
import { PAD_VERHAAL_IDS } from '../src/content/pad-verhaal';
import { PATHS } from '../src/paths';
import { HART, bitsVerschil, blokken, cbc, cribPlekken, ecb, feistel, feistelTerug, klein, rijGoed, schuifRij, sleutelVoor, slechtToeval, toevalsRij, vigenere, xorTekst } from '../src/beveiliging-core';

describe('pad Beveiliging', () => {
  it('heeft lessen met kaarten, niveaus en vragen', () => {
    const slugs = new Set<string>();
    for (const L of BEV_LESSONS) {
      expect(L.slug.startsWith('bev-'), L.slug).toBe(true);
      expect(slugs.has(L.slug), L.slug).toBe(false);
      slugs.add(L.slug);
      expect(L.cards.length, L.slug).toBeGreaterThanOrEqual(4);
      for (const c of L.cards) expect(c.levels, L.slug).toBeTruthy();
      expect(L.quiz.length, L.slug).toBeGreaterThanOrEqual(3);
      for (const q of L.quiz) { if (q.kind) expect(q.opts.length).toBeGreaterThanOrEqual(4); else { expect(q.a).toBe(0); expect(q.opts.length).toBe(4); } }
    }
  });

  it('heeft voor elk proefje een werkend onderdeel', () => {
    const src = readFileSync('src/beveiliging.ts', 'utf8');
    for (const L of BEV_LESSONS) expect(src, L.widget.w).toMatch(new RegExp('\\n  ' + L.widget.w + ': '));
  });

  it('staat als pad met verhaal en hoofdstuk, en elk deel begint bij een bestaande les', () => {
    expect(PATHS.find((x) => x.key === 'beveiliging')?.chapters).toEqual([PAD_VERHAAL_IDS.beveiliging, BEV_CHAPTER_ID]);
    for (const d of BEV_PARTS) expect(BEV_LESSONS.some((L) => L.slug === d.first), d.first).toBe(true);
  });

  it('rekent het geheimschrift goed uit', () => {
    for (const [i, tekst] of SLEUTELWOORD.tekst.entries()) expect(vigenere(vigenere(tekst, SLEUTELWOORD.sleutel[i]), SLEUTELWOORD.sleutel[i], true)).toBe(tekst);
    expect(vigenere('EEEE', [10, 0, 19])).toBe('OEXO');
    expect(cribPlekken(CRIB.geheim, CRIB.woord)).toEqual([4]);
    for (const woorden of KLADBLOK.woorden) for (const w of woorden) expect(xorTekst(KLADBLOK.geheim, sleutelVoor(KLADBLOK.geheim, w))).toBe(w);
    expect(toevalsRij(7, 5)).toEqual([7, 6, 1, 8, 11]);
    for (const s of TOEVAL_RONDES) expect(toevalsRij(s, 4)[3]).toBe(slechtToeval(toevalsRij(s, 3)[2]));
  });

  it('draait de mini-DES terug met de sleutels andersom', () => {
    const [k1, k2] = FEISTEL.sleutels, uit = feistel(FEISTEL.blok, [k1, k2]);
    expect(feistelTerug(feistelTerug(uit, k2), k1)).toEqual(FEISTEL.blok);
    expect(feistelTerug(feistelTerug(uit, k1), k2)).not.toEqual(FEISTEL.blok);
  });

  it('laat met meer rondes ongeveer de helft omslaan', () => {
    const gem = (r: number) => Array.from({ length: 16 }, (_, b) => bitsVerschil(klein(LAWINE_BEGIN, r), klein(LAWINE_BEGIN ^ (1 << b), r))).reduce((a, x) => a + x, 0) / 16;
    expect(gem(1)).toBeLessThan(4);
    expect(gem(4)).toBeGreaterThan(6);
  });

  it('schuift de rijen zoals AES en laat ECB de vorm zien', () => {
    RASTER.forEach((rij, r) => expect(rijGoed(schuifRij(rij, r), rij, r)).toBe(true));
    const bs = blokken(HART), uniek = (x: number[]) => new Set(x.map((v, i) => v + ':' + bs[i])).size;
    expect(uniek(ecb(bs))).toBe(new Set(bs).size);
    expect(uniek(cbc(bs))).toBeGreaterThan(new Set(bs).size);
  });
});
