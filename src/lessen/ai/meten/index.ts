/* Modellen meten en bijschaven: de lessen in volgorde. */
import vakEvalueren from './vak-evalueren';
import vakFinetunen from './vak-finetunen';
import vakZuinigRekenen from './vak-zuinig-rekenen';
import type { Les } from '../../les';

export const LESSEN: Les[] = [vakEvalueren, vakFinetunen, vakZuinigRekenen];
