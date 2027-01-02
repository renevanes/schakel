import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { nl } from '../src/content/nl.ts';
import { UITSTAPJES } from '../src/content/uitstapjes.ts';
import { START_QUESTIONS } from '../src/content/startvragen.ts';
import { PATHS, homeOf, pathItems, pathTabs, isExtraBouw } from '../src/paths.ts';
import { t } from '../src/i18n.ts';
import { VIA_KNOP, herkomstVoor, lesPlek, metVia, onthoudHerkomst, plekKop, slugVanAdres, thuisVan, uitstapWaarde, viaVan } from '../src/les-plek.ts';
import { LEER_ROUTES } from '../src/content/leerroutes.ts';

/*
 * Een les in het geheel (docs/les-in-het-geheel.md, Rene 17 dec 2026): elke les toont pad › hoofdstuk, via elke ingang.
 * Sluiten en Verder volgen de ingang (vraag, route, uitstapje), anders het hoofdstuk.
 */
describe('de plek van een les', () => {
  const all = PATHS.flatMap((p) => pathItems(nl, p).map((item) => ({ p, item })));

  it('geeft elke les een pad en een hoofdstuk met een eigen scherm', () => {
    for (const { p, item } of all) {
      if (homeOf(nl, item.slug)?.path !== p) continue;
      const th = thuisVan(nl, item.slug);
      expect(th, item.slug).toBeDefined();
      const tab = pathTabs(nl, p).find((x) => '#pad-' + p.key + '/' + x.id === th!.href);
      expect(tab, item.slug + ' ' + th!.href).toBeDefined();
      /* Een extra bouwles heeft nummer 0 en telt niet mee in Les x van y. */
      const telt = tab!.list.filter((x) => !isExtraBouw(p, x));
      if (isExtraBouw(p, item)) expect(th!.n, item.slug).toBe(0);
      else expect(telt[th!.n - 1].slug, item.slug).toBe(item.slug);
      expect([th!.pad.key, th!.van, th!.hoofdstuk], item.slug).toEqual([p.key, telt.length, tab!.title]);
    }
  });

  it('sluit zonder ingang naar het hoofdstuk, niet naar de bovenkant van het pad', () => {
    for (const { item } of all) {
      const plek = lesPlek(nl, item.slug);
      expect(plek.sluit, item.slug).toMatch(/^#pad-[a-z0-9-]+\/[a-z0-9-]+$/);
      expect(plek.eindKnop).toBe(t('Naar het hoofdstuk'));
    }
  });

  it('noemt het einde van een extra route geen einde van het pad', () => {
    const pc = PATHS.find((p) => p.key === 'computer')!, extra = pathTabs(nl, pc).find((x) => x.group === 'extra' && x.list.length)!;
    const plek = lesPlek(nl, extra.list[extra.list.length - 1].slug);
    expect(plek.thuis).toMatchObject({ extra: true, href: '#pad-computer/' + extra.id });
    expect(plek.volgende).toBeUndefined();
    expect(plek.eindNoot).toBe(t('Dit was de laatste les van dit hoofdstuk.'));
  });

  it('zegt het als de volgende les in een ander hoofdstuk staat', () => {
    const ai = pathTabs(nl, PATHS.find((p) => p.key === 'ai')!).filter((x) => !x.group);
    const last = ai[0].list[ai[0].list.length - 1], plek = lesPlek(nl, last.slug);
    expect(plek.volgende?.slug).toBe(ai[1].list[0].slug);
    expect(plek.eindNoot).toBe(t('Dit was de laatste les van ') + ai[0].title + '.');
    expect(lesPlek(nl, ai[0].list[0].slug).eindNoot).toBe('');
  });

  it('volgt een vraag als ingang, tot de laatste les', () => {
    for (const q of START_QUESTIONS) {
      const via = 'vraag-' + q.art, last = q.lessons[q.lessons.length - 1];
      const end = lesPlek(nl, last, via);
      expect([end.via?.soort, end.sluit, end.volgende, end.eindKnop], q.art).toEqual(['vraag', '#vraag-' + q.art, undefined, t('Terug naar de vraag')]);
      expect(end.eindNoot).toBe(t('Dit was de laatste les bij deze vraag.'));
      expect(end.thuis, 'ook via een vraag blijft de thuis staan').toEqual(thuisVan(nl, last));
    }
  });

  it('brengt je na een uitstapje terug naar dezelfde kaart, met de ingang van die les', () => {
    for (const u of UITSTAPJES) {
      const from = homeOf(nl, u.from)!, to = homeOf(nl, u.to)!;
      const hash = metVia(from.item.href, 'vraag-' + START_QUESTIONS[0].art).replace('?', '?stap=uitleg-' + (u.card + 1) + '&');
      const waarde = uitstapWaarde(nl, hash)!;
      expect(waarde, u.from).toBe('les-' + u.from + '.uitleg-' + (u.card + 1) + '.vraag-' + START_QUESTIONS[0].art);
      const via = viaVan(nl, u.to, waarde)!;
      expect(via, u.from + ' → ' + u.to).toMatchObject({ soort: 'les', titel: from.item.title });
      expect(via.href).toBe(from.item.href + '?stap=uitleg-' + (u.card + 1) + '&via=vraag-' + START_QUESTIONS[0].art);
      const plek = lesPlek(nl, u.to, waarde);
      expect([plek.sluit, plek.volgende, plek.eindKnop]).toEqual([via.href, undefined, t('Terug naar je les')]);
      expect(plek.thuis?.pad.key).toBe(to.path.key);
    }
  });

  it('leest de les uit elk soort lesadres', () => {
    const bouw = nl.lessons.find((l) => homeOf(nl, l.slug))!;
    expect(slugVanAdres(nl, 'les-' + bouw.id)).toBe(bouw.slug);
    expect(slugVanAdres(nl, 'code-hallo-bordje')).toBe('hallo-bordje');
    expect(slugVanAdres(nl, 'ai-een-neuron')).toBe('ai-een-neuron');
    expect(slugVanAdres(nl, 'start')).toBeUndefined();
    expect(uitstapWaarde(nl, '#les-' + bouw.id)).toBe('les-' + bouw.slug);
    expect(viaVan(nl, 'ai-een-neuron', 'les-ai-een-neuron')).toBeUndefined();
    expect(viaVan(nl, 'ai-een-neuron', 'les-' + bouw.slug + '..les-x')).toBeUndefined();
  });

  it('toont pad en weg terug alleen op het voorblad en het eindscherm, niet op de kaarten tijdens de les', () => {
    for (const f of ['src/pc.ts', 'src/main.ts', 'src/code.ts']) {
      const src = readFileSync(f, 'utf8');
      expect(src, f).toContain('plek: plekKop(plek)');
      expect(src, f).toContain('plekKop(plek, false)');
      expect(src, f).not.toMatch(/viaBalk|kruimelpad\(|titelTip|tipAttrs\(t\('Deze les staat in/);
      expect(src, f).not.toMatch(/Terug naar het pad|lessonLabel|Lesoverzicht/);
      for (const m of src.matchAll(/lessonTop\([^\n]*/g)) expect(m[0], f).not.toMatch(/plek\.(thuis|via)|kruimel|via-balk/);
    }
    const top = readFileSync('src/lesson-kind.ts', 'utf8');
    expect(top.slice(top.indexOf('export function lessonTop'), top.indexOf('export function lessonOverview'))).not.toMatch(/tip|<button[^>]*les-title/);
  });

  it('zet alleen het kruimelpad in de kop: de sluitknop is de weg terug, er staat geen blok Terug naar … bij', () => {
    const plek = lesPlek(nl, 'ai-wat-je-hierna-ziet', 'vraag-video'), kop = plekKop(plek), eind = plekKop(plek, false);
    expect(kop).toContain('kruimelpad');
    expect(kop).toContain('kruimel-n');
    expect(eind).not.toContain('kruimel-n');
    const bouw = nl.lessons[0], route = LEER_ROUTES[0], routeLes = route.chapters[0].lessen[0][0];
    const kijk = all.find(({ item }) => item.slug !== bouw.slug && homeOf(nl, item.slug)?.path.key !== homeOf(nl, bouw.slug)?.path.key)!.item.slug;
    for (const [slug, via] of [['ai-wat-je-hierna-ziet', 'vraag-video'], [routeLes, 'route-' + route.key], [kijk, 'les-' + bouw.slug]]) {
      const p = lesPlek(nl, slug, via);
      expect(p.via, slug + ' ' + via).toBeDefined();
      expect(p.sluit).toBe(p.via!.href);
      for (const k of [plekKop(p), plekKop(p, false)]) {
        expect(k).not.toMatch(/via-balk|uitstap-terug|data-via-terug|class="btn/);
        for (const knop of Object.values(VIA_KNOP)) expect(k).not.toContain(knop());
      }
    }
    for (const f of ['src/les-plek.ts', 'src/pc.ts', 'src/main.ts', 'src/code.ts', 'src/uitstapjes.css']) {
      expect(readFileSync(f, 'utf8'), f).not.toMatch(/viaBalk|via-balk|uitstap-terug/);
    }
  });

  it('sluit naar precies de padpagina of het hoofdstukscherm waar je de les aantikte', () => {
    const slug = 'ai-wat-je-hierna-ziet', th = thuisVan(nl, slug)!, href = homeOf(nl, slug)!.item.href;
    expect(lesPlek(nl, slug).sluit).toBe(th.href);
    expect(lesPlek(nl, slug, undefined, '#leren', th.padHref).sluit).toBe(th.padHref);
    expect(lesPlek(nl, slug, undefined, '#leren', th.padHref + '/extra').sluit).toBe(th.padHref + '/extra');
    expect(lesPlek(nl, slug, undefined, '#leren', th.href).sluit).toBe(th.href);
    expect(lesPlek(nl, slug, undefined, '#leren', '#pad-anders').sluit).toBe(th.href);
    expect(lesPlek(nl, slug, 'vraag-video', '#leren', th.padHref).sluit).toBe('#vraag-video');
    onthoudHerkomst(href, th.padHref);
    expect(herkomstVoor(href + '?stap=uitleg-1')).toBe(th.padHref);
    onthoudHerkomst(href + '?stap=uitleg-2', href);
    expect(herkomstVoor(href)).toBe(th.padHref);
    expect(herkomstVoor('#les-1')).toBeUndefined();
    onthoudHerkomst('#les-1', '#start');
    expect(herkomstVoor(href)).toBeUndefined();
    onthoudHerkomst(href, th.href);
    expect(herkomstVoor(href)).toBe(th.href);
    onthoudHerkomst(href, '#zoeken');
    expect(herkomstVoor(href)).toBeUndefined();
  });

  it('geeft elke les met een sluitknop de herkomst mee', () => {
    for (const f of ['src/pc.ts', 'src/main.ts', 'src/code.ts']) expect(readFileSync(f, 'utf8'), f).toMatch(/lesPlek\([^\n]*herkomstVoor\(location\.hash\)\)/);
    expect(readFileSync('src/main.ts', 'utf8')).toContain('onthoudHerkomst(');
  });

  it('nummert een les nergens anders dan in zijn hoofdstuk of ingang', () => {
    expect(readFileSync('src/begrippen.ts', 'utf8')).not.toMatch(/lessonNo|t\('Les '\)/);
  });
});
