/**
 * Een les in het geheel (advies docs/les-in-het-geheel.md, gebouwd op wens van Rene, 17 dec 2026).
 * Thuis: het pad en het hoofdstuk waar een les staat. Dat is altijd hetzelfde, via welke ingang je ook komt, en staat als kruimelpad bij de titel.
 * Ingang (via): een vraag, een route of een andere les (uitstapje) waar je vandaan kwam. Die staat in het adres (?via=…), zodat Sluiten,
 * Verder, de terugknop en een gedeelde link hem volgen. Zonder ingang volgen Sluiten en Verder het hoofdstuk.
 * Geen DOM; draait ook in de tests.
 */
import type { Content } from './content/types';
import { routeOf } from './content/leerroutes';
import { chapterOf, homeOf, isExtra, nextInPath, routeItems, routeMaat, type PathDef } from './paths';
import { questionByKey, questionSeries } from './question-series';
import { lessonHref, readLessonAddress } from './lesson-links';
import { lang, t } from './i18n';
import { BRONNEN, orgItems } from './organisatie/bron';

export interface Thuis { pad: PathDef; hoofdstuk: string; extra: boolean; padHref: string; href: string; n: number; van: number }
export type ViaSoort = 'vraag' | 'route' | 'les' | 'organisatie';
export interface Volgende { slug: string; title: string; href: string }
export interface Via { soort: ViaSoort; waarde: string; titel: string; href: string; n?: number; van?: number; volgende?: Volgende }

const wd = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];

/** Het pad en hoofdstuk waar een les thuishoort, met het nummer van de les in dat hoofdstuk. */
export function thuisVan(c: Content, slug: string): Thuis | undefined {
  const ch = chapterOf(c, slug), home = homeOf(c, slug);
  if (!ch || !home) return undefined;
  return { pad: ch.path, hoofdstuk: ch.tab.title, extra: isExtra(ch.path, home.item), padHref: '#pad-' + ch.path.key, href: ch.href, n: ch.n, van: ch.of };
}

/** Het adres van een les zonder vraagteken en parameters, zoals in homeOf: les-12, code-hallo-bordje of ai-een-neuron. */
const baseOf = (c: Content, slug: string): string | undefined => homeOf(c, slug)?.item.href.slice(1);

/** De les bij een lesadres (base): bouwles les-<id>, programmeerles code-<slug>, anders de kijkles zelf. */
export function slugVanAdres(c: Content, base: string): string | undefined {
  const bouw = /^les-(\d+)$/.exec(base);
  const slug = bouw ? c.lessons.find((l) => l.id === +bouw[1])?.slug : base.startsWith('code-') && !homeOf(c, base) ? base.slice(5) : base;
  return slug && homeOf(c, slug) ? slug : undefined;
}

/** Een lesadres met de ingang erbij. Bestaande parameters blijven staan. */
export function metVia(href: string, via?: string): string {
  if (!via) return href;
  const a = readLessonAddress(href);
  return lessonHref(a.base, a.step, a.work, via);
}

/**
 * De ingang van een uitstapje vanuit het lesadres waar je nu bent: les-<slug>.<stap>.<ingang van die les>.
 * Zo brengt de sluitknop je terug naar dezelfde kaart, en blijft daar de vraag of route van die les staan.
 */
export function uitstapWaarde(c: Content, hash: string): string | undefined {
  const a = readLessonAddress(hash), slug = slugVanAdres(c, a.base);
  if (!slug) return undefined;
  const outer = a.via && !a.via.startsWith('les-') ? a.via : '';
  return 'les-' + slug + (a.step || outer ? '.' + (a.step ?? '') : '') + (outer ? '.' + outer : '');
}

/** De ingang van een les, als die klopt: de vraag of route moet de les bevatten, een uitstapje moet uit een andere les komen. */
export function viaVan(c: Content, slug: string, waarde?: string): Via | undefined {
  if (!waarde) return undefined;
  if (waarde.startsWith('vraag-')) {
    const q = questionByKey(waarde.slice(6));
    if (!q) return undefined;
    const { items, href } = questionSeries(c, q), i = items.findIndex((x) => x.slug === slug);
    if (i < 0) return undefined;
    const next = items[i + 1];
    return { soort: 'vraag', waarde, titel: wd(q.q), href, n: i + 1, van: items.length, ...(next ? { volgende: { slug: next.slug, title: next.title, href: next.href } } : {}) };
  }
  if (waarde.startsWith('route-')) {
    const r = routeOf(waarde.slice(6));
    if (!r) return undefined;
    const list = routeItems(c, r, routeMaat(r.key)), i = list.findIndex((x) => x.slug === slug);
    if (i < 0) return undefined;
    const next = list[i + 1];
    return { soort: 'route', waarde, titel: wd(r.title), href: '#route-' + r.key, n: i + 1, van: list.length, ...(next ? { volgende: { slug: next.slug, title: next.title, href: next.href } } : {}) };
  }
  /* De eigen indeling van een organisatie (src/organisatie/bron.ts), of wat iemand in de lesmaker bekijkt. */
  if (waarde === 'organisatie' || waarde === 'lesmaker') {
    const bron = BRONNEN[waarde], org = bron.inhoud()?.organisatie, list = orgItems(c, bron), i = list.findIndex((x) => x.slug === slug);
    if (!org || i < 0) return undefined;
    const next = list[i + 1];
    return { soort: 'organisatie', waarde, titel: wd(org.naam), href: bron.pagina, n: i + 1, van: list.length, ...(next ? { volgende: { slug: next.slug, title: next.title, href: next.href } } : {}) };
  }
  if (waarde.startsWith('les-')) {
    const [from, step, outer] = waarde.slice(4).split('.');
    const base = baseOf(c, from), home = homeOf(c, from);
    if (!base || !home || from === slug || (outer && !/^(vraag|route)-/.test(outer))) return undefined;
    return { soort: 'les', waarde, titel: home.item.title, href: lessonHref(base, step || undefined, undefined, outer || undefined) };
  }
  return undefined;
}

export const VIA_KNOP: Record<ViaSoort, () => string> = { vraag: () => t('Terug naar de vraag'), route: () => t('Terug naar de route'), les: () => t('Terug naar je les'), organisatie: () => t('Naar het overzicht') };

/**
 * De padpagina of het hoofdstukscherm waarvandaan je een les opende. Geen ingang: dan blijft Verder het pad volgen,
 * maar Sluiten brengt je terug naar precies die pagina. Alleen in het geheugen en alleen voor de les die je daar aantikte.
 */
let herkomst: { base: string; van: string } | undefined;
export function onthoudHerkomst(naar: string, van: string): void {
  const base = readLessonAddress(naar).base;
  if (/^#pad-[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(van)) herkomst = { base, van };
  else if (base !== readLessonAddress(van).base) herkomst = undefined;
}
export const herkomstVoor = (hash: string): string | undefined => herkomst && herkomst.base === readLessonAddress(hash).base ? herkomst.van : undefined;
const vanPad = (th: Thuis, van?: string): boolean => !!van && (van === th.padHref || van.startsWith(th.padHref + '/'));

/** Alles wat een les nodig heeft om te laten zien waar hij staat, en waar Sluiten en Verder heen gaan. */
export interface LesPlek {
  thuis?: Thuis; via?: Via;
  /** Waar Sluiten (✕) heen gaat: de ingang, anders de padpagina of het hoofdstuk waar je vandaan kwam, anders het hoofdstuk. */
  sluit: string;
  /** De volgende les: van de ingang, anders van het pad. Geen volgende: dan brengt Verder je naar sluit. */
  volgende?: Volgende;
  /** De knoptekst als er geen volgende les is. */
  eindKnop: string;
  /** De zin op het eindscherm als er geen volgende les is, of als de volgende les in een ander hoofdstuk staat. */
  eindNoot: string;
}
export function lesPlek(c: Content, slug: string, waarde?: string, fallback = '#leren', van?: string): LesPlek {
  const thuis = thuisVan(c, slug), via = viaVan(c, slug, waarde);
  const sluit = via?.href ?? (thuis && vanPad(thuis, van) ? van! : thuis?.href) ?? fallback;
  const fromPath = via ? undefined : nextInPath(c, slug);
  const volgende = via ? via.volgende : fromPath && { slug: fromPath.slug, title: fromPath.title, href: fromPath.href };
  const eindKnop = via ? VIA_KNOP[via.soort]() : t('Naar het hoofdstuk');
  let eindNoot = '';
  if (!volgende) eindNoot = via?.soort === 'vraag' ? t('Dit was de laatste les bij deze vraag.') : via?.soort === 'route' ? t('Dit was de laatste les van deze route.') : via?.soort === 'organisatie' ? t('Dit was de laatste les van ') + via.titel + '.' :
    via ? t('Ga terug naar je les: ') + via.titel + '.' : thuis?.extra ? t('Dit was de laatste les van dit hoofdstuk.') : t('Dit was de laatste les van dit pad.');
  else if (!via && thuis && fromPath && thuisVan(c, fromPath.slug)?.href !== thuis.href) eindNoot = t('Dit was de laatste les van ') + thuis.hoofdstuk + '.';
  return { thuis, via, sluit, volgende, eindKnop, eindNoot };
}

/** Het kruimelpad in gewone tekst, voor een uitlegvakje of een zoekresultaat: Hoe AI werkt › Een neuron. */
export const kruimelTekst = (th: Thuis): string => th.pad.title + ' › ' + th.hoofdstuk;
const lesNr = (n: number, van: number): string => t('les ') + n + t(' van ') + van;

/** Het kruimelpad boven de titel: pad › hoofdstuk, allebei aan te tikken, met het nummer van de les in het hoofdstuk. */
export function kruimelpad(th: Thuis | undefined, nummer = true): string {
  if (!th) return '';
  return '<nav class="kruimelpad" aria-label="' + t('Waar deze les staat') + '"><a href="' + th.padHref + '">' + th.pad.title + '</a><span class="kruimel-sep" aria-hidden="true">›</span>' +
    '<a href="' + th.href + '">' + th.hoofdstuk + '</a>' + (nummer ? '<span class="kruimel-n">' + lesNr(th.n, th.van) + '</span>' : '') + '</nav>';
}

/**
 * Waar de les staat: alleen op het voorblad en het eindscherm, niet op de kaarten tijdens de les (Rene, 17 dec 2026).
 * Geen blok Terug naar de vraag, route of les: de sluitknop gaat al terug naar de ingang (Rene, 17 dec 2026).
 */
export function plekKop(plek: LesPlek, nummer = true): string {
  return plek.thuis ? kruimelpad(plek.thuis, nummer) : '';
}
