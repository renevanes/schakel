/** Vraagvormen voor kijklessen naast de gewone vraag met één goed antwoord. Klein gehouden: elk lesbestand laadt dit mee. */
import type { PcQuestion, Words } from './pc-lessen.ts';

/** Ordenen: zet opts in de goede volgorde; Schakel husselt ze en je zet ze terug. */
export const order = (q: Words, opts: Words[], why: Words): PcQuestion => ({ q, opts, why, kind: 'order' });
/** Meer goed: a zijn de goede antwoorden, minstens twee en niet allemaal. */
export const multi = (q: Words, opts: Words[], a: number[], why: Words): PcQuestion => ({ q, opts, a, why, kind: 'multiple' });
