/* Verhaal van het pad AI bouwen en inzetten: de lessen in volgorde. */
import hulpjes from './hulpjes-overal.ts';
import hulp from './van-model-tot-hulp.ts';
import wie from './wie-bouwt.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [hulpjes, hulp, wie];
