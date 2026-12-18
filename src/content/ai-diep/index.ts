/**
 * Hoe AI werkt, deep dive (keuze Rene, 18 dec 2026): vijf Technische delen achteraan in Onder de motorkap (hoofdstuk 17),
 * met de nummers 6 tot en met 10. Nummer 5 is Grote modellen trainen en bewaken (ai-schaal-lessen.ts).
 * Een nieuw deel komt hier bij: ai-lessen.ts neemt de lessen en delen in één keer over.
 */
import type { PcLesson, Words } from '../pc-lessen';
import { AI_DIEP_LEREN } from './leren-beter';
import { AI_DIEP_TAAL } from './taalmodel-van-binnen';
import { AI_DIEP_SPEL } from './leren-door-te-spelen';
import { AI_DIEP_BEELD } from './beeld-en-geluid';
import { AI_DIEP_VEILIG } from './veilig-en-uitgelijnd';

export const AI_DIEP_DELEN: PcLesson[][] = [AI_DIEP_LEREN, AI_DIEP_TAAL, AI_DIEP_SPEL, AI_DIEP_BEELD, AI_DIEP_VEILIG];
export const AI_DIEP_LESSONS: PcLesson[] = AI_DIEP_DELEN.flat();
export const AI_DIEP_PARTS: { title: Words; sub: Words; first: string; nr: number }[] = [
  { title: ['Leren beter laten gaan', 'Making learning work better'], sub: ['Op Technisch niveau: slimmer bergaf, kleine porties, overleren tegengaan, goed beginnen en het leertempo plannen', 'At Technical level: smarter downhill, small portions, preventing overfitting, starting well and planning the learning rate'], first: 'ai-vak-slimmer-bergaf', nr: 6 },
  { title: ['Een taalmodel van binnen', 'A language model from the inside'], sub: ['Op Technisch niveau: stukjes maken, plekken, koppen en masker, voedingsblok en experts, verrassing meten en kiezen uit de kansen', 'At Technical level: making pieces, positions, heads and mask, feed-forward block and experts, measuring surprise and choosing from the probabilities'], first: 'ai-vak-stukjes-maken', nr: 7 },
  { title: ['Leren door te spelen', 'Learning by playing'], sub: ['Op Technisch niveau: wat een plek waard is, verkennen of benutten, een beleid leren, vooruitdenken met zelfspel en een beloning die misgaat', 'At Technical level: what a place is worth, explore or exploit, learning a policy, thinking ahead with self-play and a reward that goes wrong'], first: 'ai-vak-waarde-van-een-plek', nr: 8 },
  { title: ['Beeld en geluid maken', 'Making pictures and sound'], sub: ['Op Technisch niveau: ruis toevoegen en weghalen, sturen met tekst, beeld en tekst koppelen, een plaatje in tegels en geluid als plaatje', 'At Technical level: adding and removing noise, steering with text, linking picture and text, a picture in tiles and sound as a picture'], first: 'ai-vak-ruis-toevoegen-uitgerekend', nr: 9 },
  { title: ['Veilig en uitgelijnd', 'Safe and aligned'], sub: ['Op Technisch niveau: leren van voorkeuren, te ver bijgeschaafd, regels en weigeren, aanvallen en verdedigen, en in het model kijken', 'At Technical level: learning from preferences, polished too far, rules and refusing, attacking and defending, and looking inside the model'], first: 'ai-vak-leren-van-voorkeuren', nr: 10 },
];
