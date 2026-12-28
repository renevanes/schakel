/**
 * Pad Beveiliging, hoofdstuk Jezelf beschermen: vijf lessen uit het plan verdieping (18 dec 2026).
 * Twee in Veilig online (een wachtwoordkluis, je account terugkrijgen) en drie in Aanvallen van dichtbij op Technisch niveau
 * (inbreken met toestemming, een aanval afhandelen, verdachte software veilig bekijken).
 * De lessen horen bij NET_LESSONS (zelfde lesscherm en proefjes in netwerk.ts); VEILIG_SLUGS zet ze in het pad Beveiliging.
 */
import type { Words } from '../pc-lessen.ts';

/* ---------- De gegevens van de proefjes ---------- */
/** Goed idee of niet, bij een wachtwoordkluis. */
export const KLUIS_KEUZES: { what: Words; yes: boolean }[] = [
  { what: ['Eén lange zin als hoofdwachtwoord, die je nergens anders gebruikt', 'One long sentence as master password, used nowhere else'], yes: true },
  { what: ['Overal hetzelfde wachtwoord, met steeds een ander cijfer erachter', 'The same password everywhere, with a different digit at the end'], yes: false },
  { what: ['De kluis voor elke site een lang, willekeurig wachtwoord laten maken', 'Letting the safe make a long, random password for every site'], yes: true },
  { what: ['Het hoofdwachtwoord in een notitie op je telefoon zetten', 'Putting the master password in a note on your phone'], yes: false },
  { what: ['Een herstelcode op papier thuis bewaren', 'Keeping a recovery code on paper at home'], yes: true },
  { what: ['Zelf je wachtwoord plakken als de kluis het op een site niet invult', 'Pasting your password yourself when the safe does not fill it in on a site'], yes: false },
];
/** De stappen om een overgenomen account terug te krijgen, in de goede volgorde. */
export const HERSTEL_STAPPEN: Words[] = [
  ['Ga zelf naar de echte site of app, niet via een link', 'Go to the real site or app yourself, not through a link'],
  ['Gebruik Wachtwoord vergeten of het herstelformulier', 'Use Forgot password or the recovery form'],
  ['Kies een nieuw, lang wachtwoord', 'Choose a new, long password'],
  ['Log alle andere apparaten uit', 'Log out all other devices'],
  ['Kijk herstel-e-mail, telefoonnummer en doorstuurregels na', 'Check recovery email, phone number and forwarding rules'],
  ['Waarschuw je contacten voor nepberichten', 'Warn your contacts about fake messages'],
];
export const HERSTEL_START = [3, 0, 5, 2, 4, 1];
/** Mag het wel of niet, bij inbreken om te testen? */
export const PENTEST_KEUZES: { what: Words; yes: boolean }[] = [
  { what: ['De website van een klant testen met een getekende opdracht en vaste dagen', 'Testing a client’s website with a signed assignment and fixed days'], yes: true },
  { what: ['Even kijken of je de wifi van de buren kunt kraken', 'Just checking whether you can crack the neighbours’ wifi'], yes: false },
  { what: ['Alleen de systemen testen die in de afspraak staan', 'Only testing the systems that are in the agreement'], yes: true },
  { what: ['Alle klantgegevens kopiëren om te bewijzen dat het lek echt is', 'Copying all customer data to prove the hole is real'], yes: false },
  { what: ['Een gevonden lek melden bij de eigenaar en wachten tot het dicht is', 'Reporting a hole you found to the owner and waiting until it is closed'], yes: true },
  { what: ['Een gevonden lek verkopen aan wie het meest betaalt', 'Selling a hole you found to whoever pays most'], yes: false },
];
/** De stappen bij een aanval, in de goede volgorde. */
export const INCIDENT_STAPPEN: Words[] = [
  ['Voorbereiden en oefenen', 'Prepare and practise'],
  ['Ontdekken wat er gebeurt', 'Find out what is happening'],
  ['Indammen, zodat het niet verder gaat', 'Contain it, so it goes no further'],
  ['Opruimen: de aanvaller eruit', 'Clean up: the attacker out'],
  ['Herstellen vanaf een schone kopie', 'Restore from a clean copy'],
  ['Terugkijken en verbeteren', 'Look back and improve'],
];
export const INCIDENT_START = [2, 5, 0, 3, 1, 4];
/** Veilig of gevaarlijk, bij een verdacht bestand. */
export const ZANDBAK_KEUZES: { what: Words; yes: boolean }[] = [
  { what: ['De vingerafdruk van het bestand opzoeken in een lijst met bekende aanvallen', 'Looking up the file’s fingerprint in a list of known attacks'], yes: true },
  { what: ['Het bestand op je eigen werklaptop openen om te zien wat het doet', 'Opening the file on your own work laptop to see what it does'], yes: false },
  { what: ['Het laten draaien in een afgesloten testcomputer zonder echte gegevens', 'Running it in a sealed-off test computer without real data'], yes: true },
  { what: ['Een bijlage met klantgegevens uploaden naar een openbare scandienst', 'Uploading an attachment with customer data to a public scanning service'], yes: false },
  { what: ['Kijken welke adressen het programma probeert te bereiken', 'Watching which addresses the program tries to reach'], yes: true },
  { what: ['Het bestand doorsturen naar collega’s met de vraag of zij het kennen', 'Forwarding the file to colleagues asking if they know it'], yes: false },
];

