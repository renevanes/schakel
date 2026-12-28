/**
 * Hoe AI werkt, Onder de motorkap, deel Kleine modellen op je telefoon (Rene, 19 dec 2026): vijf kijklessen op Technisch niveau
 * over AI die op je eigen toestel rekent: waarom, of het past, het AI-rekenblok, accu en warmte, en samenwerken met
 * een rekencentrum. AI_TECH_PARTS nr 15. Minder bits en kleine leerlingen staan in Zuinig rekenen (nr 4). Proefjes in src/ai-denken.ts.
 * Teksten als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import type { Words } from './pc-lessen.ts';


/* ---------------------------------------------------------------- Gegevens voor de proefjes */
export const REDEN_LABELS: Words[] = [['Privacy', 'Privacy'], ['Zonder internet', 'Without internet'], ['Snel', 'Fast'], ['Geen kosten per vraag', 'No cost per question']];
export const REDEN_RIJEN: { what: Words; right: number }[] = [
  { what: ['Je gezondheidsapp hoeft niets naar buiten te sturen', 'Your health app does not need to send anything out'], right: 0 },
  { what: ['Vertalen werkt ook in het vliegtuig', 'Translating also works on the plane'], right: 1 },
  { what: ['Ondertitels verschijnen meteen terwijl iemand praat', 'Subtitles appear at once while someone talks'], right: 2 },
  { what: ['Een app sorteert elke dag duizend berichten zonder rekening', 'An app sorts a thousand messages every day without a bill'], right: 3 },
  { what: ['Je dagboekapp vat je notities samen zonder dat iemand meeleest', 'Your diary app summarises your notes without anyone reading along'], right: 0 },
];

/** Woordstukjes per seconde ≈ geheugensnelheid (GB/s) / grootte van het model (GB). */
export const SNEL_RONDES: { bw: number; gb: number; t: number }[] = [
  { bw: 60, gb: 2, t: 30 },
  { bw: 60, gb: 4, t: 15 },
  { bw: 100, gb: 2, t: 50 },
  { bw: 100, gb: 4, t: 25 },
];
export const SNEL_KEUZES = [15, 25, 30, 50];

export const REKENAAR_LABELS: Words[] = [['Processor', 'Processor'], ['Grafische kern', 'Graphics core'], ['AI-rekenblok', 'AI block']];
export const REKENAAR_RIJEN: { what: Words; right: number }[] = [
  { what: ['Een app openen en het menu tonen', 'Opening an app and showing the menu'], right: 0 },
  { what: ['Een spel in 3D tekenen', 'Drawing a game in 3D'], right: 1 },
  { what: ['Gezichten in je foto’s herkennen', 'Recognising faces in your photos'], right: 2 },
  { what: ['Ruis wegfilteren uit je stem tijdens een gesprek', 'Filtering noise out of your voice during a call'], right: 2 },
  { what: ['Een webpagina opbouwen', 'Building up a web page'], right: 0 },
];

/** Uren op een volle accu ≈ wattuur / watt. */
export const ACCU_RONDES: { wh: number; w: number; u: number }[] = [
  { wh: 15, w: 3, u: 5 },
  { wh: 15, w: 5, u: 3 },
  { wh: 20, w: 5, u: 4 },
  { wh: 12, w: 6, u: 2 },
];
export const ACCU_KEUZES = [2, 3, 4, 5, 6];

export const SAMEN_KLEIN_STAPPEN: Words[] = [
  ['Je vraagt je telefoon iets', 'You ask your phone something'],
  ['Het kleine model schat in hoe moeilijk de vraag is', 'The small model estimates how hard the question is'],
  ['De vraag blijkt te moeilijk voor de telefoon', 'The question turns out too hard for the phone'],
  ['Alleen de nodige zinnen gaan naar het rekencentrum', 'Only the necessary sentences go to the data centre'],
  ['Het antwoord komt terug op je telefoon', 'The answer comes back to your phone'],
];
export const SAMEN_KLEIN_START = [3, 0, 4, 2, 1];

