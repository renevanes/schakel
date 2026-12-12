/**
 * Begrippen die vanzelf aantikbaar worden als ze los in een tekst staan, zodat niemand een woord tegenkomt
 * dat nergens wordt uitgelegd. Per begrip de schrijfwijzen in het Nederlands en het Engels.
 * Gewone lesnamen (lampje, knop) staan er bewust niet in: die zijn al bekend.
 */
import { chipWords } from './chips';
import { vaktermWords } from './vaktermen';

export const TERM_WORDS: Record<string, { nl: string[]; en: string[] }> = {
  ...chipWords(),
  ...vaktermWords(),
  nor: { nl: ['NOR-poort', 'NOF-poort', 'NOR', 'NOF'], en: ['NOR gate', 'NOR'] },
  nand: { nl: ['NAND-poort', 'NEN-poort', 'NAND', 'NEN'], en: ['NAND gate', 'NAND'] },
  xor: { nl: ['XOR-poort', 'ANDERS-poort', 'XOR', 'ANDERS'], en: ['XOR gate', 'XOR', 'XORs'] },
  and: { nl: ['AND-poort', 'EN-poort', 'AND', 'EN'], en: ['AND gate', 'AND'] },
  or: { nl: ['OR-poort', 'OF-poort', 'OR', 'OF'], en: ['OR gate', 'OR'] },
  not: { nl: ['NOT-poort', 'NIET-poort', 'NOT', 'NIET', 'inverter', 'inverters'], en: ['NOT gate', 'NOT', 'inverter', 'inverters'] },
  poort: { nl: ['logische poort', 'poortwachter', 'poortwachters'], en: ['logic gate', 'gatekeeper', 'gatekeepers'] },
  transistor: { nl: ['transistor', 'transistors', 'stroomdeurtje', 'stroomdeurtjes'], en: ['transistor', 'transistors', 'valve', 'valves'] },
  basis: { nl: ['basis', 'stuurpoot'], en: ['base'] },
  collector: { nl: ['collector'], en: ['collector'] },
  emitter: { nl: ['emitter'], en: ['emitter'] },
  halfgeleider: { nl: ['halfgeleider', 'halfgeleiders'], en: ['semiconductor', 'semiconductors'] },
  silicium: { nl: ['silicium'], en: ['silicon'] },
  elektron: { nl: ['elektron', 'elektronen'], en: ['electron', 'electrons'] },
  diode: { nl: ['diode', 'diodes'], en: ['diode', 'diodes'] },
  anode: { nl: ['anode'], en: ['anode'] },
  kathode: { nl: ['kathode'], en: ['cathode'] },
  led: { nl: ['LED', "LED's"], en: ['LED', 'LEDs'] },
  ldr: { nl: ['LDR'], en: ['LDR'] },
  condensator: { nl: ['condensator'], en: ['capacitor'] },
  spanning: { nl: ['spanning', 'volt'], en: ['voltage', 'volts'] },
  flipflop: { nl: ['flipflop', 'flip-flop', 'D-flipflop'], en: ['flip-flop', 'D flip-flop'] },
  latch: { nl: ['latch', 'latches', 'SR-latch', 'SR-latches'], en: ['latch', 'latches', 'SR latch', 'SR latches', 'SR-latch'] },
  eeprom: { nl: ['EEPROM'], en: ['EEPROM'] },
  register: { nl: ['register', 'registers'], en: ['register', 'registers'] },
  alu: { nl: ['ALU'], en: ['ALU'] },
  binair: { nl: ['binair'], en: ['binary'] },
  bit: { nl: ['bit', 'bits', 'byte'], en: ['bit', 'bits', 'byte'] },
  carry: { nl: ['carry'], en: ['carry'] },
  halfadder: { nl: ['halve opteller', 'half adder'], en: ['half adder'] },
  decoder: { nl: ['decoder', 'decoders', 'decodering', 'decodeert', 'gedecodeerd', 'decoderen', 'instructiedecodering', 'segmentdecodering'], en: ['decoder', 'decoders', 'decoding', 'decodes', 'decoded', 'instruction decoding'] },
  pulldown: { nl: ['pull-down'], en: ['pull-down'] },
  datasheet: { nl: ['datasheet'], en: ['datasheet'] },
  segment: { nl: ['7-segmentdisplay'], en: ['7-segment display'] },
  teller: { nl: ['programmateller'], en: ['program counter'] },
};

/** Waar je bij Leren meer leest over een begrip. */
export const TERM_MODULE: Record<string, string> = {
  nor: 'meer-poorten', nand: 'nen', xor: 'anders', and: 'en', or: 'meer-poorten', not: 'meer-poorten', poort: 'nen',
  transistor: 'de-transistor', basis: 'de-transistor', collector: 'de-transistor', emitter: 'de-transistor',
  halfgeleider: 'geleiders', silicium: 'geleiders', elektron: 'stroom-en-spanning', spanning: 'stroom-en-spanning', stroom: 'stroom-en-spanning', weerstand: 'stroom-en-spanning', kring: 'stroom-en-spanning',
  diode: 'diode-en-led', anode: 'diode-en-led', kathode: 'diode-en-led', led: 'diode-en-led',
  condensator: 'het-emmertje', klok: 'het-emmertje', flipflop: 'flipflop', latch: 'flipflop', register: 'register-en-teller', teller: 'register-en-teller',
  alu: 'rekenblok', binair: 'binair-tellen', bit: 'binair-tellen', carry: 'binair-optellen', halfadder: 'binair-optellen', programma: 'de-processor', schakelaar: 'aan-en-uit',
};

/**
 * Waar een begrip voor het eerst wordt uitgelegd, als dat niet al volgt uit de begrippen van een les (names)
 * of uit de theoriemodule erbij. Het vroegste van de drie telt.
 */
export const TERM_INTRO: Record<string, string> = {
  breadboard: 'je-spullen', led: 'je-spullen', weerstand: 'je-spullen', schakelaar: 'je-spullen', transistor: 'je-spullen', chip: 'je-spullen',
  condensator: 'je-spullen', ldr: 'je-spullen', segment: 'cijfers-op-een-schermpje', eeprom: 'geheugen-dat-blijft', rail: 'het-prikbord', pin: 'het-geheime-slot',
  spanning: 'je-spullen', r220: 'je-eerste-lampje', r1k: 'het-alarm', r10k: 'de-seinlamp', r100k: 'het-nachtlampje', pulldown: 'de-seinlamp',
  datasheet: 'de-onzichtbare-vinger', register: 'het-geheugenvakje', nand: 'het-alarm', poort: 'het-alarm',
};

/** Begrippen die bij elkaar horen. Het werkt in twee richtingen: staat b bij a, dan staat a ook bij b. */
export const TERM_RELATED: Record<string, string[]> = {
  stroom: ['spanning', 'weerstand', 'kring', 'elektron'],
  spanning: ['weerstand', 'rail'],
  kring: ['schakelaar', 'rail'],
  weerstand: ['r220', 'r1k', 'r10k', 'r100k', 'ldr', 'pulldown'],
  led: ['diode', 'anode', 'kathode', 'r220'],
  diode: ['anode', 'kathode', 'halfgeleider'],
  halfgeleider: ['silicium', 'transistor', 'elektron'],
  transistor: ['basis', 'collector', 'emitter', 'schakelaar', 'not', 'chip'],
  chip: ['pin', 'datasheet', 'poort', 'silicium'],
  poort: ['and', 'or', 'not', 'xor', 'nand', 'nor'],
  and: ['nand', 'halfadder', 'or'],
  or: ['nor', 'xor'],
  not: ['nand', 'nor'],
  xor: ['halfadder', 'binair'],
  nand: ['latch', 'nor'],
  bit: ['binair', 'register', 'flipflop'],
  binair: ['carry', 'halfadder', 'segment'],
  carry: ['halfadder', 'alu'],
  halfadder: ['alu'],
  latch: ['flipflop', 'klok'],
  flipflop: ['register', 'klok'],
  register: ['teller', 'alu'],
  klok: ['teller', 'condensator'],
  teller: ['programma'],
  programma: ['alu', 'eeprom', 'register'],
  segment: ['decoder'],
  decoder: ['binair'],
  breadboard: ['rail', 'pin'],
  schakelaar: ['pulldown'],
};
