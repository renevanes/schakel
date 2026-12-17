/**
 * De index van de bibliotheek (src/bibliotheek-core.ts) en de onderwerpen (src/content/onderwerpen.ts).
 * Elke les van elk pad staat er precies één keer in, met minstens één onderwerp, een soort en een duur.
 */
import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl';
import { PATHS, pathItems } from '../src/paths';
import { EXTRA, ONDERWERPEN, PER_HOOFDSTUK } from '../src/content/onderwerpen';
import { LEER_ROUTES } from '../src/content/leerroutes';
import { SOORTEN, lessenVanOnderwerp, libraryItems, onderwerpText } from '../src/bibliotheek-core';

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
