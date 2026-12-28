/**
 * Welke begripstekening hoort bij een bouwstap? Een stap die een nieuw soort onderdeel neerzet,
 * krijgt de tekening van dat onderdeel, maar alleen de eerste keer in een les: zo blijft elke stap kort.
 */
import type { ChipType, Part } from './core.ts';

const CHIP: Partial<Record<ChipType, string>> = {
  '74HC00': 'nand', '74HC08': 'and', '74HC32': 'or', '74HC86': 'xor', '74HC14': 'not', '74HC74': 'flipflop',
  '74HC283': 'carry', '74HC161': 'teller', '74HC192': 'teller', '74HC193': 'teller', '74HC4017': 'teller',
  '74HC4511': 'decoder', '74HC138': 'decoder', NE555: 'klok', AT28C256: 'eeprom', AS6C1008: 'register', LCD1602: 'ascii',
};
const RES: Record<number, string> = { 220: 'r220', 1000: 'r1k', 10000: 'r10k', 100000: 'r100k' };
const rail = (p?: string): boolean => !!p && /[+-]$/.test(p);

/** De tekening die bij één onderdeel past, of niets (zoals bij een gewoon draadje). */
export function partArt(p: Part): string | undefined {
  switch (p.t) {
    case 'res': return RES[p.ohm] ?? 'weerstand';
    case 'led': return 'led';
    case 'btn': return 'schakelaar';
    case 'npn': return 'transistor';
    case 'cap': return 'condensator';
    case 'ldr': return 'ldr';
    case 'seg': return 'segment';
    case 'power': return 'spanning';
    case 'chip': return CHIP[p.type] ?? 'pin';
    case 'wire': return rail(p.from) || rail(p.to) ? 'rail' : undefined;
  }
  return undefined;
}

/** Voor elke stap van een les: de tekening die daar voor het eerst langskomt, of niets. */
export function stepArts(steps: readonly { add: readonly Part[]; kept?: boolean }[]): (string | undefined)[] {
  const seen = new Set<string>();
  return steps.map((s) => {
    if (s.kept) return undefined;
    for (const p of s.add) {
      const id = partArt(p);
      if (id && !seen.has(id)) { seen.add(id); return id; }
    }
    return undefined;
  });
}
