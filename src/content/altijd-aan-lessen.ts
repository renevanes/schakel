/**
 * Altijd aan: het vijfde deel van Netwerk en veiligheid (route Datacenters, plan invalshoeken 15 dec 2026).
 * Hoe een datacenter blijft werken als er iets kapotgaat, en hoe het werk over veel servers en plekken verdeeld wordt.
 * De proefjes staan in netwerk.ts, de rekenregels in netwerk-core.ts. Teksten als [Nederlands, Engels].
 */
import type { Words } from './pc-lessen.ts';

/* ---------- De gegevens van de proefjes ---------- */
/** Dubbel bewaren: twee schijven met gegevens en een controleschijf. In elke ronde is één schijf kapot (0, 1 of 2 = de controleschijf). */
export const RAID_RONDES: { a: string; b: string; kapot: number }[] = [
  { a: '1011', b: '0110', kapot: 1 },
  { a: '0101', b: '1100', kapot: 0 },
  { a: '1110', b: '0011', kapot: 2 },
];
/** Als er een server uitvalt: wat er na elkaar gebeurt. */
export const UITVAL_STAPPEN: Words[] = [
  ['De server stopt met zijn hartslag', 'The server stops its heartbeat'],
  ['De bewaker mist drie hartslagen op rij', 'The watcher misses three heartbeats in a row'],
  ['De verdeler stuurt geen vragen meer naar die server', 'The distributor sends no more questions to that server'],
  ['De andere servers krijgen zijn deel erbij', 'The other servers take on its share'],
  ['Een beheerder krijgt een melding', 'An administrator gets an alert'],
  ['De kapotte server wordt vervangen', 'The broken server is replaced'],
];
export const UITVAL_START = [3, 0, 5, 2, 4, 1];
/** Hoeveel procent altijd aan: een server draait 10 000 uur. */
export const NEGEN_UREN = 10000;
export const NEGEN_RONDES: { wat: Words; pct: number; twee?: boolean }[] = [
  { wat: ['Hij werkt 99 procent van de tijd. Hoeveel uur is hij uit?', 'It works 99 percent of the time. How many hours is it down?'], pct: 99 },
  { wat: ['Hij werkt 99,9 procent van de tijd. Hoeveel uur is hij uit?', 'It works 99.9 percent of the time. How many hours is it down?'], pct: 99.9 },
  { wat: ['Hij werkt 99,99 procent van de tijd. Hoeveel uur is hij uit?', 'It works 99.99 percent of the time. How many hours is it down?'], pct: 99.99 },
  { wat: ['Twee servers van 99 procent nemen elkaar over. Hoeveel uur zijn ze allebei tegelijk uit?', 'Two servers that each work 99 percent of the time take over from each other. How many hours are both down at the same time?'], pct: 99, twee: true },
];
export const NEGEN_KEUZES = [1, 10, 100, 1000];
/** Verdelen over veel servers: elke server kan 300 vragen per seconde aan. */
export const PER_SERVER = 300;
export const VERDEEL_RONDES: { wat: Words; vragen: number; reserve: number }[] = [
  { wat: ['Er komen 1200 vragen per seconde binnen. Hoeveel servers heb je nodig?', '1200 questions per second come in. How many servers do you need?'], vragen: 1200, reserve: 0 },
  { wat: ['Er komen 3000 vragen per seconde binnen. Hoeveel servers heb je nodig?', '3000 questions per second come in. How many servers do you need?'], vragen: 3000, reserve: 0 },
  { wat: ['Bij 3000 vragen wil je er één extra, voor als er een uitvalt. Hoeveel zijn het er dan?', 'At 3000 questions you want one extra, in case one fails. How many is that?'], vragen: 3000, reserve: 1 },
];
export const VERDEEL_KEUZES = [3, 4, 10, 11];
/** Een kopie dichtbij: kan dit uit een kopie in de buurt komen, of moet het van de bron? */
export const DICHTBIJ_DINGEN: { what: Words; yes: boolean }[] = [
  { what: ['Een populaire video', 'A popular video'], yes: true },
  { what: ['Het logo van een website', 'The logo of a website'], yes: true },
  { what: ['Je banksaldo van dit moment', 'Your bank balance right now'], yes: false },
  { what: ['Een nieuwe aflevering van een serie', 'A new episode of a series'], yes: true },
  { what: ['Een bericht dat een vriend nu typt', 'A message a friend is typing now'], yes: false },
  { what: ['Je eigen mailbox', 'Your own mailbox'], yes: false },
];


