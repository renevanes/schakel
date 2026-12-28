import { bouwles } from '../../bouwles.ts';
import { LED, PWR, R, W } from '../../../core.ts';
import { HELP_POWER, POWER, VOEDING, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-3 en opgeslagen voortgang hangen eraan. */
  id: 3,
  nl: {
    chapter: 1, title: 'Je eerste lampje', tech: 'De stroomkring',
    goal: 'Laat een lampje branden op je eigen prikbord.',
    tryText: 'De zaklamp brandt al. Kies Bekijk ook het prikbord om de stroomkring te volgen: van plus, door het lampje, terug naar min.',
    predict: { q: 'Wat gebeurt er als je het zwarte draadje lostrekt?', opts: ['Het lampje gaat feller branden', 'Het lampje gaat uit', 'Er verandert niets', "Hij gaat pas uit als je ook plus losmaakt"], a: 1, why: 'De stroom moet een rondje kunnen lopen. Is het rondje ergens open, dan stopt alles.' },
    steps: [
      { text: 'Pak de [[stroomrem van 220|r220]]. Steek één poot in de rode <b>plus-rij</b> en de andere in gat <b>a5</b>.', add: [R('L+:2', 'a5', 220)] },
      { text: 'Pak een [[lampje|led]]. Steek de <b>lange poot in c5</b> en de korte poot in <b>c6</b>.', add: [LED('c5', 'c6', 'red', 'D1')] },
      { text: 'Steek een draadje van <b>a6</b> naar de blauwe <b>min-rij</b>.', add: [W('a6', 'L-')] },
      { text: 'Sluit als laatste de voeding aan: rood op plus, zwart op min.', add: [PWR('L')] },
    ],
    inputs: [], logic: () => ({ D1: 1 }), say: () => 'Het rondje is compleet. Het lampje brandt.',
    help: [
      { q: 'Zit de lange poot van het lampje in rij 5 en de korte in rij 6?', fix: 'Draai het lampje om. Stroom kan er maar in één richting doorheen.' },
      { q: 'Zitten de stroomrem en de lange poot van het lampje allebei in rij 5?', fix: 'Zet ze in dezelfde rij. De gaatjes a tot en met e van één rij zitten onder het bord aan elkaar vast.' },
      voedingHulp,
    ],
    snap: 'Stroom loopt alleen als er een rondje is: van plus, door de stroomrem en het lampje, terug naar min. De stroomrem zorgt dat het lampje niet te veel krijgt.',
    names: ['kring', 'weerstand', 'led', 'breadboard'],
    deeper: [
      { level: 1, h: 'Waarom zit a5 vast aan c5?', p: 'In elke rij zijn de gaatjes a, b, c, d en e onder de plaat met een metalen strip verbonden. Alles wat je in rij 5 links steekt, zit dus aan elkaar.' },
      { level: 2, h: 'Reken het na', p: 'De voeding geeft 5 V. Over de rode LED staat ongeveer 2 V. Er blijft 3 V over voor de weerstand. Stroom = 3 V ÷ 220 Ω = 0,014 A, dat is 14 milliampère. Een LED kan 20 milliampère hebben, dus dit is veilig.' },
    ],
    challenge: 'Zet het lampje andersom en kijk wat er gebeurt. Zet het daarna weer goed.',
    coach: 'Zoek zelf de gaatjes. Vraag bij elke stap: waar gaat de stroom nu heen?',
    parts: [['bb', 1], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['a5', 'c5'], ['c6', 'L-']], diff: [['c5', 'c6'], ['L+', 'a5']] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je maakt het simpelste dat er bestaat: een lampje dat brandt. Het lijkt klein, maar elke computer begint hiermee: stroom die een rondje loopt.',
      happens: 'Zodra je de voeding aansluit, gaat het rode lampje aan en blijft het branden.',
      plan: ['Eerst de stroomrem, die het lampje beschermt.', 'Dan het lampje zelf.', 'Dan het draadje terug naar min.', 'Als laatste de voeding.'],
      learn: 'Stroom loopt alleen als er een rondje is, van plus terug naar min.',
    },
    steps: [
      ['De stroomrem (weerstand) knijpt de stroom af, zodat het lampje precies genoeg krijgt. Nu zit rij 5 via de stroomrem aan plus vast. Er loopt nog niets, want de weg terug naar min is er nog niet.', 'Zonder stroomrem krijgt het lampje veel te veel stroom. Het brandt heel fel en gaat snel stuk.'],
      ['Het lampje (LED) laat stroom maar in één richting door: van de lange poot naar de korte. Daarom zit de lange poot aan de kant van plus. De weg loopt nu van plus door de stroomrem en het lampje tot rij 6. Daar houdt hij nog op, dus het lampje is nog uit.', 'Zit het lampje andersom, dan gaat er geen stroom doorheen en blijft het uit. Stuk gaat het daar niet van.'],
      ['Dit draadje brengt de stroom terug naar min. Pas dan is het rondje compleet. Alles ligt klaar. Het lampje brandt nog niet, omdat er nog niets is dat de stroom duwt: dat doet de voeding in de volgende stap.', 'Zonder dit draadje loopt de weg dood bij het lampje. Er loopt geen stroom en het lampje blijft uit.'],
      VOEDING,
    ],
  },
  en: {
    title: 'Your first light', tech: 'The circuit',
    goal: 'Make a light glow on your own board.',
    tryText: 'The flashlight is already on. Choose Also see the breadboard to follow the circuit: from plus, through the light, back to minus.',
    snap: 'Current only runs when there is a loop: from plus, through the brake and the light, back to minus. The brake makes sure the light does not get too much.',
    challenge: 'Put the light in the other way round and see what happens. Then put it back.',
    coach: 'Find the holes yourself. Ask at every step: where does the current go now?',
    intro: {
      what: 'You make the simplest thing there is: a light that glows. It looks small, but every computer starts with this: current running in a loop.',
      happens: 'As soon as you connect the power supply, the red light comes on and stays on.',
      plan: ['First the brake, which protects the light.', 'Then the light itself.', 'Then the wire back to minus.', 'The power supply comes last.'],
      learn: 'Current only runs when there is a loop, from plus back to minus.',
    },
    predict: { q: 'What happens if you pull out the black wire?', opts: ['The light glows brighter', 'The light goes out', 'Nothing changes', "It only goes off once you disconnect plus too"], why: 'The current has to be able to run in a loop. If the loop is open anywhere, everything stops.' },
    steps: [
      ['Take the [[220 brake|r220]]. Put one leg in the red <b>plus row</b> and the other in hole <b>a5</b>.', 'The brake (resistor) squeezes the current, so the light gets just enough. Now row 5 is connected to plus through the brake. Nothing runs yet, because there is no way back to minus.', 'Without a brake the light gets far too much current. It glows very brightly and soon breaks.'],
      ['Take a [[light|led]]. Put the <b>long leg in c5</b> and the short leg in <b>c6</b>.', 'The light (LED) only lets current through in one direction: from the long leg to the short one. That is why the long leg is on the plus side. The path now runs from plus through the brake and the light to row 6. It still ends there, so the light is off.', 'If the light is the wrong way round, no current goes through and it stays off. That does not break it.'],
      ['Put a wire from <b>a6</b> to the blue <b>minus row</b>.', 'This wire takes the current back to minus. Only then is the loop complete. Everything is ready. The light is still off, because nothing pushes the current yet: the power supply does that in the next step.', 'Without this wire the path is a dead end at the light. No current runs and the light stays off.'],
      ['Connect the power supply last: red to plus, black to minus.', POWER[1], POWER[2]],
    ],
    say: () => 'The loop is complete. The light is on.',
    help: [
      ['Is the long leg of the light in row 5 and the short one in row 6?', 'Turn the light around. Current can only go through it in one direction.'],
      ['Are the brake and the long leg of the light both in row 5?', 'Put them in the same row. Holes a to e of one row are joined together under the board.'],
      HELP_POWER,
    ],
    deeper: [
      ['Why is a5 joined to c5?', 'In every row, holes a, b, c, d and e are connected by a metal strip under the plate. So everything you plug into row 5 on the left is joined together.'],
      ['Do the math', 'The power supply gives 5 V. About 2 V sits across the red LED. That leaves 3 V for the resistor. Current = 3 V ÷ 220 Ω = 0.014 A, which is 14 milliamps. An LED can take 20 milliamps, so this is safe.'],
    ],
  },
  kern: [
    ["Stroom loopt alleen als er een rondje is, van plus terug naar min.","Current only flows when there is a loop, from plus back to minus."],
    ["Een lampje (LED) heeft een goede kant: het lange pootje gaat naar plus.","A light (LED) has a right way round: the long leg goes to plus."],
    ["De stroomrem (weerstand) zorgt dat het lampje niet te veel stroom krijgt.","The brake (resistor) makes sure the light does not get too much current."],
  ],
});
