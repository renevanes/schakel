/* Pad Ruimtevaart, hoofdstuk 38: de lessen van de vijf delen in volgorde (RUIMTE_PARTS in content/ruimtevaart-lessen.ts). */
import { LESSEN as REIS } from './reis';
import { LESSEN as HEELAL } from './heelal';
import { LESSEN as UITGEREKEND } from './uitgerekend';
import { LESSEN as AARDE } from './aarde';
import { LESSEN as MAAN } from './maan';
import type { Les } from '../les';

export const RUIMTE_LESSEN: Les[] = [...REIS, ...HEELAL, ...AARDE, ...MAAN, ...UITGEREKEND];
