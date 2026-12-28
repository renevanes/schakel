import { codeles } from '../../codeles.ts';
import { P, drive, near, room } from './hulp.ts';

export default codeles({
  slug: 'rij-een-vierkant', hoofdstuk: 'bochten', pad: 'robots',
  titel: ['Rij een vierkant', 'Drive a square'],
  doel: ['Laat de auto een vierkant rijden en terugkomen waar hij begon.', 'Make the car drive a square and come back to where it started.'],
  wat: ['Een auto zonder stuur draait door de wielen verschillend te laten draaien. Vier keer rechtdoor en vier keer een kwartslag is een vierkant.', 'A car without a steering wheel turns by spinning the wheels differently. Four times straight and four quarter turns make a square.'],
  leer: ['Draait het linkerwiel vooruit en het rechterwiel achteruit, dan draait de auto op zijn plek naar rechts.', 'If the left wheel goes forward and the right wheel backward, the car turns on the spot to the right.'],
  stappen: [
    { text: ['Zet in Bij start een Herhaal 4 keer.', 'Put a Repeat 4 times in On start.'], why: ['Een vierkant heeft vier gelijke zijden en vier gelijke hoeken: één keer bedenken, vier keer doen. Zonder herhaalblok zou je hetzelfde rijtje vier keer moeten neerzetten. Verander je dan iets, dan moet dat ook vier keer.', 'A square has four equal sides and four equal corners: think it out once, do it four times. Without a repeat block you would have to place the same list four times. If you change something, you have to do that four times too.'] },
    { text: ['Zet erin: Motoren 50 en 50, Wacht 2000. Dat is één zijde.', 'Inside put: Motors 50 and 50, Wait 2000. That is one side.'], why: ['Twee seconden op snelheid 50 is 30 centimeter. Wil je een groter vierkant, dan verander je alleen dit getal. Alle vier de zijden worden dan vanzelf even lang.', 'Two seconds at speed 50 is 30 centimetres. If you want a bigger square, you only change this number. All four sides then become equally long by themselves.'] },
    { text: ['Zet eronder: Motoren links 30 en rechts -30, Wacht 700. Dat is één hoek.', 'Below that put: Motors left 30 and right -30, Wait 700. That is one corner.'], why: ['De wielen draaien tegen elkaar in, dus de auto draait op zijn plek. 700 milliseconden is ongeveer een kwartslag. Draait de auto te ver of te weinig, dan sluit het vierkant niet. Pas dan de wachttijd een klein beetje aan.', 'The wheels turn against each other, so the car spins on the spot. 700 milliseconds is about a quarter turn. If the car turns too far or not far enough, the square does not close. Then adjust the waiting time a little.'] },
    { text: ['Zet na het herhaalblok Stop de motoren.', 'Put Stop the motors after the repeat block.'], why: ['Na vier zijden en vier hoeken is het vierkant klaar. De auto staat dan weer ongeveer waar hij begon, met zijn neus dezelfde kant op. Zo zie je of alle hoeken klopten.', 'After four sides and four corners the square is done. The car is then roughly back where it began, facing the same way. That shows you whether all the corners were right.'] },
  ],
  snap: ['Een bocht maak je door de wielen anders te laten draaien. Tegen elkaar in: draaien op de plek. Eén sneller dan de ander: een ruime bocht. Herhaal 4 keer maakt van één zijde en één hoek een vierkant.', 'You make a turn by spinning the wheels differently. Against each other: turning on the spot. One faster than the other: a wide curve. Repeat 4 times turns one side and one corner into a square.'],
  uitdaging: ['Rij een driehoek. Hoeveel keer herhaal je, en hoe lang draai je dan?', 'Drive a triangle. How many times do you repeat, and how long do you turn?'],
  echt: ['De auto rijdt een vierkant van ongeveer 30 bij 30 centimeter. Op een echte vloer komt hij meestal net niet precies terug: kijk hoeveel hij scheef gaat.', 'The car drives a square of about 30 by 30 centimetres. On a real floor it usually does not come back exactly: see how far off it goes.'],
  niveaus: {
    bouwer: { learn: ['Differentiële besturing: draaisnelheid hangt af van het verschil tussen de wielen.', 'Differential steering: turning speed depends on the difference between the wheels.'], snap: ['Draaisnelheid = (v_links − v_rechts) / wielafstand. Met 9 cm/s per wiel tegen elkaar in en 8 cm wielafstand is dat 2,25 radialen per seconde: een kwartslag (1,57 rad) duurt dan 0,7 seconde.', 'Turning speed = (v_left − v_right) / wheelbase. With 9 cm/s per wheel against each other and an 8 cm wheelbase that is 2.25 radians per second: a quarter turn (1.57 rad) then takes 0.7 seconds.'] },
    maker: { learn: ['Kinematica van een differential drive en hoe hoekfouten zich opstapelen.', 'Kinematics of a differential drive and how angle errors accumulate.'], snap: ['ω = (v_l − v_r) / L. Een hoekfout van een paar graden per bocht wordt na vier bochten een flinke positiefout, omdat elke zijde in een verkeerde richting rijdt. Daarom corrigeren echte robots met een gyroscoop of kompas.', 'ω = (v_l − v_r) / L. An angle error of a few degrees per turn becomes a sizeable position error after four turns, because each side runs in a slightly wrong direction. That is why real robots correct with a gyroscope or compass.'] },
  },
  invoer: [],
  wereld: { w: 110, h: 110, walls: room(110, 110), start: { x: 25, y: 25, h: 0 } },
  oplossing: P({ start: [{ k: 'herhaal', n: 4, body: [{ k: 'motoren', l: 50, r: 50 }, { k: 'wacht', ms: 2000 }, { k: 'motoren', l: 30, r: -30 }, { k: 'wacht', ms: 700 }] }, { k: 'stop' }] }),
  controle: (fresh) => {
    const r = fresh(); drive(r, 15000);
    const car = r.robot!, xs = car.trail.map((q) => q[0]), ys = car.trail.map((q) => q[1]);
    const wide = Math.max(...xs) - Math.min(...xs), tall = Math.max(...ys) - Math.min(...ys);
    if (car.bumps) return ['De auto botst tegen een muur. Draait hij wel een kwartslag bij elke hoek?', 'The car hits a wall. Does it really turn a quarter at each corner?'];
    if (car.moving) return ['De auto blijft rijden. Zet Stop de motoren na het herhaalblok.', 'The car keeps driving. Put Stop the motors after the repeat block.'];
    if (wide < 20 || tall < 20) return ['Ik zie geen vierkant: de auto komt niet in twee richtingen ver genoeg. Rijdt hij vier zijden met een hoek ertussen?', 'I see no square: the car does not get far enough in two directions. Does it drive four sides with a corner between them?'];
    if (!near(r, 25, 25, 12)) return ['Bijna! De auto komt niet terug bij het begin. Is elke hoek precies een kwartslag? Probeer de wachttijd van de bocht iets aan te passen.', 'Almost! The car does not come back to the start. Is every corner exactly a quarter turn? Try adjusting the wait time of the turn a little.'];
    return null;
  },
  kern: [
    ["Linkerwiel vooruit en rechterwiel achteruit laat de auto op zijn plek draaien.","Left wheel forward and right wheel backward make the car turn on the spot."],
    ["Hoe lang je draait, bepaalt hoe groot de hoek wordt.","How long you turn decides how big the angle is."],
    ["Een vierkant is vier keer hetzelfde stuk: rechtdoor en een kwartslag draaien.","A square is the same piece four times: straight ahead and a quarter turn."],
  ],
});
