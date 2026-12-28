/**
 * De lessen van het pad Programmeren, in beide talen. Elke tekst is [Nederlands, Engels].
 * check krijgt een functie die het programma vers start, en geeft null als het klopt,
 * of uitleg in beide talen wat er gebeurt en wat je kunt doen.
 * solution is een voorbeeldprogramma; de tests halen het door check.
 */
import { type Program, type Runner, type World, type Kit, type Omgeving } from '../code-core.ts';
import { naarCodeles } from '../lessen/codeles.ts';
import { LESSEN } from '../lessen/maken/code-microbit/index.ts';
export { seen, digitOn } from '../lessen/maken/code-microbit/hulp.ts';


type W = [nl: string, en: string];
export type CodeInput = 'A' | 'B' | 'schud' | 'temperatuur' | 'licht' | 'kompas' | 'kantel' | 'geluid' | 'magneet';
export interface CodeStepDef { text: W; why: W }
export interface CodeLessonDef {
  slug: string;
  chapter: string;
  title: W;
  goal: W;
  what: W;
  learn: W;
  steps: CodeStepDef[];
  snap: W;
  challenge: W;
  /** Echt bordje: wat je ziet als het werkt. */
  real: W;
  levels: { bouwer: { learn: W; snap: W }; maker: { learn: W; snap: W } };
  inputs: CodeInput[];
  solution: Program;
  check: (fresh: () => Runner) => W | null;
  /** Een speelveld voor de robotauto. Met een speelveld hoort de les bij het pad Robots. */
  world?: World;
  /** Onderdelen aan de aansluitingen (pad Sensoren). */
  kit?: Kit;
  /** De wereld om het bordje: beginwaarden van de sensoren, een temperatuur die verloopt en hoe snel de tijd loopt. */
  omgeving?: Omgeving;
  /** Het pad waar de les bij hoort. Standaard Programmeren. */
  path?: 'robots';
}

export interface CodeChapterDef { key: string; title: W; sub: W }
export const CODE_CHAPTERS: CodeChapterDef[] = [
  { key: 'kennen', title: ['Je bordje leren kennen', 'Get to know your board'], sub: ['Wat er op het bordje zit en je eerste programma', 'What is on the board and your first program'] },
  { key: 'lichtjes', title: ['Lichtjes en plaatjes', 'Lights and pictures'], sub: ['Tekst laten lopen en plaatjes laten bewegen', 'Scroll text and make pictures move'] },
  { key: 'knoppen', title: ['Knoppen en keuzes', 'Buttons and choices'], sub: ['Het bordje laten reageren op jou', 'Make the board respond to you'] },
  { key: 'herhalen', title: ['Herhalen en tellen', 'Repeating and counting'], sub: ['Onthouden in een variabele en dingen herhalen', 'Remember in a variable and repeat things'] },
  { key: 'sensoren', title: ['Sensoren', 'Sensors'], sub: ['Meten wat er om het bordje heen gebeurt', 'Measure what happens around the board'] },
  { key: 'spelletjes', title: ['Spelletjes', 'Games'], sub: ['Alles samen in een spel', 'Everything together in a game'] },
];

export const CODE_LESSONS: CodeLessonDef[] = LESSEN.map(naarCodeles);
