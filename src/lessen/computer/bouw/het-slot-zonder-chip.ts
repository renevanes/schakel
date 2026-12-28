import { bouwles } from '../../bouwles.ts';
import { BTN, LED, NPN, PWR, R, W } from '../../../core.ts';
import { HELP_POWER, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-26 en opgeslagen voortgang hangen eraan. */
  id: 26,
  nl: {
    chapter: 6, title: 'Het slot zonder chip', tech: 'Een AND-poort uit losse stroomdeurtjes',
    goal: 'Bouw het geheime slot opnieuw, maar nu met je eigen stroomdeurtjes in plaats van een blokje.',
    tryText: 'Net als bij het geheime slot gaat het lampje alleen aan als je beide knoppen indrukt. Maar er zit geen blokje in: alleen stroomdeurtjes.',
    predict: { q: 'Hoeveel stroomdeurtjes heb je nodig voor deze EN-poort?', opts: ['Drie', 'Eén', 'Twee', "Vier"], a: 0, why: 'Twee achter elkaar maken een NEN (NAND), net als bij het alarm. Een derde keert het antwoord om. NEN en dan omgekeerd is EN (AND).' },
    steps: [
      { text: 'Bouw eerst het hart van het alarm: twee [[stroomdeurtjes|transistor|transistors]] in kolom g, in <b>g4, g5, g6</b> en <b>g8, g9, g10</b>, platte kant naar links. Draadje van <b>f6</b> naar <b>f8</b> en van <b>j10</b> naar de <b>min-rij</b>.', add: [NPN('g', 4), NPN('g', 8), W('f6', 'f8', 'yellow'), W('j10', 'R-')] },
      { text: '[[Stroomrem van 1k|r1k]] van de <b>plus-rij</b> rechts naar <b>j4</b>.', add: [R('R+', 'j4', 1000)] },
      { text: 'Knop A in <b>e12, f12, e14, f14</b> en knop B in <b>e16, f16, e18, f18</b>. Draadjes van de <b>plus-rij</b> rechts naar <b>j12</b> en <b>j16</b>. Twee [[stroomremmen van 10k|r10k|weerstanden]]: van <b>i14</b> naar <b>i5</b> en van <b>h18</b> naar <b>h9</b>.', add: [BTN(12, 'A'), BTN(16, 'B'), W('R+', 'j12'), W('R+', 'j16'), R('i14', 'i5', 10000), R('h18', 'h9', 10000)] },
      { text: 'Nu de omkeerder links. Verbind onderaan de twee <b>plus-rijen</b> en de twee <b>min-rijen</b>. Het derde stroomdeurtje in <b>c5, c6, c7</b>, platte kant naar links. Draadje van <b>a7</b> naar de <b>min-rij</b>.', add: [W('L+:30', 'R+:30'), W('L-:29', 'R-:29'), NPN('c', 5), W('a7', 'L-')] },
      { text: 'Verbind de twee helften: een [[stroomrem van 10k|r10k]] over de gleuf, van <b>f4</b> naar <b>b6</b>.', add: [R('f4', 'b6', 10000)] },
      { text: '[[Stroomrem van 1k|r1k]] van de <b>plus-rij</b> links naar <b>a5</b>. Lampje met de lange poot in <b>b5</b> en de korte in <b>b3</b>. Draadje van <b>a3</b> naar de <b>min-rij</b>.', add: [R('L+', 'a5', 1000), LED('b5', 'b3', 'green', 'D1'), W('a3', 'L-')] },
      { text: 'Sluit de voeding aan op de rijen rechts: rood op plus, zwart op min.', add: [PWR('R')] },
    ],
    inputs: [{ id: 'A', label: 'Knop A', kind: 'press' }, { id: 'B', label: 'Knop B', kind: 'press' }],
    logic: (s) => ({ D1: s.A && s.B ? 1 : 0 }),
    say: (s) => (s.A && s.B ? 'Allebei ingedrukt: het slot is open.' : 'Het slot blijft dicht.'),
    help: [
      { q: 'Wijst de platte kant van alle drie de stroomdeurtjes naar links?', fix: 'Draai het deurtje dat verkeerd zit om.' },
      { q: 'Loopt de stroomrem van 10k over de gleuf van f4 naar b6?', fix: 'Zonder deze stroomrem hoort de omkeerder niet wat het alarm-deel zegt. Het lampje blijft dan altijd aan.' },
      { q: 'Zijn onderaan de plus-rijen en de min-rijen met elkaar verbonden?', fix: 'De linkerkant krijgt zijn stroom via die draadjes. Zonder blijft het lampje uit.' },
      voedingHulp,
    ],
    snap: 'Rechts zegt een NEN (NAND) nee als beide knoppen zijn ingedrukt. Links keert een omkeerder dat om. Samen is dat EN (AND): ja als beide ja zeggen. Precies wat er in de 74HC08 zit.',
    names: ['and', 'nand', 'not'],
    deeper: [
      { level: 1, h: 'Zo bouw je elke poort', p: 'Met deze drie lessen ken je de truc: stroomdeurtjes achter elkaar, naast elkaar, en een omkeerder erachter. Daarmee maak je EN (AND), OF (OR), NEN (NAND), NOF (NOR) en NIET (NOT).' },
      { level: 1, h: 'Waarom dan toch een blokje?', p: 'Voor dit ene slot had je drie stroomdeurtjes en vijf stroomremmen nodig. In een blokje 74HC08 zitten vier zulke poorten, op een plekje kleiner dan je nagel.' },
      { level: 2, h: 'Hoeveel stroomdeurtjes zitten er in een telefoon?', p: 'Een chip in een telefoon heeft er meer dan tien miljard. Ze werken net als de jouwe, alleen duizenden keren kleiner en sneller.' },
    ],
    challenge: 'Kun je met dezelfde onderdelen een OF-poort maken: lampje aan als minstens één knop is ingedrukt?',
    coach: 'Leg het geheime slot uit hoofdstuk 2 ernaast, als je dat nog hebt. Vergelijk: wat doet het blokje, en wat doen jouw drie stroomdeurtjes?',
    parts: [['bb', 1], ['npn', 3], ['btn', 2], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['L+', 'R+'], ['L-', 'R-'], ['g6', 'f8']], links: [['f4', 'b6', 'res', 10000], ['i14', 'g5', 'res', 10000], ['h18', 'g9', 'res', 10000]] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je bouwt het geheime slot uit hoofdstuk 2 opnieuw, maar zonder blokje. Zo zie je met eigen ogen wat er in zo’n blokje zit.',
      happens: 'Het lampje gaat alleen aan als je beide knoppen tegelijk indrukt, precies zoals bij het geheime slot.',
      plan: ['Het hart van het alarm: twee stroomdeurtjes achter elkaar.', 'Twee knoppen die elk een deurtje sturen.', 'Een omkeerder aan de linkerkant.', 'De twee helften verbinden, het lampje, en de voeding.'],
      learn: 'Een EN-poort (AND) is een NEN (NAND) met een omkeerder erachter.',
    },
    steps: [
      ['Twee stroomdeurtjes (transistors) achter elkaar: de stroom komt er alleen langs als ze allebei openstaan. Bij het alarm ging het lampje daardoor uit. Hier draai je dat antwoord straks om, en dan heb je een slot.', 'Met één deurtje let het slot maar op één knop.'],
      ['Deze stroomrem (weerstand) houdt het antwoord van de twee deurtjes op ja zolang ze niet allebei openstaan. Staan ze wel allebei open, dan zakt het antwoord naar min. Dat gebeurt dus alleen als je beide knoppen indrukt.', 'Zonder deze stroomrem heeft het antwoord geen stroom en blijft het lampje altijd aan.'],
      ['Elke knop (schakelaar) stuurt via een grote stroomrem één deurtje. Er is nog geen lampje, dus je ziet nog niets. Het antwoord zit wel al klaar op de bovenste poot van het eerste deurtje.', 'Zonder deze stroomremmen krijgen de deurtjes te veel stuurstroom.'],
      ['Het derde deurtje wordt een omkeerder, zoals in de eerste les van deze route. De draadjes onderaan brengen plus en min naar links. Van twee simpele schakelingen maak je zo een nieuwe. Precies zo zijn ook de poorten in een blokje opgebouwd.', 'Zonder de draadjes onderaan heeft de linkerkant geen stroom.'],
      ['Deze stroomrem brengt het antwoord van de rechterkant naar de stuurpoot van de omkeerder. Zegt de rechterkant ja, dan gaat het derde deurtje open. Zegt hij nee, dan blijft het dicht. De stroomrem beschermt de stuurpoot.', 'Zonder deze verbinding weet de omkeerder niets van de knoppen en blijft het lampje aan.'],
      ['Het lampje (LED) zit naast de omkeerder. Het brandt als het derde deurtje dicht is. Zo lees je het antwoord van de hele schakeling af: derde deurtje dicht is aan, derde deurtje open is uit.', 'Zonder stroomrem krijgt het lampje te veel stroom.'],
      ['De voeding gaat er als laatste op, aan de rechterkant. Probeer daarna elke stand uit en kijk of het lampje doet wat je verwacht. Klopt er iets niet, haal de voeding er dan eerst af.', 'Zonder voeding gebeurt er niets.'],
    ],
  },
  en: {
    title: 'The lock without a chip', tech: 'An AND gate from separate valves',
    goal: 'Build the secret lock again, but now with your own valves instead of a block.',
    tryText: 'Just like with the secret lock, the light only comes on when you press both buttons. But there is no block inside: only valves.',
    snap: 'On the right, a NAND says no when both buttons are pressed. On the left, an inverter flips that. Together that is AND: yes when both say yes. Exactly what is inside the 74HC08.',
    challenge: 'Can you make an OR gate with the same parts: light on when at least one button is pressed?',
    coach: 'Put the secret lock from chapter 2 next to it, if you still have it. Compare: what does the block do, and what do your three valves do?',
    intro: {
      what: 'You build the secret lock from chapter 2 again, but without a block. That way you see with your own eyes what is inside a block like that.',
      happens: 'The light only comes on when you press both buttons at the same time, exactly like with the secret lock.',
      plan: ['The heart of the alarm: two valves in a row.', 'Two buttons that each work a valve.', 'An inverter on the left side.', 'Connect the two halves, the light, and the power supply.'],
      learn: 'An AND gate is a NAND with an inverter after it.',
    },
    predict: { q: 'How many valves do you need for this AND gate?', opts: ['Three', 'One', 'Two', "Four"], why: 'Two in a row make a NAND, just like in the alarm. A third flips the answer. NAND and then flipped is AND.' },
    steps: [
      ['First build the heart of the alarm: two [[valves|transistor|transistors]] in column g, in <b>g4, g5, g6</b> and <b>g8, g9, g10</b>, flat side to the left. A wire from <b>f6</b> to <b>f8</b> and from <b>j10</b> to the <b>minus row</b>.', 'Two valves (transistors) in a row: the current only gets past when both are open. With the alarm that made the light go off. Here you will turn that answer around, and then you have a lock.', 'With one valve the lock only watches one button.'],
      ['[[1k brake|r1k]] from the <b>plus row</b> on the right to <b>j4</b>.', 'This brake (resistor) holds the answer of the two valves at yes as long as they are not both open. When both are open, the answer drops to minus. So that only happens when you press both buttons.', 'Without this brake the answer has no current and the light always stays on.'],
      ['Button A in <b>e12, f12, e14, f14</b> and button B in <b>e16, f16, e18, f18</b>. Wires from the <b>plus row</b> on the right to <b>j12</b> and <b>j16</b>. Two [[10k brakes|r10k|resistors]]: from <b>i14</b> to <b>i5</b> and from <b>h18</b> to <b>h9</b>.', 'Each button (switch) works one valve through a big brake. There is no light yet, so you see nothing. But the answer is already there, on the top leg of the first valve.', 'Without these brakes the valves get too much control current.'],
      ['Now the inverter on the left. At the bottom, connect the two <b>plus rows</b> and the two <b>minus rows</b>. The third valve in <b>c5, c6, c7</b>, flat side to the left. A wire from <b>a7</b> to the <b>minus row</b>.', 'The third valve becomes an inverter, like in the first lesson of this route. The wires at the bottom bring plus and minus to the left. That way you make a new circuit out of two simple ones. The gates inside a block are built up in much the same way.', 'Without the wires at the bottom the left side has no power.'],
      ['Connect the two halves: a [[10k brake|r10k]] across the gap, from <b>f4</b> to <b>b6</b>.', 'This brake brings the answer of the right side to the control leg of the inverter. When the right side says yes, the third valve opens. When it says no, it stays closed. The brake protects the control leg.', 'Without this connection the inverter knows nothing about the buttons and the light stays on.'],
      ['[[1k brake|r1k]] from the <b>plus row</b> on the left to <b>a5</b>. The light goes with the long leg in <b>b5</b> and the short one in <b>b3</b>. A wire from <b>a3</b> to the <b>minus row</b>.', 'The light (LED) sits beside the inverter. It glows when the third valve is closed. That lets you read the answer of the whole circuit: third valve closed means on, third valve open means off.', 'Without a brake the light gets too much current.'],
      ['Connect the power supply to the rows on the right: red to plus, black to minus.', 'The power supply goes on last, on the right side. Then try every setting and see whether the light does what you expect. If something is wrong, disconnect the power first.', 'Without the power supply nothing happens.'],
    ],
    inputs: { A: ['Button A'], B: ['Button B'] },
    say: (s) => (s.A && s.B ? 'Both pressed: the lock is open.' : 'The lock stays closed.'),
    help: [
      ['Does the flat side of all three valves point to the left?', 'Turn around the valve that is the wrong way.'],
      ['Does the 10k brake run across the gap from f4 to b6?', 'Without this brake the inverter does not hear what the alarm part says. The light then always stays on.'],
      ['Are the plus rows and the minus rows connected to each other at the bottom?', 'The left side gets its power through those wires. Without them the light stays off.'],
      HELP_POWER,
    ],
    deeper: [
      ['This is how you build every gate', 'With these three lessons you know the trick: valves in a row, side by side, and an inverter after them. With that you make AND, OR, NAND, NOR and NOT.'],
      ['So why use a block?', 'For this one lock you needed three valves and five brakes. A 74HC08 block holds four gates like this, in a spot smaller than your fingernail.'],
      ['How many valves are in a phone?', 'A chip in a phone has more than ten billion of them. They work just like yours, only thousands of times smaller and faster.'],
    ],
  },
  kern: [
    ["Stroomdeurtjes achter elkaar maken een NEN-poort (NAND): nee als beide knoppen zijn ingedrukt.","Valves in a row make a NAND gate: no when both buttons are pressed."],
    ["Een omkeerder erachter maakt van NEN een EN-poort (AND).","An inverter after it turns NAND into an AND gate."],
    ["Dit is precies wat er in een 74HC08 zit, alleen veel kleiner.","This is exactly what is inside a 74HC08, only much smaller."],
  ],
});
