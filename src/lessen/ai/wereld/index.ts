/* Pad AI en de wereld (keuze Rene, 21 dec 2026): Kern in gewone woorden, zes delen. */
import { LESSEN as EERLIJK } from './eerlijk';
import { LESSEN as WERK } from './werk';
import { LESSEN as AARDE } from './aarde';
import { LESSEN as REGELS } from './regels';
import { LESSEN as GOED_DOEN } from './goed-doen';
import { LESSEN as GROTE_VRAGEN } from './grote-vragen';
import type { Les } from '../../les';

export { EERLIJK, WERK, AARDE, REGELS, GOED_DOEN, GROTE_VRAGEN };
export const AI_WERELD_LESSEN: Les[] = [...EERLIJK, ...WERK, ...AARDE, ...REGELS, ...GOED_DOEN, ...GROTE_VRAGEN];
