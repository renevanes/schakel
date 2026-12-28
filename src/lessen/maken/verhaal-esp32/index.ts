/* Verhaal: de lessen in volgorde. */
import wifi from './wifi.ts';
import zonderCloud from './zonder-cloud.ts';
import zuinigMetStroom from './zuinig-met-stroom.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [wifi, zonderCloud, zuinigMetStroom];
