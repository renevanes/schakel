import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { realWorld } from '../src/content/echt.ts';
import { REAL_ICONS } from '../src/real-world.ts';
import { ioRows, predictRows, stops, storyRows } from '../src/visuals-core.ts';

const les = (slug: string) => nl.lessons.find((l) => l.slug === slug)!;

describe('de lesplaatjes', () => {
  it('tekenen de stroomweg van plus via de stroomrem en het lampje naar min', () => {
    expect(stops(les('je-eerste-lampje'))?.map((s) => s.kind)).toEqual(['res', 'led']);
  });
  it('laten bij het alarm alle vier de standen zien, en alleen bij deur en raam dicht is het lampje uit', () => {
    const rows = ioRows(les('het-alarm'))!;
    expect(rows).toHaveLength(4);
    expect(rows.filter((r) => !r.lamps[0].on).map((r) => r.inputs.every((i) => i.on))).toEqual([true]);
  });
  it('vertellen het lampje dat onthoudt als stripverhaal: na loslaten blijft het aan', () => {
    const rows = storyRows(les('het-lampje-dat-onthoudt'))!;
    const i = rows.findIndex((r) => r.inputs[0].on);
    expect(rows[i].lamps[0].on).toBe(true);
    expect(rows[i + 1].inputs.every((x) => !x.on) && rows[i + 1].lamps[0].on).toBe(true);
  });
  it('hebben voor elke bouwles minstens één plaatje', () => {
    for (const l of nl.lessons.filter((x) => x.steps.length && !x.tour)) expect(!!(ioRows(l) || storyRows(l) || stops(l)), l.slug).toBe(true);
  });
  it('tekenen de voorspelvraag van de rekenmachine als twee getallen: 5 en 6', () => {
    const row = predictRows(les('de-rekenmachine'))![0];
    expect(row.inputs.map((c) => (c.kind === 'num' ? c.value : -1))).toEqual([5, 6]);
    expect(row.lamps.filter((l) => l.on).map((l) => l.label)).toEqual(['8', '2', '1']);
  });
  it('laten bij het getal dat blijft staan zien dat 5 blijft tot je op BEWAAR drukt', () => {
    const rows = predictRows(les('het-getal-dat-blijft-staan'))!;
    const shown = (r: (typeof rows)[number]) => r.lamps.filter((l) => l.on).reduce((s, l) => s + +l.label, 0);
    expect(rows.map(shown)).toEqual([0, 5, 5, 5]);
  });
  it('geven elke les een voorbeeld uit het echte leven, kort en met een tekening', () => {
    for (const l of nl.lessons) {
      const r = realWorld[l.slug];
      expect(r, l.slug).toBeTruthy();
      expect(REAL_ICONS, l.slug).toContain(r.icon);
      for (const s of [r.nl, r.en]) expect(s.split(' ').length, l.slug).toBeLessThanOrEqual(16);
    }
  });
});
