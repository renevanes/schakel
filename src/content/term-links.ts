/**
 * Begrippen die vanzelf aantikbaar worden als ze los in een tekst staan, zodat niemand een woord tegenkomt
 * dat nergens wordt uitgelegd. Per begrip de schrijfwijzen in het Nederlands en het Engels.
 * Gewone lesnamen (lampje, knop) staan er bewust niet in: die zijn al bekend.
 */
export const TERM_WORDS: Record<string, { nl: string[]; en: string[] }> = {
  nor: { nl: ['NOR-poort', 'NOF-poort', 'NOR', 'NOF'], en: ['NOR gate', 'NOR'] },
  nand: { nl: ['NAND-poort', 'NEN-poort', 'NAND', 'NEN'], en: ['NAND gate', 'NAND'] },
  xor: { nl: ['XOR-poort', 'XOR'], en: ['XOR gate', 'XOR'] },
  and: { nl: ['AND-poort', 'EN-poort', 'AND'], en: ['AND gate', 'AND'] },
  or: { nl: ['OR-poort', 'OF-poort', 'OR', 'OF'], en: ['OR gate', 'OR'] },
  not: { nl: ['NOT-poort', 'NIET-poort', 'NOT'], en: ['NOT gate', 'NOT'] },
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
  latch: { nl: ['latch'], en: ['latch'] },
  register: { nl: ['register', 'registers'], en: ['register', 'registers'] },
  alu: { nl: ['ALU'], en: ['ALU'] },
  binair: { nl: ['binair'], en: ['binary'] },
  bit: { nl: ['bit', 'bits', 'byte'], en: ['bit', 'bits', 'byte'] },
  carry: { nl: ['carry'], en: ['carry'] },
  halfadder: { nl: ['halve opteller', 'half adder'], en: ['half adder'] },
  decoder: { nl: ['decoder'], en: ['decoder'] },
  pulldown: { nl: ['pull-down'], en: ['pull-down'] },
  datasheet: { nl: ['datasheet'], en: ['datasheet'] },
  segment: { nl: ['7-segmentdisplay'], en: ['7-segment display'] },
  teller: { nl: ['programmateller'], en: ['program counter'] },
};

/** Waar je bij Leren meer leest over een begrip. */
export const TERM_MODULE: Record<string, string> = {
  nor: 'meer-poorten', nand: 'meer-poorten', xor: 'meer-poorten', and: 'en', or: 'of', not: 'niet', poort: 'en',
  transistor: 'de-transistor', basis: 'de-transistor', collector: 'de-transistor', emitter: 'de-transistor',
  halfgeleider: 'geleiders', silicium: 'geleiders', elektron: 'stroom-en-spanning', spanning: 'stroom-en-spanning', stroom: 'stroom-en-spanning', weerstand: 'stroom-en-spanning', kring: 'stroom-en-spanning',
  diode: 'diode-en-led', anode: 'diode-en-led', kathode: 'diode-en-led', led: 'diode-en-led',
  condensator: 'het-emmertje', klok: 'het-emmertje', flipflop: 'flipflop', latch: 'flipflop', register: 'register-en-teller', teller: 'register-en-teller',
  alu: 'rekenblok', binair: 'binair-tellen', bit: 'binair-tellen', carry: 'binair-optellen', halfadder: 'binair-optellen', programma: 'de-processor', schakelaar: 'aan-en-uit',
};
