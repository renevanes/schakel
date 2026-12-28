/* Stroom in huis: de lessen in volgorde. */
import wattEnKilowattuur from './watt-en-kilowattuur.ts';
import stroomUitHetStopcontact from './stroom-uit-het-stopcontact.ts';
import veiligMetStroomThuis from './veilig-met-stroom-thuis.ts';
import transformatorEnOplader from './transformator-en-oplader.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [wattEnKilowattuur, stroomUitHetStopcontact, veiligMetStroomThuis, transformatorEnOplader];
