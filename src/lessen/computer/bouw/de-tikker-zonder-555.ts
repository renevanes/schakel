import { bouwles } from '../../bouwles.ts';
import { CAP, CHIP, LED, PWR, R, W } from '../../../core.ts';
import { HELP_POWER, POWER, VOEDING, bit, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-62 en opgeslagen voortgang hangen eraan. */
  id: 62,
  nl: {
    chapter: 6, title: 'De tikker zonder 555', tech: 'Een klok uit één omkeerder met drempel, een emmertje en een stroomrem',
    goal: 'Maak een tikker zonder NE555: een omkeerder met drempel die steeds omklapt terwijl een emmertje vol- en leegloopt.',
    tryText: 'Kijk naar het lampje: het knippert vanzelf, net als bij De tikker. Alleen zit er nu geen NE555 in, maar één omkeerder uit de 74HC14.',
    predict: { q: 'Je vervangt de stroomrem van 10k door een van 100k. Wat doet het lampje?', opts: ['Het knippert veel langzamer', 'Het knippert veel sneller', 'Het blijft aan', "Het knippert in hetzelfde tempo"], a: 0, why: 'Door een grotere stroomrem loopt het emmertje langzamer vol en leeg. Elke tik duurt dan langer, ongeveer tien keer zo lang.' },
    steps: [
      { text: 'Druk het [[blokje|chip]] <b>74HC14</b> over de middengleuf met pootje 1 in <b>e10</b>. Inkeping naar rij 1. Je gebruikt één van de zes omkeerders.', add: [CHIP('74HC14', 10, 'U1')] },
      { text: 'Stroom: verbind onderaan de twee <b>plus-rijen</b> en de twee <b>min-rijen</b>. Draadje van rechts plus naar <b>j10</b> en van <b>a16</b> naar de <b>min-rij</b>. De andere vijf omkeerders gaan naar min: draadjes van <b>a12</b> en <b>a14</b> naar de <b>min-rij</b> links, en van <b>j11</b>, <b>j13</b> en <b>j15</b> naar de <b>min-rij</b> rechts.', add: [W('L+:30', 'R+:30'), W('L-:29', 'R-:29'), W('R+', 'j10'), W('a16', 'L-'), W('a12', 'L-', 'black'), W('a14', 'L-', 'black'), W('j11', 'R-', 'black'), W('j13', 'R-', 'black'), W('j15', 'R-', 'black')] },
      { text: 'Het [[emmertje|condensator]] van 100 op de ingang: <b>lange poot in a10</b>, korte poot in de <b>min-rij</b>. De lichte streep wijst naar min.', add: [CAP('a10', 'L-', 100)] },
      { text: 'Het geheim: een [[stroomrem van 10k|r10k]] van de uitgang terug naar de ingang, van <b>c11</b> naar <b>c10</b>.', add: [R('c11', 'c10', 10000)] },
      { text: '[[Stroomrem van 1k|r1k]] van <b>b11</b> naar <b>b18</b>. Lampje met de lange poot in <b>a18</b> en de korte in de <b>min-rij</b>.', add: [R('b11', 'b18', 1000), LED('a18', 'L-', 'green', 'D1')] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min.', add: [PWR('L')] },
    ],
    inputs: [{ id: 'tick', label: 'Tik', kind: 'clock' }],
    logic: (s) => ({ D1: bit(s.tick) }),
    say: () => 'Tik, tak. Het emmertje loopt vol en leeg, en de omkeerder klapt telkens om.',
    expect: 'Het lampje knippert vanzelf, ongeveer één keer per seconde.',
    help: [
      { q: 'Zit de lange poot van het emmertje in a10 en wijst de streep naar de min-rij?', fix: 'Haal de voeding los en draai het emmertje om.' },
      { q: 'Loopt de stroomrem van 10k van c11 terug naar c10?', fix: 'Zonder die stroomrem loopt het emmertje nooit vol of leeg en blijft het lampje aan.' },
      { q: 'Staan de andere vijf omkeerders met hun ingang op min?', fix: 'Een losse ingang vangt storing op, en dan doen de andere omkeerders vreemde dingen.' },
      voedingHulp,
    ],
    snap: 'Is de ingang laag, dan is de uitgang hoog en loopt het emmertje via de stroomrem vol. Is het vol genoeg, dan klapt de omkeerder om: de uitgang wordt laag en het emmertje loopt leeg. Is het leeg genoeg, dan klapt hij terug. De drempel zorgt dat hij niet twijfelt. De NE555 werkt net zo, met twee vergelijkers als drempels en een geheugenvakje.',
    names: ['condensator', 'klok', 'not'],
    deeper: [
      { level: 1, h: 'Twee drempels', p: 'De 74HC14 klapt bij het vollopen om bij ongeveer drie vijfde van de spanning, en bij het leeglopen pas bij twee vijfde. Daartussen doet hij niets. Zonder dat verschil zou hij heel snel heen en weer trillen.' },
      { level: 2, h: 'Zo doet de NE555 het', p: 'De NE555 kijkt met twee vergelijkers of het emmertje twee derde of een derde vol is. Een geheugenvakje (latch) onthoudt of hij moet vullen of legen. Dat is hetzelfde idee als jouw omkeerder met drempel.' },
      { level: 2, h: 'Op het scherm', p: 'Schakel rekent het vol- en leeglopen niet stap voor stap na. Het scherm laat de tik zien zoals bij De tikker. Op het echte bord bepalen de stroomrem en het emmertje het tempo.' },
    ],
    challenge: 'Leg De tikker met de NE555 ernaast als je die nog hebt. Welke van de twee heeft minder onderdelen nodig?',
    coach: 'Vergelijk het met een wip: aan de ene kant loopt een emmer vol tot hij omslaat, dan loopt hij leeg tot hij terugslaat.',
    parts: [['bb', 1], ['c14', 1], ['cap', 1], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['L+', 'R+'], ['L-', 'R-'], ['a10', 'e10'], ['b11', 'e11']], links: [['c11', 'c10', 'res', 10000], ['a10', 'L-', 'cap', 100]] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je maakt een tikker zonder NE555. Eén omkeerder met drempel uit de 74HC14, een emmertje en een stroomrem zijn genoeg.',
      happens: 'Het lampje knippert vanzelf, terwijl het emmertje steeds vol- en leegloopt.',
      plan: ['Eén blokje 74HC14 met stroom, ongebruikte omkeerders vast.', 'Het emmertje op de ingang.', 'Een stroomrem van de uitgang terug naar de ingang.', 'Het lampje op de uitgang.', 'De voeding als laatste.'],
      learn: 'Een klok is iets dat zichzelf steeds omzet. Een emmertje en een drempel bepalen het tempo.',
    },
    steps: [
      ['De 74HC14 heeft zes omkeerders (NIET) met een drempel. Je hebt er één nodig. Door die drempel klapt hij pas om als de spanning duidelijk hoog of laag is. Bij twijfel blijft hij staan waar hij stond.', 'Zonder omkeerder klapt er niets om.'],
      ['Het blokje heeft stroom nodig. De omkeerders die je niet gebruikt mogen niet loshangen. De ene die overblijft, gaat straks vanzelf heen en weer. Een knop komt er niet aan te pas. Het begint zodra er stroom is.', 'Een losse ingang vangt storing op.'],
      ['Het emmertje (condensator) op de ingang loopt langzaam vol en leeg. Dat bepaalt hoe lang een tik duurt. Is het vol genoeg, dan klapt de uitgang naar 0. Is het bijna leeg, dan klapt hij terug naar 1.', 'Zonder emmertje klapt de omkeerder zo snel om dat je niets ziet knipperen.'],
      ['De stroomrem (weerstand) van uitgang naar ingang vult en leegt het emmertje, steeds de andere kant op. Zo jaagt de omkeerder zichzelf op: elke keer dat hij omklapt, begint hij alweer aan de weg terug.', 'Zonder deze stroomrem gebeurt er niets met het emmertje en staat de tikker stil.'],
      ['Het lampje (LED) op de uitgang laat de tik zien. Knippert het, dan werkt je tikker met één omkeerder, één stroomrem en één emmertje. Zo eenvoudig kan een klok zijn.', 'Zonder lampje zie je de tik niet.'],
      VOEDING,
    ],
  },
  en: {
    title: 'The ticker without a 555', tech: 'A clock from one inverter with a threshold, a bucket and a brake',
    goal: 'Make a ticker without an NE555: an inverter with a threshold that keeps flipping while a bucket fills and empties.',
    tryText: 'Look at the light: it blinks by itself, just like in The ticker. Only now there is no NE555 inside, but one inverter from the 74HC14.',
    snap: 'When the input is low, the output is high and the bucket fills through the brake. When it is full enough, the inverter flips: the output goes low and the bucket empties. When it is empty enough, it flips back. The threshold makes sure it never hesitates. The NE555 works the same way, with two comparators as thresholds and a memory box.',
    challenge: 'Put The ticker with the NE555 next to it if you still have it. Which of the two needs fewer parts?',
    coach: 'Compare it with a seesaw: on one side a bucket fills until it tips, then it empties until it tips back.',
    intro: {
      what: 'You make a ticker without an NE555. One inverter with a threshold from the 74HC14, a bucket and a brake are enough.',
      happens: 'The light blinks by itself, while the bucket keeps filling and emptying.',
      plan: ['One 74HC14 block with power, unused inverters tied.', 'The bucket on the input.', 'A brake from the output back to the input.', 'The light on the output.', 'The power supply last of all.'],
      learn: 'A clock is something that keeps switching itself. A bucket and a threshold set the pace.',
    },
    predict: { q: 'You replace the 10k brake with a 100k one. What does the light do?', opts: ['It blinks much more slowly', 'It blinks much faster', 'It stays on', "It blinks at the same speed"], why: 'Through a bigger brake the bucket fills and empties more slowly. Each tick then takes longer, about ten times as long.' },
    steps: [
      ['Press the [[block|chip]] <b>74HC14</b> across the centre gap with leg 1 in <b>e10</b>. Notch toward row 1. You use one of the six inverters.', 'The 74HC14 has six inverters (NOT) with a threshold. You need one. Because of that threshold it only flips when the voltage is clearly high or low. When in doubt it stays as it was.', 'Without an inverter nothing flips.'],
      ['Power: at the bottom, connect the two <b>plus rows</b> and the two <b>minus rows</b>. A wire from plus on the right to <b>j10</b> and from <b>a16</b> to the <b>minus row</b>. The other five inverters go to minus: wires from <b>a12</b> and <b>a14</b> to the <b>minus row</b> on the left, and from <b>j11</b>, <b>j13</b> and <b>j15</b> to the <b>minus row</b> on the right.', 'The block needs power. The inverters you do not use must not dangle. The one that is left will go back and forth by itself. No button is needed for that. It starts as soon as there is power.', 'A loose input picks up noise.'],
      ['The 100 [[bucket|condensator]] on the input: <b>long leg in a10</b>, short leg in the <b>minus row</b>. The light stripe points to minus.', 'The bucket (capacitor) on the input slowly fills and empties. That sets how long a tick lasts. When it is full enough, the output flips to 0. When it is nearly empty, it flips back to 1.', 'Without a bucket the inverter flips so fast that you see no blinking.'],
      ['The secret: a [[10k brake|r10k]] from the output back to the input, from <b>c11</b> to <b>c10</b>.', 'The brake (resistor) from output to input fills and empties the bucket, each time the other way. That way the inverter keeps chasing itself: every time it flips, it already starts on the way back.', 'Without this brake nothing happens to the bucket and the ticker stands still.'],
      ['[[1k brake|r1k]] from <b>b11</b> to <b>b18</b>. A light with the long leg in <b>a18</b> and the short one in the <b>minus row</b>.', 'The light (LED) on the output shows the tick. If it blinks, your ticker works with one inverter, one brake and one bucket. That is how simple a clock can be.', 'Without a light you cannot see the tick.'],
      POWER,
    ],
    inputs: { tick: ['Tick'] },
    say: () => 'Tick, tock. The bucket fills and empties, and the inverter flips each time.',
    expect: 'The light blinks by itself, about once a second.',
    help: [
      ['Is the long leg of the bucket in a10, and does the stripe point to the minus row?', 'Disconnect the power and turn the bucket around.'],
      ['Does the 10k brake run from c11 back to c10?', 'Without that brake the bucket never fills or empties and the light stays on.'],
      ['Are the other five inverters tied with their input to minus?', 'A loose input picks up noise, and then the other inverters do strange things.'],
      HELP_POWER,
    ],
    deeper: [
      ['Two thresholds', 'When filling, the 74HC14 flips at about three fifths of the voltage, and when emptying only at two fifths. In between it does nothing. Without that difference it would shake back and forth very fast.'],
      ['How the NE555 does it', 'The NE555 uses two comparators to check whether the bucket is two thirds or one third full. A memory box (latch) remembers whether it should fill or empty. That is the same idea as your inverter with a threshold.'],
      ['On the screen', 'Schakel does not work out the filling and emptying step by step. The screen shows the tick as in The ticker. On the real board the brake and the bucket set the pace.'],
    ],
  },
  kern: [
    ["Een klok is iets dat zichzelf steeds omzet.","A clock is something that keeps switching itself over."],
    ["Een emmertje (condensator) en een stroomrem bepalen het tempo.","A bucket (capacitor) and a brake set the pace."],
    ["Een omkeerder met drempel klapt pas om bij een duidelijke spanning, zodat hij niet twijfelt.","An inverter with a threshold only flips at a clear voltage, so it does not hesitate."],
  ],
});
