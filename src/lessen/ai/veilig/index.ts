/* Veilig en uitgelijnd: de lessen in volgorde. */
import vakLerenVanVoorkeuren from './vak-leren-van-voorkeuren';
import vakTeVerBijgeschaafd from './vak-te-ver-bijgeschaafd';
import vakRegelsEnWeigeren from './vak-regels-en-weigeren';
import vakAanvallenEnVerdedigen from './vak-aanvallen-en-verdedigen';
import vakInHetModelKijken from './vak-in-het-model-kijken';
import type { Les } from '../../les';

export const LESSEN: Les[] = [vakLerenVanVoorkeuren, vakTeVerBijgeschaafd, vakRegelsEnWeigeren, vakAanvallenEnVerdedigen, vakInHetModelKijken];
