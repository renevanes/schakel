/* Water in huis: de lessen in volgorde. */
import drinkwater from './drinkwater-maken';
import druk from './water-onder-druk';
import hoeveel from './hoeveel-water';
import riool from './riool-en-zuivering';
import kost from './water-kost-energie';
import type { Les } from '../../les';

export const LESSEN: Les[] = [drinkwater, druk, hoeveel, riool, kost];
