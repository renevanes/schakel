/**
 * De rekenkern van de begrippenlijst en de zoekfunctie, zonder pagina erbij zodat de tests hem kunnen nalopen.
 * - welke begrippen er in een stuk tekst staan,
 * - in welke les een begrip voor het eerst wordt uitgelegd, en in welke lessen je het daarna tegenkomt,
 * - welke begrippen samenhangen,
 * - zoeken door begrippen, lessen, theorie en onderdelen.
 */
import { NOT_TERMS, TERM_INTRO, TERM_MODULE, TERM_RELATED, TERM_WORDS } from './content/term-links.ts';
import { CHIP_INFO, chipById, chipByType } from './content/chips.ts';
import { VAKTERMEN } from './content/vaktermen.ts';
import { PROEVEN } from './content/proberen.ts';
import type { TheoryModule } from './content/theorie.ts';
import { bestPlace, buildSearchIndex, foldText, plainText, searchIndex, suggestQuery, matchWord, queryWords, type IndexHit, type MatchKind, type SearchIndex } from './zoek-core.ts';
import { ANDERE_WOORDEN, VULWOORDEN } from './content/zoekwoorden.ts';
import type { Content, Lesson } from './content/types.ts';

export type Lang = 'nl' | 'en';

/* ---------- Begrippen in een tekst ---------- */
const matchers = new Map<string, { re: RegExp; key: Map<string, string>; original: Map<string, string> }>();
/**
 * Hoofdletterwoorden (NOR, EN, LED) tellen alleen in hoofdletters, zodat het Nederlandse "en" of "of" in een zin niet meedoet.
 * Dat geldt ook voor een korte afkorting met een hoofdletter achteraan, zoals MoE: wie moe is, is geen mengsel van experts.
 */
export const caseOk = (found: string, form: string): boolean =>
  ((form === form.toUpperCase() && /\p{Lu}/u.test(form)) || /^\p{Lu}\p{Ll}\p{Lu}$/u.test(form) ? found === form : true);

const esc = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/**
 * Een keuzelijst van woorden voor een RegExp, gegroepeerd op beginletters: d(?:raad|iode) in plaats van draad|diode.
 * Dat vindt hetzelfde, maar slaat bij elke letter in de tekst alle woorden met een ander begin in één keer over.
 * Binnen een groep blijft de volgorde (langste eerst) staan.
 */
export function groepeer(woorden: string[], diep: number): string {
  if (!diep || woorden.length < 2) return woorden.map(esc).join('|');
  const groepen = new Map<string, string[]>();
  for (const w of woorden) { const [eerste = ''] = w; groepen.set(eerste, [...(groepen.get(eerste) ?? []), w.slice(eerste.length)]); }
  const leeg = groepen.get(''); groepen.delete('');
  const delen = [...groepen].map(([letter, rest]) => esc(letter) + (rest.length > 1 ? '(?:' + groepeer(rest, diep - 1) + ')' : esc(rest[0])));
  return [...delen, ...(leeg ? [''] : [])].join('|');
}

export function termMatcher(glossary: Content['glossary'], lang: Lang): { re: RegExp; key: Map<string, string>; original: Map<string, string> } {
  const cacheKey = lang + Object.keys(glossary).length;
  const hit = matchers.get(cacheKey);
  if (hit) return hit;
  const key = new Map<string, string>(), original = new Map<string, string>();
  for (const [id, w] of Object.entries(TERM_WORDS)) if (glossary[id]) for (const form of w[lang]) { key.set(form.toLowerCase(), id); original.set(form.toLowerCase(), form); }
  /* Een woordgroep zonder begrip ('') vangt de treffer, zodat het losse woord erin niet aantikbaar wordt. */
  for (const form of NOT_TERMS[lang]) if (!key.has(form.toLowerCase())) { key.set(form.toLowerCase(), ''); original.set(form.toLowerCase(), form); }
  const forms = groepeer([...key.keys()].sort((a, b) => b.length - a.length), 3);
  const made = { re: new RegExp('(?<![\\p{L}\\p{N}])(' + forms + ')(?![\\p{L}\\p{N}])', 'giu'), key, original };
  matchers.set(cacheKey, made);
  return made;
}

/** Alle begrippen in een tekst: aantikbare woorden ([[woord|begrip]]) en losse woorden uit het woordenboek. */
export function findTerms(text: string, glossary: Content['glossary'], lang: Lang): Set<string> {
  const found = new Set<string>();
  for (const m of text.matchAll(/\[\[[^|\]]+\|([^|\]]+)/g)) if (glossary[m[1]]) found.add(m[1]);
  for (const m of text.matchAll(/data-term="([^"]+)"/g)) if (glossary[m[1]]) found.add(m[1]);
  const plain = text.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1').replace(/<[^>]+>/g, ' ');
  const { re, key, original } = termMatcher(glossary, lang);
  for (const m of plain.matchAll(re)) {
    const low = m[0].toLowerCase(), id = key.get(low);
    if (id && caseOk(m[0], original.get(low) ?? m[0])) found.add(id);
  }
  return found;
}

/** De tekst zonder de begrippen erin: wat overblijft moet een gewoon woord zijn (zie tests/vaktermen.test.ts). */
export function stripTerms(text: string, glossary: Content['glossary'], lang: Lang): string {
  const plain = text.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, ' ').replace(/<[^>]+>/g, ' ');
  const { re, key, original } = termMatcher(glossary, lang);
  return plain.replace(re, (m) => { const low = m.toLowerCase(); return key.get(low) && caseOk(m, original.get(low) ?? m) ? ' ' : m; });
}

/* ---------- Lessen in de volgorde van het pad ---------- */
/** De lessen zoals je ze op het pad tegenkomt: hoofdstuk voor hoofdstuk, binnen een hoofdstuk in de volgorde van de lijst. */
export function pathLessons(content: Content): Lesson[] {
  return content.chapters.flatMap((ch) => content.lessons.filter((l) => l.chapter === ch.id));
}

/** De Nederlandse tekst van de proeven in de fase Proberen. */
const proefText = (slug: string, lang: Lang): string[] => (PROEVEN[slug] ?? []).flatMap((p) => [p.doe, p.ziet, p.waarom].map((w) => w[lang === 'en' ? 1 : 0]));

/** Alle tekst die je in een les leest, zonder de theoriekaarten. */
export function lessonText(L: Lesson, lang: Lang = 'nl'): string {
  return [L.title, L.goal, L.tryText, L.snap, L.predict.q, L.predict.why, ...L.predict.opts, ...L.steps.flatMap((s) => [s.text, s.why ?? '']),
    L.intro?.what ?? '', L.intro?.happens ?? '', L.intro?.learn ?? '', ...(L.intro?.plan ?? []), ...proefText(L.slug, lang), ...L.deeper.flatMap((d) => [d.h, d.p])].join('\n');
}
export const moduleText = (m: TheoryModule): string => [m.title, m.sub, ...m.cards.flatMap((c) => [c.h, c.p]), ...m.quiz.flatMap((q) => [q.q, q.why])].join('\n');

export interface TermPlace { lesson: Lesson; at: number }
export interface TermMap {
  /** De les waarin een begrip voor het eerst wordt uitgelegd. */
  intro: Map<string, TermPlace>;
  /** Per begrip de lessen waarin je het tegenkomt, in de volgorde van het pad. */
  seen: Map<string, Lesson[]>;
  /** Per les de begrippen die erin voorkomen. */
  used: Map<number, Set<string>>;
}

/**
 * Waar elk begrip voor het eerst wordt uitgelegd: de eerste les op het pad die het als nieuw begrip noemt (names),
 * waar de theoriemodule bij hoort, of die in TERM_INTRO staat.
 */
export function termMap(content: Content, modules: TheoryModule[], lang: Lang): TermMap {
  const lessons = pathLessons(content), at = new Map(lessons.map((l, i) => [l.slug, i]));
  const intro = new Map<string, TermPlace>(), seen = new Map<string, Lesson[]>(), used = new Map<number, Set<string>>();
  const offer = (id: string, slug: string | undefined): void => {
    const i = slug === undefined ? undefined : at.get(slug);
    if (i === undefined || !content.glossary[id]) return;
    const now = intro.get(id);
    if (!now || i < now.at) intro.set(id, { lesson: lessons[i], at: i });
  };
  for (const L of lessons) for (const id of L.names) offer(id, L.slug);
  for (const [id, slug] of Object.entries(TERM_INTRO)) offer(id, slug);
  /* Een chip wordt uitgelegd in de eerste les waarin je hem op het bord zet (met het kaartje Nieuw blokje). */
  for (const L of lessons) for (const c of placedChips(L)) offer(c.id, L.slug);
  for (const [id, mod] of Object.entries(TERM_MODULE)) offer(id, modules.find((m) => m.slug === mod)?.lesson);
  for (const L of lessons) {
    const text = lessonText(L, lang) + '\n' + modules.filter((m) => m.lesson === L.slug).map(moduleText).join('\n');
    const ids = findTerms(text, content.glossary, lang);
    for (const id of L.names) ids.add(id);
    used.set(L.id, ids);
    /* Een chip die nergens op het bord komt, en een vakterm, wordt uitgelegd waar hij voor het eerst genoemd wordt. */
    for (const id of ids) if ((chipById(id) || VAKTERMEN[id]) && !intro.has(id)) offer(id, L.slug);
    for (const id of ids) { const list = seen.get(id) ?? []; list.push(L); seen.set(id, list); }
  }
  return { intro, seen, used };
}

/** De chips die je in een les op het bord zet, in de volgorde van de stappen. */
export function placedChips(L: Lesson): typeof CHIP_INFO {
  const types = L.steps.flatMap((s) => (s.add ?? []).flatMap((p) => (p.t === 'chip' ? [p.type as string] : [])));
  return [...new Set(types)].map(chipByType).filter((c): c is (typeof CHIP_INFO)[number] => !!c);
}

/** Chips die in deze les voor het eerst uitgelegd worden: het kaartje Nieuw blokje. */
export function newChips(map: TermMap, L: Lesson): typeof CHIP_INFO {
  return CHIP_INFO.filter((c) => map.intro.get(c.id)?.lesson === L);
}

/**
 * Begrippen die in een les voorkomen maar pas in een latere les worden uitgelegd.
 * De rondleiding Je spullen mag chips alvast kort voorstellen: die worden uitgelegd zodra je ze gebruikt.
 */
export function usedTooEarly(map: TermMap, lessons: Lesson[]): { lesson: Lesson; term: string; intro?: Lesson }[] {
  const out: { lesson: Lesson; term: string; intro?: Lesson }[] = [];
  lessons.forEach((L, i) => {
    for (const id of map.used.get(L.id) ?? []) {
      if (L.tour && chipById(id)) continue;
      const first = map.intro.get(id);
      if (!first || first.at > i) out.push({ lesson: L, term: id, intro: first?.lesson });
    }
  });
  return out;
}

/** Begrippen uit eerdere lessen die in deze les terugkomen: de voorkennis voor het lesbegin. */
export function priorTerms(map: TermMap, L: Lesson, lessons: Lesson[]): { term: string; lesson: Lesson }[] {
  const here = lessons.indexOf(L);
  return [...(map.used.get(L.id) ?? [])]
    .map((id) => ({ id, first: map.intro.get(id) }))
    .filter((x): x is { id: string; first: TermPlace } => !!x.first && x.first.at < here)
    .sort((a, b) => b.first.at - a.first.at)
    .map((x) => ({ term: x.id, lesson: x.first.lesson }));
}

/** Begrippen die samenhangen, in beide richtingen. */
export function related(id: string, glossary: Content['glossary']): string[] {
  const out = new Set(TERM_RELATED[id] ?? []);
  for (const [other, list] of Object.entries(TERM_RELATED)) if (list.includes(id)) out.add(other);
  /* Een chip hangt samen met chip en met waar hij van binnen uit bestaat; een begrip met de chips die er vooral uit bestaan. */
  const chip = chipById(id);
  if (chip) { out.add('chip'); for (const l of chip.layers) if (l.term) out.add(l.term); }
  for (const c of CHIP_INFO) if (c.layers[0]?.term === id) out.add(c.id);
  out.delete(id);
  return [...out].filter((x) => glossary[x]);
}

/* ---------- Zoeken ---------- */
/** pad: een pad, hoofdstuk of route. lab: een plek om zelf te proberen, zoals het Modellenlab. */
export type HitKind = 'begrip' | 'les' | 'theorie' | 'onderdeel' | 'pad' | 'lab';
export interface SearchItem {
  kind: HitKind; key: string; title: string; sub: string; href: string; words: string; body: string;
  /** Andere schrijfwijzen, elk apart: NOR-poort, NOF-poort, NOR. */
  forms?: string[];
  /** Woorden die wel meezoeken maar niet onder de treffer staan, zoals de begrippen van een les. */
  extra?: string;
}
/** Een les uit de bibliotheek zoals het zoeken hem nodig heeft (LibItem uit bibliotheek-index.ts past hierop). */
export interface ZoekLes { slug: string; href: string; title: string; goal: string; pathTitle: string; chapter: string }
export interface Hit extends SearchItem {
  score: number;
  /** Exact (ook meervoud of vervoeging), op het begin van een woord, of vergevend (een tikfout). */
  how: MatchKind;
  /** Alle zoekwoorden staan in de naam of een andere schrijfwijze, niet alleen in de tekst. */
  inName: boolean;
}

/** Kleine letters, zonder accenten, zodat "bèta" ook "beta" vindt. */
export const fold = (s: string): string => foldText(plainText(s));

export function searchItems(content: Content, modules: TheoryModule[], lang: Lang, lessen: readonly ZoekLes[], kijkTerms: Readonly<Record<string, string[]>>): SearchItem[] {
  const items: SearchItem[] = [];
  for (const [id, g] of Object.entries(content.glossary)) items.push({ kind: 'begrip', key: id, title: g.t, sub: g.kid ?? '', href: '#begrip-' + id, words: [g.t, g.kid ?? '', ...(TERM_WORDS[id]?.[lang] ?? [])].join(' '), forms: TERM_WORDS[id]?.[lang] ?? [], body: g.s + ' ' + g.x });
  const bouw = pathLessons(content), gehad = new Set(bouw.map((L) => L.slug));
  for (const L of bouw) items.push({ kind: 'les', key: L.slug, title: L.title, sub: L.tech, href: '#les-' + L.id, words: L.title + ' ' + L.tech, body: lessonText(L, lang) });
  /* Alle andere lessen: de kijklessen, de codelessen en de lessen van organisaties. Hun kaarten laden pas in de les, dus hier zoeken titel, doel, plek en begrippen mee. */
  for (const l of lessen) {
    if (gehad.has(l.slug)) continue;
    gehad.add(l.slug);
    const terms = (kijkTerms[l.slug]?.[lang === 'en' ? 3 : 0] ?? '').split(' ').filter((id) => content.glossary[id]);
    items.push({ kind: 'les', key: l.slug, title: l.title, sub: l.pathTitle, href: l.href, words: l.title, body: l.goal,
      extra: [l.pathTitle, l.chapter, ...terms.map((id) => content.glossary[id].t)].join(' ') });
  }
  for (const m of modules) items.push({ kind: 'theorie', key: m.slug, title: m.title, sub: m.sub, href: '#theorie-' + m.slug, words: m.title + ' ' + m.sub, body: moduleText(m) });
  for (const [id, p] of Object.entries(content.parts)) items.push({ kind: 'onderdeel', key: id, title: p.name, sub: p.spec ?? '', href: '#bestellen-' + id, words: p.name, body: p.what + ' ' + (p.note ?? '') });
  return items;
}

const indexes = new WeakMap<SearchItem[], Partial<Record<Lang, SearchIndex<SearchItem>>>>();
/** De zoekindex bij een lijst items, één keer gebouwd. Bij een begrip telt het gewone woord (stroomrem) even zwaar als de echte naam (weerstand). */
export function searchIndexOf(items: SearchItem[], lang: Lang = 'nl'): SearchIndex<SearchItem> {
  const per = indexes.get(items) ?? {};
  indexes.set(items, per);
  return (per[lang] ??= buildSearchIndex(items, (it) => ({ titles: [it.title, ...(it.kind === 'begrip' && it.sub ? [it.sub] : [])], names: it.forms ?? (it.extra === undefined ? [it.words, it.sub] : []), body: it.extra ? it.body + ' ' + it.extra : it.body }), lang));
}

/**
 * Elk zoekwoord moet ergens staan: exact, als meervoud of vervoeging, als begin van een woord of met een tikfout.
 * Exact gaat voor begin en begin voor vergevend; treffers in de naam tellen zwaarder dan in de tekst; begrippen komen bij gelijke stand eerst.
 */
export function search(items: SearchItem[], query: string, lang: Lang = 'nl'): Hit[] {
  const rank: Record<HitKind, number> = { begrip: 3, les: 2, pad: 2, lab: 2, theorie: 1, onderdeel: 0 };
  /* Een chip komt na het begrip zelf: wie anders zoekt, wil eerst de ANDERS-poort en dan pas het blokje. */
  return searchIndex(searchIndexOf(items, lang), query)
    .map((h) => ({ ...h.item, how: h.how, inName: h.inName, score: h.score * 10 + rank[h.item.kind] - (h.item.kind === 'begrip' && chipById(h.item.key) ? 1.5 : 0) }))
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
}

/** De zoekvraag zonder vulwoorden, om op te laten lichten in een treffer. */
export const zonderVulwoorden = (query: string, lang: Lang = 'nl'): string => queryWords(query).filter((w) => !VULWOORDEN[lang].has(w)).join(' ') || query;

/**
 * Zoeken in gewone taal, voor de zoekschermen. Vulwoorden (hoe werkt een …) hoeven niet te passen, en een woord past ook via
 * een ander woord voor hetzelfde (touchscreen en aanraakscherm, content/zoekwoorden.ts). Past er geen les bij alle woorden, dan
 * komen de lessen die bij het belangrijkste deel passen, met precies: false. Een woord dat weinig voorkomt telt zwaarder.
 */
export function zoekBreed(items: SearchItem[], query: string, lang: Lang = 'nl'): { hits: Hit[]; precies: boolean } {
  const ix = searchIndexOf(items, lang), alle = queryWords(query), vul = VULWOORDEN[lang];
  const inhoud = alle.filter((w) => !vul.has(w)), woorden = inhoud.length ? inhoud : alle;
  /* Alleen vulwoorden (niet, en, of): dat zijn ook namen van poorten, dus gewoon zoeken. */
  if (!inhoud.length) return { hits: search(items, query, lang), precies: true };
  const anders = (w: string): string[] => [w, ...(ANDERE_WOORDEN[lang].get(w) ?? [])];
  const per = woorden.map((w) => {
    const best = new Map<SearchItem, IndexHit<SearchItem>>();
    anders(w).forEach((a, n) => {
      for (const h of searchIndex(ix, a)) {
        const score = h.score / queryWords(a).length * (n ? 0.9 : 1), was = best.get(h.item);
        if (!was || was.score < score) best.set(h.item, { ...h, score });
      }
    });
    /* Een tikfout telt alleen als niets beter past. */
    const goed = [...best].filter(([, h]) => h.how !== 'vergevend');
    return new Map(goed.length ? goed : best);
  });
  const som = new Map<SearchItem, { n: number; score: number; how: MatchKind; inName: boolean }>();
  const zwakst: MatchKind[] = ['exact', 'begin', 'vergevend'];
  for (const m of per) {
    const gewicht = Math.log(2 + items.length / (m.size || 1));
    for (const [it, h] of m) {
      const s = som.get(it) ?? { n: 0, score: 0, how: 'exact' as MatchKind, inName: true };
      som.set(it, { n: s.n + 1, score: s.score + h.score * gewicht, how: zwakst[Math.max(zwakst.indexOf(s.how), zwakst.indexOf(h.how))], inName: s.inName && h.inName });
    }
  }
  /* Hoeveel van de titel de vraag dekt, ook met de vulwoorden: ai op het werk past beter op Regels voor AI op het werk dan op Stroom voor AI. */
  const vraag = [...new Set(woorden.flatMap(anders).flatMap(queryWords))];
  const dekking = (it: SearchItem): number => {
    const t = queryWords(it.title);
    return t.length ? t.filter((w) => alle.includes(w) || vraag.some((q) => matchWord(q, w, lang) >= 8)).length / t.length : 0;
  };
  const maken = (list: [SearchItem, { n: number; score: number; how: MatchKind; inName: boolean }][]): Hit[] => list
    .map(([it, s]) => ({ ...it, how: s.how, inName: s.inName, score: s.score * (1 + dekking(it)) - (it.kind === 'begrip' && chipById(it.key) ? 1.5 : 0) }))
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  const vol = maken([...som].filter(([, s]) => s.n === woorden.length));
  const lessen = vol.filter((h) => h.kind === 'les').length;
  if (woorden.length === 1 || lessen >= 3) return { hits: vol, precies: true };
  /* Weinig of geen lessen bij alle woorden: daarna komt wat bij een deel van de woorden past. */
  const heel = new Set(vol.map((h) => h.kind + h.key));
  return { hits: [...vol, ...maken([...som]).filter((h) => !heel.has(h.kind + h.key))], precies: vol.length > 0 };
}

/** Bedoelde je …? Een verbeterde zoekopdracht die wel iets vindt, of null. */
export const didYouMean = (items: SearchItem[], query: string, lang: Lang = 'nl'): string | null => suggestQuery(searchIndexOf(items, lang), query);

/** Een stukje tekst rond het best passende zoekwoord, voor onder een treffer. Vindt ook meervoud en tikfouten. */
export function snippet(body: string, query: string, size = 110, lang: Lang = 'nl'): string {
  const plain = plainText(body).replace(/\s+/g, ' ').trim();
  const i = bestPlace(plain, query, lang);
  if (i < 0) return plain.length > size ? plain.slice(0, size).replace(/\s\S*$/, '') + ' …' : plain;
  const from = Math.max(0, i - 40);
  let part = plain.slice(from, from + size);
  if (from > 0) part = '… ' + part.replace(/^\S*\s/, '');
  if (from + size < plain.length) part = part.replace(/\s\S*$/, '') + ' …';
  return part;
}
