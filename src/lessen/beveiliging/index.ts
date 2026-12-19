/* Pad Beveiliging, hoofdstuk 39 Jezelf beschermen: de lessen van de delen in volgorde. */
import { LESSEN as VEILIG_ONLINE } from './veilig-online';
import { LESSEN as INBREKERS } from './inbrekers';
import { LESSEN as APPARATEN_BESCHERMEN } from './apparaten-beschermen';
import { LESSEN as AANVALLEN } from './aanvallen';
import type { Les } from '../les';

export { VEILIG_ONLINE, INBREKERS, APPARATEN_BESCHERMEN, AANVALLEN };

export const VEILIG_LESSEN: Les[] = [...VEILIG_ONLINE, ...INBREKERS, ...APPARATEN_BESCHERMEN, ...AANVALLEN];
