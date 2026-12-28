/* Veilig online: de lessen in volgorde. */
import wachtwoorden from './wachtwoorden.ts';
import versleutelen from './versleutelen.ts';
import echtOfNep from './echt-of-nep.ts';
import wachtwoordkluis from './wachtwoordkluis.ts';
import accountTerug from './account-terug.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [wachtwoorden, versleutelen, echtOfNep, wachtwoordkluis, accountTerug];
