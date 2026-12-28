import { codeles } from '../../codeles.ts';
import { P, near, room } from './hulp.ts';

export default codeles({
  slug: 'uit-het-doolhof', hoofdstuk: 'beslissen', pad: 'robots',
  titel: ['Uit het doolhof', 'Out of the maze'],
  doel: ['Laat de auto zelf de weg uit een gang met bochten vinden, tot bij de vlag.', 'Make the car find its own way out of a corridor with turns, to the flag.'],
  wat: ['Je vertelt de auto niet waar de bochten zitten. Hij rijdt, kijkt, en draait als er een muur is.', 'You do not tell the car where the turns are. It drives, looks, and turns when there is a wall.'],
  leer: ['Een robot met een paar eenvoudige regels kan een weg vinden die jij nooit hebt uitgestippeld.', 'A robot with a few simple rules can find a route you never planned.'],
  stappen: [
    { text: ['Zet in Steeds een Als … anders met de vraag Sensor afstand < 12.', 'Put an If … else with the question Sensor distance < 12 in Forever.'], why: ['Is er een muur vlak voor de auto? De auto heeft geen kaart. Hij kent alleen dit ene antwoord, en toch is dat genoeg om steeds een volgende stap te kiezen.', 'Is there a wall right in front of the car? The car has no map. It only knows this one answer, and yet that is enough to keep choosing a next step.'] },
    { text: ['Bij Dan: Motoren 30 en -30, en Wacht 700.', 'Under Then: Motors 30 and -30, and Wait 700.'], why: ['Muur? Dan een kwartslag naar rechts draaien, zoals in het vierkant. Daarna kijkt Steeds opnieuw. Staat er ook rechts een muur, dan draait de auto nog een keer, tot er een weg vrij is.', 'Wall? Then turn a quarter to the right, as in the square. Then Forever looks again. If there is a wall on the right too, the car turns once more, until a way is free.'] },
    { text: ['Bij Anders: Motoren 40 en 40.', 'Under Else: Motors 40 and 40.'], why: ['Geen muur? Dan gewoon rechtdoor. Hier staat geen Wacht, want de auto moet onderweg blijven kijken. Zo ziet hij de volgende muur op tijd. Rechtdoor gaan duurt dus zo lang als er plaats is.', 'No wall? Then just go straight. There is no Wait here, because the car has to keep looking on the way. That way it sees the next wall in time. So going straight lasts for as long as there is room.'] },
  ],
  snap: ['Twee regels, rechtdoor tot de muur en dan rechtsaf, brengen de auto door deze gang. Hij weet niet hoe de gang loopt: hij reageert op wat hij ziet. Zo werken veel robotstofzuigers ook, met wat meer regels.', 'Two rules, straight on until the wall and then turn right, bring the car through this corridor. It does not know how the corridor runs: it reacts to what it sees. Many robot vacuum cleaners work this way too, with a few more rules.'],
  uitdaging: ['Wat gebeurt er als de gang ook een bocht naar links heeft? Welke regel heb je dan nodig?', 'What happens if the corridor also has a turn to the left? Which rule do you need then?'],
  echt: ['Bouw met boeken of dozen een gang met twee bochten naar rechts. De auto rijdt erdoorheen.', 'Build a corridor with two right turns from books or boxes. The car drives through it.'],
  niveaus: {
    bouwer: { learn: ['Reactief gedrag: regels die direct op sensorwaarden reageren, zonder kaart.', 'Reactive behaviour: rules that respond directly to sensor values, without a map.'], snap: ['Dit is een reactieve robot: geen kaart, geen plan, alleen regels op wat hij nu meet. Simpel en robuust, maar in een doolhof met bochten twee kanten op heb je meer nodig, bijvoorbeeld de rechterhandregel met een sensor opzij.', 'This is a reactive robot: no map, no plan, just rules on what it measures now. Simple and robust, but in a maze with turns both ways you need more, for example the right-hand rule with a sensor on the side.'] },
    maker: { learn: ['Reactief gedrag (direct reageren op sensoren) tegenover vooruit plannen met een kaart.', 'Reactive behaviour (responding directly to sensors) versus planning ahead with a map.'], snap: ['Reactieve robots koppelen sensoren direct aan acties: eenvoudig en snel. Voor echte navigatie heb je ook een kaart nodig en moet de robot weten waar hij is, zoals met SLAM, zodat hij een route kan plannen.', 'Reactive robots couple sensors directly to actions: simple and fast. For real navigation you also need a map, and the robot must know where it is, as with SLAM, so it can plan a route.'] },
  },
  invoer: [],
  /* Een gang die omhoog gaat, dan naar rechts en dan omlaag: twee keer rechtsaf. */
  wereld: { w: 150, h: 130, walls: [...room(150, 130), { x1: 40, y1: 130, x2: 40, y2: 40 }, { x1: 40, y1: 40, x2: 110, y2: 40 }, { x1: 110, y1: 40, x2: 110, y2: 130 }], flag: { x: 130, y: 110, r: 9 }, start: { x: 20, y: 115, h: -90 } },
  oplossing: P({ steeds: [{ k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: 'afstand' }, b: { k: 'getal', v: 12 } }, dan: [{ k: 'motoren', l: 30, r: -30 }, { k: 'wacht', ms: 700 }], anders: [{ k: 'motoren', l: 40, r: 40 }] }] }),
  controle: (fresh) => {
    const r = fresh();
    for (let t = 0; t < 40000; t += 100) { r.advance(100); if (near(r, 130, 110, 9)) return null; }
    const car = r.robot!;
    if (car.odo < 20) return ['De auto rijdt bijna niet. Zet Motoren 40 en 40 bij Anders.', 'The car hardly moves. Put Motors 40 and 40 under Else.'];
    if (car.bumps > 2) return ['De auto botst steeds. Draait hij als Sensor afstand kleiner is dan 12, en wacht hij lang genoeg om een kwartslag te maken?', 'The car keeps bumping. Does it turn when Sensor distance is less than 12, and wait long enough to make a quarter turn?'];
    return ['De auto komt niet bij de vlag. Draait hij een kwartslag naar rechts bij een muur?', 'The car does not reach the flag. Does it turn a quarter to the right at a wall?'];
  },
  kern: [
    ["Met een paar eenvoudige regels vindt een robot zelf een weg.","With a few simple rules a robot finds a way by itself."],
    ["Een bekende regel: houd steeds een muur aan dezelfde kant.","A well-known rule: always keep a wall on the same side."],
    ["Niemand hoeft de weg vooraf uit te stippelen.","Nobody has to plan the route in advance."],
  ],
});
