/**
 * Zelf apparaten maken, Verdieping Microcontroller van binnen (plan verdieping, fase 3, 18 dec 2026): zes kijklessen
 * op Technisch niveau over wat er in de chip van een bordje gebeurt. Ze horen bij het kijkhoofdstuk Hoe het werkt
 * (MAAK_CHAPTER_ID in maken-uitleg-lessen.ts) en staan in MAKEN_DELEN (paths.ts) in het deel 'binnen'.
 * De proefjes staan in src/maken-binnen.ts. Teksten als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import type { Words } from './pc-lessen.ts';


/* ---------------------------------------------------------------- Gegevens voor de proefjes */
/** Welke pinnen staan aan; het goede antwoord is het getal in het uitgangsregister. */
export const PIN_RONDES: { pinnen: number[]; goed: number }[] = [{ pinnen: [0], goed: 1 }, { pinnen: [0, 3], goed: 9 }, { pinnen: [2, 4], goed: 20 }, { pinnen: [1, 2, 3], goed: 14 }];
export const PIN_KEUZES = [1, 4, 9, 14, 20, 24, 30];

/** Een klok van 1 miljoen tikken per seconde; de timer telt tot `tot` en geeft dan een seintje. */
export const TIMER_RONDES: { tot: number; goed: number }[] = [{ tot: 1000, goed: 1000 }, { tot: 500, goed: 2000 }, { tot: 100000, goed: 10 }, { tot: 1000000, goed: 1 }];
export const TIMER_KEUZES = [1, 10, 100, 1000, 2000, 10000];

export const ONDERBREKING_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['De chip zoekt in een vaste tabel op welk stukje programma bij het seintje hoort', 'The chip looks up in a fixed table which piece of program belongs to the signal'], yes: true },
  { what: ['Voor het onderbreken bewaart de chip waar hij was', 'Before interrupting, the chip saves where it was'], yes: true },
  { what: ['In een onderbreking kun je rustig een seconde wachten', 'In an interrupt you can calmly wait for a second'], yes: false },
  { what: ['Een belangrijk seintje kan een minder belangrijk onderbreken', 'An important signal can interrupt a less important one'], yes: true },
  { what: ['Een getal dat de onderbreking verandert, ziet het hoofdprogramma altijd meteen', 'A number the interrupt changes is always seen by the main program at once'], yes: false },
];

export const GEHEUGEN_LABELS: Words[] = [['Flashgeheugen', 'Flash memory'], ['Werkgeheugen', 'Working memory']];
export const GEHEUGEN_RIJEN: { what: Words; right: number }[] = [
  { what: ['De opdrachten van je programma', 'The instructions of your program'], right: 0 },
  { what: ['Een teller die telt hoe vaak je drukte', 'A counter that counts how often you pressed'], right: 1 },
  { what: ['Een vast plaatje van een hartje', 'A fixed picture of a heart'], right: 0 },
  { what: ['Waar de chip terug moet na een functie', 'Where the chip has to go back to after a function'], right: 1 },
  { what: ['Het wifiwachtwoord dat na een herstart nog moet werken', 'The wifi password that must still work after a restart'], right: 0 },
  { what: ['De laatste meting van de temperatuur', 'The latest temperature measurement'], right: 1 },
];

export const OPSTARTEN: Words[] = [
  ['De spanning komt op en de chip wacht tot die stil staat', 'The voltage comes up and the chip waits until it is steady'],
  ['De processor leest het startadres op een vaste plek in het flashgeheugen', 'The processor reads the start address at a fixed place in flash memory'],
  ['De opstartcode zet de klok goed en maakt het werkgeheugen klaar', 'The start-up code sets the clock and prepares the working memory'],
  ['Jouw programma begint bij zijn eerste regel', 'Your program starts at its first line'],
  ['De hoofdlus draait en wacht op knoppen en metingen', 'The main loop runs and waits for buttons and measurements'],
];
export const OPSTARTEN_START = [2, 4, 0, 3, 1];

export const VASTLOPEN_LABELS: Words[] = [['De waakhond start opnieuw', 'The watchdog restarts'], ['De spanningsbewaker grijpt in', 'The voltage guard steps in'], ['De processor meldt een fout', 'The processor reports a fault']];
export const VASTLOPEN_RIJEN: { what: Words; right: number }[] = [
  { what: ['Je programma blijft hangen in een lus die nooit eindigt', 'Your program gets stuck in a loop that never ends'], right: 0 },
  { what: ['De batterij zakt even weg als de motor aangaat', 'The battery dips for a moment when the motor switches on'], right: 1 },
  { what: ['Je programma leest een adres waar geen geheugen zit', 'Your program reads an address where there is no memory'], right: 2 },
  { what: ['Het bordje wacht op een sensor die nooit antwoord geeft', 'The board waits for a sensor that never answers'], right: 0 },
  { what: ['De stapel groeit zo ver dat hij buiten het werkgeheugen komt', 'The stack grows so far that it goes outside the working memory'], right: 2 },
  { what: ['Een zwakke voeding in de kou geeft te weinig spanning', 'A weak power supply in the cold gives too little voltage'], right: 1 },
];

