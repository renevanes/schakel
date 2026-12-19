/* Je apparaten beschermen: de lessen in volgorde. */
import firewall from './firewall';
import wifiVeilig from './wifi-veilig';
import updates from './updates';
import teVeelInEenVakje from './te-veel-in-een-vakje';
import gijzelsoftware from './gijzelsoftware';
import aiOmDeTuin from './ai-om-de-tuin';
import inloggenZonderWachtwoord from './inloggen-zonder-wachtwoord';
import digitaalBewijzen from './digitaal-bewijzen';
import type { Les } from '../../les';

export const LESSEN: Les[] = [firewall, wifiVeilig, updates, teVeelInEenVakje, gijzelsoftware, aiOmDeTuin, inloggenZonderWachtwoord, digitaalBewijzen];
