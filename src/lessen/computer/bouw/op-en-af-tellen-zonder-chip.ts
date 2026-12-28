import { bouwles } from '../../bouwles.ts';
import { BTN, CHIP, LED, PWR, R, TG, W } from '../../../core.ts';
import { HELP_POWER, POWER, VOEDING, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-53 en opgeslagen voortgang hangen eraan. */
  id: 53,
  nl: {
    chapter: 6, title: 'Op en af tellen zonder chip', tech: 'Een teller die omhoog en omlaag telt, uit geheugenvakjes en ANDERS-poorten',
    goal: 'Bouw de 74HC193 na in het klein: een teller van twee bits die met één draadje omhoog of omlaag telt.',
    tryText: 'Zet Richting op min en druk op TEL: de teller gaat omhoog. Zet Richting op plus: nu telt hij bij elke druk omlaag, van 0 naar 3, 2, 1.',
    predict: { q: 'De teller staat op 0 en Richting staat op omlaag. Je drukt op TEL. Wat zie je?', opts: ['3: beide lampjes aan', '1: alleen het linker lampje', 'Er verandert niets', "2: alleen het lampje van 2 brandt"], a: 0, why: 'Onder 0 is er geen getal, dus de teller gaat rond naar het hoogste: 3. De 74HC193 gaat zo van 0 naar 15.', set: [{ R: true }, { R: true, S: true }] },
    steps: [
      { text: 'Twee [[blokjes|chip|chips]]: de <b>74HC74</b> met pootje 1 in <b>e2</b> en de <b>74HC86</b> met pootje 1 in <b>e11</b>. Inkepingen naar rij 1.', add: [CHIP('74HC74', 2, 'U1'), CHIP('74HC86', 11, 'U2')] },
      { text: 'Stroom voor de blokjes. Verbind onderaan de twee <b>plus-rijen</b> en de twee <b>min-rijen</b>. Draadjes van rechts plus naar <b>j2</b> en <b>j11</b>, en van <b>a8</b> en <b>a17</b> naar de <b>min-rij</b>.', add: [W('L+:30', 'R+:30'), W('L-:29', 'R-:29'), W('R+', 'j2'), W('R+', 'j11'), W('a8', 'L-'), W('a17', 'L-')] },
      { text: 'Wissen en zetten staan vast op plus: draadjes van <b>a2</b> en <b>a5</b> naar de <b>plus-rij</b> links, en van <b>j3</b> en <b>j6</b> naar de <b>plus-rij</b> rechts. De twee ANDERS-poorten rechts gebruik je niet: draadjes van <b>j12</b>, <b>j13</b>, <b>j15</b> en <b>j16</b> naar de <b>min-rij</b> rechts.', add: [W('a2', 'L+', 'red'), W('a5', 'L+', 'red'), W('j3', 'R+', 'red'), W('j6', 'R+', 'red'), W('j12', 'R-', 'black'), W('j13', 'R-', 'black'), W('j15', 'R-', 'black'), W('j16', 'R-', 'black')] },
      { text: 'Het eerste vakje (de 1) klapt bij elke tik om, omhoog en omlaag: draadje van <b>d7</b> naar <b>d3</b>.', add: [W('d7', 'd3', 'green')] },
      { text: 'Het draadje in <b>a12</b> is de Richting: min is omhoog, plus is omlaag. De eerste ANDERS-poort vergelijkt de 1 met de richting: draadje van <b>c6</b> naar <b>c11</b>.', add: [TG('a12', 'R', 'L'), W('c6', 'c11', 'blue')] },
      { text: 'De tweede ANDERS-poort beslist of de 2 omklapt. Draadjes van <b>d13</b> naar <b>d14</b>, van <b>g7</b> naar <b>d15</b> en van <b>d16</b> naar <b>g4</b>.', add: [W('d13', 'd14'), W('g7', 'd15', 'blue'), W('d16', 'g4', 'green')] },
      { text: 'De knop TEL in <b>e20, f20, e22, f22</b>. Draadje van rechts <b>plus</b> naar <b>j20</b>. [[Stroomrem van 10k|r10k]] van <b>a22</b> naar de <b>min-rij</b>. De tik gaat naar beide vakjes: draadjes van <b>b22</b> naar <b>b4</b> en van <b>d4</b> naar <b>g5</b>.', add: [BTN(20, 'S'), W('R+', 'j20'), R('a22', 'L-', 10000), W('b22', 'b4', 'yellow'), W('d4', 'g5', 'yellow')] },
      { text: 'Twee lampjes, elk met een [[stroomrem van 1k|r1k]]. De 1: stroomrem van <b>b6</b> naar <b>b9</b>, lampje van <b>a9</b> naar de <b>min-rij</b> links. De 2: stroomrem van <b>h7</b> naar <b>h9</b>, lampje van <b>i9</b> naar de <b>min-rij</b> rechts.', add: [R('b6', 'b9', 1000), LED('a9', 'L-', 'red', 'D1'), R('h7', 'h9', 1000), LED('i9', 'R-', 'red', 'D2')] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min.', add: [PWR('L')] },
    ],
    inputs: [{ id: 'R', label: 'Richting', kind: 'bit', on: 'omlaag', off: 'omhoog' }, { id: 'S', label: 'TEL', kind: 'press' }],
    logic: (s, prev, was) => {
      let n = (prev?.D1 ?? 0) + 2 * (prev?.D2 ?? 0);
      if (s.S && !was?.S) n = (n + (s.R ? 3 : 1)) & 3;
      return { D1: n & 1, D2: n >> 1 };
    },
    sequence: [{}, { S: true }, {}, { S: true }, {}, { R: true }, { R: true, S: true }, { R: true }, { R: true, S: true }, { R: true }, { R: true, S: true }, { R: true }, { R: true, S: true }, { R: true }, {}, { S: true }, {}],
    say: (s) => 'Richting ' + (s.R ? 'omlaag' : 'omhoog') + (s.S ? '. Tik!' : '.'),
    help: [
      { q: 'Hebben beide blokjes stroom: plus naar j2 en j11, min naar a8 en a17?', fix: 'Sluit de ontbrekende draadjes aan, en verbind onderaan de plus-rijen en de min-rijen.' },
      { q: 'Telt de teller altijd omhoog, ook met Richting op plus? Kijk het draadje van c6 naar c11 en de richting in a12 na.', fix: 'De eerste ANDERS-poort moet de 1 en de richting allebei zien.' },
      { q: 'Telt het rechter lampje niet mee? Kijk de draadjes van d13 naar d14, van g7 naar d15 en van d16 naar g4 na.', fix: 'Die gaan langs de tweede ANDERS-poort, die beslist of de 2 omklapt.' },
      { q: 'Gaat de tik naar beide vakjes: b22 naar b4 en d4 naar g5?', fix: 'Krijgt één vakje geen tik, dan telt de teller niet goed.' },
      voedingHulp,
    ],
    snap: 'Omhoog klapt de 2 om als de 1 op 1 staat. Omlaag klapt de 2 om als de 1 op 0 staat. Eén ANDERS-poort draait de 1 om als je omlaag telt, de tweede doet de rest. Zo zit het ook in de 74HC193, met twee sets poorten voor vier bits. De 74HC192 heeft er nog een poort bij die na 9 weer bij 0 begint.',
    names: ['teller', 'xor'],
    deeper: [
      { level: 1, h: 'Omlaag is omhoog in spiegelbeeld', p: 'Omhoog: een vakje klapt om als alle vakjes ervoor 1 zijn. Omlaag: als alle vakjes ervoor 0 zijn. Draai je de vakjes om, dan is omlaag tellen gewoon omhoog tellen.' },
      { level: 2, h: 'Tot 9 in plaats van 15', p: 'De 74HC192 telt in gewone cijfers. Na 9 (1001) zet een extra poort de teller op 0 en geeft een seintje door, net als bij tientallen.' },
      { level: 2, h: 'Twee klokpootjes in de echte chip', p: 'De 74HC193 heeft geen richtingdraadje maar twee klokpootjes: UP en DOWN. Van binnen maakt hij er hetzelfde van: een tik en een richting.' },
    ],
    challenge: 'Tel omhoog naar 2 en dan twee keer omlaag. Waar kom je uit, en klopt dat met rekenen?',
    coach: 'Zeg voor elke druk hardop wat je verwacht. Zet daarna Richting om en doe het opnieuw.',
    parts: [['bb', 1], ['c74', 1], ['c86', 1], ['btn', 1], ['led', 2], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['L+', 'R+'], ['L-', 'R-'], ['d3', 'e7'], ['b4', 'g5'], ['c6', 'e11']], links: [['a22', 'L-', 'res', 10000]] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je bouwt een teller die omhoog én omlaag kan tellen, uit twee geheugenvakjes en twee ANDERS-poorten. Zo werkt de 74HC193 van binnen, in het klein.',
      happens: 'Met Richting op min telt de teller omhoog bij elke druk, met Richting op plus telt hij omlaag.',
      plan: ['Twee blokjes met stroom.', 'Wissen, zetten en ongebruikte poorten vastzetten.', 'Het eerste vakje klapt om bij elke tik.', 'De richting en twee ANDERS-poorten.', 'De knop TEL, de lampjes en de voeding.'],
      learn: 'Omlaag tellen is omhoog tellen met de vakjes omgedraaid. Eén ANDERS-poort met de richting doet dat omdraaien.',
    },
    steps: [
      ['De 74HC74 heeft de twee vakjes van je getal. De 74HC86 heeft de ANDERS-poorten (XOR) die beslissen wat er omklapt. Vergeleken met de vorige teller komt er één poort bij. Die ene poort maakt het verschil tussen op en af.', 'Zonder geheugenvakjes is er niets om te tellen.'],
      ['Elk blokje heeft eigen stroom nodig: plus rechtsboven, min linksonder. Zodra de voeding aan gaat, geven alle poorten meteen antwoord op wat er op hun ingangen staat. Nu nog de draadjes ertussen.', 'Zonder stroom geven de blokjes geen antwoord.'],
      ['Wissen en zetten werken op een 0, dus op plus doen ze niets. Ongebruikte poorten mogen niet loshangen. De teller begint na het aansluiten op een willekeurig getal. Met tellen kom je vanzelf weer bij 0 uit.', 'Een losse ingang vangt storing op: de teller springt dan zomaar of het blokje wordt warm.'],
      ['Het eerste vakje krijgt zijn eigen omgekeerde terug. Omhoog of omlaag: de 1 klapt altijd om. Kijk maar: 0, 1, 2, 3 en 3, 2, 1, 0. In beide rijtjes is het om de beurt even en oneven.', 'Zonder dit draadje weet het eerste vakje niet wat het moet bewaren.'],
      ['De eerste ANDERS-poort draait de 1 om als je omlaag telt. Bij omhoog gaat de 1 er ongewijzigd doorheen. Zo kiest één draadje welke kant de teller op gaat.', 'Zonder richting telt de teller alleen omhoog.'],
      ['De tweede ANDERS-poort: de 2 klapt om als de (eventueel omgedraaide) 1 op 1 staat. Omlaag klapt de 2 dus om als de 1 op 0 staat. Dan moet je lenen, net als bij aftrekken op papier.', 'Zonder deze poort telt de 2 niet mee.'],
      ['De knop TEL is de klok voor beide vakjes tegelijk. De stroomrem (weerstand) houdt hem in rust op 0. Omdat ze samen kijken, zie je nooit een tussenstand. Daarom heet dit een teller met één gezamenlijke klok.', 'Zonder klok blijft de teller staan.'],
      ['De lampjes (LED) laten het getal zien: links is 1 waard, rechts 2. Druk vier keer op TEL en je bent weer terug waar je begon. Een losse knop kan natrillen, dan telt hij er soms twee.', 'Zonder lampjes zie je niet waar de teller staat.'],
      VOEDING,
    ],
  },
  en: {
    title: 'Counting up and down without a chip', tech: 'A counter that counts up and down, from memory boxes and XOR gates',
    goal: 'Rebuild the 74HC193 in small: a two-bit counter that counts up or down with one wire.',
    tryText: 'Set Direction to minus and press COUNT: the counter goes up. Set Direction to plus: now it counts down on every press, from 0 to 3, 2, 1.',
    snap: 'Up, the 2 flips when the 1 is 1. Down, the 2 flips when the 1 is 0. One XOR gate inverts the 1 when you count down, the second does the rest. That is how it is in the 74HC193 too, with two sets of gates for four bits. The 74HC192 has one more gate that starts at 0 again after 9.',
    challenge: 'Count up to 2 and then down twice. Where do you end up, and does that match the sum?',
    coach: 'Before each press, say out loud what you expect. Then switch Direction and do it again.',
    intro: {
      what: 'You build a counter that can count up and down, from two memory boxes and two XOR gates. That is how the 74HC193 works inside, in small.',
      happens: 'With Direction on minus the counter counts up on every press, with Direction on plus it counts down.',
      plan: ['Two blocks with power.', 'Tie clear, set and unused gates.', 'The first box flips on every tick.', 'The direction and two XOR gates.', 'The COUNT button, the lights and the power.'],
      learn: 'Counting down is counting up with the boxes inverted. One XOR gate with the direction does that inverting.',
    },
    predict: { q: 'The counter is at 0 and Direction is set to down. You press COUNT. What do you see?', opts: ['3: both lights on', '1: only the left light', 'Nothing changes', "2: only the light for 2 stays on"], why: 'There is no number below 0, so the counter wraps round to the highest: 3. The 74HC193 goes from 0 to 15 like this.' },
    steps: [
      ['Two [[blocks|chip|chips]]: the <b>74HC74</b> with leg 1 in <b>e2</b> and the <b>74HC86</b> with leg 1 in <b>e11</b>. Notches toward row 1.', 'The 74HC74 has the two boxes of your number. The 74HC86 has the XOR gates that decide what flips. Compared with the last counter, one gate is added. That one gate makes the difference between up and down.', 'Without memory boxes there is nothing to count.'],
      ['Power for the blocks. At the bottom, connect the two <b>plus rows</b> and the two <b>minus rows</b>. Wires from plus on the right to <b>j2</b> and <b>j11</b>, and from <b>a8</b> and <b>a17</b> to the <b>minus row</b>.', 'Each block needs its own power: plus top right, minus bottom left. As soon as the power goes on, all gates answer at once to what is on their inputs. Now only the wires in between are missing.', 'Without power the blocks give no answer.'],
      ['Clear and set stay on plus: wires from <b>a2</b> and <b>a5</b> to the <b>plus row</b> on the left, and from <b>j3</b> and <b>j6</b> to the <b>plus row</b> on the right. You do not use the two XOR gates on the right: wires from <b>j12</b>, <b>j13</b>, <b>j15</b> and <b>j16</b> to the <b>minus row</b> on the right.', 'Clear and set work on a 0, so on plus they do nothing. Unused gates must not dangle. After connecting, the counter starts at a random number. By counting on, you get back to 0 by yourself.', 'A loose input picks up noise: the counter then jumps at random or the block gets warm.'],
      ['The first box (the 1) flips on every tick, up and down: a wire from <b>d7</b> to <b>d3</b>.', 'The first box gets its own opposite back. Up or down: the 1 always flips. Just look: 0, 1, 2, 3 and 3, 2, 1, 0. Both rows switch between even and odd at every step.', 'Without this wire the first box does not know what to store.'],
      ['The wire in <b>a12</b> is the Direction: minus is up, plus is down. The first XOR gate compares the 1 with the direction: a wire from <b>c6</b> to <b>c11</b>.', 'The first XOR gate inverts the 1 when you count down. When counting up, the 1 goes through unchanged. That way one wire chooses which way the counter goes.', 'Without a direction the counter only counts up.'],
      ['The second XOR gate decides whether the 2 flips. Wires from <b>d13</b> to <b>d14</b>, from <b>g7</b> to <b>d15</b> and from <b>d16</b> to <b>g4</b>.', 'The second XOR gate: the 2 flips when the (possibly inverted) 1 is 1. So going down, the 2 flips when the 1 is at 0. Then you have to borrow, just like subtracting on paper.', 'Without this gate the 2 does not count along.'],
      ['The COUNT button in <b>e20, f20, e22, f22</b>. A wire from <b>plus</b> on the right to <b>j20</b>. [[10k brake|r10k]] from <b>a22</b> to the <b>minus row</b>. The tick goes to both boxes: wires from <b>b22</b> to <b>b4</b> and from <b>d4</b> to <b>g5</b>.', 'The COUNT button is the clock for both boxes at once. The brake (resistor) keeps it at 0 at rest. Because they look together, you never see an in-between state. That is why this is called a counter with one shared clock.', 'Without a clock the counter stands still.'],
      ['Two lights, each with a [[1k brake|r1k]]. The 1: brake from <b>b6</b> to <b>b9</b>, light from <b>a9</b> to the <b>minus row</b> on the left. The 2: brake from <b>h7</b> to <b>h9</b>, light from <b>i9</b> to the <b>minus row</b> on the right.', 'The lights (LED) show the number: left is worth 1, right 2. Press COUNT four times and you are back where you started. A loose button can bounce, and then it sometimes counts two.', 'Without lights you cannot see where the counter is.'],
      POWER,
    ],
    inputs: { R: ['Direction', 'down', 'up'], S: ['COUNT'] },
    say: (s) => 'Direction ' + (s.R ? 'down' : 'up') + (s.S ? '. Tick!' : '.'),
    help: [
      ['Do both blocks have power: plus to j2 and j11, minus to a8 and a17?', 'Connect the missing wires, and join the plus rows and the minus rows at the bottom.'],
      ['Does the counter always count up, even with Direction on plus? Check the wire from c6 to c11 and the direction in a12.', 'The first XOR gate must see both the 1 and the direction.'],
      ['Does the right light not count along? Check the wires from d13 to d14, from g7 to d15 and from d16 to g4.', 'They go through the second XOR gate, which decides whether the 2 flips.'],
      ['Does the tick go to both boxes: b22 to b4 and d4 to g5?', 'If one box gets no tick, the counter does not count properly.'],
      HELP_POWER,
    ],
    deeper: [
      ['Down is up in a mirror', 'Up: a box flips when all boxes before it are 1. Down: when all boxes before it are 0. Invert the boxes and counting down is just counting up.'],
      ['To 9 instead of 15', 'The 74HC192 counts in ordinary digits. After 9 (1001) an extra gate sets the counter to 0 and passes a signal on, just like with tens.'],
      ['Two clock legs in the real chip', 'The 74HC193 has no direction wire but two clock legs: UP and DOWN. Inside it turns them into the same thing: a tick and a direction.'],
    ],
  },
  kern: [
    ["Omlaag tellen is omhoog tellen met de vakjes omgedraaid.","Counting down is counting up with the cells flipped."],
    ["Een ANDERS-poort (XOR) met de richting doet dat omdraaien.","An XOR gate with the direction does that flipping."],
    ["Zo kan één teller met één draadje omhoog of omlaag tellen, zoals de 74HC193.","That way one counter can count up or down with one wire, like the 74HC193."],
  ],
});
