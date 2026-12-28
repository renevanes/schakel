/**
 * Vaktermen uit Zelf apparaten maken, Verdieping Microcontroller van binnen (plan verdieping, 18 dec 2026).
 * VAKTERMEN in ../vaktermen.ts neemt de Nederlandse op, vaktermenEn in ../en-vaktermen.ts de Engelse.
 */
import type { Vakterm, VaktermText } from '../vaktermen.ts';

export const MICRO_VAKTERMEN: Record<string, Vakterm> = {
  vectortabel: { nl: ['Vectortabel', 'tabel met beginadressen', 'Een tabel aan het begin van het flashgeheugen met het adres waar de chip begint, en per seintje het adres van het stukje programma dat erbij hoort.', 'Op een Cortex-M staat op adres 0 de beginwaarde van de stapel en op adres 4 het startadres na een herstart; daarna de foutmeldingen en de seintjes van de onderdelen, elk 4 bytes.'], w: { nl: ['vectortabel'], en: ['vector table'] } },
  brownout: { nl: ['Brown-outdetector', 'spanningsbewaker', 'Een bewaker in de chip die de chip stil houdt als de spanning te laag wordt, zodat hij niet verkeerd gaat rekenen.', 'Een motor die aangaat of wifi die zendt kan de spanning even laten wegzakken. Herstart een bordje dan steeds, dan is het meestal deze bewaker; een condensator dicht bij de chip helpt.'], w: { nl: ['brown-outdetector', 'spanningsbewaker'], en: ['brown-out detector', 'voltage guard'] } },
};

export const MICRO_VAKTERMEN_EN: Record<string, VaktermText> = {
  vectortabel: ['Vector table', 'table of start addresses', 'A table at the start of flash memory with the address where the chip starts, and per signal the address of the piece of program that belongs to it.', 'On a Cortex-M address 0 holds the starting value of the stack and address 4 the start address after a restart; then the fault reports and the signals of the parts, each 4 bytes.'],
  brownout: ['Brown-out detector', 'voltage guard', 'A guard in the chip that holds the chip still when the voltage gets too low, so it does not calculate wrongly.', 'A motor switching on or wifi sending can make the voltage dip for a moment. If a board keeps restarting then, it is usually this guard; a capacitor close to the chip helps.'],
};
