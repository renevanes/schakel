/* Pad Pc samenstellen, hoofdstuk 11: de lessen van de delen in volgorde. */
import { LESSEN as INELKAAR } from './in-elkaar';
import { LESSEN as KIEZEN } from './kiezen';
import { LESSEN as LANGERMEE } from './langer-mee';
import { LESSEN as STORINGEN } from './storingen';
import type { Les } from '../les';

export const PCB_LESSEN: Les[] = [...INELKAAR, ...KIEZEN, ...LANGERMEE, ...STORINGEN];
