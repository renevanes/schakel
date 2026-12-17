/**
 * Hoe AI werkt: twaalf lessen die een groot begrip stap voor stap uitrekenen (keuze Rene, 14 dec 2026: lessen
 * dieper, met voorbeelden, en tien nieuwe lessen in de hoofdroute). Elke kaart is één stap met een voorbeeld.
 * Teksten staan als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 * De lessen staan per thema in ai-stap/.
 */
import type { PcLesson } from './pc-lessen';
import { NEURON_REKEN_LESSEN } from './ai-stap/rekenen-met-neuronen';
import { PLAATJES_TAAL_LESSEN } from './ai-stap/plaatjes-en-taal';
import { GEWICHT_LESSEN } from './ai-stap/neuronen-en-gewichten';

export const AI_STAP_LESSONS: PcLesson[] = [...NEURON_REKEN_LESSEN, ...PLAATJES_TAAL_LESSEN, ...GEWICHT_LESSEN];
