import { bouwles } from '../../bouwles.ts';
import { CHIP, LED, PWR, R, TG, W, num, type State } from '../../../core.ts';
import { HELP_POWER, POWER, VOEDING, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-12 en opgeslagen voortgang hangen eraan. */
  id: 12,
  nl: {
    chapter: 3, title: 'De rekenmachine', tech: 'De 4-bit opteller',
    goal: 'Bouw een rekenmachine die twee getallen tot 15 bij elkaar optelt.',
    tryText: 'Stel twee getallen in door de vakjes aan te tikken. Tel daarna de waarden van de brandende lampjes bij elkaar op.',
    predict: { q: 'Je stelt A in op 5 en B op 6. Welke lampjes branden?', opts: ['De lampjes van 8, 2 en 1', 'De lampjes van 4 en 1', 'Alleen het lampje van 16', "De lampjes van 4 en 2: alleen B telt mee"], a: 0, why: '5 + 6 = 11, en 11 = 8 + 2 + 1.', set: { A1: true, A3: true, B2: true, B3: true } },
    steps: [
      { text: 'Druk het [[blokje|chip]] <b>74HC283</b> over de middengleuf met pootje 1 in <b>e8</b>. Inkeping naar rij 1.', add: [CHIP('74HC283', 8, 'U1')] },
      { text: 'Verbind onderaan de linker en rechter <b>plus-rij</b> en de linker en rechter <b>min-rij</b>. Draadje van rechts plus naar <b>j8</b>. Draadjes van <b>a15</b> en <b>a14</b> naar links min.', add: [W('L+:30', 'R+:30'), W('L-:29', 'R-:29'), W('R+', 'j8'), W('a15', 'L-'), W('a14', 'L-')] },
      { text: 'Getal A: vier draadjes in <b>a12</b> (waarde 1), <b>a10</b> (2), <b>j10</b> (4) en <b>j12</b> (8). Steek het andere eind in min voor 0, of in plus voor 1.', add: [TG('a12', 'A1', 'L'), TG('a10', 'A2', 'L'), TG('j10', 'A3', 'R'), TG('j12', 'A4', 'R')] },
      { text: 'Getal B: vier draadjes in <b>a13</b> (waarde 1), <b>a9</b> (2), <b>j9</b> (4) en <b>j13</b> (8).', add: [TG('a13', 'B1', 'L'), TG('a9', 'B2', 'L'), TG('j9', 'B3', 'R'), TG('j13', 'B4', 'R')] },
      { text: 'Lampjes links, elk met een [[stroomrem van 1k|r1k]]. Waarde 1: stroomrem van <b>c11</b> naar <b>c18</b>, lampje van <b>a18</b> naar min. Waarde 2: stroomrem van <b>b8</b> naar <b>b4</b>, lampje van <b>a4</b> naar min.', add: [R('c11', 'c18', 1000), LED('a18', 'L-', 'green', 'S1', '1'), R('b8', 'b4', 1000), LED('a4', 'L-', 'green', 'S2', '2')] },
      { text: 'Lampjes rechts. Waarde 4: stroomrem van <b>g11</b> naar <b>g5</b>, lampje van <b>j5</b> naar min. Waarde 8: stroomrem van <b>h14</b> naar <b>h19</b>, lampje van <b>j19</b> naar min. Waarde 16: stroomrem van <b>g15</b> naar <b>g22</b>, lampje van <b>j22</b> naar min.', add: [R('g11', 'g5', 1000), LED('j5', 'R-', 'green', 'S3', '4'), R('h14', 'h19', 1000), LED('j19', 'R-', 'green', 'S4', '8'), R('g15', 'g22', 1000), LED('j22', 'R-', 'red', 'C4', '16')] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min.', add: [PWR('L')] },
    ],
    inputs: ['A4', 'A3', 'A2', 'A1', 'B4', 'B3', 'B2', 'B1'].map((id) => ({ id, label: id, kind: 'bit' as const })),
    logic: (s) => { const v = num(s, 'A') + num(s, 'B'); return { S1: v & 1, S2: (v >> 1) & 1, S3: (v >> 2) & 1, S4: (v >> 3) & 1, C4: (v >> 4) & 1 }; },
    say: (s: State) => num(s, 'A') + ' + ' + num(s, 'B') + ' = ' + (num(s, 'A') + num(s, 'B')),
    help: [
      { q: 'Zitten alle acht ingangsdraadjes met hun andere eind in plus of in min?', fix: 'Een draadje dat loshangt geeft een willekeurige uitkomst. Steek het in min voor 0.' },
      { q: 'Lopen er draadjes van a14 en a15 naar de min-rij?', fix: 'Zonder het draadje op a14 telt de rekenmachine soms 1 te veel. Zonder a15 heeft het blokje geen stroom.' },
      { q: 'Zijn onderaan zowel de twee plus-rijen als de twee min-rijen met elkaar verbonden?', fix: 'De lampjes rechts hebben de min-rij rechts nodig. Verbind links en rechts onderaan het bord.' },
      voedingHulp,
    ],
    snap: 'In dit blokje zitten vier optellers naast elkaar. Elke opteller geeft wat hij onthoudt door aan zijn linkerbuur, precies zoals jij dat doet bij optellen op papier. Je hebt een rekenmachine gebouwd.',
    names: ['binair', 'carry', 'chip'],
    deeper: [
      { level: 1, h: 'Hoe gaat dit verder?', p: 'Een echte computer heeft dit rekenblok ook. Hij voegt geheugen toe om getallen te bewaren en een klok die stap voor stap de opdrachten afwerkt. Dat bouw je in de volgende hoofdstukken.' },
      { level: 2, h: 'Pinbezetting 74HC283', p: 'Links van boven naar beneden: 1 som-2, 2 B2, 3 A2, 4 som-1, 5 A1, 6 B1, 7 carry in, 8 min. Rechts van boven naar beneden: 16 plus, 15 B3, 14 A3, 13 som-3, 12 A4, 11 B4, 10 som-4, 9 carry uit.' },
      { level: 2, h: 'Waarom zit pin 7 aan min?', p: 'Pin 7 is de carry-ingang: wat een vorige opteller onthield. Er is geen vorige, dus die is 0. Zet je twee van deze chips achter elkaar, dan verbind je pin 9 van de eerste met pin 7 van de tweede en tel je getallen tot 255 op.' },
    ],
    challenge: 'Wat is de grootste som die je rekenmachine kan maken? Stel hem in en kijk of alle lampjes branden.',
    coach: 'Bedenk om de beurt een som die de ander moet aflezen. Het aflezen van de lampjes oefent het tellen uit de les Geheimtaal van lampjes.',
    parts: [['bb', 1], ['c283', 1], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['@U1.5', 'a12'], ['@U1.3', 'a10'], ['@U1.14', 'j10'], ['@U1.12', 'j12'], ['@U1.6', 'a13'], ['@U1.2', 'a9'], ['@U1.15', 'j9'], ['@U1.11', 'j13'], ['@U1.7', 'L-'], ['L+', 'R+'], ['L-', 'R-']], diff: [['L+', 'L-']] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je maakt een echte rekenmachine: twee getallen erin, de som eruit. Alles wat je tot nu toe leerde komt samen: lampjes, blokjes en tellen met 0 en 1.',
      happens: 'Je stelt twee getallen in, elk tot 15. De lampjes laten de uitkomst zien: tel de waarden van de brandende lampjes bij elkaar op.',
      plan: ['Het blokje plaatsen en stroom geven.', 'Acht draadjes voor de twee getallen.', 'Vijf lampjes voor de uitkomst.', 'De voeding als laatste.'],
      learn: 'Een rekenmachine is een rij optellers die elkaar doorgeven wat ze onthouden.',
    },
    steps: [
      ['In dit blokje (chip) zitten vier optellers naast elkaar. Elke opteller telt twee bits op, zoals bij Optellen met lampjes, en neemt ook mee wat zijn buurman onthield. Wat je eerst met twee blokjes en veel draadjes bouwde, zit hier vier keer in één blokje. Zo kun je getallen tot 15 optellen.', 'Zonder dit blokje zou je minstens vijf losse blokjes en tientallen draadjes nodig hebben.'],
      ['Het blokje krijgt stroom aan beide kanten. Het draadje op a14 zegt: er valt vooraf niets te onthouden. Links en rechts gebruiken nu dezelfde plus en min. Zonder die gedeelde min zouden de lampjes rechts geen weg terug hebben.', 'Zonder het draadje op a14 telt de rekenmachine er soms zomaar 1 bij op.'],
      ['Vier draadjes vormen samen getal A. Elk draadje heeft een eigen waarde: 1, 2, 4 en 8. Wil je 5 maken, zet dan 4 en 1 in plus, want 4 + 1 is 5. Zo kun je elk getal van 0 tot en met 15 kiezen.', 'Een draadje dat loshangt maakt van A een willekeurig getal.'],
      ['Vier draadjes vormen samen getal B, met dezelfde waarden. Zodra beide getallen klaarstaan, staat het antwoord er ook al. Het blokje rekent zonder dat je op een knop drukt.', 'Een draadje dat loshangt maakt van B een willekeurig getal.'],
      ['De lampjes (LED’s) van 1 en 2 laten de laagste twee plaatsen van de uitkomst zien. Elke uitgang krijgt een eigen stroomrem (weerstand). Tel bij het lezen alleen de waarden op van de lampjes die branden. Een lampje dat uit is, telt voor 0.', 'Zonder deze lampjes mis je de 1 en de 2 in de uitkomst.'],
      ['De lampjes van 4, 8 en 16. Het rode lampje van 16 gaat aan als de uitkomst niet meer in vier lampjes past. Probeer 15 + 15: dan branden 16, 8, 4 en 2, samen 30. Dat is het grootste antwoord dat deze machine kan geven.', 'Zonder het lampje van 16 lijkt 8 + 8 nul te zijn.'],
      VOEDING,
    ],
  },
  en: {
    title: 'The calculator', tech: 'The 4-bit adder',
    goal: 'Build a calculator that adds two numbers up to 15.',
    tryText: 'Set two numbers by tapping the boxes. Then add up the values of the lights that are on.',
    snap: 'This block holds four adders side by side. Each adder passes what it carries on to its neighbour on the left, exactly as you do when adding on paper. You have built a calculator.',
    challenge: 'What is the biggest sum your calculator can make? Set it and see whether all the lights are on.',
    coach: 'Take turns thinking up a sum for the other to read off. Reading the lights practices the counting from the lesson The secret language of lights.',
    intro: {
      what: 'You make a real calculator: two numbers in, the sum out. Everything you have learned so far comes together: lights, blocks and counting with 0 and 1.',
      happens: 'You set two numbers, each up to 15. The lights show the answer: add up the values of the lights that are on.',
      plan: ['Place the block and give it power.', 'Eight wires for the two numbers.', 'Five lights for the answer.', 'The power supply last.'],
      learn: 'A calculator is a row of adders that pass on to each other what they carry.',
    },
    predict: { q: 'You set A to 5 and B to 6. Which lights are on?', opts: ['The lights of 8, 2 and 1', 'The lights of 4 and 1', 'Only the light of 16', "The lights for 4 and 2: only B counts"], why: '5 + 6 = 11, and 11 = 8 + 2 + 1.' },
    steps: [
      ['Press the [[block|chip]] <b>74HC283</b> across the centre gap with leg 1 in <b>e8</b>. Notch toward row 1.', 'This block (chip) holds four adders side by side. Each one adds two bits, like in Adding with lights, and also takes along what its neighbour carried. What you built before with two blocks and many wires is in here four times over. That lets you add numbers up to 15.', 'Without this block you would need at least five separate blocks and dozens of wires.'],
      ['At the bottom, connect the left and right <b>plus row</b> and the left and right <b>minus row</b>. A wire from plus on the right to <b>j8</b>. Wires from <b>a15</b> and <b>a14</b> to minus on the left.', 'The block gets power on both sides. The wire on a14 says: nothing to carry beforehand. Left and right now share the same plus and minus. Without that shared minus the lights on the right would have no way back.', 'Without the wire on a14 the calculator sometimes just adds 1 extra.'],
      ['Number A: four wires in <b>a12</b> (value 1), <b>a10</b> (2), <b>j10</b> (4) and <b>j12</b> (8). The other end in minus for 0, in plus for 1.', 'Four wires together make number A. Each wire has its own value: 1, 2, 4 and 8. To make 5, put 4 and 1 in plus, because 4 + 1 is 5. That way you can choose any number from 0 to 15.', 'A wire that dangles loose turns A into a random number.'],
      ['Number B: four wires in <b>a13</b> (value 1), <b>a9</b> (2), <b>j9</b> (4) and <b>j13</b> (8).', 'Four wires together make number B, with the same values. As soon as both numbers are set, the answer is there too. The block calculates without you pressing a button.', 'A wire that dangles loose turns B into a random number.'],
      ['Lights on the left, each with a [[1k brake|r1k]]. Value 1: brake from <b>c11</b> to <b>c18</b>, light from <b>a18</b> to minus. Value 2: brake from <b>b8</b> to <b>b4</b>, light from <b>a4</b> to minus.', 'The lights (LEDs) of 1 and 2 show the lowest two places of the answer. Every output gets its own brake (resistor). When reading, only add the values of the lights that are on. A light that is off counts as 0.', 'Without these lights you miss the 1 and the 2 in the answer.'],
      ['Lights on the right. Value 4: brake from <b>g11</b> to <b>g5</b>, light from <b>j5</b> to minus. Value 8: brake from <b>h14</b> to <b>h19</b>, light from <b>j19</b> to minus. Value 16: brake from <b>g15</b> to <b>g22</b>, light from <b>j22</b> to minus.', 'The lights of 4, 8 and 16. The red light of 16 comes on when the answer no longer fits in four lights. Try 15 + 15: then 16, 8, 4 and 2 are on, together 30. That is the biggest answer this machine can give.', 'Without the light of 16, 8 + 8 seems to be zero.'],
      POWER,
    ],
    say: (s) => num(s, 'A') + ' + ' + num(s, 'B') + ' = ' + (num(s, 'A') + num(s, 'B')),
    help: [
      ['Do all eight input wires have their other end in plus or in minus?', 'A wire that dangles loose gives a random answer. Put it in minus for 0.'],
      ['Are there wires from a14 and a15 to the minus row?', 'Without the wire on a14 the calculator sometimes adds 1 too many. Without a15 the block has no power.'],
      ['At the bottom, are both the two plus rows and the two minus rows connected to each other?', 'The lights on the right need the minus row on the right. Connect left and right at the bottom of the board.'],
      HELP_POWER,
    ],
    deeper: [
      ['Where does this go next?', 'A real computer has this calculating block too. It adds memory to store numbers and a clock that works through the instructions step by step. You build that in the next chapters.'],
      ['Pinout of the 74HC283', 'Left side from top to bottom: 1 sum-2, 2 B2, 3 A2, 4 sum-1, 5 A1, 6 B1, 7 carry in, 8 minus. Right side from top to bottom: 16 plus, 15 B3, 14 A3, 13 sum-3, 12 A4, 11 B4, 10 sum-4, 9 carry out.'],
      ['Why is pin 7 connected to minus?', 'Pin 7 is the carry input: what a previous adder carried. There is no previous one, so it is 0. Put two of these chips in a row, connect pin 9 of the first to pin 7 of the second, and you add numbers up to 255.'],
    ],
  },
  kern: [
    ["Een rekenmachine is een rij optellers die elkaar doorgeven wat ze onthouden.","A calculator is a row of adders that pass on what they carry."],
    ["In één blokje (74HC283) zitten vier optellers naast elkaar.","One block (74HC283) holds four adders side by side."],
    ["Met vier bits tel je twee getallen tot 15 op; de uitkomst kan tot 30 gaan.","With four bits you add two numbers up to 15; the result can go up to 30."],
  ],
});
