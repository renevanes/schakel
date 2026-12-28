/* Veilig en uitgelijnd: de lessen in volgorde. */
import vakLerenVanVoorkeuren from './vak-leren-van-voorkeuren.ts';
import vakTeVerBijgeschaafd from './vak-te-ver-bijgeschaafd.ts';
import vakRegelsEnWeigeren from './vak-regels-en-weigeren.ts';
import vakAanvallenEnVerdedigen from './vak-aanvallen-en-verdedigen.ts';
import vakInHetModelKijken from './vak-in-het-model-kijken.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vakLerenVanVoorkeuren, vakTeVerBijgeschaafd, vakRegelsEnWeigeren, vakAanvallenEnVerdedigen, vakInHetModelKijken];
