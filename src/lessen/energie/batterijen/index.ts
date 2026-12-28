/* Batterijen en accu’s: de lessen in volgorde. */
import watErInEenBatterijGebeurt from './wat-er-in-een-batterij-gebeurt.ts';
import deAccu from './de-accu.ts';
import soortenBatterijen from './soorten-batterijen.ts';
import waaromEenAccuSlijt from './waarom-een-accu-slijt.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [watErInEenBatterijGebeurt, deAccu, soortenBatterijen, waaromEenAccuSlijt];
