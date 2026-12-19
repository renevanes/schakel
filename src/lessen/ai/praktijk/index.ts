/* AI in de praktijk bouwen: de lessen in volgorde. */
import vakPraktijkEenModelAanroepen from './vak-praktijk-een-model-aanroepen';
import vakPraktijkOpzoekenVoorJeAntwoordt from './vak-praktijk-opzoeken-voor-je-antwoordt';
import vakPraktijkGereedschapVoorHetModel from './vak-praktijk-gereedschap-voor-het-model';
import vakPraktijkEenAgentInEenLus from './vak-praktijk-een-agent-in-een-lus';
import vakPraktijkMetenOfHetWerkt from './vak-praktijk-meten-of-het-werkt';
import vakPraktijkKostenEnZelfDraaien from './vak-praktijk-kosten-en-zelf-draaien';
import type { Les } from '../../les';

export const LESSEN: Les[] = [vakPraktijkEenModelAanroepen, vakPraktijkOpzoekenVoorJeAntwoordt, vakPraktijkGereedschapVoorHetModel, vakPraktijkEenAgentInEenLus, vakPraktijkMetenOfHetWerkt, vakPraktijkKostenEnZelfDraaien];
