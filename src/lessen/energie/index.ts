/* Pad Energie en elektriciteit, hoofdstuk 42: de lessen van de delen in volgorde. Het verhaal staat in ./verhaal (pad-verhaal-energie.ts). */
import { LESSEN as WAT_ENERGIE_IS } from './wat-energie-is';
import { LESSEN as WARMTE } from './warmte';
import { LESSEN as BATTERIJEN } from './batterijen';
import { LESSEN as STROOM_IN_HUIS } from './stroom-in-huis';
import { LESSEN as STROOMNET } from './stroomnet';
import { LESSEN as MAGNETEN } from './magneten';
import { LESSEN as THUIS } from './thuis';
import { LESSEN as WATER } from './water';
import { LESSEN as KERNENERGIE } from './kernenergie';
import { LESSEN as UITGEREKEND } from './uitgerekend';
import type { Les } from '../les';

export { WAT_ENERGIE_IS, WARMTE, BATTERIJEN, STROOM_IN_HUIS, STROOMNET, MAGNETEN, THUIS, WATER, KERNENERGIE, UITGEREKEND };
export const ENERGIE_LESSEN: Les[] = [...WAT_ENERGIE_IS, ...WARMTE, ...BATTERIJEN, ...STROOM_IN_HUIS, ...STROOMNET, ...MAGNETEN, ...THUIS, ...WATER, ...KERNENERGIE, ...UITGEREKEND];
