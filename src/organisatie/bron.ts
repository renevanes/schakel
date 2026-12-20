/**
 * Waar de eigen inhoud van een organisatie vandaan komt (docs/organisaties.md), en de lessen daarvan op een rij.
 * Twee bronnen:
 * - pakket: de map organisatie/ die bij het bouwen in de site komt. Pagina #organisatie, lessen #eigen-<naam>.
 * - lesmaker: wat iemand in de lesmaker schrijft, bewaard in deze browser. Pagina #lesmaker-bekijk, lessen #lesmaker-les-<naam>.
 * Een les van Schakel in de indeling opent gewoon zichzelf, met de ingang ?via=organisatie of ?via=lesmaker,
 * zodat Verder en Sluiten de indeling volgen (src/les-plek.ts).
 * Geen DOM.
 */
import type { Content } from '../content/types';
import type { PcLesson, Words } from '../content/pc-lessen';
import { lang, t } from '../i18n';
import { lessonHref } from '../lesson-links';
import { homeOf } from '../paths';
import { leesInhoud, type Bestanden, type EigenInhoud, type EigenLes } from './lezen';
import { bibInhoud } from '../bibliotheek-bron';

export type BronNaam = 'organisatie' | 'lesmaker' | 'bibliotheek';
export interface Bron {
  naam: BronNaam;
  inhoud: () => EigenInhoud | undefined;
  /** De pagina met de indeling. */
  pagina: string;
  /** Het adres van een eigen les. */
  les: (slug: string) => string;
  /** De naam van een eigen les in de lesspeler: ook het adres zonder #, en de naam waaronder de voortgang bewaard wordt. De lesmaker houdt zijn proeflessen zo apart. */
  sleutel: (slug: string) => string;
}

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];

/* ---------- Pakket ---------- */

const ruw = import.meta.glob('/organisatie/**/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const PAKKET: Bestanden = Object.fromEntries(Object.entries(ruw).map(([p, s]) => [p.replace(/^\/organisatie\//, ''), s]));
let pakket: EigenInhoud | undefined | null = null;

/* ---------- Lesmaker ---------- */

const LESMAKER_KEY = 'schakel-lesmaker';
let lesmakerCache: { tekst: string; inhoud: EigenInhoud } | undefined;
/** De bestanden in de lesmaker, uit deze browser. */
export function lesmakerBestanden(): Bestanden {
  try { const x = JSON.parse(localStorage.getItem(LESMAKER_KEY) ?? '{}'); return x && typeof x === 'object' ? x : {}; } catch { return {}; }
}
export function bewaarLesmaker(map: Bestanden): void {
  try { localStorage.setItem(LESMAKER_KEY, JSON.stringify(map)); } catch { /* geen opslag */ }
}

export const BRONNEN: Record<BronNaam, Bron> = {
  organisatie: {
    naam: 'organisatie',
    inhoud: () => (pakket === null ? (pakket = Object.keys(PAKKET).length ? leesInhoud(PAKKET) : undefined) : pakket),
    pagina: '#organisatie', les: (slug) => '#eigen-' + slug, sleutel: (slug) => 'eigen-' + slug,
  },
  lesmaker: {
    naam: 'lesmaker',
    inhoud: () => {
      const map = lesmakerBestanden(), tekst = JSON.stringify(map);
      if (!Object.keys(map).length) return undefined;
      if (lesmakerCache?.tekst !== tekst) lesmakerCache = { tekst, inhoud: leesInhoud(map) };
      return lesmakerCache.inhoud;
    },
    pagina: '#lesmaker-bekijk', les: (slug) => '#lesmaker-les-' + slug, sleutel: (slug) => 'lesmaker-les-' + slug,
  },
  /* Ingestuurde lessen in de bibliotheek (bibliotheek/<maker>/, docs/insturen.md): losse lessen zonder indeling. */
  bibliotheek: {
    naam: 'bibliotheek', inhoud: bibInhoud, pagina: '#leren', les: (slug) => '#bib-' + slug, sleutel: (slug) => 'bib-' + slug,
  },
};

/** Heeft deze site eigen inhoud van een organisatie? Dan staat die bovenaan Start. */
export const heeftOrganisatie = (): boolean => !!BRONNEN.organisatie.inhoud()?.organisatie;

/* ---------- De lessen op een rij ---------- */

export interface OrgItem { slug: string; title: string; goal: string; href: string; eigen: boolean; hoofdstuk: string }

/** Alle lessen van de indeling in volgorde, met hun adres. Lessen die niet (meer) bestaan vallen weg. */
export function orgItems(c: Content, bron: Bron): OrgItem[] {
  const inhoud = bron.inhoud(), org = inhoud?.organisatie;
  if (!org) return [];
  const eigen = new Map(inhoud!.lessen.map((L) => [L.slug, L]));
  return org.hoofdstukken.flatMap((h) => h.lessen.flatMap((v): OrgItem[] => {
    if (v.soort === 'eigen') {
      const L = eigen.get(v.slug);
      return L ? [{ slug: bron.sleutel(L.slug), title: w(L.titel), goal: w(L.doel), href: lessonHref(bron.les(L.slug).slice(1), undefined, undefined, bron.naam), eigen: true, hoofdstuk: h.id }] : [];
    }
    const home = homeOf(c, v.slug);
    return home ? [{ slug: v.slug, title: home.item.title, goal: home.item.goal, href: lessonHref(home.item.href.slice(1), undefined, undefined, bron.naam), eigen: false, hoofdstuk: h.id }] : [];
  }));
}

/* ---------- Een eigen les in de lesspeler ---------- */

/** Een eigen les in de vorm van een kijkles. De opdracht komt op de plek van het proefje; zonder opdracht geen proefje. */
export function naarKijkles(L: EigenLes, bron: Bron): PcLesson {
  return {
    slug: bron.sleutel(L.slug), title: L.titel, goal: L.doel, learn: L.leer,
    cards: L.kaarten.map((k) => ({ h: k.kop, p: k.tekst, ...(k.bouwer || k.maker ? { levels: { ...(k.bouwer ? { bouwer: k.bouwer } : {}), ...(k.maker ? { maker: k.maker } : {}) } } : {}) })),
    widget: L.opdracht ? { w: 'opdracht', h: [t('Opdracht'), t('Opdracht')], p: L.opdracht, goal: [t('Doe de opdracht en tik dan op Gedaan.'), t('Doe de opdracht en tik dan op Gedaan.')] } : { w: '', h: ['', ''], p: ['', ''], goal: ['', ''] },
    quiz: L.vragen,
  };
}
