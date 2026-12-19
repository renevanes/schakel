/* Ruimtevaart uitgerekend: de lessen in volgorde. */
import hetSnelheidsbudget from './het-snelheidsbudget';
import banenUitrekenen from './banen-uitrekenen';
import deOverstapNaarMars from './de-overstap-naar-mars';
import eenZwakSignaal from './een-zwak-signaal';
import stroomVerVanDeZon from './stroom-ver-van-de-zon';
import type { Les } from '../../les';

export const LESSEN: Les[] = [hetSnelheidsbudget, banenUitrekenen, deOverstapNaarMars, eenZwakSignaal, stroomVerVanDeZon];
