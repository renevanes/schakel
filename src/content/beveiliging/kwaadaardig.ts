/** Kwaadaardige software (beveiliging 35-8): de gegevens voor de proefjes. */
import type { Words } from '../pc-lessen.ts';

/** Virus, worm en trojaans paard: welke soort past bij de beschrijving? */
export const KWAAD_SOORTEN: Words[] = [['Virus', 'Virus'], ['Computerworm', 'Computer worm'], ['Trojaans paard', 'Trojan horse'], ['Spionagesoftware', 'Spyware']];
export const KWAAD_SOORT_RIJEN: { what: Words; right: number }[] = [
  { what: ['Zit in een document en draait pas als iemand het opent', 'Sits in a document and only runs when someone opens it'], right: 0 },
  { what: ['Zoekt ’s nachts zelf computers met een lek en kruipt erin', 'Searches by itself at night for computers with a hole and crawls in'], right: 1 },
  { what: ['Een gratis app die je telefoon sneller zou maken', 'A free app that would make your phone faster'], right: 2 },
  { what: ['Onthoudt stil alles wat je typt en stuurt het door', 'Quietly remembers everything you type and sends it on'], right: 3 },
  { what: ['Een gekraakt spel dat je zelf installeert', 'A cracked game that you install yourself'], right: 2 },
  { what: ['Verspreidt zich over het netwerk zonder dat iemand iets aanklikt', 'Spreads over the network without anyone clicking anything'], right: 1 },
];

/** Hoe het binnenkomt: veilig of gevaarlijk? */
export const KWAAD_WEGEN: { what: Words; yes: boolean }[] = [
  { what: ['Een app uit de officiële app-winkel, met veel gebruikers', 'An app from the official app store, with many users'], yes: true },
  { what: ['Een bijlage factuur.pdf.exe van een onbekende afzender', 'An attachment invoice.pdf.exe from an unknown sender'], yes: false },
  { what: ['Een gevonden USB-stick met het label Salarissen', 'A found USB stick labelled Salaries'], yes: false },
  { what: ['Een update die je computer zelf aanbiedt via de instellingen', 'An update your computer offers itself through the settings'], yes: true },
  { what: ['Een gratis versie van een duur programma op een downloadsite', 'A free version of an expensive program on a download site'], yes: false },
  { what: ['Een computer die al maanden geen update kreeg, aan internet', 'A computer that has not had an update for months, on the internet'], yes: false },
];

/** Hoe een virusscanner werkt: welke manier vangt het? */
export const KWAAD_MANIEREN: Words[] = [['Vingerafdruk', 'Fingerprint'], ['Gedrag', 'Behaviour'], ['Bekendheid in de cloud', 'Reputation in the cloud']];
export const KWAAD_SCANNER_RIJEN: { what: Words; right: number }[] = [
  { what: ['Een bekend virus van vorig jaar, precies hetzelfde bestand', 'A known virus from last year, exactly the same file'], right: 0 },
  { what: ['Een nieuw programma dat in een minuut duizend bestanden versleutelt', 'A new program that encrypts a thousand files in a minute'], right: 1 },
  { what: ['Een download die niemand ooit eerder zag, zonder handtekening', 'A download nobody has ever seen before, without a signature'], right: 2 },
  { what: ['Een programma dat je wachtwoorden uit de browser leest', 'A program that reads your passwords from the browser'], right: 1 },
  { what: ['Een kopie van een trojaans paard dat al op de lijst staat', 'A copy of a trojan horse that is already on the list'], right: 0 },
];

/** Een leger van apparaten: aantal apparaten keer verkeer per apparaat, in gigabit per seconde. */
export const BOTNET_RONDES: { apparaten: number; mbit: number }[] = [
  { apparaten: 10000, mbit: 10 },
  { apparaten: 30000, mbit: 10 },
  { apparaten: 5000, mbit: 100 },
  { apparaten: 100000, mbit: 10 },
];
export const BOTNET_KEUZES = [100, 300, 500, 1000, 3000];
/** 1000 megabit is 1 gigabit. */
export const botnetGbit = (i: number): number => (BOTNET_RONDES[i].apparaten * BOTNET_RONDES[i].mbit) / 1000;
