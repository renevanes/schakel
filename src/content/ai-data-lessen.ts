/**
 * Data voor AI (Onder de motorkap, AI_TECH_PARTS nr 16): de gegevens voor de proefjes. De lessen staan in
 * src/lessen/ai/data, de proefjes in src/ai-data.ts. Teksten als [Nederlands, Engels].
 */
import type { Words } from './pc-lessen.ts';

/** Tekst van het hele internet: de stappen van web tot woordstukjes, in de goede volgorde. */
export const PIJPLIJN: Words[] = [
  ['Een webcrawler haalt miljarden pagina’s op', 'A web crawler fetches billions of pages'],
  ['De echte tekst uit elke pagina halen', 'Extract the real text from each page'],
  ['Alleen de gewenste talen houden', 'Keep only the wanted languages'],
  ['Dubbele pagina’s weggooien', 'Throw away duplicate pages'],
  ['Een klein model geeft elke pagina een cijfer', 'A small model gives each page a mark'],
  ['Persoonsgegevens weghalen', 'Remove personal data'],
  ['De tekst in woordstukjes knippen', 'Cut the text into tokens'],
];
export const PIJPLIJN_START = [3, 0, 5, 2, 6, 1, 4];

/** Mensen die labelen: vijf stemmen per foto, de meerderheid telt. */
export const DIEREN: Words[] = [['Kat', 'Cat'], ['Hond', 'Dog'], ['Vos', 'Fox'], ['Wolf', 'Wolf']];
export const STEM_FOTOS: { stemmen: number[]; goed: number }[] = [
  { stemmen: [0, 0, 1, 0, 2], goed: 0 },
  { stemmen: [3, 1, 3, 3, 1], goed: 3 },
  { stemmen: [1, 2, 2, 1, 2], goed: 2 },
  { stemmen: [1, 1, 3, 1, 0], goed: 1 },
];

/** Mag dat: een bedrijf in Europa traint een taalmodel. Mag het deze tekst gebruiken? */
export const MAG_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Een openbare webpagina zonder bezwaar van de maker', 'A public web page without objection from the maker'], yes: true },
  { what: ['Een nieuwssite die AI-crawlers in robots.txt weert', 'A news site that blocks AI crawlers in robots.txt'], yes: false },
  { what: ['Een roman van een schrijver die in 1940 overleed', 'A novel by a writer who died in 1940'], yes: true },
  { what: ['Boeken van een illegale downloadsite', 'Books from an illegal download site'], yes: false },
  { what: ['Een liedtekst die het model woord voor woord teruggeeft', 'Song lyrics that the model gives back word for word'], yes: false },
  { what: ['Een archief van een uitgever, met een getekende afspraak', 'A publisher’s archive, with a signed agreement'], yes: true },
];

/** Als de tekst opraakt: een dataset van start biljoen woordstukjes wordt elk jaar keer zo groot. Wanneer is hij groter dan 300 biljoen? */
export const VOORRAAD = 300;
export const OP_RONDES: { start: number; keer: number }[] = [
  { start: 15, keer: 2 },
  { start: 30, keer: 2 },
  { start: 15, keer: 3 },
  { start: 100, keer: 2 },
];
export const OP_KEUZES = [1, 2, 3, 4, 5, 6];
/** Het aantal jaren tot de dataset groter is dan de voorraad. */
export const jarenTotOp = (r: { start: number; keer: number }): number => {
  let n = 0;
  for (let x = r.start; x <= VOORRAAD; x *= r.keer) n++;
  return n;
};
