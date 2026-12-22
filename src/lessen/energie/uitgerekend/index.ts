/* Energie uitgerekend: de lessen in volgorde. */
import vakAccuDoorgerekend from './vak-accu-doorgerekend';
import vakVerliesInDeDraad from './vak-verlies-in-de-draad';
import vakEenMotorRegelen from './vak-een-motor-regelen';
import vakZonnepaneelOpZijnBest from './vak-zonnepaneel-op-zijn-best';
import vakUitDeMaat from './vak-uit-de-maat';
import type { Les } from '../../les';

export const LESSEN: Les[] = [vakAccuDoorgerekend, vakVerliesInDeDraad, vakEenMotorRegelen, vakZonnepaneelOpZijnBest, vakUitDeMaat];
