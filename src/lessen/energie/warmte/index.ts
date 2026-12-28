/* Warmte: de lessen in volgorde. */
import temperatuur from './warmte-en-temperatuur.ts';
import geleiding from './geleiding.ts';
import stromingStraling from './stroming-en-straling.ts';
import isoleren from './isoleren.ts';
import warmtepomp from './de-warmtepomp.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [temperatuur, geleiding, stromingStraling, isoleren, warmtepomp];
