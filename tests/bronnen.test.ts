/**
 * Bronvermelding (wens Rene, 22 dec 2026): elk hoofdstuk heeft bronnen, elke koppeling bestaat, en van elke bron kom je
 * terug bij een hoofdstuk of les. Of de adressen nog werken kijkt de Linkcontrole elke week na (scripts/bronnencontrole.mjs).
 */
import { readFileSync } from 'fs';
import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { course } from '../src/content/course.ts';
import { WERELD_BRONNEN } from '../src/content/geschiedenis-wereld.ts';
import { BRONNEN, HOOFDSTUK_BRONNEN, LES_BRONNEN } from '../src/content/bronnen.ts';
import { homeOf, PATHS, pathTabs } from '../src/paths.ts';
import { staticPages } from '../src/vindbaar.ts';
// @ts-expect-error het script is gewoon JavaScript
import { isWeg } from '../scripts/bronnencontrole.mjs';

const tabs = PATHS.flatMap((p) => pathTabs(nl, p).map((tab) => ({ p, tab })));
const ids = new Set(BRONNEN.map((b) => b.id));
/** Sites die geen beveiligd adres hebben. */
const ZONDER_HTTPS = ['hyperphysics', 'sutton-barto'];

describe('bronnen', () => {
  it('heeft bij elke bron een naam, maker en uitleg in twee talen, een adres en een datum', () => {
    expect(ids.size).toBe(BRONNEN.length);
    expect(new Set(BRONNEN.map((b) => b.url)).size, 'elk adres staat er één keer in').toBe(BRONNEN.length);
    for (const b of BRONNEN) {
      for (const x of [b.naam, b.maker, b.wat]) { expect(x.length, b.id).toBe(2); for (const s of x) expect(s.trim(), b.id).not.toBe(''); }
      for (const s of b.wat) { expect(s, b.id).toMatch(/\.$/); expect(s.length, b.id).toBeLessThanOrEqual(120); }
      expect(b.wat[0], b.id).not.toBe(b.wat[1]);
      expect(b.url, b.id).toMatch(ZONDER_HTTPS.includes(b.id) ? /^http:\/\// : /^https:\/\//);
      expect(b.nagekeken, b.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(b.id).toMatch(/^[a-z0-9-]+$/);
      expect(['boek', 'uitleg', 'onderzoek', 'instantie', 'standaard', 'maker', 'museum'], b.id).toContain(b.soort);
    }
  });

  it('geeft elk hoofdstuk van elk pad minstens twee bronnen', () => {
    for (const { p, tab } of tabs) expect(HOOFDSTUK_BRONNEN[tab.id]?.length ?? 0, p.key + '/' + tab.id + ' ' + tab.title).toBeGreaterThanOrEqual(2);
  });

  it('koppelt alleen aan hoofdstukken, lessen en bronnen die bestaan', () => {
    const keys = tabs.map((x) => x.tab.id);
    expect(new Set(keys).size, 'een hoofdstuksleutel is uniek over alle paden').toBe(keys.length);
    for (const k of Object.keys(HOOFDSTUK_BRONNEN)) expect(keys, k).toContain(k);
    for (const s of Object.keys(LES_BRONNEN)) { expect(homeOf(nl, s), s).toBeDefined(); expect(keys, s).not.toContain(s); }
    for (const [k, list] of [...Object.entries(HOOFDSTUK_BRONNEN), ...Object.entries(LES_BRONNEN)]) {
      expect(new Set(list).size, k).toBe(list.length);
      for (const id of list) expect(ids.has(id), k + ' → ' + id).toBe(true);
    }
  });

  it('gebruikt elke bron, zodat je van de index altijd bij een les of hoofdstuk uitkomt', () => {
    const gebruikt = new Set([...Object.values(HOOFDSTUK_BRONNEN), ...Object.values(LES_BRONNEN)].flat());
    expect([...ids].filter((id) => !gebruikt.has(id))).toEqual([]);
  });

  it('noemt ook de bronnen die al in de lessen zelf stonden', () => {
    const adressen = BRONNEN.map((b) => b.url), sites = new Set(adressen.map((u) => new URL(u).hostname));
    for (const s of course.flatMap((ch) => ch.sources)) expect(sites.has(new URL(s.url).hostname), s.url).toBe(true);
    for (const [slug, list] of Object.entries(WERELD_BRONNEN)) for (const b of list) {
      const bron = BRONNEN.find((x) => x.url === b.href);
      expect(bron, b.href).toBeDefined();
      expect(LES_BRONNEN[slug], slug).toContain(bron!.id);
    }
  });

  it('heeft een gewone pagina met alle bronnen, die een zoekmachine kan vinden', () => {
    const page = staticPages(nl).find((p) => p.dir === 'bronnen')!;
    for (const b of BRONNEN) expect(page.html, b.id).toContain('href="' + b.url.replace(/&/g, '&amp;') + '"');
    expect(page.html).not.toContain(' Bij .');
  });

  it('meldt in de linkcontrole alleen wat echt weg is', () => {
    expect([404, '410', 'ENOTFOUND'].every(isWeg)).toBe(true);
    expect(['200', '403', '429', '503', 'TimeoutError'].some(isWeg)).toBe(false);
    expect(readFileSync('.github/workflows/linkcontrole.yml', 'utf8')).toContain('scripts/bronnencontrole.mjs src/content/bronnen.json');
  });
});
