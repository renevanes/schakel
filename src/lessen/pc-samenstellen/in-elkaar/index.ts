/* In elkaar zetten en aanzetten: de lessen in volgorde. */
import veiligBeginnen from './veilig-beginnen';
import processorEnKoeler from './processor-en-koeler';
import geheugenEnSsd from './geheugen-en-ssd';
import schijfStickEnSchijfje from './schijf-stick-en-schijfje';
import allesInDeKast from './alles-in-de-kast';
import deEersteKeerAan from './de-eerste-keer-aan';
import besturingssysteemErop from './besturingssysteem-erop';
import type { Les } from '../../les';

export const LESSEN: Les[] = [veiligBeginnen, processorEnKoeler, geheugenEnSsd, schijfStickEnSchijfje, allesInDeKast, deEersteKeerAan, besturingssysteemErop];
