/* Pad Ruimtevaart, hoofdstuk 38: de lessen van de vijf delen in volgorde (RUIMTE_PARTS in content/ruimtevaart-lessen.ts). */
import { LESSEN as REIS } from './reis/index.ts';
import { LESSEN as HEELAL } from './heelal/index.ts';
import { LESSEN as UITGEREKEND } from './uitgerekend/index.ts';
import { LESSEN as AARDE } from './aarde/index.ts';
import { LESSEN as MAAN } from './maan/index.ts';
import type { Les } from '../les.ts';

export const RUIMTE_LESSEN: Les[] = [...REIS, ...HEELAL, ...AARDE, ...MAAN, ...UITGEREKEND];
