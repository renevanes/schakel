/* De codelessen in volgorde. */
import halloPico from './hallo-pico.ts';
import lampjeOpHetPrikbord from './lampje-op-het-prikbord.ts';
import stoplichtPico from './stoplicht-pico.ts';
import knopEnLampje from './knop-en-lampje.ts';
import tellerInDeShell from './teller-in-de-shell.ts';
import lichtmeterPico from './lichtmeter-pico.ts';
import nachtlampjePico from './nachtlampje-pico.ts';
import type { CodeLes } from '../../codeles.ts';

export const LESSEN: CodeLes[] = [halloPico, lampjeOpHetPrikbord, stoplichtPico, knopEnLampje, tellerInDeShell, lichtmeterPico, nachtlampjePico];
