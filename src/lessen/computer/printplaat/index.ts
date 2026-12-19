/* Van schakeling tot printplaat: de lessen in volgorde. */
import toestandsmachines from './toestandsmachines';
import printplaten from './printplaten';
import chipsDieMetElkaarPraten from './chips-die-met-elkaar-praten';
import type { Les } from '../../les';

export const LESSEN: Les[] = [toestandsmachines, printplaten, chipsDieMetElkaarPraten];
