import { describe, expect, it } from 'vitest';
import { KIJK_TERMS } from '../src/content/kijk-begrippen.gen.ts';
import { readFileSync, readdirSync } from 'fs';
import { nl } from '../src/content/nl.ts';
import { LEER_ROUTES, MATEN, type Maat } from '../src/content/leerroutes.ts';
import { homeOf, itemMinutes, kijkLesson, nextInPath, routeItems, routesWith, setRouteMaat } from '../src/paths.ts';
import { lesPlek } from '../src/les-plek.ts';
import { t } from '../src/i18n.ts';

/* Routes (plan invalshoeken, 15 dec 2026): lessen uit alle paden op een rij. */
describe('routes', () => {
  it('noemen alleen lessen die bestaan, elk één keer', () => {
    for (const r of LEER_ROUTES) {
      const slugs = r.chapters.flatMap((ch) => ch.lessen.map(([s]) => s));
      expect(slugs.filter((s) => !homeOf(nl, s)), r.key).toEqual([]);
      expect(slugs.filter((s, i) => slugs.indexOf(s) !== i), r.key).toEqual([]);
    }
  });

  it('hebben in elke maat genoeg lessen, en elk hoofdstuk lessen buiten Vak', () => {
    for (const r of LEER_ROUTES) {
      const sizes = MATEN.map((m) => routeItems(nl, r, m).length);
      expect(sizes[0], r.key + ' Kennismaken').toBeGreaterThanOrEqual(6);
      expect(sizes[0], r.key + ' Kennismaken').toBeLessThanOrEqual(20);
      expect(sizes[1]).toBeGreaterThan(sizes[0]);
      expect(sizes[2]).toBeGreaterThan(sizes[1]);
      for (const ch of r.chapters) if (ch.id !== 'vak') expect(ch.lessen.some(([, m]) => m !== 'vak'), r.key + '/' + ch.id).toBe(true);
    }
  });

  /* AI op het werk (plan voor ondernemingen, René 17 dec 2026): de routepagina toont "ongeveer 1 uur" bij Kennismaken en hooguit 4 uur bij Volledig. */
  it('AI op het werk: Kennismaken rond een uur, Volledig hooguit vier uur, op het niveau van gewone lessen', () => {
    const r = LEER_ROUTES.find((x) => x.key === 'ai-op-het-werk')!;
    const hours = (m: Maat) => Math.max(1, Math.round(routeItems(nl, r, m).reduce((sum, x) => sum + itemMinutes(x), 0) / 60));
    expect(hours('kort')).toBe(1);
    expect(hours('volledig')).toBeGreaterThanOrEqual(3);
    expect(hours('volledig')).toBeLessThanOrEqual(4);
    expect(routeItems(nl, r, 'volledig').filter((x) => /^(vak|ai-vak|diep)-/.test(x.slug)).map((x) => x.slug)).toEqual([]);
  });

  /* Natuurkunde achter techniek (plan inhoud-uitbreiding C1): Kennismaken rond anderhalf uur, Volledig rond vier uur, vaklessen alleen in Vak. */
  it('Natuurkunde achter techniek: Kennismaken rond anderhalf uur, Volledig rond vier uur', () => {
    const r = LEER_ROUTES.find((x) => x.key === 'natuurkunde')!;
    const minutes = (m: Maat) => routeItems(nl, r, m).reduce((sum, x) => sum + itemMinutes(x), 0);
    expect(minutes('kort')).toBeGreaterThanOrEqual(75);
    expect(minutes('kort')).toBeLessThanOrEqual(105);
    expect(minutes('volledig')).toBeGreaterThanOrEqual(210);
    expect(minutes('volledig')).toBeLessThanOrEqual(270);
    expect(routeItems(nl, r, 'volledig').filter((x) => /^(vak|app-vak|ai-vak|diep)-/.test(x.slug)).map((x) => x.slug)).toEqual([]);
  });

  it('hebben Nederlandse en Engelse teksten, over de inhoud', () => {
    const about = /\b(les|lessen|lesson|lessons|pad|path|route|hoofdstuk|chapter)\b/i;
    for (const r of LEER_ROUTES) {
      for (const x of [r.title, r.vraag, r.doel, ...r.chapters.flatMap((ch) => [ch.title, ch.sub, ch.vraag, ch.eind])]) {
        expect(x[0].trim().length && x[1].trim().length, r.key).toBeTruthy();
        expect(x[0] === x[1] && !/^[A-Z]/.test(x[0]) ? 'zelfde tekst: ' + x[0] : '', r.key).toBe('');
      }
      for (const ch of r.chapters) for (const x of [ch.vraag, ch.eind]) { expect(x[0], r.key).not.toMatch(about); expect(x[1], r.key).not.toMatch(about); }
    }
  });

  it('volgen de route voor Les x van y, Volgende les en Sluiten, als je de les via de route opent', () => {
    const r = LEER_ROUTES[0];
    setRouteMaat(r.key, 'kort');
    const list = routeItems(nl, r, 'kort'), second = list[1], last = list[list.length - 1], via = 'route-' + r.key;
    expect(list.every((x) => x.href.endsWith('via=' + via)), 'elke les op de routepagina opent met de route als ingang').toBe(true);
    expect(nextInPath(nl, list[0].slug)?.slug).not.toBe(second.slug);
    expect(lesPlek(nl, list[0].slug, via).volgende?.slug).toBe(second.slug);
    expect(lesPlek(nl, second.slug, via).via).toMatchObject({ n: 2, van: list.length, href: '#route-' + r.key });
    expect(lesPlek(nl, second.slug, via).sluit).toBe('#route-' + r.key);
    const end = lesPlek(nl, last.slug, via);
    expect([end.volgende, end.sluit, end.eindKnop]).toEqual([undefined, '#route-' + r.key, t('Terug naar de route')]);
    /* Een les buiten de route volgt gewoon zijn pad; zonder ingang ook. */
    expect(lesPlek(nl, 'je-spullen', via).via).toBeUndefined();
    expect(lesPlek(nl, second.slug).sluit).toMatch(/^#pad-/);
  });

  it('weten in welke routes een les staat', () => {
    expect(routesWith('ai-een-neuron').map((r) => r.key)).toContain('ai-van-chip-tot-chatbot');
  });

  it('bevatten geen les die naar "de vorige les" verwijst', () => {
    const bad = /vorige les|previous lesson/i;
    for (const r of LEER_ROUTES) for (const ch of r.chapters) for (const [slug] of ch.lessen) {
      const k = kijkLesson(slug), b = nl.lessons.find((l) => l.slug === slug);
      const text = JSON.stringify(k ?? '') + JSON.stringify(b ?? '', (_, v) => typeof v === 'function' ? undefined : v);
      expect(bad.test(text) ? slug : '', r.key).toBe('');
    }
  });
});

/* Een les kan in meerdere routes staan, dus verwijst hij niet naar "de vorige les" maar noemt hij die les. Alleen de doorlopende bouwreeksen
 * (De computer van Schakel en De grote rekenmachine) bouwen steeds op hetzelfde bord verder en mogen het zo zeggen. */
describe('lesteksten', () => {
  it('zeggen niet "vorige les", behalve in de doorlopende bouwreeksen', () => {
    const allowed = ['computer.ts', 'computer-uitleg.ts', 'rekenmachine.ts', 'types.ts'];
    const hits = ['src/content', 'src/lessen'].flatMap((d) => readdirSync(d, { recursive: true, encoding: 'utf8' }).map((f) => d + '/' + f)).filter((f) => f.endsWith('.ts') && !allowed.includes(f.replace(/^src\/content\//, '')))
      .flatMap((f) => readFileSync(f, 'utf8').split('\n').map((line, i) => /vorige les|previous lesson|earlier lessons/i.test(line) ? f + ':' + (i + 1) : '').filter(Boolean));
    expect(hits).toEqual([]);
  });
});

import { theoryModules } from '../src/content/theorie.ts';
import { termMap } from '../src/begrippen-core.ts';
import { lessonTerms, ROUTE_TERMS_MAX, routeNewTerms, termSpots } from '../src/begrippen-plekken.ts';

/* Een route haalt lessen uit verschillende paden. Elk begrip moet in de route uitgelegd zijn vóór of bij het eerste gebruik. */
describe('begrippen in een route', () => {
  const modules = theoryModules(), spots = termSpots(nl, modules, 'nl', termMap(nl, modules, 'nl'), KIJK_TERMS), terms = lessonTerms(spots);
  it('elk begrip is in de route eerder uitgelegd, of staat als nieuw woord op het voorblad waar het voor het eerst voorkomt', () => {
    for (const r of LEER_ROUTES) for (const m of MATEN) {
      const slugs = routeItems(nl, r, m).map((x) => x.slug), explained = new Set<string>();
      slugs.forEach((slug, i) => {
        const fresh = routeNewTerms(spots, terms, slugs, slug);
        expect(fresh.length, r.key + '/' + m + ' ' + slug + ': te veel nieuwe woorden').toBeLessThanOrEqual(ROUTE_TERMS_MAX);
        for (const id of fresh) explained.add(id);
        for (const id of terms.get(slug) ?? []) {
          if (/^r\d/.test(id)) continue;
          const home = spots.home.get(id)?.slug, homeAt = home ? slugs.indexOf(home) : -1;
          expect(explained.has(id) || (homeAt >= 0 && homeAt <= i), r.key + '/' + m + ' ' + slug + ': ' + id).toBe(true);
        }
      });
    }
  });
  it('noemt een woord alleen nieuw als de route het nog niet had', () => {
    const r = LEER_ROUTES.find((x) => x.key === 'beveiliging')!, slugs = routeItems(nl, r, 'vak').map((x) => x.slug);
    const firstBit = slugs.find((s) => (terms.get(s) ?? []).includes('bit'))!;
    expect(routeNewTerms(spots, terms, slugs, firstBit)).toContain('bit');
    const later = slugs.slice(slugs.indexOf(firstBit) + 1).find((s) => (terms.get(s) ?? []).includes('bit'));
    if (later) expect(routeNewTerms(spots, terms, slugs, later)).not.toContain('bit');
  });
});

describe('Komt ook voor in', () => {
  it('noemt op het voorblad elke route met de les, met het hoofdstuk erbij', async () => {
    const { alsoInNote } = await import('../src/komt-ook-voor.ts');
    const { LEER_ROUTES } = await import('../src/content/leerroutes.ts');
    for (const r of LEER_ROUTES) for (const ch of r.chapters) for (const [slug] of ch.lessen) {
      const html = alsoInNote(slug);
      expect(html, slug).toContain('href="#route-' + r.key + '/' + ch.id + '"');
      expect(ch.title.some((x) => html.includes(x)), slug).toBe(true);
    }
    expect(alsoInNote('bestaat-niet')).toBe('');
  });
});

describe('routekaarten', () => {
  it('tellen paden met enkelvoud, ook als een route uit één pad komt', () => {
    const src = readFileSync('src/route-page.ts', 'utf8');
    expect(src).not.toMatch(/\+ t\(' paden'\)/);
  });
});
