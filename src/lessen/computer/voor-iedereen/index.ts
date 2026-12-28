/* Een computer voor iedereen: de lessen in volgorde. */
import eenProcessorOpEenChip from './een-processor-op-een-chip.ts';
import eenComputerVoorIedereen from './een-computer-voor-iedereen.ts';
import flashOpslag from './flash-opslag.ts';
import computersGaanPraten from './computers-gaan-praten.ts';
import deComputerInJeZak from './de-computer-in-je-zak.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [eenProcessorOpEenChip, eenComputerVoorIedereen, flashOpslag, computersGaanPraten, deComputerInJeZak];
