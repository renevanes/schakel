import { codeles } from '../../codeles.ts';
import { P, drive, near, room } from './hulp.ts';

export default codeles({
  slug: 'rij-naar-de-vlag', hoofdstuk: 'rijden', pad: 'robots',
  titel: ['Rij naar de vlag', 'Drive to the flag'],
  doel: ['Laat de auto rechtdoor naar de vlag rijden en daar stoppen, zonder tegen de muur te botsen.', 'Make the car drive straight to the flag and stop there, without hitting the wall.'],
  wat: ['Je robotauto heeft twee motoren, één per wiel. Jouw bordje zet ze aan, wacht, en zet ze weer uit.', 'Your robot car has two motors, one per wheel. Your board switches them on, waits, and switches them off again.'],
  leer: ['Hoe ver de auto rijdt, hangt af van hoe snel en hoe lang. Afstand is snelheid keer tijd.', 'How far the car drives depends on how fast and how long. Distance is speed times time.'],
  stappen: [
    { text: ['Zet in Bij start het blok Motoren met links 50 en rechts 50.', 'Put the block Motors with left 50 and right 50 in On start.'], why: ['Beide wielen even snel vooruit: de auto rijdt rechtdoor. 100 is de hoogste snelheid. De motoren blijven aan staan tot je programma iets anders zegt. Dit blok start dus het rijden, en wacht zelf nergens op.', 'Both wheels forward at the same speed: the car drives straight. 100 is the top speed. The motors stay on until your program says something else. So this block starts the driving, and does not wait for anything.'] },
    { text: ['Zet eronder Wacht. Hoe lang moet de auto rijden? Probeer het uit.', 'Put Wait below it. How long must the car drive? Try it out.'], why: ['Bij snelheid 50 rijdt de auto 15 centimeter per seconde. De vlag staat 45 centimeter verder. Deel 45 door 15 en je weet hoeveel seconden je nodig hebt. Tijdens het wachten rijdt de auto gewoon door.', 'At speed 50 the car drives 15 centimetres per second. The flag is 45 centimetres further. Divide 45 by 15 and you know how many seconds you need. While the program waits, the car simply keeps driving.'] },
    { text: ['Zet eronder Stop de motoren.', 'Put Stop the motors below it.'], why: ['Zonder stop blijft de auto rijden tot hij tegen de muur botst. De auto weet niet waar de vlag is. Hij rijdt alleen een vaste tijd, dus de plek waar hij stopt hangt af van jouw getal.', 'Without a stop the car keeps going until it hits the wall. The car does not know where the flag is. It only drives for a fixed time, so where it stops depends on your number.'] },
  ],
  snap: ['Afstand is snelheid keer tijd. 15 centimeter per seconde, 3 seconden lang, is 45 centimeter. Zo rekent een robot uit hoe lang hij moet rijden, zonder iets te zien.', 'Distance is speed times time. 15 centimetres per second for 3 seconds is 45 centimetres. That is how a robot works out how long to drive, without seeing anything.'],
  uitdaging: ['Rij er twee keer zo snel heen. Hoe lang moet je dan wachten?', 'Drive there twice as fast. How long do you have to wait then?'],
  echt: ['De auto rijdt een stukje rechtdoor en stopt. Leg een vlag of een blokje neer en kijk hoe dicht je komt.', 'The car drives a little way straight and stops. Put down a flag or a block and see how close you get.'],
  niveaus: {
    bouwer: { learn: ['Open-lusbesturing: rijden op tijd, zonder te meten waar je bent.', 'Open-loop control: driving by time, without measuring where you are.'], snap: ['Dit heet open-lusbesturing: de auto rijdt op tijd en controleert niets. Een lege batterij of een gladde vloer maakt de afstand al anders. Daarom krijgen robots sensoren.', 'This is called open-loop control: the car drives by time and checks nothing. A flat battery or a slippery floor already changes the distance. That is why robots get sensors.'] },
    maker: { learn: ['Dead reckoning op tijd, de kinematica van een differentiële aandrijving en de foutbronnen.', 'Dead reckoning by time, the kinematics of a differential drive and its error sources.'], snap: ['v = (v_l + v_r) / 2. Zonder wielencoders is elke afwijking in motorkarakteristiek, batterijspanning en slip ongecorrigeerd; de fout groeit met de afstand. Wielencoders of een IMU sluiten de lus.', 'v = (v_l + v_r) / 2. Without wheel encoders every deviation in motor characteristics, battery voltage and slip goes uncorrected; the error grows with distance. Wheel encoders or an IMU close the loop.'] },
  },
  invoer: [],
  wereld: { w: 120, h: 60, walls: room(120, 60), flag: { x: 75, y: 30, r: 7 }, start: { x: 30, y: 30, h: 0 } },
  oplossing: P({ start: [{ k: 'motoren', l: 50, r: 50 }, { k: 'wacht', ms: 3000 }, { k: 'stop' }] }),
  controle: (fresh) => {
    const r = fresh(); drive(r, 8000);
    const car = r.robot!;
    if (car.bumps) return ['De auto botst tegen de muur. Zet Stop de motoren na het wachten, of wacht korter.', 'The car hits the wall. Put Stop the motors after the wait, or wait less.'];
    if (car.odo < 5) return ['De auto rijdt niet. Zet Motoren met links 50 en rechts 50 in Bij start.', 'The car does not drive. Put Motors with left 50 and right 50 in On start.'];
    if (!near(r, 75, 30, 7)) return [car.x < 75 ? 'De auto stopt te vroeg, nog voor de vlag. Wacht wat langer.' : 'De auto rijdt voorbij de vlag. Wacht wat korter.', car.x < 75 ? 'The car stops too early, before the flag. Wait a bit longer.' : 'The car drives past the flag. Wait a bit less.'];
    return null;
  },
  kern: [
    ["Afstand is snelheid keer tijd.","Distance is speed times time."],
    ["Hoe sneller of hoe langer de motoren draaien, hoe verder de auto rijdt.","The faster or longer the motors turn, the further the car drives."],
    ["Na het rijden moet je de motoren zelf weer stoppen.","After driving you have to stop the motors yourself."],
  ],
});
