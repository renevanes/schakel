import { codeles } from '../../codeles.ts';
import { KIT_SERVO, P, lv } from './hulp.ts';
import { isImage } from '../../../code-core.ts';

export default codeles({
  slug: 'slagboom', hoofdstuk: 'schakelen', kit: KIT_SERVO, invoer: ['A', 'B'],
  titel: ['De slagboom', 'The barrier'],
  doel: ['Laat een servo een slagboom openen met knop A en sluiten met knop B.', 'Make a servo open a barrier with button A and close it with button B.'],
  wat: ['Een servo is een motortje dat naar een hoek draait en daar blijft staan, van 0 tot 180 graden. Plak er een ijsstokje op en je hebt een slagboom. Een SG90 is gemaakt voor 4,8 tot 6 volt; op de 3 volt van de micro:bit tilt hij een licht ijsstokje meestal wel op. Trilt hij of blijft hij hangen, geef hem dan stroom uit drie AA-batterijen en verbind hun min met de min van de micro:bit.', 'A servo is a little motor that turns to an angle and stays there, from 0 to 180 degrees. Stick a lolly stick on it and you have a barrier. An SG90 is made for 4.8 to 6 volts; on the 3 volts of the micro:bit it can usually lift a light lolly stick. If it shakes or gets stuck, power it from three AA batteries and connect their minus to the minus of the micro:bit.'],
  leer: ['Een servo krijg je naar een precieze hoek met één blok.', 'You get a servo to an exact angle with one block.'],
  stappen: [
    { text: ['Zet in Bij start: Draai servo op aansluiting 2 naar 0 graden.', 'Put in On start: Turn servo on pin 2 to 0 degrees.'], why: ['Bij het begin is de slagboom dicht. Een servo is een motor die naar een hoek draait en daar blijft staan. Zonder dit begin weet je niet hoe hij staat.', 'At the start the barrier is closed. A servo is a motor that turns to an angle and stays there. Without this start you do not know how it is set.'] },
    { text: ['Zet in Bij knop A: Draai servo naar 90 graden, en Toon plaatje Ja.', 'Put in On button A: Turn servo to 90 degrees, and Show picture Yes.'], why: ['90 graden is rechtop: de weg is vrij. Het plaatje vertelt de bestuurder hetzelfde als de boom. Zo weet iemand die alleen het bordje ziet ook dat hij mag rijden.', '90 degrees is upright: the road is clear. The picture tells the driver the same as the barrier. That way someone who only sees the board also knows they may go.'] },
    { text: ['Zet in Bij knop B: Draai servo naar 0 graden, en Toon plaatje Nee.', 'Put in On button B: Turn servo to 0 degrees, and Show picture No.'], why: ['Terug naar dicht. De boom blijft dicht tot je weer op A drukt. Elke knop heeft hier één vaste betekenis: A is open, B is dicht. Zo weet je altijd wat er gaat gebeuren.', 'Back to closed. The barrier stays closed until you press A again. Each button has one fixed meaning here: A is open, B is closed. That way you always know what will happen.'] },
  ],
  snap: ['De servo heeft binnenin een motor, tandwielen en een draaiknop die meet hoe ver hij staat. Het bordje stuurt een korte puls: hoe langer de puls, hoe groter de hoek. De servo draait tot zijn eigen meting klopt met de puls.', 'Inside the servo are a motor, gears and a knob that measures how far it has turned. The board sends a short pulse: the longer the pulse, the bigger the angle. The servo turns until its own measurement matches the pulse.'],
  uitdaging: ['Laat de slagboom na drie seconden vanzelf weer dichtgaan.', 'Make the barrier close again by itself after three seconds.'],
  echt: ['Druk op A: het ijsstokje gaat omhoog. Druk op B: het gaat weer omlaag.', 'Press A: the lolly stick goes up. Press B: it goes down again.'],
  niveaus: lv(
    ['Een servo stuur je met pulsbreedte: 0,5 tot 2,5 milliseconde voor 0 tot 180 graden.', 'You drive a servo with pulse width: 0.5 to 2.5 milliseconds for 0 to 180 degrees.'],
    ['Elke 20 milliseconden krijgt de servo een puls. De lengte van de puls is de hoek. In de servo zit een regelkring: meten, vergelijken en bijsturen, steeds opnieuw.', 'Every 20 milliseconds the servo gets a pulse. The length of the pulse is the angle. Inside the servo is a control loop: measure, compare and correct, again and again.'],
    ['PWM met een periode van 20 ms; de duty cycle codeert de hoek. Gesloten regelkring in de servo.', 'PWM with a 20 ms period; the duty cycle encodes the angle. Closed control loop inside the servo.'],
    ['set_analog_period(20) en write_analog(26 tot 128) geven 0,5 tot 2,5 ms pulsen op 1023 stappen. Een SG90 trekt pieken van honderden milliampère: voed hem apart, met een gedeelde min.', 'set_analog_period(20) and write_analog(26 to 128) give 0.5 to 2.5 ms pulses on 1023 steps. An SG90 draws peaks of hundreds of milliamps: power it separately, with a shared ground.'],
  ),
  oplossing: P({ start: [{ k: 'servo', p: 2, hoek: 0 }], knopA: [{ k: 'servo', p: 2, hoek: 90 }, { k: 'plaatje', p: 'ja' }], knopB: [{ k: 'servo', p: 2, hoek: 0 }, { k: 'plaatje', p: 'nee' }] }),
  controle: (fresh) => {
    const r = fresh(), angle = () => r.board.servo[2]; r.advance(100);
    r.press('A'); r.advance(300);
    if (angle() !== 90) return ['Na A staat de servo op ' + (r.board.servo[2] ?? 'niets') + '. Draai hem in Bij knop A naar 90 graden.', 'After A the servo is at ' + (r.board.servo[2] ?? 'nothing') + '. Turn it to 90 degrees in On button A.'];
    if (!isImage(r.board.leds, 'ja')) return ['De slagboom gaat open. Laat er ook Ja bij zien.', 'The barrier opens. Also show Yes.'];
    r.press('B'); r.advance(300);
    if (angle() !== 0) return ['Na B gaat de slagboom niet dicht. Draai de servo in Bij knop B naar 0 graden.', 'After B the barrier does not close. Turn the servo to 0 degrees in On button B.'];
    return isImage(r.board.leds, 'nee') ? null : ['De slagboom gaat dicht. Laat er ook Nee bij zien.', 'The barrier closes. Also show No.'];
  },
  kern: [
    ["Een servo is een motortje dat naar een precieze hoek draait.","A servo is a small motor that turns to an exact angle."],
    ["Met één opdracht zet je hem op bijvoorbeeld 0 of 90 graden.","With one instruction you set it to, for example, 0 or 90 degrees."],
    ["Knoppen kunnen zo een slagboom openen en sluiten.","Buttons can open and close a barrier this way."],
  ],
});
