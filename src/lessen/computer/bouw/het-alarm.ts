import { bouwles } from '../../bouwles.ts';
import { BTN, LED, NPN, PWR, R, W } from '../../../core.ts';
import { HELP_POWER, POWER, VOEDING, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-7 en opgeslagen voortgang hangen eraan. */
  id: 7,
  nl: {
    chapter: 2, title: 'Het alarm', tech: 'Je eigen NEN-poort (NAND)', own: true,
    goal: 'Maak een alarm dat afgaat zodra de deur of het raam opengaat.',
    tryText: 'Tik op Deur en Raam om ze allebei te sluiten. Open er daarna één. Zodra de deur of het raam openstaat, zie je het alarm afgaan.',
    predict: { q: 'De deur is dicht, maar het raam staat open. Wat doet het alarm?', opts: ["Aan: één opening is genoeg.","Uit: beide moeten tegelijk open zijn.","Aan: de gesloten deur activeert het alarm.","Uit: de gesloten deur blokkeert het alarm."], a: 0, why: 'Het alarm is pas stil als deur en raam allebei dicht zijn.', set: { A: true, B: false } },
    steps: [
      { text: 'Steek twee [[stroomdeurtjes|transistor|transistors]] in kolom g: het eerste in <b>g4, g5, g6</b>, het tweede in <b>g8, g9, g10</b>. Platte kant naar links.', add: [NPN('g', 4), NPN('g', 8)] },
      { text: 'Verbind ze: draadje van <b>f6</b> naar <b>f8</b>. En een draadje van <b>j10</b> naar de <b>min-rij</b>.', add: [W('f6', 'f8', 'yellow'), W('j10', 'R-')] },
      { text: 'Steek de [[stroomrem van 1k|r1k]] van de <b>plus-rij</b> naar <b>j4</b>.', add: [R('R+:8', 'j4', 1000)] },
      { text: 'Steek het [[lampje|led]] met de <b>lange poot in i4</b> en de korte poot in <b>i3</b>. Draadje van <b>j3</b> naar de <b>min-rij</b>.', add: [LED('i4', 'i3', 'yellow', 'D1'), W('j3', 'R-')] },
      { text: 'Zet de knop voor de deur in <b>e12, f12, e14, f14</b> en die voor het raam in <b>e16, f16, e18, f18</b>. Draadjes van de <b>plus-rij</b> naar <b>j12</b> en <b>j16</b>.', add: [BTN(12, 'A'), BTN(16, 'B'), W('R+', 'j12'), W('R+', 'j16')] },
      { text: 'Twee [[stroomremmen van 10k|r10k|weerstanden]]: van <b>i14</b> naar <b>i5</b> en van <b>h18</b> naar <b>h9</b>.', add: [R('i14', 'i5', 10000), R('h18', 'h9', 10000)] },
      { text: 'Sluit de voeding aan op de rijen rechts: rood op plus, zwart op min.', add: [PWR('R')] },
    ],
    inputs: [{ id: 'A', label: 'Deur', kind: 'press', on: 'dicht', off: 'open' }, { id: 'B', label: 'Raam', kind: 'press', on: 'dicht', off: 'open' }],
    logic: (s) => ({ D1: s.A && s.B ? 0 : 1 }),
    say: (s) => (s.A && s.B ? 'Deur en raam zijn dicht. Alles veilig.' : 'Er staat iets open. Alarm!'),
    help: [
      { q: 'Wijst de platte kant van beide stroomdeurtjes naar links?', fix: 'Draai het deurtje dat verkeerd zit om.' },
      { q: 'Loopt er een draadje van f6 naar f8 en van j10 naar de min-rij?', fix: 'Zonder die twee draadjes kan de stroom nooit langs de deurtjes naar min, en blijft het lampje altijd aan.' },
      { q: 'Zit de stroomrem van 1k van de plus-rij naar j4?', fix: 'Zonder deze stroomrem krijgt het lampje geen stroom en blijft het altijd uit.' },
      voedingHulp,
    ],
    snap: 'Twee stroomdeurtjes achter elkaar beantwoorden een vraag: zijn deur en raam allebei dicht? Zo ja, dan neemt de stroom de makkelijke weg en slaat hij het lampje over. Zo’n schakeling heet een poortwachter.',
    names: ['poort', 'nand'],
    deeper: [
      { level: 1, h: 'Dit zit in een chip', p: 'Een chip is een blokje met heel veel van deze poortwachters erin, gemaakt van stroomdeurtjes die je alleen onder een microscoop kunt zien. In de volgende les gebruik je er een.' },
      { level: 2, h: 'Waarom gaat het lampje uit?', p: 'Twee open transistors achter elkaar vormen een weg naar min waar maar 0,2 tot 0,4 V over staat. Een LED heeft 2 V nodig om te branden, dus hij krijgt niets meer.' },
      { level: 2, h: 'Verder op de route Eigen chips', p: 'Met één transistor maak je een omkeerder. Zet je twee transistors naast elkaar in plaats van achter elkaar, dan krijg je weer een andere poortwachter. Met alleen NEN-poorten (NAND) kun je elke andere poort bouwen, en dus een hele computer.' },
    ],
    challenge: 'Bedenk een derde contact, bijvoorbeeld de schuurdeur. Hoeveel stroomdeurtjes heb je dan nodig?',
    coach: 'Probeer alle vier de combinaties en schrijf ze op: deur open of dicht, raam open of dicht. Dat lijstje heet later een waarheidstabel.',
    parts: [['bb', 1], ['npn', 2], ['btn', 2], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [
      { same: [['j4', 'g4'], ['i4', 'g4'], ['i3', 'R-'], ['g6', 'g8'], ['g10', 'R-'], ['i5', 'g5'], ['h9', 'g9'], ['R+', 'j12'], ['R+', 'j16']], diff: [['R+', 'R-'], ['g4', 'R+'], ['R+', 'i14'], ['R+', 'h18'], ['g4', 'g5'], ['g8', 'g9']] },
      { p: ['A', 'B'], same: [['R+', 'i14'], ['R+', 'h18']], diff: [['R+', 'R-'], ['R+', 'g5'], ['R+', 'g9']] },
    ],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je maakt een inbraakalarm met twee contacten: één op de deur en één op het raam. Het is je eerste schakeling die een vraag beantwoordt: is alles dicht? Zo’n schakeling heet een poortwachter (logische poort), en een computer rekent ermee.',
      happens: 'Houd je beide knoppen ingedrukt, dan is alles dicht en blijft het lampje uit. Laat je er één los, dan gaat het lampje aan: alarm.',
      plan: ['Twee stroomdeurtjes achter elkaar.', 'Het lampje ernaast, met zijn stroomrem.', 'Twee knoppen die elk één deurtje bedienen.', 'De voeding als laatste, op de rijen rechts.'],
      learn: 'Met twee stroomdeurtjes maak je een schakeling die een vraag met ja of nee beantwoordt.',
    },
    steps: [
      ['Twee stroomdeurtjes (transistors) achter elkaar. De stroom komt er alleen langs als ze allebei openstaan. Vergelijk het met twee deuren in één gang: staat er ook maar één dicht, dan kom je er niet door.', 'Met maar één deurtje let het alarm op één contact. De deur of het raam doet dan niet meer mee.'],
      ['Het gele draadje zet de twee deurtjes achter elkaar. Het andere draadje verbindt het onderste deurtje met min. Nu loopt er één weg van boven naar min, dwars door beide deurtjes. Die weg gaat straks het lampje uitzetten zolang alles veilig is.', 'Zonder deze draadjes is er geen weg langs de deurtjes naar min. Het lampje blijft dan altijd aan.'],
      ['Deze stroomrem (weerstand) levert de stroom voor het lampje en beschermt het ook. Bij j4 kan de stroom straks twee kanten op: door het lampje, of door de deurtjes naar min. De deurtjes bepalen welke kant het wordt.', 'Zonder deze stroomrem krijgt het lampje geen stroom. Zet je er een draadje voor in de plaats, dan maak je kortsluiting zodra beide deurtjes openstaan.'],
      ['Het lampje (LED) zit naast de deurtjes. Staan die dicht, dan moet de stroom door het lampje. Staan ze open, dan slaat de stroom het lampje over. Dat lijkt omgekeerd, maar voor een alarm is het slim: gaat er een contact los, dan gaat het lampje vanzelf aan.', 'Zonder lampje heb je geen alarm dat je kunt zien.'],
      ['Elke knop (schakelaar) is een contact: ingedrukt betekent dicht. De draadjes brengen stroom naar de knoppen. Houd je ze allebei ingedrukt, dan is alles veilig. Laat je er één los, dan doe je alsof iemand de deur of het raam opent.', 'Zonder knoppen krijgen de deurtjes nooit een stuurstroompje. Het alarm gaat dan altijd af.'],
      ['Elke knop stuurt via een grote stroomrem (weerstand) één deurtje aan: de deur het bovenste, het raam het onderste. Nu weet elk deurtje wat het moet doen. Valt een van de twee stuurstroompjes weg, dan sluit dat deurtje en gaat het alarm af.', 'Zonder deze stroomremmen krijgen de deurtjes te veel stuurstroom en gaan ze stuk.'],
      ['De voeding gaat er als laatste op, dit keer op de rijen rechts, omdat de hele schakeling aan die kant zit. Het lampje gaat meteen branden, want er is nog geen knop ingedrukt. Druk ze allebei in en het alarm wordt stil.', VOEDING[1]],
    ],
  },
  en: {
    title: 'The alarm', tech: 'Your own NAND gate',
    goal: 'Make an alarm that goes off as soon as the door or the window opens.',
    tryText: 'Tap Door and Window to close both. Then open either one. As soon as a door or window opens, you can see the alarm go off.',
    snap: 'Two valves in a row answer a question: are the door and the window both closed? If so, the current takes the easy path and skips the light. A circuit like this is called a gatekeeper.',
    challenge: 'Think of a third contact, for example the shed door. How many valves do you need then?',
    coach: 'Try all four combinations and write them down: door open or closed, window open or closed. Later on, that little list is called a truth table.',
    intro: {
      what: 'You make a burglar alarm with two contacts: one on the door and one on the window. It is your first circuit that answers a question: is everything closed? A circuit like that is called a gatekeeper (logic gate), and a computer calculates with them.',
      happens: 'If you hold both buttons down, everything is closed and the light stays off. If you let go of one, the light comes on: alarm.',
      plan: ['Two valves in a row.', 'The light beside them, with its brake.', 'Two buttons that each work one valve.', 'The power supply last, on the rows on the right.'],
      learn: 'With two valves you make a circuit that answers a question with yes or no.',
    },
    predict: { q: 'The door is closed, but the window is open. What does the alarm do?', opts: ["On: one opening is enough.","Off: both must be open at the same time.","On: the closed door triggers the alarm.","Off: the closed door blocks the alarm."], why: 'The alarm is only quiet when the door and the window are both closed.' },
    steps: [
      ['Put two [[valves|transistor|transistors]] in column g: the first in <b>g4, g5, g6</b>, the second in <b>g8, g9, g10</b>. Flat side to the left.', 'Two valves (transistors) in a row. Current only gets past when both are open. Compare it to two doors in one hallway: if even one of them is closed, you cannot get through.', 'With only one valve the alarm watches one contact. The door or the window is then left out.'],
      ['Connect them: a wire from <b>f6</b> to <b>f8</b>. And a wire from <b>j10</b> to the <b>minus row</b>.', 'The yellow wire puts the two valves in a row. The other wire connects the bottom valve to minus. Now one path runs from the top to minus, right through both valves. That path will keep the light off while everything is safe.', 'Without these wires there is no path past the valves to minus. The light then always stays on.'],
      ['Put the [[1k brake|r1k]] from the <b>plus row</b> to <b>j4</b>.', 'This brake (resistor) supplies the current for the light and protects it as well. At j4 the current can go two ways: through the light, or through the valves to minus. The valves decide which way it is.', 'Without this brake the light gets no current. If you put a wire there instead, you make a short circuit as soon as both valves are open.'],
      ['Put the [[light|led]] with the <b>long leg in i4</b> and the short leg in <b>i3</b>. A wire from <b>j3</b> to the <b>minus row</b>.', 'The light (LED) sits beside the valves. When they are closed, the current must go through the light. When they are open, it skips the light. That seems backwards, but for an alarm it is smart: if a contact comes loose, the light comes on by itself.', 'Without a light you have no alarm you can see.'],
      ['Put the button for the door in <b>e12, f12, e14, f14</b> and the one for the window in <b>e16, f16, e18, f18</b>. Wires from the <b>plus row</b> to <b>j12</b> and <b>j16</b>.', 'Each button (switch) is a contact: pressed means closed. The wires bring current to the buttons. Hold both down and everything is safe. Let go of one and it is as if someone opens the door or the window.', 'Without buttons the valves never get a control current. The alarm then always goes off.'],
      ['Two [[10k brakes|r10k|resistors]]: from <b>i14</b> to <b>i5</b> and from <b>h18</b> to <b>h9</b>.', 'Each button works one valve through a big brake (resistor): the door the top one, the window the bottom one. Now each valve knows what to do. If one of the two control currents disappears, that valve closes and the alarm goes off.', 'Without these brakes the valves get too much control current and break.'],
      ['Connect the power supply to the rows on the right: red to plus, black to minus.', 'The power supply goes on last, this time on the rows on the right, because the whole circuit is on that side. The light comes on right away, because no button is pressed yet. Press both and the alarm goes quiet.', POWER[2]],
    ],
    inputs: { A: ['Door', 'closed', 'open'], B: ['Window', 'closed', 'open'] },
    say: (s) => (s.A && s.B ? 'Door and window are closed. All safe.' : 'Something is open. Alarm!'),
    help: [
      ['Does the flat side of both valves point to the left?', 'Turn around the valve that is the wrong way.'],
      ['Is there a wire from f6 to f8 and from j10 to the minus row?', 'Without those two wires the current can never get past the valves to minus, and the light always stays on.'],
      ['Is the 1k brake going from the plus row to j4?', 'Without this brake the light gets no current and always stays off.'],
      HELP_POWER,
    ],
    deeper: [
      ['This is inside a chip', 'A chip is a block with lots of these gatekeepers inside, made of valves you can only see under a microscope. In the next lesson you use one.'],
      ['Why does the light go out?', 'Two open transistors in a row form a path to minus with only 0.2 to 0.4 V across it. An LED needs 2 V to glow, so it gets nothing anymore.'],
      ['Further along the Make your own chips route', 'With one transistor you make an inverter. Put two transistors side by side instead of in a row and you get yet another gatekeeper. With nothing but NAND gates you can build every other gate, and so a whole computer.'],
    ],
  },
  kern: [
    ["Twee stroomdeurtjes samen beantwoorden een vraag met ja of nee.","Two valves together answer a question with yes or no."],
    ["Stroom neemt altijd de makkelijkste weg, ook als die langs het lampje gaat.","Current always takes the easiest path, even if that goes around the light."],
    ["Zijn deur en raam allebei dicht, dan blijft het lampje uit; gaat er één open, dan gaat het aan.","If door and window are both closed the light stays off; if one opens, it turns on."],
  ],
});
