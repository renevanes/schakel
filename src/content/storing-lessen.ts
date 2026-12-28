/**
 * Pc samenstellen, Verdieping Instellen en storingen zoeken (11-5, plan verdieping fase 3, 18 dec 2026): het BIOS instellen,
 * stuurprogramma's, een pc die niet start, vastlopers en een pc die traag, warm of luid is. Zonder winkels of prijzen.
 * De lessen zelf staan in src/lessen/pc-samenstellen/; de proefjes staan in pcb-storing.ts, de tekeningen in lesson-art-storing.ts.
 */
import type { Words } from './pc-lessen.ts';

/* ---------- De gegevens van de proefjes ---------- */
export const BIOS_LABELS: Words[] = [['Opstartvolgorde', 'Boot order'], ['Geheugenprofiel', 'Memory profile'], ['Ventilatoren', 'Fans'], ['Veilig opstarten', 'Secure boot']];
export const BIOS_RIJEN: { what: Words; right: number }[] = [
  { what: ['Eén keer opstarten van een USB-stick om te installeren', 'Starting once from a USB stick to install'], right: 0 },
  { what: ['Het geheugen op de snelheid van de doos laten lopen', 'Letting the memory run at the speed on the box'], right: 1 },
  { what: ['De pc stiller maken als hij weinig te doen heeft', 'Making the PC quieter when it has little to do'], right: 2 },
  { what: ['Alleen software met een geldige handtekening laten starten', 'Only letting software with a valid signature start'], right: 3 },
  { what: ['De nieuwe SSD bovenaan zetten', 'Putting the new SSD at the top'], right: 0 },
  { what: ['De ventilator pas harder laten draaien boven 60 graden', 'Only letting the fan spin faster above 60 degrees'], right: 2 },
];

export const STUUR_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Zonder stuurprogramma doet een videokaart maar een deel van wat hij kan', 'Without a device driver a graphics card only does part of what it can'], yes: true },
  { what: ['Haal stuurprogramma’s het liefst van de site van de maker of via de updates van je systeem', 'Preferably get device drivers from the maker’s site or through your system’s updates'], yes: true },
  { what: ['Een programma dat belooft al je stuurprogramma’s te verbeteren, is altijd veilig', 'A program that promises to improve all your device drivers is always safe'], yes: false },
  { what: ['Na een nieuwe versie die problemen geeft, kun je terug naar de vorige', 'After a new version that causes problems, you can go back to the previous one'], yes: true },
  { what: ['Elk onderdeel heeft hetzelfde stuurprogramma nodig', 'Every part needs the same device driver'], yes: false },
];

export const START_STAPPEN: Words[] = [
  ['Kijk of de stekker erin zit en de schakelaar op de voeding aan staat', 'Check that the plug is in and the switch on the power supply is on'],
  ['Kijk welk lampje op het moederbord blijft branden', 'See which light on the motherboard stays on'],
  ['Haal alles los wat niet nodig is om te starten', 'Disconnect everything that is not needed to start'],
  ['Start met alleen processor, koeler, één geheugenlatje en beeld', 'Start with only processor, cooler, one memory stick and picture'],
  ['Zet de onderdelen één voor één terug en start telkens opnieuw', 'Put the parts back one by one and restart each time'],
];
export const START_START = [3, 0, 4, 2, 1];

export const VAST_LABELS: Words[] = [['Te warm', 'Too hot'], ['Geheugen', 'Memory'], ['Voeding', 'Power supply'], ['Stuurprogramma', 'Device driver']];
export const VAST_RIJEN: { what: Words; right: number }[] = [
  { what: ['Na tien minuten spelen wordt hij traag en razen de ventilatoren', 'After ten minutes of gaming it gets slow and the fans roar'], right: 0 },
  { what: ['Een geheugentest van een nacht vindt fouten', 'An overnight memory test finds errors'], right: 1 },
  { what: ['Hij valt uit zodra de videokaart vol aan de slag gaat, terwijl alles koel is', 'It switches off as soon as the graphics card gets to work fully, while everything is cool'], right: 2 },
  { what: ['Hij loopt vast sinds de nieuwe versie van de videokaartsoftware', 'It freezes since the new version of the graphics card software'], right: 3 },
  { what: ['Grote bestanden raken soms beschadigd bij kopiëren', 'Large files sometimes get damaged when copying'], right: 1 },
  { what: ['De processor staat op 100 graden', 'The processor is at 100 degrees'], right: 0 },
];

export const TRAAG_KEUZES: Words[] = [['Meer werkgeheugen', 'More working memory'], ['Een SSD in plaats van een harde schijf', 'An SSD instead of a hard disk'], ['De koeler schoonmaken', 'Cleaning the cooler'], ['Programma’s bij het opstarten uitzetten', 'Switching off programs at start-up']];
export const TRAAG_RONDES: { wat: Words; goed: number }[] = [
  { wat: ['Taakbeheer: geheugen 97 procent vol, de schijf werkt de hele tijd', 'Task Manager: memory 97 percent full, the disk works all the time'], goed: 0 },
  { wat: ['Opstarten duurt 3 minuten; de schijf staat op 100 procent en het is een harde schijf', 'Starting takes 3 minutes; the disk is at 100 percent and it is a hard disk'], goed: 1 },
  { wat: ['De processor zakt bij zwaar werk terug in snelheid en staat op 99 graden', 'The processor drops in speed under heavy work and is at 99 degrees'], goed: 2 },
  { wat: ['Na het aanzetten starten twaalf programma’s mee die je nooit gebruikt', 'After switching on, twelve programs you never use start along'], goed: 3 },
];

/* ---------- De lessen ---------- */
export const STORING_PART_FIRST = 'pcb-het-bios-instellen';
