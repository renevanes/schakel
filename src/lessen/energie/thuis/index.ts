/* Energie thuis: de lessen in volgorde. */
import inHuis from './energie-in-huis';
import sluip from './sluipverbruik';
import kost from './wat-een-apparaat-kost';
import gas from './verwarmen-met-gas';
import warmWater from './warm-water';
import type { Les } from '../../les';

export const LESSEN: Les[] = [inHuis, sluip, kost, gas, warmWater];
