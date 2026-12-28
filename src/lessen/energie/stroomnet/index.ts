/* Zon, wind en het stroomnet: de lessen in volgorde. */
import hetStroomnet from './het-stroomnet.ts';
import hetZonnepaneel from './het-zonnepaneel.ts';
import zonnestroomOverDagEnJaar from './zonnestroom-over-dag-en-jaar.ts';
import deWindmolen from './de-windmolen.ts';
import energieOpslaan from './energie-opslaan.ts';
import vraagEnAanbod from './vraag-en-aanbod.ts';
import alsHetNetUitvalt from './als-het-net-uitvalt.ts';
import deSlimmeMeter from './de-slimme-meter.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [hetStroomnet, hetZonnepaneel, zonnestroomOverDagEnJaar, deWindmolen, energieOpslaan, vraagEnAanbod, alsHetNetUitvalt, deSlimmeMeter];
