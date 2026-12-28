/* Van schakeling tot printplaat: de lessen in volgorde. */
import toestandsmachines from './toestandsmachines.ts';
import printplaten from './printplaten.ts';
import chipsDieMetElkaarPraten from './chips-die-met-elkaar-praten.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [toestandsmachines, printplaten, chipsDieMetElkaarPraten];
