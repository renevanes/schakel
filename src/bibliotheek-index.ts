/**
 * De lichte index van de bibliotheek (Lessen): alle lessen van alle paden in één lijst, zonder DOM en zonder begrippen.
 * Per les wat je nodig hebt om te filteren: titel, doel, pad, hoofdstuk, lesvorm, duur, niveau, onderwerpen, beroepen en maker.
 * Alles komt uit wat bij het openen al geladen is (pathItems en kijk-index.gen.ts), dus de kijklessen zelf, kernpunten,
 * begrippen per les en tekeningen laden hiervoor niet. De begrippen per les komen later via bibliotheek-core.ts.
 * Lessen van organisaties komen er later bij via registerLibItems.
 */
import type { Content } from './content/types.ts';
import { PATHS, codeSet, pathItems, isExtra, kijkCounts, kijkEstimate, kijkLesson, sectionKey, sectionTitle, type PathDef, type PathItem } from './paths.ts';
import { EXTRA, ONDERWERPEN, PER_HOOFDSTUK, type Onderwerp, type OnderwerpKey } from './content/onderwerpen.ts';
import { BEROEPEN, BEROEP_EXTRA, BEROEP_PER_DEEL, type BeroepKey } from './content/beroepen.ts';

type Lang = 'nl' | 'en';

/** kijken: uitleg en proefjes op het scherm; bouwen: met onderdelen op het prikbord of in een pc; programmeren: met code op een bordje. */
export type Soort = 'kijken' | 'bouwen' | 'programmeren';
export const SOORTEN: Soort[] = ['kijken', 'bouwen', 'programmeren'];
/** De lesvorm: de soorten van Schakel, plus lezen (Lezen en doen: uitleg, opdracht en vragen) voor lessen van organisaties. */
export type Lesvorm = Soort | 'lezen';
export const LESVORMEN: Lesvorm[] = [...SOORTEN, 'lezen'];
/** kennismaken: het verhaal aan het begin van een pad; kern: de hoofdroute; verdieping: wat apart telt. Geen leesniveau. */
export type Niveau = 'kennismaken' | 'kern' | 'verdieping';
export const NIVEAUS: Niveau[] = ['kennismaken', 'kern', 'verdieping'];
/** kort: tot 10 minuten; middel: 10 tot 20; lang: meer dan 20. */
export type Duur = 'kort' | 'middel' | 'lang';
export const DUREN: Duur[] = ['kort', 'middel', 'lang'];
/** De maker van alle lessen van Schakel zelf. Een les van een organisatie heeft de naam van die organisatie. */
export const SCHAKEL = 'schakel';

export interface LibItem {
  slug: string;
  href: string;
  title: string;
  goal: string;
  /** Het pad waar de les thuishoort; leeg bij een les van een organisatie. */
  path?: PathDef;
  /** De les zoals het pad hem kent (voor het plaatje); leeg bij een les van een organisatie. */
  item?: PathItem;
  /** De naam van het pad, of van de verzameling waar een les van een organisatie in staat. */
  pathTitle: string;
  chapterKey: string;
  chapter: string;
  /** Hoort de les bij Verdieping van zijn pad, in plaats van bij Kern? */
  extra: boolean;
  /** Plek in de lijst, vanaf 0: zo sorteer je in de volgorde van de paden. */
  order: number;
  soort: Lesvorm;
  min: number;
  max: number;
  niveau: Niveau;
  duur: Duur;
  onderwerpen: OnderwerpKey[];
  beroepen: BeroepKey[];
  /** SCHAKEL, of de naam van de organisatie die de les maakte. */
  maker: string;
  /** De begrippen die de les in de gewone tekst gebruikt (sleutels van glossary). Leeg in de lichte index; bibliotheek-core.ts vult ze. */
  terms: string[];
}

const pick = (x: readonly [string, string], lng: Lang): string => x[lng === 'en' ? 1 : 0];

/** De duur van een les uit zijn kortste en langste tijd: het midden telt. */
export const duurVan = (min: number, max: number): Duur => { const m = (min + max) / 2; return m <= 10 ? 'kort' : m <= 20 ? 'middel' : 'lang'; };

/** De onderwerpen van een les: die van zijn hoofdstuk, plus wat EXTRA erbij zet. */
export function onderwerpenVan(p: PathDef, chapterKey: string, slug: string): OnderwerpKey[] {
  const per = PER_HOOFDSTUK[p.key] ?? {};
  return [...new Set([...(per[chapterKey] ?? per['*'] ?? []), ...(EXTRA[slug] ?? [])])];
}

/** De beroepen van een les: die van zijn deel, anders zijn hoofdstuk, anders het hele pad, plus wat BEROEP_EXTRA erbij zet. */
export function beroepenVan(p: PathDef, it: PathItem): BeroepKey[] {
  const per = BEROEP_PER_DEEL[p.key] ?? {};
  return [...new Set([...(per[sectionKey(it)] ?? per[it.chapter.key] ?? per['*'] ?? []), ...(BEROEP_EXTRA[it.slug] ?? [])])];
}

/** Het niveau: de verhaal-lessen in het eerste deel van een pad zijn Kennismaken, Verdieping blijft Verdieping, de rest is Kern. */
export function niveauVan(p: PathDef, it: PathItem, first: string): Niveau {
  if (isExtra(p, it)) return 'verdieping';
  return sectionKey(it) === first && /(^|-)verhaal-/.test(it.slug) ? 'kennismaken' : 'kern';
}

function toItem(p: PathDef, it: PathItem, first: string, order: number): LibItem {
  const code = p.code ? codeSet(p.key).lessons.find((l) => l.slug === it.slug) : undefined;
  const kijk = it.lesson || code ? undefined : kijkLesson(it.slug);
  const soort: Soort = it.lesson ? 'bouwen' : code ? 'programmeren' : kijkCounts(it.slug)[2] >= 0 ? 'bouwen' : 'kijken';
  const [min, max] = it.lesson ? it.lesson.estimate : code ? (code.steps.length > 4 ? [15, 30] : [10, 20]) : kijk ? kijkEstimate(kijk) : [10, 10];
  return {
    slug: it.slug, href: it.href, title: it.title, goal: it.goal, path: p, item: it, pathTitle: p.title, chapterKey: it.chapter.key, chapter: sectionTitle(it),
    extra: isExtra(p, it), order, soort, min, max, niveau: niveauVan(p, it, first), duur: duurVan(min, max),
    onderwerpen: onderwerpenVan(p, it.chapter.key, it.slug), beroepen: beroepenVan(p, it), maker: SCHAKEL, terms: [],
  };
}

/** Een les van buiten de paden, zoals van een organisatie. order, duur en terms rekent de index zelf uit. */
export type ExtraLibItem = Omit<LibItem, 'order' | 'duur' | 'terms' | 'path' | 'item'> & { duur?: Duur };
const extraItems: ExtraLibItem[] = [];
const cache = new Map<Content, LibItem[]>();
/**
 * Zet lessen van buiten de paden in de bibliotheek, zoals lessen van een organisatie (lesvorm lezen, maker de naam van de organisatie).
 * Ze komen achter de lessen van de paden. Een les met een slug die er al is, telt niet nog een keer.
 */
export function registerLibItems(list: ExtraLibItem[]): void {
  extraItems.push(...list);
  cache.clear();
}

/** Alle lessen, elk één keer, in de volgorde van de paden, zonder begrippen (c is C uit main.ts: nl of en). */
export function libraryBase(c: Content): LibItem[] {
  let list = cache.get(c);
  if (!list) {
    const seen = new Set<string>();
    list = [];
    for (const p of PATHS) {
      const items = pathItems(c, p), first = items.length ? sectionKey(items[0]) : '';
      for (const it of items) {
        if (seen.has(it.slug)) continue;
        seen.add(it.slug);
        list.push(toItem(p, it, first, list.length));
      }
    }
    for (const x of extraItems) {
      if (seen.has(x.slug)) continue;
      seen.add(x.slug);
      list.push({ ...x, duur: x.duur ?? duurVan(x.min, x.max), order: list.length, terms: [] });
    }
    cache.set(c, list);
  }
  return list;
}

/** Een onderwerp bij zijn sleutel. */
export const onderwerp = (key: OnderwerpKey): Onderwerp => ONDERWERPEN.find((o) => o.key === key)!;
/** Titel en korte uitleg van een onderwerp in de gevraagde taal. */
export const onderwerpText = (key: OnderwerpKey, lng: Lang): { title: string; sub: string } => {
  const o = onderwerp(key);
  return { title: pick(o.title, lng), sub: pick(o.sub, lng) };
};
/** Titel en korte uitleg van een beroep in de gevraagde taal. */
export const beroepText = (key: BeroepKey, lng: Lang): { title: string; sub: string } => {
  const b = BEROEPEN.find((x) => x.key === key)!;
  return { title: pick(b.title, lng), sub: pick(b.sub, lng) };
};
/** De lessen van één onderwerp, in de volgorde van de paden. */
export const lessenVanOnderwerp = (items: LibItem[], key: OnderwerpKey): LibItem[] => items.filter((i) => i.onderwerpen.includes(key));
