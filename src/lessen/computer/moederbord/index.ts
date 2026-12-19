/* Van moederbord tot opstarten: de lessen in volgorde. */
import moederbord from './moederbord';
import voedingEnWarmte from './voeding-en-warmte';
import schermEnVideokaart from './scherm-en-videokaart';
import opstarten from './opstarten';
import samenstellen from './samenstellen';
import type { Les } from '../../les';

export const LESSEN: Les[] = [moederbord, voedingEnWarmte, schermEnVideokaart, opstarten, samenstellen];
