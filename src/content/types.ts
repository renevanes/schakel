import type { Circuit, Part, State } from '../core';

/** Een onderdeel dat je kunt kopen. */
export interface PartInfo { name: string; what: string; spec: string; price: number | null; shop: string | null; url: string | null; note?: string }

/** Een begrip in lagen: kid is het gewone woord, t de echte naam, s de uitleg, x de verdieping. */
export interface Term { t: string; kid?: string; s: string; x: string }

export interface Input { id: string; label: string; kind: 'press' | 'bit' | 'clock'; on?: string; off?: string }
export interface Step { text: string; add: Part[] }

export interface Lesson extends Circuit {
  id: number;
  chapter: number;
  /** Wat je maakt. Dit is de naam die de leerling ziet. */
  title: string;
  /** De technische naam, pas zichtbaar in de tweede laag. */
  tech: string;
  goal: string;
  tryText: string;
  /** set: de stand die de simulatie daarna laat zien; een lijst wordt in volgorde afgespeeld. */
  predict: { q: string; opts: string[]; a: number; why: string; set?: State | State[] };
  steps: Step[];
  inputs: Input[];
  say: (s: State) => string;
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
  play?: 'bits';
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
