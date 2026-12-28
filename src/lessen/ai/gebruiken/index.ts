/* Pad AI goed gebruiken (keuze Rene, 21 dec 2026): Kern in gewone woorden, zeven delen. */
import { LESSEN as GOED_VRAGEN } from './goed-vragen/index.ts';
import { LESSEN as NAKIJKEN } from './nakijken/index.ts';
import { LESSEN as VEILIG } from './veilig/index.ts';
import { LESSEN as LEREN_EN_MAKEN } from './leren-en-maken/index.ts';
import { LESSEN as DAGELIJKS } from './dagelijks/index.ts';
import { LESSEN as SLIMMER } from './slimmer/index.ts';
import { LESSEN as WELZIJN } from './welzijn/index.ts';
import type { Les } from '../../les.ts';

export { GOED_VRAGEN, NAKIJKEN, VEILIG, LEREN_EN_MAKEN, DAGELIJKS, SLIMMER, WELZIJN };
export const AI_GEBRUIK_LESSEN: Les[] = [...GOED_VRAGEN, ...NAKIJKEN, ...VEILIG, ...LEREN_EN_MAKEN, ...DAGELIJKS, ...SLIMMER, ...WELZIJN];
