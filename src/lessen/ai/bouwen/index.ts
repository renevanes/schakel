/* Pad AI bouwen en inzetten, Kern in gewone woorden (Rene, 21 dec 2026): een eigen AI-hulp bedenken, maken en testen. */
import { LESSEN as IDEE } from './idee/index.ts';
import { LESSEN as MAKEN } from './maken/index.ts';
import { LESSEN as TESTEN } from './testen/index.ts';
import type { Les } from '../../les.ts';

export { IDEE, MAKEN, TESTEN };
export const AI_BOUW_KERN_LESSEN: Les[] = [...IDEE, ...MAKEN, ...TESTEN];
