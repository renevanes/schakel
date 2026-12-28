/* Trein en spoor: de lessen in volgorde (deel 29-19). */
import stroomVanDeBovenleiding from './stroom-van-de-bovenleiding.ts';
import isHetSpoorVrij from './is-het-spoor-vrij.ts';
import seinenEnWissels from './seinen-en-wissels.ts';
import eenTreinDieZelfRemt from './een-trein-die-zelf-remt.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [stroomVanDeBovenleiding, isHetSpoorVrij, seinenEnWissels, eenTreinDieZelfRemt];
