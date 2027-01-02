/**
 * Pc samenstellen: een praktische route om zelf een echte pc in elkaar te zetten, voor iedereen die dat wil leren.
 * Elf kijklessen met uitleg, een proefje op het scherm en vragen. Zonder winkels of prijzen: het gaat om soorten en passen.
 * Teksten staan als [Nederlands, Engels], net als in pc-lessen.ts.
 */
import type { PcLesson, Words } from './pc-lessen.ts';
import { PCB_LESSEN } from '../lessen/pc-samenstellen/index.ts';
import { naarKijkles } from '../lessen/les.ts';

export const PCB_CHAPTER_ID = 11;
export const PCB_CHAPTER = { key: String(PCB_CHAPTER_ID), title: ['Pc samenstellen', 'Building a PC'] as Words, sub: ['Zelf een echte pc in elkaar zetten, stap voor stap', 'Put a real PC together yourself, step by step'] as Words, icon: 'tools' };
/** Delen, elk met één mijlpaal (blauwdruk, 14 dec 2026): eerst kiezen (keuze Rene, 2 jan 2027), dan in elkaar zetten, aanzetten en installeren, en langer mee. */
export const PCB_PARTS: { title: Words; sub: Words; first: string; nr?: number }[] = [
  { title: ['Kiezen en vergelijken', 'Choosing and comparing'], sub: ['Wat je ermee doet, processors vergelijken, geheugen en opslag uitrekenen, de voeding en een lijst met specificaties lezen', 'What you do with it, comparing processors, working out memory and storage, the power supply and reading a specification list'], first: 'pcb-waarvoor-gebruik-je-hem', nr: 4 },
  { title: ['In elkaar zetten en aanzetten', 'Putting it together and switching on'], sub: ['Veilig werken, processor, geheugen, SSD, alles in de kast, de eerste keer aan en het besturingssysteem erop', 'Working safely, processor, memory, SSD, everything into the case, the first start and installing the operating system'], first: 'pcb-veilig-beginnen', nr: 1 },
  { title: ['Langer mee', 'Lasting longer'], sub: ['Sneller maken, schoonmaken, een nieuwe accu en wat er daarna met een apparaat gebeurt', 'Making it faster, cleaning, a new battery and what happens to a device after that'], first: 'pcb-een-oude-laptop-sneller', nr: 3 },
  { title: ['Instellen en storingen zoeken', 'Setting up and troubleshooting'], sub: ['Het BIOS instellen, stuurprogramma’s, een pc die niet start, vastlopers en een trage, warme of luide pc', 'Setting up the BIOS, device drivers, a PC that will not start, freezes and a slow, hot or loud PC'], first: 'pcb-het-bios-instellen', nr: 5 },
];

/* ---------- De gegevens van de proefjes ---------- */
/** Veilig werken: goed of niet doen. */
export const SAFE_TASKS: { what: Words; ok: boolean }[] = [
  { what: ['De stekker uit het stopcontact halen voordat je begint', 'Unplug the power cord before you start'], ok: true },
  { what: ['Eerst een kaal metalen deel van de kast aanraken', 'First touch a bare metal part of the case'], ok: true },
  { what: ['Op vloerbedekking werken met wollen sokken aan', 'Work on carpet wearing woollen socks'], ok: false },
  { what: ['Onderdelen aan de randen vastpakken', 'Hold parts by their edges'], ok: true },
  { what: ['Met je vingers aan de goudkleurige contacten zitten', 'Touch the gold contacts with your fingers'], ok: false },
  { what: ['De voeding openschroeven om erin te kijken', 'Unscrew the power supply to look inside'], ok: false },
];
/** Het geheugen: twee latjes in vier sleuven. De handleiding van bijna elk moederbord zegt A2 en B2. */
export const RAM_SLOTS = ['A1', 'A2', 'B1', 'B2'] as const;
/** Kabels en waar ze in gaan. */
export const PLACES: Words[] = [
  ['Rechts op het moederbord, de lange stekker', 'On the right of the motherboard, the long socket'],
  ['Linksboven, naast de processor', 'Top left, next to the processor'],
  ['Op de videokaart', 'On the graphics card'],
  ['Rechtsonder, de kleine pinnetjes van de kast', 'Bottom right, the small pins for the case'],
];
export const CABLES: { what: Words; place: number }[] = [
  { what: ['24-pins stekker van de voeding', '24-pin plug from the power supply'], place: 0 },
  { what: ['8-pins processorstekker (CPU)', '8-pin processor plug (CPU)'], place: 1 },
  { what: ['Stekker voor de videokaart (PCIe of 12V-2x6)', 'Plug for the graphics card (PCIe or 12V-2x6)'], place: 2 },
  { what: ['Draadjes van de aan-knop en de lampjes van de kast', 'Wires from the power button and the case lights'], place: 3 },
];
/** De lampjes die opstartproblemen laten zien, en wat er meestal mis is. */
export const CAUSES: Words[] = [
  ['De 8-pins processorstekker zit er niet in', 'The 8-pin processor plug is not connected'],
  ['Een geheugenlatje zit niet goed vast', 'A memory stick is not seated properly'],
  ['De videokaart zit niet goed vast of mist zijn stroomstekker', 'The graphics card is not seated properly or is missing its power plug'],
  ['Er staat nog geen besturingssysteem op de SSD', 'There is no operating system on the SSD yet'],
];
export const LAMPS: { what: Words; cause: number }[] = [
  { what: ['Lampje CPU brandt', 'Light CPU is on'], cause: 0 },
  { what: ['Lampje DRAM brandt', 'Light DRAM is on'], cause: 1 },
  { what: ['Lampje VGA brandt', 'Light VGA is on'], cause: 2 },
  { what: ['Lampje BOOT brandt', 'Light BOOT is on'], cause: 3 },
];
/** Installeren: de goede volgorde. De proef begint door elkaar. */
export const INSTALL_STEPS: Words[] = [
  ['Maak op een andere computer een USB-stick met het besturingssysteem', 'On another computer, make a USB stick with the operating system'],
  ['Steek de stick in de nieuwe pc en zet hem aan', 'Plug the stick into the new PC and switch it on'],
  ['Kies in het opstartmenu de USB-stick', 'Choose the USB stick in the boot menu'],
  ['Installeer het besturingssysteem op de SSD', 'Install the operating system on the SSD'],
  ['Haal de stick eruit en start opnieuw op', 'Remove the stick and restart'],
  ['Installeer updates en stuurprogramma’s', 'Install updates and device drivers'],
];
export const INSTALL_START = [3, 0, 5, 2, 4, 1];

/** Schijf, stick en schijfje: welke opslag past bij welke klus? */
export const OPSLAG_SOORTEN: Words[] = [['SSD', 'SSD'], ['Harde schijf', 'Hard disk'], ['USB-stick', 'USB stick'], ['Schijfje', 'Disc']];
export const OPSLAG_RONDES: { wat: Words; goed: number }[] = [
  { wat: ['Je pc moet in een paar seconden opstarten.', 'Your PC has to start in a few seconds.'], goed: 0 },
  { wat: ['Je wilt 10 terabyte aan video’s goedkoop bewaren.', 'You want to store 10 terabytes of videos cheaply.'], goed: 1 },
  { wat: ['Je neemt een bestand mee naar een andere computer.', 'You take a file to another computer.'], goed: 2 },
  { wat: ['Je speelt een film af die je vroeger kocht.', 'You play a film you bought years ago.'], goed: 3 },
];

/** Een oude laptop sneller: welke upgrade helpt? */
export const UPGRADE_SOORTEN: Words[] = [['Een SSD', 'An SSD'], ['Meer werkgeheugen', 'More working memory'], ['Kan niet', 'Not possible']];
export const UPGRADE_RONDES: { wat: Words; goed: number }[] = [
  { wat: ['Opstarten duurt twee minuten en je hoort de harde schijf ratelen.', 'Starting up takes two minutes and you hear the hard disk rattling.'], goed: 0 },
  { wat: ['Met veel tabbladen open loopt alles vast, want het werkgeheugen zit vol.', 'With many tabs open everything freezes, because the working memory is full.'], goed: 1 },
  { wat: ['Het werkgeheugen zit vastgesoldeerd op het moederbord, en je wilt er meer.', 'The working memory is soldered onto the motherboard, and you want more.'], goed: 2 },
  { wat: ['Programma’s openen traag, terwijl het werkgeheugen nog half leeg is.', 'Programs open slowly, while the working memory is still half empty.'], goed: 0 },
];
/** Een hete laptop koel maken: wat je doet en hoeveel graden dat scheelt. Het rekenwerk staat in pcbouw-core.ts. */
export const KOEL_KLUSSEN: { wat: Words; graden: number }[] = [
  { wat: ['Stof wegblazen', 'Blow out dust'], graden: 12 },
  { wat: ['Nieuwe koelpasta', 'New thermal paste'], graden: 10 },
  { wat: ['Zet op tafel', 'Put on table'], graden: 8 },
];
/** Goed voor je accu of niet? */
export const ACCU_KEUZES: { what: Words; ok: boolean }[] = [
  { what: ['De laptop ’s zomers in een hete auto laten liggen', 'Leave the laptop in a hot car in summer'], ok: false },
  { what: ['Tot ongeveer 80 procent laden als hij lang aan de lader ligt', 'Charge to about 80 percent when it stays on the charger for a long time'], ok: true },
  { what: ['Een opgezwollen accu doorprikken zodat het gas eruit kan', 'Pierce a swollen battery so the gas can get out'], ok: false },
  { what: ['Een oude accu met afgeplakte contacten naar de inleverbak brengen', 'Take an old battery with taped contacts to the collection bin'], ok: true },
  { what: ['Een oude accu bij het gewone afval gooien', 'Throw an old battery in the ordinary rubbish'], ok: false },
  { what: ['Een nieuwe accu met hetzelfde typenummer kopen', 'Buy a new battery with the same type number'], ok: true },
];
/** Van oud apparaat tot grondstof: de goede volgorde. De proef begint door elkaar. */
export const RECYCLE_STAPPEN: Words[] = [
  ['Zet je bestanden veilig en wis het apparaat', 'Save your files and wipe the device'],
  ['Breng het naar een inleverpunt of de milieustraat', 'Take it to a collection point or the recycling centre'],
  ['De fabriek haalt de accu er apart uit', 'The factory takes the battery out separately'],
  ['Een machine maalt de rest in stukjes', 'A machine grinds the rest into pieces'],
  ['Magneten en luchtstromen scheiden metaal en plastic', 'Magnets and air streams separate metal and plastic'],
  ['Een smelterij haalt er koper, goud en zilver uit', 'A smelter gets copper, gold and silver out of it'],
];
export const RECYCLE_START = [2, 4, 0, 5, 1, 3];

/** De lessen zelf staan in src/lessen/pc-samenstellen/, elk in één bestand. */
export const PCB_LESSONS: PcLesson[] = PCB_LESSEN.map(naarKijkles);
