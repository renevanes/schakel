/* Pad AI in je werk (keuze Rene, 21 dec 2026): Kern in gewone woorden, zes delen. */
import { LESSEN as SLIM } from './slim/index.ts';
import { LESSEN as VEILIG } from './veilig/index.ts';
import { LESSEN as VAK } from './vak/index.ts';
import { LESSEN as SAMEN } from './samen/index.ts';
import { LESSEN as MEER_VAKKEN } from './meer-vakken/index.ts';
import { LESSEN as AUTOMATISEREN } from './automatiseren/index.ts';
import type { Les } from '../../les.ts';

export { SLIM, VEILIG, VAK, SAMEN, MEER_VAKKEN, AUTOMATISEREN };
export const AI_WERK_LESSEN: Les[] = [...SLIM, ...VEILIG, ...VAK, ...SAMEN, ...MEER_VAKKEN, ...AUTOMATISEREN];
