/* Van score naar kans: hoe een neuron een score uitrekent, hoe daar een kans uit komt, hoe je de fout van een kans meet en hoe een duwtje door een ketting gaat (deel 17-23, keuze Rene 24 dec 2026). */
import scoreVanEenNeuron from './score-van-een-neuron.ts';
import kansenUitScores from './kansen-uit-scores.ts';
import hoeFoutIsEenKans from './hoe-fout-is-een-kans.ts';
import duwtjeDoorDeKetting from './duwtje-door-de-ketting.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [scoreVanEenNeuron, kansenUitScores, hoeFoutIsEenKans, duwtjeDoorDeKetting];
