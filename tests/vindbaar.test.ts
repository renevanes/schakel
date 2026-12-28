import { LEER_ROUTES } from '../src/content/leerroutes.ts';
import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { PATHS, pathItems } from '../src/paths.ts';
import { START_QUESTIONS } from '../src/content/startvragen.ts';
import { allLessons, clip, sitemap, staticPages } from '../src/vindbaar.ts';

/* Vindbaar (groeiplan 15 dec 2026): een gewone pagina per pad, les en begrip, zodat een zoekmachine elke les kan vinden. */
describe('losse pagina\'s per pad, les en begrip', () => {
  const pages = staticPages(nl);
  const dirs = new Set(pages.map((p) => p.dir));

  it('elk pad, elke les en elk begrip heeft een eigen pagina', () => {
    for (const p of PATHS) expect(dirs.has('pad/' + p.key)).toBe(true);
    for (const r of LEER_ROUTES) expect(dirs.has('route/' + r.key)).toBe(true);
    for (const p of PATHS) for (const it of pathItems(nl, p)) expect(dirs.has('les/' + it.slug), it.slug).toBe(true);
    for (const id of Object.keys(nl.glossary)) expect(dirs.has('begrip/' + id), id).toBe(true);
    expect(dirs.has('lessen')).toBe(true);
    expect(dirs.size).toBe(pages.length);
  });

  it('elke pagina heeft een titel, een korte omschrijving en geen opmaakcodes', () => {
    for (const p of pages) {
      expect(p.title.trim(), p.dir).not.toBe('');
      expect(p.description.length, p.dir).toBeGreaterThan(20);
      expect(p.description.length, p.dir).toBeLessThanOrEqual(160);
      expect(p.html, p.dir).not.toMatch(/\[\[|\]\]|undefined|NaN/);
      expect(p.html, p.dir).toContain('<link rel="canonical" href="https://renevanes.github.io/schakel/' + p.dir + '/">');
    }
  });

  it('delen één stijlbestand, zodat de opmaak niet in elke pagina opnieuw staat', () => {
    for (const p of pages) {
      expect(p.html, p.dir).not.toContain('<style>');
      expect(p.html, p.dir).toContain('<link rel="stylesheet" href="' + '../'.repeat(p.dir.split('/').length) + 'vindbaar.css">');
    }
  });

  it('elke link naar een andere losse pagina bestaat', () => {
    for (const p of pages) {
      const depth = p.dir.split('/').length;
      for (const [, href] of p.html.matchAll(/href="([^"#]+\/)"/g)) {
        if (href.startsWith('http')) continue;
        const parts = p.dir.split('/');
        const target = new URL(href, 'https://x/' + parts.join('/') + '/').pathname.replace(/^\/|\/$/g, '');
        if (target === '' || href === '../'.repeat(depth)) continue;
        expect(dirs.has(target), p.dir + ' → ' + href).toBe(true);
      }
    }
  });

  it('elke les opent met een knop de les in de app', () => {
    for (const l of allLessons(nl)) {
      const page = pages.find((p) => p.dir === 'les/' + l.slug)!;
      expect(page.html).toContain('href="../../' + l.href + '"');
    }
  });

  it('de sitemap noemt de startpagina en alle losse pagina\'s', () => {
    const xml = sitemap(pages);
    expect(xml).toContain('<loc>https://renevanes.github.io/schakel/</loc>');
    expect(xml.match(/<url>/g)?.length).toBe(pages.length + 1);
    expect(xml).not.toContain('lastmod');
  });

  it('zet de beschrijving één keer in de kop van een pagina', () => {
    for (const p of pages) expect(p.html.match(/name="description"|property="og:description"/g)?.length, p.dir).toBe(1);
  });

  it('clip breekt af op een woord', () => {
    expect(clip('kort')).toBe('kort');
    const long = 'woord '.repeat(60);
    expect(clip(long).length).toBeLessThanOrEqual(156);
    expect(clip(long).endsWith('woord…')).toBe(true);
  });
});

describe('Begin met een vraag', () => {
  it('elke vraag opent een les die in een pad staat', () => {
    const slugs = new Set(PATHS.flatMap((p) => pathItems(nl, p).map((it) => it.slug)));
    for (const sq of START_QUESTIONS) expect(slugs.has(sq.slug), sq.slug).toBe(true);
  });
  it('vragen zijn echte vragen, in beide talen, en verschillen van elkaar', () => {
    for (const sq of START_QUESTIONS) { expect(sq.q[0]).toMatch(/\?$/); expect(sq.q[1]).toMatch(/\?$/); }
    expect(new Set(START_QUESTIONS.map((s) => s.slug)).size).toBe(START_QUESTIONS.length);
    expect(START_QUESTIONS.length).toBeGreaterThanOrEqual(6);
  });
  it('vragen gaan over de inhoud, niet over de les of het pad', () => {
    for (const sq of START_QUESTIONS) expect(sq.q.join(' ')).not.toMatch(/\b(les|lessen|pad|lesson|path|hoofdstuk|chapter)\b/i);
  });
});
