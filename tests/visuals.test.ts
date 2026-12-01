import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl';
import { ioRows, stops, storyRows } from '../src/visuals-core';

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
});
