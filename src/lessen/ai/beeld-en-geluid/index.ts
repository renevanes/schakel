/* Beeld en geluid maken: de lessen in volgorde. */
import vakRuisToevoegenUitgerekend from './vak-ruis-toevoegen-uitgerekend.ts';
import vakVanRuisNaarPlaatje from './vak-van-ruis-naar-plaatje.ts';
import vakBeeldEnTekstKoppelen from './vak-beeld-en-tekst-koppelen.ts';
import vakEenPlaatjeInStukjes from './vak-een-plaatje-in-stukjes.ts';
import vakGeluidAlsPlaatje from './vak-geluid-als-plaatje.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vakRuisToevoegenUitgerekend, vakVanRuisNaarPlaatje, vakBeeldEnTekstKoppelen, vakEenPlaatjeInStukjes, vakGeluidAlsPlaatje];
