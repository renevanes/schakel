/**
 * De index van de bibliotheek (src/bibliotheek-core.ts) en de onderwerpen (src/content/onderwerpen.ts).
 * Elke les van elk pad staat er precies één keer in, met minstens één onderwerp, een soort en een duur.
 */
import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { PATHS, pathItems } from '../src/paths.ts';
import { EXTRA, ONDERWERPEN, PER_HOOFDSTUK } from '../src/content/onderwerpen.ts';
import { LEER_ROUTES } from '../src/content/leerroutes.ts';
import { DUREN, LESVORMEN, NIVEAUS, SCHAKEL, SOORTEN, beroepText, duurVan, lessenVanOnderwerp, libraryBase, libraryItems, onderwerpText, registerLibItems } from '../src/bibliotheek-core.ts';
import { BEROEPEN, BEROEP_EXTRA, BEROEP_PER_DEEL } from '../src/content/beroepen.ts';
import { DIMS, countLib, emptyState, filterLib, libHash, matchesQuery, parseLibHash, presentValues } from '../src/bibliotheek-filter.ts';
import { sectionKey } from '../src/paths.ts';

const items = libraryItems(nl);
const slugs = new Set(PATHS.flatMap((p) => pathItems(nl, p).map((i) => i.slug)));

describe('bibliotheek-index', () => {
  it('heeft elke les precies één keer', () => {
    expect(items.map((i) => i.slug).sort()).toEqual([...slugs].sort());
    expect(new Set(items.map((i) => i.slug)).size).toBe(items.length);
  });
  it('geeft elke les een titel, doel, soort, duur en adres', () => {
    for (const i of items) {
      expect(i.title && i.goal && i.href.startsWith('#'), i.slug).toBeTruthy();
      expect(SOORTEN, i.slug).toContain(i.soort);
      expect(i.min > 0 && i.max >= i.min, i.slug).toBe(true);
    }
    expect(new Set(items.map((i) => i.soort))).toEqual(new Set(SOORTEN));
    expect(items.map((i) => i.order)).toEqual(items.map((_, n) => n));
  });
  it('vindt de begrippen van een les', () => {
    expect(items.filter((i) => !i.terms.length).length).toBeLessThan(items.length / 10);
    for (const i of items) for (const t of i.terms) expect(nl.glossary[t], i.slug + ': ' + t).toBeTruthy();
    expect(items.find((i) => i.slug === 'data-grafiek-lezen')!.terms).toContain('grafiek');
    expect(items.find((i) => i.slug === 'het-geheime-slot')!.terms).toContain('and');
  });
});

describe('onderwerpen', () => {
  it('geeft elke les minstens één onderwerp, en elk onderwerp lessen', () => {
    expect(items.filter((i) => !i.onderwerpen.length).map((i) => i.slug)).toEqual([]);
    for (const o of ONDERWERPEN) expect(lessenVanOnderwerp(items, o.key).length, o.key).toBeGreaterThan(5);
  });
  it('noemt alleen bestaande lessen, hoofdstukken en onderwerpen', () => {
    const keys = new Set(ONDERWERPEN.map((o) => o.key));
    expect(Object.keys(EXTRA).filter((s) => !slugs.has(s))).toEqual([]);
    for (const p of PATHS) {
      const chapters = new Set(pathItems(nl, p).map((i) => i.chapter.key));
      expect(Object.keys(PER_HOOFDSTUK[p.key]).filter((k) => k !== '*' && !chapters.has(k)), p.key).toEqual([]);
    }
    expect([...Object.values(PER_HOOFDSTUK).flatMap((x) => Object.values(x).flat()), ...Object.values(EXTRA).flat()].filter((k) => !keys.has(k))).toEqual([]);
  });
  it('zet elke les van de route Natuurkunde achter techniek onder Natuurkunde', () => {
    const route = LEER_ROUTES.find((r) => r.key === 'natuurkunde')!;
    const nk = new Set(lessenVanOnderwerp(items, 'natuurkunde').map((i) => i.slug));
    expect(route.chapters.flatMap((ch) => ch.lessen.map(([s]) => s)).filter((s) => !nk.has(s))).toEqual([]);
  });
  it('heeft een titel en uitleg in het Nederlands en het Engels', () => {
    for (const o of ONDERWERPEN) for (const lng of ['nl', 'en'] as const) {
      const { title, sub } = onderwerpText(o.key, lng);
      expect(title && sub, o.key + ' ' + lng).toBeTruthy();
    }
  });
});

describe('niveau, duur, lesvorm en maker', () => {
  it('geeft elke les een niveau, duur, lesvorm en maker', () => {
    for (const i of items) {
      expect(NIVEAUS, i.slug).toContain(i.niveau);
      expect(DUREN, i.slug).toContain(i.duur);
      expect(LESVORMEN, i.slug).toContain(i.soort);
      expect(i.maker, i.slug).toBe(SCHAKEL);
    }
    for (const n of NIVEAUS) expect(items.some((i) => i.niveau === n), n).toBe(true);
    for (const d of DUREN) expect(items.some((i) => i.duur === d), d).toBe(true);
  });
  it('noemt de verhaal-lessen aan het begin van elk pad Kennismaken, en Verdieping alleen wat apart telt', () => {
    const kennis = items.filter((i) => i.niveau === 'kennismaken');
    for (const p of PATHS) expect(kennis.filter((i) => i.path?.key === p.key).length, p.key).toBeGreaterThanOrEqual(2);
    for (const i of kennis) expect(i.slug, i.slug).toMatch(/verhaal-/);
    for (const i of items) expect(i.niveau === 'verdieping', i.slug).toBe(i.extra);
  });
  it('rekent de duur uit het midden van kortste en langste tijd', () => {
    expect([duurVan(5, 10), duurVan(10, 15), duurVan(15, 25), duurVan(20, 30)]).toEqual(['kort', 'middel', 'middel', 'lang']);
  });
  it('heeft de lichte index zonder begrippen en dezelfde lessen', () => {
    expect(libraryBase(nl).map((i) => i.slug)).toEqual(items.map((i) => i.slug));
  });
});

describe('beroepen', () => {
  it('geeft elk beroep lessen, en noemt alleen bestaande beroepen en lessen', () => {
    const keys = new Set(BEROEPEN.map((b) => b.key));
    for (const b of BEROEPEN) expect(items.filter((i) => i.beroepen.includes(b.key)).length, b.key).toBeGreaterThanOrEqual(5);
    expect([...Object.values(BEROEP_PER_DEEL).flatMap((x) => Object.values(x).flat()), ...Object.values(BEROEP_EXTRA).flat()].filter((k) => !keys.has(k))).toEqual([]);
    expect(Object.keys(BEROEP_EXTRA).filter((s) => !slugs.has(s))).toEqual([]);
  });
  it('noemt per bestaand pad alleen bestaande delen en hoofdstukken', () => {
    for (const p of PATHS) {
      const its = pathItems(nl, p), known = new Set([...its.map((i) => i.chapter.key), ...its.map((i) => sectionKey(i)), '*']);
      expect(Object.keys(BEROEP_PER_DEEL[p.key] ?? {}).filter((k) => !known.has(k)), p.key).toEqual([]);
    }
  });
  it('geeft de meeste lessen een beroep', () => {
    expect(items.filter((i) => i.beroepen.length).length).toBeGreaterThan(items.length * 0.8);
  });
  it('heeft een titel en uitleg in het Nederlands en het Engels', () => {
    for (const b of BEROEPEN) for (const lng of ['nl', 'en'] as const) {
      const { title, sub } = beroepText(b.key, lng);
      expect(title && sub, b.key + ' ' + lng).toBeTruthy();
    }
  });
});

describe('zoeken en filteren', () => {
  it('zoekt zonder op hoofdletters en accenten te letten, in titel, doel, hoofdstuk en pad', () => {
    const i = items.find((x) => x.slug === 'je-eerste-lampje')!;
    expect(matchesQuery(i, i.title.toUpperCase())).toBe(true);
    expect(matchesQuery(i, 'lámpje')).toBe(true);
    expect(matchesQuery(i, i.pathTitle + ' ' + i.chapter)).toBe(true);
    expect(matchesQuery(i, 'quantumcomputer')).toBe(false);
    expect(matchesQuery(i, 'transistor', new Map([[i.slug, 'transistor']]))).toBe(true);
  });
  it('kiest binnen een filter met OF en tussen filters met EN', () => {
    const s = emptyState();
    s.f.duur = ['kort'];
    const kort = filterLib(items, s);
    expect(kort.length).toBe(items.filter((i) => i.duur === 'kort').length);
    s.f.duur = ['kort', 'lang'];
    expect(filterLib(items, s).length).toBe(items.filter((i) => i.duur !== 'middel').length);
    s.f.onderwerp = ['ai'];
    expect(filterLib(items, s).every((i) => i.onderwerpen.includes('ai') && i.duur !== 'middel')).toBe(true);
    s.q = 'neuron';
    const hits = filterLib(items, s);
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.every((i) => matchesQuery(i, 'neuron'))).toBe(true);
  });
  it('telt per filterwaarde wat je krijgt als je hem erbij kiest', () => {
    const s = emptyState();
    s.f.onderwerp = ['natuurkunde'];
    s.f.duur = ['kort'];
    const n = countLib(items, s, 'duur');
    for (const d of DUREN) expect(n.get(d) ?? 0, d).toBe(items.filter((i) => i.onderwerpen.includes('natuurkunde') && i.duur === d).length);
    const all = countLib(items, emptyState(), 'niveau');
    expect([...all.values()].reduce((a, b) => a + b, 0)).toBe(items.length);
  });
  it('toont alleen filterwaarden met lessen, en het filter Maker pas met een tweede maker', () => {
    expect(presentValues(items, 'vorm', LESVORMEN)).toEqual(SOORTEN);
    expect(presentValues(items, 'maker', [SCHAKEL])).toEqual([SCHAKEL]);
    for (const d of DIMS) expect(presentValues(items, d, []).length, d).toBeGreaterThan(0);
  });
  it('zet de filterstaat in het adres en leest hem er weer uit', () => {
    const s = emptyState();
    s.f.onderwerp = ['natuurkunde', 'ai'];
    s.f.duur = ['kort'];
    s.f.vorm = ['bouwen'];
    s.q = 'batterij & lamp';
    const h = libHash(s);
    expect(h.startsWith('#leren?onderwerp=natuurkunde,ai&duur=kort&lesvorm=bouwen&q=')).toBe(true);
    expect(parseLibHash(h)).toEqual(s);
    expect(libHash(emptyState())).toBe('#leren');
    expect(parseLibHash('#leren')).toEqual(emptyState());
    expect(parseLibHash('#leren?tab=routes').tab).toBe('routes');
    expect(parseLibHash('#leren?tab=onzin&x=1')).toEqual(emptyState());
  });
});

describe('lessen van buiten de paden', () => {
  it('neemt een les van een organisatie op, met lesvorm Lezen en doen', () => {
    const before = libraryBase(nl).length;
    registerLibItems([{ slug: 'org-test-veilig-werken', href: '#org-test', title: 'Veilig werken', goal: 'Je weet hoe je veilig werkt.', pathTitle: 'Proef', chapterKey: '', chapter: '',
      extra: false, soort: 'lezen', min: 5, max: 10, niveau: 'kern', onderwerpen: ['netwerk'], beroepen: ['cyber'], maker: 'Voorbeeld' }]);
    const after = libraryBase(nl);
    expect(after.length).toBe(before + 1);
    const org = after.at(-1)!;
    expect([org.order, org.duur, org.maker]).toEqual([before, 'kort', 'Voorbeeld']);
    expect(presentValues(after, 'maker', [SCHAKEL])).toEqual([SCHAKEL, 'Voorbeeld']);
    expect(presentValues(after, 'vorm', LESVORMEN)).toEqual(LESVORMEN);
  });
});
