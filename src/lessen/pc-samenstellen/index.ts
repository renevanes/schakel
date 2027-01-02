/* Pad Pc samenstellen, hoofdstuk 11: de lessen van de delen in volgorde. */
import { LESSEN as INELKAAR } from './in-elkaar/index.ts';
import { LESSEN as KIEZEN } from './kiezen/index.ts';
import { LESSEN as LANGERMEE } from './langer-mee/index.ts';
import { LESSEN as STORINGEN } from './storingen/index.ts';
import type { Les } from '../les.ts';

export const PCB_LESSEN: Les[] = [...KIEZEN, ...INELKAAR, ...LANGERMEE, ...STORINGEN];
