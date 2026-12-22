/* Van prikbord naar echt apparaat: de lessen in volgorde. */
import solderen from './solderen';
import eigenPrintplaat from './eigen-printplaat';
import eenKastje from './een-kastje';
import veiligVoeden from './veilig-voeden';
import vanEenNaarHonderd from './van-een-naar-honderd';
import type { Les } from '../../les';

export const LESSEN: Les[] = [solderen, eigenPrintplaat, eenKastje, veiligVoeden, vanEenNaarHonderd];
