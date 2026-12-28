/**
 * Waar je een begrip tegenkomt in álle lessen: bouwlessen, kijklessen (Hoe AI werkt, Van jouw computer naar je laptop,
 * Nog dieper, vakroutes, de verhalen) en programmeerlessen. Ook de teksten Met vakwoorden en Technisch tellen mee.
 * Alles wordt uit de lesinhoud zelf uitgerekend, dus de begrippenlijst is altijd bij: verandert een les, dan
 * verandert vanzelf waar een begrip staat. tests/begrippen.test.ts keurt een begrip af dat in geen enkele les staat.
 * Geen DOM.
 */
import { findTerms, fold, moduleText, type Lang, type TermMap } from './begrippen-core.ts';
import { TERM_LESSON, TERM_WORDS } from './content/term-links.ts';
import { niveausNl } from './content/niveaus.ts';
import { pack } from './lang-pack.ts';
import type { TheoryModule } from './content/theorie.ts';
import type { Content, Lesson } from './content/types.ts';
import type { CodeLessonDef } from './content/code-lessen.ts';
import { PATHS, codeSet, kijkLesson, pathItems } from './paths.ts';

/** Een les waarin een begrip staat. level: het begrip staat er alleen in de tekst Met vakwoorden (bouwer) of Technisch (maker). */
export interface TermSpot {
  slug: string; title: string; href: string; lesson?: Lesson; level?: 'bouwer' | 'maker';
  /** Het hoofdstuk en het pad waar de les in staat, voor onder de lesnaam en het icoon. */
  chapter?: string; icon?: string; path?: string;
  /** De programmeerles zelf, voor zijn plaatje. */
  code?: CodeLessonDef;
}
export interface TermSpots {
  /** De les waar je het begrip leert: Hier leer je het. */
  home: Map<string, TermSpot>;
  /** Alle lessen waarin het begrip staat, in de volgorde van de paden. */
  all: Map<string, TermSpot[]>;
}

type Texts = { main: string[]; bouwer: string[]; maker: string[] };
/** Alle tekst in een kijk- of programmeerles, gesplitst in de gewone tekst en de teksten per niveau. */
export function collect(o: unknown, lang: Lang, out: Texts, into: keyof Texts = 'main'): Texts {
  if (typeof o === 'string') out[into].push(o);
  else if (Array.isArray(o)) {
    if (o.length === 2 && o.every((x) => typeof x === 'string')) out[into].push(o[lang === 'en' ? 1 : 0]);
    else for (const x of o) collect(x, lang, out, into);
  } else if (o && typeof o === 'object') {
    for (const [k, v] of Object.entries(o)) {
      /* Het programma, het speelveld en de aansluitingen zijn geen lestekst. */
      if (k === 'solution' || k === 'world' || k === 'kit' || k === 'inputs' || k === 'slug' || k === 'bouw' || k === 'built' || k === 'spot') continue;
      if (k === 'levels' && v && typeof v === 'object') {
        for (const [lv, x] of Object.entries(v)) collect(x, lang, out, lv === 'maker' ? 'maker' : 'bouwer');
        continue;
      }
      collect(v, lang, out, into);
    }
  }
  return out;
}

/** Staat een vorm van het begrip aan het begin van een woord in de lestitel? Dan gaat de les over dat begrip. */
function inTitle(id: string, title: string, content: Content, lang: Lang): boolean {
  const name = content.glossary[id].t.replace(/\s*\(.*\)\s*/g, ' ').trim();
  const forms = [name, ...(TERM_WORDS[id]?.[lang] ?? [])].filter((f) => f.length >= 3);
  return forms.some((f) => {
    const upper = f === f.toUpperCase() && /\p{Lu}/u.test(f);
    const re = new RegExp('(^|[^\\p{L}\\p{N}])' + (upper ? f : fold(f)).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'u');
    return re.test(upper ? title : fold(title));
  });
}

/** kijkTerms: KIJK_TERMS uit content/kijk-begrippen.gen.ts. Die is groot en laadt pas met de les (les-laden.ts). */
export function termSpots(content: Content, modules: TheoryModule[], lang: Lang, map: TermMap, kijkTerms: Readonly<Record<string, string[]>>): TermSpots {
  const all = new Map<string, TermSpot[]>(), done = new Set<string>();
  const levels = lang === 'en' && pack.niveausEn ? pack.niveausEn : niveausNl;
  const find = (texts: Texts) => (['main', 'bouwer', 'maker'] as const).map((k) => findTerms(texts[k].join('\n'), content.glossary, lang));
  const add = (spot: Omit<TermSpot, 'level'>, [main, bouwer, maker]: Set<string>[], extra: Set<string> = new Set()): void => {
    for (const id of extra) main.add(id);
    for (const id of new Set([...main, ...bouwer, ...maker])) {
      const level = main.has(id) ? undefined : bouwer.has(id) ? 'bouwer' : 'maker';
      const list = all.get(id) ?? [];
      list.push({ ...spot, ...(level ? { level } : {}) });
      all.set(id, list);
    }
  };
  for (const p of PATHS) {
    const code = p.code ? codeSet(p.key).lessons : [];
    for (const it of pathItems(content, p)) {
      if (done.has(it.slug)) continue;
      done.add(it.slug);
      const spot: Omit<TermSpot, 'level'> = { slug: it.slug, title: it.title, href: it.href, chapter: it.chapter.title, icon: it.chapter.icon, path: p.title };
      if (it.lesson) {
        const L = it.lesson, lv = levels[L.slug];
        const texts: Texts = { main: modules.filter((m) => m.lesson === L.slug).map(moduleText), bouwer: lv ? [lv.bouwer.learn, lv.bouwer.snap] : [], maker: lv ? [lv.maker.learn, lv.maker.snap] : [] };
        add({ ...spot, lesson: L }, find(texts), map.used.get(L.id));
        continue;
      }
      const kijk = kijkLesson(it.slug), prog = code.find((l) => l.slug === it.slug);
      /* De begrippen in de kijklessen zijn vooraf uitgerekend (laden per pad): de lessen zelf zijn hier nog niet geladen. */
      const pre = kijkTerms[it.slug];
      if (kijk && pre) add(spot, pre.slice(lang === 'en' ? 3 : 0, lang === 'en' ? 6 : 3).map((x) => new Set(x ? x.split(' ').filter((id) => content.glossary[id]) : [])));
      else if (prog) add({ ...spot, code: prog }, find(collect(prog, lang, { main: [], bouwer: [], maker: [] })));
    }
  }
  const home = new Map<string, TermSpot>();
  for (const id of Object.keys(content.glossary)) {
    const spots = all.get(id) ?? [];
    const first = map.intro.get(id)?.lesson;
    if (first) { home.set(id, spots.find((s) => s.lesson === first && !s.level) ?? spots.find((s) => s.lesson === first) ?? { slug: first.slug, title: first.title, href: '#les-' + first.id, lesson: first }); continue; }
    const chosen = spots.find((s) => s.slug === TERM_LESSON[id]);
    if (chosen) { home.set(id, chosen); continue; }
    const plain = spots.filter((s) => !s.level), titled = (list: TermSpot[]) => list.find((s) => inTitle(id, s.title, content, lang));
    const best = titled(plain) ?? plain[0] ?? titled(spots) ?? spots.find((s) => s.level === 'bouwer') ?? spots[0];
    if (best) home.set(id, best);
  }
  return { home, all };
}

/**
 * Drie lessen om verder te kijken bij een begrip: eerst lessen met het begrip in de titel, dan lessen waar het in het doel staat,
 * dan waar het in de gewone tekst staat, en zo veel mogelijk elk uit een ander pad. De les die het begrip uitlegt staat er al boven.
 */
export function termVerder(spots: TermSpots, id: string, content: Content, lang: Lang, doel: (slug: string) => string, max = 3): string[] {
  const home = spots.home.get(id)?.slug, lijst = (spots.all.get(id) ?? []).filter((s) => !s.level && s.slug !== home);
  const punt = (s: TermSpot): number => (inTitle(id, s.title, content, lang) ? 2 : 0) + (inTitle(id, doel(s.slug), content, lang) ? 1 : 0);
  const rij = lijst.map((s) => ({ s, p: punt(s) })).sort((a, b) => b.p - a.p), out: TermSpot[] = [];
  for (const nieuwPad of [true, false]) for (const { s } of rij) if (out.length < max && !out.includes(s) && !(nieuwPad && out.some((x) => x.path === s.path))) out.push(s);
  return out.map((s) => s.slug);
}

/** Per les de begrippen in de gewone tekst (niet alleen in Met vakwoorden of Technisch). */
export function lessonTerms(spots: TermSpots): Map<string, string[]> {
  const out = new Map<string, string[]>();
  for (const [id, list] of spots.all) for (const S of list) if (!S.level) out.set(S.slug, [...(out.get(S.slug) ?? []), id]);
  return out;
}

/**
 * Een route haalt lessen uit verschillende paden. Een begrip kan dan in de route voorkomen voordat de route de les
 * met zijn uitleg heeft gehad, of die les zit er helemaal niet in. Deze begrippen zijn in deze les nieuw voor wie de
 * route volgt: ze kwamen in geen eerdere les van de route voor, en hun uitleg staat niet in een eerdere les van de route.
 * Het voorblad zet ze als knopjes neer, zodat je de uitleg leest voordat je begint.
 */
/** Zoveel nieuwe woorden passen op het voorblad; tests/leerroutes.test.ts bewaakt dat er nooit meer zijn. */
export const ROUTE_TERMS_MAX = 12;
export function routeNewTerms(spots: TermSpots, terms: Map<string, string[]>, slugs: string[], slug: string): string[] {
  const at = slugs.indexOf(slug);
  if (at < 0) return [];
  const before = new Set(slugs.slice(0, at).flatMap((s) => terms.get(s) ?? []));
  return (terms.get(slug) ?? []).filter((id) => {
    if (before.has(id) || /^r\d/.test(id)) return false;
    const home = spots.home.get(id)?.slug;
    return home !== slug && !slugs.slice(0, at).includes(home ?? '');
  });
}
