/* AI in de praktijk bouwen: de lessen in volgorde. */
import vakPraktijkEenModelAanroepen from './vak-praktijk-een-model-aanroepen.ts';
import vakPraktijkOpzoekenVoorJeAntwoordt from './vak-praktijk-opzoeken-voor-je-antwoordt.ts';
import vakPraktijkGereedschapVoorHetModel from './vak-praktijk-gereedschap-voor-het-model.ts';
import vakPraktijkEenAgentInEenLus from './vak-praktijk-een-agent-in-een-lus.ts';
import vakPraktijkMetenOfHetWerkt from './vak-praktijk-meten-of-het-werkt.ts';
import vakPraktijkKostenEnZelfDraaien from './vak-praktijk-kosten-en-zelf-draaien.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vakPraktijkEenModelAanroepen, vakPraktijkOpzoekenVoorJeAntwoordt, vakPraktijkGereedschapVoorHetModel, vakPraktijkEenAgentInEenLus, vakPraktijkMetenOfHetWerkt, vakPraktijkKostenEnZelfDraaien];
