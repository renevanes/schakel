/**
 * Vaktermen uit Van computer tot software, deel Besturingssysteem van binnen (plan verdieping, 18 dec 2026).
 * VAKTERMEN in ../vaktermen.ts neemt de Nederlandse op, vaktermenEn in ../en-vaktermen.ts de Engelse.
 */
import type { Vakterm, VaktermText } from '../vaktermen.ts';

export const OS_VAKTERMEN: Record<string, Vakterm> = {
  systeemaanroep: { nl: ['Systeemaanroep', 'vraag aan het besturingssysteem', 'Een app die iets buiten zijn eigen geheugen nodig heeft, zoals een bestand of het netwerk, vraagt het besturingssysteem. Dat kijkt of het mag en doet het werk.', 'Een speciale opdracht (syscall, svc) laat de processor naar de beschermde stand springen, op een vaste ingang. Linux heeft er zo’n 350, zoals read, write en open.'], w: { nl: ['systeemaanroep', 'systeemaanroepen'], en: ['system call', 'system calls'] } },
  paginatabel: { nl: ['Paginatabel', 'vertaling naar echte geheugenplekken', 'Een tabel per programma die zegt waar elke pagina van 4096 bytes echt in het geheugen staat. Zo heeft elk programma eigen adressen.', 'Op 64-bits pc’s vier lagen van 512 regels. Elke regel bevat ook de rechten: lezen, schrijven, uitvoeren. Een adres zonder regel geeft een paginafout.'], w: { nl: ['paginatabel', 'paginatabellen'], en: ['page table', 'page tables'] } },
  bestandssysteem: { nl: ['Bestandssysteem', 'bestanden op een schijf', 'De manier waarop het besturingssysteem bijhoudt welke blokken van een schijf bij welk bestand en welke map horen.', 'Een journaal of schrijven-naar-nieuwe-plek zorgt dat het na een stroomuitval klopt.'], w: { nl: ['bestandssysteem', 'bestandssystemen'], en: ['file system', 'file systems'] } },
};

export const OS_VAKTERMEN_EN: Record<string, VaktermText> = {
  systeemaanroep: ['System call', 'request to the operating system', 'An app that needs something outside its own memory, like a file or the network, asks the operating system. That checks whether it is allowed and does the work.', 'A special instruction (syscall, svc) makes the processor jump to protected mode, at a fixed entry. Linux has about 350, like read, write and open.'],
  paginatabel: ['Page table', 'translation to real memory places', 'A table per program that says where each page of 4096 bytes really is in memory. That way every program has its own addresses.', 'On 64-bit PCs four layers of 512 entries. Each entry also holds the rights: read, write, run. An address without an entry gives a page fault.'],
  bestandssysteem: ['File system', 'files on a disk', 'The way the operating system keeps track of which blocks of a disk belong to which file and which folder.', 'A journal or writing to a new place keeps it right after a power failure.'],
};
