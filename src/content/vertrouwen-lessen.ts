/**
 * Verdieping op alledaags vertrouwen en moderne software:
 * - net-inloggen-zonder-wachtwoord (passkeys en biometrie, in Netwerk en veiligheid)
 * - net-digitaal-bewijzen (digitale handtekening en paspoortchip, in Netwerk en veiligheid)
 * - prog-code-van-anderen (open source, bibliotheken en ketenveiligheid, in Hoe software werkt)
 * Teksten staan als [Nederlands, Engels].
 */
import type { Words } from './pc-lessen.ts';


/** Proefje passkey: houdt een passkey deze aanval tegen? */
export const PASSKEY_SITUATIES: { what: Words; veilig: boolean }[] = [
  { what: ['Een nepsite met een bijna echt webadres vraagt je om in te loggen', 'A fake site with an almost real web address asks you to sign in'], veilig: true },
  { what: ['De databank met inloggegevens van een webwinkel wordt gestolen', 'A web shop’s database of login details is stolen'], veilig: true },
  { what: ['Iemand kijkt over je schouder mee terwijl je met je gezicht ontgrendelt', 'Someone looks over your shoulder while you unlock with your face'], veilig: true },
  { what: ['Je geeft iemand zelf je ontgrendelde telefoon met je schermcode erbij', 'You hand someone your unlocked phone together with your screen code'], veilig: false },
  { what: ['Je keurt op je telefoon een vreemde inlogvraag goed zonder te lezen van welke site die komt', 'You approve a strange login prompt on your phone without reading which site it is from'], veilig: false },
];

/** Proefje digitaal ondertekenen: klopt het digitale bewijs of is er geknoeid? */
export const BEWIJS_CASES: { what: Words; echt: boolean }[] = [
  { what: ['De vingerafdruk van het bestand klopt en de handtekening past bij de open sleutel van de afzender', 'The file’s fingerprint matches and the signature fits the sender’s open key'], echt: true },
  { what: ['Eén bedrag in het contract is later aangepast, waardoor de nieuwe vingerafdruk afwijkt', 'One amount in the contract was changed later, so the new fingerprint differs'], echt: false },
  { what: ['De chip in een paspoort beantwoordt een eenmalige vraag met zijn geheime sleutel', 'The chip in a passport answers a one-time challenge with its secret key'], echt: true },
  { what: ['Een bestand heeft wel een plaatje van een handtekening, maar geen controleerbare sleutel', 'A file has a picture of a signature, yet no checkable key'], echt: false },
  { what: ['De bank-app controleert de digitale handtekening van een betaalopdracht met de sleutel op jouw toestel', 'The banking app checks the digital signature of a payment order with the key on your device'], echt: true },
];

/** Proefje bouwen op code van anderen: helpt deze gewoonte om software veilig te houden? */
export const KETEN_STAPPEN: { what: Words; helpt: boolean }[] = [
  { what: ['Bijhouden welke bibliotheken en versies je app gebruikt', 'Keeping track of which libraries and versions your app uses'], helpt: true },
  { what: ['Beveiligingsupdates van gebruikte bouwstenen snel installeren', 'Installing security updates for used building blocks quickly'], helpt: true },
  { what: ['Een onbekend pakketje met een tikfout in de naam blind toevoegen', 'Blindly adding an unknown package with a typo in its name'], helpt: false },
  { what: ['Oude bouwstenen jarenlang laten staan omdat alles nog lijkt te werken', 'Leaving old building blocks untouched for years because everything still seems to work'], helpt: false },
  { what: ['Liever één kleine, goed onderhouden bibliotheek kiezen dan tien onbekende', 'Preferring one small, well-maintained library over ten unknown ones'], helpt: true },
];

