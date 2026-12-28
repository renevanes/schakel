/* Van kralen tot relais: de lessen in volgorde. */
import kralenEnTandwielen from './kralen-en-tandwielen.ts';
import gaatjesDieSturen from './gaatjes-die-sturen.ts';
import waarEnNietWaar from './waar-en-niet-waar.ts';
import magnetischeTrommel from './magnetische-trommel.ts';
import klikkendeRelais from './klikkende-relais.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [kralenEnTandwielen, gaatjesDieSturen, waarEnNietWaar, magnetischeTrommel, klikkendeRelais];
