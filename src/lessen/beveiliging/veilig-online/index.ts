/* Veilig online: de lessen in volgorde. */
import wachtwoorden from './wachtwoorden';
import versleutelen from './versleutelen';
import echtOfNep from './echt-of-nep';
import wachtwoordkluis from './wachtwoordkluis';
import accountTerug from './account-terug';
import type { Les } from '../../les';

export const LESSEN: Les[] = [wachtwoorden, versleutelen, echtOfNep, wachtwoordkluis, accountTerug];
