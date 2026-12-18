/**
 * De Engelse versie van alle inhoud. Nederlands is de bron: de schakelingen, de volgorde en de
 * prijzen komen uit nl.ts. Hier staat alleen de Engelse tekst, die eroverheen wordt gelegd.
 * Ontbreekt er iets of klopt een aantal niet, dan geeft het bouwen van `en` een fout.
 */
import { workshop } from './workshop';
import { APP_CHAPTER_ID, BEV_CHAPTER_ID, GESCHIEDENIS_CHAPTER_ID, IDEEEN_CHAPTER_ID, KIJK_DATA, TOEKOMST_CHAPTER_ID } from './kijk-index.gen';
const kijkChapter = (id: number) => KIJK_DATA.find((k) => k.id === id)!.chapter;
const GESCHIEDENIS_CHAPTER = kijkChapter(GESCHIEDENIS_CHAPTER_ID), TOEKOMST_CHAPTER = kijkChapter(TOEKOMST_CHAPTER_ID), IDEEEN_CHAPTER = kijkChapter(IDEEEN_CHAPTER_ID), APP_CHAPTER = kijkChapter(APP_CHAPTER_ID), BEV_CHAPTER = kijkChapter(BEV_CHAPTER_ID);
const PAD_VERHALEN = KIJK_DATA.filter((k) => k.mod === 'verhalen').map((k) => ({ id: k.id, titel: k.chapter.title, sub: k.chapter.sub }));
import { calculator } from './rekenmachine';
import { computer } from './computer';
import type { Leds, State } from '../core';
import { lessons1 } from './en-lessen-1';
import { lessons2 } from './en-lessen-2';
import { lessons3 } from './en-lessen-3';
import { lessons4 } from './en-lessen-4';
import { nl } from './nl';
import type { Content, Intro } from './types';
import { checkedSince } from './catalogus';
import { chipGlossary } from './chips';
import { vaktermGlossary } from './vaktermen';
import { vaktermenEn } from './en-vaktermen';

const enVaktermen = vaktermGlossary(vaktermenEn);

export type Triple = [text: string, why: string, without: string];
export type Pair = [q: string, fix: string];
export interface LessonText {
  title: string; tech: string; goal: string; tryText: string; snap: string; challenge: string; coach: string; expect?: string;
  intro: Intro;
  predict: { q: string; opts: string[]; why: string };
  steps: Triple[];
  /** Per ingang: de naam, en zo nodig de woorden voor aan en uit. */
  inputs?: Record<string, [label: string, on?: string, off?: string]>;
  say: (s: State, leds?: Leds) => string;
  help: Pair[];
  deeper: [h: string, p: string][];
}

const lessons: Record<string, LessonText> = { ...lessons1, ...lessons2, ...lessons3, ...lessons4 };

/** name, what, spec, note */
const parts: Record<string, [string, string, string, string?]> = {
  cer: ["Ceramic capacitor", "A small two-legged disc that smooths the power supply or delays a signal when paired with a resistor.", "100 nF · 104 · ≥ 10 V", "Out of stock on December 6, 2026. Expect a few weeks of delivery time."],
  c14: ["Switching block 74HC14", "Turns a slowly changing signal into a clean edge.", "74HC14 · DIP-14"],
  c4017: ["Step counter 74HC4017", "Selects the next output on each tick. Its patch lead chooses the instruction.", "74HC4017 · DIP-16"],
  bb: ['Board (breadboard)', 'The plate with holes that you build everything on, without soldering. Most drawings use the first 30 rows. The program build needs at least 60 rows.', '830 holes'],
  led: ['Lights (LED set)', 'Small lights in five colours. You need a few; the set is cheaper than buying them one by one.', '5 mm, 50 pieces'],
  res: ['Brakes (resistor set)', 'They slow the current down. The set has every value you need: 220 Ω, 1 kΩ, 10 kΩ, 100 kΩ and 1 MΩ.', '10 Ω to 1 MΩ'],
  wire: ['Wires', 'Wires with sturdy ends for connecting holes to each other.', '65 pieces, different lengths'],
  pwr: ['5 volt power supply', 'A starter kit with a USB power module, a breadboard and wires. Three AA batteries in a holder work too.', 'Starter kit E23', 'The price is on the product page.'],
  btn: ['Push buttons', 'They make contact for as long as you press. They fit across the centre gap of the board.', '6 × 6 mm, 4 legs', 'One pack contains 20 buttons.'],
  npn: ['Valve (transistor BC547)', 'A switch you work with a small current. The building block of every chip.', 'NPN, TO-92'],
  ldr: ['Light sensor (LDR GL5528)', 'A brake that changes with the light. In the dark it holds the current back.', 'GL5528'],
  mb: ['micro:bit V2 (Go set)', 'A small computer board with 25 lights, two buttons and sensors. For the paths Programming, Robots and Sensors. The Go set has a USB cable, a battery holder and two AAA batteries.', 'micro:bit V2.2 · USB · 2 × AAA'],
  pico: ['Raspberry Pi Pico H', 'A tiny computer that costs a few euros, with 40 pins that fit exactly in your board. For the path Pico on the board. Get the H version: the pins are already attached. A USB cable (micro-USB) is not included.', 'Raspberry Pi Pico H · RP2040 · micro-USB'],
  esp32: ['ESP32-C3 DevKitM-1', 'A tiny computer with wifi, about 9 euros. It makes its own web page that you open on your phone, on your own wifi and without a cloud. For the path ESP32. The pins are already attached and it fits in your board. A USB cable (micro-USB) is not included.', 'Espressif ESP32-C3-DevKitM-1 · wifi · micro-USB'],
  cutebot: ['Robot car Cutebot', 'A little robot car your micro:bit fits into, with two motors, a distance sensor and two line sensors. Without micro:bit and without batteries.', 'Elecfreaks Cutebot · 3 × AAA', 'Out of stock at Kiwi on 8 December 2026. Also check other shops.'],
  clips: ['Clip leads (test clip to jumper)', 'Leads with a little clip on one end and a plug on the other. This is how you attach parts to the big pins of the micro:bit.', '10 pieces, 24 cm'],
  vocht: ['Soil moisture sensor (capacitive)', 'Put it in the potting soil. The wetter the soil, the higher the number the board reads. Capacitive, so it does not rust.', 'analog · 3.3 to 5.5 V'],
  servo: ['Servo SG90', 'A little motor that turns to an angle and stays there, from 0 to 180 degrees. For the barrier and the code lock.', 'SG90 · 4.8 to 6 V'],
  reed: ['Door contact (reed switch with magnet)', 'A switch that closes when a magnet is next to it. Stick it on a door or cupboard.', 'with magnet'],
  zoemer: ['Buzzer (active buzzer module)', 'A beeper on a small board. When it gets power, it beeps.', 'active · 3.3 to 5.5 V'],
  mosfet: ['Switch module (MOSFET)', 'A switch for big currents. The micro:bit gives the signal, the module switches on a fan or pump.', 'control signal from 3.3 V'],
  pomp: ['Little pump (submersible 3-6 V)', 'A small pump that works under water. For the plant keeper.', '3 to 6 V · about 200 mA'],
  fan: ['Little fan 5 V', 'A small fan for the smart fan.', '5 V · 30 × 30 mm'],
  bat4: ['Battery holder 4 × AA with switch', 'For four AA batteries, with a switch. Gives the servo, the pump or the fan their own power.', '4 × AA · 6 V'],
  c00: ['Block 74HC00', 'Four gatekeepers that say yes, except when both inputs say yes (NAND). Two of them together form a memory.', '14 legs, DIP'],
  c555: ['Block NE555', 'The ticker. Together with a bucket and two brakes it makes a light blink.', '8 legs, DIP'],
  cap: ['Buckets (capacitor 100 µF)', 'Stores a little current and gives it back again. Careful: the long leg is plus.', '100 µF, 25 V, 10 pieces'],
  c74: ['Block 74HC74', 'Two memory boxes that each store one bit.', '14 legs, DIP'],
  c08: ['Block 74HC08', 'Four gatekeepers that only say yes when both inputs say yes (AND).', '14 legs, DIP'],
  c86: ['Block 74HC86', 'Four gatekeepers that say yes when the inputs differ (XOR).', '14 legs, DIP'],
  c161: ['Block 74HC161', 'A counter that moves one further at every tick, from 0 to 15.', '16 legs, DIP'],
  c4511: ['Block 74HC4511', 'Turns a number into the bars of a digit.', '16 legs, DIP', 'DigiKey charges shipping on orders under 75 euros. The CD4511 also works and fits in the same place.'],
  seg: ['Digit displays (7-segment)', 'Seven lights in the shape of an 8, with one shared minus (common cathode).', '0.56 inch (14 mm), each', 'Choose a display with a common cathode. Other colours work too.'],
  c283: ['Block 74HC283', 'Adds two numbers of four lights each. The heart of your calculator.', '16 legs, DIP'],
  c193: ['Block 74HC193', 'A counter that counts up and down, from 0 to 15. You can also put a number into it in one go.', '16 legs, DIP', 'TME charges shipping. Order the 74HC192 and the 74HC193 together.'],
  c192: ['Block 74HC192', 'A counter that counts up and down, from 0 to 9: exactly one digit of a normal number.', '16 legs, DIP', 'TME charges shipping. Order the 74HC192 and the 74HC193 together.'],
  c32: ['Block 74HC32', 'Four gatekeepers that say yes when at least one input says yes (OR).', '14 legs, DIP', 'On December 6, 2026 neither shop had it in stock. Expect a few weeks of delivery time.'],
  c157: ['Block 74HC157', 'A chooser: lets four lights through from one side or the other. For the computer of Schakel.', '16 legs, DIP'],
  c138: ['Block 74HC138', 'A translator: turns a number of three lights into one line per number. For the computer of Schakel.', '16 legs, DIP'],
  c148: ['Block 74HC148', 'A key chip: turns eight keys into one number. The highest key you press wins. Two together make sixteen keys.', '16 legs, DIP'],
  lcd: ['Letter window 16×2', 'A letter window of two lines with 16 letters (LCD with an HD44780). The computer of Schakel writes words on it.', '16 pins in one row, 5 volts', 'Take one with soldered pins: then you do not need to solder.'],
  c245: ['Block 74HC245', 'A little gate for eight wires that can open or close. Closed, it leaves the wires free for another chip.', '20 legs, DIP'],
  sram: ['Memory chip AS6C1008', 'The memory chip of the computer of Schakel. It remembers over a hundred thousand numbers; the computer uses 16.', '32 legs, wide (600 mil)', 'Wider than the other blocks: its legs go in columns c and g.'],
  eeprom: ['Lasting memory AT28C256', 'Memory that lasts (EEPROM): keeps your program even when the power goes off. It fits in the place of the memory chip.', '28 legs, wide (600 mil)', 'Just as wide as the memory chip: it sits in columns c and g, two rows lower.'],
  c393: ['Comparator LM393', 'A comparator: checks which of two voltages is higher. If plus is higher than minus, its output lets go. For the build lesson The neuron with brakes.', '8 legs, DIP'],
  pot: ['Knob (potentiometer) 10k', 'A knob (potentiometer): a brake you turn bigger or smaller yourself. The middle leg takes a part of the voltage, and you choose that part.', '10k, 3 legs in a row', 'Cut off the two big side tabs, then it fits in your board.'],
  meter: ['Meter (multimeter)', 'A meter (multimeter): measures how much voltage there is between two places and beeps when a wire is whole. That way you find where a fault in your circuit is.', 'UNI-T UT131B · up to 250 V · beep test', 'The batteries and the probes are included.'],
  buzzer: ['Tone buzzer (passive buzzer)', 'A tone buzzer (passive buzzer): a tiny speaker in a black can. It only beeps when you switch it on and off quickly, and the faster that goes, the higher the tone. For the build lesson The tone buzzer.', 'passive · 5 V · 12 mm, 2 legs', 'Take a passive buzzer, not an active one: an active buzzer always beeps the same tone. One pack contains 5.'],
  dupont: ['Long wires (20 cm)', 'Flexible wires with a pin at each end. They connect boards that lie side by side.', '20 cm, 10 pieces', 'One pack contains 10 wires.'],
};

/** t (echte naam), kid (gewoon woord), inline (achter het gewone woord in een les), s, x */
const glossary: Record<string, [string, string | null, string | null, string, string]> = {
  stroom: ['Current', null, null, 'Electricity that moves, like water running through a hose.', 'The number of charge carriers per second. Unit: ampere (A). An LED uses about 0.01 A, which is 10 milliamps.'],
  spanning: ['Voltage', null, null, 'How hard the electricity is pushed, like the pressure in a garden hose.', 'The difference in electric potential between two points. Unit: volt (V). Schakel works on 4.5 to 5 V.'],
  kring: ['Circuit', 'loop', null, 'Current only runs when there is a loop: from plus, through your parts, back to minus.', 'A closed circuit. If the circuit is open anywhere, no current runs. A switch opens and closes the circuit.'],
  weerstand: ['Resistor', 'brake', 'resistor', 'Squeezes the current, like a narrow spot in a hose.', 'Ohm\'s law: current = voltage ÷ resistance. Unit: ohm (Ω). The coloured rings show the value.'],
  r220: ['220 ohm resistor', '220 brake', 'resistor', 'The paper strip says 220. With four rings: red, red, brown, gold. With five rings: red, red, black, black, brown.', 'At 5 V with a red LED, (5 − 2) ÷ 220 = 14 milliamps runs. That is safe for the LED.'],
  r1k: ['1 kilohm resistor', '1k brake', 'resistor', 'The paper strip says 1k. With four rings: brown, black, red, gold. With five rings: brown, black, black, brown, brown.', '1 kΩ is 1000 ohms. After a chip, this value keeps the current at about 3 milliamps, well within what a 74HC output can deliver.'],
  r10k: ['10 kilohm resistor', '10k brake', 'resistor', 'The paper strip says 10k. With four rings: brown, black, orange, gold. With five rings: brown, black, black, red, brown.', 'At 5 V, 10 kΩ lets only half a milliamp through: enough to give a signal, too little to light anything.'],
  r100k: ['100 kilohm resistor', '100k brake', 'resistor', 'The paper strip says 100k. With four rings: brown, black, yellow, gold. With five rings: brown, black, black, orange, brown.', 'At 5 V, 100 kΩ lets only 50 microamps through. Enough as a control current for a transistor, too little for anything else.'],
  ldr: ['LDR', 'light sensor', 'LDR', 'A brake that changes with the light. With lots of light it brakes little, in the dark it brakes hard.', 'Light Dependent Resistor. A GL5528 is a few kilohms in daylight and more than a megohm in the dark.'],
  condensator: ['Capacitor', 'bucket', 'capacitor', 'A bucket for current. It fills up, and later it drains again.', 'Unit: farad (F), here microfarad (µF). An electrolytic capacitor has a plus leg and a minus leg; connecting it the wrong way round can damage it.'],
  latch: ['Latch', 'light that remembers', null, 'Two gatekeepers that hold each other in place and so remember one bit.', 'An SR latch has one input to set and one to reset. Built from NAND gates, it responds to a 0.'],
  flipflop: ['Flip-flop', 'memory box', null, 'A box that stores one bit, and only looks at the moment you say so.', 'A D flip-flop takes over input D on the rising edge of the clock. A row of flip-flops is called a register.'],
  klok: ['Clock', 'ticker', null, 'A signal that keeps going on and off and so keeps the beat.', 'The clock speed of a computer is the number of ticks per second, in hertz. Your ticker does less than one; a phone does billions.'],
  led: ['LED', 'light', 'LED', 'A light that uses almost no current. The long leg must go toward plus.', 'Light Emitting Diode. Lets current through in one direction. About 2 V sits across a red LED; the resistor takes up the rest.'],
  breadboard: ['Breadboard', 'board', 'breadboard', 'A plate with holes. The five holes in one row are joined together under the plate.', 'In each row, a to e are connected and so are f to j. The centre gap separates left from right. The long rows at the edge run the whole length.'],
  rail: ['Power rail', 'plus row and minus row', null, 'The two long rows at the edge. Red is plus, blue is minus. Everything gets its current from there.', 'In diagrams plus is called VCC and minus is called GND (ground).'],
  schakelaar: ['Switch', 'button', 'switch', 'A bridge you open or close. When it is closed, current flows. When it is open, the current stops.', 'A push button only makes contact while you press. On this type, the legs opposite each other are always connected.'],
  transistor: ['Transistor', 'valve', 'transistor', 'A switch without a button. A small current on the middle leg opens the big current.', 'A BC547 is an NPN transistor with three legs: collector, base and emitter. A small base current lets a current run from collector to emitter that can be more than 100 times bigger.'],
  basis: ['Base', 'control leg', null, 'The middle leg of the valve. This is where the small current comes in.', 'The base always needs a resistor. Without one, too much current runs and the transistor breaks.'],
  collector: ['Collector', null, null, 'The leg of the valve where the big current comes in, from the side of the light.', 'In an NPN transistor the big current flows from collector to emitter as soon as a small current goes into the base.'],
  emitter: ['Emitter', null, null, 'The leg of the valve where the current leaves again, usually to minus.', 'The emitter sends electrons into the thin base layer. On the BC547, flat side towards you, it is the right leg.'],
  halfgeleider: ['Semiconductor', null, null, 'A material that sometimes conducts current and sometimes does not. Silicon is the best known.', 'By adding a tiny amount of another material (doping) and applying a voltage, you choose whether it conducts. Diodes, transistors and chips are made of semiconductors.'],
  silicium: ['Silicon', null, null, 'The semiconductor almost all chips are made of. It comes from ordinary sand.', 'Pure silicon is sawn into thin slices (wafers). Factories use light and chemicals to make billions of transistors on them at once.'],
  elektron: ['Electron', null, null, 'A tiny particle with a negative charge. When electrons move, current flows.', 'Metal has electrons that can move freely. That is why metal conducts. By agreement current flows from plus to minus; the electrons actually go the other way.'],
  diode: ['Diode', null, null, 'A part that only lets current through in one direction.', 'A diode is P silicon against N silicon. From anode (P) to cathode (N) it lets current through, not the other way. An LED is a diode that gives light.'],
  anode: ['Anode', null, null, 'The side of a diode or light that goes to plus. On a light, the long leg.', 'The anode is the P side of the diode. In a circuit drawing the arrow points from the anode to the cathode.'],
  kathode: ['Cathode', null, null, 'The side of a diode or light that goes to minus. On a light, the short leg, on the flat side.', 'The cathode is the N side of the diode. An ordinary diode has a stripe on this side.'],
  poort: ['Logic gate', 'gatekeeper', null, 'A circuit that answers a yes-or-no question.', 'A gate has inputs and an output that are 0 or 1. All the calculating in a computer is built from gates.'],
  nand: ['NAND gate', null, null, 'Says yes, except when both inputs say yes.', 'NOT-AND. The output is 0 only when all inputs are 1. With nothing but NAND gates you can make every other gate.'],
  and: ['AND gate', null, null, 'Only says yes when both inputs say yes.', 'The output is 1 only when all inputs are 1. Inside a chip it is a NAND followed by an inverter.'],
  or: ['OR gate', null, null, 'Says yes when at least one of the inputs says yes.', 'The output is 0 only when all inputs are 0. An OR gate is a NOR gate with an inverter behind it. The 74HC32 chip has four of them.'],
  xor: ['XOR gate', null, null, 'Says yes when exactly one of the two inputs says yes.', 'Exclusive OR. The output is 1 when the inputs differ. When adding, XOR gives the digit of the sum.'],
  chip: ['Chip', 'black block', 'chip', 'A block with legs. Inside there are lots and lots of tiny valves.', 'Officially: integrated circuit (IC). The 74HC series contains ready-made gates and works on 2 to 6 V.'],
  pin: ['Pin', 'leg', 'pin', 'Every leg of a block has a number and a job.', 'Count from the notch: pin 1 is at the top left, then go counterclockwise. So the highest pin is at the top right, opposite pin 1.'],
  pulldown: ['Pull-down resistor', null, null, 'A brake that holds an input calmly at no as long as you are not pressing the button.', 'A CMOS input that is not connected to anything floats and picks up noise. A 10 kΩ resistor to minus gives a clear 0.'],
  bit: ['Bit', null, null, 'One light: on or off, 1 or 0.', 'The smallest unit of information. Eight bits form a byte and can take 256 different values.'],
  binair: ['Binary', null, null, 'Counting with only 0 and 1. Each light is worth twice as much as the light next to it.', 'The base-two number system. The places are worth 1, 2, 4, 8, 16 instead of 1, 10, 100.'],
  carry: ['Carry', 'carrying', null, 'If a sum does not fit in one light, you pass one on to the left. Just like with 7 + 5.', 'The carry bit. For 1 + 1 the sum is 0 and the carry is 1: together binary 10, which is two.'],
  halfadder: ['Half adder', null, null, 'A circuit that adds two bits.', 'Consists of one XOR (the sum) and one AND (the carry). A full adder can also take in a carry from the right.'],
  eeprom: ['EEPROM', 'memory that lasts', null, 'A memory chip that keeps its numbers, even without power.', 'In an EEPROM every bit is a tiny bit of charge locked behind an insulating layer. Writing takes longer than with RAM, about a hundredth of a second per number. Flash memory in an SSD or USB stick is a fast relative of it.'],
  register: ['Register', 'row of boxes', null, 'A row of memory boxes that store one number together.', 'All flip-flops in a register share the same clock, so they look at the same moment. A 4-bit register stores 0 to 15. A processor has a handful of them.'],
  alu: ['ALU', 'calculating block', null, 'The part of a computer that calculates: adding, subtracting and comparing.', 'Arithmetic Logic Unit. A control signal chooses the operation. It subtracts with the same adder: flip all bits of B and add 1. That is called two\'s complement.'],
  segment: ['7-segment display', 'digit display', '7-segment display', 'Seven lights in the shape of an 8. By switching on the right bars you make every digit.', 'On a common-cathode display all the minus sides are joined (COM). The bars are called a to g: a at the top, then clockwise to f, and g in the middle.'],
  decoder: ['Decoder', 'translator', null, 'A block that turns a number into something else, here into the bars of a digit.', 'The 74HC4511 turns a number from 0 to 9 in four bits (BCD) into seven segment signals. Numbers above 9 give a blank display.'],
  teller: ['Counter', 'step counter', null, 'A circuit that counts one further at every tick.', 'A binary counter like the 74HC161 counts from 0 to 15 and then starts again. In a processor the counter that keeps track of the steps is called the program counter.'],
  not: ['NOT gate', 'inverter', null, 'Turns yes into no, and no into yes.', 'With one transistor and two resistors you can build one. In diagrams it is a small triangle with a circle on its tip.'],
  nor: ['NOR gate', null, null, 'Only says yes when none of the inputs says yes.', 'NOT-OR. The output is 1 only when all inputs are 0. Just like with NAND, you can build every other gate with nothing but NOR gates.'],
  programma: ['Program', null, null, 'A list of instructions that a computer carries out step by step.', 'The program counter always points at the next instruction. A jump instruction sets the counter back, so part of the program repeats. That is called a loop.'],
  multimeter: ['Multimeter', 'meter', 'multimeter', 'A little box with a knob and two probes, a red one and a black one. It shows how much voltage there is between two places, and beeps when a wire is whole.', 'With the knob you choose what you measure: voltage (volts), current (amperes) or resistance (ohms). The beep test checks whether there is a connection. You measure voltage beside a part, with the power on; the beep test and measuring resistance you do with the power disconnected.'],
  datasheet: ['Datasheet', null, null, 'The manual of a part, written by the factory.', 'Contains the pinout and the maximum voltage and current. Search for the type number plus the word datasheet.'],
};

/** title, sub, soon */
const chapters: Record<number, [string, string, string[]?]> = {
  15: ['What a computer does', 'Three short lessons without parts: understand first, then build'],
  0: ['Before you start', 'Get to know your parts and the board'],
  1: ['Light', 'Lights, buttons and current that switches itself'],
  2: ['Smart circuits', 'Circuits that answer a question'],
  3: ['Calculator', 'Counting and adding with lights'],
  4: ['Memory', 'Lights that remember and a ticker that runs by itself'],
  5: ['Computer', 'A counter, a register, subtracting and your own program'],
  7: ['The big calculator', 'Plus, minus, times and divide with numbers up to 255'],
  8: ['The computer of Schakel', 'A real 8-bit computer with a memory chip'],
  9: ['From your computer to your laptop', 'Every part of an ordinary PC, and what you already built of it'],
  14: ['Calculating with lights', 'Extra route: from a switch and a light to plus, minus, times and divide'],
  13: ['Networks and security', 'How computers talk to each other, and how to keep that safe'],
  11: ['Building a PC', 'Put a real PC together yourself, step by step'],
  10: ['How AI works', 'How a computer learns from examples, from one neuron to a chatbot'],
  16: ['From computer to software', 'Extra route: how words become instructions, apps share one processor and a game draws a world'],
  17: ['Under the hood of AI', 'Extra route: from measuring mistakes to attention in a language model, with a specialist route through the maths under AI'],
  6: ['Own chips', 'Extra route: build what is inside a block yourself'],
  12: ['Even deeper', 'Extra route: make your own brake, switch and relay, and see how a chip is made'],
  18: ['Specialist route: electronics and digital engineering', 'Extra route at Technical level: work out what you built yourself, the way a vocational course teaches it'],
  [GESCHIEDENIS_CHAPTER_ID]: [GESCHIEDENIS_CHAPTER.title[1], GESCHIEDENIS_CHAPTER.sub[1]],
  [TOEKOMST_CHAPTER_ID]: [TOEKOMST_CHAPTER.title[1], TOEKOMST_CHAPTER.sub[1]],
  [IDEEEN_CHAPTER_ID]: [IDEEEN_CHAPTER.title[1], IDEEEN_CHAPTER.sub[1]],
  [APP_CHAPTER_ID]: [APP_CHAPTER.title[1], APP_CHAPTER.sub[1]],
  [BEV_CHAPTER_ID]: [BEV_CHAPTER.title[1], BEV_CHAPTER.sub[1]],
  ...Object.fromEntries(PAD_VERHALEN.map((v): [number, [string, string]] => [v.id, [v.titel[1], v.sub[1]]])),
};

function need<T>(value: T | undefined, what: string): T {
  if (value === undefined) throw new Error('Geen Engelse tekst voor ' + what);
  return value;
}
function same(a: number, b: number, what: string): void {
  if (a !== b) throw new Error('De Engelse tekst van ' + what + ' heeft ' + a + ' regels, de Nederlandse ' + b);
}

export const en: Content = {
  checked: checkedSince('en'),
  parts: Object.fromEntries(Object.entries(nl.parts).map(([id, p]) => {
    const [name, what, spec, note] = need(parts[id], 'onderdeel ' + id);
    return [id, { ...p, name, what, spec, note }];
  })),
  glossary: Object.fromEntries(Object.entries(nl.glossary).map(([id]) => {
    const chip = chipGlossary('en')[id];
    if (chip) return [id, chip];
    const vak = enVaktermen[id];
    if (vak) return [id, vak];
    const [t, kid, inline, s, x] = need(glossary[id], 'begrip ' + id);
    return [id, { t, s, x, ...(kid ? { kid } : {}), ...(inline ? { inline } : {}) }];
  })),
  chapters: nl.chapters.map((c) => {
    const [title, sub, soon] = need(chapters[c.id], 'hoofdstuk ' + c.id);
    return { ...c, title, sub, ...(c.soon ? { soon: need(soon, 'wat volgt in hoofdstuk ' + c.id) } : {}) };
  }),
  lessons: nl.lessons.map((l) => {
    if (l.id >= 18 && l.id <= 20) {
      const e = workshop(l.id,1);
      return { ...e, steps: e.steps.map((s,i) => ({...s, add:l.steps[i].add})) };
    }
    const big = calculator(nl.lessons.find((x) => x.slug === 'rekenen-tot-255')!).en.find((x) => x.slug === l.slug);
    if (big) return big;
    const pc = computer().en.find((x) => x.slug === l.slug);
    if (pc) return pc;
    const e = need(lessons[l.slug], 'les ' + l.slug);
    same(e.steps.length, l.steps.length, 'de stappen van ' + l.slug);
    same(e.help.length, l.help.length, 'de hulp van ' + l.slug);
    same(e.deeper.length, l.deeper.length, 'de verdieping van ' + l.slug);
    same(e.predict.opts.length, l.predict.opts.length, 'de antwoorden van ' + l.slug);
    return {
      ...l,
      title: e.title, tech: e.tech, goal: e.goal, tryText: e.tryText, snap: e.snap, challenge: e.challenge, coach: e.coach, intro: e.intro,
      ...(l.expect ? { expect: need(e.expect, 'de verwachting van ' + l.slug) } : {}),
      predict: { ...l.predict, ...e.predict },
      steps: l.steps.map((s, i) => ({ ...s, text: e.steps[i][0], why: e.steps[i][1], without: e.steps[i][2] })),
      inputs: l.inputs.map((i) => { const x = e.inputs?.[i.id]; return x ? { ...i, label: x[0], ...(x[1] ? { on: x[1] } : {}), ...(x[2] ? { off: x[2] } : {}) } : i; }),
      say: e.say,
      help: e.help.map(([q, fix]) => ({ q, fix })),
      deeper: l.deeper.map((d, i) => ({ ...d, h: e.deeper[i][0], p: e.deeper[i][1] })),
    };
  }),
};

