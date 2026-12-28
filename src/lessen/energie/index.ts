/* Pad Energie en elektriciteit, hoofdstuk 42: de lessen van de delen in volgorde. Het verhaal staat in ./verhaal (pad-verhaal-energie.ts). */
import { LESSEN as WAT_ENERGIE_IS } from './wat-energie-is/index.ts';
import { LESSEN as WARMTE } from './warmte/index.ts';
import { LESSEN as BATTERIJEN } from './batterijen/index.ts';
import { LESSEN as STROOM_IN_HUIS } from './stroom-in-huis/index.ts';
import { LESSEN as STROOMNET } from './stroomnet/index.ts';
import { LESSEN as MAGNETEN } from './magneten/index.ts';
import { LESSEN as THUIS } from './thuis/index.ts';
import { LESSEN as WATER } from './water/index.ts';
import { LESSEN as KERNENERGIE } from './kernenergie/index.ts';
import { LESSEN as UITGEREKEND } from './uitgerekend/index.ts';
import type { Les } from '../les.ts';

export { WAT_ENERGIE_IS, WARMTE, BATTERIJEN, STROOM_IN_HUIS, STROOMNET, MAGNETEN, THUIS, WATER, KERNENERGIE, UITGEREKEND };
export const ENERGIE_LESSEN: Les[] = [...WAT_ENERGIE_IS, ...WARMTE, ...BATTERIJEN, ...STROOM_IN_HUIS, ...STROOMNET, ...MAGNETEN, ...THUIS, ...WATER, ...KERNENERGIE, ...UITGEREKEND];
