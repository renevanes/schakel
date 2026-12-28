import { bouwles } from '../../bouwles.ts';
import { CHIP, LED, PWR, R, TG, W } from '../../../core.ts';
import { HELP_POWER, POWER, VOEDING, bit, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-56 en opgeslagen voortgang hangen eraan. */
  id: 56,
  nl: {
    chapter: 6, title: 'De vertaler zonder chip', tech: 'Een vertaler (decoder) van twee naar vier, uit omkeerders en EN-poorten',
    goal: 'Bouw de 74HC138 na in het klein: van een getal van twee bits maak je één draadje per getal.',
    tryText: 'Stel met de twee draadjes een getal in: 0, 1, 2 of 3. Precies één van de vier lampjes gaat aan: het lampje van dat getal.',
    predict: { q: 'Je zet de 1 op plus en de 2 op plus. Welk lampje brandt?', opts: ['Lampje 3', 'Lampje 1 en lampje 2', 'Geen enkel lampje', "Lampje 2: alleen de hoogste ingang telt"], a: 0, why: '1 + 2 = 3. De vertaler maakt van het getal één draadje: alleen lampje 3 gaat aan.', set: [{ A: true }, { A: true, B: true }] },
    steps: [
      { text: 'Twee [[blokjes|chip|chips]]: de <b>74HC14</b> met pootje 1 in <b>e2</b> en de <b>74HC08</b> met pootje 1 in <b>e11</b>. Inkepingen naar rij 1.', add: [CHIP('74HC14', 2, 'U1'), CHIP('74HC08', 11, 'U2')] },
      { text: 'Stroom: verbind onderaan de twee <b>plus-rijen</b> en de twee <b>min-rijen</b>. Draadjes van rechts plus naar <b>j2</b> en <b>j11</b>, en van <b>a8</b> en <b>a17</b> naar de <b>min-rij</b>. Vier omkeerders gebruik je niet: draadje van <b>a6</b> naar de <b>min-rij</b> links, en van <b>j3</b>, <b>j5</b> en <b>j7</b> naar de <b>min-rij</b> rechts.', add: [W('L+:30', 'R+:30'), W('L-:29', 'R-:29'), W('R+', 'j2'), W('R+', 'j11'), W('a8', 'L-'), W('a17', 'L-'), W('a6', 'L-', 'black'), W('j3', 'R-', 'black'), W('j5', 'R-', 'black'), W('j7', 'R-', 'black')] },
      { text: 'Het getal: het draadje in <b>a2</b> is de 1, het draadje in <b>a4</b> is de 2. Min is 0, plus is 1. De omkeerders maken van elk ook het omgekeerde.', add: [TG('a2', 'A', 'L'), TG('a4', 'B', 'L')] },
      { text: 'Breng de 1 en het omgekeerde ervan naar de EN-poorten. Draadjes van <b>d2</b> naar <b>d14</b>, van <b>c2</b> naar <b>g13</b>, van <b>d3</b> naar <b>d11</b> en van <b>c3</b> naar <b>g16</b>.', add: [W('d2', 'd14', 'blue'), W('c2', 'g13', 'blue'), W('d3', 'd11', 'green'), W('c3', 'g16', 'green')] },
      { text: 'En de 2 met zijn omgekeerde: draadjes van <b>d4</b> naar <b>g15</b>, van <b>c4</b> naar <b>g12</b>, van <b>d5</b> naar <b>d12</b> en van <b>c5</b> naar <b>c15</b>.', add: [W('d4', 'g15', 'blue'), W('c4', 'g12', 'blue'), W('d5', 'd12', 'green'), W('c5', 'c15', 'green')] },
      { text: 'Vier lampjes, elk met een [[stroomrem van 1k|r1k]]. 0: stroomrem van <b>b13</b> naar <b>b19</b>, lampje van <b>a19</b> naar de <b>min-rij</b>. 1: stroomrem van <b>b16</b> naar <b>b21</b>, lampje van <b>a21</b> naar de <b>min-rij</b>. 2: stroomrem van <b>h17</b> naar <b>h19</b>, lampje van <b>i19</b> naar de <b>min-rij</b> rechts. 3: stroomrem van <b>h14</b> naar <b>h21</b>, lampje van <b>i21</b> naar de <b>min-rij</b> rechts.', add: [R('b13', 'b19', 1000), LED('a19', 'L-', 'yellow', 'D1'), R('b16', 'b21', 1000), LED('a21', 'L-', 'yellow', 'D2'), R('h17', 'h19', 1000), LED('i19', 'R-', 'yellow', 'D3'), R('h14', 'h21', 1000), LED('i21', 'R-', 'yellow', 'D4')] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min.', add: [PWR('L')] },
    ],
    inputs: [{ id: 'A', label: '1', kind: 'bit' }, { id: 'B', label: '2', kind: 'bit' }],
    logic: (s) => { const n = bit(s.A) + 2 * bit(s.B); return { D1: +(n === 0), D2: +(n === 1), D3: +(n === 2), D4: +(n === 3) }; },
    say: (s) => 'Het getal is ' + (bit(s.A) + 2 * bit(s.B)) + '.',
    help: [
      { q: 'Hebben beide blokjes stroom: plus naar j2 en j11, min naar a8 en a17?', fix: 'Sluit de ontbrekende draadjes aan.' },
      { q: 'Staan de ongebruikte omkeerders vast: a6, j3, j5 en j7 naar min?', fix: 'Een losse ingang vangt storing op.' },
      { q: 'Branden er twee lampjes tegelijk? Kijk de acht draadjes naar de EN-poorten na.', fix: 'Elke EN-poort moet van de 1 en van de 2 precies één kant zien: gewoon of omgekeerd.' },
      voedingHulp,
    ],
    snap: 'Elke EN-poort kijkt naar één combinatie van de twee draadjes. Lampje 0 wil NIET 1 en NIET 2, lampje 3 wil 1 en 2. Er past altijd maar één combinatie, dus er brandt maar één lampje. De 74HC138 doet dit met drie draadjes en acht uitgangen, en zijn uitgangen werken omgekeerd: de gekozen uitgang wordt 0.',
    names: ['decoder', 'and', 'not'],
    deeper: [
      { level: 1, h: 'Elke poort zijn eigen getal', p: 'Lampje 1 kijkt naar de 1 gewoon en de 2 omgekeerd. Lampje 2 naar de 1 omgekeerd en de 2 gewoon. Zo heeft elke EN-poort precies één getal waarbij hij ja zegt.' },
      { level: 2, h: 'Drie draadjes, acht lampjes', p: 'Met drie draadjes zijn er acht combinaties en heb je acht poorten met drie ingangen nodig. Dat is de 74HC138.' },
      { level: 2, h: 'Waarom omgekeerd?', p: 'De uitgangen van de 74HC138 worden 0 als ze gekozen zijn. Veel andere chips worden namelijk gekozen met een 0, zoals het pootje ~CE van de geheugenchip.' },
    ],
    challenge: 'Hoeveel EN-poorten heb je nodig voor een vertaler met drie draadjes? En hoeveel omkeerders?',
    coach: 'Schrijf de vier combinaties op een rij en zet bij elke combinatie welk lampje aan moet. Klopt het met je bord?',
    parts: [['bb', 1], ['c14', 1], ['c08', 1], ['led', 4], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['L+', 'R+'], ['L-', 'R-'], ['a2', 'd14'], ['a4', 'g15']] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je bouwt een vertaler (decoder): van een getal van twee bits maakt hij één draadje per getal. Zo werkt de 74HC138 van binnen, met twee draadjes in plaats van drie.',
      happens: 'Je stelt een getal in met twee draadjes en precies één van de vier lampjes gaat aan.',
      plan: ['Twee blokjes met stroom, ongebruikte omkeerders vast.', 'De twee draadjes van het getal.', 'De 1 en zijn omgekeerde naar de poorten.', 'De 2 en zijn omgekeerde naar de poorten.', 'Vier lampjes en de voeding.'],
      learn: 'Een vertaler heeft voor elk getal één EN-poort die naar precies die combinatie kijkt.',
    },
    steps: [
      ['De omkeerders (NIET) maken van elk draadje ook het omgekeerde. De vier EN-poorten (AND) herkennen elk één getal. Er zijn vier getallen mogelijk met twee draadjes: 0, 1, 2 en 3. Daarom heb je ook precies vier poorten nodig.', 'Zonder blokjes is er niets om te vertalen.'],
      ['Elk blokje heeft eigen stroom nodig. Ongebruikte ingangen mogen niet loshangen. Door ze vast op min te zetten blijven ze stil, en storen ze de poorten niet die je wel gebruikt.', 'Een losse ingang vangt storing op en dan doet het blokje rare dingen.'],
      ['De twee draadjes zijn het getal: de 1 en de 2. Zet je ze allebei in plus, dan is het 3. De poorten kijken steeds welk van de vier getallen er staat.', 'Zonder getal weet de vertaler niet wat hij moet laten zien.'],
      ['Elke EN-poort krijgt de 1 gewoon of omgekeerd, net wat bij zijn getal hoort. De poort voor 0 wil bijvoorbeeld het omgekeerde, want bij 0 staat de 1 uit. De poort voor 3 wil juist de gewone.', 'Zonder deze draadjes kijken de poorten niet naar de 1.'],
      ['En elke EN-poort krijgt ook de 2 gewoon of omgekeerd. Kloppen beide ingangen van een poort, dan is zijn getal gevonden en geeft hij als enige een 1.', 'Zonder deze draadjes kijken de poorten niet naar de 2.'],
      ['De lampjes (LED) zijn de vier uitgangen: 0, 1, 2 en 3. Verzet de twee draadjes en het licht springt naar een ander lampje. In een geheugenchip wijst zo’n vertaler de juiste rij aan.', 'Zonder lampjes zie je niet welk getal er gekozen is.'],
      VOEDING,
    ],
  },
  en: {
    title: 'The translator without a chip', tech: 'A two-to-four translator (decoder) from inverters and AND gates',
    goal: 'Rebuild the 74HC138 in small: turn a two-bit number into one wire per number.',
    tryText: 'Set a number with the two wires: 0, 1, 2 or 3. Exactly one of the four lights turns on: the light of that number.',
    snap: 'Each AND gate looks at one combination of the two wires. Light 0 wants NOT 1 and NOT 2, light 3 wants 1 and 2. Only one combination ever fits, so only one light is on. The 74HC138 does this with three wires and eight outputs, and its outputs work inverted: the chosen output becomes 0.',
    challenge: 'How many AND gates do you need for a translator with three wires? And how many inverters?',
    coach: 'Write the four combinations in a row and note which light should be on for each. Does it match your board?',
    intro: {
      what: 'You build a translator (decoder): it turns a two-bit number into one wire per number. That is how the 74HC138 works inside, with two wires instead of three.',
      happens: 'You set a number with two wires and exactly one of the four lights turns on.',
      plan: ['Two blocks with power, unused inverters tied.', 'The two wires of the number.', 'The 1 and its inverse to the gates.', 'The 2 and its inverse to the gates.', 'Four lights and the power supply.'],
      learn: 'A translator has one AND gate for each number that looks at exactly that combination.',
    },
    predict: { q: 'You set the 1 to plus and the 2 to plus. Which light is on?', opts: ['Light 3', 'Light 1 and light 2', 'No light at all', "Light 2: only the highest input counts"], why: '1 + 2 = 3. The translator turns the number into one wire: only light 3 turns on.' },
    steps: [
      ['Two [[blocks|chip|chips]]: the <b>74HC14</b> with leg 1 in <b>e2</b> and the <b>74HC08</b> with leg 1 in <b>e11</b>. Notches toward row 1.', 'The inverters (NOT) also make the inverse of each wire. The four AND gates each recognise one number. Two wires can make four numbers: 0, 1, 2 and 3. That is why you need exactly four gates.', 'Without blocks there is nothing to translate.'],
      ['Power: at the bottom, connect the two <b>plus rows</b> and the two <b>minus rows</b>. Wires from plus on the right to <b>j2</b> and <b>j11</b>, and from <b>a8</b> and <b>a17</b> to the <b>minus row</b>. You do not use four inverters: a wire from <b>a6</b> to the <b>minus row</b> on the left, and from <b>j3</b>, <b>j5</b> and <b>j7</b> to the <b>minus row</b> on the right.', 'Each block needs its own power. Unused inputs must not dangle. Fixed at minus they stay quiet, and they do not disturb the gates you do use.', 'A loose input picks up noise and then the block does strange things.'],
      ['The number: the wire in <b>a2</b> is the 1, the wire in <b>a4</b> is the 2. Minus is 0, plus is 1. The inverters also make the inverse of each.', 'The two wires are the number: the 1 and the 2. Put both in plus and it is 3. The gates keep checking which of the four numbers is there.', 'Without a number the translator does not know what to show.'],
      ['Take the 1 and its inverse to the AND gates. Wires from <b>d2</b> to <b>d14</b>, from <b>c2</b> to <b>g13</b>, from <b>d3</b> to <b>d11</b> and from <b>c3</b> to <b>g16</b>.', 'Each AND gate gets the 1 plain or inverted, just what belongs to its number. The gate for 0 wants the inverted one, for example, because at 0 the 1 is off. The gate for 3 wants the plain one.', 'Without these wires the gates do not look at the 1.'],
      ['And the 2 with its inverse: wires from <b>d4</b> to <b>g15</b>, from <b>c4</b> to <b>g12</b>, from <b>d5</b> to <b>d12</b> and from <b>c5</b> to <b>c15</b>.', 'And each AND gate also gets the 2 plain or inverted. When both inputs of a gate match, its number has been found, and it is the only one that gives a 1.', 'Without these wires the gates do not look at the 2.'],
      ['Four lights, each with a [[1k brake|r1k]]. 0: brake from <b>b13</b> to <b>b19</b>, light from <b>a19</b> to the <b>minus row</b>. 1: brake from <b>b16</b> to <b>b21</b>, light from <b>a21</b> to the <b>minus row</b>. 2: brake from <b>h17</b> to <b>h19</b>, light from <b>i19</b> to the <b>minus row</b> on the right. 3: brake from <b>h14</b> to <b>h21</b>, light from <b>i21</b> to the <b>minus row</b> on the right.', 'The lights (LED) are the four outputs: 0, 1, 2 and 3. Move the two wires and the light jumps to another lamp. In a memory chip a translator like this points to the right row.', 'Without lights you cannot see which number was chosen.'],
      POWER,
    ],
    inputs: { A: ['1'], B: ['2'] },
    say: (s) => 'The number is ' + ((s.A ? 1 : 0) + 2 * (s.B ? 1 : 0)) + '.',
    help: [
      ['Do both blocks have power: plus to j2 and j11, minus to a8 and a17?', 'Connect the missing wires.'],
      ['Are the unused inverters tied: a6, j3, j5 and j7 to minus?', 'A loose input picks up noise.'],
      ['Are two lights on at once? Check the eight wires to the AND gates.', 'Each AND gate must see exactly one side of the 1 and of the 2: plain or inverted.'],
      HELP_POWER,
    ],
    deeper: [
      ['Each gate its own number', 'Light 1 looks at the 1 plain and the 2 inverted. Light 2 at the 1 inverted and the 2 plain. So each AND gate has exactly one number where it says yes.'],
      ['Three wires, eight lights', 'With three wires there are eight combinations and you need eight gates with three inputs. That is the 74HC138.'],
      ['Why inverted?', 'The outputs of the 74HC138 become 0 when they are chosen. Many other chips are selected with a 0, such as the ~CE leg of the memory chip.'],
    ],
  },
  kern: [
    ["Een vertaler (decoder) maakt van een getal één draadje per getal.","A translator (decoder) turns a number into one wire per number."],
    ["Voor elk getal kijkt één EN-poort (AND) naar precies die combinatie van draadjes.","For each number one AND gate looks at exactly that combination of wires."],
    ["De 74HC138 doet dit voor acht uitgangen, en daar wordt de gekozen uitgang 0.","The 74HC138 does this for eight outputs, and there the chosen output becomes 0."],
  ],
});
