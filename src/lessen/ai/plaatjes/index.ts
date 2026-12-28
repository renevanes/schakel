/* Plaatjes herkennen: de lessen in volgorde. */
import eenPlaatjeIsGetallen from './een-plaatje-is-getallen.ts';
import plaatjesHerkennen from './plaatjes-herkennen.ts';
import eenCijferherkenner from './een-cijferherkenner.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [eenPlaatjeIsGetallen, plaatjesHerkennen, eenCijferherkenner];
