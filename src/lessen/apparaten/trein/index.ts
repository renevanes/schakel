/* Trein en spoor: de lessen in volgorde (deel 29-19). */
import stroomVanDeBovenleiding from './stroom-van-de-bovenleiding';
import isHetSpoorVrij from './is-het-spoor-vrij';
import seinenEnWissels from './seinen-en-wissels';
import eenTreinDieZelfRemt from './een-trein-die-zelf-remt';
import type { Les } from '../../les';

export const LESSEN: Les[] = [stroomVanDeBovenleiding, isHetSpoorVrij, seinenEnWissels, eenTreinDieZelfRemt];
