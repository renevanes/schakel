import { bouwles } from '../../bouwles.ts';
import { CHIP, LED, PWR, R, TG, W } from '../../../core.ts';
import { HELP_POWER, LOOSE, LOS, POWER, VOEDING, bit, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-11 en opgeslagen voortgang hangen eraan. */
  id: 11,
  nl: {
    chapter: 3, title: 'Optellen met lampjes', tech: 'De half adder',
    goal: 'Laat twee blokjes samen een som uitrekenen.',
    tryText: 'Zet A en B op 0 of 1. Lees de uitkomst: het lampje van 1 is één waard, het lampje van 2 is twee waard.',
    predict: { q: 'A is 1 en B is 1. Welk lampje brandt?', opts: ['Alleen het lampje van 1', 'Alleen het lampje van 2', 'Allebei', "Geen van beide"], a: 1, why: '1 + 1 = 2. Dat past niet in het lampje van 1, dus het lampje van 2 gaat aan.', set: { A: true, B: true } },
    steps: [
      { text: 'Druk het [[blokje|chip]] <b>74HC86</b> in met pootje 1 in <b>e3</b>, en het blokje <b>74HC08</b> met pootje 1 in <b>e13</b>. Inkepingen naar rij 1.', add: [CHIP('74HC86', 3, 'U1'), CHIP('74HC08', 13, 'U2')] },
      { text: 'Stroom voor beide blokjes. Verbind onderaan de twee <b>plus-rijen</b>. Draadjes van rechts plus naar <b>j3</b> en <b>j13</b>. Draadjes van <b>a9</b> en <b>a19</b> naar de <b>min-rij</b>.', add: [W('L+:30', 'R+:30'), W('R+', 'j3'), W('R+', 'j13'), W('a9', 'L-'), W('a19', 'L-')] },
      { text: 'Ingang A is een draadje in <b>a3</b>, ingang B een draadje in <b>a4</b>. Het andere eind steek je in de <b>min-rij</b> voor een 0, of in de <b>plus-rij</b> voor een 1.', add: [TG('a3', 'A', 'L'), TG('a4', 'B', 'L')] },
      { text: 'Geef A en B door aan het tweede blokje: draadje van <b>d3</b> naar <b>d13</b> en van <b>c4</b> naar <b>c14</b>.', add: [W('d3', 'd13', 'yellow'), W('c4', 'c14', 'green')] },
      { text: 'Lampje van 1: [[stroomrem van 1k|r1k]] van <b>b5</b> naar <b>b10</b>, lampje met de lange poot in <b>a10</b> en de korte in de <b>min-rij</b>.', add: [R('b5', 'b10', 1000), LED('a10', 'L-', 'green', 'S', '1')] },
      { text: 'Lampje van 2: [[stroomrem van 1k|r1k]] van <b>b15</b> naar <b>b21</b>, lampje met de lange poot in <b>a21</b> en de korte in de <b>min-rij</b>.', add: [R('b15', 'b21', 1000), LED('a21', 'L-', 'red', 'C', '2')] },
      { text: 'Zet de pootjes vast die je niet gebruikt. Korte draadjes van <b>a6</b>, <b>a7</b>, <b>a16</b> en <b>a17</b> naar de <b>min-rij</b>, en van <b>j4</b>, <b>j5</b>, <b>j7</b>, <b>j8</b>, <b>j14</b>, <b>j15</b>, <b>j17</b> en <b>j18</b> naar de <b>plus-rij</b> rechts.', add: [W('a6', 'L-', 'black'), W('a7', 'L-', 'black'), W('a16', 'L-', 'black'), W('a17', 'L-', 'black'), W('j4', 'R+', 'red'), W('j5', 'R+', 'red'), W('j7', 'R+', 'red'), W('j8', 'R+', 'red'), W('j14', 'R+', 'red'), W('j15', 'R+', 'red'), W('j17', 'R+', 'red'), W('j18', 'R+', 'red')] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min.', add: [PWR('L')] },
    ],
    inputs: [{ id: 'A', label: 'A', kind: 'bit' }, { id: 'B', label: 'B', kind: 'bit' }],
    logic: (s) => ({ S: s.A !== s.B ? 1 : 0, C: s.A && s.B ? 1 : 0 }),
    say: (s) => bit(s.A) + ' + ' + bit(s.B) + ' = ' + (bit(s.A) + bit(s.B)),
    help: [
      { q: 'Hebben beide blokjes stroom: draadjes naar j3 en j13 vanaf plus, en van a9 en a19 naar min?', fix: 'Sluit de ontbrekende draadjes aan. Controleer ook het draadje dat de twee plus-rijen onderaan verbindt.' },
      { q: 'Zitten beide ingangsdraadjes (a3 en a4) met hun andere eind in plus of in min?', fix: 'Een ingangsdraadje mag nooit loshangen. Steek het in min voor 0 of in plus voor 1.' },
      { q: 'Zit bovenaan het blokje 74HC86 en onderaan het blokje 74HC08?', fix: 'Wissel de blokjes om. Haal eerst de voeding los.' },
      voedingHulp,
    ],
    snap: 'Twee blokjes tellen samen. Het bovenste kijkt of A en B verschillen: dan brandt het lampje van 1. Het onderste kijkt of ze allebei 1 zijn: dan brandt het lampje van 2.',
    names: ['xor', 'and', 'carry', 'halfadder'],
    deeper: [
      { level: 1, h: 'De waarheidstabel', p: '0 + 0 geeft 0. 1 + 0 geeft 1. 0 + 1 geeft 1. 1 + 1 geeft het lampje van 2: binair 10, dat is twee.' },
      { level: 2, h: 'Waarom heet dit half?', p: 'Deze schakeling kan niets meenemen van een som rechts ervan. Een full adder kan dat wel: die heeft een derde ingang voor wat je onthield. Zet vier full adders naast elkaar en je telt getallen tot 15 op. Dat is de chip uit de volgende les.' },
    ],
    challenge: 'Schrijf alle vier de sommen op die deze schakeling kan maken, met de lampjes erbij.',
    coach: 'Reken samen 7 + 5 op papier en benoem het onthouden. Dat is precies wat het tweede lampje doet.',
    parts: [['bb', 1], ['c86', 1], ['c08', 1], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['@U1.1', '@U2.1'], ['@U1.2', '@U2.2'], ['@U1.3', 'b5'], ['@U2.3', 'b15'], ['b10', 'a10'], ['b21', 'a21']], diff: [['L+', 'L-'], ['@U1.3', '@U2.3']] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je maakt een schakeling die kan rekenen. Hij telt twee bits bij elkaar op en laat de uitkomst zien in lampjes. Dit is het kleinste stukje van elke rekenmachine en elke computer.',
      happens: 'Je zet A en B op 0 of 1. Bij 1 + 0 brandt het lampje van 1. Bij 1 + 1 gaat dat uit en brandt het lampje van 2.',
      plan: ['Twee blokjes plaatsen en stroom geven.', 'Twee draadjes voor A en B.', 'A en B doorgeven aan het tweede blokje.', 'Twee lampjes voor de uitkomst, en dan de voeding.'],
      learn: 'Optellen is niets anders dan twee poortwachters die samenwerken.',
    },
    steps: [
      ['Je hebt twee soorten poortwachters nodig. Het bovenste blokje (chip 74HC86) kijkt of A en B verschillen, het onderste (74HC08) of ze allebei 1 zijn. Die twee vragen samen zijn genoeg om op te tellen: verschillend geeft 1, allebei geeft 2, en geen van beide geeft 0.', 'Met maar één blokje heb je alleen het lampje van 1, of alleen het lampje van 2. Optellen lukt dan niet.'],
      ['Allebei de blokjes krijgen hun eigen plus en min. Zonder die twee draadjes weet een blokje niet wat hoog en laag is. Nu kunnen ze straks allebei tegelijk antwoord geven.', 'Een blokje zonder stroom geeft geen antwoord, en zijn lampje blijft uit.'],
      ['De twee draadjes zijn de getallen die je optelt: elk 0 of 1. Verzet je een draadje, dan kies je een andere som. Er zijn er vier: 0 + 0, 0 + 1, 1 + 0 en 1 + 1. Bij elke som hoort één antwoord.', 'Een draadje dat loshangt geeft een willekeurige uitkomst.'],
      ['Beide blokjes moeten dezelfde A en B zien. Deze draadjes geven ze door aan het onderste blokje. Verzet je A, dan merken beide blokjes dat tegelijk. Ze beantwoorden elk hun eigen vraag over dezelfde twee getallen.', 'Zonder deze draadjes weet het onderste blokje niet wat A en B zijn, en klopt het lampje van 2 niet.'],
      ['Dit lampje (LED) laat het antwoord van het bovenste blokje zien. Het is één waard. Bij 1 + 0 en 0 + 1 gaat het aan. Bij 1 + 1 gaat het juist uit, want dan zijn A en B gelijk.', 'Zonder dit lampje zie je de uitkomst 1 niet.'],
      ['Dit lampje laat het antwoord van het onderste blokje zien. Het is twee waard, en brandt als de som niet meer in het eerste lampje past. Vergelijk het met 5 + 5 op papier: je schrijft een 0 en onthoudt een 1. Dit lampje is die 1 die je onthoudt.', 'Zonder dit lampje lijkt 1 + 1 nul te zijn.'],
      LOS,
      VOEDING,
    ],
  },
  en: {
    title: 'Adding with lights', tech: 'The half adder',
    goal: 'Make two blocks work out a sum together.',
    tryText: 'Set A and B to 0 or 1. Read the answer: the light of 1 is worth one, the light of 2 is worth two.',
    snap: 'Two blocks add together. The top one checks whether A and B differ: then the light of 1 glows. The bottom one checks whether both are 1: then the light of 2 glows.',
    challenge: 'Write down all four sums this circuit can make, with the lights next to them.',
    coach: 'Work out 7 + 5 together on paper and name the carrying. That is exactly what the second light does.',
    intro: {
      what: 'You make a circuit that can calculate. It adds two bits and shows the answer in lights. This is the smallest piece of every calculator and every computer.',
      happens: 'You set A and B to 0 or 1. For 1 + 0 the light of 1 is on. For 1 + 1 that one goes out and the light of 2 comes on.',
      plan: ['Place two blocks and give them power.', 'Two wires for A and B.', 'Pass A and B on to the second block.', 'Two lights for the answer, and then the power supply.'],
      learn: 'Adding is nothing more than two gatekeepers working together.',
    },
    predict: { q: 'A is 1 and B is 1. Which light is on?', opts: ['Only the light of 1', 'Only the light of 2', 'Both', "Neither one"], why: '1 + 1 = 2. That does not fit in the light of 1, so the light of 2 comes on.' },
    steps: [
      ['Press in the [[block|chip]] <b>74HC86</b> with leg 1 in <b>e3</b>, and the block <b>74HC08</b> with leg 1 in <b>e13</b>. Notches toward row 1.', 'You need two kinds of gatekeepers. The top block (chip 74HC86) checks whether A and B differ, the bottom one (74HC08) whether they are both 1. Those two questions together are enough to add: different gives 1, both gives 2, and neither gives 0.', 'With only one block you only have the light of 1, or only the light of 2. Adding does not work then.'],
      ['Power for both blocks. At the bottom, connect the two <b>plus rows</b>. Wires from plus on the right to <b>j3</b> and <b>j13</b>. Wires from <b>a9</b> and <b>a19</b> to the <b>minus row</b>.', 'Both blocks get their own plus and minus. Without those two wires a block does not know what high and low are. Now they can both answer at the same time.', 'A block without power gives no answer, and its light stays off.'],
      ['Input A is a wire in <b>a3</b>, input B a wire in <b>a4</b>. The other end goes in the <b>minus row</b> for a 0, or in the <b>plus row</b> for a 1.', 'The two wires are the numbers you add: each 0 or 1. Move a wire and you choose a different sum. There are four: 0 + 0, 0 + 1, 1 + 0 and 1 + 1. Each sum has one answer.', 'A wire that dangles loose gives a random answer.'],
      ['Pass A and B on to the second block: a wire from <b>d3</b> to <b>d13</b> and from <b>c4</b> to <b>c14</b>.', 'Both blocks have to see the same A and B. These wires pass them on to the bottom block. Move A and both blocks notice at the same time. They each answer their own question about the same two numbers.', 'Without these wires the bottom block does not know what A and B are, and the light of 2 is wrong.'],
      ['Light of 1: [[1k brake|r1k]] from <b>b5</b> to <b>b10</b>, light with the long leg in <b>a10</b> and the short one in the <b>minus row</b>.', 'This light (LED) shows the answer of the top block. It is worth one. At 1 + 0 and 0 + 1 it comes on. At 1 + 1 it goes off, because then A and B are the same.', 'Without this light you do not see the answer 1.'],
      ['Light of 2: [[1k brake|r1k]] from <b>b15</b> to <b>b21</b>, light with the long leg in <b>a21</b> and the short one in the <b>minus row</b>.', 'This light shows the answer of the bottom block. It is worth two, and it is on when the sum no longer fits in the first light. Compare it with 5 + 5 on paper: you write a 0 and carry a 1. This light is the 1 you carry.', 'Without this light 1 + 1 seems to be zero.'],
      ['Fix the legs you are not using. Short wires from <b>a6</b>, <b>a7</b>, <b>a16</b> and <b>a17</b> to the <b>minus row</b>, and from <b>j4</b>, <b>j5</b>, <b>j7</b>, <b>j8</b>, <b>j14</b>, <b>j15</b>, <b>j17</b> and <b>j18</b> to the <b>plus row</b> on the right.', ...LOOSE],
      POWER,
    ],
    say: (s) => bit(s.A) + ' + ' + bit(s.B) + ' = ' + (bit(s.A) + bit(s.B)),
    help: [
      ['Do both blocks have power: wires to j3 and j13 from plus, and from a9 and a19 to minus?', 'Connect the missing wires. Also check the wire that connects the two plus rows at the bottom.'],
      ['Do both input wires (a3 and a4) have their other end in plus or in minus?', 'An input wire must never dangle loose. Put it in minus for 0 or in plus for 1.'],
      ['Is the 74HC86 block at the top and the 74HC08 block at the bottom?', 'Swap the blocks. Unplug the power supply first.'],
      HELP_POWER,
    ],
    deeper: [
      ['The truth table', '0 + 0 gives 0. 1 + 0 gives 1. 0 + 1 gives 1. 1 + 1 gives the light of 2: binary 10, which is two.'],
      ['Why is this called half?', 'This circuit cannot take anything along from a sum to its right. A full adder can: it has a third input for what you carried. Put four full adders side by side and you add numbers up to 15. That is the chip in the next lesson.'],
    ],
  },
  kern: [
    ["Optellen is twee poortwachters die samenwerken.","Adding is two gatekeepers working together."],
    ["De ANDERS-poort (XOR) geeft het cijfer, de EN-poort (AND) geeft de één die je onthoudt.","The XOR gate gives the digit, the AND gate gives the one you carry."],
    ["1 + 1 is in lampjestaal 10: een 0 en een 1 naar links.","In light language 1 + 1 is 10: a 0 and a 1 moved to the left."],
  ],
});
