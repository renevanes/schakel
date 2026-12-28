/** Versiebeheer van de lessen (src/les-versies-core.ts): elke les heeft een versie, en alleen een echte verandering geeft een nieuwe. */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'fs';
import changelog from '../changelog.json' with { type: 'json' };
import lessen from '../versies/lessen.json' with { type: 'json' };
import stand from '../versies/stand.json' with { type: 'json' };
import { nl } from '../src/content/nl.ts';
import { PATHS, pathItems } from '../src/paths.ts';
import { regel } from '../src/les-versies-tekst.ts';
import { DELEN, perRegel, vergelijk, werkBij, type LesStand, type LesVersies, type Scherm, type Soort, type Stand } from '../src/les-versies-core.ts';

const versies = lessen as unknown as LesVersies, oudeStand = stand as unknown as Stand;
const scherm = (kop: string, tekst = 'a', vak = 'b', beeld = 'c'): Scherm => [kop, kop + ' en', tekst, vak, beeld];
const basis: LesStand = { naam: 'Les', schermen: [scherm('Een', '1'), scherm('Twee', '2'), scherm('Drie', '3')], delen: { doel: 'd', kern: 'k' }, vragen: ['v1', 'v2'], engels: 'e' };
const met = (x: Partial<LesStand>): LesStand => ({ ...basis, ...x });

describe('wat er in een les veranderde', () => {
  it('geeft niets als de les gelijk is', () => expect(vergelijk(basis, structuredClone(basis))).toEqual([]));

  it('noemt de schermen waarvan de uitleg, het niveau of de tekening veranderde', () => {
    expect(vergelijk(basis, met({ schermen: [scherm('Een', '1'), scherm('Twee', 'x'), scherm('Drie', '3', 'x', 'x')] })))
      .toEqual([['uitleg', [['Twee', 'Twee en']]], ['vak', [['Drie', 'Drie en']]], ['beeld', [['Drie', 'Drie en']]]]);
  });

  it('ziet een scherm erbij, een scherm weg en een andere volgorde', () => {
    expect(vergelijk(basis, met({ schermen: [scherm('Nieuw', 'n'), ...basis.schermen] }))).toEqual([['scherm-bij', [['Nieuw', 'Nieuw en']]]]);
    expect(vergelijk(basis, met({ schermen: basis.schermen.slice(1) }))).toEqual([['scherm-weg', 1]]);
    expect(vergelijk(basis, met({ schermen: [...basis.schermen].reverse() }))).toEqual([['volgorde']]);
  });

  it('ziet een nieuwe titel van een scherm als aangepaste uitleg, niet als een nieuw scherm', () => {
    expect(vergelijk(basis, met({ schermen: [scherm('Anders', '1'), ...basis.schermen.slice(1)] }))).toEqual([['uitleg', [['Anders', 'Anders en']]]]);
  });

  it('noemt bij veel schermen alleen het aantal', () => {
    const veel = (t: string) => met({ schermen: ['A', 'B', 'C', 'D'].map((k) => scherm(k, k + t)) });
    expect(vergelijk(veel('1'), veel('2'))).toEqual([['uitleg', 4]]);
  });

  it('telt vragen erbij, eraf en aangepast', () => {
    expect(vergelijk(basis, met({ vragen: ['v1', 'v2', 'v3'] }))).toEqual([['vraag-bij', 1]]);
    expect(vergelijk(basis, met({ vragen: ['v1'] }))).toEqual([['vraag-weg', 1]]);
    expect(vergelijk(basis, met({ vragen: ['v1', 'x'] }))).toEqual([['vraag', 1]]);
  });

  it('noemt het Engels alleen als er verder niets veranderde', () => {
    expect(vergelijk(basis, met({ engels: 'x' }))).toEqual([['engels']]);
    expect(vergelijk(basis, met({ engels: 'x', naam: 'Anders' }))).toEqual([['titel']]);
  });
});

describe('de geschiedenis bijwerken', () => {
  it('begint bij versie 1, telt alleen veranderde lessen door en laat verdwenen lessen vallen', () => {
    const een = werkBij({}, null, { a: basis, b: basis }, '1.0', '2026-12-20');
    expect(een).toEqual({ a: [['1.0', '2026-12-20', [['begin']]]], b: [['1.0', '2026-12-20', [['begin']]]] });
    const twee = werkBij(een, { a: basis, b: basis }, { a: met({ delen: { doel: 'x', kern: 'k' } }), c: basis }, '1.1', '2026-12-21');
    expect(Object.keys(twee)).toEqual(['a', 'c']);
    expect(twee.a).toEqual([['1.1', '2026-12-21', [['doel']]], ['1.0', '2026-12-20', [['begin']]]]);
    expect(twee.c).toEqual([['1.1', '2026-12-21', [['nieuw']]]]);
    expect(JSON.parse(perRegel(twee))).toEqual(twee);
  });
});

describe('versies/', () => {
  it('kent dezelfde lessen in de geschiedenis en in de stand', () => expect(Object.keys(versies)).toEqual(Object.keys(oudeStand)));

  it('heeft per les geldige versies van Schakel, de nieuwste vooraan', () => {
    const nr = new Map(changelog.map((v, i) => [v.version, i])), datum = new Map(changelog.map((v) => [v.version, v.date]));
    for (const [slug, lijst] of Object.entries(versies)) {
      expect(lijst.length, slug).toBeGreaterThan(0);
      lijst.forEach(([schakel, dag, wat], i) => {
        expect(datum.get(schakel), slug + ' ' + schakel).toBe(dag);
        expect(wat.length, slug + ' ' + schakel).toBeGreaterThan(0);
        if (i) expect(nr.get(schakel)!, slug).toBeGreaterThan(nr.get(lijst[i - 1][0])!);
        for (const w of wat) expect(regel(w), slug + ' ' + w[0]).toMatch(/^\S.*\.$/);
      });
    }
  });

  it('heeft voor elke soort wijziging een regel', () => {
    for (const s of ['begin', 'nieuw', 'titel', 'volgorde', 'engels', ...DELEN] as Soort[]) expect(regel([s]), s).toMatch(/\.$/);
    for (const s of ['scherm-bij', 'scherm-weg', 'uitleg', 'vak', 'beeld', 'vraag-bij', 'vraag-weg', 'vraag'] as Soort[]) for (const n of [1, 4]) expect(regel([s, n]), s).toMatch(/\.$/);
  });

  it('volgt elke les van de site', async () => {
    const { stand: nu } = await import('../scripts/versies/inhoud.ts');
    const slugs = [...new Set(PATHS.flatMap((p) => pathItems(nl, p).map((x) => x.slug)))];
    expect(slugs.filter((s) => !nu[s])).toEqual([]);
  }, 120_000);

  it('wordt bijgewerkt en vastgelegd bij elke publicatie', () => {
    const w = readFileSync('.github/workflows/publiceren.yml', 'utf8');
    expect(w).toContain('node scripts/les-versies.mjs');
    expect(w).toMatch(/git add -A .*\bversies\b/);
  });
});
