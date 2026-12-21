/* Pad AI en de wereld (keuze Rene, 21 dec 2026): Kern in gewone woorden, vier delen. */
import { LESSEN as EERLIJK } from './eerlijk';
import { LESSEN as WERK } from './werk';
import { LESSEN as AARDE } from './aarde';
import { LESSEN as REGELS } from './regels';
import type { Les } from '../../les';

export { EERLIJK, WERK, AARDE, REGELS };
export const AI_WERELD_LESSEN: Les[] = [...EERLIJK, ...WERK, ...AARDE, ...REGELS];
