/**
 * Eén lesformaat (docs/lesformaat.md, plan Schakel 1.0). Een les staat in één bestand: titel, doel, uitlegkaarten met
 * de drie niveaus, het proefje, de vragen en de kernpunten, Nederlands en Engels naast elkaar.
 * naarKijkles maakt er de vorm van die de lesspeler (renderKijkLesson in pc.ts) nu kent.
 * Geen DOM.
 */
import type { BoardSpot, PcLesson, PcQuestion, Words } from '../content/pc-lessen';
import type { Point } from '../content/kernpunten';

/**
 * Eén uitlegscherm: kop, gewone tekst, en de tekst voor Met vakwoorden (bouwer) en Technisch (maker).
 * Een niveautekst is een aanvulling: de lezer ziet eerst de gewone tekst en daaronder de aanvulling. Vertelt een niveautekst
 * alles opnieuw in andere woorden, zet hem dan in `heel`: dan komt hij in de plaats van de gewone tekst.
 */
export interface Kaart { kop: Words; tekst: Words; bouwer?: Words; maker?: Words; heel?: ('bouwer' | 'maker')[] }

export interface Les {
  slug: string;
  titel: Words;
  doel: Words;
  /** Wat je hier leert, in één zin. */
  leer: Words;
  kaarten: Kaart[];
  /** Het proefje: de naam van de widget, kop, uitleg en de opdracht. */
  proef: { w: string; kop: Words; tekst: Words; opdracht: Words };
  vragen: PcQuestion[];
  /** Drie kernpunten voor het Klaar-scherm. */
  kern: Point[];
  /** Waar dit onderdeel op het moederbord zit (alleen pc-lessen). */
  plek?: BoardSpot;
  /** Bouwlessen bij deze les (slugs). */
  bouw?: string | string[];
  /** De bouwles waarin je dit zelf maakte, en wat je toen bouwde. */
  gebouwd?: { slug: string; wat: Words };
  /** Iets wat je thuis zelf maakt: wat je nodig hebt, de stappen en waar je op let. */
  maak?: { nodig: Words[]; stappen: Words[]; veilig: Words };
}

/** Schrijf een les. Alleen voor de typecontrole: de les komt er ongewijzigd uit. */
export const les = (l: Les): Les => l;

export const naarKijkles = (l: Les): PcLesson => ({
  slug: l.slug,
  title: l.titel,
  goal: l.doel,
  learn: l.leer,
  cards: l.kaarten.map((k) => ({ h: k.kop, p: k.tekst, ...(k.bouwer || k.maker ? { levels: { ...(k.bouwer ? { bouwer: k.bouwer } : {}), ...(k.maker ? { maker: k.maker } : {}) }, erbij: (['bouwer', 'maker'] as const).filter((n) => k[n] && !k.heel?.includes(n)) } : {}) })),
  widget: { w: l.proef.w, h: l.proef.kop, p: l.proef.tekst, goal: l.proef.opdracht },
  quiz: l.vragen,
  ...(l.plek ? { spot: l.plek } : {}),
  ...(l.bouw ? { bouw: l.bouw } : {}),
  ...(l.gebouwd ? { built: { slug: l.gebouwd.slug, what: l.gebouwd.wat } } : {}),
  ...(l.maak ? { make: { need: l.maak.nodig, steps: l.maak.stappen, safe: l.maak.veilig } } : {}),
});

/** De kernpunten per les, voor het Klaar-scherm. */
export const kernVan = (lessen: { slug: string; kern: Point[] }[]): Record<string, Point[]> => Object.fromEntries(lessen.map((l) => [l.slug, l.kern]));
