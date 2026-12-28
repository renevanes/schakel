import { codeles } from '../../codeles.ts';
import { P, drive, room } from './hulp.ts';

export default codeles({
  slug: 'stop-voor-de-muur', hoofdstuk: 'afstand', pad: 'robots',
  titel: ['Stop voor de muur', 'Stop before the wall'],
  doel: ['Laat de auto rijden tot hij een muur ziet, en dan op tijd stoppen.', 'Make the car drive until it sees a wall, and then stop in time.'],
  wat: ['Voorop de auto zitten twee oogjes: een afstandssensor. Hij stuurt een piepje dat je niet hoort en meet hoe lang de echo erover doet.', 'At the front of the car are two little eyes: a distance sensor. It sends a beep you cannot hear and measures how long the echo takes.'],
  leer: ['Een robot die meet, kan zich aanpassen. Hij hoeft niet te weten hoe ver de muur is: hij ziet het.', 'A robot that measures can adapt. It does not need to know how far the wall is: it sees it.'],
  stappen: [
    { text: ['Zet in Steeds het blok Als … anders.', 'Put the block If … else in Forever.'], why: ['Steeds opnieuw kijkt de auto: is de muur dichtbij? Dat is anders dan rijden op tijd: de auto kijkt nu zelf waar hij is, en past zich daaraan aan.', 'Again and again the car looks: is the wall close? That is different from driving by time: the car now looks for itself where it is, and adapts to that.'] },
    { text: ['Maak de vraag: Sensor afstand < 15.', 'Make the question: Sensor distance < 15.'], why: ['De sensor geeft de afstand in centimeters. Onder de 15 is de muur dichtbij. Een auto die rijdt staat nooit meteen stil. Kies de grens dus ruim genoeg, dan is er nog plaats om te stoppen.', 'The sensor gives the distance in centimetres. Below 15 the wall is close. A moving car never stands still at once. So choose the limit wide enough, then there is still room to stop.'] },
    { text: ['Zet bij Dan het blok Stop de motoren, en bij Anders Motoren 50 en 50.', 'Put Stop the motors under Then, and Motors 50 and 50 under Else.'], why: ['Is de muur ver weg, dan rijdt de auto. Is hij dichtbij, dan stopt hij. Het maakt niet uit hoe ver de muur staat. Zet je de muur dichterbij of verder weg, dan hoef je aan je programma niets te veranderen. Het meten doet het werk.', 'If the wall is far away, the car drives. If it is close, the car stops. It does not matter how far the wall is. Put the wall closer or further away and you do not have to change anything in your program. The measuring does the work.'] },
  ],
  snap: ['De auto rijdt niet meer op tijd, maar op wat hij meet. Zet de muur verder weg, en hij stopt nog steeds op tijd. Dat heet een terugkoppeling: meten, beslissen, doen, en weer meten.', 'The car no longer drives by time, but by what it measures. Move the wall further away and it still stops in time. That is called feedback: measure, decide, act, and measure again.'],
  uitdaging: ['Laat de auto achteruit rijden als je te dichtbij komt, zodat hij altijd 15 centimeter afstand houdt.', 'Make the car reverse if it gets too close, so it always keeps 15 centimetres away.'],
  echt: ['Zet een boek voor de auto: hij rijdt ernaartoe en stopt ervoor. Schuif het boek weg en hij rijdt weer.', 'Put a book in front of the car: it drives towards it and stops in front of it. Slide the book away and it drives again.'],
  niveaus: {
    bouwer: { learn: ['Gesloten-lusbesturing met een ultrasone afstandssensor.', 'Closed-loop control with an ultrasonic distance sensor.'], snap: ['De sensor meet de tijd tussen puls en echo. Geluid gaat ongeveer 343 meter per seconde, heen en terug, dus afstand = tijd × 343 / 2. In centimeters is dat microseconden gedeeld door 58.', 'The sensor measures the time between pulse and echo. Sound travels about 343 metres per second, there and back, so distance = time × 343 / 2. In centimetres that is microseconds divided by 58.'] },
    maker: { learn: ['Bang-bang-regeling op een ultrasone meting, met remweg en meetfrequentie.', 'Bang-bang control on an ultrasonic reading, with braking distance and sampling rate.'], snap: ['Dit is een aan/uit-regelaar. De stopafstand moet groter zijn dan de afstand die je aflegt in één meetcyclus plus de remweg. Een P-regelaar (snelheid evenredig met afstand) stopt soepeler.', 'This is an on/off controller. The stop distance must exceed the distance covered in one measurement cycle plus the braking distance. A P controller (speed proportional to distance) stops more smoothly.'] },
  },
  invoer: [],
  wereld: { w: 160, h: 50, walls: room(160, 50), start: { x: 20, y: 25, h: 0 } },
  oplossing: P({ steeds: [{ k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: 'afstand' }, b: { k: 'getal', v: 15 } }, dan: [{ k: 'stop' }], anders: [{ k: 'motoren', l: 50, r: 50 }] }] }),
  controle: (fresh) => {
    const r = fresh(); drive(r, 12000);
    const car = r.robot!, gap = 160 - car.x - 5;
    if (car.bumps) return ['De auto botst. Stopt hij als Sensor afstand kleiner is dan 15?', 'The car bumps. Does it stop when Sensor distance is less than 15?'];
    if (car.odo < 20) return ['De auto rijdt bijna niet. Zet Motoren 50 en 50 bij Anders, zodat hij rijdt als de muur ver is.', 'The car hardly moves. Put Motors 50 and 50 under Else, so it drives when the wall is far.'];
    if (gap > 30) return ['De auto stopt te ver van de muur. Kijk naar het getal in de vraag.', 'The car stops too far from the wall. Check the number in the question.'];
    return null;
  },
  kern: [
    ["Een robot die meet, kan zich aanpassen.","A robot that measures can adapt."],
    ["De afstandssensor ziet hoe ver de muur is, dus de robot hoeft dat niet vooraf te weten.","The distance sensor sees how far the wall is, so the robot does not need to know it in advance."],
    ["Het programma meet steeds opnieuw en stopt zodra de muur dichtbij genoeg is.","The program keeps measuring and stops as soon as the wall is close enough."],
  ],
});
