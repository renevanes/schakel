/**
 * Eén lesformaat voor de theorie (docs/lesformaat.md, plan Schakel 1.0). Een theoriemodule staat in één bestand:
 * titel, uitlegkaarten met proefje, voorbeelden, vragen en kernpunten, Nederlands en Engels naast elkaar.
 * naarModule en naarTekst maken er de vormen van die de theoriespeler (theory.ts) nu kent.
 * Geen DOM.
 */
import type { Words } from '../content/pc-lessen.ts';
import type { Point } from '../content/kernpunten.ts';
import type { TheoryModule, Widget } from '../content/theorie.ts';
import type { TheoryText } from '../content/en-theorie.ts';

/** Eén uitlegkaart, met het proefje op de kaart en wat je ermee doet. */
export interface TheorieKaart { kop: Words; tekst: Words; proef?: Widget; opdracht?: Words }
/** Een meerkeuzevraag: a is het goede antwoord. */
export interface TheorieVraag { q: Words; opts: Words[]; a: number; why: Words }

export interface Theorie {
  slug: string;
  titel: Words;
  sub: Words;
  icoon: string;
  /** De bouwles waarin je het echt maakt. */
  les?: string;
  /** Het spelletje dat erbij hoort. */
  spel?: TheoryModule['game'];
  kaarten: TheorieKaart[];
  /** Extra kaarten met een voorbeeld om na te rekenen of iets uit het echt; hun tekening staat in theory-art-verdieping.ts. */
  voorbeelden: { kop: Words; tekst: Words }[];
  vragen: TheorieVraag[];
  /** Drie kernpunten voor het Klaar-scherm. */
  kern: Point[];
}

/** Een deel van de theorie: titel en modules in volgorde. */
export interface TheorieDeel { titel: Words; modules: Theorie[] }

/** Schrijf een theoriemodule. Alleen voor de typecontrole: de module komt er ongewijzigd uit. */
export const theorie = (t: Theorie): Theorie => t;

/** De Nederlandse module, zoals theory.ts hem kent (de voorbeelden achter de kaarten). */
export const naarModule = (t: Theorie): TheoryModule => ({
  slug: t.slug, title: t.titel[0], sub: t.sub[0], icon: t.icoon,
  ...(t.les ? { lesson: t.les } : {}),
  ...(t.spel ? { game: t.spel } : {}),
  cards: [
    ...t.kaarten.map((k) => ({ h: k.kop[0], p: k.tekst[0], ...(k.proef ? { w: k.proef } : {}), ...(k.opdracht ? { goal: k.opdracht[0] } : {}) })),
    ...t.voorbeelden.map((v) => ({ h: v.kop[0], p: v.tekst[0] })),
  ],
  quiz: t.vragen.map((v) => ({ q: v.q[0], opts: v.opts.map((o) => o[0]), a: v.a, why: v.why[0] })),
});

/** De Engelse tekst, zoals en-theorie.ts hem kent. */
export const naarTekst = (t: Theorie): TheoryText => ({
  title: t.titel[1], sub: t.sub[1],
  cards: [
    ...t.kaarten.map((k): [string, string, string?] => (k.opdracht ? [k.kop[1], k.tekst[1], k.opdracht[1]] : [k.kop[1], k.tekst[1]])),
    ...t.voorbeelden.map((v): [string, string] => [v.kop[1], v.tekst[1]]),
  ],
  quiz: t.vragen.map((v) => [v.q[1], v.opts.map((o) => o[1]), v.why[1]]),
});
