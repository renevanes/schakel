/* De wiskunde onder AI: de lessen in volgorde. */
import vakRekenenMetRijenEnTabellen from './vak-rekenen-met-rijen-en-tabellen.ts';
import vakHellingEnLeren from './vak-helling-en-leren.ts';
import vakKansenEnVerlies from './vak-kansen-en-verlies.ts';
import vakTerugrekenenDoorLagen from './vak-terugrekenen-door-lagen.ts';
import vakFiltersUitgerekend from './vak-filters-uitgerekend.ts';
import vakAandachtUitgerekend from './vak-aandacht-uitgerekend.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vakRekenenMetRijenEnTabellen, vakHellingEnLeren, vakKansenEnVerlies, vakTerugrekenenDoorLagen, vakFiltersUitgerekend, vakAandachtUitgerekend];
