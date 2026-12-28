import { bouwles } from '../../bouwles.ts';
import { BTN, LED, NPN, PWR, R, W } from '../../../core.ts';
import { HELP_POWER, POWER, VOEDING, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-25 en opgeslagen voortgang hangen eraan. */
  id: 25,
  nl: {
    chapter: 6, title: 'Het rustlampje', tech: 'De NOR-poort',
    goal: 'Maak een lampje dat alleen brandt als niemand op een knop drukt.',
    tryText: 'Er zijn twee knoppen. Het lampje brandt alleen als je ze allebei loslaat. Druk op de ene, dan op de andere, dan op allebei.',
    predict: { q: 'Je drukt alleen op knop B. Brandt het lampje?', opts: ['Nee', 'Ja', 'Alleen heel even', "Ja, maar alleen nadat je B weer loslaat"], a: 0, why: 'Eén ingedrukte knop is genoeg om een stroomdeurtje te openen. Dan gaat de stroom langs het lampje.', set: { B: true } },
    steps: [
      { text: 'Twee [[stroomdeurtjes|transistor|transistors]] naast elkaar: het eerste in <b>c9, c10, c11</b>, het tweede in <b>h9, h10, h11</b>. Allebei met de platte kant naar links.', add: [NPN('c', 9), NPN('h', 9)] },
      { text: 'Verbind onderaan de twee <b>plus-rijen</b> en de twee <b>min-rijen</b>. Draadjes van <b>a11</b> naar de <b>min-rij</b> links en van <b>j11</b> naar de <b>min-rij</b> rechts. Een draadje over de gleuf van <b>d9</b> naar <b>g9</b>.', add: [W('L+:30', 'R+:30'), W('L-:29', 'R-:29'), W('a11', 'L-'), W('j11', 'R-'), W('d9', 'g9', 'yellow')] },
      { text: '[[Stroomrem van 1k|r1k]] van de <b>plus-rij</b> naar <b>a9</b>. Lampje met de lange poot in <b>b9</b> en de korte in <b>b7</b>. Draadje van <b>a7</b> naar de <b>min-rij</b>.', add: [R('L+', 'a9', 1000), LED('b9', 'b7', 'yellow', 'D1'), W('a7', 'L-')] },
      { text: 'Knop A in <b>e2, f2, e4, f4</b>. Draadje van de <b>plus-rij</b> naar <b>a2</b>. [[Stroomrem van 10k|r10k]] van <b>b4</b> naar <b>b10</b>.', add: [BTN(2, 'A'), W('L+', 'a2'), R('b4', 'b10', 10000)] },
      { text: 'Knop B in <b>e13, f13, e15, f15</b>. Draadje van de <b>plus-rij</b> rechts naar <b>j13</b>. [[Stroomrem van 10k|r10k]] van <b>i15</b> naar <b>i10</b>.', add: [BTN(13, 'B'), W('R+', 'j13'), R('i15', 'i10', 10000)] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min.', add: [PWR('L')] },
    ],
    inputs: [{ id: 'A', label: 'Knop A', kind: 'press' }, { id: 'B', label: 'Knop B', kind: 'press' }],
    logic: (s) => ({ D1: s.A || s.B ? 0 : 1 }),
    say: (s) => (s.A || s.B ? 'Er wordt gedrukt: een deurtje staat open en het lampje is uit.' : 'Niemand drukt: het lampje brandt.'),
    help: [
      { q: 'Wijst de platte kant van beide stroomdeurtjes naar links?', fix: 'Draai het deurtje dat verkeerd zit om.' },
      { q: 'Loopt er een draadje over de gleuf van d9 naar g9?', fix: 'Zonder dit draadje kan het tweede stroomdeurtje het lampje niet uitzetten. Knop B doet dan niets.' },
      { q: 'Lopen er draadjes van a11 en j11 naar min, en zijn onderaan de min-rijen verbonden?', fix: 'Zonder weg naar min kan een open deurtje de stroom niet wegleiden. Het lampje blijft dan aan.' },
      voedingHulp,
    ],
    snap: 'Twee deurtjes naast elkaar geven de stroom twee wegen langs het lampje. Eén open deurtje is genoeg. Daarom brandt het lampje alleen als niemand drukt. Dit heet een NOF-poort (NOR).',
    names: ['nor', 'poort', 'transistor'],
    deeper: [
      { level: 1, h: 'Naast elkaar of achter elkaar', p: 'Bij het alarm stonden de stroomdeurtjes achter elkaar: ze moesten allebei open zijn. Hier staan ze naast elkaar: één open deurtje is genoeg. Dat kleine verschil maakt een andere poort.' },
      { level: 2, h: 'Ook met NOF (NOR) kun je alles bouwen', p: 'Net als met NEN (NAND) kun je met alleen NOF-poorten (NOR) elke andere poort maken. De computer van de eerste maanlanding was helemaal van NOF-poorten gebouwd.' },
    ],
    challenge: 'Zet de omkeerder uit De omkeerder achter dit lampje. Wat voor poort heb je dan?',
    coach: 'Maak een tabel met vier regels: niemand, alleen A, alleen B, allebei. Test elke regel en vul hem in.',
    parts: [['bb', 1], ['npn', 2], ['btn', 2], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['c9', 'h9']], links: [['b4', 'c10', 'res', 10000], ['i15', 'h10', 'res', 10000]] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je maakt een lampje dat alleen brandt als niemand iets doet, zoals een lampje dat zegt: alles rustig. Het is een poort die je in chips veel tegenkomt.',
      happens: 'Het lampje brandt. Druk je op knop A, op knop B of op allebei, dan gaat het uit.',
      plan: ['Twee stroomdeurtjes naast elkaar.', 'De draadjes naar min en tussen de deurtjes.', 'Het lampje met zijn stroomrem.', 'Twee knoppen, elk met een stroomrem naar een deurtje. Dan de voeding.'],
      learn: 'Stroomdeurtjes naast elkaar geven de stroom meer wegen. Eén open deurtje is dan genoeg.',
    },
    steps: [
      ['Twee stroomdeurtjes (transistors) naast elkaar. Elk kan het lampje uitzetten. Eén open deurtje is al genoeg om de stroom langs het lampje te laten lopen. Zo maakt het niet uit welke van de twee het is.', 'Met één deurtje let het lampje maar op één knop.'],
      ['Het draadje over de gleuf verbindt de bovenste poten van de deurtjes. Zo kunnen ze allebei de stroom langs het lampje leiden. Voor de stroom zijn het nu twee uitgangen van dezelfde kamer: staat er één open, dan kan hij weg.', 'Zonder dit draadje doet het tweede deurtje niets met het lampje.'],
      ['Het lampje (LED) met zijn stroomrem (weerstand), naast de deurtjes, net als bij de omkeerder. Is er geen enkele knop ingedrukt, dan brandt het. Zo zie je in één oogopslag dat alles in rust is.', 'Zonder stroomrem krijgt het lampje te veel stroom.'],
      ['Knop A stuurt het linker deurtje, via een grote stroomrem (weerstand). Druk je op A, dan gaat het lampje uit, wat er ook met de andere knop gebeurt. De stroomrem houdt het stuurstroompje klein.', 'Zonder deze stroomrem krijgt het deurtje te veel stuurstroom.'],
      ['Knop B stuurt het rechter deurtje, ook via een grote stroomrem. Nu brandt het lampje alleen als je A en B allebei loslaat. Dat heet een NOF-poort (NOR): geen van beide.', 'Zonder knop B is het een omkeerder met één knop.'],
      VOEDING,
    ],
  },
  en: {
    title: 'The quiet light', tech: 'The NOR gate',
    goal: 'Make a light that only glows when nobody is pressing a button.',
    tryText: 'There are two buttons. The light only glows when you let go of both. Press one, then the other, then both.',
    snap: 'Two valves side by side give the current two paths past the light. One open valve is enough. So the light only glows when nobody presses. This is called a NOR gate.',
    challenge: 'Put the inverter from The inverter after this light. What kind of gate do you get then?',
    coach: 'Make a table with four rows: nobody, only A, only B, both. Test and fill in every row.',
    intro: {
      what: 'You make a light that only glows when nobody does anything, like a light that says: all quiet. It is a gate you come across a lot in chips.',
      happens: 'The light glows. When you press button A, button B or both, it goes out.',
      plan: ['Two valves side by side.', 'The wires to minus and between the valves.', 'The light with its brake.', 'Two buttons, each with a brake to a valve. Then the power supply.'],
      learn: 'Valves side by side give the current more paths. Then one open valve is enough.',
    },
    predict: { q: 'You only press button B. Does the light glow?', opts: ['No', 'Yes', 'Only for a moment', "Yes, but only after you release B again"], why: 'One pressed button is enough to open a valve. Then the current goes around the light.' },
    steps: [
      ['Two [[valves|transistor|transistors]] side by side: the first in <b>c9, c10, c11</b>, the second in <b>h9, h10, h11</b>. Both with the flat side to the left.', 'Two valves (transistors) side by side. Either one can turn the light off. One open valve is enough to let the current run past the light. It does not matter which of the two it is.', 'With one valve the light only watches one button.'],
      ['At the bottom, connect the two <b>plus rows</b> and the two <b>minus rows</b>. Wires from <b>a11</b> to the <b>minus row</b> on the left and from <b>j11</b> to the <b>minus row</b> on the right. A wire across the gap from <b>d9</b> to <b>g9</b>.', 'The wire across the gap connects the top legs of the valves. That way both can lead the current around the light. To the current they are now two exits of the same room: if one is open, it can leave.', 'Without this wire the second valve does nothing to the light.'],
      ['[[1k brake|r1k]] from the <b>plus row</b> to <b>a9</b>. The light goes with the long leg in <b>b9</b> and the short one in <b>b7</b>. A wire from <b>a7</b> to the <b>minus row</b>.', 'The light (LED) with its brake (resistor), beside the valves, just like with the inverter. When no button is pressed at all, it is on. That way you see at a glance that everything is at rest.', 'Without a brake the light gets too much current.'],
      ['Button A in <b>e2, f2, e4, f4</b>. A wire from the <b>plus row</b> to <b>a2</b>. [[10k brake|r10k]] from <b>b4</b> to <b>b10</b>.', 'Button A works the left valve, through a big brake (resistor). Press A and the light goes off, whatever happens with the other button. The brake keeps the control current small.', 'Without this brake the valve gets too much control current.'],
      ['Button B in <b>e13, f13, e15, f15</b>. A wire from the <b>plus row</b> on the right to <b>j13</b>. [[10k brake|r10k]] from <b>i15</b> to <b>i10</b>.', 'Button B works the right valve, also through a big brake. Now the light is only on when you let go of both A and B. That is called a NOR gate: neither of the two.', 'Without button B it is an inverter with one button.'],
      POWER,
    ],
    inputs: { A: ['Button A'], B: ['Button B'] },
    say: (s) => (s.A || s.B ? 'Someone is pressing: a valve is open and the light is off.' : 'Nobody is pressing: the light glows.'),
    help: [
      ['Does the flat side of both valves point to the left?', 'Turn around the valve that is the wrong way.'],
      ['Is there a wire across the gap from d9 to g9?', 'Without this wire the second valve cannot turn the light off. Button B then does nothing.'],
      ['Are there wires from a11 and j11 to minus, and are the minus rows connected at the bottom?', 'Without a path to minus an open valve cannot lead the current away. The light then stays on.'],
      HELP_POWER,
    ],
    deeper: [
      ['Side by side or in a row', 'In the alarm the valves were in a row: both had to be open. Here they are side by side: one open valve is enough. That small difference makes a different gate.'],
      ['You can build anything with NOR too', 'Just like with NAND, you can make every other gate with nothing but NOR gates. The computer of the first moon landing was built entirely from NOR gates.'],
    ],
  },
  kern: [
    ["Stroomdeurtjes naast elkaar geven de stroom meer wegen.","Valves side by side give the current more paths."],
    ["Eén open deurtje is dan genoeg om het lampje uit te zetten.","One open valve is then enough to switch the light off."],
    ["Dat is een NOF-poort (NOR): alleen ja als niemand drukt.","That is a NOR gate: yes only when nobody presses."],
  ],
});
