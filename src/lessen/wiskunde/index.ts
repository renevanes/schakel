/* Pad Wiskunde achter techniek, hoofdstuk 46: de lessen van de delen in volgorde. Het verhaal staat in ./verhaal (pad-verhaal-wiskunde.ts). */
import { LESSEN as VERHOUDINGEN } from './verhoudingen';
import { LESSEN as MACHTEN } from './machten';
import { LESSEN as GRAFIEKEN } from './grafieken';
import { LESSEN as KANS } from './kans';
import { LESSEN as ACHTER_AI } from './achter-ai';
import { LESSEN as HOEKEN } from './hoeken';
import type { Les } from '../les';

export { VERHOUDINGEN, MACHTEN, GRAFIEKEN, KANS, HOEKEN, ACHTER_AI };
export const WISKUNDE_LESSEN: Les[] = [...VERHOUDINGEN, ...MACHTEN, ...GRAFIEKEN, ...KANS, ...HOEKEN, ...ACHTER_AI];
