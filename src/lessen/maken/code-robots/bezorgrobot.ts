import { codeles } from '../../codeles.ts';
import { FOLLOW, LINE_TRACK, P, drive, near, room } from './hulp.ts';
import { box, isImage } from '../../../code-core.ts';

export default codeles({
  slug: 'bezorgrobot', hoofdstuk: 'eindproject', pad: 'robots',
  titel: ['De bezorgrobot', 'The delivery robot'],
  doel: ['Volg de lijn naar het pakje, stop er net voor en laat een vinkje zien: bezorgd!', 'Follow the line to the parcel, stop just in front of it and show a tick: delivered!'],
  wat: ['Je combineert lijn volgen en afstand meten. Op de lijn staat een pakje. De auto volgt de lijn en stopt netjes voor het pakje.', 'You combine line following and measuring distance. A parcel stands on the line. The car follows the line and stops neatly in front of the parcel.'],
  leer: ['Een robot doet vaak meer dingen tegelijk. De belangrijkste regel, niet botsen, komt eerst.', 'A robot often does several things at once. The most important rule, do not crash, comes first.'],
  stappen: [
    { text: ['Zet in Steeds een Als … anders met de vraag Sensor afstand < 10.', 'Put an If … else with the question Sensor distance < 10 in Forever.'], why: ['Eerst kijken of er iets vlak voor de auto staat. Dat gaat voor alles. De volgorde van je vragen is belangrijk. Zou de auto eerst naar de lijn kijken, dan rijdt hij het pakje omver.', 'First check whether something is right in front of the car. That comes before anything else. The order of your questions matters. If the car looked at the line first, it would run into the parcel.'] },
    { text: ['Bij Dan: Stop de motoren en Toon plaatje Ja.', 'Under Then: Stop the motors and Show picture Yes.'], why: ['Pakje bereikt: stoppen en laten zien dat het bezorgd is. Haal je het pakje weg, dan is de afstand weer groot en rijdt de auto vanzelf verder langs de lijn.', 'Parcel reached: stop and show that it has been delivered. If you take the parcel away, the distance is large again and the car drives on along the line by itself.'] },
    { text: ['Bij Anders: zet je lijnvolger uit de les Volg de lijn, met de twee als-blokken.', 'Under Else: put your line follower from the lesson Follow the line, with the two if blocks.'], why: ['Geen pakje in de buurt? Dan gewoon de lijn volgen. Je gebruikt iets wat al werkt opnieuw, als deel van iets groters. Zo worden echte programma’s ook opgebouwd.', 'No parcel nearby? Then just follow the line. You reuse something that already works, as part of something bigger. Real programs are built up that way too.'] },
  ],
  snap: ['Je robot heeft nu een rangorde: eerst veilig, dan de taak. Zo zijn echte robots gebouwd: een noodstop of botsingscheck gaat altijd voor op wat de robot verder aan het doen is.', 'Your robot now has an order of priority: safety first, then the task. Real robots are built this way: an emergency stop or crash check always comes before whatever else the robot is doing.'],
  uitdaging: ['Laat de robot na het bezorgen even wachten, omdraaien en terug naar het begin rijden.', 'After delivering, make the robot wait a moment, turn round and drive back to the start.'],
  echt: ['Zet een doosje op je tape-lijn. De auto volgt de lijn, stopt voor het doosje en toont een vinkje.', 'Put a small box on your tape line. The car follows the line, stops in front of the box and shows a tick.'],
  niveaus: {
    bouwer: { learn: ['Gedrag met prioriteit: een veiligheidsregel die de taak onderbreekt.', 'Prioritised behaviour: a safety rule that interrupts the task.'], snap: ['Het buitenste als-blok heeft voorrang op alles erin. In de robotica heet dat een prioriteitsarbiter: elk gedrag stelt iets voor, het belangrijkste wint.', 'The outer if block takes precedence over everything inside it. In robotics this is called a priority arbiter: each behaviour proposes something, the most important one wins.'] },
    maker: { learn: ['Een toestandsmachine met prioriteiten, en waarom veiligheidslogica het dichtst bij de actuator hoort.', 'A state machine with priorities, and why safety logic belongs closest to the actuator.'], snap: ['Netter is een expliciete toestandsmachine (VOLGEN, BEZORGD) zodat de auto na het stoppen niet weer gaat rijden als iemand het pakje weghaalt. Echte systemen zetten de noodstop bovendien los van de hoofdlus, bijvoorbeeld in een interrupt of watchdog.', 'Cleaner is an explicit state machine (FOLLOWING, DELIVERED) so the car does not drive off again when someone removes the parcel. Real systems also keep the emergency stop separate from the main loop, for example in an interrupt or watchdog.'] },
  },
  invoer: [],
  wereld: { w: 200, h: 140, walls: [...room(200, 140), ...box(96, 18, 8, 8)], line: LINE_TRACK, start: { x: 170, y: 70, h: 90 } },
  oplossing: P({ steeds: [{ k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: 'afstand' }, b: { k: 'getal', v: 10 } }, dan: [{ k: 'stop' }, { k: 'plaatje', p: 'ja' }], anders: FOLLOW }] }),
  controle: (fresh) => {
    const r = fresh(); drive(r, 40000);
    const car = r.robot!;
    if (car.bumps) return ['De auto botst tegen het pakje. Komt de vraag Sensor afstand < 10 als eerste, met Stop de motoren bij Dan?', 'The car hits the parcel. Does the question Sensor distance < 10 come first, with Stop the motors under Then?'];
    if (car.moving || !near(r, 100, 22, 22)) return ['De auto komt niet bij het pakje aan. Volgt hij de lijn bij Anders, zoals in Volg de lijn?', 'The car does not reach the parcel. Does it follow the line under Else, as in Follow the line?'];
    if (!isImage(r.board.leds, 'ja')) return ['De auto stopt netjes, maar laat geen vinkje zien. Zet Toon plaatje Ja bij Dan.', 'The car stops neatly, but shows no tick. Put Show picture Yes under Then.'];
    return null;
  },
  kern: [
    ["Een robot doet vaak meerdere dingen tegelijk: lijn volgen, afstand meten, iets laten zien.","A robot often does several things at once: follow a line, measure distance, show something."],
    ["De belangrijkste regel, niet botsen, komt eerst.","The most important rule, do not crash, comes first."],
    ["De volgorde van je regels bepaalt wat er gebeurt als ze tegen elkaar in gaan.","The order of your rules decides what happens when they conflict."],
  ],
});
