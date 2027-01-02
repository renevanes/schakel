import { bouwles } from '../../bouwles.ts';
import { AI_CHAPTER_ID } from '../../../content/kijk-index.gen.ts';
import { CHIP, LED, PWR, R, TG, W } from '../../../core.ts';
import { HELP_POWER, POWER, VOEDING, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-44 en opgeslagen voortgang hangen eraan. */
  id: 44,
  nl: {
    chapter: AI_CHAPTER_ID, title: 'Het neuron', tech: 'Een meerderheidspoort, het bouwsteentje van AI',
    goal: 'Bouw een neuron dat ja zegt als minstens twee van de drie ingangen aan staan.',
    tryText: 'Zet één schakelaar aan: het lampje blijft uit. Zet er een tweede bij: nu gaat het aan. Probeer alle acht standen. Het neuron telt hoeveel ingangen aan staan en zegt ja vanaf twee.',
    predict: { q: 'A en C staan aan, B staat uit. Brandt het lampje?', opts: ['Ja, want twee van de drie staan aan', 'Nee, want B staat uit', 'Alleen als A en B aan staan', "Ja, maar alleen omdat C als laatste werd aangezet"], a: 0, why: 'Het neuron telt: 1 + 0 + 1 = 2. Dat is de drempel, dus het zegt ja.', set: { A: true, C: true } },
    steps: [
      { text: 'Druk het [[blokje|chip]] <b>74HC08</b> over de middengleuf met pootje 1 in <b>e3</b>, en het blokje <b>74HC32</b> met pootje 1 in <b>e13</b>. Inkepingen naar rij 1.', add: [CHIP('74HC08', 3, 'U1'), CHIP('74HC32', 13, 'U2')] },
      { text: 'Geef de blokjes stroom. Verbind onderaan de twee <b>plus-rijen</b>. Draadjes van rechts plus naar <b>j3</b> en <b>j13</b>, en van <b>a9</b> en <b>a19</b> naar de <b>min-rij</b>.', add: [W('L+:30', 'R+:30'), W('R+', 'j3'), W('R+', 'j13'), W('a9', 'L-'), W('a19', 'L-')] },
      { text: 'De drie ingangen zijn schakeldraadjes: A in <b>a3</b>, B in <b>a4</b> en C in <b>a7</b>. Het andere eind steek je in de <b>min-rij</b> (uit) of de <b>plus-rij</b> (aan).', add: [TG('a3', 'A', 'L'), TG('a4', 'B', 'L'), TG('a7', 'C', 'L')] },
      { text: 'Elke ingang gaat naar twee [[EN-poortjes|and]]. Draadjes van <b>c3</b> naar <b>h8</b> (A), van <b>b4</b> naar <b>b6</b> (B) en van <b>c7</b> naar <b>h7</b> (C). Nu kijkt één poortje naar A en B, één naar B en C en één naar A en C.', add: [W('c3', 'h8', 'yellow'), W('b4', 'b6', 'green'), W('c7', 'h7', 'blue')] },
      { text: 'Breng de drie antwoorden naar de [[OF-poortjes|or]]. Draadjes van <b>d5</b> naar <b>d13</b>, van <b>c8</b> naar <b>c14</b>, van <b>c15</b> naar <b>c16</b> en van <b>i9</b> naar <b>d17</b>.', add: [W('d5', 'd13', 'orange'), W('c8', 'c14', 'orange'), W('c15', 'c16', 'orange'), W('i9', 'd17', 'orange')] },
      { text: 'Het antwoord komt uit pootje 6 van de 74HC32. [[Stroomrem van 1k|r1k]] van <b>b18</b> naar <b>b22</b>. Lampje met de <b>lange poot in a22</b>, korte poot in de <b>min-rij</b>.', add: [R('b18', 'b22', 1000), LED('a22', 'L-', 'green', 'D1')] },
      { text: 'Zet de pootjes vast die je niet gebruikt. Korte draadjes van <b>j4</b>, <b>j5</b>, <b>j14</b>, <b>j15</b>, <b>j17</b> en <b>j18</b> naar de <b>plus-rij</b> rechts.', add: [W('j4', 'R+', 'red'), W('j5', 'R+', 'red'), W('j14', 'R+', 'red'), W('j15', 'R+', 'red'), W('j17', 'R+', 'red'), W('j18', 'R+', 'red')] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min.', add: [PWR('L')] },
    ],
    inputs: [{ id: 'A', label: 'A', kind: 'bit' }, { id: 'B', label: 'B', kind: 'bit' }, { id: 'C', label: 'C', kind: 'bit' }],
    logic: (s) => ({ D1: (s.A ? 1 : 0) + (s.B ? 1 : 0) + (s.C ? 1 : 0) >= 2 ? 1 : 0 }),
    say: (s) => { const n = (s.A ? 1 : 0) + (s.B ? 1 : 0) + (s.C ? 1 : 0); return n + (n === 1 ? ' ingang staat aan. ' : ' ingangen staan aan. ') + (n >= 2 ? 'Genoeg: het neuron zegt ja.' : 'Te weinig: het neuron zegt nee.'); },
    help: [
      { q: 'Wijzen de inkepingen van beide blokjes naar rij 1?', fix: 'Haal eerst de voeding los. Een omgekeerd blokje wordt heet. Draai het om en sluit de voeding weer aan.' },
      { q: 'Hebben beide blokjes stroom: j3 en j13 naar plus, a9 en a19 naar min?', fix: 'Zonder stroom doet een blokje niets. Controleer ook het draadje dat de twee plus-rijen onderaan verbindt.' },
      { q: 'Gaan de draadjes over de middengleuf naar de goede rij: c3 naar h8, c7 naar h7 en i9 naar d17?', fix: 'Tel de rijen nog eens. Eén rij verschoven en het neuron kijkt naar de verkeerde ingang.' },
      { q: 'Zit elk schakeldraadje met zijn andere eind in plus of in min?', fix: 'Een schakeldraadje mag nooit loshangen.' },
      voedingHulp,
    ],
    snap: 'Je neuron telt zijn ingangen, met elk gewicht 1, en zegt ja vanaf de drempel 2. Drie EN-poortjes kijken naar elk paar ingangen, twee OF-poortjes zeggen ja als één paar compleet is. Een AI rekent zulke sommetjes, maar dan met gewichten die hij zelf leert en met miljarden neuronen tegelijk.',
    names: ['and', 'or', 'chip'],
    deeper: [
      { level: 1, h: 'De waarheidstabel', p: 'Geen of één ingang aan: nee. Twee of drie ingangen aan: ja. Van de acht standen zeggen er vier ja.' },
      { level: 2, h: 'Waarom zo veel poortjes?', p: 'Een echt neuron rekent met getallen: ingang keer gewicht, opgeteld. Met poortjes kan dat alleen als je alle gevallen uitschrijft: A en B, of B en C, of A en C. Voor drie ingangen gaat dat nog, voor een miljoen niet. Daarom rekent een AI met optellers: schakelingen die getallen bij elkaar tellen.' },
      { level: 2, h: 'Waar kom je dit tegen?', p: 'Een meerderheidspoort zit in vliegtuigen en ruimtevaart: drie computers rekenen hetzelfde, en het antwoord dat er twee geven wint. Zo maakt één kapotte computer geen fout.' },
    ],
    challenge: 'Maak een neuron dat alleen ja zegt als alle drie aan staan. Welke draadjes heb je dan nog nodig?',
    coach: 'Laat drie mensen elk een schakelaar bedienen en stemmen. Het lampje is de uitslag: de meerderheid wint.',
    parts: [['bb', 1], ['c08', 1], ['c32', 1], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['@U1.1', 'a3'], ['@U1.9', 'a3'], ['@U1.2', 'a4'], ['@U1.4', 'a4'], ['@U1.5', 'a7'], ['@U1.10', 'a7'], ['@U2.6', 'b18'], ['b22', 'a22']], diff: [['L+', 'L-']] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je bouwt een neuron: het bouwsteentje van AI. Het heeft drie ingangen en zegt ja als er minstens twee aan staan. Zo’n schakeling heet ook een meerderheidspoort.',
      happens: 'Zet je één schakelaar aan, dan blijft het lampje uit. Zet je er een tweede bij, dan gaat het aan. Met drie aan blijft het branden.',
      plan: ['Twee blokjes en hun stroom.', 'Drie schakeldraadjes als ingangen.', 'Elke ingang naar twee EN-poortjes.', 'De antwoorden naar de OF-poortjes.', 'Het lampje, de losse pootjes en de voeding.'],
      learn: 'Hoe een neuron ingangen telt en ja zegt vanaf een drempel.',
    },
    steps: [
      ['In de 74HC08 zitten vier EN-poortjes (AND), in de 74HC32 vier OF-poortjes (OR). Samen rekenen ze uit of er genoeg ingangen aan staan. Een hersencel doet iets wat erop lijkt: hij wordt pas actief als er genoeg seintjes tegelijk binnenkomen.', 'Zonder blokjes is er niemand die telt.'],
      ['Elk blokje krijgt plus op pootje 14 en min op pootje 7, net als in Het geheime slot. Daarna geven alle poortjes meteen antwoord. Verandert er een ingang, dan rekenen ze zonder te wachten opnieuw.', 'Zonder stroom doen de blokjes niets en blijft het lampje uit.'],
      ['De schakeldraadjes zijn de ingangen van je neuron. In plus is de ingang 1, in min is hij 0. Denk aan vrienden die samen iets beslissen. Elk draadje is een van hen, en jij bepaalt wie er voor is.', 'Zonder ingangen heeft het neuron niets om te tellen.'],
      ['Er zijn drie paren mogelijk: A en B, B en C, A en C. Elk EN-poortje kijkt naar één paar. Daarom gaat elke ingang naar twee poortjes. Staan er twee ingangen aan, dan is er altijd precies één paar compleet. Staan ze alle drie aan, dan zijn het er drie.', 'Mist er een draadje, dan telt één paar niet mee en zegt het neuron soms ten onrechte nee.'],
      ['Het eerste OF-poortje zegt ja als paar AB of paar BC compleet is. Het tweede voegt paar AC toe. Is één paar compleet, dan zijn er minstens twee ingangen aan. Het lampje dat je straks aansluit, brandt dan.', 'Zonder de OF-poortjes zie je maar één paar, niet alle drie.'],
      ['Het lampje laat het antwoord van het neuron zien. De stroomrem beschermt het lampje en het blokje. Het gaat aan bij twee of drie ingangen, en blijft uit bij nul of één. De drempel van dit neuron is dus twee.', 'Zonder stroomrem krijgt het lampje te veel stroom.'],
      ['Ongebruikte ingangen van een blokje mogen niet loshangen, anders gaan ze zomaar aan en uit. Je zet ze vast op plus. Welke kant je kiest maakt hier niet uit, zolang er maar een vaste waarde op staat. Plus zit hier het dichtst bij.', 'Losse ingangen kunnen het blokje warm maken en rare dingen laten doen.'],
      VOEDING,
    ],
  },
  en: {
    title: 'The neuron', tech: 'A majority gate, the building block of AI',
    goal: 'Build a neuron that says yes when at least two of its three inputs are on.',
    tryText: 'Switch one input on: the light stays off. Add a second one: now it comes on. Try all eight combinations. The neuron counts how many inputs are on and says yes from two.',
    snap: 'Your neuron counts its inputs, each with weight 1, and says yes from the threshold of 2. Three AND gatekeepers look at each pair of inputs, two OR gatekeepers say yes when one pair is complete. An AI calculates sums like this, but with weights it learns itself and with billions of neurons at once.',
    challenge: 'Make a neuron that only says yes when all three are on. Which wires do you still need?',
    coach: 'Let three people each work one switch and vote. The light is the result: the majority wins.',
    intro: {
      what: 'You build a neuron: the building block of AI. It has three inputs and says yes when at least two are on. A circuit like this is also called a majority gate.',
      happens: 'Switch one input on and the light stays off. Add a second one and it comes on. With all three on it keeps glowing.',
      plan: ['Two blocks and their power.', 'Three switch wires as inputs.', 'Each input to two AND gatekeepers.', 'The answers to the OR gatekeepers.', 'The light, the spare legs and the power.'],
      learn: 'How a neuron counts its inputs and says yes from a threshold.',
    },
    predict: { q: 'A and C are on, B is off. Does the light glow?', opts: ['Yes, because two of the three are on', 'No, because B is off', 'Only when A and B are on', "Yes, but only because C was switched on last"], why: 'The neuron counts: 1 + 0 + 1 = 2. That is the threshold, so it says yes.' },
    steps: [
      ['Press the [[block|chip]] <b>74HC08</b> across the centre gap with leg 1 in <b>e3</b>, and the block <b>74HC32</b> with leg 1 in <b>e13</b>. Notches towards row 1.', 'The 74HC08 holds four AND gatekeepers, the 74HC32 four OR gatekeepers. Together they work out whether enough inputs are on. A brain cell does something similar: it only becomes active when enough signals come in at the same time.', 'Without blocks there is nobody to count.'],
      ['Give the blocks power. Connect the two <b>plus rows</b> at the bottom. Wires from right plus to <b>j3</b> and <b>j13</b>, and from <b>a9</b> and <b>a19</b> to the <b>minus row</b>.', 'Each block gets plus on leg 14 and minus on leg 7, just like in The secret lock. After that all gates answer at once. When an input changes, they work it out again without waiting.', 'Without power the blocks do nothing and the light stays off.'],
      ['The three inputs are switch wires: A in <b>a3</b>, B in <b>a4</b> and C in <b>a7</b>. Put the other end in the <b>minus row</b> (off) or the <b>plus row</b> (on).', 'The switch wires are the inputs of your neuron. In plus the input is 1, in minus it is 0. Think of friends deciding something together. Each wire is one of them, and you decide who is in favour.', 'Without inputs the neuron has nothing to count.'],
      ['Each input goes to two [[AND gatekeepers|and]]. Wires from <b>c3</b> to <b>h8</b> (A), from <b>b4</b> to <b>b6</b> (B) and from <b>c7</b> to <b>h7</b> (C). Now one gatekeeper looks at A and B, one at B and C and one at A and C.', 'There are three possible pairs: A and B, B and C, A and C. Each AND gatekeeper looks at one pair. That is why every input goes to two gatekeepers. When two inputs are on, exactly one pair is complete. When all three are on, all three pairs are.', 'If a wire is missing, one pair does not count and the neuron sometimes wrongly says no.'],
      ['Bring the three answers to the [[OR gatekeepers|or]]. Wires from <b>d5</b> to <b>d13</b>, from <b>c8</b> to <b>c14</b>, from <b>c15</b> to <b>c16</b> and from <b>i9</b> to <b>d17</b>.', 'The first OR gatekeeper says yes when pair AB or pair BC is complete. The second adds pair AC. If one pair is complete, at least two inputs are on. The light you connect next will then be on.', 'Without the OR gatekeepers you only see one pair, not all three.'],
      ['The answer comes out of leg 6 of the 74HC32. [[1k brake|r1k]] from <b>b18</b> to <b>b22</b>. Light with the <b>long leg in a22</b>, short leg in the <b>minus row</b>.', 'The light shows the answer of the neuron. The brake protects the light and the block. It comes on with two or three inputs, and stays off with none or one. So the threshold of this neuron is two.', 'Without the brake the light gets too much current.'],
      ['Tie down the legs you do not use. Short wires from <b>j4</b>, <b>j5</b>, <b>j14</b>, <b>j15</b>, <b>j17</b> and <b>j18</b> to the right <b>plus row</b>.', 'Unused inputs of a block must not hang loose, or they switch on and off by themselves. You tie them to plus. Which side you choose does not matter here, as long as there is a fixed value. Plus is the closest one here.', 'Loose inputs can make the block warm and do strange things.'],
      ['Connect the power supply: red to plus, black to minus.', POWER[1], POWER[2]],
    ],
    inputs: { A: ['A'], B: ['B'], C: ['C'] },
    say: (s) => { const n = (s.A ? 1 : 0) + (s.B ? 1 : 0) + (s.C ? 1 : 0); return n + (n === 1 ? ' input is on. ' : ' inputs are on. ') + (n >= 2 ? 'Enough: the neuron says yes.' : 'Too few: the neuron says no.'); },
    help: [
      ['Do the notches of both blocks point to row 1?', 'First unplug the power. A block the wrong way round gets hot. Turn it around and connect the power again.'],
      ['Do both blocks have power: j3 and j13 to plus, a9 and a19 to minus?', 'Without power a block does nothing. Also check the wire that connects the two plus rows at the bottom.'],
      ['Do the wires across the centre gap go to the right row: c3 to h8, c7 to h7 and i9 to d17?', 'Count the rows again. One row off and the neuron looks at the wrong input.'],
      ['Is every switch wire in plus or in minus with its other end?', 'A switch wire must never hang loose.'],
      HELP_POWER,
    ],
    deeper: [
      ['The truth table', 'No input or one input on: no. Two or three inputs on: yes. Of the eight combinations, four say yes.'],
      ['Why so many gatekeepers?', 'A real neuron calculates with numbers: input times weight, added up. With gatekeepers you can only do that by writing out every case: A and B, or B and C, or A and C. For three inputs that works, for a million it does not. That is why an AI calculates with adders: circuits that add numbers together.'],
      ['Where do you come across this?', 'A majority gate sits in aircraft and spacecraft: three computers calculate the same thing, and the answer two of them give wins. That way one broken computer does not cause a mistake.'],
    ],
  },
  kern: [
    ["Een neuron telt zijn ingangen en zegt ja vanaf een drempel.","A neuron counts its inputs and says yes from a threshold."],
    ["Met poorten kun je dat nabouwen: hier zegt het ja als minstens twee van de drie ingangen aan staan.","You can rebuild that with gates: here it says yes when at least two of the three inputs are on."],
    ["Een echt neuron in een AI leert zijn gewichten zelf.","A real neuron in an AI learns its weights by itself."],
  ],
});
