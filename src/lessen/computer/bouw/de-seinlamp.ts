import { bouwles } from '../../bouwles.ts';
import { BTN, LED, PWR, R, W } from '../../../core.ts';
import { HELP_BUTTON, HELP_POWER, POWER, VOEDING, bit, knopHulp, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-4 en opgeslagen voortgang hangen eraan. */
  id: 4,
  nl: {
    chapter: 1, title: 'De seinlamp', tech: 'De schakelaar',
    goal: 'Maak een lamp waarmee je geheime berichten kunt seinen.',
    tryText: 'Tik op Knop om de seinlamp aan of uit te zetten. Op je eigen bord kun je seinen: kort indrukken is een punt, lang is een streep. Drie kort, drie lang, drie kort betekent SOS.',
    predict: { q: 'De knop zit midden in het rondje. Wat gebeurt er als je hem loslaat?', opts: ['Het lampje blijft nog even branden', 'Het lampje gaat meteen uit', 'Het lampje gaat knipperen', "Hij gaat pas uit als je de voeding uitzet"], a: 1, why: 'Loslaten opent het rondje. Zonder rondje loopt er geen stroom.', set: { S: false } },
    steps: [
      { text: 'Steek een draadje van de <b>plus-rij</b> naar <b>a3</b>.', add: [W('L+', 'a3')] },
      { text: 'Druk de [[knop|schakelaar]] over de middengleuf. De pootjes komen in <b>e3, f3, e5 en f5</b>.', add: [BTN(3, 'S')] },
      { text: 'Steek de [[stroomrem van 220|r220]] van <b>b5</b> naar <b>b9</b>.', add: [R('b5', 'b9', 220)] },
      { text: 'Steek het [[lampje|led]] met de <b>lange poot in a9</b> en de korte poot in de <b>min-rij</b> ernaast.', add: [LED('a9', 'L-', 'green', 'D1')] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min.', add: [PWR('L')] },
    ],
    inputs: [{ id: 'S', label: 'Knop', kind: 'press' }], logic: (s) => ({ D1: bit(s.S) }),
    say: (s) => (s.S ? 'Knop ingedrukt: het rondje is dicht en het lampje brandt.' : 'Knop los: het rondje is open.'),
    help: [
      knopHulp,
      { q: 'Loopt er een draadje van de plus-rij naar a3?', fix: 'Zonder dit draadje komt er geen stroom bij de knop.' },
      { q: 'Zit de lange poot van het lampje in a9 en de korte in de min-rij?', fix: 'Draai het lampje om.' },
      voedingHulp,
    ],
    snap: 'De knop is een bruggetje in het rondje. Druk je, dan loopt de stroom. Laat je los, dan stopt hij. Een computer noemt dicht 1 en open 0.',
    names: ['schakelaar', 'bit'],
    deeper: [
      { level: 1, h: 'Hier begint de computer', p: 'Aan of uit, 1 of 0. Meer kent een computer niet. Alles wat je telefoon doet, is opgebouwd uit miljarden schakelaars die heel snel aan en uit gaan.' },
      { level: 2, h: 'Vier pootjes, twee kanten', p: 'Bij deze knop zijn de pootjes tegenover elkaar (e3 en f3) altijd verbonden. Drukken verbindt rij 3 met rij 5. Twijfel je? Gebruik twee pootjes die schuin tegenover elkaar zitten; dat werkt altijd.' },
    ],
    challenge: 'Sein je naam in morse naar iemand aan de andere kant van de kamer.',
    coach: 'Zoek samen het morse-alfabet op. Het seinen maakt de les leuk; het begrip open en dicht is wat blijft hangen.',
    parts: [['bb', 1], ['btn', 1], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['L+', 'a3'], ['b9', 'a9']], diff: [['a3', 'b5'], ['L+', 'L-']] }, { p: ['S'], same: [['a3', 'b5']], diff: [['L+', 'L-']] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je maakt een lamp met een knop, zoals een zaklamp of een deurbel. Met kort en lang drukken kun je berichten seinen in morse. Voor een computer is dit het begin van alles: iets dat aan of uit kan.',
      happens: 'Druk je op de knop, dan brandt het groene lampje. Laat je los, dan gaat het meteen uit.',
      plan: ['Stroom naar de knop brengen.', 'De knop plaatsen.', 'De stroomrem en het lampje erachter.', 'De voeding als laatste.'],
      learn: 'Een schakelaar opent en sluit het rondje. Dicht is 1, open is 0.',
    },
    steps: [
      ['Dit draadje brengt stroom van de plus-rij naar de knop. Vanaf nu staat er straks altijd stroom klaar aan de linkerkant van de knop. Hij wacht daar tot jij drukt.', 'Zonder dit draadje komt er nooit stroom bij de knop, hoe hard je ook drukt.'],
      ['De knop (schakelaar) is een bruggetje dat dicht is zolang je drukt. Hij zit over de gleuf, want links en rechts zitten daar niet vast. Druk je straks, dan kan de stroom oversteken. Laat je los, dan is het bruggetje weer open en stopt alles.', 'Zonder knop is het rondje altijd open. Steek je er een draadje voor in de plaats, dan brandt het lampje altijd en kun je niet seinen.'],
      ['De stroomrem (weerstand) beschermt het lampje, net als bij Je eerste lampje. Hij zit hier ná de knop, en dat mag gewoon. In een kring remt hij alles, waar hij ook zit.', 'Zonder stroomrem gaat het lampje stuk bij de eerste druk op de knop.'],
      ['Het lampje (LED) laat zien of er stroom loopt. De korte poot gaat rechtstreeks de min-rij in; dat scheelt een draadje. Het rondje is klaar, op de knop na. Straks gaat het lampje aan en uit in het ritme van je vinger: zo kun je seinen.', 'Zonder lampje zie je niet of het rondje dicht is. Zit het andersom, dan blijft het uit.'],
      VOEDING,
    ],
  },
  en: {
    title: 'The signal lamp', tech: 'The switch',
    goal: 'Make a lamp you can use to send secret messages.',
    tryText: 'Tap Button to turn the signal lamp on or off. On your own board you can send signals: a short press is a dot, a long press is a dash. Three short, three long, three short means SOS.',
    snap: 'The button is a little bridge in the loop. Press it and the current runs. Let go and it stops. A computer calls closed 1 and open 0.',
    challenge: 'Signal your name in Morse code to someone on the other side of the room.',
    coach: 'Look up the Morse alphabet together. The signalling makes the lesson fun; the idea of open and closed is what sticks.',
    intro: {
      what: 'You make a lamp with a button, like a flashlight or a doorbell. With short and long presses you can send messages in Morse code. For a computer this is where everything starts: something that can be on or off.',
      happens: 'When you press the button, the green light is on. When you let go, it goes out right away.',
      plan: ['Bring current to the button.', 'Place the button.', 'The brake and the light after it.', 'The power supply last.'],
      learn: 'A switch opens and closes the loop. Closed is 1, open is 0.',
    },
    predict: { q: 'The button sits in the middle of the loop. What happens when you let go of it?', opts: ['The light stays on for a moment', 'The light goes out right away', 'The light starts blinking', "It only goes off when you switch off the power supply"], why: 'Letting go opens the loop. Without a loop no current runs.' },
    steps: [
      ['Put a wire from the <b>plus row</b> to <b>a3</b>.', 'This wire brings current from the plus row to the button. From now on there will always be current waiting on the left side of the button. It stays there until you press.', 'Without this wire no current ever reaches the button, however hard you press.'],
      ['Press the [[button|schakelaar]] across the centre gap. The legs go in <b>e3, f3, e5 and f5</b>.', 'The button (switch) is a bridge that is closed while you press. It sits across the gap, because left and right are not joined there. When you press, the current can cross. When you let go, the bridge is open again and everything stops.', 'Without a button the loop is always open. If you put a wire there instead, the light is always on and you cannot signal.'],
      ['Put the [[220 brake|r220]] from <b>b5</b> to <b>b9</b>.', 'The brake (resistor) protects the light, just like in Your first light. Here it comes after the button, and that is fine. In a loop it slows everything, wherever it sits.', 'Without a brake the light breaks the first time you press the button.'],
      ['Put the [[light|led]] with the <b>long leg in a9</b> and the short leg in the <b>minus row</b> next to it.', 'The light (LED) shows whether current is running. The short leg goes straight into the minus row; that saves a wire. The loop is complete, except for the button. Soon the light will follow the rhythm of your finger: that is how you signal.', 'Without a light you cannot see whether the loop is closed. If it is the wrong way round, it stays off.'],
      POWER,
    ],
    inputs: { S: ['Button'] },
    say: (s) => (s.S ? 'Button pressed: the loop is closed and the light is on.' : 'Button released: the loop is open.'),
    help: [
      HELP_BUTTON,
      ['Is there a wire from the plus row to a3?', 'Without this wire no current reaches the button.'],
      ['Is the long leg of the light in a9 and the short one in the minus row?', 'Turn the light around.'],
      HELP_POWER,
    ],
    deeper: [
      ['This is where the computer begins', 'On or off, 1 or 0. That is all a computer knows. Everything your phone does is built from billions of switches turning on and off very quickly.'],
      ['Four legs, two sides', 'On this button, the legs opposite each other (e3 and f3) are always connected. Pressing connects row 3 to row 5. Not sure? Use two legs that are diagonally opposite; that always works.'],
    ],
  },
  kern: [
    ["Een knop (schakelaar) is een bruggetje dat het rondje opent of sluit.","A button (switch) is a little bridge that opens or closes the loop."],
    ["Dicht betekent stroom en heet 1; open betekent geen stroom en heet 0.","Closed means current and is called 1; open means no current and is called 0."],
    ["Met aan en uit kun je al berichten versturen, zoals met morse.","With on and off you can already send messages, as with Morse code."],
  ],
});
