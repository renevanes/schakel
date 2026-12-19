/* Verhaal: Wat een programma doet: de lessen in volgorde. */
import opdrachten from './opdrachten';
import invoerUitvoer from './invoer-uitvoer';
import vanPonskaartTotBlokken from './van-ponskaart-tot-blokken';
import type { Les } from '../../les';

export const LESSEN: Les[] = [opdrachten, invoerUitvoer, vanPonskaartTotBlokken];
