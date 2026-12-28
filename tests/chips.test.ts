import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { theoryModules } from '../src/content/theorie.ts';
import { CHIPS } from '../src/core.ts';
import { CHIP_INFO, chipByType } from '../src/content/chips.ts';
import { DIEP_LESSONS } from '../src/content/diep-lessen.ts';
import { lessonText, newChips, pathLessons, placedChips, priorTerms, termMap } from '../src/begrippen-core.ts';

const modules = theoryModules();
const map = termMap(nl, modules, 'nl');
const lessons = pathLessons(nl);
const les = (slug: string) => nl.lessons.find((l) => l.slug === slug)!;
const CHIP_NAME = /(?<![\w-])(74HC\d+|NE555|AS6C\d+|AT28C\d+|LCD1602|HD44780)(?![\w-])/g;

describe('elke chip heeft een eigen scherm', () => {
  it('kent elke chip uit de simulator, met de pootjes zoals daar', () => {
    for (const [type, def] of Object.entries(CHIPS)) {
      const c = chipByType(type);
      expect(c, type).toBeTruthy();
      expect(c!.pins.length, type).toBe(def.pins);
      expect(c!.pins[def.vcc - 1], type + ' plus').toMatch(/^(VCC|VDD)$/);
      expect(c!.pins[def.gnd - 1], type + ' min').toMatch(/^(GND|VSS)$/);
      if ('outs' in def) for (const out of Object.keys(def.outs)) expect(c!.pins[+out - 1], type + ' pin ' + out).toMatch(/Y$/);
    }
  });
  it('heeft per chip uitleg, pootjes en van binnen, in het Nederlands en het Engels', () => {
    for (const c of CHIP_INFO) for (const lang of ['nl', 'en'] as const) {
      for (const k of ['t', 'kid', 's', 'x', 'pins', 'inside'] as const) expect(c[lang][k].length, c.type + ' ' + lang + ' ' + k).toBeGreaterThan(k === 't' ? 3 : 5);
      expect(c.layers.length, c.type).toBeGreaterThan(0);
    }
    for (const c of CHIP_INFO) { expect(nl.glossary[c.id]?.t).toBe(c.type); expect(en.glossary[c.id]?.t).toBe(c.type); }
  });
  it('verwijst alleen naar lessen en begrippen die bestaan', () => {
    for (const c of CHIP_INFO) {
      for (const slug of c.build) expect(nl.lessons.some((l) => l.slug === slug) || DIEP_LESSONS.some((d) => d.slug === slug), c.type + ' ' + slug).toBe(true);
      for (const l of c.layers) if (l.term) expect(nl.glossary[l.term], c.type + ' ' + l.term).toBeTruthy();
    }
  });
});

describe('geen les noemt een chip zonder uitleg', () => {
  it('kent elke chipnaam die in een les of theoriekaart staat', () => {
    const text = lessons.map((L) => lessonText(L)).join('\n') + modules.map((m) => m.cards.map((k) => k.p).join('\n')).join('\n');
    for (const m of text.matchAll(CHIP_NAME)) expect(chipByType(m[1]) ?? CHIP_INFO.find((c) => c.also?.includes(m[1])), m[1]).toBeTruthy();
  });
  it('legt een chip uit in de eerste les waarin je hem op het bord zet, met het kaartje Nieuw blokje', () => {
    const seen = new Set<string>();
    for (const L of lessons) for (const c of placedChips(L)) {
      if (seen.has(c.id)) continue;
      seen.add(c.id);
      expect(map.intro.get(c.id)?.lesson.slug, c.type).toBe(L.slug);
      expect(newChips(map, L).map((x) => x.id), L.slug).toContain(c.id);
    }
    expect(seen.size).toBeGreaterThan(15);
  });
  it('toont de 74HC74 als nieuw in Het geheugenvakje en als voorkennis in Het getal dat blijft staan', () => {
    expect(newChips(map, les('het-geheugenvakje')).map((c) => c.type)).toEqual(['74HC74']);
    const later = les('het-getal-dat-blijft-staan');
    expect(newChips(map, later).map((c) => c.type).sort()).toEqual(['74HC175', '74HC574']);
    expect(priorTerms(map, later, lessons).map((p) => p.term)).toContain('hc74');
  });
});

describe('een chipnaam zegt overal wat de chip is', () => {
  it('elke chip heeft een korte omschrijving in beide talen', async () => {
    const { chipShortOf } = await import('../src/content/chips.ts');
    for (const c of CHIP_INFO) for (const l of ['nl', 'en'] as const) {
      const s = chipShortOf(c.type, l);
      expect(s.length, c.type + ' ' + l).toBeGreaterThan(4);
      expect(s.length, c.type + ' ' + l).toBeLessThanOrEqual(40);
      expect(s, c.type).not.toMatch(/^(blokje met|block with)/);
    }
  });
  it('in lopende tekst komt de omschrijving achter de naam, tenzij die er al staat', async () => {
    const { chipNote } = await import('../src/content/chips.ts');
    expect(chipNote('hc86', ' op het bord', 'nl')).toBe(' (vier ANDERS-poorten)');
    expect(chipNote('hc86', ' (vier ANDERS-poorten)', 'nl')).toBe('');
    expect(chipNote('hc86', ' · poot 1 in e2', 'nl')).toBe(' (vier ANDERS-poorten)');
    expect(chipNote('xor', ' op het bord', 'nl')).toBe('');
  });
  it('de bouwstappen noemen bij elke chip wat hij is', () => {
    for (const L of nl.lessons) for (const s of L.steps) for (const m of s.text.matchAll(/(74HC\d+|NE555) · poot 1/g)) expect(s.text, L.slug).toContain(m[1] + ' (');
  });
  it('elke plek die een chip laat zien, gebruikt de omschrijving', () => {
    const files = ['src/bench.ts', 'src/visuals.ts', 'src/proefbord.ts', 'src/proefbord-core.ts', 'src/board-plan.ts', 'src/shared.ts', 'src/begrippen.ts'];
    for (const f of files) expect(readFileSync(f, 'utf8'), f).toMatch(/chipShort|chipTag|chipNote/);
  });
});
