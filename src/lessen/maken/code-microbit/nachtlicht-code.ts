import { codeles } from '../../codeles.ts';
import { P, img } from './hulp.ts';
import { litCount } from '../../../code-core.ts';

export default codeles({
  slug: 'nachtlicht-code', hoofdstuk: 'sensoren',
  titel: ['Het slimme nachtlampje', 'The smart night light'],
  doel: ['Alle lichtjes gaan aan als het donker is, en uit als het licht is.', 'All lights switch on when it is dark, and off when it is light.'],
  wat: ['Weet je nog het nachtlampje uit Computer bouwen? Toen deed een lichtsensor met een stroomdeurtje het werk. Nu doet een programma het, met een als-dan-blok.', 'Remember the night light from Build a computer? Then a light sensor with a valve did the work. Now a program does it, with an if-then block.'],
  leer: ['Met Als kiest het programma zelf wat het doet, afhankelijk van een meting.', 'With If the program chooses for itself what to do, depending on a measurement.'],
  stappen: [
    { text: ['Zet in Steeds het blok Als … anders.', 'Put the block If … else in Forever.'], why: ['Als is een vraag met een ja of nee als antwoord. Bij ja doet het bordje het eerste rijtje, bij nee het tweede. Er wordt altijd precies één van de twee rijtjes uitgevoerd. In Steeds stelt het bordje de vraag telkens opnieuw.', 'If is a question with yes or no as the answer. On yes the board does the first list, on no the second. Exactly one of the two lists is always carried out. In Forever the board keeps asking the question again.'] },
    { text: ['Maak de vraag: Sensor licht < 50.', 'Make the question: Sensor light < 50.'], why: ['Het lichtniveau gaat van 0 (donker) tot 255 (fel). Onder de 50 noemen we het donker. Zo’n grens heet een drempel. Vind je het lampje te laat aangaan, kies dan een hoger getal.', 'The light level goes from 0 (dark) to 255 (bright). Below 50 we call it dark. A limit like this is called a threshold. If you think the light comes on too late, choose a higher number.'] },
    { text: ['Zet bij Dan het blok Toon plaatje Alles aan, en bij Anders het blok Wis scherm.', 'Put Show picture All on under Then, and Clear screen under Else.'], why: ['Zo gaat het licht aan in het donker en uit in het licht. Schuif aan de lichtsensor om het te proberen. Het bordje kijkt steeds opnieuw, dus je hoeft zelf niets te doen. Zonder Anders zou het licht nooit meer uitgaan.', 'That way the light switches on in the dark and off in the light. Move the light slider to try it. The board keeps looking, so you do not have to do anything yourself. Without Else the light would never go off again.'] },
  ],
  snap: ['Je programma stelt steeds een vraag: is het donker? Het antwoord kiest wat er gebeurt. Dat is precies wat je poortwachters in Computer bouwen deden, maar nu in een programma dat je zo kunt veranderen.', 'Your program keeps asking a question: is it dark? The answer decides what happens. That is exactly what your gatekeepers did in Build a computer, but now in a program you can change in a moment.'],
  uitdaging: ['Maak het lampje alleen half aan als het schemert: tussen 50 en 120. Hoeveel als-blokken heb je nodig?', 'Make the lamp only half on at dusk: between 50 and 120. How many if blocks do you need?'],
  echt: ['Houd je hand boven het scherm: alle lichtjes gaan aan. Haal je hand weg: ze gaan uit.', 'Hold your hand over the screen: all lights switch on. Take your hand away: they switch off.'],
  niveaus: {
    bouwer: { learn: ['Voorwaardelijke opdrachten (if/else) met een vergelijking als voorwaarde.', 'Conditional statements (if/else) with a comparison as the condition.'], snap: ['display.read_light_level() gebruikt de LED’s zelf als lichtsensor: een LED geeft een klein stroompje af als er licht op valt. De vergelijking licht < 50 is waar of onwaar, 1 of 0.', 'display.read_light_level() uses the LEDs themselves as a light sensor: an LED gives off a tiny current when light falls on it. The comparison light < 50 is true or false, 1 or 0.'] },
    maker: { learn: ['Drempelwaarde en het nut van hysterese om klapperen te voorkomen.', 'A threshold and the use of hysteresis to prevent chattering.'], snap: ['Met één drempel kan de uitgang rond 50 snel aan en uit klapperen. Gebruik twee drempels (bijvoorbeeld aan onder 40, uit boven 60) en onthoud de toestand: dat is hysterese, zoals een Schmitt-trigger als de 74HC14 in hardware doet.', 'With one threshold the output can chatter on and off around 50. Use two thresholds (for example on below 40, off above 60) and remember the state: that is hysteresis, as a Schmitt trigger like the 74HC14 does in hardware.'] },
  },
  invoer: ['licht'],
  oplossing: P({ steeds: [{ k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: 'licht' }, b: { k: 'getal', v: 50 } }, dan: [img('alles')], anders: [{ k: 'wis' }] }] }),
  controle: (fresh) => {
    const r = fresh();
    r.set('licht', 200); r.advance(500);
    if (litCount(r.board.leds) !== 0) return ['In fel licht (200) zijn er nog lichtjes aan. Zet Wis scherm bij Anders.', 'In bright light (200) some lights are still on. Put Clear screen under Else.'];
    r.set('licht', 10); r.advance(500);
    if (litCount(r.board.leds) !== 25) return ['In het donker (10) gaan niet alle lichtjes aan. Is de vraag Sensor licht < 50, met Alles aan bij Dan?', 'In the dark (10) not all lights switch on. Is the question Sensor light < 50, with All on under Then?'];
    r.set('licht', 200); r.advance(500);
    return litCount(r.board.leds) === 0 ? null : ['Als het weer licht wordt, blijven de lichtjes aan. Staat het als-blok in Steeds, zodat het bordje blijft meten?', 'When it gets light again, the lights stay on. Is the if block in Forever, so the board keeps measuring?'];
  },
  kern: [
    ["Met Als kiest het programma zelf wat het doet, afhankelijk van een meting.","With If the program chooses for itself what to do, depending on a measurement."],
    ["De lichtsensor geeft een getal: hoe lager, hoe donkerder.","The light sensor gives a number: the lower, the darker."],
    ["Een grens bepaalt waar het programma omslaat van aan naar uit.","A limit decides where the program switches from on to off."],
  ],
});
