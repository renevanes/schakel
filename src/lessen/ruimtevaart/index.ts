/* Pad Ruimtevaart, hoofdstuk 38: de lessen van de vier delen in volgorde (RUIMTE_PARTS in content/ruimtevaart-lessen.ts). */
import { LESSEN as REIS } from './reis';
import { LESSEN as HEELAL } from './heelal';
import { LESSEN as UITGEREKEND } from './uitgerekend';
import { LESSEN as AARDE } from './aarde';
import type { Les } from '../les';

export const RUIMTE_LESSEN: Les[] = [...REIS, ...HEELAL, ...AARDE, ...UITGEREKEND];
