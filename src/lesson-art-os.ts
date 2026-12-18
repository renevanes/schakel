/**
 * Tekeningen bij Van computer tot software, deel Besturingssysteem van binnen (content/os-lessen.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Art = readonly [caption: readonly [nl: string, en: string], svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '" fill="none"/>';
const circ = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const label = (x: number, y: number, s: string): string => tx(x, y, s, 'mid tiny');
const app = (x: number, y: number, s: string, cls = 'paper'): string => box(x, y, 40, 28, cls) + tx(x + 20, y + 18, s, 'mid tiny' + (cls === 'chip' ? ' chiptx' : ''));
const muur = (y: number): string => line('M10 ' + y + 'h220', 'sig dash');
const schijf = (x: number, y: number): string => box(x, y, 44, 30, 'chip') + circ(x + 34, y + 22, 3, 'hot');
const blokjes = (x: number, y: number, n: number, aan: number[] = [], s = 16): string => Array.from({ length: n }, (_, i) => box(x + i * s, y, s - 3, 14, aan.includes(i) ? 'hot' : 'paper')).join('');

export const OS_ART: Record<string, Art[]> = {
  'ai-os-apps-vragen-het-systeem': [
    [['Apps draaien in de gewone stand, het besturingssysteem in de beschermde.', 'Apps run in ordinary mode, the operating system in protected mode.'],
      app(20, 14, 'app') + app(100, 14, 'app') + app(180, 14, 'app') + muur(58) + box(30, 70, 180, 36, 'chip') + tx(120, 92, L('besturingssysteem', 'operating system'), 'mid tiny chiptx')],
    [['De app vraagt, het systeem doet het werk en geeft antwoord.', 'The app asks, the system does the work and answers.'],
      app(20, 14, 'app') + muur(56) + box(14, 70, 80, 36, 'chip') + tx(54, 92, L('systeem', 'system'), 'mid tiny chiptx') + arrow(40, 44, 40, 68) + arrow(70, 68, 70, 44) + arrow(96, 88, 150, 88) + schijf(156, 72) + label(150, 30, L('lees dit bestand', 'read this file'))],
    [['Een vastgelopen app laat alleen zichzelf vastlopen.', 'A crashed app only crashes itself.'],
      app(20, 20, 'app') + app(100, 20, 'app', 'hot') + app(180, 20, 'app') + line('M106 26l28 16M134 26l-28 16', 'w thick') + muur(62) + box(30, 74, 180, 32, 'chip') + tx(120, 94, L('werkt door', 'keeps working'), 'mid tiny chiptx')],
    [['Rekenen in je eigen geheugen mag een app zelf.', 'An app may calculate in its own memory by itself.'],
      box(30, 10, 120, 46, 'paper') + tx(90, 30, '12 + 30 = 42', 'mid small') + label(90, 48, L('eigen geheugen', 'own memory')) + muur(68) + box(160, 80, 60, 30, 'chip') + tx(190, 99, L('systeem', 'system'), 'mid tiny chiptx')],
    [['Op je telefoon vraagt het systeem jou om toestemming.', 'On your phone the system asks you for permission.'],
      box(80, 6, 80, 108, 'chip') + box(88, 16, 64, 88, 'screen') + label(120, 42, L('Foto’s', 'Photos')) + label(120, 54, L('gebruiken?', 'allowed?')) + box(94, 70, 24, 14, 'hot') + box(122, 70, 24, 14, 'paper')],
  ],
  'ai-os-wie-is-er-aan-de-beurt': [
    [['Na een paar milliseconden onderbreekt de wekker het programma.', 'After a few milliseconds the alarm interrupts the program.'],
      circ(50, 60, 30, 'paper') + line('M50 60v-20M50 60l14 8', 'w thick') + line('M24 30l-8 -8M76 30l8 -8', 'sig hot') + arrow(90, 60, 140, 60) + app(150, 46, 'app', 'chip') + label(170, 92, L('stop', 'stop'))],
    [['Drie programma’s om de beurt, elk 10 milliseconden.', 'Three programs taking turns, 10 milliseconds each.'],
      ['A', 'B', 'C', 'A', 'B', 'C'].map((c, i) => box(10 + i * 37, 40, 34, 30, c === 'A' ? 'hot' : 'paper') + tx(27 + i * 37, 60, c, 'mid small')).join('') + line('M47 84h74', 'sig') + label(84, 100, L('A wacht 20 ms', 'A waits 20 ms'))],
    [['Programma’s die wachten, staan in een andere rij.', 'Programs that wait stand in a different queue.'],
      label(60, 20, L('klaar', 'ready')) + blokjes(20, 30, 3, [0]) + label(170, 20, L('wacht', 'waiting')) + blokjes(130, 30, 5) + arrow(160, 60, 60, 60) + schijf(98, 76)],
    [['Muziek gaat voor, de download mag wachten.', 'Music goes first, the download may wait.'],
      box(20, 20, 90, 30, 'hot') + tx(65, 40, L('muziek', 'music'), 'mid tiny') + box(20, 64, 90, 30, 'paper') + tx(65, 84, 'download', 'mid tiny') + arrow(118, 35, 160, 50) + box(166, 36, 50, 40, 'chip') + tx(191, 60, 'CPU', 'mid tiny chiptx')],
    [['Snelle en zuinige kernen krijgen elk hun eigen werk.', 'Fast and economical cores each get their own work.'],
      box(30, 20, 180, 80, 'part') + [0, 1].map((i) => box(44 + i * 44, 34, 36, 52, 'chip')).join('') + [0, 1, 2, 3].map((i) => box(140 + (i % 2) * 30, 34 + Math.floor(i / 2) * 28, 24, 22, 'chip')).join('') + label(80, 112, L('snel', 'fast')) + label(166, 112, L('zuinig', 'economical'))],
  ],
  'ai-os-geheugen-in-paginas': [
    [['Twee programma’s met hetzelfde adres komen op verschillende echte plekken.', 'Two programs with the same address end up in different real places.'],
      app(14, 20, 'A: 1000') + app(14, 72, 'B: 1000') + arrow(58, 34, 150, 30) + arrow(58, 86, 150, 90) + blokjes(150, 22, 5, [0]) + blokjes(150, 82, 5, [3])],
    [['Elke pagina van 4096 bytes heeft een regel in de tabel.', 'Every page of 4096 bytes has an entry in the table.'],
      box(20, 14, 80, 92, 'paper') + [0, 1, 2, 3].map((i) => tx(30, 32 + i * 20, String(i), 'tiny') + arrow(44, 28 + i * 20, 80, 28 + i * 20)).join('') + blokjes(130, 30, 6, [1, 4]) + blokjes(130, 70, 6, [2])],
    [['Een klein lijstje onthoudt de laatste vertalingen.', 'A small list remembers the latest translations.'],
      box(30, 30, 60, 60, 'chip') + tx(60, 64, 'CPU', 'mid tiny chiptx') + box(100, 40, 40, 40, 'hot') + arrow(146, 60, 190, 60) + box(194, 30, 36, 60, 'paper')],
    [['Een adres dat niet van jou is, stopt het programma.', 'An address that is not yours stops the program.'],
      app(20, 46, 'app') + arrow(64, 60, 120, 60) + circ(140, 60, 16, 'hot') + line('M132 52l16 16M148 52l-16 16', 'w thick') + blokjes(170, 52, 3)],
    [['Pagina’s die even niet nodig zijn, gaan naar de schijf.', 'Pages not needed for a while go to the disk.'],
      blokjes(20, 30, 6, [2, 5]) + arrow(80, 50, 150, 80) + schijf(156, 66) + label(60, 20, L('werkgeheugen', 'working memory'))],
  ],
  'ai-os-bestanden-op-een-schijf': [
    [['De inhoudsopgave zegt welke blokken bij jouw foto horen.', 'The table of contents says which blocks belong to your photo.'],
      box(14, 20, 70, 50, 'paper') + label(49, 40, 'foto.jpg') + label(49, 56, '3, 4, 9') + arrow(88, 45, 120, 45) + blokjes(124, 38, 7, [3, 4]) + blokjes(124, 60, 7, [2])],
    [['Eerst in het logboek, dan schrijven, dan afstrepen.', 'First in the log, then write, then tick off.'],
      box(20, 20, 70, 80, 'paper') + line('M30 40h40M30 56h40M30 72h30', 'w fine') + line('M70 70l6 6l10 -14', 'sig hot') + arrow(96, 60, 140, 60) + blokjes(146, 52, 5, [0, 1])],
    [['Weggooien haalt alleen de regel weg, de blokken staan er nog.', 'Throwing away only removes the entry, the blocks are still there.'],
      box(14, 20, 70, 50, 'paper') + label(49, 44, 'foto.jpg') + line('M20 40h58', 'w thick') + blokjes(124, 38, 7, [3, 4]) + label(170, 76, L('nog niet gewist', 'not erased yet'))],
    [['Opslaan gaat eerst naar het geheugen, later naar de schijf.', 'Saving goes to memory first, to the disk later.'],
      blokjes(20, 40, 4, [1, 2]) + arrow(90, 47, 150, 47) + schijf(156, 32) + label(120, 90, L('een paar seconden later', 'a few seconds later'))],
    [['Bij elk bestand staat wie het mag lezen, veranderen en starten.', 'Every file says who may read, change and run it.'],
      box(40, 20, 160, 70, 'paper') + tx(120, 48, 'rwx r-x ---', 'mid small') + label(72, 76, L('eigenaar', 'owner')) + label(122, 76, L('groep', 'group')) + label(170, 76, L('rest', 'others'))],
  ],
  'ai-os-onderdelen-aansturen': [
    [['Elk onderdeel heeft een eigen stuurprogramma als vertaler.', 'Every part has its own device driver as a translator.'],
      box(14, 40, 60, 40, 'chip') + tx(44, 64, L('systeem', 'system'), 'mid tiny chiptx') + [0, 1, 2].map((i) => arrow(76, 60, 110, 24 + i * 36) + box(112, 14 + i * 36, 40, 22, 'paper') + arrow(154, 25 + i * 36, 176, 25 + i * 36) + box(180, 14 + i * 36, 44, 22, 'part')).join('')],
    [['Een toets geeft een seintje en onderbreekt de processor.', 'A key gives a signal and interrupts the processor.'],
      box(14, 60, 80, 34, 'paper') + Array.from({ length: 8 }, (_, i) => box(20 + (i % 4) * 18, 66 + Math.floor(i / 4) * 14, 14, 10, i === 5 ? 'hot' : 'part')).join('') + arrow(100, 70, 150, 50) + box(156, 30, 60, 40, 'chip') + tx(186, 54, 'CPU', 'mid tiny chiptx') + line('M150 30l-6 -10l8 4l2 -10', 'sig hot')],
    [['Steeds kijken past bij iets dat je op een vaste maat leest.', 'Polling suits something you read at a fixed rate.'],
      box(30, 30, 40, 60, 'chip') + tx(50, 64, 'CPU', 'mid tiny chiptx') + [0, 1, 2, 3].map((i) => arrow(76, 40 + i * 12, 150, 40 + i * 12)).join('') + box(156, 30, 20, 60, 'paper') + circ(166, 80, 8, 'hot')],
    [['De kopieerhulp verplaatst gegevens terwijl de processor iets anders doet.', 'The copy helper moves data while the processor does something else.'],
      schijf(14, 70) + arrow(62, 84, 150, 84) + blokjes(154, 76, 5, [0, 1, 2]) + box(100, 14, 50, 36, 'chip') + tx(125, 36, 'CPU', 'mid tiny chiptx') + label(105, 104, L('kopieerhulp', 'copy helper'))],
    [['Een nieuw apparaat noemt zijn nummers en krijgt het juiste stuurprogramma.', 'A new device gives its numbers and gets the right driver.'],
      box(20, 40, 60, 40, 'part') + label(50, 94, '046d:c52b') + arrow(84, 60, 140, 60) + box(146, 30, 76, 60, 'paper') + line('M154 46h60M154 60h60M154 74h40', 'w fine') + line('M154 60h60', 'sig hot')],
  ],
  'ai-os-programmas-in-hun-eigen-hok': [
    [['Elk proces heeft eigen geheugen en ziet de ander niet.', 'Every process has its own memory and does not see the other.'],
      box(14, 20, 96, 80, 'paper') + blokjes(24, 60, 4, [0, 1]) + label(62, 40, L('proces A', 'process A')) + box(130, 20, 96, 80, 'paper') + blokjes(140, 60, 4, [2]) + label(178, 40, L('proces B', 'process B'))],
    [['Een app krijgt alleen wat hij nodig heeft.', 'An app only gets what it needs.'],
      app(100, 46, 'app', 'chip') + circ(40, 30, 12, 'paper') + line('M30 20l20 20', 'w thick') + circ(40, 90, 12, 'paper') + line('M30 80l20 20', 'w thick') + circ(200, 60, 12, 'hot')],
    [['Containers delen één besturingssysteem.', 'Containers share one operating system.'],
      [0, 1, 2].map((i) => box(20 + i * 70, 20, 60, 44, 'paper') + label(50 + i * 70, 46, L('container', 'container'))).join('') + box(20, 76, 200, 30, 'chip') + tx(120, 95, L('één besturingssysteem', 'one operating system'), 'mid tiny chiptx')],
    [['Een virtuele machine heeft een eigen besturingssysteem op nep-onderdelen.', 'A virtual machine has its own operating system on fake parts.'],
      [0, 1].map((i) => box(20 + i * 104, 10, 96, 64, 'paper') + box(30 + i * 104, 46, 76, 20, 'chip') + label(68 + i * 104, 30, L('eigen systeem', 'own system'))).join('') + box(20, 84, 200, 26, 'part') + label(120, 101, 'hypervisor')],
    [['Hoe strenger het hok, hoe zwaarder.', 'The stricter the pen, the heavier.'],
      box(20, 70, 50, 30, 'paper') + box(95, 50, 50, 50, 'paper') + box(170, 20, 50, 80, 'chip') + label(45, 112, L('proces', 'process')) + label(120, 112, L('container', 'container')) + label(195, 112, L('virtueel', 'virtual'))],
  ],
};
