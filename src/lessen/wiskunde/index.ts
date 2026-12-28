/* Pad Wiskunde achter techniek, hoofdstuk 46: de lessen van de delen in volgorde. Het verhaal staat in ./verhaal (pad-verhaal-wiskunde.ts). */
import { LESSEN as VERHOUDINGEN } from './verhoudingen/index.ts';
import { LESSEN as MACHTEN } from './machten/index.ts';
import { LESSEN as GRAFIEKEN } from './grafieken/index.ts';
import { LESSEN as KANS } from './kans/index.ts';
import { LESSEN as ACHTER_AI } from './achter-ai/index.ts';
import { LESSEN as HOEKEN } from './hoeken/index.ts';
import type { Les } from '../les.ts';

export { VERHOUDINGEN, MACHTEN, GRAFIEKEN, KANS, HOEKEN, ACHTER_AI };
export const WISKUNDE_LESSEN: Les[] = [...VERHOUDINGEN, ...MACHTEN, ...GRAFIEKEN, ...KANS, ...HOEKEN, ...ACHTER_AI];
