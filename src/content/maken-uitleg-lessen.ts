/**
 * Uitleglessen in het pad Zelf apparaten maken (plan verdieping, fase 1, 18 dec 2026): kijklessen zonder spullen die
 * in de dunne hoofdstukken uitleggen hoe het werkt, vóór je het programmeert. Elke les staat in een hoofdstuk van
 * MAKEN_DELEN (paths.ts, veld uitleg). Het proefje staat in src/maken-uitleg.ts. Teksten als [Nederlands, Engels];
 * levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import { naarKijkles } from '../lessen/les.ts';
import { BINNEN, DATABASE, ECHT_APPARAAT, UITLEG } from '../lessen/maken/index.ts';
import type { PcLesson, Words } from './pc-lessen.ts';

export const MAAK_CHAPTER_ID = 40;
export const MAAK_CHAPTER = {
  key: String(MAAK_CHAPTER_ID),
  title: ['Hoe het werkt', 'How it works'] as Words,
  sub: ['Wat er op een bordje zit en hoe knoppen, sensoren, motoren en wifi werken', 'What is on a board and how buttons, sensors, motors and wifi work'] as Words,
  icon: 'board',
};


/* ---------------------------------------------------------------- Gegevens voor de proefjes */
export const BORDJE_LABELS: Words[] = [['Iets meten of voelen', 'Measuring or sensing something'], ['Iets laten zien of horen', 'Showing or sounding something'], ['Rekenen en onthouden', 'Calculating and remembering'], ['Praten met iets anders', 'Talking to something else']];
export const BORDJE_RIJEN: { what: Words; right: number }[] = [
  { what: ['De versnellingsmeter die voelt hoe je het bordje kantelt', 'The accelerometer that feels how you tilt the board'], right: 0 },
  { what: ['De 25 lampjes op de voorkant', 'The 25 lights on the front'], right: 1 },
  { what: ['De processor in het midden', 'The processor in the middle'], right: 2 },
  { what: ['De radio die berichten naar een ander bordje stuurt', 'The radio that sends messages to another board'], right: 3 },
  { what: ['Het luidsprekertje op de achterkant', 'The small speaker on the back'], right: 1 },
  { what: ['De microfoon die hoort hoe hard het is', 'The microphone that hears how loud it is'], right: 0 },
];

export const DRADEN_RONDES: { rij: number; goed: number }[] = [{ rij: 5, goed: 10 }, { rij: 8, goed: 16 }, { rij: 10, goed: 20 }, { rij: 3, goed: 6 }];
export const DRADEN_KEUZES = [6, 9, 10, 16, 20, 25, 64, 100];

export const KNOP_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Als je drukt, raken twee stukjes metaal elkaar', 'When you press, two pieces of metal touch'], yes: true },
  { what: ['Een pin waar niets aan hangt, leest altijd netjes een 0', 'A pin with nothing connected always reads a neat 0'], yes: false },
  { what: ['Een stroomrem naar de plus houdt een losse pin op 1', 'A brake to the plus keeps a loose pin at 1'], yes: true },
  { what: ['Eén druk kan voor de chip als tien drukken lijken', 'One press can look like ten presses to the chip'], yes: true },
  { what: ['Even wachten na een druk maakt het bordje kapot', 'Waiting a moment after a press breaks the board'], yes: false },
];

export const ONDERBREKEN: Words[] = [
  ['Je drukt op knop A', 'You press button A'],
  ['De spanning op de pin valt naar 0', 'The voltage on the pin drops to 0'],
  ['De chip onderbreekt wat hij aan het doen was', 'The chip interrupts what it was doing'],
  ['Het stukje programma bij knop A draait', 'The piece of program for button A runs'],
  ['De chip gaat verder waar hij was', 'The chip continues where it was'],
];
export const ONDERBREKEN_START = [3, 0, 4, 2, 1];

export const ADC_RONDES: { volt: string; goed: number }[] = [{ volt: '0', goed: 0 }, { volt: '3,3', goed: 1023 }, { volt: '1,65', goed: 512 }, { volt: '0,8', goed: 248 }];
export const ADC_KEUZES = [0, 33, 248, 330, 512, 1023];

export const LICHT_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Een lampje kan ook een heel klein beetje licht meten', 'A light can also measure a tiny bit of light'], yes: true },
  { what: ['Het bordje meet licht met een aparte camera', 'The board measures light with a separate camera'], yes: false },
  { what: ['Meer licht laat de lading sneller weglekken', 'More light makes the charge leak away faster'], yes: true },
  { what: ['Tijdens het meten kunnen de lampjes niets laten zien', 'While measuring, the lights cannot show anything'], yes: true },
  { what: ['Het bordje meet zo precies hoeveel lux het is', 'The board measures exactly how many lux it is this way'], yes: false },
];

export const STROOM_LABELS: Words[] = [['Direct aan de pin', 'Straight on the pin'], ['Via een schakelmodule', 'Through a switch module'], ['Nooit zelf aansluiten', 'Never connect yourself']];
export const STROOM_RIJEN: { what: Words; right: number }[] = [
  { what: ['Een lampje met een stroomrem ervoor', 'A light with a brake in front of it'], right: 0 },
  { what: ['Een ventilatortje van 6 volt', 'A small 6-volt fan'], right: 1 },
  { what: ['Een pompje voor water', 'A small water pump'], right: 1 },
  { what: ['Een lamp in het stopcontact', 'A lamp in the wall socket'], right: 2 },
  { what: ['Een piëzozoemer die piept', 'A piezo buzzer that beeps'], right: 0 },
];

export const SERVO_RONDES: { ms: string; goed: number }[] = [{ ms: '1,5', goed: 90 }, { ms: '1', goed: 0 }, { ms: '2', goed: 180 }, { ms: '1,25', goed: 45 }];
export const SERVO_KEUZES = [0, 45, 90, 135, 180];

export const ECHO_KEUZES: Words[] = [['10 centimeter', '10 centimetres'], ['17 centimeter', '17 centimetres'], ['34 centimeter', '34 centimetres'], ['Ruim 1 meter', 'Just over 1 metre'], ['3 meter', '3 metres']];
export const ECHO_RONDES: { ms: string; goed: number }[] = [{ ms: '1', goed: 1 }, { ms: '2', goed: 2 }, { ms: '6', goed: 3 }, { ms: '0,6', goed: 0 }];

export const LIJN_KEUZES: Words[] = [['Rechtdoor', 'Straight on'], ['Naar links sturen', 'Steer left'], ['Naar rechts sturen', 'Steer right'], ['Stoppen en zoeken', 'Stop and search']];
export const LIJN_RONDES: { vraag: Words; goed: number }[] = [
  { vraag: ['Links ziet zwart, rechts ziet zwart.', 'Left sees black, right sees black.'], goed: 0 },
  { vraag: ['Links ziet zwart, rechts ziet wit.', 'Left sees black, right sees white.'], goed: 1 },
  { vraag: ['Links ziet wit, rechts ziet zwart.', 'Left sees white, right sees black.'], goed: 2 },
  { vraag: ['Links ziet wit, rechts ziet wit.', 'Left sees white, right sees white.'], goed: 3 },
];

export const BITS_RONDES: { bits: number; goed: number }[] = [{ bits: 8, goed: 256 }, { bits: 10, goed: 1024 }, { bits: 12, goed: 4096 }, { bits: 4, goed: 16 }];
export const BITS_KEUZES = [16, 80, 100, 256, 1024, 1200, 4096];

export const WEB: Words[] = [
  ['Het bordje meldt zich bij de router van je wifi', 'The board signs in to your wifi router'],
  ['De router geeft het bordje een adres in huis', 'The router gives the board an address in the house'],
  ['Je telefoon opent dat adres in de browser', 'Your phone opens that address in the browser'],
  ['Het bordje stuurt een pagina met een knop terug', 'The board sends back a page with a button'],
  ['Je tikt op de knop en het bordje zet de lamp aan', 'You tap the button and the board switches the lamp on'],
];
export const WEB_START = [2, 4, 0, 3, 1];


export const MAAK_LESSONS: PcLesson[] = [...UITLEG, ...BINNEN, ...ECHT_APPARAAT, ...DATABASE].map(naarKijkles);
