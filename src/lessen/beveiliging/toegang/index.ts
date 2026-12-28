/* Inloggen en toegang: de lessen in volgorde. */
import wieBenJeWatMagJe from './wie-ben-je-wat-mag-je.ts';
import ingelogdBlijven from './ingelogd-blijven.ts';
import codesDieSteedsVeranderen from './codes-die-steeds-veranderen.ts';
import rollenEnRechten from './rollen-en-rechten.ts';
import hetAdresboekVanEenOrganisatie from './het-adresboek-van-een-organisatie.ts';
import kerberos from './kerberos.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [wieBenJeWatMagJe, ingelogdBlijven, codesDieSteedsVeranderen, rollenEnRechten, hetAdresboekVanEenOrganisatie, kerberos];
