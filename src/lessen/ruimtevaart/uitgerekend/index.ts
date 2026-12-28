/* Ruimtevaart uitgerekend: de lessen in volgorde. */
import hetSnelheidsbudget from './het-snelheidsbudget.ts';
import banenUitrekenen from './banen-uitrekenen.ts';
import deOverstapNaarMars from './de-overstap-naar-mars.ts';
import eenZwakSignaal from './een-zwak-signaal.ts';
import stroomVerVanDeZon from './stroom-ver-van-de-zon.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [hetSnelheidsbudget, banenUitrekenen, deOverstapNaarMars, eenZwakSignaal, stroomVerVanDeZon];
