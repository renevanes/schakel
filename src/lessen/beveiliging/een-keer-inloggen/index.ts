/* Eén keer inloggen: de lessen in volgorde. */
import eenKeerInloggenVoorAlles from './een-keer-inloggen-voor-alles.ts';
import samlStapVoorStap from './saml-stap-voor-stap.ts';
import eenSamlBeweringLezen from './een-saml-bewering-lezen.ts';
import oauthToestemmingZonderWachtwoord from './oauth-toestemming-zonder-wachtwoord.ts';
import inloggenMetGoogleOfApple from './inloggen-met-google-of-apple.ts';
import eenWebtokenOntleden from './een-webtoken-ontleden.ts';
import komenWisselenEnGaan from './komen-wisselen-en-gaan.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [eenKeerInloggenVoorAlles, samlStapVoorStap, eenSamlBeweringLezen, oauthToestemmingZonderWachtwoord, inloggenMetGoogleOfApple, eenWebtokenOntleden, komenWisselenEnGaan];
