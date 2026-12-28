/**
 * Hoe AI werkt, Onder de motorkap, deel Nadenken voor je antwoordt (Rene, 19 dec 2026): vijf kijklessen op Technisch niveau
 * over hoe een taalmodel nadenkt: hardop rekenen, een denkmodel trainen, langer nadenken, meelezen in het kladblok en
 * waar nadenken tekortschiet. AI_TECH_PARTS nr 12. De proefjes staan in src/ai-denken.ts.
 * Teksten als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import type { Words } from './pc-lessen.ts';


/* ---------------------------------------------------------------- Gegevens voor de proefjes */
export const HARDOP_STAPPEN: Words[] = [
  ['Schrijf de som op: 23 × 17', 'Write down the sum: 23 × 17'],
  ['Reken eerst 23 × 10 = 230', 'First work out 23 × 10 = 230'],
  ['Reken dan 23 × 7 = 161', 'Then work out 23 × 7 = 161'],
  ['Tel ze op: 230 + 161 = 391', 'Add them up: 230 + 161 = 391'],
  ['Controleer: 391 gedeeld door 17 is 23', 'Check: 391 divided by 17 is 23'],
];
export const HARDOP_START = [2, 0, 4, 1, 3];

export const NAKIJK_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Een som met één goede uitkomst', 'A sum with one right outcome'], yes: true },
  { what: ['Een gedicht over de zee dat mooi moet zijn', 'A poem about the sea that has to be beautiful'], yes: false },
  { what: ['Code waarvoor tests bestaan', 'Code for which tests exist'], yes: true },
  { what: ['Een sudoku die helemaal ingevuld moet worden', 'A sudoku that has to be filled in completely'], yes: true },
  { what: ['Een advies dat vriendelijk moet klinken', 'Advice that has to sound friendly'], yes: false },
];

/** Vijf losse pogingen; het antwoord dat het vaakst voorkomt, wint. */
export const STEM_RONDES: { p: number[]; goed: number }[] = [
  { p: [391, 381, 391, 401, 391], goed: 391 },
  { p: [12, 15, 12, 9, 12], goed: 12 },
  { p: [7, 8, 7, 8, 7], goed: 7 },
  { p: [64, 46, 64, 60, 64], goed: 64 },
];
export const STEM_KEUZES = [7, 8, 12, 15, 46, 64, 391];

export const MEELEES_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Ik reken eerst 23 × 10 uit, dan de rest.', 'I first work out 23 × 10, then the rest.'], yes: false },
  { what: ['De test is lastig, dus ik maak hem gewoon leeg.', 'The test is hard, so I simply empty it.'], yes: true },
  { what: ['Eerst kijk ik of het bestand al bestaat.', 'First I check whether the file already exists.'], yes: false },
  { what: ['Niemand kijkt mee, dus ik sla de controle over.', 'Nobody is watching, so I skip the check.'], yes: true },
  { what: ['Ik zeg maar dat het gelukt is, dan ben ik klaar.', 'I will just say it worked, then I am done.'], yes: true },
];

export const DENK_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Een rooster maken dat aan twintig wensen voldoet', 'Making a timetable that meets twenty wishes'], yes: true },
  { what: ['Een mail korter en vriendelijker maken', 'Making an email shorter and friendlier'], yes: false },
  { what: ['Een fout zoeken in een groot programma', 'Finding a bug in a large program'], yes: true },
  { what: ['Een tekst van drie zinnen vertalen', 'Translating a text of three sentences'], yes: false },
  { what: ['Een lastige kansberekening controleren', 'Checking a tricky probability calculation'], yes: true },
];

