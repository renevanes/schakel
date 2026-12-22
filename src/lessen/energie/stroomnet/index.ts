/* Zon, wind en het stroomnet: de lessen in volgorde. */
import hetStroomnet from './het-stroomnet';
import hetZonnepaneel from './het-zonnepaneel';
import zonnestroomOverDagEnJaar from './zonnestroom-over-dag-en-jaar';
import deWindmolen from './de-windmolen';
import energieOpslaan from './energie-opslaan';
import vraagEnAanbod from './vraag-en-aanbod';
import alsHetNetUitvalt from './als-het-net-uitvalt';
import deSlimmeMeter from './de-slimme-meter';
import type { Les } from '../../les';

export const LESSEN: Les[] = [hetStroomnet, hetZonnepaneel, zonnestroomOverDagEnJaar, deWindmolen, energieOpslaan, vraagEnAanbod, alsHetNetUitvalt, deSlimmeMeter];
