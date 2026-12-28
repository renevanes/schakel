/**
 * Computer bouwen, Verdieping, hoofdstuk Van computer tot software, deel Besturingssysteem van binnen (plan verdieping,
 * fase 3, 18 dec 2026): zes kijklessen op Technisch niveau. Ze horen bij SOFTWARE_LESSONS (ai-lessen.ts, deel 2 van
 * SOFTWARE_PARTS). De proefjes staan in src/os.ts. Teksten als [Nederlands, Engels]; levels: bouwer = Met vakwoorden,
 * maker = Technisch. Let op: kaal "kern" en "driver" zijn andere begrippen (processorkern, aanstuurtrap).
 */
import type { Words } from './pc-lessen.ts';


/* ---------------------------------------------------------------- Gegevens voor de proefjes */
export const ZELF_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Twee getallen bij elkaar optellen', 'Adding two numbers together'], yes: true },
  { what: ['Een bestand van de schijf lezen', 'Reading a file from the disk'], yes: false },
  { what: ['Een rij letters op alfabet zetten', 'Putting a row of letters in alphabetical order'], yes: true },
  { what: ['Iets over wifi versturen', 'Sending something over wifi'], yes: false },
  { what: ['Meer geheugen krijgen', 'Getting more memory'], yes: false },
];

/** Wachttijd tot de volgende beurt: (aantal programma's − 1) × beurtlengte in milliseconden. */
export const BEURT_RONDES: { n: number; ms: number; goed: number }[] = [{ n: 3, ms: 10, goed: 20 }, { n: 5, ms: 4, goed: 16 }, { n: 4, ms: 10, goed: 30 }, { n: 9, ms: 5, goed: 40 }];
export const BEURT_KEUZES = [8, 16, 20, 30, 40, 50];

/** Paginanummer bij een adres, met pagina's van 4096 bytes. */
export const PAGINA_RONDES: { adres: number; goed: number }[] = [{ adres: 8192, goed: 2 }, { adres: 5000, goed: 1 }, { adres: 4095, goed: 0 }, { adres: 13000, goed: 3 }];
export const PAGINA_KEUZES = [0, 1, 2, 3, 4];

export const SCHRIJF_STAPPEN: Words[] = [
  ['In het logboek zetten wat je gaat doen', 'Write in the log what you are going to do'],
  ['Vrije blokken op de schijf zoeken', 'Find free blocks on the disk'],
  ['De inhoud in die blokken schrijven', 'Write the contents into those blocks'],
  ['De inhoudsopgave bijwerken', 'Update the table of contents'],
  ['In het logboek afstrepen dat het klaar is', 'Tick off in the log that it is done'],
];
export const SCHRIJF_START = [2, 4, 0, 3, 1];

export const HULP_LABELS: Words[] = [['Onderbreking', 'Interrupt'], ['Steeds kijken', 'Polling'], ['Kopieerhulp', 'Copy helper'], ['Stuurprogramma', 'Device driver']];
export const HULP_RIJEN: { what: Words; right: number }[] = [
  { what: ['Je drukt op een toets', 'You press a key'], right: 0 },
  { what: ['Elke seconde de temperatuur lezen', 'Reading the temperature every second'], right: 1 },
  { what: ['Een film van de schijf naar het geheugen halen', 'Fetching a film from the disk into memory'], right: 2 },
  { what: ['Je sluit een nieuwe printer aan', 'You connect a new printer'], right: 3 },
  { what: ['Er komt een pakketje binnen over het netwerk', 'A packet arrives over the network'], right: 0 },
];

export const HOK_LABELS: Words[] = [['Toestemming vragen', 'Asking permission'], ['Eigen geheugen', 'Own memory'], ['Virtuele machine', 'Virtual machine'], ['Container', 'Container']];
export const HOK_RIJEN: { what: Words; right: number }[] = [
  { what: ['Een app wil je foto’s lezen', 'An app wants to read your photos'], right: 0 },
  { what: ['Een programma probeert het geheugen van een ander te lezen', 'A program tries to read the memory of another'], right: 1 },
  { what: ['Een tweede besturingssysteem op je laptop', 'A second operating system on your laptop'], right: 2 },
  { what: ['Een webserver met zijn eigen bibliotheken netjes apart', 'A web server with its own libraries neatly apart'], right: 3 },
];

