/* Van prikbord naar echt apparaat: de lessen in volgorde. */
import solderen from './solderen.ts';
import eigenPrintplaat from './eigen-printplaat.ts';
import eenKastje from './een-kastje.ts';
import veiligVoeden from './veilig-voeden.ts';
import vanEenNaarHonderd from './van-een-naar-honderd.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [solderen, eigenPrintplaat, eenKastje, veiligVoeden, vanEenNaarHonderd];
