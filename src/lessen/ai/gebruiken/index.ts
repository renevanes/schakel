/* Pad AI goed gebruiken (keuze Rene, 21 dec 2026): Kern in gewone woorden, zeven delen. */
import { LESSEN as GOED_VRAGEN } from './goed-vragen';
import { LESSEN as NAKIJKEN } from './nakijken';
import { LESSEN as VEILIG } from './veilig';
import { LESSEN as LEREN_EN_MAKEN } from './leren-en-maken';
import { LESSEN as DAGELIJKS } from './dagelijks';
import { LESSEN as SLIMMER } from './slimmer';
import { LESSEN as WELZIJN } from './welzijn';
import type { Les } from '../../les';

export { GOED_VRAGEN, NAKIJKEN, VEILIG, LEREN_EN_MAKEN, DAGELIJKS, SLIMMER, WELZIJN };
export const AI_GEBRUIK_LESSEN: Les[] = [...GOED_VRAGEN, ...NAKIJKEN, ...VEILIG, ...LEREN_EN_MAKEN, ...DAGELIJKS, ...SLIMMER, ...WELZIJN];
