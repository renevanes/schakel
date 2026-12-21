/* Pad AI bouwen en inzetten, Kern in gewone woorden (Rene, 21 dec 2026): een eigen AI-hulp bedenken, maken en testen. */
import { LESSEN as IDEE } from './idee';
import { LESSEN as MAKEN } from './maken';
import { LESSEN as TESTEN } from './testen';
import type { Les } from '../../les';

export { IDEE, MAKEN, TESTEN };
export const AI_BOUW_KERN_LESSEN: Les[] = [...IDEE, ...MAKEN, ...TESTEN];
