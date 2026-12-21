/* Pad AI in je werk (keuze Rene, 21 dec 2026): Kern in gewone woorden, zes delen. */
import { LESSEN as SLIM } from './slim';
import { LESSEN as VEILIG } from './veilig';
import { LESSEN as VAK } from './vak';
import { LESSEN as SAMEN } from './samen';
import { LESSEN as MEER_VAKKEN } from './meer-vakken';
import { LESSEN as AUTOMATISEREN } from './automatiseren';
import type { Les } from '../../les';

export { SLIM, VEILIG, VAK, SAMEN, MEER_VAKKEN, AUTOMATISEREN };
export const AI_WERK_LESSEN: Les[] = [...SLIM, ...VEILIG, ...VAK, ...SAMEN, ...MEER_VAKKEN, ...AUTOMATISEREN];
