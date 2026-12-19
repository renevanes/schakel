/** De kernpunten van Computer bouwen, deel Programmeerbare chips (18-5). kernpunten.ts neemt ze over. */
import type { Point } from './kernpunten';

export const FPGA_KERNPUNTEN: Record<string, Point[]> = {
  'vak-een-chip-die-je-zelf-bedraadt': [
    ['Een FPGA is een chip vol lege blokjes en draden die je zelf instelt.', 'An FPGA is a chip full of empty blocks and wires that you set up yourself.'],
    ['Alle blokjes werken tegelijk, dus een trage klok kan toch veel werk doen.', 'All blocks work at once, so a slow clock can still do a lot of work.'],
    ['De instelling, de bitstroom, wordt bij elk aanzetten opnieuw geladen.', 'The configuration, the bitstream, is loaded again at every switch-on.'],
  ],
  'vak-een-poort-als-tabel': [
    ['Een opzoektabel bewaart de uitkomsten van een waarheidstabel; de ingangen kiezen de rij.', 'A lookup table keeps the answers of a truth table; the inputs choose the row.'],
    ['Met n ingangen heeft de tabel 2ⁿ rijen, en elke functie kost evenveel.', 'With n inputs the table has 2ⁿ rows, and every function costs the same.'],
    ['Naast elke tabel zit een flipflop, en tussen de blokjes draden met schakelaars.', 'Next to every table sits a flip-flop, and between the blocks wires with switches.'],
  ],
  'vak-een-schakeling-in-tekst': [
    ['In een hardwaretaal beschrijft elke regel een draad of onderdeel dat er altijd is.', 'In a hardware description language every line describes a wire or part that is always there.'],
    ['Alle regels gelden tegelijk; een lus maakt kopieën naast elkaar.', 'All lines hold at the same time; a loop makes copies side by side.'],
    ['Eerst naboots je het ontwerp met een testbank, dan maakt synthese er poorten van.', 'First you simulate the design with a testbench, then synthesis turns it into gates.'],
  ],
  'vak-van-tekst-naar-chip': [
    ['Na de synthese komen plaatsen, routeren, de tijd nakijken en de bitstroom laden.', 'After synthesis come placing, routing, checking the timing and loading the bitstream.'],
    ['Elk signaal moet er zijn vóór de volgende tik; de langste weg bepaalt de klok.', 'Every signal has to arrive before the next tick; the longest path decides the clock.'],
    ['Vul een FPGA niet helemaal, anders lukt het routeren niet goed meer.', 'Do not fill an FPGA completely, or routing no longer works well.'],
  ],
  'vak-wanneer-een-eigen-chip': [
    ['Een ASIC is sneller en zuiniger dan een FPGA, maar vooraf duur en daarna vast.', 'An ASIC is faster and more economical than an FPGA, but expensive in advance and fixed afterwards.'],
    ['Het omslagpunt is de vaste kosten gedeeld door het verschil in prijs per stuk.', 'The break-even point is the fixed costs divided by the difference in price per unit.'],
    ['Veel bedrijven beginnen met een FPGA en maken later een eigen chip.', 'Many companies start with an FPGA and later make their own chip.'],
  ],
};
