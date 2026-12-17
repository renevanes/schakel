/**
 * De lessen van het pad Robots: een robotauto (Cutebot) op een micro:bit, in een speelveld op het scherm.
 * Zelfde vorm als de programmeerlessen; elke les heeft een speelveld (world). Afmetingen in centimeters.
 * Geen van deze lessen is al met een echte robotauto nagebouwd; dat staat ook in de les.
 */
import { box, isImage, lineDistance, type Expr, type Program, type Runner, type World } from '../code-core';
import type { CodeChapterDef, CodeLessonDef } from './code-lessen';

export const ROBOT_CHAPTERS: CodeChapterDef[] = [
  { key: 'rijden', title: ['De auto leren rijden', 'Teach the car to drive'], sub: ['Motoren aan, wachten, motoren uit', 'Motors on, wait, motors off'] },
  { key: 'bochten', title: ['Bochten en vormen', 'Turns and shapes'], sub: ['Draaien door de wielen verschillend te laten draaien', 'Turning by spinning the wheels differently'] },
  { key: 'afstand', title: ['Zien met afstand', 'Seeing with distance'], sub: ['De afstandssensor meet hoe ver de muur is', 'The distance sensor measures how far the wall is'] },
  { key: 'lijn', title: ['Lijn volgen', 'Follow the line'], sub: ['Twee lijnvolgers houden de auto op de zwarte lijn', 'Two line sensors keep the car on the black line'] },
  { key: 'beslissen', title: ['Zelf beslissen', 'Deciding for itself'], sub: ['Meten en kiezen, steeds opnieuw', 'Measure and choose, again and again'] },
  { key: 'eindproject', title: ['Eindproject', 'Final project'], sub: ['Alles samen: de bezorgrobot', 'Everything together: the delivery robot'] },
];

const P = (p: Partial<Program>): Program => ({ start: [], steeds: [], knopA: [], knopB: [], schud: [], ...p });
const room = (w: number, h: number, extra: World['walls'] = []): World['walls'] => [...box(0, 0, w, h), ...extra];
/** Een ovaal parcours van punten, met de klok mee. */
function oval(cx: number, cy: number, rx: number, ry: number, n = 48): [number, number][] {
  return Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI * 2; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry] as [number, number]; });
}
const NOT_BUILT: [string, string] = ['Let op: deze les is nog niet met een echte robotauto nagebouwd. De code is voor de Cutebot; misschien moet je snelheden en tijden bij jou wat aanpassen.', 'Note: this lesson has not yet been built with a real robot car. The code is for the Cutebot; you may need to adjust speeds and times for yours.'];
export const ROBOT_NOTE = NOT_BUILT;

/** Laat de auto rijden tot hij stilstaat of de tijd om is. */
function drive(r: Runner, ms: number): void { for (let t = 0; t < ms; t += 100) r.advance(100); }
const near = (r: Runner, x: number, y: number, d: number): boolean => !!r.robot && Math.hypot(r.robot.x - x, r.robot.y - y) <= d;

const LINE_TRACK = oval(100, 70, 70, 45);
/** Een lijn met scherpe hoeken, ook een paar naar links: daar raakt een auto die alleen zigzagt de lijn kwijt. */
const CORNER_TRACK: [number, number][] = [[30, 30], [170, 30], [170, 110], [120, 110], [100, 70], [80, 110], [30, 110], [30, 30]];
const FOLLOW: Program['steeds'] = [{ k: 'als', c: { k: 'sensor', s: 'lijnR' }, dan: [{ k: 'als', c: { k: 'sensor', s: 'lijnL' }, dan: [{ k: 'motoren', l: 40, r: 40 }], anders: [{ k: 'motoren', l: 40, r: 10 }] }], anders: [{ k: 'motoren', l: 10, r: 40 }] }];
const isVar = (n: string, v: number): Expr => ({ k: 'vergelijk', op: '=', a: { k: 'var', n }, b: { k: 'getal', v } });
/** Een beetje ernaast: zacht bijsturen en onthouden aan welke kant de lijn lag. Helemaal ernaast: hard terug naar die kant. */
const SMOOTH: Program['steeds'] = [{
  k: 'als', c: { k: 'sensor', s: 'lijnL' },
  dan: [{ k: 'als', c: { k: 'sensor', s: 'lijnR' }, dan: [{ k: 'motoren', l: 50, r: 50 }], anders: [{ k: 'motoren', l: 30, r: 50 }, { k: 'zet', n: 'links', e: { k: 'getal', v: 1 } }] }],
  anders: [{ k: 'als', c: { k: 'sensor', s: 'lijnR' }, dan: [{ k: 'motoren', l: 50, r: 30 }, { k: 'zet', n: 'links', e: { k: 'getal', v: 0 } }], anders: [{ k: 'als', c: isVar('links', 1), dan: [{ k: 'motoren', l: -20, r: 50 }], anders: [{ k: 'motoren', l: 50, r: -20 }] }] }],
}];
/** Hoe ver de auto in een rondje ooit van de lijn af was, en hoe ver hij kwam. */
function lap(r: Runner, cm: number, ms: number): { worst: number; t: number } {
  let worst = 0, t = 0;
  for (; t < ms && r.robot!.odo <= cm; t += 100) { r.advance(100); worst = Math.max(worst, lineDistance(r.robot!.world, r.robot!.x, r.robot!.y)); }
  return { worst, t };
}
/** Pas als de sensor zo vaak achter elkaar ver zegt, rijdt de auto weer. */
const TRUST = 3;
const CAREFUL: Program['steeds'] = [
  { k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: 'afstand' }, b: { k: 'getal', v: 15 } }, dan: [{ k: 'zet', n: 'ver', e: { k: 'getal', v: 0 } }], anders: [{ k: 'verhoog', n: 'ver', e: { k: 'getal', v: 1 } }] },
  { k: 'als', c: { k: 'vergelijk', op: '>', a: { k: 'var', n: 'ver' }, b: { k: 'getal', v: TRUST } }, dan: [{ k: 'motoren', l: 50, r: 50 }], anders: [{ k: 'stop' }] },
];

export const ROBOT_LESSONS: CodeLessonDef[] = [
  {
    slug: 'rij-naar-de-vlag', chapter: 'rijden', path: 'robots',
    title: ['Rij naar de vlag', 'Drive to the flag'],
    goal: ['Laat de auto rechtdoor naar de vlag rijden en daar stoppen, zonder tegen de muur te botsen.', 'Make the car drive straight to the flag and stop there, without hitting the wall.'],
    what: ['Je robotauto heeft twee motoren, één per wiel. Jouw bordje zet ze aan, wacht, en zet ze weer uit.', 'Your robot car has two motors, one per wheel. Your board switches them on, waits, and switches them off again.'],
    learn: ['Hoe ver de auto rijdt, hangt af van hoe snel en hoe lang. Afstand is snelheid keer tijd.', 'How far the car drives depends on how fast and how long. Distance is speed times time.'],
    steps: [
      { text: ['Zet in Bij start het blok Motoren met links 50 en rechts 50.', 'Put the block Motors with left 50 and right 50 in On start.'], why: ['Beide wielen even snel vooruit: de auto rijdt rechtdoor. 100 is de hoogste snelheid.', 'Both wheels forward at the same speed: the car drives straight. 100 is the top speed.'] },
      { text: ['Zet eronder Wacht. Hoe lang moet de auto rijden? Probeer het uit.', 'Put Wait below it. How long must the car drive? Try it out.'], why: ['Bij snelheid 50 rijdt de auto 15 centimeter per seconde. De vlag staat 45 centimeter verder.', 'At speed 50 the car drives 15 centimetres per second. The flag is 45 centimetres further.'] },
      { text: ['Zet eronder Stop de motoren.', 'Put Stop the motors below it.'], why: ['Zonder stop blijft de auto rijden tot hij tegen de muur botst.', 'Without a stop the car keeps going until it hits the wall.'] },
    ],
    snap: ['Afstand is snelheid keer tijd. 15 centimeter per seconde, 3 seconden lang, is 45 centimeter. Zo rekent een robot uit hoe lang hij moet rijden, zonder iets te zien.', 'Distance is speed times time. 15 centimetres per second for 3 seconds is 45 centimetres. That is how a robot works out how long to drive, without seeing anything.'],
    challenge: ['Rij er twee keer zo snel heen. Hoe lang moet je dan wachten?', 'Drive there twice as fast. How long do you have to wait then?'],
    real: ['De auto rijdt een stukje rechtdoor en stopt. Leg een vlag of een blokje neer en kijk hoe dicht je komt.', 'The car drives a little way straight and stops. Put down a flag or a block and see how close you get.'],
    levels: {
      bouwer: { learn: ['Open-lusbesturing: rijden op tijd, zonder te meten waar je bent.', 'Open-loop control: driving by time, without measuring where you are.'], snap: ['Dit heet open-lusbesturing: de auto rijdt op tijd en controleert niets. Een lege batterij of een gladde vloer maakt de afstand al anders. Daarom krijgen robots sensoren.', 'This is called open-loop control: the car drives by time and checks nothing. A flat battery or a slippery floor already changes the distance. That is why robots get sensors.'] },
      maker: { learn: ['Dead reckoning op tijd, de kinematica van een differentiële aandrijving en de foutbronnen.', 'Dead reckoning by time, the kinematics of a differential drive and its error sources.'], snap: ['v = (v_l + v_r) / 2. Zonder wielencoders is elke afwijking in motorkarakteristiek, batterijspanning en slip ongecorrigeerd; de fout groeit met de afstand. Wielencoders of een IMU sluiten de lus.', 'v = (v_l + v_r) / 2. Without wheel encoders every deviation in motor characteristics, battery voltage and slip goes uncorrected; the error grows with distance. Wheel encoders or an IMU close the loop.'] },
    },
    inputs: [],
    world: { w: 120, h: 60, walls: room(120, 60), flag: { x: 75, y: 30, r: 7 }, start: { x: 30, y: 30, h: 0 } },
    solution: P({ start: [{ k: 'motoren', l: 50, r: 50 }, { k: 'wacht', ms: 3000 }, { k: 'stop' }] }),
    check: (fresh) => {
      const r = fresh(); drive(r, 8000);
      const car = r.robot!;
      if (car.bumps) return ['De auto botst tegen de muur. Zet Stop de motoren na het wachten, of wacht korter.', 'The car hits the wall. Put Stop the motors after the wait, or wait less.'];
      if (car.odo < 5) return ['De auto rijdt niet. Zet Motoren met links 50 en rechts 50 in Bij start.', 'The car does not drive. Put Motors with left 50 and right 50 in On start.'];
      if (!near(r, 75, 30, 7)) return [car.x < 75 ? 'De auto stopt te vroeg, nog voor de vlag. Wacht wat langer.' : 'De auto rijdt voorbij de vlag. Wacht wat korter.', car.x < 75 ? 'The car stops too early, before the flag. Wait a bit longer.' : 'The car drives past the flag. Wait a bit less.'];
      return null;
    },
  },
  {
    slug: 'rij-een-vierkant', chapter: 'bochten', path: 'robots',
    title: ['Rij een vierkant', 'Drive a square'],
    goal: ['Laat de auto een vierkant rijden en terugkomen waar hij begon.', 'Make the car drive a square and come back to where it started.'],
    what: ['Een auto zonder stuur draait door de wielen verschillend te laten draaien. Vier keer rechtdoor en vier keer een kwartslag is een vierkant.', 'A car without a steering wheel turns by spinning the wheels differently. Four times straight and four quarter turns make a square.'],
    learn: ['Draait het linkerwiel vooruit en het rechterwiel achteruit, dan draait de auto op zijn plek naar rechts.', 'If the left wheel goes forward and the right wheel backward, the car turns on the spot to the right.'],
    steps: [
      { text: ['Zet in Bij start een Herhaal 4 keer.', 'Put a Repeat 4 times in On start.'], why: ['Een vierkant heeft vier gelijke zijden en vier gelijke hoeken: één keer bedenken, vier keer doen.', 'A square has four equal sides and four equal corners: think it out once, do it four times.'] },
      { text: ['Zet erin: Motoren 50 en 50, Wacht 2000. Dat is één zijde.', 'Inside put: Motors 50 and 50, Wait 2000. That is one side.'], why: ['Twee seconden op snelheid 50 is 30 centimeter.', 'Two seconds at speed 50 is 30 centimetres.'] },
      { text: ['Zet eronder: Motoren links 30 en rechts -30, Wacht 700. Dat is één hoek.', 'Below that put: Motors left 30 and right -30, Wait 700. That is one corner.'], why: ['De wielen draaien tegen elkaar in, dus de auto draait op zijn plek. 700 milliseconden is ongeveer een kwartslag.', 'The wheels turn against each other, so the car spins on the spot. 700 milliseconds is about a quarter turn.'] },
      { text: ['Zet na het herhaalblok Stop de motoren.', 'Put Stop the motors after the repeat block.'], why: ['Na vier zijden en vier hoeken is het vierkant klaar.', 'After four sides and four corners the square is done.'] },
    ],
    snap: ['Een bocht maak je door de wielen anders te laten draaien. Tegen elkaar in: draaien op de plek. Eén sneller dan de ander: een ruime bocht. Herhaal 4 keer maakt van één zijde en één hoek een vierkant.', 'You make a turn by spinning the wheels differently. Against each other: turning on the spot. One faster than the other: a wide curve. Repeat 4 times turns one side and one corner into a square.'],
    challenge: ['Rij een driehoek. Hoeveel keer herhaal je, en hoe lang draai je dan?', 'Drive a triangle. How many times do you repeat, and how long do you turn?'],
    real: ['De auto rijdt een vierkant van ongeveer 30 bij 30 centimeter. Op een echte vloer komt hij meestal net niet precies terug: kijk hoeveel hij scheef gaat.', 'The car drives a square of about 30 by 30 centimetres. On a real floor it usually does not come back exactly: see how far off it goes.'],
    levels: {
      bouwer: { learn: ['Differentiële besturing: draaisnelheid hangt af van het verschil tussen de wielen.', 'Differential steering: turning speed depends on the difference between the wheels.'], snap: ['Draaisnelheid = (v_links − v_rechts) / wielafstand. Met 9 cm/s per wiel tegen elkaar in en 8 cm wielafstand is dat 2,25 radialen per seconde: een kwartslag (1,57 rad) duurt dan 0,7 seconde.', 'Turning speed = (v_left − v_right) / wheelbase. With 9 cm/s per wheel against each other and an 8 cm wheelbase that is 2.25 radians per second: a quarter turn (1.57 rad) then takes 0.7 seconds.'] },
      maker: { learn: ['Kinematica van een differential drive en hoe hoekfouten zich opstapelen.', 'Kinematics of a differential drive and how angle errors accumulate.'], snap: ['ω = (v_l − v_r) / L. Een hoekfout van een paar graden per bocht wordt na vier bochten een flinke positiefout, omdat elke zijde in een verkeerde richting rijdt. Daarom corrigeren echte robots met een gyroscoop of kompas.', 'ω = (v_l − v_r) / L. An angle error of a few degrees per turn becomes a sizeable position error after four turns, because each side runs in a slightly wrong direction. That is why real robots correct with a gyroscope or compass.'] },
    },
    inputs: [],
    world: { w: 110, h: 110, walls: room(110, 110), start: { x: 25, y: 25, h: 0 } },
    solution: P({ start: [{ k: 'herhaal', n: 4, body: [{ k: 'motoren', l: 50, r: 50 }, { k: 'wacht', ms: 2000 }, { k: 'motoren', l: 30, r: -30 }, { k: 'wacht', ms: 700 }] }, { k: 'stop' }] }),
    check: (fresh) => {
      const r = fresh(); drive(r, 15000);
      const car = r.robot!, xs = car.trail.map((q) => q[0]), ys = car.trail.map((q) => q[1]);
      const wide = Math.max(...xs) - Math.min(...xs), tall = Math.max(...ys) - Math.min(...ys);
      if (car.bumps) return ['De auto botst tegen een muur. Draait hij wel een kwartslag bij elke hoek?', 'The car hits a wall. Does it really turn a quarter at each corner?'];
      if (car.moving) return ['De auto blijft rijden. Zet Stop de motoren na het herhaalblok.', 'The car keeps driving. Put Stop the motors after the repeat block.'];
      if (wide < 20 || tall < 20) return ['Ik zie geen vierkant: de auto komt niet in twee richtingen ver genoeg. Rijdt hij vier zijden met een hoek ertussen?', 'I see no square: the car does not get far enough in two directions. Does it drive four sides with a corner between them?'];
      if (!near(r, 25, 25, 12)) return ['Bijna! De auto komt niet terug bij het begin. Is elke hoek precies een kwartslag? Probeer de wachttijd van de bocht iets aan te passen.', 'Almost! The car does not come back to the start. Is every corner exactly a quarter turn? Try adjusting the wait time of the turn a little.'];
      return null;
    },
  },
  {
    slug: 'stop-voor-de-muur', chapter: 'afstand', path: 'robots',
    title: ['Stop voor de muur', 'Stop before the wall'],
    goal: ['Laat de auto rijden tot hij een muur ziet, en dan op tijd stoppen.', 'Make the car drive until it sees a wall, and then stop in time.'],
    what: ['Voorop de auto zitten twee oogjes: een afstandssensor. Hij stuurt een piepje dat je niet hoort en meet hoe lang de echo erover doet.', 'At the front of the car are two little eyes: a distance sensor. It sends a beep you cannot hear and measures how long the echo takes.'],
    learn: ['Een robot die meet, kan zich aanpassen. Hij hoeft niet te weten hoe ver de muur is: hij ziet het.', 'A robot that measures can adapt. It does not need to know how far the wall is: it sees it.'],
    steps: [
      { text: ['Zet in Steeds het blok Als … anders.', 'Put the block If … else in Forever.'], why: ['Steeds opnieuw kijkt de auto: is de muur dichtbij?', 'Again and again the car looks: is the wall close?'] },
      { text: ['Maak de vraag: Sensor afstand < 15.', 'Make the question: Sensor distance < 15.'], why: ['De sensor geeft de afstand in centimeters. Onder de 15 is de muur dichtbij.', 'The sensor gives the distance in centimetres. Below 15 the wall is close.'] },
      { text: ['Zet bij Dan het blok Stop de motoren, en bij Anders Motoren 50 en 50.', 'Put Stop the motors under Then, and Motors 50 and 50 under Else.'], why: ['Is de muur ver weg, dan rijdt de auto. Is hij dichtbij, dan stopt hij. Het maakt niet uit hoe ver de muur staat.', 'If the wall is far away, the car drives. If it is close, the car stops. It does not matter how far the wall is.'] },
    ],
    snap: ['De auto rijdt niet meer op tijd, maar op wat hij meet. Zet de muur verder weg, en hij stopt nog steeds op tijd. Dat heet een terugkoppeling: meten, beslissen, doen, en weer meten.', 'The car no longer drives by time, but by what it measures. Move the wall further away and it still stops in time. That is called feedback: measure, decide, act, and measure again.'],
    challenge: ['Laat de auto achteruit rijden als je te dichtbij komt, zodat hij altijd 15 centimeter afstand houdt.', 'Make the car reverse if it gets too close, so it always keeps 15 centimetres away.'],
    real: ['Zet een boek voor de auto: hij rijdt ernaartoe en stopt ervoor. Schuif het boek weg en hij rijdt weer.', 'Put a book in front of the car: it drives towards it and stops in front of it. Slide the book away and it drives again.'],
    levels: {
      bouwer: { learn: ['Gesloten-lusbesturing met een ultrasone afstandssensor.', 'Closed-loop control with an ultrasonic distance sensor.'], snap: ['De sensor meet de tijd tussen puls en echo. Geluid gaat ongeveer 343 meter per seconde, heen en terug, dus afstand = tijd × 343 / 2. In centimeters is dat microseconden gedeeld door 58.', 'The sensor measures the time between pulse and echo. Sound travels about 343 metres per second, there and back, so distance = time × 343 / 2. In centimetres that is microseconds divided by 58.'] },
      maker: { learn: ['Bang-bang-regeling op een ultrasone meting, met remweg en meetfrequentie.', 'Bang-bang control on an ultrasonic reading, with braking distance and sampling rate.'], snap: ['Dit is een aan/uit-regelaar. De stopafstand moet groter zijn dan de afstand die je aflegt in één meetcyclus plus de remweg. Een P-regelaar (snelheid evenredig met afstand) stopt soepeler.', 'This is an on/off controller. The stop distance must exceed the distance covered in one measurement cycle plus the braking distance. A P controller (speed proportional to distance) stops more smoothly.'] },
    },
    inputs: [],
    world: { w: 160, h: 50, walls: room(160, 50), start: { x: 20, y: 25, h: 0 } },
    solution: P({ steeds: [{ k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: 'afstand' }, b: { k: 'getal', v: 15 } }, dan: [{ k: 'stop' }], anders: [{ k: 'motoren', l: 50, r: 50 }] }] }),
    check: (fresh) => {
      const r = fresh(); drive(r, 12000);
      const car = r.robot!, gap = 160 - car.x - 5;
      if (car.bumps) return ['De auto botst. Stopt hij als Sensor afstand kleiner is dan 15?', 'The car bumps. Does it stop when Sensor distance is less than 15?'];
      if (car.odo < 20) return ['De auto rijdt bijna niet. Zet Motoren 50 en 50 bij Anders, zodat hij rijdt als de muur ver is.', 'The car hardly moves. Put Motors 50 and 50 under Else, so it drives when the wall is far.'];
      if (gap > 30) return ['De auto stopt te ver van de muur. Kijk naar het getal in de vraag.', 'The car stops too far from the wall. Check the number in the question.'];
      return null;
    },
  },
  {
    slug: 'vaker-meten', chapter: 'afstand', path: 'robots',
    title: ['Meet het vaker', 'Measure it more often'],
    goal: ['Laat de auto op tijd stoppen voor de muur en daar blijven staan, ook als de sensor af en toe niets terughoort.', 'Make the car stop in time before the wall and stay there, even if the sensor sometimes hears nothing back.'],
    what: ['Deze muur is zacht, zoals een bank of een gordijn. Hij slikt een deel van het geluid op. Dan komt de echo soms niet terug en zegt de sensor: niets gezien, 200 centimeter. Kijk maar naar het getal onder het speelveld: het springt af en toe naar 200. Een meting die zomaar ernaast zit, heet een uitschieter.', 'This wall is soft, like a sofa or a curtain. It swallows part of the sound. Then the echo sometimes does not come back and the sensor says: nothing seen, 200 centimetres. Just watch the number under the playing field: now and then it jumps to 200. A reading that is suddenly way off is called an outlier.'],
    learn: ['Eén meting kan fout zijn. Een robot die iets pas gelooft als hij het een paar keer achter elkaar meet, laat zich niet zo makkelijk foppen.', 'One reading can be wrong. A robot that only believes something once it has measured it a few times in a row is not so easily fooled.'],
    steps: [
      { text: ['Probeer eerst je programma uit Stop voor de muur: Als Sensor afstand < 15, dan Stop de motoren, anders Motoren 50 en 50. Kijk wat er gebeurt als de auto stilstaat.', 'First try your program from Stop before the wall: If Sensor distance < 15, then Stop the motors, else Motors 50 and 50. Watch what happens once the car stands still.'], why: ['Elke keer dat een echo wegvalt, denkt de auto dat de weg vrij is en rijdt hij een klein stukje. Zo kruipt hij naar de muur, tot hij hem raakt.', 'Every time an echo goes missing, the car thinks the way is clear and drives a little bit. That way it creeps towards the wall until it hits it.'] },
      { text: ['Maak het eerste Als … anders zo: Als Sensor afstand < 15, dan Zet ver op 0, anders Verhoog ver met 1.', 'Make the first If … else like this: If Sensor distance < 15, then Set far to 0, else Increase far by 1.'], why: ['ver telt hoe vaak de sensor achter elkaar zegt dat de muur ver weg is. Eén keer dichtbij zet de teller meteen terug op 0.', 'far counts how many times in a row the sensor says the wall is far away. One close reading sets the counter straight back to 0.'] },
      { text: ['Zet eronder een tweede Als … anders: Als ver > 3, dan Motoren 50 en 50, anders Stop de motoren.', 'Below it put a second If … else: If far > 3, then Motors 50 and 50, else Stop the motors.'], why: ['Pas na vier keer ver op een rij rijdt de auto. Dat de echo vier keer achter elkaar wegvalt, gebeurt bijna nooit. Een ronde duurt maar 20 milliseconden, dus vier keer meten is nog geen tiende seconde.', 'Only after four far readings in a row does the car drive. The echo going missing four times in a row almost never happens. One round takes only 20 milliseconds, so measuring four times is less than a tenth of a second.'] },
    ],
    snap: ['Een sensor zit er soms naast, en dat kun je niet helemaal voorkomen. Wel kun je je programma slimmer maken: geloof een meting pas als hij een paar keer hetzelfde zegt. Daarom botst een robot soms toch: hij vertrouwde één foute meting. Een meting die zegt dat het gevaarlijk is, geloof je meteen. Een meting die zegt dat het veilig is, pas als hij het vaker zegt.', 'A sensor is sometimes off, and you cannot fully prevent that. But you can make your program smarter: only believe a reading once it says the same thing a few times. That is why a robot sometimes still crashes: it trusted one wrong reading. A reading that says it is dangerous, you believe straight away. A reading that says it is safe, only once it says so more often.'],
    challenge: ['Wat gebeurt er als je ver > 0 maakt, of ver > 25? Wat is het nadeel van heel lang wachten voor je weer rijdt?', 'What happens if you make it far > 0, or far > 25? What is the downside of waiting a very long time before you drive again?'],
    real: ['Zet de auto voor een kussen of een trui in plaats van een boek. Met je eerste programma schokt hij soms een stukje naar voren; met dit programma blijft hij stilstaan.', 'Put the car in front of a cushion or a jumper instead of a book. With your first program it sometimes jerks forward a little; with this program it stays still.'],
    levels: {
      bouwer: { learn: ['Foute metingen bij een ultrasone sensor, en hoe je ze negeert door meerdere metingen samen te bekijken.', 'Wrong readings from an ultrasonic sensor, and how you ignore them by looking at several readings together.'], snap: ['Een ultrasone sensor mist een echo als zachte stof het geluid dempt of een schuine muur het de andere kant op stuurt. Dan wacht hij tot de tijd om is en geeft hij de grootste waarde. Als een meting pas telt wanneer hij een paar keer achter elkaar hetzelfde zegt, negeer je zulke losse fouten. Het kost wel tijd: vier rondes van 20 milliseconden is 80 milliseconden later reageren.', 'An ultrasonic sensor misses an echo when soft fabric damps the sound or a slanted wall sends it the other way. Then it waits until the time is up and gives the largest value. If a reading only counts when it says the same thing a few times in a row, you ignore such single errors. It does cost time: four rounds of 20 milliseconds means the robot responds 80 milliseconds later.'] },
      maker: { learn: ['Een teller als filter op wat een sensor meet, en de afweging tussen zekerheid en reactietijd.', 'A counter as a filter on what a sensor measures, and the trade-off between certainty and reaction time.'], snap: ['Mist de sensor met kans p een echo, dan is de kans op n missers op een rij p^n: met p = 0,25 en n = 4 is dat 0,4 procent. Andere filters zijn de middelste van vijf metingen nemen, of een tweede soort sensor, zoals infrarood of een bumper. Let op het verschil: de gevaarlijke meting geloof je meteen, de veilige pas als hij een paar keer terugkomt.', 'If the sensor misses an echo with probability p, the chance of n misses in a row is p^n: with p = 0.25 and n = 4 that is 0.4 percent. Other filters are taking the middle one of five readings, or a second kind of sensor, such as infrared or a bumper. Note the difference: you believe the dangerous reading straight away, the safe one only when it comes back a few times.'] },
    },
    inputs: [],
    world: { w: 160, h: 50, walls: room(160, 50), start: { x: 20, y: 25, h: 0 }, miss: 0.25 },
    solution: P({ steeds: CAREFUL }),
    check: (fresh) => {
      const r = fresh(); let half = 0;
      for (let t = 0; t < 20000; t += 100) { r.advance(100); if (t === 9900) half = r.robot!.x; }
      const car = r.robot!, gap = 160 - car.x - 5;
      if (car.bumps) return ['De auto botst toch. Kijk hoe het getal af en toe naar 200 springt: dan rijdt je auto een stukje. Rijdt hij pas weer als de sensor een paar keer achter elkaar ver zegt?', 'The car still bumps. Watch the number jump to 200 now and then: then your car drives a little. Does it only drive again once the sensor says far a few times in a row?'];
      if (car.odo < 20) return ['De auto rijdt bijna niet. Laat ver bij elke verre meting 1 hoger worden, en zet Motoren 50 en 50 bij Dan als ver groter is dan 3.', 'The car hardly moves. Make far go up by 1 at every far reading, and put Motors 50 and 50 under Then when far is greater than 3.'];
      if (gap > 30) return ['De auto stopt te ver van de muur. Stopt hij als Sensor afstand kleiner is dan 15?', 'The car stops too far from the wall. Does it stop when Sensor distance is less than 15?'];
      if (car.x - half > 1.5) return ['De auto stopt, maar kruipt daarna nog steeds naar de muur. Laat hem pas rijden als ver groter is dan 3.', 'The car stops, but then keeps creeping towards the wall. Only let it drive when far is greater than 3.'];
      return null;
    },
  },
  {
    slug: 'volg-de-lijn', chapter: 'lijn', path: 'robots',
    title: ['Volg de lijn', 'Follow the line'],
    goal: ['Laat de auto een zwarte lijn volgen, een heel rondje lang.', 'Make the car follow a black line, for a whole lap.'],
    what: ['Onder de auto zitten twee lijnvolgers: lichtjes die zien of de vloer zwart of wit is. Daarmee houdt de auto zichzelf op de lijn.', 'Under the car are two line sensors: little lights that see whether the floor is black or white. With them the car keeps itself on the line.'],
    learn: ['Met twee sensoren weet de auto of hij links of rechts van de lijn afdwaalt, en stuurt hij bij.', 'With two sensors the car knows whether it drifts left or right of the line, and steers back.'],
    steps: [
      { text: ['Zet in Steeds een Als … anders met de vraag Sensor lijn rechts.', 'Put an If … else with the question Sensor line right in Forever.'], why: ['Een lijnvolger geeft 1 op zwart en 0 op wit. 1 telt als ja.', 'A line sensor gives 1 on black and 0 on white. 1 counts as yes.'] },
      { text: ['Zet bij Dan nog een Als … anders met Sensor lijn links. Bij Dan: Motoren 40 en 40. Bij Anders: Motoren 40 en 10.', 'Under Then put another If … else with Sensor line left. Under Then: Motors 40 and 40. Under Else: Motors 40 and 10.'], why: ['Allebei op zwart: recht op de lijn, dus rechtdoor. Alleen rechts op zwart: de auto is naar links afgedwaald, dus bijsturen naar rechts.', 'Both on black: straight on the line, so go straight. Only right on black: the car drifted left, so steer to the right.'] },
      { text: ['Zet bij de buitenste Anders: Motoren 10 en 40.', 'Under the outer Else put: Motors 10 and 40.'], why: ['Rechts ziet wit: de auto is naar rechts afgedwaald, dus bijsturen naar links.', 'Right sees white: the car drifted right, so steer to the left.'] },
    ],
    snap: ['De auto stuurt de hele tijd een beetje bij: te ver links, dan naar rechts; te ver rechts, dan naar links. Zo blijft hij op de lijn, ook in bochten. Robots in fabrieken en magazijnen rijden vaak precies zo.', 'The car keeps steering back a little: too far left, then right; too far right, then left. That way it stays on the line, even in curves. Robots in factories and warehouses often drive exactly like this.'],
    challenge: ['Maak de auto sneller. Tot welke snelheid blijft hij op de lijn in de bochten?', 'Make the car faster. Up to which speed does it stay on the line in the curves?'],
    real: ['Plak met zwarte isolatietape een rondje op een witte vloer of groot vel papier. De auto rijdt rond over de tape.', 'Stick a loop of black electrical tape on a white floor or a large sheet of paper. The car drives round over the tape.'],
    levels: {
      bouwer: { learn: ['Lijnvolgen met twee reflectiesensoren: een eenvoudige regelaar met drie toestanden.', 'Line following with two reflectance sensors: a simple controller with three states.'], snap: ['Een lijnvolger is een infrarood-LED met een lichtsensor: wit weerkaatst veel licht, zwart weinig. Met twee sensoren heb je drie toestanden: op de lijn, links ernaast, rechts ernaast.', 'A line sensor is an infrared LED with a light sensor: white reflects a lot of light, black little. With two sensors you have three states: on the line, left of it, right of it.'] },
      maker: { learn: ['Een discrete regelaar op twee binaire sensoren en de stap naar een PID-lijnvolger.', 'A discrete controller on two binary sensors and the step towards a PID line follower.'], snap: ['Met binaire sensoren zigzagt de auto rond de lijn. Met een rij analoge sensoren krijg je een positiefout als getal, en kan een PID-regelaar vloeiend sturen: snelheid_l/r = basis ± (Kp·e + Kd·Δe).', 'With binary sensors the car zigzags around the line. With an array of analogue sensors you get a position error as a number, and a PID controller can steer smoothly: speed_l/r = base ± (Kp·e + Kd·Δe).'] },
    },
    inputs: [],
    world: { w: 200, h: 140, walls: room(200, 140), line: LINE_TRACK, start: { x: 170, y: 70, h: 90 } },
    solution: P({ steeds: FOLLOW }),
    check: (fresh) => {
      const r = fresh(); let worst = 0;
      for (let t = 0; t < 40000; t += 100) { r.advance(100); worst = Math.max(worst, lineDistance(r.robot!.world, r.robot!.x, r.robot!.y)); if (r.robot!.odo > 380) break; }
      const car = r.robot!;
      if (car.odo < 20) return ['De auto rijdt bijna niet. Staan de motorblokken in Steeds?', 'The car hardly moves. Are the motor blocks in Forever?'];
      if (worst > 8 || car.bumps) return ['De auto raakt de lijn kwijt. Stuurt hij naar rechts als alleen lijn rechts zwart ziet, en naar links als lijn rechts wit ziet?', 'The car loses the line. Does it steer right when only line right sees black, and left when line right sees white?'];
      if (car.odo < 380) return ['De auto blijft op de lijn, maar komt niet een heel rondje ver. Rijdt hij snel genoeg?', 'The car stays on the line, but does not get a whole lap. Does it drive fast enough?'];
      return null;
    },
  },
  {
    slug: 'soepel-bijsturen', chapter: 'lijn', path: 'robots',
    title: ['Soepel door de bocht', 'Smoothly round the bend'],
    goal: ['Laat de auto een lijn met scherpe hoeken volgen, een heel rondje lang, zonder de lijn kwijt te raken.', 'Make the car follow a line with sharp corners, for a whole lap, without losing the line.'],
    what: ['Dit parcours heeft scherpe hoeken, naar rechts en naar links. Met je lijnvolger uit Volg de lijn schiet de auto in een hoek voorbij de lijn. Dan zien beide lijnvolgers wit en weet hij niet meer welke kant hij op moet. Daarom stuur je zacht bij als hij een beetje ernaast zit, en hard als hij er helemaal naast zit. En de auto onthoudt aan welke kant hij de lijn het laatst zag.', 'This track has sharp corners, to the right and to the left. With your line follower from Follow the line, the car shoots past the line in a corner. Then both line sensors see white and it no longer knows which way to go. So you steer gently when it is a little off, and hard when it is completely off. And the car remembers on which side it last saw the line.'],
    learn: ['Hoe verder de auto van de lijn af is, hoe harder hij moet sturen. Met een variabele onthoudt hij waar de lijn was, ook als hij hem even niet ziet.', 'The further the car is off the line, the harder it has to steer. With a variable it remembers where the line was, even when it briefly cannot see it.'],
    steps: [
      { text: ['Zet in Steeds een Als … anders met de vraag Sensor lijn links. Zet bij Dan nog een Als … anders met Sensor lijn rechts, en daarin bij Dan: Motoren 50 en 50.', 'Put an If … else with the question Sensor line left in Forever. Under Then put another If … else with Sensor line right, and under its Then: Motors 50 and 50.'], why: ['Allebei zwart: de auto staat recht op de lijn en rijdt rechtdoor.', 'Both black: the car is straight on the line and drives straight ahead.'] },
      { text: ['Zet bij de binnenste Anders: Motoren 30 en 50, en Zet links op 1.', 'Under the inner Else put: Motors 30 and 50, and Set left to 1.'], why: ['Alleen links ziet zwart: de lijn ligt een beetje links. Het linkerwiel gaat wat langzamer, zodat de auto zacht naar links stuurt. En de auto onthoudt: de lijn lag links.', 'Only left sees black: the line is a little to the left. The left wheel goes a bit slower, so the car steers gently to the left. And the car remembers: the line was on the left.'] },
      { text: ['Zet bij de buitenste Anders een Als … anders met Sensor lijn rechts. Bij Dan: Motoren 50 en 30, en Zet links op 0.', 'Under the outer Else put an If … else with Sensor line right. Under Then: Motors 50 and 30, and Set left to 0.'], why: ['Alleen rechts ziet zwart: zacht naar rechts sturen, en onthouden dat de lijn rechts lag.', 'Only right sees black: steer gently to the right, and remember that the line was on the right.'] },
      { text: ['Zet bij de laatste Anders een Als … anders met links = 1. Bij Dan: Motoren -20 en 50. Bij Anders: Motoren 50 en -20.', 'Under the last Else put an If … else with left = 1. Under Then: Motors -20 and 50. Under Else: Motors 50 and -20.'], why: ['Beide zien wit: de auto is de lijn kwijt. Hij draait hard terug naar de kant waar de lijn het laatst lag; het ene wiel gaat zelfs achteruit.', 'Both see white: the car has lost the line. It turns hard back to the side where the line was last; one wheel even goes backwards.'] },
    ],
    snap: ['Een beetje ernaast: een beetje sturen. Helemaal ernaast: hard sturen, naar de kant die de auto heeft onthouden. Zo rijdt hij rustig over het rechte stuk en haalt hij toch de scherpe hoeken. Harder bijsturen naarmate je verder ernaast zit, zo werkt bijna elke regeling, ook de cruise control die een auto op snelheid houdt.', 'A little off: steer a little. Completely off: steer hard, towards the side the car remembered. That way it drives calmly along the straight part and still makes the sharp corners. Steering harder the further off you are is how almost every control system works, including the cruise control that keeps a car at speed.'],
    challenge: ['Maak de auto sneller: 70 op het rechte stuk. Tot welke snelheid haalt hij nog elke hoek?', 'Make the car faster: 70 on the straight part. Up to which speed does it still make every corner?'],
    real: ['Plak met zwarte isolatietape een rechthoek met een punt erin op een witte vloer. De auto volgt de lijn, ook door de scherpe hoeken.', 'Stick a rectangle with a point in it on a white floor with black electrical tape. The car follows the line, even through the sharp corners.'],
    levels: {
      bouwer: { learn: ['Een regelaar met meer standen: hoe groter de afwijking, hoe harder je stuurt, plus een geheugen voor de richting.', 'A controller with more states: the bigger the deviation, the stronger the correction, plus a memory for the direction.'], snap: ['Met twee lijnvolgers heb je vier toestanden: op de lijn, een beetje links, een beetje rechts en kwijt. Voor kwijt gebruik je de laatst bekende kant. Dit is een stap naar een regelaar die even hard meegroeit met de afwijking (P-regelaar): hoe verder ernaast, hoe harder sturen.', 'With two line sensors you have four states: on the line, a little left, a little right and lost. For lost you use the last known side. This is a step towards a proportional controller (P controller): the correction grows with the deviation.'] },
      maker: { learn: ['P-regeling nadoen met sensoren die alleen 0 of 1 geven, en een geheugen voor de toestand als de lijn kwijt is.', 'Copying P control with sensors that only give 0 or 1, and a memory for the state when the line is lost.'], snap: ['Met analoge sensoren schat je de positie als getal e en stuur je met v_l/r = basis ∓ Kp·e. Met sensoren die alleen 0 of 1 geven, doe je dat na in een paar stappen. De variabele links is een eenvoudige schatting: zonder meting gebruik je de laatste. Te hard sturen laat de auto steeds heen en weer gaan; een D-term (hoe snel e verandert) dempt dat.', 'With analogue sensors you estimate the position as a number e and steer with v_l/r = base ∓ Kp·e. With sensors that only give 0 or 1, you copy that in a few steps. The variable left is a simple estimate: without a reading you use the last one. Steering too hard makes the car swing; a D term (how fast e changes) damps that.'] },
    },
    inputs: [],
    world: { w: 200, h: 140, walls: room(200, 140), line: CORNER_TRACK, start: { x: 170, y: 70, h: 90 } },
    solution: P({ steeds: SMOOTH }),
    check: (fresh) => {
      const r = fresh(), { worst } = lap(r, 430, 60000), car = r.robot!;
      if (car.odo < 20) return ['De auto rijdt bijna niet. Staan de motorblokken in Steeds?', 'The car hardly moves. Are the motor blocks in Forever?'];
      if (worst > 6 || car.bumps) return ['De auto raakt de lijn kwijt in een hoek. Onthoudt hij met links aan welke kant de lijn lag, en draait hij hard die kant op als beide lijnvolgers wit zien?', 'The car loses the line in a corner. Does it remember with left on which side the line was, and does it turn hard that way when both line sensors see white?'];
      if (car.odo < 430) return ['De auto blijft op de lijn, maar komt geen heel rondje ver. Rijdt hij snel genoeg?', 'The car stays on the line, but does not get a whole lap. Does it drive fast enough?'];
      return null;
    },
  },
  {
    slug: 'uit-het-doolhof', chapter: 'beslissen', path: 'robots',
    title: ['Uit het doolhof', 'Out of the maze'],
    goal: ['Laat de auto zelf de weg uit een gang met bochten vinden, tot bij de vlag.', 'Make the car find its own way out of a corridor with turns, to the flag.'],
    what: ['Je vertelt de auto niet waar de bochten zitten. Hij rijdt, kijkt, en draait als er een muur is.', 'You do not tell the car where the turns are. It drives, looks, and turns when there is a wall.'],
    learn: ['Een robot met een paar eenvoudige regels kan een weg vinden die jij nooit hebt uitgestippeld.', 'A robot with a few simple rules can find a route you never planned.'],
    steps: [
      { text: ['Zet in Steeds een Als … anders met de vraag Sensor afstand < 12.', 'Put an If … else with the question Sensor distance < 12 in Forever.'], why: ['Is er een muur vlak voor de auto?', 'Is there a wall right in front of the car?'] },
      { text: ['Bij Dan: Motoren 30 en -30, en Wacht 700.', 'Under Then: Motors 30 and -30, and Wait 700.'], why: ['Muur? Dan een kwartslag naar rechts draaien, zoals in het vierkant.', 'Wall? Then turn a quarter to the right, as in the square.'] },
      { text: ['Bij Anders: Motoren 40 en 40.', 'Under Else: Motors 40 and 40.'], why: ['Geen muur? Dan gewoon rechtdoor.', 'No wall? Then just go straight.'] },
    ],
    snap: ['Twee regels, rechtdoor tot de muur en dan rechtsaf, brengen de auto door deze gang. Hij weet niet hoe de gang loopt: hij reageert op wat hij ziet. Zo werken veel robotstofzuigers ook, met wat meer regels.', 'Two rules, straight on until the wall and then turn right, bring the car through this corridor. It does not know how the corridor runs: it reacts to what it sees. Many robot vacuum cleaners work this way too, with a few more rules.'],
    challenge: ['Wat gebeurt er als de gang ook een bocht naar links heeft? Welke regel heb je dan nodig?', 'What happens if the corridor also has a turn to the left? Which rule do you need then?'],
    real: ['Bouw met boeken of dozen een gang met twee bochten naar rechts. De auto rijdt erdoorheen.', 'Build a corridor with two right turns from books or boxes. The car drives through it.'],
    levels: {
      bouwer: { learn: ['Reactief gedrag: regels die direct op sensorwaarden reageren, zonder kaart.', 'Reactive behaviour: rules that respond directly to sensor values, without a map.'], snap: ['Dit is een reactieve robot: geen kaart, geen plan, alleen regels op wat hij nu meet. Simpel en robuust, maar in een doolhof met bochten twee kanten op heb je meer nodig, bijvoorbeeld de rechterhandregel met een sensor opzij.', 'This is a reactive robot: no map, no plan, just rules on what it measures now. Simple and robust, but in a maze with turns both ways you need more, for example the right-hand rule with a sensor on the side.'] },
      maker: { learn: ['Reactief gedrag (direct reageren op sensoren) tegenover vooruit plannen met een kaart.', 'Reactive behaviour (responding directly to sensors) versus planning ahead with a map.'], snap: ['Reactieve robots koppelen sensoren direct aan acties: eenvoudig en snel. Voor echte navigatie heb je ook een kaart nodig en moet de robot weten waar hij is, zoals met SLAM, zodat hij een route kan plannen.', 'Reactive robots couple sensors directly to actions: simple and fast. For real navigation you also need a map, and the robot must know where it is, as with SLAM, so it can plan a route.'] },
    },
    inputs: [],
    /* Een gang die omhoog gaat, dan naar rechts en dan omlaag: twee keer rechtsaf. */
    world: { w: 150, h: 130, walls: [...room(150, 130), { x1: 40, y1: 130, x2: 40, y2: 40 }, { x1: 40, y1: 40, x2: 110, y2: 40 }, { x1: 110, y1: 40, x2: 110, y2: 130 }], flag: { x: 130, y: 110, r: 9 }, start: { x: 20, y: 115, h: -90 } },
    solution: P({ steeds: [{ k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: 'afstand' }, b: { k: 'getal', v: 12 } }, dan: [{ k: 'motoren', l: 30, r: -30 }, { k: 'wacht', ms: 700 }], anders: [{ k: 'motoren', l: 40, r: 40 }] }] }),
    check: (fresh) => {
      const r = fresh();
      for (let t = 0; t < 40000; t += 100) { r.advance(100); if (near(r, 130, 110, 9)) return null; }
      const car = r.robot!;
      if (car.odo < 20) return ['De auto rijdt bijna niet. Zet Motoren 40 en 40 bij Anders.', 'The car hardly moves. Put Motors 40 and 40 under Else.'];
      if (car.bumps > 2) return ['De auto botst steeds. Draait hij als Sensor afstand kleiner is dan 12, en wacht hij lang genoeg om een kwartslag te maken?', 'The car keeps bumping. Does it turn when Sensor distance is less than 12, and wait long enough to make a quarter turn?'];
      return ['De auto komt niet bij de vlag. Draait hij een kwartslag naar rechts bij een muur?', 'The car does not reach the flag. Does it turn a quarter to the right at a wall?'];
    },
  },
  {
    slug: 'bezorgrobot', chapter: 'eindproject', path: 'robots',
    title: ['De bezorgrobot', 'The delivery robot'],
    goal: ['Volg de lijn naar het pakje, stop er net voor en laat een vinkje zien: bezorgd!', 'Follow the line to the parcel, stop just in front of it and show a tick: delivered!'],
    what: ['Je combineert lijn volgen en afstand meten. Op de lijn staat een pakje. De auto volgt de lijn en stopt netjes voor het pakje.', 'You combine line following and measuring distance. A parcel stands on the line. The car follows the line and stops neatly in front of the parcel.'],
    learn: ['Een robot doet vaak meer dingen tegelijk. De belangrijkste regel, niet botsen, komt eerst.', 'A robot often does several things at once. The most important rule, do not crash, comes first.'],
    steps: [
      { text: ['Zet in Steeds een Als … anders met de vraag Sensor afstand < 10.', 'Put an If … else with the question Sensor distance < 10 in Forever.'], why: ['Eerst kijken of er iets vlak voor de auto staat. Dat gaat voor alles.', 'First check whether something is right in front of the car. That comes before anything else.'] },
      { text: ['Bij Dan: Stop de motoren en Toon plaatje Ja.', 'Under Then: Stop the motors and Show picture Yes.'], why: ['Pakje bereikt: stoppen en laten zien dat het bezorgd is.', 'Parcel reached: stop and show that it has been delivered.'] },
      { text: ['Bij Anders: zet je lijnvolger uit de les Volg de lijn, met de twee als-blokken.', 'Under Else: put your line follower from the lesson Follow the line, with the two if blocks.'], why: ['Geen pakje in de buurt? Dan gewoon de lijn volgen.', 'No parcel nearby? Then just follow the line.'] },
    ],
    snap: ['Je robot heeft nu een rangorde: eerst veilig, dan de taak. Zo zijn echte robots gebouwd: een noodstop of botsingscheck gaat altijd voor op wat de robot verder aan het doen is.', 'Your robot now has an order of priority: safety first, then the task. Real robots are built this way: an emergency stop or crash check always comes before whatever else the robot is doing.'],
    challenge: ['Laat de robot na het bezorgen even wachten, omdraaien en terug naar het begin rijden.', 'After delivering, make the robot wait a moment, turn round and drive back to the start.'],
    real: ['Zet een doosje op je tape-lijn. De auto volgt de lijn, stopt voor het doosje en toont een vinkje.', 'Put a small box on your tape line. The car follows the line, stops in front of the box and shows a tick.'],
    levels: {
      bouwer: { learn: ['Gedrag met prioriteit: een veiligheidsregel die de taak onderbreekt.', 'Prioritised behaviour: a safety rule that interrupts the task.'], snap: ['Het buitenste als-blok heeft voorrang op alles erin. In de robotica heet dat een prioriteitsarbiter: elk gedrag stelt iets voor, het belangrijkste wint.', 'The outer if block takes precedence over everything inside it. In robotics this is called a priority arbiter: each behaviour proposes something, the most important one wins.'] },
      maker: { learn: ['Een toestandsmachine met prioriteiten, en waarom veiligheidslogica het dichtst bij de actuator hoort.', 'A state machine with priorities, and why safety logic belongs closest to the actuator.'], snap: ['Netter is een expliciete toestandsmachine (VOLGEN, BEZORGD) zodat de auto na het stoppen niet weer gaat rijden als iemand het pakje weghaalt. Echte systemen zetten de noodstop bovendien los van de hoofdlus, bijvoorbeeld in een interrupt of watchdog.', 'Cleaner is an explicit state machine (FOLLOWING, DELIVERED) so the car does not drive off again when someone removes the parcel. Real systems also keep the emergency stop separate from the main loop, for example in an interrupt or watchdog.'] },
    },
    inputs: [],
    world: { w: 200, h: 140, walls: [...room(200, 140), ...box(96, 18, 8, 8)], line: LINE_TRACK, start: { x: 170, y: 70, h: 90 } },
    solution: P({ steeds: [{ k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: 'afstand' }, b: { k: 'getal', v: 10 } }, dan: [{ k: 'stop' }, { k: 'plaatje', p: 'ja' }], anders: FOLLOW }] }),
    check: (fresh) => {
      const r = fresh(); drive(r, 40000);
      const car = r.robot!;
      if (car.bumps) return ['De auto botst tegen het pakje. Komt de vraag Sensor afstand < 10 als eerste, met Stop de motoren bij Dan?', 'The car hits the parcel. Does the question Sensor distance < 10 come first, with Stop the motors under Then?'];
      if (car.moving || !near(r, 100, 22, 22)) return ['De auto komt niet bij het pakje aan. Volgt hij de lijn bij Anders, zoals in Volg de lijn?', 'The car does not reach the parcel. Does it follow the line under Else, as in Follow the line?'];
      if (!isImage(r.board.leds, 'ja')) return ['De auto stopt netjes, maar laat geen vinkje zien. Zet Toon plaatje Ja bij Dan.', 'The car stops neatly, but shows no tick. Put Show picture Yes under Then.'];
      return null;
    },
  },
];

/** Speelvelden voor het robotlab en de uitdagingen. */
export interface RobotWorldDef { key: string; name: [string, string]; world: World }
export const ROBOT_WORLDS: RobotWorldDef[] = [
  { key: 'kamer', name: ['Lege kamer', 'Empty room'], world: { w: 200, h: 140, walls: room(200, 140), start: { x: 60, y: 40, h: 0 } } },
  { key: 'lijn', name: ['Lijnparcours', 'Line track'], world: { w: 200, h: 140, walls: room(200, 140), line: LINE_TRACK, start: { x: 170, y: 70, h: 90 } } },
  { key: 'hoeken', name: ['Lijn met hoeken', 'Line with corners'], world: { w: 200, h: 140, walls: room(200, 140), line: CORNER_TRACK, start: { x: 170, y: 70, h: 90 } } },
  { key: 'doolhof', name: ['Doolhof', 'Maze'], world: ROBOT_LESSONS.find((l) => l.slug === 'uit-het-doolhof')!.world! },
  { key: 'garage', name: ['Garage', 'Garage'], world: { w: 160, h: 60, walls: room(160, 60, [{ x1: 20, y1: 16, x2: 62, y2: 16 }, { x1: 20, y1: 44, x2: 62, y2: 44 }, { x1: 20, y1: 16, x2: 20, y2: 44 }]), flag: { x: 40, y: 30, r: 8 }, start: { x: 110, y: 30, h: 0 } } },
  { key: 'blokken', name: ['Kamer met blokken', 'Room with blocks'], world: { w: 200, h: 140, walls: room(200, 140, [...box(60, 30, 16, 16), ...box(130, 80, 20, 14), ...box(40, 95, 14, 20)]), start: { x: 100, y: 70, h: 0 } } },
];
export const robotWorld = (key: string): RobotWorldDef => ROBOT_WORLDS.find((w) => w.key === key) ?? ROBOT_WORLDS[0];
