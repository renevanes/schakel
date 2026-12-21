/* Pad AI in je werk (keuze Rene, 21 dec 2026): Kern in gewone woorden, vier delen. */
import { LESSEN as SLIM } from './slim';
import { LESSEN as VEILIG } from './veilig';
import { LESSEN as VAK } from './vak';
import { LESSEN as SAMEN } from './samen';
import type { Les } from '../../les';

export { SLIM, VEILIG, VAK, SAMEN };
export const AI_WERK_LESSEN: Les[] = [...SLIM, ...VEILIG, ...VAK, ...SAMEN];
