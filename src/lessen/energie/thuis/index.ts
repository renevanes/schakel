/* Energie thuis: de lessen in volgorde. */
import inHuis from './energie-in-huis.ts';
import sluip from './sluipverbruik.ts';
import kost from './wat-een-apparaat-kost.ts';
import gas from './verwarmen-met-gas.ts';
import warmWater from './warm-water.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [inHuis, sluip, kost, gas, warmWater];
