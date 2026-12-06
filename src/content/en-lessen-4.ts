/** Engelse tekst van de route De grote rekenmachine. */
import { num } from '../core';
import type { LessonText } from './en';
import { HELP_POWER, POWER } from './en-lessen-1';

export const lessons4: Record<string, LessonText> = {
  'rekenen-tot-255': {
    title: 'Calculating up to 255', tech: 'The 8-bit adder and subtractor',
    goal: 'Build the calculating heart of your big calculator: it adds and subtracts numbers up to 255.',
    tryText: 'Set A and B with the boxes. Each number now has eight boxes, so you can go up to 255. With the Subtract wire you choose between plus and minus. Try 100 + 55 and then 100 − 55.',
    snap: 'Two adders in a row count up to 255 together. What does not fit in the first one travels over one wire to the second. There that one is worth 16. That way you can make a calculator as big as you like: just add another block.',
    challenge: 'Find a subtraction where all eight green lights are on. Can you explain why?',
    coach: 'First work out 15 + 1 together in light language, on paper in columns. Then let your child point out the wire on the board that carries the one to the second adder.',
    intro: {
      what: 'You build the calculating heart of a big calculator. It is Plus and minus twice, one below the other, with one wire in between. Together they calculate with numbers up to 255 instead of up to 15.',
      happens: 'You set A and B with eight wires each and choose adding or subtracting. For 100 + 55 the lights show 155, for 100 − 55 they show 45. For 15 + 1 you see the one travel to the second block.',
      plan: ['Four blocks on a long board, and power for the whole board.', 'Eight wires for A and eight for B.', 'The Subtract wire to all eight gatekeepers.', 'The answers to the adders, and the wire the one travels over.', 'Nine lights for the answer, and then the power supply.'],
      learn: 'Two adders in a row calculate with twice as many bits, because the one travels from the first to the second.',
    },
    predict: { q: 'A is 15 and B is 1. You add. Which light comes on?', opts: ['Only the light of 16', 'The lights of 1 to 8', 'No light at all'], why: '15 + 1 = 16. The first adder is full and passes the one on to the second. There it is worth 16.' },
    steps: [
      ['Press in the four [[blocks|chip]], with the notches toward row 1. The two <b>74HC86</b>: leg 1 in <b>e2</b> and in <b>e32</b>. The two <b>74HC283</b>: leg 1 in <b>e13</b> and in <b>e43</b>.', 'At the top sit a block of gatekeepers (chip 74HC86) and an adder (74HC283), just like in Plus and minus. Lower on the board sit two more for the big numbers.', 'With only two blocks you calculate up to 15 again.'],
      ['This board is long, so the power has to reach everywhere. Connect the left and right <b>plus row</b> at row 30 and at row 60, and the left and right <b>minus row</b> at row 29 and at row 59. On the left, lay two long wires from row 26 to row 36: one in the plus row and one in the minus row.', 'On a long board the plus and minus rows are sometimes split halfway. These wires make sure every half gets power on both sides.', 'Without these wires the blocks lower on the board may get no power.'],
      ['Power for the blocks: wires from plus on the right to <b>j2</b>, <b>j13</b>, <b>j32</b> and <b>j43</b>. Wires from <b>a8</b>, <b>a20</b>, <b>a38</b> and <b>a50</b> to minus on the left.', 'Every block gets its own plus on the top right and its own minus on the bottom left.', 'A block without power gives no answer.'],
      ['Number A goes straight to the adders. The first four wires: in <b>a17</b> (value 1), <b>a15</b> (2), <b>j15</b> (4) and <b>j17</b> (8). The other end in minus for 0, in plus for 1.', 'These four wires are the small part of A: 1, 2, 4 and 8. They go to the first adder.', 'A wire that dangles loose turns A into a random number.'],
      ['The other four wires of A go to the second adder: in <b>a47</b> (16), <b>a45</b> (32), <b>j45</b> (64) and <b>j47</b> (128).', 'These four are the big part of A: 16, 32, 64 and 128. They go to the second adder.', 'Without these wires A cannot be bigger than 15.'],
      ['Number B first goes past the [[gatekeepers|poort]]. The first four wires: in <b>a2</b> (1), <b>a5</b> (2), <b>j6</b> (4) and <b>j3</b> (8).', 'The small part of B goes to the gatekeepers at the top. They can flip it for subtracting.', 'A wire that dangles loose turns B into a random number.'],
      ['And the other four: in <b>a32</b> (16), <b>a35</b> (32), <b>j36</b> (64) and <b>j33</b> (128).', 'The big part of B goes to the gatekeepers lower on the board.', 'Without these wires B cannot be bigger than 15.'],
      ['The Subtract wire sits in <b>a3</b>: in minus is adding, in plus is subtracting. Pass it on to the four gatekeepers at the top: from <b>b3</b> to <b>b6</b>, over the block from <b>c3</b> to <b>g4</b>, and from <b>i4</b> to <b>i7</b>.', 'When Subtract is 0, the gatekeepers simply pass B on. When it is 1, they flip every bit.', 'If a gatekeeper misses this wire, its bit of B is never flipped and subtracting goes wrong.'],
      ['A long wire brings Subtract to the four gatekeepers lower on the board: from <b>a6</b> to <b>a33</b>. Pass it on there: from <b>b33</b> to <b>b36</b>, from <b>c33</b> to <b>g34</b> and from <b>i34</b> to <b>i37</b>.', 'The big part of B has to be flipped too when you subtract. The long wire brings the signal there.', 'Without this wire subtracting only works with small numbers.'],
      ['Bring the answers of the gatekeepers at row 2 to the adder at row 13: wires from <b>b7</b> to <b>b14</b>, from <b>c4</b> to <b>c18</b>, from <b>g8</b> to <b>g14</b> and from <b>h5</b> to <b>h18</b>.', 'These wires bring the small part of B, plain or flipped, to the first adder.', 'Without these wires the first adder does not know what B is.'],
      ['And those of the gatekeepers at row 32 to the adder at row 43: from <b>b37</b> to <b>b44</b>, from <b>c34</b> to <b>c48</b>, from <b>g38</b> to <b>g44</b> and from <b>h35</b> to <b>h48</b>.', 'And these bring the big part of B to the second adder.', 'Without these wires the second adder does not know what B is.'],
      ['The secret of subtracting: a wire from <b>d6</b> to <b>d19</b>.', 'Flipping alone is not enough: you end up 1 too low. This wire makes the first adder add 1 extra as soon as you subtract.', 'Without this wire 100 − 55 gives 44 instead of 45.'],
      ['The one travels on: a wire from <b>g20</b> to <b>d49</b>.', 'If the answer does not fit in the first adder, it passes a one on, just like adding in columns. This wire brings that one to the second adder.', 'Without this wire the one gets lost and the two adders calculate separately.'],
      ['Light of 1: [[1k brake|r1k]] from <b>b16</b> to <b>b23</b>, light from <b>a23</b> to minus. Light of 2: brake from <b>a13</b> to <b>a10</b>, light across the gap with the long leg in <b>e10</b> and the short one in <b>f10</b>, and a wire from <b>j10</b> to minus.', 'The lights (LEDs) of 1 and 2, each with its own brake (resistor). The light of 2 sits across the gap, because there is room there.', 'Without these lights you miss the 1 and the 2 in the answer.'],
      ['Light of 4: brake from <b>g16</b> to <b>g23</b>, light from <b>j23</b> to minus. Light of 8: brake from <b>i19</b> to <b>i26</b>, light from <b>j26</b> to minus.', 'The lights of 4 and 8 complete the small part of the answer.', 'Without these lights you miss the 4 and the 8 in the answer.'],
      ['Light of 16: brake from <b>b46</b> to <b>b53</b>, light from <b>a53</b> to minus. Light of 32: brake from <b>a43</b> to <b>a40</b>, light across the gap with the long leg in <b>e40</b> and the short one in <b>f40</b>, and a wire from <b>j40</b> to minus.', 'The lights of 16 and 32 come from the second adder. They sit exactly like the lights of 1 and 2, only thirty rows lower.', 'Without these lights you miss the 16 and the 32 in the answer.'],
      ['Light of 64: brake from <b>g46</b> to <b>g53</b>, light from <b>j53</b> to minus. Light of 128: brake from <b>i49</b> to <b>i56</b>, light from <b>j56</b> to minus.', 'The lights of 64 and 128 complete the answer: eight lights, together up to 255.', 'Without these lights you miss the 64 and the 128 in the answer.'],
      ['The red light of 256: brake from <b>g50</b> to <b>g57</b>, light from <b>j57</b> to minus.', 'The red light shows what no longer fits in eight lights. When subtracting it shows whether B fits in A.', 'Without this light you do not see that 200 + 100 is too big: the green lights then show 44.'],
      POWER,
    ],
    inputs: { M: ['Subtract'] },
    say: (s) => {
      const a = num(s, 'A'), b = num(s, 'B');
      if (!s.M) return a + ' + ' + b + ' = ' + (a + b) + (a + b > 255 ? '. That is more than 255: the red light of 256 joins in.' : '');
      return a >= b ? a + ' − ' + b + ' = ' + (a - b) + '. When subtracting, the red light means: it fits.' : a + ' − ' + b + ' drops below zero. The red light is off and the lights count around the clock: they show ' + ((a - b) & 255) + '.';
    },
    help: [
      ['Do all four blocks have power: wires from plus on the right to j2, j13, j32 and j43, and from a8, a20, a38 and a50 to minus?', 'Connect the missing wires. A block without power gives no answer.'],
      ['Are the plus rows and the minus rows connected at rows 29 and 30 and at rows 59 and 60, and do the two long wires on the left run from row 26 to row 36?', 'Without these wires the bottom half of the board may get no power. The lights of 16 to 256 then do not join in.'],
      ['Is there a wire from g20 to d49?', 'The one travels from the first adder to the second over that wire. Without it the one gets lost on the way, and 15 + 1 does not give 16.'],
      ['Does the Subtract wire get everywhere: from b3 to b6, from c3 to g4, from i4 to i7, from a6 to a33, from b33 to b36, from c33 to g34, from i34 to i37 and from d6 to d19?', 'If one is missing, part of B is not flipped or the adder does not add 1. Adding is then still right, but subtracting is not.'],
      HELP_POWER,
    ],
    deeper: [
      ['Why exactly 255?', 'With eight lights you make 256 different numbers. The smallest is 0, so the biggest is 255. Eight bits together are called a byte.'],
      ['What comes next?', 'This becomes the calculating heart of your big calculator. Later it gets a memory for the answer, digits on displays and a ticker for multiplying and dividing. Multiplying is adding again and again, dividing is subtracting again and again. Those lessons are still to come.'],
      ['Two blocks, one adder', 'Pin 9 of the first 74HC283 is the carry output, pin 7 of the second is the carry input. The wire from g20 to d49 connects them. Pin 7 of the first is connected to the Subtract wire, so it adds 1 when you subtract. That 1 only belongs there once, so the second adder does not get it.'],
      ['The red light', 'The light of 256 hangs on pin 9 of the second adder. When adding it means: the answer is bigger than 255. When subtracting it is on if B fits in A, and off if the answer drops below zero. That is how a calculator can tell when to stop dividing.'],
      ['A long board', 'This lesson uses 57 rows. A board with 830 holes has 63. On some boards the plus and minus rows are split halfway. The two long wires on the left from row 26 to row 36 bridge that split.'],
    ],
  },
};
