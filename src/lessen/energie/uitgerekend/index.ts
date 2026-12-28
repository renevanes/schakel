/* Energie uitgerekend: de lessen in volgorde. */
import vakAccuDoorgerekend from './vak-accu-doorgerekend.ts';
import vakVerliesInDeDraad from './vak-verlies-in-de-draad.ts';
import vakEenMotorRegelen from './vak-een-motor-regelen.ts';
import vakZonnepaneelOpZijnBest from './vak-zonnepaneel-op-zijn-best.ts';
import vakUitDeMaat from './vak-uit-de-maat.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vakAccuDoorgerekend, vakVerliesInDeDraad, vakEenMotorRegelen, vakZonnepaneelOpZijnBest, vakUitDeMaat];
