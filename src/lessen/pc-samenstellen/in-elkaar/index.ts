/* In elkaar zetten en aanzetten: de lessen in volgorde. */
import veiligBeginnen from './veilig-beginnen.ts';
import processorEnKoeler from './processor-en-koeler.ts';
import geheugenEnSsd from './geheugen-en-ssd.ts';
import schijfStickEnSchijfje from './schijf-stick-en-schijfje.ts';
import allesInDeKast from './alles-in-de-kast.ts';
import deEersteKeerAan from './de-eerste-keer-aan.ts';
import besturingssysteemErop from './besturingssysteem-erop.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [veiligBeginnen, processorEnKoeler, geheugenEnSsd, schijfStickEnSchijfje, allesInDeKast, deEersteKeerAan, besturingssysteemErop];
