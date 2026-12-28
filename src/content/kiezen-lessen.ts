/**
 * Pc samenstellen, hoofdstuk Kiezen en vergelijken (11-4, plan verdieping 18 dec 2026): welke onderdelen passen bij wat je
 * met een computer doet, processors vergelijken, geheugen en opslag uitrekenen, de voeding uitrekenen en een lijst met
 * specificaties lezen. Net als de rest van het pad zonder winkels of prijzen.
 * De lessen zelf staan in src/lessen/pc-samenstellen/; de proefjes staan in pcbouw.ts, de tekeningen in lesson-art-kiezen.ts.
 */
import type { Words } from './pc-lessen.ts';

/* ---------- De gegevens van de proefjes ---------- */
/** Welk onderdeel telt het meest bij deze klus? */
export const GEBRUIK_ONDERDELEN: Words[] = [['Processor', 'Processor'], ['Videokaart', 'Graphics card'], ['Werkgeheugen', 'Working memory'], ['Opslag', 'Storage']];
export const GEBRUIK_RIJEN: { what: Words; right: number }[] = [
  { what: ['Een spel met mooie beelden vloeiend spelen', 'Playing a game with rich graphics smoothly'], right: 1 },
  { what: ['Een video van een uur omzetten naar een kleiner bestand', 'Converting a one-hour video into a smaller file'], right: 0 },
  { what: ['Veertig tabbladen en een vergadering tegelijk open', 'Forty tabs and a meeting open at the same time'], right: 2 },
  { what: ['Tienduizenden foto’s en een filmcollectie bewaren', 'Keeping tens of thousands of photos and a film collection'], right: 3 },
  { what: ['Een taalmodel op de computer zelf laten draaien', 'Running a language model on the computer itself'], right: 1 },
  { what: ['Een groot rekenblad met formules steeds opnieuw laten rekenen', 'Recalculating a large spreadsheet with formulas again and again'], right: 0 },
];
/** Rekenwerk verdelen over kernen: lukt alleen als de klus te splitsen is. */
export const KERN_RONDES: { wat: Words; minuten: number; kernen: number; deelbaar: boolean }[] = [
  { wat: ['Een video omzetten: 120 minuten werk voor één kern, op een processor met 8 kernen', 'Converting a video: 120 minutes of work for one core, on a processor with 8 cores'], minuten: 120, kernen: 8, deelbaar: true },
  { wat: ['Dezelfde video op een processor met 4 kernen', 'The same video on a processor with 4 cores'], minuten: 120, kernen: 4, deelbaar: true },
  { wat: ['Een oud programma dat maar één kern gebruikt: 60 minuten werk, op 8 kernen', 'An old program that uses only one core: 60 minutes of work, on 8 cores'], minuten: 60, kernen: 8, deelbaar: false },
  { wat: ['Een 3D-tekening uitrekenen: 120 minuten werk, op 12 kernen', 'Rendering a 3D drawing: 120 minutes of work, on 12 cores'], minuten: 120, kernen: 12, deelbaar: true },
];
export const KERN_KEUZES = [10, 15, 30, 60, 120];
export const kernMinuten = (r: { minuten: number; kernen: number; deelbaar: boolean }): number => (r.deelbaar ? r.minuten / r.kernen : r.minuten);
/** Hoeveel gigabyte heb je nodig? 1 GB = 1000 MB. */
export const RUIMTE_RONDES: { wat: Words; aantal: number; mb: number }[] = [
  { wat: ['20 000 foto’s van 5 MB', '20,000 photos of 5 MB'], aantal: 20000, mb: 5 },
  { wat: ['50 films van 4000 MB', '50 films of 4000 MB'], aantal: 50, mb: 4000 },
  { wat: ['2000 liedjes van 4 MB', '2000 songs of 4 MB'], aantal: 2000, mb: 4 },
  { wat: ['3 spellen van 150 000 MB', '3 games of 150,000 MB'], aantal: 3, mb: 150000 },
];
export const RUIMTE_KEUZES = [8, 100, 200, 450, 1000];
export const ruimteGb = (r: { aantal: number; mb: number }): number => (r.aantal * r.mb) / 1000;
/** De voeding: tel alles op, neem de helft erbij en kies de eerstvolgende maat. */
export const VOEDING_MATEN = [450, 550, 650, 750, 850];
export const VOEDING_RONDES: { wat: Words; watt: number }[] = [
  { wat: ['Processor 65 W, geen losse videokaart, de rest 35 W', 'Processor 65 W, no separate graphics card, the rest 35 W'], watt: 100 },
  { wat: ['Processor 105 W, videokaart 200 W, de rest 55 W', 'Processor 105 W, graphics card 200 W, the rest 55 W'], watt: 360 },
  { wat: ['Processor 125 W, videokaart 250 W, de rest 45 W', 'Processor 125 W, graphics card 250 W, the rest 45 W'], watt: 420 },
  { wat: ['Processor 120 W, videokaart 320 W, de rest 60 W', 'Processor 120 W, graphics card 320 W, the rest 60 W'], watt: 500 },
];
export const voedingMaat = (watt: number): number => VOEDING_MATEN.find((m) => m >= watt * 1.5) ?? VOEDING_MATEN[VOEDING_MATEN.length - 1];
/** Een lijst met specificaties: zegt het iets of is het reclame? */
export const SPEC_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['16 GB werkgeheugen', '16 GB working memory'], yes: true },
  { what: ['Gaming-ready', 'Gaming-ready'], yes: false },
  { what: ['SSD van 1 TB (NVMe)', '1 TB SSD (NVMe)'], yes: true },
  { what: ['Ultrasnelle prestaties', 'Ultra-fast performance'], yes: false },
  { what: ['Processor met 8 kernen, 4,5 GHz', 'Processor with 8 cores, 4.5 GHz'], yes: true },
  { what: ['Klaar voor de toekomst', 'Ready for the future'], yes: false },
];

export const KIEZEN_PART_FIRST = 'pcb-waarvoor-gebruik-je-hem';
