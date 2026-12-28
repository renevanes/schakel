/* Je apparaten beschermen: de lessen in volgorde. */
import firewall from './firewall.ts';
import wifiVeilig from './wifi-veilig.ts';
import updates from './updates.ts';
import teVeelInEenVakje from './te-veel-in-een-vakje.ts';
import gijzelsoftware from './gijzelsoftware.ts';
import aiOmDeTuin from './ai-om-de-tuin.ts';
import inloggenZonderWachtwoord from './inloggen-zonder-wachtwoord.ts';
import digitaalBewijzen from './digitaal-bewijzen.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [firewall, wifiVeilig, updates, teVeelInEenVakje, gijzelsoftware, aiOmDeTuin, inloggenZonderWachtwoord, digitaalBewijzen];
