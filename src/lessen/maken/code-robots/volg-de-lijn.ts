import { codeles } from '../../codeles.ts';
import { FOLLOW, LINE_TRACK, P, room } from './hulp.ts';
import { lineDistance } from '../../../code-core.ts';

export default codeles({
  slug: 'volg-de-lijn', hoofdstuk: 'lijn', pad: 'robots',
  titel: ['Volg de lijn', 'Follow the line'],
  doel: ['Laat de auto een zwarte lijn volgen, een heel rondje lang.', 'Make the car follow a black line, for a whole lap.'],
  wat: ['Onder de auto zitten twee lijnvolgers: lichtjes die zien of de vloer zwart of wit is. Daarmee houdt de auto zichzelf op de lijn.', 'Under the car are two line sensors: little lights that see whether the floor is black or white. With them the car keeps itself on the line.'],
  leer: ['Met twee sensoren weet de auto of hij links of rechts van de lijn afdwaalt, en stuurt hij bij.', 'With two sensors the car knows whether it drifts left or right of the line, and steers back.'],
  stappen: [
    { text: ['Zet in Steeds een Als … anders met de vraag Sensor lijn rechts.', 'Put an If … else with the question Sensor line right in Forever.'], why: ['Een lijnvolger geeft 1 op zwart en 0 op wit. 1 telt als ja. Het bordje stelt deze vraag vele keren per seconde. Daardoor kan de auto bijsturen voordat hij de lijn helemaal kwijt is.', 'A line sensor gives 1 on black and 0 on white. 1 counts as yes. The board asks this question many times a second. That lets the car steer before it has lost the line completely.'] },
    { text: ['Zet bij Dan nog een Als … anders met Sensor lijn links. Bij Dan: Motoren 40 en 40. Bij Anders: Motoren 40 en 10.', 'Under Then put another If … else with Sensor line left. Under Then: Motors 40 and 40. Under Else: Motors 40 and 10.'], why: ['Allebei op zwart: recht op de lijn, dus rechtdoor. Alleen rechts op zwart: de auto is naar links afgedwaald, dus bijsturen naar rechts. Sturen doe je dus zonder stuur: het wiel aan de binnenkant draait langzamer, en daardoor maakt de auto een bocht.', 'Both on black: straight on the line, so go straight. Only right on black: the car drifted left, so steer to the right. So you steer without a steering wheel: the wheel on the inside turns slower, and that makes the car take a bend.'] },
    { text: ['Zet bij de buitenste Anders: Motoren 10 en 40.', 'Under the outer Else put: Motors 10 and 40.'], why: ['Rechts ziet wit: de auto is naar rechts afgedwaald, dus bijsturen naar links. De auto slingert zo een beetje langs de lijn, van links naar rechts en terug. Dat hoort zo bij deze manier van sturen.', 'Right sees white: the car drifted right, so steer to the left. So the car weaves along the line a little, from left to right and back. That comes with this way of steering.'] },
  ],
  snap: ['De auto stuurt de hele tijd een beetje bij: te ver links, dan naar rechts; te ver rechts, dan naar links. Zo blijft hij op de lijn, ook in bochten. Robots in fabrieken en magazijnen rijden vaak precies zo.', 'The car keeps steering back a little: too far left, then right; too far right, then left. That way it stays on the line, even in curves. Robots in factories and warehouses often drive exactly like this.'],
  uitdaging: ['Maak de auto sneller. Tot welke snelheid blijft hij op de lijn in de bochten?', 'Make the car faster. Up to which speed does it stay on the line in the curves?'],
  echt: ['Plak met zwarte isolatietape een rondje op een witte vloer of groot vel papier. De auto rijdt rond over de tape.', 'Stick a loop of black electrical tape on a white floor or a large sheet of paper. The car drives round over the tape.'],
  niveaus: {
    bouwer: { learn: ['Lijnvolgen met twee reflectiesensoren: een eenvoudige regelaar met drie toestanden.', 'Line following with two reflectance sensors: a simple controller with three states.'], snap: ['Een lijnvolger is een infrarood-LED met een lichtsensor: wit weerkaatst veel licht, zwart weinig. Met twee sensoren heb je drie toestanden: op de lijn, links ernaast, rechts ernaast.', 'A line sensor is an infrared LED with a light sensor: white reflects a lot of light, black little. With two sensors you have three states: on the line, left of it, right of it.'] },
    maker: { learn: ['Een discrete regelaar op twee binaire sensoren en de stap naar een PID-lijnvolger.', 'A discrete controller on two binary sensors and the step towards a PID line follower.'], snap: ['Met binaire sensoren zigzagt de auto rond de lijn. Met een rij analoge sensoren krijg je een positiefout als getal, en kan een PID-regelaar vloeiend sturen: snelheid_l/r = basis ± (Kp·e + Kd·Δe).', 'With binary sensors the car zigzags around the line. With an array of analogue sensors you get a position error as a number, and a PID controller can steer smoothly: speed_l/r = base ± (Kp·e + Kd·Δe).'] },
  },
  invoer: [],
  wereld: { w: 200, h: 140, walls: room(200, 140), line: LINE_TRACK, start: { x: 170, y: 70, h: 90 } },
  oplossing: P({ steeds: FOLLOW }),
  controle: (fresh) => {
    const r = fresh(); let worst = 0;
    for (let t = 0; t < 40000; t += 100) { r.advance(100); worst = Math.max(worst, lineDistance(r.robot!.world, r.robot!.x, r.robot!.y)); if (r.robot!.odo > 380) break; }
    const car = r.robot!;
    if (car.odo < 20) return ['De auto rijdt bijna niet. Staan de motorblokken in Steeds?', 'The car hardly moves. Are the motor blocks in Forever?'];
    if (worst > 8 || car.bumps) return ['De auto raakt de lijn kwijt. Stuurt hij naar rechts als alleen lijn rechts zwart ziet, en naar links als lijn rechts wit ziet?', 'The car loses the line. Does it steer right when only line right sees black, and left when line right sees white?'];
    if (car.odo < 380) return ['De auto blijft op de lijn, maar komt niet een heel rondje ver. Rijdt hij snel genoeg?', 'The car stays on the line, but does not get a whole lap. Does it drive fast enough?'];
    return null;
  },
  kern: [
    ["Twee lijnsensoren zien of de auto links of rechts van de lijn afdwaalt.","Two line sensors see whether the car drifts left or right of the line."],
    ["Dwaalt hij af, dan stuurt hij de andere kant op bij.","If it drifts, it steers back the other way."],
    ["Door steeds te meten en bij te sturen volgt hij ook bochten.","By measuring and steering all the time it follows bends too."],
  ],
});
