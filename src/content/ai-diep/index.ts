/**
 * Hoe AI werkt, deep dive (keuze Rene, 18 dec 2026): vijf Technische delen achteraan in Onder de motorkap (hoofdstuk 17),
 * met de nummers 6 tot en met 10. Nummer 5 is Grote modellen trainen en bewaken (ai-schaal-lessen.ts).
 * Een nieuw deel komt hier bij: ai-lessen.ts neemt de lessen en delen in één keer over.
 */
import type { PcLesson, Words } from '../pc-lessen';
import { AI_DIEP_LEREN } from './leren-beter';
import { AI_DIEP_TAAL } from './taalmodel-van-binnen';

export const AI_DIEP_DELEN: PcLesson[][] = [AI_DIEP_LEREN, AI_DIEP_TAAL];
export const AI_DIEP_LESSONS: PcLesson[] = AI_DIEP_DELEN.flat();
export const AI_DIEP_PARTS: { title: Words; sub: Words; first: string; nr: number }[] = [
  { title: ['Leren beter laten gaan', 'Making learning work better'], sub: ['Op Technisch niveau: slimmer bergaf, kleine porties, overleren tegengaan, goed beginnen en het leertempo plannen', 'At Technical level: smarter downhill, small portions, preventing overfitting, starting well and planning the learning rate'], first: 'ai-vak-slimmer-bergaf', nr: 6 },
  { title: ['Een taalmodel van binnen', 'A language model from the inside'], sub: ['Op Technisch niveau: stukjes maken, plekken, koppen en masker, voedingsblok en experts, verrassing meten en kiezen uit de kansen', 'At Technical level: making pieces, positions, heads and mask, feed-forward block and experts, measuring surprise and choosing from the probabilities'], first: 'ai-vak-stukjes-maken', nr: 7 },
];
