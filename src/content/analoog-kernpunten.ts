/** De kernpunten van Computer bouwen, deel Analoge elektronica (18-4). kernpunten.ts neemt ze over. */
import type { Point } from './kernpunten';

export const ANALOOG_KERNPUNTEN: Record<string, Point[]> = {
  'vak-de-transistor-als-versterker': [
    ['Tussen dicht en helemaal open volgt een transistor het signaal, alleen veel groter.', 'Between closed and fully open a transistor follows the signal, only much bigger.'],
    ['De collectorstroom is ongeveer honderd keer de basisstroom.', 'The collector current is about a hundred times the base current.'],
    ['Een vaste rustspanning zorgt dat het signaal heen en terug kan zwaaien zonder te worden afgeknipt.', 'A fixed resting voltage lets the signal swing up and down without being clipped.'],
  ],
  'vak-de-opamp': [
    ['Een opamp versterkt het verschil tussen zijn twee ingangen enorm.', 'An op-amp amplifies the difference between its two inputs enormously.'],
    ['Met terugkoppeling bepalen twee stroomremmen hoeveel hij versterkt: 1 plus de ene gedeeld door de andere.', 'With feedback two resistors decide how much it amplifies: 1 plus one divided by the other.'],
    ['Zonder terugkoppeling is hij een vergelijker die alleen zegt welke ingang hoger is.', 'Without feedback it is a comparator that only says which input is higher.'],
  ],
  'vak-meten-met-een-oscilloscoop': [
    ['Een oscilloscoop tekent hoe een spanning in de tijd verandert.', 'An oscilloscope draws how a voltage changes over time.'],
    ['Je stelt in hoeveel tijd en hoeveel volt één hokje is.', 'You set how much time and how many volts one division is.'],
    ['De trigger laat het beeld stilstaan door steeds op hetzelfde punt van de golf te beginnen.', 'The trigger makes the picture stand still by always starting at the same point of the wave.'],
  ],
  'vak-spanning-regelen': [
    ['Een lineaire regelaar maakt van het verschil in spanning warmte: verschil keer stroom.', 'A linear regulator turns the difference in voltage into heat: difference times current.'],
    ['Een schakelende regelaar schakelt snel aan en uit en strijkt dat glad, en verliest bijna niets.', 'A switching regulator switches on and off quickly and smooths it out, and loses almost nothing.'],
    ['Een condensator aan de in- en uitgang houdt de spanning rustig.', 'A capacitor at the input and output keeps the voltage calm.'],
  ],
  'vak-van-getal-naar-spanning': [
    ['Een DAC maakt van een getal een spanning, het omgekeerde van een ADC.', 'A DAC turns a number into a voltage, the opposite of an ADC.'],
    ['Bij 8 bits is één stapje de hoogste spanning gedeeld door 256.', 'With 8 bits one step is the highest voltage divided by 256.'],
    ['Snel schakelen en gladstrijken met een stroomrem en een condensator is een goedkope DAC.', 'Fast switching and smoothing with a resistor and a capacitor is a cheap DAC.'],
  ],
  'vak-storing-tegengaan': [
    ['Elke draad vangt storing op en elke chip trekt stroomstootjes.', 'Every wire picks up interference and every chip draws bursts of current.'],
    ['Een condensator van 100 nF vlak bij elke chip vangt die stootjes op.', 'A 100 nF capacitor right next to every chip catches those bursts.'],
    ['Korte draden, één gezamenlijke min en afscherming houden storing buiten.', 'Short wires, one shared minus and shielding keep interference out.'],
  ],
};
