/** English text for the theory, in the same order as theorie.ts. The structure (widgets, answers, links) comes from the Dutch file. */
export interface TheoryText { title: string; sub: string; cards: [string, string, string?][]; quiz: [string, string[], string][] }

export const partTitles = ['Switches and gates', 'Calculating with bits', 'Remembering', 'The computer'];

export const theoryEn: Record<string, TheoryText> = {
  'aan-en-uit': {
    title: 'On and off', sub: 'One switch, two states',
    cards: [
      ['Two states', 'A switch is closed or open. Closed: current flows and the light glows. Open: everything stops.', 'Switch the light on.'],
      ['1 and 0', 'A computer calls closed 1 and open 0. That is all it knows. One such 1 or 0 is called a bit.'],
      ['Why only two?', 'On or off is easy to tell apart, even when the current wobbles a little. That is why a computer hardly ever makes a mistake.'],
    ],
    quiz: [
      ['How many states does one bit have?', ['Two', 'Ten', 'One'], 'A bit is 1 or 0, on or off.'],
      ['The switch is closed. Which number goes with that?', ['1', '0'], 'Closed means: current flows. That is 1.'],
      ['Why does a computer calculate with only two states?', ['On and off are easy to tell apart', 'Because ten digits do not exist', 'Because it looks nicer'], 'Two states are almost impossible to mix up. That keeps the calculating reliable.'],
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
      ['0 goes into a NOT gate. What comes out?', ['1', '0'], 'NOT flips: 0 becomes 1.'],
      ['What does the circle at the tip of a gate mean?', ['Flipped', 'Light', 'Power on'], 'The circle always means: the answer is turned around.'],
      ['You put two NOT gates in a row and feed in 1. What comes out?', ['1', '0'], 'Flipping twice brings you back to the start.'],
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
      ['A is 1 and B is 0. What does AND give?', ['0', '1'], 'AND wants both to be 1. B is 0, so 0.'],
      ['How many of the four states give 1 with AND?', ['One', 'Two', 'Three'], 'Only 1 and 1 gives 1.'],
      ['Which circuit is an AND?', ['Two buttons in a row', 'Two buttons side by side', 'One button'], 'In a row, the current has to go through both.'],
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
      ['A is 0 and B is 1. What does OR give?', ['1', '0'], 'One 1 is enough for OR.'],
      ['When does OR give 0?', ['When A and B are both 0', 'When A and B are both 1', 'Never'], 'Only without any 1 does OR stay at 0.'],
      ['Which circuit is an OR?', ['Two buttons side by side', 'Two buttons in a row'], 'Side by side gives the current two paths.'],
    ],
  },
  'meer-poorten': {
    title: 'NAND, NOR and XOR', sub: 'The whole family',
    cards: [
      ['With a circle added', 'NAND is AND, but flipped. NOR is OR, but flipped. Pick a gate and try it out.'],
      ['XOR', 'XOR gives 1 when A and B differ. That is how the stair light works: flip one switch and the light always changes.'],
      ['One gate for everything', 'With only NAND gates you can make NOT, AND and OR. That is why many chips are made of thousands of NAND gates.'],
    ],
    quiz: [
      ['A is 1 and B is 1. What does NAND give?', ['0', '1'], 'AND would give 1. NAND flips that: 0.'],
      ['When does XOR give 1?', ['When A and B differ', 'When both are 1', 'When both are 0'], 'XOR means: one or the other, but not both.'],
      ['Which gate is inside the stair light?', ['XOR', 'AND', 'NOT'], 'Every time one switch flips, the answer changes. That is XOR.'],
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
      ['Which number is 0101?', ['5', '101', '3'], '4 + 1 = 5.'],
      ['How do you write 9 with four lights?', ['1001', '1100', '0110'], '8 + 1 = 9.'],
      ['What is the biggest number with 4 lights?', ['15', '16', '4'], 'All four on: 8 + 4 + 2 + 1 = 15.'],
      ['How many bits are in a byte?', ['8', '4', '10'], 'A byte is eight bits: numbers from 0 up to 255.'],
    ],
  },
  'het-emmertje': {
    title: 'The bucket and the tick', sub: 'Making time with current',
    cards: [
      ['A bucket for current', 'A bucket (capacitor) fills up with current and can drain again. A bigger brake makes it fill more slowly.', 'Make the filling twice as slow.'],
      ['Full, empty, full', 'A block watches how full the bucket is. Full: light off and drain. Empty: light on and fill again. That makes a tick.'],
      ['The beat of the computer', 'At every tick a computer does one step. Your laptop ticks billions of times per second. That number is the clock speed (in gigahertz).'],
    ],
    quiz: [
      ['You choose a bigger brake. What happens to the ticking?', ['It gets slower', 'It gets faster', 'Nothing changes'], 'Less current per second: the bucket is full later.'],
      ['What does a computer use the tick for?', ['To work step by step', 'To light the screen', 'To save power'], 'Every tick is one step in the program.'],
      ['What does a bucket (capacitor) do?', ['Store current for a moment and give it back', 'Flip current', 'Make light'], 'Filling and draining takes time. That is how you make a tick.'],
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
      ['What is 1 + 1 in binary?', ['10', '2', '11'], 'You write two as 10: write 0, carry 1.'],
      ['What is 0011 + 0001?', ['0100', '0012', '0010'], '3 + 1 = 4. Two columns carry a 1.'],
      ['Which gate in the half adder gives what you carry?', ['AND', 'XOR', 'NOT'], 'You only carry something when both bits are 1: AND.'],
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
      ['What does the computer do first for A − B?', ['Flip B', 'Flip A', 'Swap A and B'], 'B is flipped and then 1 is added.'],
      ['B is 0101. What is B flipped?', ['1010', '0101', '1111'], 'Every 1 becomes 0 and every 0 becomes 1.'],
      ['Why is no separate subtractor needed?', ['Subtracting is adding with a trick', 'Computers never subtract', 'A chip cannot do it'], 'Flip, add 1, and then use the same adder.'],
    ],
  },
  flipflop: {
    title: 'Memory: the flip-flop', sub: 'Two gates that hold each other',
    cards: [
      ['A loop', 'Two NOR gates pass their answer to each other. That way they hold each other in place, even when you let go.', 'Switch the light on and then let go.'],
      ['Set and reset', 'S (set) switches the light on. R (reset) switches it off. Press nothing and it stays as it was.'],
      ['The smallest memory', 'A flip-flop like this remembers one bit. Your computer memory is made of billions of these boxes.'],
    ],
    quiz: [
      ['You press S and let go. What does the light do?', ['Stays on', 'Goes off', 'Blinks'], 'The two gates hold each other in place.'],
      ['How many bits does one flip-flop remember?', ['One', 'Eight', 'Four'], 'One light, one bit.'],
      ['What makes the flip-flop remember?', ['The gates pass their answer to each other', 'There is a battery inside', 'The bucket stays full'], 'The loop keeps the answer in place.'],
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
      ['When does a D flip-flop look at D?', ['At the moment of the tick', 'Always', 'Never'], 'Only on the tick. After that it holds on.'],
      ['What is a register?', ['A row of boxes that store a number together', 'A list of instructions', 'A kind of light'], 'Four boxes with the same tick: one number.'],
      ['The counter shows 0111. What does it show after the tick?', ['1000', '0110', '1111'], '7 + 1 = 8.'],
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
      ['What is 1100 AND 1010?', ['1000', '1110', '0110'], 'Only the column where both are 1 stays 1.'],
      ['What is 1100 OR 1010?', ['1110', '1000', '0110'], 'Every column with at least one 1 becomes 1.'],
      ['What decides what the calculating block does?', ['A choice, made with wires', 'The number A', 'The power supply'], 'A few wires choose the sum.'],
    ],
  },
  'de-processor': {
    title: 'The processor', sub: 'Fetch, understand, do',
    cards: [
      ['Three steps, again and again', 'At every tick: fetch the instruction the counter points at. Understand what it asks. Do it. Then the next one.'],
      ['Everything you already know', 'The tick, the counter, the memory with instructions, the calculating block and a register. Together that is a processor.'],
      ['Try it yourself', 'Put a few instructions in the memory and press Start. Watch the counter move on step by step.'],
      ['A program', 'A program is simply a list of instructions. Another program, another job, the same processor.'],
    ],
    quiz: [
      ['What does a processor do at every tick?', ['Fetch, understand, do', 'Only calculate', 'Draw the screen'], 'Fetch, understand and execute: again and again.'],
      ['What keeps track of which instruction is next?', ['The counter', 'The calculating block', 'The bucket'], 'The program counter points at the next instruction.'],
      ['What is a program?', ['A list of instructions', 'A chip', 'A kind of current'], 'The processor carries out the list step by step.'],
    ],
  },
};
