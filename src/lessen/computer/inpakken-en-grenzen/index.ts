/* Inpakken, herstellen en grenzen: de lessen in volgorde. */
import inpakkenZonderVerlies from './inpakken-zonder-verlies.ts';
import foutenZelfHerstellen from './fouten-zelf-herstellen.ts';
import hoeSnelGroeitHetWerk from './hoe-snel-groeit-het-werk.ts';
import eenOpdrachtDieZichzelfAanroept from './een-opdracht-die-zichzelf-aanroept.ts';
import watEenComputerNooitKan from './wat-een-computer-nooit-kan.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [inpakkenZonderVerlies, foutenZelfHerstellen, hoeSnelGroeitHetWerk, eenOpdrachtDieZichzelfAanroept, watEenComputerNooitKan];
