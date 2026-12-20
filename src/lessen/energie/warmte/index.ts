/* Warmte: de lessen in volgorde. */
import temperatuur from './warmte-en-temperatuur';
import geleiding from './geleiding';
import stromingStraling from './stroming-en-straling';
import isoleren from './isoleren';
import warmtepomp from './de-warmtepomp';
import type { Les } from '../../les';

export const LESSEN: Les[] = [temperatuur, geleiding, stromingStraling, isoleren, warmtepomp];
