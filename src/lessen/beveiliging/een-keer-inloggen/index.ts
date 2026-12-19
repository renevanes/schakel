/* Eén keer inloggen: de lessen in volgorde. */
import eenKeerInloggenVoorAlles from './een-keer-inloggen-voor-alles';
import samlStapVoorStap from './saml-stap-voor-stap';
import eenSamlBeweringLezen from './een-saml-bewering-lezen';
import oauthToestemmingZonderWachtwoord from './oauth-toestemming-zonder-wachtwoord';
import inloggenMetGoogleOfApple from './inloggen-met-google-of-apple';
import eenWebtokenOntleden from './een-webtoken-ontleden';
import komenWisselenEnGaan from './komen-wisselen-en-gaan';
import type { Les } from '../../les';

export const LESSEN: Les[] = [eenKeerInloggenVoorAlles, samlStapVoorStap, eenSamlBeweringLezen, oauthToestemmingZonderWachtwoord, inloggenMetGoogleOfApple, eenWebtokenOntleden, komenWisselenEnGaan];
