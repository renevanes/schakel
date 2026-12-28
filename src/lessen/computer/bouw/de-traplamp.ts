import { bouwles } from '../../bouwles.ts';
import { CHIP, LED, PWR, R, TG, W } from '../../../core.ts';
import { BLOCK_POWER, BLOKJE_STROOM, HELP_POWER, LOOSE, LOOSE_WIRE, LOS, POWER, VOEDING, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-9 en opgeslagen voortgang hangen eraan. */
  id: 9,
  nl: {
    chapter: 2, title: 'De traplamp', tech: 'De ANDERS-poort (XOR)',
    goal: 'Maak een lamp die je boven én beneden aan de trap kunt aan- en uitzetten.',
    tryText: 'Tik op Schakelaar beneden. Sam zet de lamp aan. Tik daarna op Schakelaar boven. Wat doet de lamp zodra Sam boven de schakelaar omzet?',
    predict: { q: 'De lamp is aan. Boven aan de trap zet je de schakelaar om. Wat gebeurt er?', opts: ['De lamp gaat uit', 'De lamp blijft aan', 'Dat kan alleen beneden', "De lamp knippert even en blijft daarna aan"], a: 0, why: 'Elke keer dat je één schakelaar omzet, verandert de lamp. De poortwachter kijkt alleen of de twee schakelaars verschillend staan.', set: [{ A: true }, { A: true, B: true }] },
    steps: [
      { text: 'Druk het [[blokje|chip]] <b>74HC86</b> over de middengleuf met pootje 1 in <b>e3</b>. Inkeping naar rij 1.', add: [CHIP('74HC86', 3, 'U1')] },
      { text: 'Geef het blokje stroom. Verbind onderaan de twee <b>plus-rijen</b>. Draadje van rechts plus naar <b>j3</b> en van <b>a9</b> naar de <b>min-rij</b>.', add: [W('L+:30', 'R+:30'), W('R+', 'j3'), W('a9', 'L-')] },
      { text: 'De schakelaar beneden is een draadje in <b>a3</b>, die boven een draadje in <b>a4</b>. Het andere eind steek je in de <b>min-rij</b> of de <b>plus-rij</b>.', add: [TG('a3', 'A', 'L'), TG('a4', 'B', 'L')] },
      { text: '[[Stroomrem van 1k|r1k]] van <b>b5</b> naar <b>b10</b>. Lampje met de lange poot in <b>a10</b> en de korte in de <b>min-rij</b>.', add: [R('b5', 'b10', 1000), LED('a10', 'L-', 'yellow', 'D1')] },
      { text: 'Zet de pootjes vast die je niet gebruikt. Korte draadjes van <b>a6</b> en <b>a7</b> naar de <b>min-rij</b>, en van <b>j4</b>, <b>j5</b>, <b>j7</b> en <b>j8</b> naar de <b>plus-rij</b> rechts.', add: [W('a6', 'L-', 'black'), W('a7', 'L-', 'black'), W('j4', 'R+', 'red'), W('j5', 'R+', 'red'), W('j7', 'R+', 'red'), W('j8', 'R+', 'red')] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min.', add: [PWR('L')] },
    ],
    inputs: [{ id: 'A', label: 'Beneden', kind: 'bit' }, { id: 'B', label: 'Boven', kind: 'bit' }],
    logic: (s) => ({ D1: s.A !== s.B ? 1 : 0 }),
    say: (s) => (s.A !== s.B ? 'De schakelaars staan verschillend: de lamp is aan.' : 'De schakelaars staan gelijk: de lamp is uit.'),
    help: [
      { q: 'Heeft het blokje stroom: een draadje naar j3 vanaf plus, en van a9 naar min?', fix: 'Sluit de ontbrekende draadjes aan. Controleer ook het draadje dat de twee plus-rijen onderaan verbindt.' },
      { q: 'Zitten beide draadjes (a3 en a4) met hun andere eind in plus of in min?', fix: 'Een schakeldraadje mag nooit loshangen.' },
      { q: 'Wijst de inkeping van het blokje naar rij 1?', fix: 'Haal de voeding los, draai het blokje om en sluit de voeding weer aan.' },
      voedingHulp,
    ],
    snap: 'De poortwachter in dit blokje zegt ja als de twee schakelaars verschillend staan. Zet je er één om, dan verandert het antwoord altijd. Zo werkt de lamp op elke trap met twee schakelaars.',
    names: ['xor'],
    deeper: [
      { level: 1, h: 'De waarheidstabel', p: 'Staan beide schakelaars uit, dan is de lamp uit. Staat alleen die beneden aan, of alleen die boven, dan is de lamp aan. Staan ze allebei aan, dan is de lamp weer uit.' },
      { level: 2, h: 'Zo doet een elektricien het', p: 'In huis gebeurt dit zonder chip, met twee wisselschakelaars en twee draden ertussen. De logica is dezelfde: de lamp brandt als de schakelaars in een verschillende stand staan.' },
      { level: 2, h: 'Waarom dit straks terugkomt', p: 'Bij optellen geeft ANDERS (XOR) het cijfer van de som: 1 + 0 = 1, maar 1 + 1 geeft 0 met 1 onthouden. Dat bouw je in het hoofdstuk Rekenmachine.' },
    ],
    challenge: 'Bedenk een trap met drie schakelaars. Welke stand van de drie zet de lamp aan?',
    coach: 'Loop samen naar een echte trap of gang met twee schakelaars en probeer alle vier de standen. Daarna pas bouwen.',
    parts: [['bb', 1], ['c86', 1], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['@U1.1', 'a3'], ['@U1.2', 'a4'], ['@U1.3', 'b5'], ['b10', 'a10']], diff: [['L+', 'L-']] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je maakt de schakeling van een traplicht: één lamp die je op twee plekken kunt bedienen. Het idee erachter gebruikt een computer bij optellen, dus je komt het snel weer tegen.',
      happens: 'Zet je één schakelaar om, dan verandert de lamp altijd: aan wordt uit, uit wordt aan. Het maakt niet uit welke van de twee je pakt.',
      plan: ['Het blokje plaatsen en stroom geven.', 'Twee draadjes die elk een schakelaar zijn.', 'De lamp op de uitgang.', 'De voeding als laatste.'],
      learn: 'Deze poortwachter zegt ja als de twee ingangen verschillend zijn.',
    },
    steps: [
      ['In dit blokje (chip) zitten vier poortwachters die kijken of twee ingangen van elkaar verschillen. Is de ene ja en de andere nee, dan zeggen ze ja. Zijn ze gelijk, dan zeggen ze nee. Dat is een ANDERS-poort (XOR).', 'Met het blokje uit Het geheime slot brandt de lamp alleen als beide schakelaars aan staan. Dan kun je hem boven niet meer uitzetten.'],
      BLOKJE_STROOM,
      ['Elk draadje is een schakelaar met twee standen: in de min-rij is uit, in de plus-rij is aan. Verplaats je er straks één, dan verandert de lamp altijd, waar de andere ook staat. Zo werkt een traplamp bij je thuis ook.', 'Een draadje dat loshangt geeft geen duidelijk ja of nee. De lamp gaat dan willekeurig aan en uit.'],
      ['Het lampje (LED) op de uitgang, met een stroomrem (weerstand) die lamp en blokje beschermt. Staan je twee draadjes verschillend, dan gaat de lamp aan. Staan ze gelijk, dan gaat hij uit.', 'Zonder stroomrem vraagt de lamp meer stroom dan het blokje mag leveren.'],
      LOS,
      VOEDING,
    ],
  },
  en: {
    title: 'The staircase light', tech: 'The XOR gate',
    goal: 'Make a lamp you can switch on and off both upstairs and downstairs.',
    tryText: 'Tap Downstairs switch. Sam turns on the light. Then tap Upstairs switch. What happens when Sam flips that switch?',
    snap: 'The gatekeeper in this block says yes when the two switches are in different positions. Flip one of them and the answer always changes. That is how the lamp works on every staircase with two switches.',
    challenge: 'Think of a staircase with three switches. Which position of the three turns the lamp on?',
    coach: 'Walk together to a real staircase or hallway with two switches and try all four positions. Only then start building.',
    intro: {
      what: 'You make the circuit of a staircase light: one lamp you can work from two places. A computer uses the idea behind it for adding, so you will meet it again soon.',
      happens: 'Flip one switch and the lamp always changes: on becomes off, off becomes on. It does not matter which of the two you pick.',
      plan: ['Place the block and give it power.', 'Two wires that are each a switch.', 'The lamp on the output.', 'The power supply last.'],
      learn: 'This gatekeeper says yes when the two inputs are different.',
    },
    predict: { q: 'The lamp is on. At the top of the stairs you flip the switch. What happens?', opts: ['The lamp goes out', 'The lamp stays on', 'That only works downstairs', "The light blinks briefly and then stays on"], why: 'Every time you flip one switch, the lamp changes. The gatekeeper only looks at whether the two switches are in different positions.' },
    steps: [
      ['Press the [[block|chip]] <b>74HC86</b> across the centre gap with leg 1 in <b>e3</b>. Notch toward row 1.', 'This block (chip) holds four gatekeepers that check whether two inputs differ from each other. If one is yes and the other no, they say yes. If they are the same, they say no. That is an XOR gate.', 'With the block from The secret lock the lamp is only on when both switches are on. Then you cannot switch it off upstairs anymore.'],
      ['Give the block power. At the bottom, connect the two <b>plus rows</b>. A wire from plus on the right to <b>j3</b> and from <b>a9</b> to the <b>minus row</b>.', ...BLOCK_POWER],
      ['The switch downstairs is a wire in <b>a3</b>, the one upstairs a wire in <b>a4</b>. The other end goes in the <b>minus row</b> or the <b>plus row</b>.', 'Each wire is a switch with two positions: in the minus row is off, in the plus row is on. Move one of them later and the light always changes, wherever the other one is. A stair light at home works the same way.', 'A wire that dangles loose gives no clear yes or no. The lamp then switches on and off at random.'],
      ['[[1k brake|r1k]] from <b>b5</b> to <b>b10</b>. The light goes with the long leg in <b>a10</b> and the short one in the <b>minus row</b>.', 'The light (LED) on the output, with a brake (resistor) that protects the lamp and the block. When your two wires are set differently, the lamp comes on. When they are set the same, it goes off.', 'Without a brake the lamp asks for more current than the block is allowed to give.'],
      ['Fix the legs you are not using. Short wires from <b>a6</b> and <b>a7</b> to the <b>minus row</b>, and from <b>j4</b>, <b>j5</b>, <b>j7</b> and <b>j8</b> to the <b>plus row</b> on the right.', ...LOOSE],
      POWER,
    ],
    inputs: { A: ['Downstairs'], B: ['Upstairs'] },
    say: (s) => (s.A !== s.B ? 'The switches are in different positions: the lamp is on.' : 'The switches are in the same position: the lamp is off.'),
    help: [
      ['Does the block have power: a wire to j3 from plus, and from a9 to minus?', 'Connect the missing wires. Also check the wire that connects the two plus rows at the bottom.'],
      ['Do both wires (a3 and a4) have their other end in plus or in minus?', LOOSE_WIRE],
      ['Does the notch of the block point to row 1?', 'Unplug the power supply, turn the block around and connect the power again.'],
      HELP_POWER,
    ],
    deeper: [
      ['The truth table', 'When both switches are off, the lamp is off. When only the one downstairs is on, or only the one upstairs, the lamp is on. When both are on, the lamp is off again.'],
      ['How an electrician does it', 'At home this is done without a chip, with two two-way switches and two wires between them. The logic is the same: the lamp is on when the switches are in different positions.'],
      ['Why this comes back later', 'When adding, XOR gives the digit of the sum: 1 + 0 = 1, but 1 + 1 gives 0 and carry 1. You build that in the Calculator chapter.'],
    ],
  },
  kern: [
    ["Een ANDERS-poort (XOR) zegt ja als de twee ingangen verschillend zijn.","An XOR gate says yes when the two inputs are different."],
    ["Zet je één schakelaar om, dan verandert het antwoord altijd.","If you flip one switch, the answer always changes."],
    ["Daarom kun je een traplamp zowel boven als beneden aan- en uitzetten.","That is why you can switch a stair light on and off both upstairs and downstairs."],
  ],
});
