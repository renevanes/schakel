/* Verhaal: Wat een programma doet: de lessen in volgorde. */
import opdrachten from './opdrachten.ts';
import invoerUitvoer from './invoer-uitvoer.ts';
import vanPonskaartTotBlokken from './van-ponskaart-tot-blokken.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [opdrachten, invoerUitvoer, vanPonskaartTotBlokken];
