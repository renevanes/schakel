/**
 * Hoe AI werkt, hoofdstuk AI om je heen (Kern): twee lessen in gewone woorden over denkmodellen en wat er om een
 * AI-assistent heen zit (Rene, 19 dec 2026). De Technische delen staan in ai-denken-lessen.ts en ai-harnas-lessen.ts.
 * Proefjes in src/ai-denken.ts. Teksten als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import type { Words } from './pc-lessen.ts';


export const KERN_DENK_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Hoeveel is 48 × 26?', 'What is 48 × 26?'], yes: true },
  { what: ['Zeg goedemorgen in het Frans.', 'Say good morning in French.'], yes: false },
  { what: ['Wie woont in het rode huis, als je vijf aanwijzingen hebt?', 'Who lives in the red house, if you have five clues?'], yes: true },
  { what: ['Wat is de hoofdstad van Spanje?', 'What is the capital of Spain?'], yes: false },
  { what: ['Plan een treinreis met drie keer overstappen.', 'Plan a train journey with three changes.'], yes: true },
];

export const KERN_HARNAS_LABELS: Words[] = [['Het model', 'The model'], ['Het harnas', 'The harness']];
export const KERN_HARNAS_RIJEN: { what: Words; right: number }[] = [
  { what: ['Bedenkt welke trein het best past', 'Works out which train fits best'], right: 0 },
  { what: ['Zoekt de treintijden echt op bij de vervoerder', 'Actually looks up the train times at the operator'], right: 1 },
  { what: ['Bewaart dat jij liever kort antwoord krijgt', 'Stores that you prefer short answers'], right: 1 },
  { what: ['Houdt een mail tegen tot jij ja zegt', 'Holds back an email until you say yes'], right: 1 },
  { what: ['Schrijft een vriendelijk antwoord aan jou', 'Writes a friendly answer to you'], right: 0 },
];

