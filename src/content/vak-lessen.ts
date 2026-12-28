/**
 * Vakroute Computer bouwen (keuze Rene, 14 dec 2026): naast de hoofdroute een route op Technisch niveau, tot het
 * niveau van een beroepsopleiding elektronica en digitale techniek. Elke les rekent een vakbegrip stap voor stap
 * uit, met een voorbeeld per kaart. Teksten staan als [Nederlands, Engels]; levels: bouwer = Met vakwoorden,
 * maker = Technisch. De rekenregels van de proefjes staan in vak-core.ts. De drie lessen over voeding staan in voeding-lessen.ts.
 */
import type { PcLesson, Words } from './pc-lessen.ts';
import { VAK_LESSEN } from '../lessen/computer/index.ts';
import { naarKijkles } from '../lessen/les.ts';


export const VAK_CHAPTER_ID = 18;
export const VAK_CHAPTER = {
  key: String(VAK_CHAPTER_ID),
  title: ['Elektronica en digitale techniek', 'Electronics and digital engineering'] as Words,
  sub: ['Op Technisch niveau: reken zelf na wat je bouwde, zoals een vakopleiding het leert', 'At Technical level: work out what you built yourself, the way a vocational course teaches it'] as Words,
  icon: 'chip',
};
/** Zes delen op Technisch niveau (sleutel '18-1' tot '18-6'). */
export const VAK_PARTS: { title: Words; sub: Words; first: string }[] = [
  { title: ['Stroom en poorten uitgerekend', 'Current and gates worked out'], sub: ['Op Technisch niveau: de wetten van stroom, spanning op een lange draad, rekenen met poorten, snelheid en poorten van binnen', 'At Technical level: the laws of current, voltage on a long cable, calculating with gates, speed and gates on the inside'], first: 'vak-de-wetten-van-stroom' },
  { title: ['Geheugen, lading en tijd', 'Memory, charge and time'], sub: ['Op Technisch niveau: opdrachtgetallen, geheugen en bussen, condensatoren, lading als buffer en dimmen door snel schakelen', 'At Technical level: instruction numbers, memory and buses, capacitors, charge as a buffer and dimming by fast switching'], first: 'vak-van-woorden-naar-opdrachtgetallen' },
  { title: ['Van schakeling tot printplaat', 'From circuit to circuit board'], sub: ['Op Technisch niveau: toestandsmachines, een printplaat ontwerpen en hoe chips met elkaar praten', 'At Technical level: state machines, designing a circuit board and how chips talk to each other'], first: 'vak-toestandsmachines' },
  { title: ['Analoge elektronica', 'Analogue electronics'], sub: ['Op Technisch niveau: versterken met een transistor en een opamp, meten met een oscilloscoop, spanning regelen, van getal naar spanning en storing tegengaan', 'At Technical level: amplifying with a transistor and an op-amp, measuring with an oscilloscope, regulating voltage, from number to voltage and fighting interference'], first: 'vak-de-transistor-als-versterker' },
  { title: ['Programmeerbare chips', 'Programmable chips'], sub: ['Op Technisch niveau: een chip die je zelf bedraadt (FPGA), opzoektabellen, een schakeling in tekst, van tekst naar chip en wanneer een eigen chip loont', 'At Technical level: a chip you wire yourself (FPGA), lookup tables, a circuit in text, from text to chip and when your own chip pays off'], first: 'vak-een-chip-die-je-zelf-bedraadt' },
  { title: ['Quantumcomputers van binnen', 'Inside quantum computers'], sub: ['Op Technisch niveau: een qubit als pijl, poorten voor qubits, verstrengeling, zoeken met Grover, ontbinden met Shor, fouten verbeteren en soorten qubits', 'At Technical level: a qubit as an arrow, gates for qubits, entanglement, searching with Grover, factoring with Shor, correcting errors and kinds of qubits'], first: 'vak-quantum-een-qubit-als-pijl' },
];

/** De lessen zelf staan in src/lessen/computer/, elk in één bestand. */
export const VAK_LESSONS: PcLesson[] = VAK_LESSEN.map(naarKijkles);
