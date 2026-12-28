import { describe, expect, it } from 'vitest';
import { MAX_NIET, MAX_RUNS, noteer, zuiverExtra, type Extra, type Run } from '../src/modellenlab-basis.ts';
import { NAAR_LAB, labLink } from '../src/lab-link.ts';
import { vreemdeRij } from '../src/modellenlab-core.ts';
import { inpakken, uitpakken } from '../src/modellenlab-pak.ts';
import { PROEVEN, foutGetal, metJas } from '../src/modellenlab-proeven.ts';

const breuk = (s: string): number => Number(s.replace(',', '.').replace(/%$/, ''));
/** De getallen die op het scherm staan, per kant. */
const uitslag = (sleutel: string): number[][] => PROEVEN.find((p) => p.sleutel === sleutel)!.doe().kanten.map((k) => k.balken.map((b) => breuk(b.toon)));

describe('Modellenlab: de acht proeven', () => {
  it('elke proef heeft drie verschillende keuzes, een model voor het lab en een andere uitslag per kant', () => {
    expect(PROEVEN).toHaveLength(8);
    expect(new Set(PROEVEN.map((p) => p.sleutel)).size).toBe(8);
    expect(new Set(PROEVEN.map((p) => p.antwoord)).size).toBe(3);
    for (const p of PROEVEN) {
      expect(new Set(p.keuzes).size, p.sleutel).toBe(3);
      expect(uitpakken(inpakken(p.maak())), p.sleutel).not.toBeNull();
      const { kanten } = p.doe();
      expect(kanten, p.sleutel).toHaveLength(2);
      for (const b of kanten.flatMap((k) => k.balken)) { expect(b.deel, p.sleutel).toBeGreaterThanOrEqual(0); expect(b.deel, p.sleutel).toBeLessThanOrEqual(1); }
    }
  });
  it('één fout getal maakt het model overal slechter, en het lab wijst de rij aan', () => {
    const [zonder, met] = uitslag('fout-getal');
    expect(met[1]).toBeGreaterThan(20 * zonder[1]);
    expect(vreemdeRij(foutGetal())).toBe(3);
  });
  it('te grote stappen laten de fout bij elke meting groeien', () => {
    const [gewoon, groot] = uitslag('grote-stappen');
    expect(gewoon[4]).toBeLessThan(1);
    for (let i = 1; i < 5; i++) expect(groot[i]).toBeGreaterThan(groot[i - 1]);
  });
  it('lang oefenen helpt voor bekende woorden, niet voor nieuwe', () => {
    const [kort, lang] = uitslag('uit-het-hoofd');
    expect(lang[0]).toBeGreaterThan(1.5 * kort[0]);
    expect(lang[1]).toBeLessThan(kort[1]);
  });
  it('de jas helpt bij het oefenen en schaadt bij de toets', () => {
    const [zonder, met] = uitslag('nutteloze-kolom');
    expect(met[0]).toBeLessThan(zonder[0]);
    expect(met[1]).toBeGreaterThan(2 * zonder[1]);
    expect(metJas().rijen.every((r) => r[2] === 0 || r[2] === 1)).toBe(true);
  });
  it('de zonnebloem wordt bijna zes meter', () => {
    const h = uitslag('buiten-het-bekende')[1][1];
    expect(h).toBeGreaterThan(550);
    expect(h).toBeLessThan(600);
  });
  it('met weinig zoete appels gaat het vooral bij de zoete mis', () => {
    const [eerlijk, scheef] = uitslag('scheve-voorbeelden');
    expect(Math.abs(eerlijk[0] - eerlijk[1])).toBeLessThanOrEqual(10);
    expect(scheef[0] - scheef[1]).toBeGreaterThan(20);
    expect(scheef[1]).toBeLessThan(eerlijk[1]);
  });
  it('vier voorbeelden zijn genoeg voor limoenen, niet voor de plant', () => {
    const [fruit, plant] = uitslag('zo-weinig-mogelijk');
    expect(fruit[1]).toBeGreaterThanOrEqual(90);
    expect(plant[0]).toBe(100);
    expect(plant[1]).toBeLessThan(70);
  });
  it('een verborgen laag lost op wat een rechte grens niet kan', () => {
    const [recht, bocht] = uitslag('recht-of-bocht');
    expect(recht[1]).toBeLessThan(75);
    expect(bocht[1]).toBeGreaterThanOrEqual(95);
  });
});

describe('Modellenlab: het logboek en de modelkaart', () => {
  const run = (n: number): Run => ({ i: [1, 1], d: 12, k: 5, n, o: 0.4, t: 0.5 });
  it('schrijft dezelfde training niet twee keer op en bewaart de laatste', () => {
    const p: Extra = {};
    expect(noteer(p, run(100))).toBe(true);
    expect(noteer(p, run(100))).toBe(false);
    for (let n = 1; n <= 20; n++) noteer(p, run(n));
    expect(p.log).toHaveLength(MAX_RUNS);
    expect(p.log![MAX_RUNS - 1].n).toBe(20);
  });
  it('gaat heel mee door de opslag, en gooit weg wat niet klopt', () => {
    const p = { ...metJas(), log: [run(100)], niet: 'ritten in de sneeuw' };
    expect(uitpakken(inpakken(p))).toEqual(p);
    expect(zuiverExtra({ log: [null, { i: 'x' }, { ...run(3), t: 'veel' }, run(4)], niet: ' a'.repeat(200) })).toEqual({ log: [run(4)], niet: expect.any(String) });
    expect(zuiverExtra({ niet: 'x'.repeat(200) }).niet).toHaveLength(MAX_NIET);
    expect(zuiverExtra({ log: 'nee' })).toEqual({});
  });
});

describe('Modellenlab: links vanuit de lessen', () => {
  it('elke link hoort bij een les die bestaat en wijst naar een werkbank of proef die bestaat', () => {
    const slugs = Object.values(import.meta.glob('../src/lessen/ai/**/*.ts', { query: '?raw', import: 'default', eager: true }) as Record<string, string>).flatMap((s) => /slug: ["']([^"']+)/.exec(s)?.[1] ?? []);
    for (const [slug, link] of Object.entries(NAAR_LAB)) {
      expect(slugs).toContain(slug);
      const [soort, wat] = link()[0].split('/');
      if (soort === 'nieuw') expect(['getal', 'soort', 'naam', 'praat']).toContain(wat);
      else if (soort === 'proef') expect(PROEVEN.map((p) => p.sleutel)).toContain(wat);
      else expect(['', 'spelen']).toContain(soort);
      expect(labLink(slug)).toContain('href="#modellenlab');
    }
    expect(slugs.filter((s) => /^ai-(fiets|groei)-/.test(s) && !NAAR_LAB[s])).toEqual([]);
  });
  it('andere lessen krijgen geen link', () => expect(labLink('ai-wat-is-ai')).toBe(''));
});
