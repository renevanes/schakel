/**
 * Eén lesformaat voor de codelessen (docs/lesformaat.md, plan Schakel 1.0). Een codeles staat in één bestand: tekst in
 * beide talen, de stappen, de niveaus, het voorbeeldprogramma, de controle en de kernpunten. Het programma en de controle
 * blijven code: de controle krijgt een functie die het programma vers start, en geeft null als het klopt, of uitleg in
 * beide talen wat er gebeurt en wat je kunt doen. naarCodeles maakt er de vorm van die code.ts nu kent.
 * Geen DOM.
 */
import type { Kit, Omgeving, Program, Runner, World } from '../code-core.ts';
import type { CodeInput, CodeLessonDef, CodeStepDef } from '../content/code-lessen.ts';
import type { Point } from '../content/kernpunten.ts';

type W = [nl: string, en: string];

export interface CodeLes {
  slug: string;
  /** Het hoofdstuk (key uit de CHAPTERS van het pad). */
  hoofdstuk: string;
  titel: W;
  doel: W;
  /** Wat je maakt. */
  wat: W;
  leer: W;
  stappen: CodeStepDef[];
  snap: W;
  uitdaging: W;
  /** Echt bordje: wat je ziet als het werkt. */
  echt: W;
  niveaus: { bouwer: { learn: W; snap: W }; maker: { learn: W; snap: W } };
  invoer: CodeInput[];
  /** Een voorbeeldprogramma; de tests halen het door de controle. */
  oplossing: Program;
  controle: (fresh: () => Runner) => W | null;
  /** Een speelveld voor de robotauto. */
  wereld?: World;
  /** Onderdelen aan de aansluitingen. */
  kit?: Kit;
  /** De wereld om het bordje: beginwaarden van de sensoren, een temperatuur die verloopt en hoe snel de tijd loopt. */
  omgeving?: Omgeving;
  /** Het pad waar de les bij hoort, als dat niet Programmeren is. */
  pad?: 'robots';
  /** Drie kernpunten voor het Klaar-scherm. */
  kern: Point[];
}

/** Schrijf een codeles. Alleen voor de typecontrole: de les komt er ongewijzigd uit. */
export const codeles = (l: CodeLes): CodeLes => l;

export const naarCodeles = (l: CodeLes): CodeLessonDef => ({
  slug: l.slug, chapter: l.hoofdstuk, title: l.titel, goal: l.doel, what: l.wat, learn: l.leer, steps: l.stappen,
  snap: l.snap, challenge: l.uitdaging, real: l.echt, levels: l.niveaus, inputs: l.invoer, solution: l.oplossing, check: l.controle,
  ...(l.wereld ? { world: l.wereld } : {}),
  ...(l.kit ? { kit: l.kit } : {}),
  ...(l.omgeving ? { omgeving: l.omgeving } : {}),
  ...(l.pad ? { path: l.pad } : {}),
});
