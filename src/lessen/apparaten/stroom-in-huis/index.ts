/* Stroom in huis: de lessen in volgorde. */
import wattEnKilowattuur from './watt-en-kilowattuur';
import stroomUitHetStopcontact from './stroom-uit-het-stopcontact';
import veiligMetStroomThuis from './veilig-met-stroom-thuis';
import transformatorEnOplader from './transformator-en-oplader';
import type { Les } from '../../les';

export const LESSEN: Les[] = [wattEnKilowattuur, stroomUitHetStopcontact, veiligMetStroomThuis, transformatorEnOplader];
