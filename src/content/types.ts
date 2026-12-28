import type { Circuit, Leds, Part, State } from '../core.ts';

/** Een onderdeel dat je kunt kopen. */
/**
 * offers: dezelfde soort onderdeel bij een andere winkel. sku: het bestelnummer van de winkel, voor een link die alles in één keer in je mandje zet.
 * checked: de dag waarop de prijs is nagekeken (jjjj-mm-dd). soldOut: de winkel heeft het niet op voorraad. maker en mpn: het merk en het typenummer.
 * De winkelgegevens komen uit catalogus.json; de teksten uit nl.ts en en.ts.
 */
export interface Offer { shop: string; url: string; price: number | null; sku?: string; checked?: string; soldOut?: boolean }
export interface PartInfo { sku?: string; offers?: Offer[]; pack?: number; name: string; what: string; spec: string; price: number | null; shop: string | null; url: string | null; note?: string; checked?: string; soldOut?: boolean; maker?: string; mpn?: string }

/** Een begrip in lagen: kid is het gewone woord, t de echte naam, s de uitleg, x de verdieping. */
export interface Term { t: string; kid?: string; s: string; x: string; inline?: string }

/** Het begin van een les: wat je maakt en waarvoor, wat er gaat gebeuren, het bouwplan en wat je leert. */
export interface Intro { what: string; happens: string; plan: string[]; learn: string; cover?: string[] }

/** clock is de gewone tikker (state.tick), fast de snelle tikker (state.fast). Beide lopen vanzelf. */
/** tap: een knop die na één tik vanzelf weer loslaat, zoals = op een rekenmachine. */
export interface Input { id: string; label: string; kind: 'press' | 'bit' | 'clock' | 'fast'; on?: string; off?: string; tap?: boolean }
/**
 * why: waarom je deze stap doet. without: wat er gebeurt als je hem weglaat.
 * kept: de stap neemt het bouwwerk van de vorige les over; je pakt er geen nieuwe onderdelen voor.
 */
/** Uitzondering op het gelaagd nakijken: add zet een controle bij deze stap al aan, skip zet er een uit. Zie ProblemKind in proefbord-core. */
export interface StepCheck { add?: string[]; skip?: string[] }
export interface Step { text: string; add: Part[]; why: string; without: string; kept?: boolean; remove?: Part[]; check?: StepCheck }

export interface Lesson extends Circuit {
  id: number;
  /** Vaste naam van de les, voor adressen en opgeslagen voortgang. Verandert niet als de volgorde verandert. */
  slug: string;
  /** Geschatte duur in minuten. */
  estimate: ReturnType<typeof import('./lesson-guide.ts').lessonEstimate>;
  chapter: number;
  /** Wat je maakt. Dit is de naam die de leerling ziet. */
  title: string;
  /** De technische naam, pas zichtbaar in de tweede laag. */
  tech: string;
  goal: string;
  intro: Intro;
  tryText: string;
  /** set: de stand die de simulatie daarna laat zien; een lijst wordt in volgorde afgespeeld. */
  predict: { q: string; opts: string[]; a: number; why: string; set?: State | State[] };
  steps: Step[];
  inputs: Input[];
  /** Wat er nu gebeurt. leds zijn de lampjes van nu, met wat de les onthoudt. */
  say: (s: State, leds?: Leds) => string;
  /** Hulp bij fouten: elke vraag sluit één oorzaak uit. Ja betekent: dit zit goed. */
  help: { q: string; fix: string }[];
  snap: string;
  /** Begrippen die na het snappen hun echte naam krijgen. */
  names: string[];
  /** Verdieping. Niveau 1 is voor iedereen die meer wil weten, niveau 2 voor de echte bouwer. */
  deeper: { h: string; p: string; level: 1 | 2 }[];
  /** Voor de bouwtest: wat er hoort te gebeuren, als dat niet uit de knoppen volgt. */
  expect?: string;
  challenge: string;
  coach: string;
  parts: [string, number][];
  /** Lampjes met dezelfde letter en een volgnummer (R1 tot en met R8) vormen samen een getal, met deze naam ervoor. */
  numbers?: Record<string, string>;
  play?: 'bits' | 'board' | 'computer';
  own?: boolean;
}

export interface Chapter { id: number; title: string; sub: string; icon: string; soon?: string[] }

export interface Content {
  checked: string;
  parts: Record<string, PartInfo>;
  glossary: Record<string, Term>;
  chapters: Chapter[];
  lessons: Lesson[];
}

