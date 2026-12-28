/**
 * Eén lesformaat voor de bouwlessen (docs/lesformaat.md, plan Schakel 1.0). Een bouwles staat in één bestand:
 * de Nederlandse les met schakeling, stappen, hulp en verdieping (nl), de uitleg rond de les en per stap (uitleg),
 * de Engelse tekst (en) en de kernpunten. De schakeling blijft code en wordt nagerekend door checkCircuit in core.ts.
 * nl-bouw.ts en en-bouw.ts maken er de lessen van die de site kent. Het nummer (id) staat in het lesbestand zelf.
 * Geen DOM.
 */
import type { Intro, Lesson, Step } from '../content/types.ts';
import type { LessonText } from '../content/en.ts';
import type { Point } from '../content/kernpunten.ts';

/** De Nederlandse les zonder wat nl-bouw.ts erbij zet (nummer, slug, duur, uitleg). */
export type RawLesson = Omit<Lesson, 'id' | 'slug' | 'estimate' | 'intro' | 'steps'> & { steps: Omit<Step, 'why' | 'without'>[] };
/** Wat je maakt en wat er gebeurt, en per bouwstap waarom en wat er misgaat zonder. */
export interface Uitleg { intro: Intro; steps: [why: string, without: string][] }

export interface Bouwles {
  /** Vast nummer van de les (adres #les-N, voortgang). Een nieuwe les krijgt het eerste vrije nummer. */
  id: number;
  nl: RawLesson;
  uitleg: Uitleg;
  en: LessonText;
  /** Drie kernpunten voor het Klaar-scherm. */
  kern: Point[];
}

/** Schrijf een bouwles. Alleen voor de typecontrole: de les komt er ongewijzigd uit. */
export const bouwles = (l: Bouwles): Bouwles => l;

/** De vaste naam van een bouwles, gemaakt van de Nederlandse titel. */
export const bouwSlug = (title: string): string => title.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
