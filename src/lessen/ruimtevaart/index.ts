/* Pad Ruimtevaart, hoofdstuk 38: de lessen van de drie delen in volgorde (RUIMTE_PARTS in content/ruimtevaart-lessen.ts). */
import { LESSEN as REIS } from './reis';
import { LESSEN as HEELAL } from './heelal';
import { LESSEN as UITGEREKEND } from './uitgerekend';
import type { Les } from '../les';

export const RUIMTE_LESSEN: Les[] = [...REIS, ...HEELAL, ...UITGEREKEND];
