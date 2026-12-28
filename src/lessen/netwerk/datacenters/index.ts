/* Datacenters en de cloud: de lessen in volgorde. */
import watErInEenDatacenterStaat from './wat-er-in-een-datacenter-staat.ts';
import koelenEnStroom from './koelen-en-stroom.ts';
import deCloud from './de-cloud.ts';
import eenTikOpVerstuur from './een-tik-op-verstuur.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [watErInEenDatacenterStaat, koelenEnStroom, deCloud, eenTikOpVerstuur];
