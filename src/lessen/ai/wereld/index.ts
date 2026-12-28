/* Pad AI en de wereld (keuze Rene, 21 dec 2026): Kern in gewone woorden, acht delen. */
import { LESSEN as EERLIJK } from './eerlijk/index.ts';
import { LESSEN as WERK } from './werk/index.ts';
import { LESSEN as AARDE } from './aarde/index.ts';
import { LESSEN as REGELS } from './regels/index.ts';
import { LESSEN as GOED_DOEN } from './goed-doen/index.ts';
import { LESSEN as GROTE_VRAGEN } from './grote-vragen/index.ts';
import { LESSEN as ONTSTAAN } from './ontstaan/index.ts';
import { LESSEN as DOORBRAAK } from './doorbraak/index.ts';
import type { Les } from '../../les.ts';

export { EERLIJK, WERK, AARDE, REGELS, GOED_DOEN, GROTE_VRAGEN, ONTSTAAN, DOORBRAAK };
export const AI_WERELD_LESSEN: Les[] = [...EERLIJK, ...WERK, ...AARDE, ...REGELS, ...GOED_DOEN, ...GROTE_VRAGEN, ...ONTSTAAN, ...DOORBRAAK];
