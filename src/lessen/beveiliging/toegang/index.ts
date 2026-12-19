/* Inloggen en toegang: de lessen in volgorde. */
import wieBenJeWatMagJe from './wie-ben-je-wat-mag-je';
import ingelogdBlijven from './ingelogd-blijven';
import codesDieSteedsVeranderen from './codes-die-steeds-veranderen';
import rollenEnRechten from './rollen-en-rechten';
import hetAdresboekVanEenOrganisatie from './het-adresboek-van-een-organisatie';
import kerberos from './kerberos';
import type { Les } from '../../les';

export const LESSEN: Les[] = [wieBenJeWatMagJe, ingelogdBlijven, codesDieSteedsVeranderen, rollenEnRechten, hetAdresboekVanEenOrganisatie, kerberos];
