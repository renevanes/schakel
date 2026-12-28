import { describe, expect, it } from 'vitest';
import { buzzerTones, checkCircuit, type Part } from '../src/core.ts';
import { nl } from '../src/content/nl.ts';
import { KIJK_DATA } from '../src/content/kijk-index.gen.ts';
import { KIJK, PATHS, bouwSlugs, pathItems } from '../src/paths.ts';

const les = nl.lessons.find((l) => l.slug === 'de-toonzoemer')!;
const zonder = (weg: (p: Part) => boolean) => ({ ...les, steps: les.steps.map((s) => ({ ...s, add: s.add.filter((p) => !weg(p)) })) });

describe('De toonzoemer', () => {
  it('speelt een toon die hoger wordt als je de knop hoog draait', () => {
    const laag = buzzerTones(les, {}).Z1, hoog = buzzerTones(les, { K: true }).Z1;
    expect(laag).toBeCloseTo(1108, 0);
    expect(hoog).toBeCloseTo(1600, 0);
  });
  it('blijft stil zonder draaiknop, zonder klein emmertje of zonder draadje naar pootje 4', () => {
    expect(buzzerTones(zonder((p) => p.t === 'pot'), {})).toEqual({});
    expect(buzzerTones(zonder((p) => p.t === 'cap'), {})).toEqual({});
    expect(buzzerTones(zonder((p) => p.t === 'wire' && p.from === 'a13'), {})).toEqual({});
  });
  it('laat checkCircuit een verkeerde toon afkeuren', () => {
    expect(checkCircuit({ ...les, tones: () => ({ Z1: 440 }) }).some((e) => e.startsWith('Zoemer Z1'))).toBe(true);
  });
});

describe('bouwen bij kijklessen', () => {
  const kijk = KIJK.flatMap((k) => k.lessons.map((l) => ({ k, l })));
  it('wijst alleen naar een bouwles of naar een kijkles waarin je iets maakt', () => {
    for (const { l } of kijk) for (const slug of bouwSlugs(l)) {
      const maak = KIJK_DATA.flatMap((k) => k.lessons).find((x) => x.slug === slug);
      expect(nl.lessons.some((x) => x.slug === slug) || (!!maak && maak.n[2] > 0), l.slug + ' → ' + slug).toBe(true);
    }
  });
  it('zet een bouwles uit hetzelfde hoofdstuk direct na zijn kijkles', () => {
    for (const p of PATHS.filter((x) => !x.code)) {
      const items = pathItems(nl, p);
      for (const { k, l } of kijk.filter((x) => p.chapters.includes(x.k.id))) {
        const eigen = bouwSlugs(l).filter((slug) => nl.lessons.find((x) => x.slug === slug)?.chapter === k.id);
        const at = items.findIndex((i) => i.slug === l.slug);
        expect(items.slice(at + 1, at + 1 + eigen.length).map((i) => i.slug), l.slug).toEqual(eigen);
      }
    }
  });
  it('geeft Hoe apparaten werken een bouwles na Een toon maken, en een maakles bij Stroom maakt een magneet', () => {
    const items = pathItems(nl, PATHS.find((p) => p.key === 'apparaten')!);
    expect(items[items.findIndex((i) => i.slug === 'app-een-toon-maken') + 1].slug).toBe('de-toonzoemer');
    expect(bouwSlugs(kijk.find((x) => x.l.slug === 'app-stroom-maakt-een-magneet')!.l)).toEqual(['diep-een-relais-van-een-spijker']);
  });
});
