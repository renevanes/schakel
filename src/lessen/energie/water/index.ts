/* Water in huis: de lessen in volgorde. */
import drinkwater from './drinkwater-maken.ts';
import druk from './water-onder-druk.ts';
import hoeveel from './hoeveel-water.ts';
import riool from './riool-en-zuivering.ts';
import kost from './water-kost-energie.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [drinkwater, druk, hoeveel, riool, kost];
