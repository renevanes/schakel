/* Een computer voor iedereen: de lessen in volgorde. */
import eenProcessorOpEenChip from './een-processor-op-een-chip';
import eenComputerVoorIedereen from './een-computer-voor-iedereen';
import flashOpslag from './flash-opslag';
import computersGaanPraten from './computers-gaan-praten';
import deComputerInJeZak from './de-computer-in-je-zak';
import type { Les } from '../../les';

export const LESSEN: Les[] = [eenProcessorOpEenChip, eenComputerVoorIedereen, flashOpslag, computersGaanPraten, deComputerInJeZak];
