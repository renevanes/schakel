/* Modellen meten en bijschaven: de lessen in volgorde. */
import vakEvalueren from './vak-evalueren.ts';
import vakFinetunen from './vak-finetunen.ts';
import vakZuinigRekenen from './vak-zuinig-rekenen.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vakEvalueren, vakFinetunen, vakZuinigRekenen];
