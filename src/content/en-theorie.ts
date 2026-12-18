import { THEORIE_VERDIEPING } from './theorie-verdieping';

/** English text for the theory, in the same order as theorie.ts. The structure (widgets, answers, links) comes from the Dutch file. */
export interface TheoryText { title: string; sub: string; cards: [string, string, string?][]; quiz: [string, string[], string][] }

export const partTitles = ['How parts work', 'Switches and gates', 'Calculating with bits', 'Remembering', 'The computer'];

export const theoryEn: Record<string, TheoryText> = {
  'stroom-en-spanning': {
    title: 'Current and voltage', sub: 'What goes through a wire',
    cards: [
      ['Tiny particles', 'A copper wire holds countless electrons: particles far too small to see. They can move through the metal, like marbles through a tube.', 'Close the circuit and watch the electrons start to move.'],
      ['Voltage: pushing', 'A battery pushes the electrons around. How hard it pushes is called voltage, measured in volts. Just like water: the higher the water tower, the harder it sprays from the tap.'],
      ['Current: how much passes', 'Current is how many electrons pass by per second. You measure it in amperes. A light only needs a little: a few thousandths of an ampere, milliamperes.'],
      ['The brake', 'A brake (resistor) makes the path narrower. More braking gives less current. Choose the voltage and the brake and watch how bright the light gets.', 'Make the light glow on 9 volts without breaking it.'],
      ['The rule', 'Current is voltage divided by resistance. With 5 volts and a 220 ohm brake: 5 / 220 is about 0.02 amperes, so 20 milliamperes. The light itself also uses some voltage, so really it is a bit less.'],
    ],
    quiz: [
      ['What is voltage?', ['How hard the electrons are pushed', 'How many electrons pass by', 'How warm a wire gets', "How much the wire resists the current"], 'Voltage is the pushing, in volts. Current is how much passes.'],
      ['You choose a bigger brake. What happens to the current?', ['Less current flows', 'More current flows', 'Nothing changes', "Current can flow only if you reverse the battery"], 'More braking: less current.'],
      ['5 volts and a 1000 ohm brake. How much current flows?', ['5 milliamperes', '50 milliamperes', '0.5 milliamperes', "0.05 milliamperes"], '5 / 1000 = 0.005 amperes, which is 5 milliamperes.'],
    ],
  },
  geleiders: {
    title: 'Conductors and semiconductors', sub: 'Why copper does and plastic does not',
    cards: [
      ['Conductors', 'Metal has electrons that can move freely. That is why copper lets current through so well, and why wires are made of copper. Pick a material and watch the electrons.'],
      ['Insulators', 'In plastic, rubber and glass all electrons are held tight. No current can get through. That is why a cable has plastic around it: so you do not touch the current.'],
      ['Semiconductors', 'Silicon sits in between: a semiconductor. Pure, it hardly conducts. But with a pinch of another material, or a small current added, it suddenly does conduct.'],
      ['Why that is so useful', 'A material you can switch on and off with current: exactly what a switch without a finger needs. That is why all chips are made of silicon.'],
      ['Silicon from sand', 'Silicon comes from ordinary sand. It is made very pure and sawn into thin slices. On such a slice, factories make billions of valves at once.'],
    ],
    quiz: [
      ['Why does copper let current through?', ['It has electrons that can move freely', 'Copper is heavy', 'Copper is shiny', "Because copper holds all its electrons tightly in place"], 'Free electrons can travel through the metal. That is current.'],
      ['Why is there plastic around a cable?', ['Plastic does not let current through', 'Plastic makes the current faster', 'Only for the colour', "The plastic is the path for current to return"], 'In plastic the electrons are held tight. It is an insulator.'],
      ['What is special about a semiconductor?', ['You can choose whether it conducts', 'It always conducts a little', 'It never conducts', "It conducts only when there are two batteries"], 'With a pinch of another material or a small current you decide whether it conducts.'],
    ],
  },
  'n-en-p': {
    title: 'N and P', sub: 'Silicon with something extra',
    cards: [
      ['A pinch added', 'Factories put a tiny amount of another material into the silicon. That is called doping. That way they choose whether the silicon gets extra electrons or holes instead.'],
      ['N: extra electrons', 'N silicon has extra free electrons. N stands for negative, because electrons carry a negative charge. They can move freely.'],
      ['P: holes', 'P silicon is missing electrons: it has holes. An electron can jump into a hole, and then the hole moves one place along. P stands for positive.'],
      ['Where they meet', 'Put N against P and electrons near the border fill the holes. A thin layer without free particles forms: a little wall. That wall is the trick behind every diode and transistor.'],
    ],
    quiz: [
      ['What is extra in N silicon?', ['Free electrons', 'Holes', 'Bits of plastic', "Atoms without electrons"], 'N: extra electrons, negative.'],
      ['What is a hole in P silicon?', ['A place where an electron is missing', 'A hole in the board', 'A broken bit', "An extra electron that has been added"], 'A hole is a missing electron. It can move along.'],
      ['What forms where N and P meet?', ['A thin wall without free particles', 'A short circuit', 'Light, always', "A region with even more free electrons"], 'The electrons fill the holes near the border. A wall is left there.'],
    ],
  },
  'diode-en-led': {
    title: 'The diode and the light', sub: 'Current in one direction',
    cards: [
      ['A door that opens one way', 'A diode is P against N. Push from the P side and the wall gets thin and current flows. Push the other way and the wall gets thicker and everything stops.', 'Make the current flow.'],
      ['Anode and cathode', 'The P side is called the anode: plus goes there. The N side is called the cathode: minus goes there. In a drawing the arrow points from anode to cathode.'],
      ['How to recognise them', 'On a light (LED) the long leg is the anode and the short leg is the cathode. On the cathode side the cap has a flat edge.'],
      ['Why an LED gives light', 'At the border an electron falls into a hole. A little energy is released, as a tiny flash of light. Billions of flashes per second: the light glows.'],
      ['Plugged in the wrong way?', 'Then the light does not glow: the wall holds the current back. Turn it round and it works. With the 5 volts Schakel uses, the light usually does not break from it.'],
    ],
    quiz: [
      ['Which leg of a light is the anode?', ['The long leg', 'The short leg', 'It does not matter', "The wire on the flat side of the LED body"], 'Long is anode, the plus side.'],
      ["How do you connect a diode so it conducts current?", ["Plus to the anode, minus to the cathode","Plus to the cathode, minus to the anode","Both sides to plus","Anode to plus, cathode unconnected"], 'From anode to cathode it lets current through.'],
      ['What makes an LED give light?', ['Electrons fall into holes and release a flash of energy', 'There is a glowing wire inside', 'The plastic gets warm', "The diode catches daylight and reflects it back"], 'At the border electrons fall into holes. That energy comes out as light.'],
      ['You plug a light in the wrong way round. What happens?', ['It does not glow', 'It glows brighter', 'It blinks', "It only works once you add a bigger resistor"], 'The wall holds the current back.'],
    ],
  },
  'de-transistor': {
    title: 'The transistor', sub: 'A small current opens a big one',
    cards: [
      ['Three layers', 'An NPN transistor is a sandwich: N, then a very thin layer of P, then N again. It has two walls inside, so normally no current can get through.', 'Make the light glow.'],
      ['Three legs', 'The collector and the emitter sit on the two N sides. The base sits on the thin P layer. On the BC547, flat side towards you: collector, base, emitter.'],
      ['The trick', 'Send a small current into the base and suddenly lots of electrons shoot from the emitter right through the thin layer to the collector. The valve is open.'],
      ['Small controls big', 'The current into the base can be a hundred times smaller than the current going through. That is why you put a 10,000 ohm (10k) brake in front of the base: a small current is enough.'],
      ['From valve to chip', 'A chip holds exactly these valves, but tiny. Your phone has billions of them on a piece of silicon the size of a fingernail. They switch billions of times per second.'],
    ],
    quiz: [
      ['How many layers does an NPN transistor have?', ['Three', 'Two', 'One', "Four"], 'An NPN transistor has three layers: N, P and N.'],
      ['Which leg works the valve?', ['The base', 'The collector', 'The emitter', "The light on the output"], 'A small current into the base opens the valve.'],
      ['Why is there a 10k brake in front of the base?', ['A small current is enough to open the valve', 'Otherwise the light does not glow', 'Only for the colour', "The 10k resistor supplies the lamp current itself"], 'Small controls big. Too much current into the base is wasted, or breaks the transistor.'],
    ],
  },
  'aan-en-uit': {
    title: 'On and off', sub: 'One switch, two states',
    cards: [
      ['Two states', 'A switch is closed or open. When it is closed, current flows and the light glows. When it is open, everything stops.', 'Switch the light on.'],
      ['1 and 0', 'A computer calls closed 1 and open 0. That is all it knows. One such 1 or 0 is called a bit.'],
      ['Why only two?', 'On or off is easy to tell apart, even when the current wobbles a little. That is why a computer hardly ever makes a mistake.'],
    ],
    quiz: [
      ['How many states does one bit have?', ['Two', 'Ten', 'One', "Four"], 'A bit is 1 or 0, on or off.'],
      ["Which number goes with the switch: first closed, then open?", ["1 → 0","0 → 0","0 → 1","1 → 1"], "Closed means: current flows. That is 1. Open breaks the circuit: that is 0."],
      ['Why does a computer calculate with only two states?', ['On and off are easy to tell apart', 'Because ten digits do not exist', 'Because it looks nicer', "Because an off signal cannot be stored"], 'Two states are almost impossible to mix up. That keeps the calculating reliable.'],
    ],
  },
  niet: {
    title: 'NOT: the inverter', sub: 'Turns 1 into 0',
    cards: [
      ['Exactly the other way round', 'The NOT gate flips everything. Put 1 in and 0 comes out. Put 0 in and 1 comes out.', 'Make the light go out.'],
      ['The symbol', 'A small triangle with a circle at the tip. That circle always means: flipped.'],
      ['How it works', 'A valve (transistor) sits beside the light. When the valve opens, the current takes the shorter path and the light goes out.'],
    ],
    quiz: [
      ["A NOT gate gets 0 first and then 1. What are its outputs in that order?", ["1 → 0","0 → 0","0 → 1","1 → 1"], "NOT flips: 0 becomes 1. A 1 is inverted back to 0."],
      ['What does the circle at the tip of a gate mean?', ['Flipped', 'Light', 'Power on', "The first input of the gate"], 'The circle always means: the answer is turned around.'],
      ["Send a 1 through two NOT gates in a row. What do you read after the first and then after the second?", ["0 → 1","0 → 0","1 → 0","1 → 1"], "Flipping twice brings you back to the start. So you read 0 after the first gate, then 1 again after the second."],
    ],
  },
  en: {
    title: 'AND', sub: 'Both, or nothing',
    cards: [
      ['Two buttons in a row', 'The current has to go through both. One open button is enough to stop everything.', 'Make the light glow.'],
      ['The AND gate', 'The AND gate gives 1 when A and B are both 1. In every other case 0.'],
      ['In real life', 'A safe with two keys. A press that only works with two hands on the buttons.'],
    ],
    quiz: [
      ["A stays 1. With an AND gate, set B to 0 first, then to 1. What do you read?", ["0 → 1","0 → 0","1 → 0","1 → 1"], "AND wants both to be 1. B is 0, so 0. As soon as B is also 1, the output becomes 1."],
      ['How many of the four states give 1 with AND?', ['One', 'Two', 'Three', "Four"], 'Only 1 and 1 gives 1.'],
      ['Which circuit is an AND?', ['Two buttons in a row', 'Two buttons side by side', 'One button', "Two switches that can never connect the light"], 'In a row, the current has to go through both.'],
    ],
  },
  of: {
    title: 'OR', sub: 'One is enough',
    cards: [
      ['Two buttons side by side', 'The current now has two paths. One closed button is enough.', 'Make the light glow with only one button.'],
      ['The OR gate', 'The OR gate gives 1 when A or B is 1, or both. Only 0 and 0 gives 0.'],
      ['In real life', 'A doorbell with a button at the front and one at the back. Whichever you press, the bell rings.'],
    ],
    quiz: [
      ["A stays 0. With an OR gate, B is 1 first and then 0. What do you read?", ["1 → 0","0 → 0","0 → 1","1 → 1"], "One 1 is enough for OR. Without that one 1, the gate outputs 0."],
      ['When does OR give 0?', ['When A and B are both 0', 'When A and B are both 1', 'Never', "When exactly one of the inputs is 0"], 'Only without any 1 does OR stay at 0.'],
      ['Which circuit is an OR?', ["Two switches side by side, on two separate paths","Two switches in a row, on the same path","One switch is released and the other is unconnected","Both switches are on a detour beside a wire that always conducts current"], 'Side by side gives the current two paths.'],
    ],
  },
  nen: {
    title: 'NAND: no when both say yes', sub: 'Your first gatekeeper',
    cards: [
      ['A question with two inputs', 'A gatekeeper (logic gate) looks at its inputs A and B and gives one answer: 1 or 0. Every kind of gatekeeper follows its own rule.'],
      ['The rule of NAND', 'The NAND gatekeeper says 1, except when A and B are both 1. Then it says 0. In your alarm: only when door and window are both closed is it quiet.'],
      ['Two valves in a row', 'You build NAND with two valves in a row. Only when both are open does the current skip the light, so it goes out.'],
      ['You will see it again', 'With only NAND gates you can build every other gatekeeper. In the next lessons you meet more gatekeepers.'],
    ],
    quiz: [
      ["A is 1. B is 1 first and then 0. What does NAND output?", ["0 → 1","0 → 0","1 → 0","1 → 1"], "Both 1: then NAND says 0. In every other setting it says 1. So after changing B the output becomes 1."],
      ["A is 1. B is 0 first and then 1. What does NAND output?", ["1 → 0","0 → 0","0 → 1","1 → 1"], "They are not both 1, so NAND says 1. When both become 1, NAND outputs 0."],
      ["The door is closed and the window is open. Which explanation is correct?", ["Alarm: one opening is enough.","Quiet: both must be open at the same time.","Alarm: the closed door triggers it.","Quiet: the closed door turns it off."], 'The alarm is only quiet when door and window are both closed.'],
    ],
  },
  'meer-poorten': {
    title: 'OR, NOT and NOR', sub: 'The whole family',
    cards: [
      ['OR: one is enough', 'The OR gate gives 1 when A or B is 1, or both. Only 0 and 0 gives 0.'],
      ['NOT: the inverter', 'The NOT gate has just one input and flips it. Put 1 in and 0 comes out.'],
      ['With a circle added', 'NAND is AND, but flipped. NOR is OR, but flipped. Pick a gate and try it out.'],
      ['One gate for everything', 'With only NAND gates you can make NOT, AND and OR. That is why many chips are made of thousands of NAND gates.'],
    ],
    quiz: [
      ["A stays 0. B is 1 first and then 0. What does OR output?", ["1 → 0","0 → 0","0 → 1","1 → 1"], "One 1 is enough for OR. When both are off, OR outputs 0."],
      ["A NOT gate gets 1 first and then 0. What are its outputs?", ["0 → 1","0 → 0","1 → 0","1 → 1"], "NOT flips: 1 becomes 0. And the reverse: 0 becomes 1."],
      ["A is 1. B is 1 first and then 0. What does NAND output?", ["0 → 1","0 → 0","1 → 0","1 → 1"], "AND would give 1. NAND flips that: 0. After changing B, AND is 0 and NAND is 1."],
    ],
  },  'poorten-uit-poorten': {
    title: 'Gates from gates', sub: 'Every gate from valves or from NAND',
    cards: [
      ['In a row or side by side', 'Two buttons in a row in front of the light: that is AND (below). Put two valves in a row alongside the light. When both are open, the light goes out: NAND. Side by side, one open valve is enough: NOR.'],
      ['An inverter after it', 'Put an inverter after NAND and you get AND. After NOR you get OR. That is how the 74HC08 and 74HC32 blocks are built inside.'],
      ['XOR from four NAND gates', 'Gate 1 checks whether A and B are both 1. Gates 2 and 3 each compare A and B with that answer. Gate 4 combines them. Out comes XOR: 1 when A and B differ.'],
    ],
    quiz: [
      ['Which gate do you get with an inverter after a NOR?', ['OR', 'AND', 'XOR', "NOR, because the inverter does not change the rule"], 'NOR is OR flipped. Flipping it once more gives OR again.'],
      ['How many NAND gates do you need for one XOR gate?', ['Four', 'Two', 'One', "Three"], 'One that looks at A and B together, two that each compare one input, and one that combines everything.'],
      ["Take the first NAND gate in an XOR made of four NAND gates. A is 1. B is 1 first, then 0. What does that first gate output?", ["0 → 1","0 → 0","1 → 0","1 → 1"], "NAND only says 0 when both inputs are 1. Here they are both 1. With B at 0 they are not both 1, so that gate outputs 1."],
    ],
  },

  'binair-tellen': {
    title: 'Counting in binary', sub: 'Numbers made of lights',
    cards: [
      ['Every light has a value', 'The light on the right is worth 1, the next 2, then 4, then 8. Twice as much every time.', 'Make the number 6.'],
      ['Add up what glows', 'Add the values of the lights that are on. 1010 is 8 + 2 = 10.'],
      ['How to count', 'Tap +1 and watch: the right light changes every time. When it goes out, a 1 moves to the left.'],
      ['How big?', 'With 4 lights you count to 15. With 8 lights to 255. Eight bits together are called a byte.'],
    ],
    quiz: [
      ['Which number is 0101?', ['5', '101', '3', "10"], '4 + 1 = 5.'],
      ['How do you write 9 with four lights?', ['1001', '1100', '0110', "1010"], '8 + 1 = 9.'],
      ['What is the biggest number with 4 lights?', ['15', '16', '4', "14"], 'All four on: 8 + 4 + 2 + 1 = 15.'],
      ['How many bits are in a byte?', ['8', '4', '10', "16"], 'A byte is eight bits: numbers from 0 up to 255.'],
    ],
  },
  'het-emmertje': {
    title: 'The bucket and the tick', sub: 'Making time with current',
    cards: [
      ['A bucket for current', 'A bucket (capacitor) fills up with current and can drain again. A bigger brake makes it fill more slowly.', 'Make the filling twice as slow.'],
      ['Full, empty, full', 'A block watches how full the bucket is. When it is full, the light goes off and the bucket drains. When it is empty, the light goes on and it fills again. That makes a tick.'],
      ['The beat of the computer', 'At every tick a computer does one step. Your laptop ticks billions of times per second. That number is the clock speed. One gigahertz is a billion ticks per second.'],
    ],
    quiz: [
      ['You choose a bigger brake. What happens to the ticking?', ['It gets slower', 'It gets faster', 'Nothing changes', "It ticks at the same speed, but the light is dimmer"], 'Less current per second: the bucket is full later.'],
      ['What does a computer use the tick for?', ['To work step by step', 'To light the screen', 'To save power', "To give each memory address its own number"], 'Every tick is one step in the program.'],
      ['What does a bucket (capacitor) do?', ['Store current for a moment and give it back', 'Flip current', 'Make light', "Replace the power supply when the battery runs flat"], 'Filling and draining takes time. That is how you make a tick.'],
    ],
  },
  'binair-optellen': {
    title: 'Adding in binary', sub: 'In columns, with carrying',
    cards: [
      ['Just like on paper', '0 + 0 = 0. 0 + 1 = 1. But 1 + 1 = 10: you write 0 and carry 1 to the next column.'],
      ['Try it', 'Set two numbers. At the top you see what is carried, at the bottom the answer.', 'Make a sum where every column carries something.'],
      ['The half adder', 'XOR gives the digit of the column, AND gives what you carry. Two gates and you can add.'],
      ['Column after column', 'Put four of those adders side by side and each column passes on its 1. That is the 74HC283 from the lesson The calculator.'],
    ],
    quiz: [
      ['What is 1 + 1 in binary?', ['10', '2', '11', "01"], 'You write two as 10: write 0, carry 1.'],
      ['What is 0011 + 0001?', ['0100', '0012', '0010', "0000: the carry disappears"], '3 + 1 = 4. Two columns carry a 1.'],
      ['Which gate in the half adder gives what you carry?', ['AND', 'XOR', 'NOT', "OR"], 'You only carry something when both bits are 1: AND.'],
    ],
  },
  aftrekken: {
    title: 'Subtracting with a trick', sub: 'Flip and add 1',
    cards: [
      ['No separate minus', 'A computer does not really subtract. It flips B, adds 1 and then adds. The answer comes out exactly right.', 'Work out 7 − 5.'],
      ['Why it works', 'With 4 bits the number wraps around after 15, like a clock after 12. Flipping B plus 1 is exactly 16 − B. And the 16 drops off again.'],
      ['One wire chooses', 'That way the same adder can also subtract. One wire chooses: plus or minus.'],
    ],
    quiz: [
      ['What does the computer do first for A − B?', ['Flip B', 'Flip A', 'Swap A and B', "Shift the result one place"], 'B is flipped and then 1 is added.'],
      ['B is 0101. What is B flipped?', ['1010', '0101', '1111', "1011"], 'Every 1 becomes 0 and every 0 becomes 1.'],
      ['Why is no separate subtractor needed?', ['Subtracting is adding with a trick', 'Computers never subtract', 'A chip cannot do it', "Subtraction only works after displaying the number"], 'Flip, add 1, and then use the same adder.'],
    ],
  },
  flipflop: {
    title: 'Memory: the flip-flop', sub: 'Two gates that hold each other',
    cards: [
      ['A loop', 'Two NOR gates pass their answer to each other. That way they hold each other in place, even when you let go.', 'Switch the light on and then let go.'],
      ['Set and reset', 'S (set) switches the light on. R (reset) switches it off. Press nothing and it stays as it was.'],
      ['The smallest memory', 'A flip-flop like this remembers one bit. The fastest memory in a processor is made of millions of these boxes.'],
    ],
    quiz: [
      ['You press S and let go. What does the light do?', ['Stays on', 'Goes off', 'Blinks', "Goes off on the next clock tick"], 'The two gates hold each other in place.'],
      ['How many bits does one flip-flop remember?', ['One', 'Eight', 'Four', "Two"], 'One light, one bit.'],
      ['What makes the flip-flop remember?', ['The gates pass their answer to each other', 'There is a battery inside', 'The bucket stays full', "The output always follows the button position directly"], 'The loop keeps the answer in place.'],
    ],
  },
  'lekkend-geheugen': {
    title: 'Leaking memory', sub: 'A bucket as a bit, and why you must refresh',
    cards: [
      ['A bit in a bucket', 'You can also keep a 1 as charge in a bucket (capacitor). Full is 1, empty is 0. That costs just one valve per bit.', 'Pick the biggest brake and see how long filling up takes then.'],
      ['It leaks', 'A bucket does not hold its charge forever. Through the valve and the material around it, it slowly drains. After a while you read a 0 where a 1 used to be.'],
      ['Refreshing', 'That is why working memory reads every bit again and again: if the bucket is above half, it fills it up completely. This is called refreshing, and it happens fifteen times a second.'],
    ],
    quiz: [
      ['What does a full bucket mean?', ['A 1', 'A 0', 'That the memory is broken', "That you store 1 and 0 at the same time"], 'Full is 1, empty is 0.'],
      ['Why must leaking memory be refreshed?', ['Otherwise a 1 turns into a 0 by itself', 'Otherwise it gets too hot', 'Otherwise it goes faster', "To make the next memory cell count up"], 'The bucket drains. Refreshing tops it up in time.'],
      ['You refresh a bucket that is already below half. What happens?', ['It becomes completely empty: a 0', 'It becomes full again: a 1', 'Nothing happens', "It fills only at the second refresh"], 'Below half you read a 0. Refreshing writes back what it reads.'],
    ],
  },
  'schuifregister': {
    title: 'The shift register', sub: 'Bits one after another become bits side by side',
    cards: [
      ['One after another and side by side', 'Over a network bits arrive one after another, over one wire. Inside the computer they stand side by side, on eight wires. A shift register turns one into the other.'],
      ['A chain of boxes', 'A shift register is a row of memory boxes. At every tick each box takes over the bit of its neighbour, and the first box reads the wire.'],
      ['Everywhere', 'USB, wifi, your network cable and the wires to a small screen: all of them send bits one after another, and at the other end sits a shift register.'],
    ],
    quiz: [
      ['You send 1, 1, 0 with three ticks into an empty four-box shift register. What is in the first box then?', ['0', '1', 'Nothing', "The first cell shows the sum of all three bits"], 'The first box always has the last bit sent.'],
      ['How many ticks do you need to bring in an 8-bit number?', ['8', '1', '4', "16"], 'Every tick brings in one bit.'],
      ['Why do all boxes get the same tick?', ['So everything moves exactly one place', 'To save power', 'It is not needed', "To set all the cells to the same value at once"], 'They all look at their neighbour at the same moment.'],
    ],
  },
  'een-neuron': {
    title: 'A neuron', sub: 'Counting with weights and a threshold',
    cards: [
      ['Counting instead of demanding', 'An AND gatekeeper demands that all inputs are on. A neuron is looser: it counts how many inputs are on and says yes when it is enough. Enough is called the threshold.'],
      ['Weights', 'Every input has a weight. The neuron calculates input times weight and adds everything up. A weight of 2 counts double, 0 does not count.'],
      ['From neuron to AI', 'An AI consists of a great many neurons in layers. Nobody sets the weights by hand: the AI learns them itself from examples.'],
    ],
    quiz: [
      ['Three inputs with weight 1 and threshold 2. Two inputs are on. What does the neuron say?', ['Yes', 'No', 'That depends on the third', "Yes only after you lower the threshold"], 'The sum is 2, and that is the threshold.'],
      ['With which threshold is a neuron with three weights of 1 an AND gatekeeper?', ['3', '1', '2', "4"], 'Only with all three on does the sum become 3.'],
      ['Who sets the weights of an AI?', ['The AI learns them itself from examples', 'A programmer, one by one', 'They are fixed in the chip', "They change by themselves every time you open the model"], 'With billions of weights nobody can do that by hand.'],
    ],
  },
  'register-en-teller': {
    title: 'Register and counter', sub: 'Holding a number and counting',
    cards: [
      ['Looking on the tick', 'This box (D flip-flop) only looks at D at the moment of the tick. After that, D may change.', 'Store a 1 and then set D to 0.'],
      ['A register', 'Four boxes side by side with the same tick store a whole number. A row like that is called a register.'],
      ['The counter', 'A counter adds one at every tick. That is how a computer keeps track of which step of its program it is on.'],
    ],
    quiz: [
      ['When does a D flip-flop look at D?', ['At the moment of the tick', 'Always', 'Never', "Whenever D changes, even without a tick"], 'Only on the tick. After that it holds on.'],
      ['What is a register?', ['A row of boxes that store a number together', 'A list of instructions', 'A kind of light', "A switch that runs the next instruction"], 'Four boxes with the same tick: one number.'],
      ['The counter shows 0111. What does it show after the tick?', ['1000', '0110', '1111', "0000"], '7 + 1 = 8.'],
    ],
  },
  rekenblok: {
    title: 'The calculating block', sub: 'One block, many sums',
    cards: [
      ['Choose what it does', 'The calculating block (ALU) gets two numbers and a choice: add, subtract, AND, OR or XOR.', 'Make the block give 0 with neither A nor B being 0.'],
      ['Everywhere at once', 'With AND, OR and XOR every column works on its own. 1100 AND 1010 = 1000.'],
      ['The heart', 'Every processor has a calculating block. It does the real calculating, billions of times per second.'],
    ],
    quiz: [
      ['What is 1100 AND 1010?', ['1000', '1110', '0110', "1100"], 'Only the column where both are 1 stays 1.'],
      ['What is 1100 OR 1010?', ['1110', '1000', '0110', "0100"], 'Every column with at least one 1 becomes 1.'],
      ['What decides what the calculating block does?', ['A choice, made with wires', 'The number A', 'The power supply', "The number of lights already on"], 'A few wires choose the sum.'],
    ],
  },
  'de-processor': {
    title: 'The processor', sub: 'Fetch, understand, do',
    cards: [
      ['Three steps, again and again', 'At every tick: fetch the instruction the counter points at. Understand what it asks. Do it. Then the next one.'],
      ['Everything you already know', 'The tick, the counter, the memory with instructions, the calculating block and a register. Together that is a processor.'],
      ['Try it yourself', 'Put a few instructions in the memory and press Start. Watch the counter move on step by step.'],
      ['A program', 'A program is simply a list of instructions. With another program the same processor does another job.'],
    ],
    quiz: [
      ['What does a processor do at every tick?', ['Fetch, understand, do', 'Only calculate', 'Draw the screen', "It remembers the instruction without ever carrying it out"], 'At every tick the processor fetches an instruction, understands it and carries it out. It does that again and again.'],
      ['What keeps track of which instruction is next?', ['The counter', 'The calculating block', 'The bucket', "The output lights"], 'The program counter points at the next instruction.'],
      ['What is a program?', ['A list of instructions', 'A chip', 'A kind of current', "A number at the output that never changes"], 'The processor carries out the list step by step.'],
    ],
  },
  'de-lichtsensor': {
    title: 'The light sensor', sub: 'A brake that feels light',
    cards: [
      ['A brake that feels light', 'A light sensor (LDR) is a brake that changes with the light. In the light it hardly brakes at all. In the dark it brakes a lot.'],
      ['Two ways', 'The control current can go two ways: to the valve (transistor), or through the light sensor to minus. Most of the current takes the easiest way.'],
      ['Dark: valve open', 'In the dark the light sensor brakes so hard that the current goes to the valve. The valve opens and the light comes on. A street lamp works the same way.'],
    ],
    quiz: [
      ['What does a light sensor do in the dark?', ['It brakes the current a lot', 'It gives light itself', 'It lets everything through', "It resists exactly as much as it does in the light"], 'In the dark it brakes a lot. In the light hardly at all.'],
      ['Why does the light go off when it is bright?', ['The control current slips through the sensor to minus', 'The battery runs out', 'The light gets too warm', "The sensor sends more current to the base in the light"], 'In the light the sensor is the easiest way. Then the valve gets almost nothing.'],
      ['Where do you see a light circuit like this in real life?', ['A street lamp that switches on by itself', 'A doorbell', 'A calculator', "A stair light you control only with two wall switches"], 'A street lamp switches on by itself when it gets dark.'],
    ],
  },
  anders: {
    title: 'XOR: yes when they differ', sub: 'The gatekeeper of the stair light',
    cards: [
      ['Yes when they differ', 'The XOR gatekeeper says 1 when A and B are different. When they are the same, both 0 or both 1, it says 0.'],
      ['Two switches, one light', 'There is a switch at the top and at the bottom of the stairs. Flip one, and the answer always changes: from on to off, or from off to on.'],
      ['You will meet it again', 'XOR is also inside every adder. There it works out the digit of the column. So remember it well.'],
    ],
    quiz: [
      ["A stays 1. B is 1 first, then 0. What does XOR output?", ["0 → 1","0 → 0","1 → 0","1 → 1"], "A and B are the same, so 0. With B at 0 they differ, so then you get 1."],
      ['You flip one stair switch. What does the light do?', ['It always changes', 'It always goes on', 'Nothing happens', "It always goes off"], 'Flipping one switch turns different into the same, or the same into different. So the light changes.'],
      ["A stays 0. B is 1 first, then 0. What does XOR output?", ["1 → 0","0 → 0","0 → 1","1 → 1"], "They differ, so 1. Then they are both 0, and the output is 0 too."],
    ],
  },
  'halve-opteller': {
    title: 'Adding with two gatekeepers', sub: 'The half adder',
    cards: [
      ['Two gatekeepers', 'Add two bits. XOR gives the digit of the column. AND says whether there is something to carry. Switch A and B on and off and watch what happens.'],
      ['1 + 1 = 10', 'In the language of lights there is no 2. So you write 1 + 1 as 10: a 0, and a 1 that moves one place to the left.'],
      ['Why half?', 'Together these two gatekeepers are called a half adder. Half, because it does not yet count what comes from the previous column. You learn that in Add three lights.'],
    ],
    quiz: [
      ['What is 1 + 1 in the language of lights?', ['10', '2', '11', "01"], 'A 0 in the column and a 1 that moves to the left.'],
      ['Which gatekeeper says whether you need to carry something?', ['AND', 'XOR', 'NOT', "OR"], 'Only when A and B are both 1 does a 1 move on. That is AND.'],
      ['A is 1 and B is 0. What does the half adder give?', ['Digit 1, nothing to carry', 'Digit 0, carry a 1', 'Digit 0, nothing to carry', "Digit 1, carry a 1"], '1 + 0 = 1. Nothing moves on.'],
    ],
  },
  'hele-opteller': {
    title: 'The one that travels along', sub: 'Adding three bits',
    cards: [
      ['Three bits in one column', 'When you add numbers on paper, you sometimes carry a 1. You count it in the next column. There you add three bits: A, B and the 1 that travels along.'],
      ['On paper', 'Choose A and B. Look above each column to see which 1 travels along.', 'Make a 1 travel along in three columns in a row.'],
      ['A full adder', 'An adder with three inputs is called a full adder. Put four side by side and you can add numbers up to 15.'],
    ],
    quiz: [
      ['What is 1 + 1 + 1 in the language of lights?', ['11', '10', '111', "01"], '3 is 2 + 1. In the language of lights that is 11.'],
      ['Why does this adder have a third input?', ['For the 1 from the previous column', 'For the power', 'For an extra light', "For the 1 the current column sends to the left"], 'The third input counts the 1 that comes from the column next to it.'],
      ['How many full adders do you need for numbers up to 15?', ['4', '2', '15', "8"], 'One per bit. With four bits you get to 15.'],
    ],
  },
  cijferschermpje: {
    title: 'Seven stripes', sub: 'From the language of lights to a digit',
    cards: [
      ['Seven stripes', 'A digit display (7-segment display) is seven lights in the shape of an 8. With the right stripes on, you make every digit from 0 to 9.'],
      ['The translator', 'A block gets a number in the language of lights, for example 0011. It knows which stripes must go on for a 3. Such a translator is called a decoder.'],
      ['All around you', 'Alarm clocks, microwaves and kitchen scales use the same seven stripes. Take a good look in the kitchen.'],
    ],
    quiz: [
      ['How many stripes does a digit display have?', ['7', '8', '10', "6"], 'Seven stripes in the shape of an 8.'],
      ['What does the translator do?', ['It chooses which stripes go on', 'It adds two numbers', 'It remembers a number', "It turns each segment into an extra memory bit"], 'It translates the language of lights into stripes.'],
      ['For which digit are all seven stripes on?', ['8', '0', '1', "9"], 'The 8 uses all of them.'],
    ],
  },
  'tot-255': {
    title: 'Calculating up to 255', sub: 'Eight lights, two adders',
    cards: [
      ['Eight lights', 'With eight lights you can count to 255. Tap the lights and see which number it makes.'],
      ['Two adders together', 'One four-bit adder counts to 15. Put a second one next to it and pass on the 1 that is left over. In the second adder that 1 is worth sixteen.'],
      ['Too big', '200 + 100 does not fit in eight lights. Then the answer starts again at 0, just like a counter that goes round: you see 44, because 300 − 256 = 44. The 256 light shows that it did not fit.'],
    ],
    quiz: [
      ['What is the biggest number with eight lights?', ['255', '256', '100', "254"], '128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255.'],
      ['What travels from the first to the second adder?', ['The 1 that is left over', 'The whole number', 'The power', "The position of the highest light"], 'Only the 1 that no longer fits. In the second adder it is worth 16.'],
      ['How much is the 1 worth that travels to the second adder?', ['16', '2', '8', "4"], 'The second adder starts at the 16 light.'],
    ],
  },
  'kijken-op-de-tik': {
    title: 'Looking on the tick', sub: 'The memory box',
    cards: [
      ['Looking on the tick', 'A memory box (D flip-flop) only looks at D at the moment of the tick. Switch D on, press Tick and watch Q.'],
      ['After that D does not matter', 'If you flip D without a tick, Q stays the same. Only at the next tick does the box take the new position.'],
      ['Eight boxes, one number', 'Put eight boxes side by side with the same tick. Together they remember a number up to 255. Such a row is called a register.'],
    ],
    quiz: [
      ['When does the memory box look at D?', ['Only on the tick', 'All the time', 'Never', "At each new D value, even without a tick"], 'Only on the tick. After that it holds on to what it saw.'],
      ['You flip D, but you do not tick. What does Q do?', ['Q stays the same', 'Q changes along', 'Q starts blinking', "Q always becomes zero until the next tick"], 'Without a tick the box does not look.'],
      ['How many memory boxes do you need for a number up to 255?', ['8', '4', '255', "16"], 'Eight bits go up to 255.'],
    ],
  },
  'de-accumulator': {
    title: 'Remembering an answer so far', sub: 'The accumulator',
    cards: [
      ['An answer so far', 'A calculator remembers the result, so you can keep calculating. That memory is called the accumulator: it collects the answer.'],
      ['Round and round', 'The calculating heart works out memory plus B. When you press =, the memory takes over that result. Then the heart carries on straight away with the new number.'],
      ['Why the = button', 'Without = the memory would keep adding, thousands of times per second. Pressing = makes sure it happens exactly once.'],
    ],
    quiz: [
      ['The memory holds 7 and B is 3. You press =. What is in the memory now?', ['10', '3', '7', "21"], '7 + 3 = 10. The memory takes over the result.'],
      ['You press = once more. What is in it now?', ['13', '10', '6', "30"], 'The heart already carried on: 10 + 3 = 13.'],
      ['What does accumulator mean?', ['Collector', 'Calculator', 'Counter', "Selector"], 'It collects the answer.'],
    ],
  },
  'keer-is-vaak-optellen': {
    title: 'Times is adding many times', sub: 'A counter counts down',
    cards: [
      ['4 × 3 = 3 + 3 + 3 + 3', 'Times is nothing more than adding many times. Four times three is three, added four times in a row.'],
      ['A counter counts down', 'The counter remembers how many times are left. At every tick the calculating heart adds B and the counter goes down by one.'],
      ['Done is done', 'When the counter reaches 0, the BUSY memory box stops the machine. That is how the machine knows by itself when it is done.'],
    ],
    quiz: [
      ['How do you work out 5 × 2 by adding?', ['2 + 2 + 2 + 2 + 2', '2 + 2 + 2 + 2 + 2 + 2', '5 + 5 + 5', "5 + 2 + 2"], 'Five times two: add a 2 five times.'],
      ['What stops the machine?', ['The BUSY box, when the counter is at 0', 'The battery', 'The display', "The Subtract button, as soon as the sum gets bigger"], 'At 0 it is done. Then BUSY goes off.'],
      ['The counter is at 3. How many ticks until the machine stops?', ['3', '0', '6', "2"], 'One less at every tick: 2, 1, 0.'],
    ],
  },
  'delen-is-vaak-aftrekken': {
    title: 'Dividing is subtracting many times', sub: 'How many times does it fit?',
    cards: [
      ['How many times does it fit?', '13 divided by 4: take 4 away as often as you can. 13, 9, 5, 1. That works three times, and 1 is left. So 13 ÷ 4 = 3, remainder 1.'],
      ['The counter counts along', 'At every tick B is taken from the memory and the counter goes up by one. At the end the counter is the answer and the memory is the remainder.'],
      ['Borrowing means stop', 'When B no longer fits, the calculating heart has to borrow. That signal stops the machine before the memory goes below 0.'],
    ],
    quiz: [
      ['What is 17 ÷ 5?', ['3, remainder 2', '3, remainder 0', '4, remainder 1', "2, remainder 7"], '17, 12, 7, 2: three times 5 taken away, and 2 is left.'],
      ['Where is the remainder when the machine is done?', ['In the memory', 'In the counter', 'In the BUSY box', "In the number you set for B"], 'The counter counted how many times. What was left in the memory is the remainder.'],
      ['What is 20 ÷ 4?', ['5, remainder 0', '4, remainder 4', '5, remainder 1', "6, remainder 0"], '20, 16, 12, 8, 4, 0: five times, and nothing is left.'],
    ],
  },
  'van-bits-naar-cijfers': {
    title: 'From the language of lights to digits', sub: 'Counting until it is right',
    cards: [
      ['Hard to read', '11001000 is 200, but you cannot see that at a glance. People prefer to read ordinary digits. So your calculator converts it.'],
      ['Counting until it is right', 'A copy of the number counts down to 0. At every step the tens counter counts up by one. After 9 the neighbour gets a tick: that is how 9 + 1 becomes 10.'],
      ['A holder', 'While counting, the digits jump very fast. A holder only shows the new number when the counting is done. So you see nothing flicker.'],
    ],
    quiz: [
      ['A tens counter is at 9 and gets a tick. What happens?', ['It becomes 0 and the neighbour counts up by one', 'It becomes 10', 'Nothing happens', "It becomes 0, but its neighbour stays unchanged"], 'Just like normal counting: after 9 comes 10.'],
      ['Why is there a holder at the displays?', ['So you do not see the counting flicker', 'To save power', 'To make the number bigger', "To turn the seven segments into eight memory lights"], 'It only shows the final number.'],
      ['Which number is 00001010?', ['10', '2', '8', "12"], '8 + 2 = 10.'],
    ],
  },
  'laatjes-met-nummers': {
    title: 'Numbered drawers', sub: 'Working memory (RAM)',
    cards: [
      ['A cupboard with drawers', 'A memory chip is a cupboard with numbered drawers. Each drawer holds one number. The number of the drawer is called the address.'],
      ['Reading and writing', 'Reading: you choose an address and the chip shows what is inside. Writing: you choose an address, make a number and press Write. The old number is then gone.'],
      ['One at a time on the bus', 'The bus is a row of wires that numbers travel along. Only one block at a time may talk on it. When writing, a gate puts your number on the bus and the chip is silent. When reading, the chip talks and the gate is silent.'],
    ],
    quiz: [
      ['How many places can you choose with four address wires?', ['16', '4', '8', "15"], 'Four bits go from 0 to 15: sixteen places.'],
      ['Place 3 holds 5. You write 9 to place 3. What is in it now?', ['9', '5', '14', "3"], 'Writing replaces the old number.'],
      ['What happens when the gate and the chip talk on the bus at the same time?', ['They push against each other', 'They add up', 'Nothing', "The chip automatically waits for the gate to finish"], 'Two outputs on at once: who wins is chance, and blocks get warm.'],
    ],
  },
  'de-vinger-die-aanwijst': {
    title: 'The pointing finger', sub: 'The program counter',
    cards: [
      ['A finger along the lines', 'When you read a recipe, your finger points at the line you are on. In a computer the program counter does that: it points at the place in the memory whose turn it is.'],
      ['One on at every tick', 'At every tick the counter adds one. The chip then shows the number of the next place. After place 15 it starts at 0 again.'],
      ['Who chooses the place?', 'A chooser lets one of two inputs through. With the Counter wire on 0 you choose the place, to type in a program. On 1 the counter chooses, to read the program.'],
    ],
    quiz: [
      ['The counter is at 6. You give two ticks. Where is it now?', ['8', '7', '6', "0"], 'One on at every tick: 7, then 8.'],
      ['The counter is at 15. You give one tick. Where is it now?', ['0', '16', '15', "14"], 'Four lights go up to 15. After that it starts at 0 again.'],
      ['What does the chooser do?', ['It lets one of two inputs through', 'It adds up', 'It remembers a number', "It picks the larger of the two numbers"], 'The 74HC157 chooses: your wires or the counter.'],
    ],
  },
  'opdracht-voor-opdracht': {
    title: 'Instruction by instruction', sub: 'Fetch and do',
    cards: [
      ['Fetch', 'The computer fetches the instruction from the place the counter points at, and puts it in the instruction register. Then the counter moves one on.'],
      ['Do', 'The control looks at the instruction in the register and carries it out. The instruction is one number: the big half (the sixteens) says what, the small half (0 to 15) which place.'],
      ['Again and again', 'A computer fetches an instruction, does it, fetches the next one and does that too. A memory box remembers which of the two is next. Every computer works like this, including the one in your phone.'],
    ],
    quiz: [
      ['How many ticks does one instruction take in your computer?', ['2', '1', '8', "4"], 'One tick to fetch and one to do.'],
      ['When does the program counter move one on?', ['At Fetch', 'At Do', 'At every tick', "Only when the working value is zero"], 'At Fetch. That way it moves one place per instruction.'],
      ['The instruction register holds 35. What does the big half say?', ['Instruction 2', 'Place 3', 'Instruction 35', "Instruction 3"], '35 = 32 + 3. The big half is 2 (32 = 2 × 16), the small half is 3.'],
    ],
  },
  'een-getal-als-opdracht': {
    title: 'A number as an instruction', sub: 'The translator',
    cards: [
      ['Two halves', 'An instruction is one number. The big half is the number of the instruction, the small half the place. 20 = 16 × 1 + 4: instruction 1 with place 4.'],
      ['The translator', 'The translator looks at the number and makes exactly one control wire low. Number 1 is Load, number 5 is Show.'],
      ['Load and Show', 'Load puts the number from a place into the working number. Show copies the working number to the output, where it stays.'],
    ],
    quiz: [
      ['What does the instruction 21 mean?', ['Load place 5', 'Show place 1', 'Load place 21', "Jump to place 5"], '21 = 16 + 5. Number 1 is Load, place 5.'],
      ['Which number is the Show instruction?', ['80', '5', '50', "208"], 'Show is number 5: 16 × 5 = 80.'],
      ['How many control wires does the translator make low at once?', ['1', '3', '8', "4"], 'Exactly one: that of the instruction whose turn it is.'],
    ],
  },
  'het-rekenhart-van-de-computer': {
    title: 'The calculating heart of the computer', sub: 'Plus and Minus',
    cards: [
      ['Working number and memory', 'At Plus the computer calculates: working number plus the number from a place. The result goes back into the working number.'],
      ['Minus is flipped plus', 'For Minus gatekeepers flip every bit of the number and add 1. Then adding gives exactly the difference.'],
      ['A chooser for the working number', 'At Load the working number takes over the bus, at Plus and Minus the sum. A chooser lets the right number through. The bit of the instruction worth 32 decides: Plus and Minus have it, Load does not.'],
    ],
    quiz: [
      ['The working number is 30 and place 9 holds 12. What does Plus place 9 do?', ['Working number becomes 42', 'Working number becomes 12', 'Place 9 becomes 42', "Working value becomes 39 because 9 is the address"], '30 + 12 = 42, and that goes back into the working number.'],
      ['Which number is the instruction Minus place 9?', ['57', '39', '93', "48"], 'Minus is number 3: 16 × 3 + 9 = 57.'],
      ['The working number is 200 and you add 100. What happens?', ['Working number becomes 44 and Over lights up', 'Working number becomes 300', 'Nothing happens', "Working value becomes 44 with no Overflow signal"], '300 does not fit in eight lights: 300 − 256 = 44, and Over lights up.'],
    ],
  },
  'herhalen-en-beslissen': {
    title: 'Repeating and deciding', sub: 'Jump, store and stop',
    cards: [
      ['Jumping', 'Jump puts a new place into the program counter. The program carries on there. Jump back, and you have a loop.'],
      ['Deciding', 'Jump if over only jumps when the Over flag is on. After Minus that means: it still fitted. That way a loop stops by itself.'],
      ['Storing and stopping', 'Store puts the working number back into a place in the memory. Stop holds back the tick: the computer stays put until you press Back.'],
    ],
    quiz: [
      ['What does the instruction 102 do?', ['Jump to place 6', 'Store at place 6', 'Load place 6', "Show what is in place 6"], '102 = 96 + 6. Number 6 is Jump, place 6.'],
      ['The working number is 2 and you do Minus 1. Does Jump if over jump?', ['Yes, 1 fits in 2', 'No', 'Only at Plus', "Only if the working value was already 0"], '2 − 1 = 1 fits: the flag comes on, so the computer jumps.'],
      ['Which instruction is 0?', ['Stop', 'Load', 'Show', "Store"], 'Number 0 is Stop. So an empty place is also Stop.'],
    ],
  },
  'keer-zonder-keer': {
    title: 'Times without times', sub: 'Your program',
    cards: [
      ['A clock', 'The ticker gives the beat. At every tick the computer takes one step: fetch or do. That way it runs through your program by itself.'],
      ['Times with a loop', 'Your computer cannot multiply. But 6 × 7 is adding 6 seven times. A loop does that, and a counter at a place in the memory counts down.'],
      ['Software', 'With eight simple instructions you can make much more than those eight. That is software: clever orders of simple instructions.'],
    ],
    quiz: [
      ['How does your computer calculate 6 × 7?', ['Adding 6 seven times', 'With a multiply block', 'It cannot', "It adds 6 and 7 once"], 'With a loop: 6 more each time and a counter that counts down.'],
      ['How many ticks does one instruction take?', ['2', '1', '7', "3"], 'One to fetch, one to do.'],
      ['Why does the program keep the answer so far at a place?', ['There is only one working number, and the counter needs it too', 'That way the sums cost the computer less power', 'It does not need to, the working number remembers it all', "Because addition is allowed only at one fixed address"], 'The working number is also used to count the counter down. That is why the answer goes to a place of its own in the memory for a while (in the lesson that is place 13).'],
    ],
  },
  'toetsen-worden-getallen': {
    title: 'Keys become numbers', sub: 'The keyboard',
    cards: [
      ['Every key a number', 'Sixteen keys fit exactly in four bits: 0 to 15. A key chip sees which key is low and says its number.'],
      ['Shifting along', 'At every key the typed number shifts up four bits: what was there becomes 16 times bigger, and the new key is added. Two keys fill one number from 0 to 255 this way.'],
      ['Bouncing', 'A button makes contact a few times on one press. A brake and a disc make the computer wait a moment, so one press is one key.'],
    ],
    quiz: [
      ['You type 1 and then 8. Which number do you get?', ['24', '18', '9', "8"], 'The first key shifts up four bits and becomes 16 times bigger: 1 × 16 = 16. Then the 8 is added: 16 + 8 = 24.'],
      ['You press key 3 and key 12 at the same time. What does the key chip pass on?', ['12: the highest wins', '3: the lowest wins', '15: they add up', "0: pressing together does not count as input"], 'The 74HC148 gives priority to the highest key.'],
      ['Why is there a disc at the tick of the keyboard?', ['So one press is one tick', 'To save power', 'To make the keys light up', "To put the number in the character display in advance"], 'Without the disc the button bounces and one press sometimes shifts twice.'],
    ],
  },
  'letters-zijn-getallen': {
    title: 'Letters are numbers', sub: 'The letter window',
    cards: [
      ['A number per letter', 'To a computer a letter is a number. A is 65, B is 66, H is 72, a space is 32. That list is called ASCII.'],
      ['A screen with its own chip', 'The letter window has a little chip that draws the letter for every number, and remembers where the next letter goes.'],
      ['Letter or command', 'With RS high the number is a letter. With RS low it is a command: 12 switches the screen on, 1 clears it, 56 sets two lines and 192 jumps to the second line.'],
    ],
    quiz: [
      ['Which letter is 66?', ['B', 'A', 'C', "D"], 'A is 65, so 66 is B.'],
      ['Why do you see nothing before the command 12 comes?', ['The screen is off after switching on', 'There is no power yet', 'The letters are white on white', "The display waits for the working value to become 0"], 'After switching on, the screen waits for the command to switch on.'],
      ['What does the instruction Command (208) do differently from Show (80)?', ['The screen reads the working number as a command', 'The working number gets bigger', 'The computer stops', "The display treats the same number as a letter and writes it twice"], '208 is 80 + 128. That extra bit worth 128 makes RS low: the screen sees a command instead of a letter.'],
    ],
  },
  'beslissen-op-nul': {
    title: 'Deciding on zero', sub: 'Jump if zero',
    cards: [
      ['A question for the working number', 'Jump if zero looks at the working number. If it is 0, the computer jumps to the place in the instruction. If it is anything else, it just carries on with the next place.'],
      ['Eight bits, one answer', 'OR gates check two by two whether there is a 1 in the working number. After three rounds one answer is left. If that is 0, the whole number is 0. That signal is called the zero flag.'],
      ['A loop that stops in time', 'Count a counter down and jump out of the loop as soon as it is 0: almost every loop in a computer works like that. Going round zero times is right too.'],
    ],
    quiz: [
      ['The working number is 0. What does Jump if zero to place 9 do?', ['It jumps to place 9', 'It carries on with the next place', 'It stops', "It jumps to place 0 regardless of the chosen address"], 'At 0 it jumps. At any other number it just carries on.'],
      ['How does the computer see that the working number is 0?', ['The OR gates find no 1 anywhere', 'The Over flag goes on', 'The working number turns red', "It checks whether the memory address is set to 0"], 'Only when all eight bits are 0 does a 0 come out of the OR gates.'],
      ['Which number is the instruction Jump if zero to place 9?', ['249', '121', '9', "240"], 'Jump if zero is instruction 15: 15 × 16 + 9 = 249. 121 is Jump if over to place 9.'],
    ],
  },
  'geheugen-zonder-stroom': {
    title: 'Memory without power', sub: 'Working memory and EEPROM',
    cards: [
      ['Forgetting without power', 'Working memory (RAM) and registers hold every bit with power. Take the power off, and everything is gone.'],
      ['Charge behind a layer', 'An EEPROM locks every bit in as a bit of charge behind an insulating layer. It stays there for years, even without power. Writing does take longer: about a hundredth of a second per number.'],
      ['Both are needed', 'A computer calculates in fast working memory and keeps things in memory that lasts. When your laptop starts up, it copies everything from the SSD into working memory.'],
    ],
    quiz: [
      ['You take the power off and switch it on again. What is still there?', ['What is in the EEPROM', 'What was in the registers', 'Nothing', "The last value shown on the output"], 'Only memory that lasts remembers without power. Registers start at 0 again.'],
      ['Why does a computer not just calculate in the EEPROM?', ['Writing is too slow and wears the chip out', 'It cannot remember numbers', 'It is too big', "Because reading immediately erases the numbers"], 'An EEPROM writes about a hundredth of a second per number, and each place can only be written about a hundred thousand times.'],
      ['Which memory in your laptop is most like an EEPROM?', ['The SSD', 'The working memory', 'The registers in the processor', "The graphics card’s working memory"], 'An SSD is flash memory: a fast relative of the EEPROM.'],
    ],
  },
  'een-opdracht-onthouden': {
    title: 'Remembering an instruction', sub: 'Four buttons, two bits',
    cards: [
      ['Four buttons, two bits', 'For +, −, × and ÷ you only need two bits: Subtract and Multiply, in that order. 00 is +, 10 is −, 01 is × and 11 is ÷.'],
      ['The box remembers it', 'A button puts the two bits in a memory box. When you let go of the button, the machine still knows what you wanted. That box is called the instruction register.'],
      ['A computer in miniature', 'Every processor remembers instructions, calculates, counts and shows digits. It just has many more instructions and ticks billions of times per second.'],
    ],
    quiz: [
      ['How many choices fit in two bits?', ['4', '2', '8', "16"], 'Two bits can be 00, 01, 10 and 11. That makes four choices.'],
      ['Where does the machine remember which button you pressed?', ['In a memory box', 'In the calculating heart', 'In the displays', "In the power supply until you disconnect it"], 'The instruction register holds on to the two bits.'],
      ['Which two bits belong to ÷?', ['11', '00', '10', "01"], 'Subtract and Multiply: subtracting many times is dividing.'],
    ],
  },
};

for (const [slug, extra] of Object.entries(THEORIE_VERDIEPING)) theoryEn[slug]?.cards.push(...extra.map((c): [string, string] => [c.h[1], c.p[1]]));
