/** English texts per age level. See niveaus.ts. In English the parts are called board, light, brake, button, valve, block, bucket and gatekeeper; the real name follows in brackets. */
import type { LevelTexts } from './niveaus.ts';

export const niveausEn: LevelTexts = {
  'je-spullen': {
    bouwer: { learn: 'You recognise every part by its shape and know what it does in a circuit.', snap: 'You now know the building blocks: brake (resistor), light (LED), button (switch), valve (transistor), block (chip) and bucket (capacitor). Every lesson says which part goes in which hole, so there is nothing to memorise.' },
    maker: { learn: 'Component overview: passive (resistor, capacitor, LDR), active (NPN transistor, 74HC logic, NE555) and the LED as indicator.', snap: 'All circuits run on 5 V. LEDs always get a series resistor; chips are 74HC family (CMOS) and take power on their corner pins.' },
  },
  'het-prikbord': {
    bouwer: { learn: 'You know which holes are connected under the board (breadboard) and how to use that to connect parts without soldering.', snap: 'In every row, five holes (a to e, and f to j) share one metal strip. The gap in the middle separates the two halves so a chip can sit across it. The plus and minus rails run the full length.' },
    maker: { learn: 'How a breadboard is connected inside: rows of five contacts per half, split by the DIP channel, with continuous power rails.', snap: 'Each row of five is one node. The channel is exactly 0.3 inch wide for DIP packages. Note: on some long boards the rails are split halfway.' },
  },
  'je-eerste-lampje': {
    bouwer: { learn: 'A circuit must be closed, and a brake (resistor) limits the current through the light (LED).', snap: 'Current flows from plus through the resistor and the LED back to minus. The LED only lets current through one way: long leg (anode) to plus. The 220 ohm resistor keeps the current at about 14 milliamps.' },
    maker: { learn: 'Closed loop, diode behaviour of the LED and sizing the series resistor with Ohm’s law.', snap: 'I = (5 V − 2 V) / 220 Ω ≈ 14 mA, well under the 20 mA of a standard LED. Without a series resistor only the internal resistance of supply and LED sets the current, and that ends badly.' },
  },
  'meten-en-fouten-zoeken': {
    bouwer: { learn: 'You measure voltage with a multimeter and use it to find a break in the circuit.', snap: 'A multimeter set to 20 V measures the voltage difference between its two probes. There are 5 V across the power supply, about 2 V across the LED and the rest across the resistor. The beep test checks whether there is a connection; you always do it with the power disconnected.' },
    maker: { learn: 'Measuring voltage across components, Kirchhoff’s voltage law in practice and finding faults by measuring along the circuit.', snap: 'The sum of the voltages around a closed loop is zero: 5 V = 2 V (LED) + 3 V (resistor). Measure relative to minus along the loop; where the voltage drops away, that is the break. The beep test measures a low resistance and you only do it with the power off.' },
  },
  'de-seinlamp': {
    bouwer: { learn: 'A button (switch) opens and closes the circuit. A computer calls closed 1 and open 0.', snap: 'The button is a break in the circuit that your finger closes. Two states, on and off, are enough to pass on information: that is why a computer works with ones and zeros.' },
    maker: { learn: 'A mechanical switch as a binary input, and why two states are the basis of digital logic.', snap: 'A tactile switch shorts two pairs of pins. In digital circuits such a contact usually gets a pull-up or pull-down resistor, so the input never floats.' },
  },
  'de-onzichtbare-vinger': {
    bouwer: { learn: 'A valve (transistor) is a switch you control with a tiny current instead of your finger.', snap: 'A small current into the base of the NPN transistor lets a much larger current flow from collector to emitter. That way one circuit can control another. A processor is made of billions of such switches.' },
    maker: { learn: 'The NPN transistor as a switch: base current controls collector current, with a base resistor to limit the base current.', snap: 'With 10 kΩ at the base about (5 − 0.7) / 10,000 ≈ 0.4 mA flows into the base. With a gain well over 100 that is plenty to drive the LED current fully into saturation.' },
  },
  'het-nachtlampje': {
    bouwer: { learn: 'A sensor can take the place of your finger: a light sensor (LDR) controls the transistor based on light.', snap: 'The LDR and the 100k resistor form a voltage divider. In light the LDR is low and pulls the base to minus, so the transistor stays shut. In the dark the LDR goes high and the 100k opens the transistor.' },
    maker: { learn: 'An LDR in a voltage divider as light-dependent control voltage for an NPN switch.', snap: 'The base sees Vb = 5 V · R_LDR / (R_LDR + 100 kΩ). In daylight (a few kΩ) Vb stays well below 0.6 V; in the dark (over 1 MΩ) it rises above it. The switching point moves with the fixed resistor.' },
  },
  'het-berichtje-over-de-draad': {
    bouwer: { learn: 'A shift register turns bits arriving one after another into bits side by side. That is how the receiver of every network works.', snap: 'Four D flip-flops in a chain, with one shared clock. At every rising edge each box takes over the output of the one before it. After four ticks a whole nibble is ready.' },
    maker: { learn: 'A 4-bit SIPO shift register from two 74HC74s, as the basis of serial communication (UART, SPI).', snap: 'All flip-flops clock synchronously; because Q’s propagation delay exceeds D’s hold time, data moves exactly one position. SPI uses a separate clock wire (SCLK), a UART agrees a baud rate and synchronises on a start bit.' },
  },
  'de-toonzoemer': {
    bouwer: { learn: 'An NE555 as an oscillator with a small bucket: it ticks so fast that a buzzer turns it into a tone. A knob as a brake chooses the frequency.', snap: 'The 100 nF bucket charges through R1 (1k) and R2 (the knob) up to two thirds of 5 V and discharges through R2 down to one third. The frequency is 1.44 ÷ ((R1 + 2 × R2) × C): with R2 = 6 kΩ about 1100 Hz, with 4 kΩ about 1600 Hz. So a smaller brake gives a higher tone.' },
    maker: { learn: 'An astable NE555 in the audible range, with a potentiometer as R2 and a passive buzzer through a series resistor on the output.', snap: 'f = 1.44 ÷ ((R1 + 2·R2)·C), with duty cycle (R1 + R2) ÷ (R1 + 2·R2). The output is a square wave driving the coil of the buzzer; the overtones at 3f, 5f and 7f give the sharp sound. R1 limits the discharge current of pin 7 when R2 goes to zero.' },
  },
  'het-neuron-met-stroomremmen': {
    bouwer: { learn: 'A neuron with real weights: each input sends current through a brake, together the currents make one voltage, and a comparator says yes above the threshold.', snap: 'Row 7 is a weighted average: U = 5 V × (sum of the weights that are on) ÷ (sum of all weights), with weight = 1 ÷ resistance. The knob gives 2 or 3 volts as threshold. The LM393 says yes when the sum is higher.' },
    maker: { learn: 'An analogue perceptron: weights as conductances, adding up via Kirchhoff’s law, and a comparator as step function.', snap: 'With conductances gᵢ = 1/Rᵢ, U = 5 V · Σ gᵢxᵢ / Σ gᵢ (Kirchhoff’s current law at the node). That is Σ wᵢxᵢ with wᵢ = gᵢ/Σg. The LM393 outputs 1 when U > θ, with θ from the potentiometer. Analogue AI chips (in-memory computing) do matrix multiplications like this with columns of resistors.' },
  },
  'het-neuron': {
    bouwer: { learn: 'A neuron adds up its inputs with weights and says yes from a threshold. With gates you build the simplest one: the majority of three.', snap: 'M = AB + BC + AC. Three AND gates make the pairs, two OR gates combine them. That is exactly a neuron with weights 1, 1, 1 and threshold 2.' },
    maker: { learn: 'A majority function as a threshold gate, and how it relates to a perceptron.', snap: 'A perceptron outputs 1 when Σ wᵢxᵢ ≥ θ. With w = (1, 1, 1) and θ = 2 that is the majority M = AB + BC + AC. Threshold gates are more powerful than single AND/OR, but XOR is impossible with one neuron: that needs layers.' },
  },
  'het-lekkende-emmertje': {
    bouwer: { learn: 'A capacitor holds charge and lets it drain slowly through a resistor. That is how DRAM keeps a bit.', snap: 'After Refresh the capacitor is at 5 V. Through the 100k resistor the charge flows into the base, so the transistor keeps conducting for a while. When the voltage drops below about 0.6 V, the light goes out. That is why working memory refreshes every bit about every 64 milliseconds.' },
    maker: { learn: 'A DRAM cell as an RC discharge: storage as charge on a capacitor, read through an NPN buffer, with refreshing as the answer to leakage.', snap: 'τ = RC = 100 kΩ · 100 µF ≈ 10 s, loaded by the diode between base and emitter. A real DRAM cell is a tiny capacitor with one MOSFET; leakage means every cell is refreshed about every 64 ms, and a sense amplifier restores the full charge on every read.' },
  },
  'het-alarm': {
    bouwer: { learn: 'With two transistors you make a gatekeeper (logic gate): a circuit that answers a yes-no question. This one is called NAND.', snap: 'Two transistors in series only conduct if both bases get current. Then the LED is bypassed and goes off. In every other case it lights: that is NAND, not-and. With NAND gates alone you can build any other gate.' },
    maker: { learn: 'An RTL-style NAND gate with two NPN transistors in series, and why NAND is universal.', snap: 'The series transistors form the pull-down path; the LED sits in parallel with it. Output low only for A·B. NAND is functionally complete: NOT, AND, OR and XOR can all be built from it.' },
  },
  'het-geheime-slot': {
    bouwer: { learn: 'A block (chip) holds ready-made gates. The 74HC08 holds four AND gates: 1 only if both inputs are 1.', snap: 'The 74HC08 needs power on pin 14 (plus) and pin 7 (minus). Each AND gate has two inputs and one output. Inside are transistors, just like in your alarm, but a thousand times smaller.' },
    maker: { learn: 'Working with a 74HC logic chip: power, pinout and the AND truth table.', snap: 'The 74HC08 is a quad 2-input CMOS AND. Tie unused inputs to a fixed level, or they may float and draw current. An output can drive an LED with a 1 kΩ series resistor easily.' },
  },
  'de-traplamp': {
    bouwer: { learn: 'The XOR gate gives 1 when its inputs differ. That is exactly how a stair light works.', snap: 'XOR means exclusive or: one of the two, but not both. Flip one switch and the output always changes. In addition, XOR gives the digit below the line.' },
    maker: { learn: 'The 74HC86 (quad XOR) and XOR’s role as sum bit and as programmable inverter.', snap: 'A ⊕ B = 1 when A ≠ B. XOR with a fixed 1 inverts, with a fixed 0 passes through: you use that later to subtract with the same adder.' },
  },
  'geheimtaal-van-lampjes': {
    bouwer: { learn: 'Binary counting: each bit is worth twice the bit to its right.', snap: 'With n bits you make 2ⁿ different numbers: with 4 bits 0 to 15, with 8 bits 0 to 255. A computer stores everything this way, including letters, colours and sound.' },
    maker: { learn: 'Positional notation in base 2, the range of n bits and the link to hexadecimal.', snap: 'Value = Σ bᵢ · 2ⁱ. Four bits make one hexadecimal digit (0 to F), which is why programmers write bytes as two hex digits, like 0xFF for 255.' },
  },
  'optellen-met-lampjes': {
    bouwer: { learn: 'A half adder adds two bits with an XOR (the sum) and an AND (the carry).', snap: 'The XOR gives the sum: 1 if exactly one input is 1. The AND gives the carry to the next column: 1 if both are 1. 1 + 1 is 10 in binary: sum 0, carry 1.' },
    maker: { learn: 'The half adder: S = A ⊕ B, C = A · B.', snap: 'A half adder has no carry input, so you can only use it for the least significant bit. The next columns need a full adder.' },
  },
  'drie-ingangen': {
    bouwer: { learn: 'A full adder adds three bits: A, B and the carry from the previous column.', snap: 'With three inputs the sum can be 0 to 3. The sum light is the ones bit, the carry light is worth two and moves to the next column.' },
    maker: { learn: 'The full adder: S = A ⊕ B ⊕ Cin, Cout = A·B + Cin·(A ⊕ B), built here from XOR and NAND gates.', snap: 'The carry expression can be built from NAND gates because A·B + C·D equals NAND(NAND(A,B), NAND(C,D)). That way you only need two kinds of chip.' },
  },
  'twee-kolommen': {
    bouwer: { learn: 'Two adders side by side add two-bit numbers, because the carry goes from the first to the second.', snap: 'The carry from column 1 becomes the third input of column 2. There it is worth two. Adding on paper works the same way: what does not fit moves one place to the left.' },
    maker: { learn: 'A 2-bit ripple-carry adder from a half adder and a full adder.', snap: 'In a ripple-carry adder the carry must pass through every stage: delay grows linearly with the number of bits. Fast processors therefore use carry-lookahead.' },
  },
  'de-rekenmachine': {
    bouwer: { learn: 'The 74HC283 holds four full adders in a row: a 4-bit adder in one chip.', snap: 'You set two numbers from 0 to 15 with switches, and five LEDs show the sum from 0 to 30. The fifth light is the carry from the last column and is worth 16.' },
    maker: { learn: 'The 74HC283 4-bit binary full adder with fast carry, and how to cascade it.', snap: 'The 74HC283 has internal carry-lookahead, so it is faster than four separate full adders. C4 is carry-out; connect it to C0 of a second chip for 8 bits.' },
  },
  'cijfers-op-een-schermpje': {
    bouwer: { learn: 'A decoder translates a binary number into the seven segments of a digit.', snap: 'The 74HC4511 takes a four-bit number (0 to 9) and switches on the right segments a to g. Each segment is an LED. Here all segments share one resistor, in their common minus connection.' },
    maker: { learn: 'The 74HC4511 BCD-to-7-segment latch/decoder/driver on a common-cathode display.', snap: 'The 4511 only shows BCD 0 to 9; codes 10 to 15 blank the display. LE latches the input, BI blanks the display and LT lights all segments for testing.' },
  },
  'het-lampje-dat-onthoudt': {
    bouwer: { learn: 'Memory comes from feedback: two NAND gates that use each other’s output as input.', snap: 'This is an SR latch. A short signal on SET or RESET puts it in one state, and then the feedback holds that state. This is the smallest memory there is: one bit.' },
    maker: { learn: 'The SR latch from two cross-coupled NAND gates (active-low inputs) and the forbidden state.', snap: 'With S̄ = R̄ = 1 the latch holds its state. S̄ = R̄ = 0 at once forces both outputs high; release both at the same moment and the final state is undefined.' },
  },
  'de-tikker': {
    bouwer: { learn: 'The NE555 makes a clock: a bucket (capacitor) charges and discharges, again and again.', snap: 'The capacitor charges through the resistors up to two thirds of the supply and then discharges to one third. Every round the output flips. The bigger the capacitor or resistor, the slower the clock.' },
    maker: { learn: 'The NE555 as an astable multivibrator and the RC time constant.', snap: 'f ≈ 1.44 / ((R1 + 2·R2) · C). The capacitor swings between ⅓ and ⅔ Vcc, so the frequency barely depends on the supply voltage.' },
  },
  'het-geheugenvakje': {
    bouwer: { learn: 'A D flip-flop remembers one bit and only looks at its input at the moment of the clock pulse.', snap: 'The 74HC74 copies the value of D on the rising edge of the clock and holds it until the next edge. That is why everything in a computer happens to the beat of the clock.' },
    maker: { learn: 'The edge-triggered D flip-flop (74HC74) with asynchronous set and reset.', snap: 'Q follows D only on the rising clock edge. Set and reset act immediately and are active low. Respect setup and hold time around the edge, or the flip-flop can go metastable.' },
  },
  'de-teller': {
    bouwer: { learn: 'A binary counter is a row of flip-flops that counts one up on every clock pulse.', snap: 'The 74HC161 counts from 0 to 15 and then starts again. The NE555 provides the ticks. In a processor such a counter points to the instruction whose turn it is: the program counter.' },
    maker: { learn: 'The 74HC161 synchronous 4-bit counter with load and reset, as a program counter.', snap: 'Synchronous means all flip-flops switch on the same clock edge, so no ripple glitches. The parallel load input lets you jump to an address, the basis of a jump instruction.' },
  },
  'het-getal-dat-blijft-staan': {
    bouwer: { learn: 'A register is a row of flip-flops with a shared clock that together store a number.', snap: 'All flip-flops get the same SAVE signal and so take their bit at the same time. A processor has a handful of registers holding the numbers it is working with right now.' },
    maker: { learn: 'A parallel register from D flip-flops with a shared clock.', snap: 'A register is n D flip-flops with a common clock. A real CPU usually adds an enable, so a register only loads when the control logic says so.' },
  },
  'plus-en-min': {
    bouwer: { learn: 'Subtracting is adding the two’s complement: invert all bits of B and add 1.', snap: 'The XOR gates invert B when Subtract is 1. That same signal goes to the adder’s carry input and adds 1. A + (not B) + 1 is exactly A − B.' },
    maker: { learn: 'An adder/subtractor: two’s complement via XOR on B and the carry-in of the 74HC283.', snap: 'A − B = A + B̄ + 1. The mode line drives both the XORs and C0. When subtracting, C4 = 1 means no borrow, so A ≥ B.' },
  },
  'de-computer-op-je-scherm': {
    bouwer: { learn: 'A computer consists of a clock, a program counter, program memory, an arithmetic unit and registers.', snap: 'The clock ticks, the program counter points to an instruction, the control carries it out with the arithmetic unit and the registers. Change the program and the same hardware does something else.' },
    maker: { learn: 'The fetch-execute cycle in a minimal programmable machine.', snap: 'This is essentially a small Von Neumann-like machine: PC → memory → instruction → ALU → accumulator. The instruction set decides what the machine can do; the program decides what it does.' },
  },
  'eerste-programma': {
    bouwer: { learn: 'You build a program counter and a program memory out of wires, and watch a program run step by step.', snap: 'The 74HC4017 sets one output high per step. The wires you plug in choose which action happens at each step. Your program lives in the wiring: that is how the first computers worked too.' },
    maker: { learn: 'Hardwired program memory: a 74HC4017 ring counter as sequencer, with wires as instruction bits.', snap: 'The 4017 is a one-hot decade counter: exactly one active output per clock. Each wire to a control line is one bit of microcode. Replace the wires with an EEPROM and you have real program memory.' },
  },
  'rekenen-tot-255': {
    bouwer: { learn: 'Two 4-bit adders in a row form an 8-bit adder and subtractor, for numbers from 0 to 255.', snap: 'The carry from the first 74HC283 goes to the carry input of the second. There it is worth 16. With the XOR gates in front, the same circuit can subtract too.' },
    maker: { learn: 'Cascading two 74HC283s into an 8-bit ALU core with two’s complement subtraction.', snap: 'C4 of the low nibble goes to C0 of the high nibble. For subtraction the mode line drives all eight XORs and C0 of the low nibble. Signed overflow shows when the carry into and out of the sign bit differ.' },
  },
  'de-telmachine': {
    bouwer: { learn: 'An accumulator is a register that catches the result of the arithmetic unit, so you can keep calculating.', snap: 'The adder computes memory plus B. On the clock pulse of = the register takes that result. That way the answer builds up step by step, and the intermediate result is kept.' },
    maker: { learn: 'An accumulator architecture: ALU output fed back through a register to its own input.', snap: 'Acc ← Acc + B on every clock edge. This is the datapath of an accumulator machine; most early processors, like the 6502, have such an accumulator as their central register.' },
  },
  'keer-met-de-tikker': {
    bouwer: { learn: 'Multiplying is repeated adding: a counter counts down, and a flip-flop says when the machine is done.', snap: 'On = the counter loads the number of times and the accumulator becomes 0. Each tick the arithmetic unit adds B and the counter counts one down. At 0 the BUSY flip-flop stops the machine. A processor without a multiplier works like this too.' },
    maker: { learn: 'Multiplication by repeated addition with a 74HC193 down-counter and a control flip-flop.', snap: 'The number of clock cycles equals the multiplier, so O(n). Real processors use shift-and-add (O(bits)) or a hardware multiplier. The principle of datapath plus control is the same.' },
  },  'delen-met-rest': {
    bouwer: { learn: 'Dividing is repeated subtracting: the counter counts how often B fits in the memory, and the carry of the adder says when it no longer fits.', snap: 'Each tick the arithmetic unit subtracts B and the counter counts one up. As soon as the adder would have to borrow, the carry becomes 0 and the BUSY flip-flop stops the machine. The counter is the quotient, the accumulator the remainder.' },
    maker: { learn: 'Dividing whole numbers with remainder by repeated subtraction, using the ALU carry-out as a comparator.', snap: 'For A − B in two’s complement, C4 = 1 exactly when A ≥ B (no borrow). That is the stop condition. The number of cycles is the quotient, so O(n); real processors divide by shifting and subtracting, like long division, in O(bits) steps.' },
  },  'drie-cijfers-op-een-rij': {
    bouwer: { learn: 'You turn a binary number into decimal by counting: a copy counts down, three decade counters count up.', snap: 'The copy (two 74HC193) takes over the counter and counts down on a fast clock. At every step three 74HC192 count up, and after 9 they give their neighbour a tick. At 0 the 74HC4511s take over the digit and hold it.' },
    maker: { learn: 'Binary-to-BCD conversion by counting down, with a cascade of 74HC192 decade counters and latched 74HC4511 decoders.', snap: 'The conversion takes n clock cycles plus three for loading and clearing, so at most 258 on a 555 of about 700 Hz: roughly 0.4 s at most. LE on the borrow output keeps you from seeing the intermediate states.' },
  },  'de-rekenmachine-van-255': {
    bouwer: { learn: 'An instruction register remembers which operation you chose: two bits for +, −, × and ÷.', snap: 'Four buttons go through OR gates to two bits: Subtract and Multiply. A 74HC74 clocks those bits in as soon as you press a button. The control reads the register instead of the old switch wires.' },
    maker: { learn: 'A 2-bit instruction register with an encoder, replacing manual mode lines.', snap: 'The OR encoder supplies the opcode and a strobe (any key) that clocks both D flip-flops; the opcode is stable before the clock edge, and bounce keeps clocking in the same value. 00 = ADD, 10 = SUB, 01 = MUL, 11 = DIV: the control decodes the opcode into control signals.' },
  },
  'de-geheugenchip': {
    bouwer: { learn: 'A memory chip (RAM) keeps a number in every place. Four address bits choose one of the sixteen places.', snap: 'When reading, the chip puts the contents of the chosen place on the bus. When writing, the 74HC245 opens and puts your number on the bus, and WE low makes the chip store it. Only one block at a time may talk on the bus.' },
    maker: { learn: 'An SRAM (AS6C1008) with a tri-state buffer (74HC245) on a shared 8-bit data bus.', snap: 'Read: CE low, CE2 high, OE low, WE high; the SRAM drives the bus. Write: WE low disables the SRAM outputs and the 245 drives the bus. Bus contention happens when two tri-state drivers are active at once; the control must always prevent that.' },
  },
  'de-programmateller': {
    bouwer: { learn: 'A program counter points at the place whose turn it is. A chooser decides whether you or the counter makes the address.', snap: 'The 74HC161 moves one on at every tick. The 74HC157 lets your wires or the counter through to the address pins of the memory chip. That way the computer reads its program place by place.' },
    maker: { learn: 'A 4-bit program counter (74HC161) with a 2:1 multiplexer (74HC157) on the address bus.', snap: 'The PC increments on the rising clock edge (ENP/ENT high, LOAD high); CLR is asynchronous. The mux selects between manual address entry and the PC, like the run/program switch of early home-built computers. A JMP will later become a synchronous LOAD of the PC.' },
  },
  'halen-en-doen': {
    bouwer: { learn: 'Every instruction takes two ticks: Fetch puts the instruction in the instruction register, Do carries it out.', snap: 'A 74HC74 changes phase at every tick. At Fetch the instruction register (two 74HC161) loads the bus and the program counter moves one on. At Do the register holds the instruction for the control.' },
    maker: { learn: 'A two-phase fetch-execute cycle with a toggle flip-flop and an 8-bit instruction register.', snap: 'The 74HC74 is wired as a T flip-flop (D = /Q). /Q drives ENP/ENT of the PC, Q drives LOAD of the IR (active low), so both act on the same edge: IR ← M[PC], PC ← PC + 1. The high nibble is the opcode, the low nibble the operand address.' },
  },
  'de-vertaler': {
    bouwer: { learn: 'A decoder turns the big half of the instruction into one control wire. Load and Show are your first instructions.', snap: 'At Do the 74HC138 makes exactly one output low. Output 1 makes the working number load the bus, output 5 makes the output take over the working number. A second chooser sends the place from the instruction to the memory at Do.' },
    maker: { learn: 'Instruction decoding with a 74HC138, gated by the execute phase, plus an address mux for the operand.', snap: 'The opcode (IR[6:4]) goes to A0-A2, IR[7] to /E1 so opcodes 8-15 do nothing, and the execute phase to E3. The active-low outputs go straight to /LOAD of the registers. In the execute phase a 157 selects IR[3:0] as the memory address: direct addressing.' },
  },
  'rekenen-uit-het-geheugen': {
    bouwer: { learn: 'A calculating heart (ALU) computes the working number plus or minus a number from the memory.', snap: 'The 74HC86 flip the number from the bus at Minus, the 74HC283 add. Two 74HC157 pass the bus at Load and the sum at Plus and Minus to the working number. A 74HC08 makes the working number load at all three instructions.' },
    maker: { learn: 'An 8-bit ALU (two’s complement add/sub) in an accumulator architecture, with a mux for the accumulator source.', snap: 'Opcode bit 4 is SUB (XOR inversion plus carry-in), opcode bit 5 selects ALU output or bus. /LOAD_A = /Y1 AND /Y2 AND /Y3. The carry-out of the high nibble is the overflow or no-borrow signal for a later conditional jump.' },
  },
  'springen-bewaren-en-stoppen': {
    bouwer: { learn: 'With Store, Jump, Jump if over and Stop your computer can remember, repeat and decide.', snap: 'A second 74HC245 puts the working number on the bus at Store. At Jump the program counter loads the place from the instruction. A flag remembers Over from the last Plus or Minus, and only then does Jump if over jump. Stop holds back the tick of the Phase box.' },
    maker: { learn: 'STA through a second tri-state buffer, JMP/JC as a synchronous PC load, a carry flag and HLT through clock gating.', snap: 'WE = /Write AND /Y4, OE of the 245 = /Y4. /LOAD_PC = /Y6 AND NAND(NOT /Y7, C). The carry flag (a 161 as a 1-bit register) only loads at /Y2 AND /Y3. HLT: CLK_phase = tick AND /Y0, so the machine freezes in the execute phase of opcode 0.' },
  },
  'jouw-programma': {
    bouwer: { learn: 'With a clock your computer runs by itself. With a loop you make times out of plus and a counter.', snap: 'An NE555 gives the ticks, the Auto wire chooses between ticker and button. The program adds 6 seven times, stores the answer so far at place 13 and counts a counter at place 12 down until Jump if over no longer jumps.' },
    maker: { learn: 'An astable 555 as the system clock and multiplication in software with a loop.', snap: 'The program uses memory variables for the product and the loop counter, because there is only one register. The loop runs n + 1 times because JC after SUB jumps as long as there is no borrow (counter ≥ 1 before the subtraction). About 14 clocks per iteration: CPI 2, seven instructions.' },
  },
  'geheugen-dat-blijft': {
    bouwer: { learn: 'Working memory forgets everything without power, an EEPROM does not. You put your program in and it stays.', snap: 'The AT28C256 fits two rows lower in the footprint of the old chip. It only writes when pin 22 is high: the 74HC14 inverts the write wire for pin 22 and back again for pin 27. Without power the registers forget everything, the memory does not.' },
    maker: { learn: 'A parallel EEPROM (AT28C256) as program memory in the same footprint as the SRAM.', snap: 'You write a byte with /WE while /OE is high (otherwise it does not write). /OE = NOT /WE through one inverter, /WE delayed through a second, so /OE rises before /WE falls. Writing one byte takes at most 10 ms; while writing, reading returns bit 7 inverted, so you can see when it is done. With a clock around 1 Hz it is done well in time.' },
  },
  'het-toetsenbord': {
    bouwer: { learn: 'Sixteen keys become a number of four bits. Two keys together fill a memory place.', snap: 'Two 74HC148 turn the keys into a number, a NAND says there is a key. Then two 74HC161 shift the typed number up four bits and put the new key at the bottom. A brake and a disc in front of the 74HC14 stop the bouncing.' },
    maker: { learn: 'A 16-key hex keypad with two cascaded 74HC148 priority encoders and an 8-bit nibble shift register made from two 74HC161.', snap: 'Outputs active low: bit = NAND(A_hi, A_lo), bit 3 = NOT GS_hi, strobe = NAND(GS_hi, GS_lo). EO_hi → EI_lo gives priority to 8-15. Strobe through RC 100k/100 nF (10 ms) and two Schmitt inverters to CLK of both 161s in parallel load, so Q_lo → D_hi gives a nibble shift.' },
  },
  'het-lettervenster': {
    bouwer: { learn: 'Letters are numbers. A screen with its own little chip draws a letter for every number.', snap: 'Show puts the working number on the screen as a letter. Command (208) is Show with bit 7: then the screen reads the working number as an instruction, like 12 for on and 1 for clear. A 74HC00 makes E from output 5 of the translator and RS from bit 7.' },
    maker: { learn: 'An HD44780 LCD in 8-bit mode on the accumulator, with E from the decoder and RS from IR7.', snap: 'E = NOT /Y5, so E is high during execute of opcode 5/13 and falls on the clock that ends execute; data (A) and RS (NOT IR7) are stable then. IR7 no longer goes to /E1 of the 138, so opcodes 8-15 alias 0-7. After power-on the display is off (0x0C needed); 1-line mode is enough for 16 characters.' },
  },
  'spring-als-nul': {
    bouwer: { learn: 'A zero flag says whether the working number is 0. Jump if zero only jumps then.', snap: 'Seven OR gates in two 74HC32 turn the eight bits of the working number into one signal: 0 when everything is 0. Bit 7 of the instruction uses two NAND gates to choose whether the jump looks at that signal or at the flag.' },
    maker: { learn: 'A zero flag as a NOR over the eight bits of the accumulator, and a conditional jump: opcode 7 with IR7 on jumps on zero.', snap: 'Not-zero = OR tree over A0-A7 (seven OR gates with two inputs). Jumping = NAND(NAND(/IR7, C), OR(/IR7, not-zero)): a 2:1 mux from spare gates. The flag is not latched but made from the accumulator all the time. That works here because only LDA, ADD and SUB write the accumulator. Opcode 0xF? jumps on zero, 0x7? on carry.' },
  },



  'de-omkeerder': {
    bouwer: { learn: 'With one transistor you make a NOT gate: the output is always the opposite of the input.', snap: 'Press, and the transistor conducts and the current takes the short way past the LED. Release, and the current flows through the LED. 1 becomes 0 and 0 becomes 1.' },
    maker: { learn: 'An RTL inverter with a single NPN transistor bypassing the LED.', snap: 'In saturation only about 0.2 V drops across the transistor, far below the LED’s threshold, so it goes off. The resistor to plus keeps the transistor from shorting the supply.' },
  },
  'het-rustlampje': {
    bouwer: { learn: 'Two transistors in parallel make a NOR gate: the output is 1 only if neither input is 1.', snap: 'Each transistor is its own path past the LED. One conducting transistor is enough to bypass the LED. Only when nobody presses does it light: not-or, NOR. NOR is universal too.' },
    maker: { learn: 'The RTL NOR gate with parallel NPN transistors, and NOR as a universal gate.', snap: 'Parallel pull-down paths give NOR, series paths give NAND. Like NAND, NOR is universal: with only NOR gates you can build any circuit.' },
  },
  'het-slot-zonder-chip': {
    bouwer: { learn: 'An AND gate is a NAND gate followed by a NOT gate, and here you build it yourself from transistors.', snap: 'On the right, two transistors in series make a NAND. On the left, one transistor inverts it. Together that gives AND, exactly what is inside the 74HC08, but from separate parts.' },
    maker: { learn: 'An AND gate from discrete transistors: NAND followed by an inverter.', snap: 'In CMOS, AND is always NAND plus inverter too, because a single CMOS stage inverts by nature. That is why NAND and NOR are the cheapest gates on a chip.' },
  },  'de-bel-voor-en-achter': {
    bouwer: { learn: 'An OR gate is a NOR gate followed by a NOT gate, and here you build it yourself from transistors.', snap: 'On the right, two transistors in parallel make a NOR. On the left, one transistor inverts it. Together that gives OR, exactly what is inside the 74HC32, but from separate parts.' },
    maker: { learn: 'An OR gate from discrete transistors: NOR followed by an inverter.', snap: 'Parallel pull-down paths give NOR; the inverter turns it into OR. You must not tie two gate outputs together directly (wired-OR), which is why the transistors keep the inputs separate here.' },
  },
  'de-traplamp-zonder-chip': {
    bouwer: { learn: 'An XOR gate from five transistors: two paths around the light, one for both off and one for both on.', snap: 'Two parallel transistors make NOR(A, B). That drives a third transistor that bypasses the light. Two transistors in series bypass the light when A and B are both 1. Only when A and B differ does the LED light: XOR.' },
    maker: { learn: 'An RTL-style XOR with five NPN transistors: Y = NOT(NOR(A, B) + A·B).', snap: 'The output node has two pull-down paths: one transistor driven by NOR(A, B) and a series chain A·B. That is an AOI structure (AND-OR-Invert). In CMOS an XOR usually takes 8 to 12 transistors.' },
  },
  'de-traplamp-uit-vier-nen-poorten': {
    bouwer: { learn: 'With four NAND gates you make an XOR gate. NAND is universal: every gate can be built from it.', snap: 'Gate 1 gives NAND(A, B). Gates 2 and 3 combine that with A and with B. Gate 4 turns their two answers into the result: 1 when A and B differ.' },
    maker: { learn: 'The classic XOR from four NAND gates and the functional completeness of NAND.', snap: 'With N = NAND(A, B), Y = NAND(NAND(A, N), NAND(B, N)) = A XOR B. Three gate delays deep.' },
  },  'optellen-zonder-chip': {
    bouwer: { learn: 'A half adder from eight transistors: five for XOR, three for AND.', snap: 'The sum is A XOR B and the carry is A AND B. You build both gates from transistors in RTL style: parallel for NOR, series for NAND, and one transistor as an inverter.' },
    maker: { learn: 'A discrete half adder: S = A ⊕ B as an AOI structure, C = A·B as NAND plus inverter.', snap: 'Eight NPN transistors and twelve resistors for one bit. A four-bit ripple-carry adder would take more than a hundred transistors this way, which shows why integration on chips was needed.' },
  },
  'onthouden-zonder-chip': {
    bouwer: { learn: 'An SR latch from two cross-coupled transistors.', snap: 'Each transistor is an inverter and drives the base of the other through 10 kΩ. There are two stable states. A button gives one base extra current and flips the latch.' },
    maker: { learn: 'A bistable multivibrator: two cross-coupled RTL inverters as an SR latch.', snap: 'The loop gain is greater than 1, so the circuit settles in one of two stable points. An SRAM cell is the same idea with two CMOS inverters (4 transistors) plus 2 access transistors.' },
  },

  'het-geheugenvakje-zonder-chip': {
    bouwer: { learn: 'An edge-triggered D flip-flop from eight NAND gates.', snap: 'Two SR latches watch the clock and drive a third SR latch that holds the bit. Only on the rising edge does D get through.' },
    maker: { learn: 'The classic edge-triggered D flip-flop from six NAND gates, with the 3-input NAND built as NAND + inverter + NAND.', snap: 'G3 = NAND(CLK, G2·G4) is built here from 74HC00 gates. Because G2·G4 does not change on the clock edge itself, no glitch occurs. The real 74HC74 is built differently inside, from two latches one behind the other.' },
  },
  'een-geheugen-met-twee-plekken': {
    bouwer: { learn: 'A 2 × 1 bit RAM: address decoding for writing and a multiplexer for reading.', snap: 'The clock of place n is WRITE · (address = n). The output is a 2-to-1 multiplexer from three NAND gates. A real RAM is this, but in a grid.' },
    maker: { learn: 'A minimal SRAM model: write-enable decoded per word, read-out through a mux of NAND gates.', snap: 'In a real SRAM the cell is a 6T latch on a word line and bit-line pairs with sense amplifiers. Here they are D flip-flops with a gated clock; avoid that in real designs (clock gating causes skew).' },
  },
  'de-teller-zonder-chip': {
    bouwer: { learn: 'A 2-bit synchronous binary counter: T flip-flop behaviour from D flip-flops.', snap: 'D0 = NOT Q0 and D1 = Q1 XOR Q0. Both boxes get the same clock (synchronous). For bit n, Dn = Qn XOR (Q0 · Q1 · … · Qn−1).' },
    maker: { learn: 'A 2-bit synchronous counter with next-state logic D1 = Q1 ⊕ Q0, D0 = ¬Q0.', snap: 'The 74HC161 has a T function per bit with carry enable (ENP·ENT) and a mux for parallel load. Synchronous counting avoids the ripple delay of an asynchronous counter.' },
  },
  'op-en-af-tellen-zonder-chip': {
    bouwer: { learn: 'A 2-bit synchronous up/down counter: D1 = Q1 XOR (Q0 XOR direction).', snap: 'Up: T1 = Q0. Down: T1 = NOT Q0. With direction R that is T1 = Q0 XOR R. For more bits: Tn = AND of all (Qi XOR R) below it.' },
    maker: { learn: 'A synchronous up/down counter: next-state D1 = Q1 ⊕ Q0 ⊕ R, D0 = ¬Q0.', snap: 'The 74HC192/193 use separate clock inputs CPU/CPD and asynchronous load and reset. The 192 decodes 1001 and forces 0000 for BCD.' },
  },
  'de-stappenteller-zonder-chip': {
    bouwer: { learn: 'A 2-bit Johnson counter (ring counter with inverted feedback) with decoding.', snap: 'D0 = NOT Q1 and D1 = Q0 give the sequence 00, 10, 11, 01. Each state is recognised by an AND of two outputs. Only one bit changes per tick (Gray-like), so the decoding gives no glitches.' },
    maker: { learn: 'A 2-bit Johnson counter with 2-input AND decoding, the principle of the CD4017/74HC4017.', snap: 'An n-stage Johnson counter has 2n states; decoding each state only needs two adjacent bits. The 4017 has extra logic that corrects invalid states.' },
  },
  'de-kiezer-zonder-chip': {
    bouwer: { learn: 'A 2-to-1 multiplexer from NAND gates: Y = NAND(NAND(A, NOT S), NAND(B, S)).', snap: 'The NAND-NAND form equals AND-OR: (A · ¬S) + (B · S). The inverter is a NAND with both inputs joined.' },
    maker: { learn: 'A 2:1 mux in NAND-NAND logic, one bit of the 74HC157.', snap: 'Four gates, two gate delays from data to output and three from S. Mux trees are the basis of register files and ALU operand selection.' },
  },
  'de-vertaler-zonder-chip': {
    bouwer: { learn: 'A 2-to-4 decoder: each output is an AND of the inputs or their inverses.', snap: 'Y0 = ¬A·¬B, Y1 = A·¬B, Y2 = ¬A·B, Y3 = A·B. Each output is one minterm; exactly one is true.' },
    maker: { learn: 'A 2:4 decoder with active-high outputs, a scaled-down 74HC138.', snap: 'The 74HC138 is a 3:8 decoder with active-low outputs and three enable inputs (¬E1, ¬E2, E3), so you can cascade decoders up to 1-of-32.' },
  },
  'de-toetsenchip-zonder-chip': {
    bouwer: { learn: 'A 4-to-2 priority encoder: A1 = K2 + K3, A0 = K3 + K1·¬K2.', snap: 'You make the priority term K1·¬K2 with three NAND gates (inverter, NAND, inverter). Without priority, K1+K2 would give the invalid number 3.' },
    maker: { learn: 'A priority encoder with NAND priority and OR outputs, a scaled-down 74HC148.', snap: 'The 74HC148 has active-low inputs and outputs, plus GS (group select) and EO (enable out) for cascading. Here K0 is implicit: no key gives 00, which you would tell apart with GS.' },
  },
  'het-cijferblokje-zonder-chip': {
    bouwer: { learn: 'A BCD-to-7-segment decoder for 0 to 3, with its own formula per segment.', snap: 'a = d = B ∨ ¬A, b = 1, c = A ∨ ¬B, e = ¬A, f = ¬(A ∨ B), g = B (A is the 1, B the 2). Each formula follows from a truth table per segment.' },
    maker: { learn: 'Segment decoding with minimal logic per segment, a scaled-down 74HC4511.', snap: 'With Karnaugh maps you minimise each segment. The 4511 also has a latch (LE), a lamp test (¬LT), an input to blank everything (¬BI) and an NPN transistor per segment that delivers about 25 mA.' },
  },
  'het-poortje-zonder-chip': {
    bouwer: { learn: 'An open-collector bus with pull-up: two senders with enable, one receiver.', snap: 'Each sender pulls the bus low with an NPN when Bit · Open = 1. The pull-up makes the bus high at rest. That is a wired-OR of the senders (active low), and the 74HC14 inverts it.' },
    maker: { learn: 'Open-collector wired-OR as a model for tri-state bus sharing (74HC245).', snap: 'A real tri-state output has a PMOS and NMOS that can both be off (high impedance). The 245 has DIR and ¬OE; bus contention (two drivers active) causes short-circuit current. I²C uses open drain precisely for safe multi-master.' },
  },
  'de-volle-opteller-zonder-chip': {
    bouwer: { learn: 'A full adder: S = A ⊕ B ⊕ Cin, Cout = A·B + Cin·(A ⊕ B).', snap: 'Two half adders in series plus an OR gate for the carry. Four of these in a row form a 4-bit ripple-carry adder.' },
    maker: { learn: 'The standard full adder from 2 XOR, 2 AND and 1 OR, one bit of the 74HC283.', snap: 'Generate G = A·B and propagate P = A ⊕ B; Cout = G + P·Cin. The 74HC283 computes C1..C4 directly from G and P (carry lookahead) so the delay does not grow linearly.' },
  },
  'de-tikker-zonder-555': {
    bouwer: { learn: 'A relaxation oscillator from one Schmitt-trigger inverter, an RC network and feedback.', snap: 'The capacitor charges through R to the upper threshold (~0.6 Vcc), the output flips low and discharges to the lower threshold (~0.4 Vcc). Period ≈ 0.8 · R · C at 5 V, here about 0.8 s.' },
    maker: { learn: 'A Schmitt-trigger oscillator (74HC14) as a simple alternative to the 555 astable circuit.', snap: 'The period depends on RC and on the two thresholds of the Schmitt trigger. That hysteresis varies per chip, so the frequency is less accurate than with the 555 and its fixed 1/3 and 2/3 Vcc thresholds.' },
  },

};
