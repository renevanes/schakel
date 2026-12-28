/* Van moederbord tot opstarten: de lessen in volgorde. */
import moederbord from './moederbord.ts';
import voedingEnWarmte from './voeding-en-warmte.ts';
import schermEnVideokaart from './scherm-en-videokaart.ts';
import opstarten from './opstarten.ts';
import samenstellen from './samenstellen.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [moederbord, voedingEnWarmte, schermEnVideokaart, opstarten, samenstellen];
