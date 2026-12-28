import { bouwles } from '../../bouwles.ts';
import { BTN, LED, NPN, PWR, R, W } from '../../../core.ts';
import { HELP_BUTTON, HELP_POWER, POWER, VOEDING, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-24 en opgeslagen voortgang hangen eraan. */
  id: 24,
  nl: {
    chapter: 6, title: 'De omkeerder', tech: 'De NOT-poort',
    goal: 'Bouw een lampje dat uitgaat als je drukt, en aangaat als je loslaat.',
    tryText: 'Denk aan het lampje in een koelkast: de dichte deur drukt een knopje in en het lampje gaat uit. Tik op Knop om de deur te sluiten. Tik nog eens: de deur gaat open en het lampje gaat aan.',
    predict: { q: 'Wat doet het lampje als je de knop loslaat?', opts: ['Het gaat aan', 'Het gaat uit', 'Het blijft uit', "Het lampje wacht op een tik voordat het aan gaat"], a: 0, why: 'De omkeerder doet het omgekeerde van de knop: knop los betekent lampje aan.', set: { S: false } },
    steps: [
      { text: 'Steek het [[stroomdeurtje|transistor]] in <b>c9, c10 en c11</b>, met de <b>platte kant naar links</b>. Draadje van <b>a11</b> naar de <b>min-rij</b>.', add: [NPN('c', 9), W('a11', 'L-')] },
      { text: '[[Stroomrem van 1k|r1k]] van de <b>plus-rij</b> naar <b>a9</b>. Lampje met de lange poot in <b>b9</b> en de korte in <b>b7</b>. Draadje van <b>a7</b> naar de <b>min-rij</b>.', add: [R('L+', 'a9', 1000), LED('b9', 'b7', 'yellow', 'D1'), W('a7', 'L-')] },
      { text: 'Draadje van de <b>plus-rij</b> naar <b>a3</b>, en de [[knop|schakelaar]] in <b>e3, f3, e5 en f5</b>.', add: [W('L+', 'a3'), BTN(3, 'S')] },
      { text: '[[Stroomrem van 10k|r10k]] van <b>b5</b> naar <b>b10</b>.', add: [R('b5', 'b10', 10000)] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min.', add: [PWR('L')] },
    ],
    inputs: [{ id: 'S', label: 'Knop', kind: 'press' }],
    logic: (s) => ({ D1: s.S ? 0 : 1 }),
    say: (s) => (s.S ? 'Knop ingedrukt: het deurtje staat open en het lampje is uit.' : 'Knop los: het deurtje is dicht en het lampje brandt.'),
    help: [
      { q: 'Wijst de platte kant van het stroomdeurtje naar links?', fix: 'Draai het om. Andersom zitten de pootjes verwisseld.' },
      { q: 'Zit het lampje naast het stroomdeurtje: lange poot in b9, korte in b7, en een draadje van a7 naar min?', fix: 'Zet het lampje zo dat de lange poot in rij 9 zit, de rij van de bovenste poot van het deurtje.' },
      { q: 'Zit de knop over de middengleuf, met twee pootjes links en twee rechts?', fix: 'Trek de knop los, draai hem een kwartslag en druk hem opnieuw vast. Hij past maar op één manier goed.' },
      voedingHulp,
    ],
    snap: 'Is het deurtje dicht, dan gaat de stroom door het lampje. Druk je, dan gaat het deurtje open en neemt de stroom de makkelijke weg, langs het lampje. Zo wordt 1 een 0 en 0 een 1.',
    names: ['not', 'transistor', 'poort'],
    deeper: [
      { level: 1, h: 'Waar zit dit in?', p: 'In een chip is een EN-poort (AND) een NEN-poort (NAND) met een omkeerder erachter. In het blokje 74HC08 van het geheime slot zit dus achter elke poort zo’n omkeerder.' },
      { level: 2, h: 'Een ingang zonder knop', p: 'Druk je niet, dan hangt de stuurpoot nergens aan. Bij één stroomdeurtje is dat genoeg om dicht te blijven. In een chip zit altijd iets dat de ingang rustig houdt.' },
    ],
    challenge: 'Kun je met twee omkeerders achter elkaar weer een gewone schakelaar maken?',
    coach: 'Vraag: wat is het omgekeerde van aan? En van ingedrukt? Breng de regel zelf onder woorden voordat je gaat bouwen.',
    parts: [['bb', 1], ['npn', 1], ['btn', 1], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ links: [['b5', 'c10', 'res', 10000], ['L+', 'a9', 'res', 1000]] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je bouwt het kleinste stukje van een chip: een omkeerder. Hij maakt van ja nee, en van nee ja. In bijna elk blokje zitten er veel van.',
      happens: 'Het lampje brandt als je niets doet. Druk je op de knop, dan gaat het uit.',
      plan: ['Het stroomdeurtje en zijn weg naar min.', 'Het lampje naast het deurtje, met een stroomrem.', 'De knop die het deurtje straks bedient.', 'Een grote stroomrem naar de stuurpoot, en de voeding.'],
      learn: 'Met één stroomdeurtje maak je een schakeling die het omgekeerde doet van de knop.',
    },
    steps: [
      ['Het stroomdeurtje (transistor) is de schakelaar die het lampje straks uitzet. Een klein stroompje op de middelste poot zet hem open. Wat het lampje daarvan merkt, zie je in de volgende stappen.', 'Zonder deurtje kan de knop het lampje niet uitzetten.'],
      ['Het lampje (LED) zit naast het deurtje, niet erachter. Staat het deurtje dicht, dan gaat de stroom door het lampje. Gaat het deurtje open, dan is de weg langs het deurtje makkelijker. De stroom slaat het lampje dan over en het gaat uit.', 'Zonder de stroomrem (weerstand) krijgt het lampje te veel stroom zodra het brandt.'],
      ['De knop (schakelaar) geeft straks een klein stroompje naar het deurtje. Drukken zet het deurtje dus open, en dan gaat het lampje juist uit. Laat je los, dan gaat het weer aan.', 'Zonder knop blijft het deurtje dicht en brandt het lampje altijd.'],
      ['Deze grote stroomrem (weerstand) maakt van de stroom uit de knop een klein stuurstroompje. Daarmee is je omkeerder klaar: 1 erin geeft 0 eruit, en andersom. Dit is de kleinste poort die er is, de NIET-poort (NOT).', 'Zonder deze stroomrem krijgt de stuurpoot te veel stroom en gaat het deurtje stuk.'],
      VOEDING,
    ],
  },
  en: {
    title: 'The inverter', tech: 'The NOT gate',
    goal: 'Build a light that goes out when you press, and comes on when you let go.',
    tryText: 'Think of the light in a fridge: the closed door presses a little button and the light goes out. Tap Button to close the door. Tap again: the door opens and the light comes on.',
    snap: 'When the valve is closed, the current goes through the light. Press, and the valve opens: the current takes the easy path, past the light. So 1 becomes 0 and 0 becomes 1.',
    challenge: 'Can you make an ordinary switch again with two inverters in a row?',
    coach: 'Ask: what is the opposite of on? And of pressed? Put the rule into words yourself before you start building.',
    intro: {
      what: 'You build the smallest piece of a chip: an inverter. It turns yes into no, and no into yes. Almost every block has lots of them.',
      happens: 'The light is on when you do nothing. When you press the button, it goes out.',
      plan: ['The valve and its path to minus.', 'The light beside the valve, with a brake.', 'The button that will work the valve.', 'A big brake to the control leg, and the power supply.'],
      learn: 'With one valve you make a circuit that does the opposite of the button.',
    },
    predict: { q: 'What does the light do when you let go of the button?', opts: ['It comes on', 'It goes out', 'It stays off', "The light waits for a tick before it comes on"], why: 'The inverter does the opposite of the button: button released means light on.' },
    steps: [
      ['Put the [[valve|transistor]] in <b>c9, c10 and c11</b>, with the <b>flat side to the left</b>. A wire from <b>a11</b> to the <b>minus row</b>.', 'The valve (transistor) is the switch that will turn the light off. A small current on the middle leg opens it. What the light notices of that, you see in the next steps.', 'Without a valve the button cannot turn the light off.'],
      ['[[1k brake|r1k]] from the <b>plus row</b> to <b>a9</b>. The light goes with the long leg in <b>b9</b> and the short one in <b>b7</b>. A wire from <b>a7</b> to the <b>minus row</b>.', 'The light (LED) sits beside the valve, not after it. When the valve is closed, the current goes through the light. When the valve opens, the path along the valve is easier. The current then skips the light and it goes out.', 'Without the brake (resistor) the light gets too much current as soon as it is on.'],
      ['A wire from the <b>plus row</b> to <b>a3</b>, and the [[button|schakelaar]] in <b>e3, f3, e5 and f5</b>.', 'The button (switch) will give a small current to the valve. So pressing opens the valve, and that makes the light go off. Let go and it comes back on.', 'Without a button the valve stays closed and the light is always on.'],
      ['[[10k brake|r10k]] from <b>b5</b> to <b>b10</b>.', 'This big brake (resistor) turns the current from the button into a small control current. That completes your inverter: 1 in gives 0 out, and the other way round. This is the smallest gate there is, the NOT gate.', 'Without this brake the control leg gets too much current and the valve breaks.'],
      POWER,
    ],
    inputs: { S: ['Button'] },
    say: (s) => (s.S ? 'Button pressed: the valve is open and the light is off.' : 'Button released: the valve is closed and the light is on.'),
    help: [
      ['Does the flat side of the valve point to the left?', 'Turn it around. The other way round, the legs are swapped.'],
      ['Is the light beside the valve: long leg in b9, short in b7, and a wire from a7 to minus?', 'Put the light so the long leg is in row 9, the row of the top leg of the valve.'],
      HELP_BUTTON,
      HELP_POWER,
    ],
    deeper: [
      ['Where is this used?', 'In a chip, an AND gate is a NAND gate with an inverter after it. So in the 74HC08 block of the secret lock, there is an inverter like this after every gate.'],
      ['An input without a button', 'When you are not pressing, the control leg is not connected to anything. With a single valve that is enough to stay closed. A chip always has something that keeps the input calm.'],
    ],
  },
  kern: [
    ["Een omkeerder doet het omgekeerde van zijn ingang: NIET (NOT).","An inverter does the opposite of its input: NOT."],
    ["Druk je, dan gaat het stroomdeurtje open en neemt de stroom de makkelijke weg langs het lampje.","When you press, the valve opens and current takes the easy path around the light."],
    ["Met één stroomdeurtje maak je zo een lampje dat uitgaat als je drukt.","With one valve you make a light that goes off when you press."],
  ],
});
