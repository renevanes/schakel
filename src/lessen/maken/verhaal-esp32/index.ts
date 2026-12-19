/* Verhaal: de lessen in volgorde. */
import wifi from './wifi';
import zonderCloud from './zonder-cloud';
import zuinigMetStroom from './zuinig-met-stroom';
import type { Les } from '../../les';

export const LESSEN: Les[] = [wifi, zonderCloud, zuinigMetStroom];
