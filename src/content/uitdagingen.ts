/**
 * De uitdaging van de maand: elke maand een nieuwe opdracht zonder stappenplan, voor in het programmeerlab of het robotlab.
 * Elke uitdaging heeft een nakijker (check) en een voorbeeldoplossing die de tests gebruiken; de oplossing laat Schakel pas zien als je erom vraagt.
 */
import { IMAGES, isImage, litCount, type Program, type Runner } from '../code-core.ts';
import { digitOn, seen, type CodeInput } from './code-lessen.ts';

type W = [string, string];
export interface ChallengeDef {
  key: string;
  /** De maand waarin dit de uitdaging van de maand is: 0 is januari. */
  month: number;
  title: W; goal: W; tip: W;
  /** Een speelveld uit ROBOT_WORLDS voor een robotuitdaging; zonder world is het een uitdaging voor het bordje. */
  world?: string;
  inputs: CodeInput[];
  solution: Program;
  check: (fresh: () => Runner) => W | null;
}

const P = (p: Partial<Program>): Program => ({ start: [], steeds: [], knopA: [], knopB: [], schud: [], ...p });
const drive = (r: Runner, ms: number, each?: (r: Runner) => void): void => { for (let t = 0; t < ms; t += 50) { r.advance(50); each?.(r); } };
const fall = Array.from({ length: 5 }, (_, y) => [{ k: 'wis' as const }, { k: 'lichtje' as const, x: 2, y, aan: true }, { k: 'wacht' as const, ms: 200 }]).flat();

export const CHALLENGES: ChallengeDef[] = [
  {
    key: 'vallende-ster', month: 0, inputs: [],
    title: ['De vallende ster', 'The falling star'],
    goal: ['Laat één lichtje van boven naar beneden vallen, steeds opnieuw.', 'Make one light fall from top to bottom, again and again.'],
    tip: ['Gebruik Wis, Zet lichtje aan en Wacht. Elke rij is een stapje lager.', 'Use Clear, Turn light on and Wait. Every row is one step lower.'],
    solution: P({ steeds: fall }),
    check: (fresh) => {
      const s = seen(fresh(), 4000), one = s.filter((x) => x.split('').filter((c) => c === '9').length === 1);
      if (new Set(one).size >= 5) return null;
      return s.some((x) => x.includes('9')) ? ['Ik zie lichtjes, maar niet één lichtje dat door vijf rijen valt. Zet steeds één lichtje aan, met Wis ervoor.', 'I see lights, but not one light falling through five rows. Turn on one light at a time, with Clear before it.'] : ['Het scherm blijft leeg. Zet je blokken in Steeds.', 'The screen stays empty. Put your blocks in Forever.'];
    },
  },
  {
    key: 'hartjesteller', month: 1, inputs: ['A', 'schud'],
    title: ['De hartjesteller', 'The heart counter'],
    goal: ['Tel met knop A hoeveel hartjes je geeft. Schud je het bordje, dan zie je een groot hart.', 'Count with button A how many hearts you give. Shake the board and you see a big heart.'],
    tip: ['Je hebt een variabele nodig die A verhoogt, en een plaatje bij schudden.', 'You need a variable that A increases, and a picture on shake.'],
    solution: P({ knopA: [{ k: 'verhoog', n: 'hartjes', e: { k: 'getal', v: 1 } }, { k: 'toongetal', e: { k: 'var', n: 'hartjes' } }], schud: [{ k: 'plaatje', p: 'hart' }] }),
    check: (fresh) => {
      const r = fresh(); r.advance(100); r.press('A'); r.advance(300); r.press('A'); r.advance(300);
      if (digitOn(r) !== 2) return ['Na twee keer A zou er 2 moeten staan.', 'After pressing A twice it should say 2.'];
      r.shake(); r.advance(300);
      return isImage(r.board.leds, 'hart') ? null : ['Na schudden zie ik geen hart.', 'After shaking I see no heart.'];
    },
  },
  {
    key: 'driehoek', month: 2, world: 'kamer', inputs: [],
    title: ['Rij een driehoek', 'Drive a triangle'],
    goal: ['Laat de robotauto een driehoek rijden en terugkomen waar hij begon.', 'Make the robot car drive a triangle and come back to where it started.'],
    tip: ['Een driehoek heeft drie hoeken. Elke bocht is een derde rondje: meer dan een kwartslag.', 'A triangle has three corners. Every turn is a third of a circle: more than a quarter turn.'],
    solution: P({ start: [{ k: 'herhaal', n: 3, body: [{ k: 'motoren', l: 50, r: 50 }, { k: 'wacht', ms: 2000 }, { k: 'motoren', l: 30, r: -30 }, { k: 'wacht', ms: 930 }] }, { k: 'stop' }] }),
    check: (fresh) => {
      const r = fresh(); let far = 0;
      drive(r, 15000, (x) => { far = Math.max(far, Math.hypot(x.robot!.x - 60, x.robot!.y - 40)); });
      const car = r.robot!;
      if (car.bumps) return ['De auto botst. Maak de zijden korter of draai de andere kant op.', 'The car bumps. Make the sides shorter or turn the other way.'];
      if (far < 20) return ['De auto rijdt nauwelijks weg. Laat hem eerst een stuk rechtdoor rijden.', 'The car hardly drives away. Let it drive straight for a while first.'];
      if (car.moving) return ['De auto rijdt nog. Zet Stop de motoren aan het eind.', 'The car is still driving. Put Stop the motors at the end.'];
      return Math.hypot(car.x - 60, car.y - 40) <= 12 ? null : ['De auto komt niet terug bij het begin. Probeer de wachttijd van de bocht aan te passen.', 'The car does not come back to the start. Try adjusting the wait time of the turn.'];
    },
  },
  {
    key: 'noorden', month: 3, inputs: ['kompas'],
    title: ['Waar is het noorden?', 'Where is north?'],
    goal: ['Laat een vinkje zien als het bordje naar het noorden wijst (kompas onder 30), anders een kruisje.', 'Show a tick when the board points north (compass below 30), otherwise a cross.'],
    tip: ['Gebruik Als … anders met de sensor kompas, in Steeds.', 'Use If … else with the compass sensor, in Forever.'],
    solution: P({ steeds: [{ k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: 'kompas' }, b: { k: 'getal', v: 30 } }, dan: [{ k: 'plaatje', p: 'ja' }], anders: [{ k: 'plaatje', p: 'nee' }] }] }),
    check: (fresh) => {
      const r = fresh();
      r.set('kompas', 10); r.advance(300);
      if (!isImage(r.board.leds, 'ja')) return ['Bij kompas 10 wijst het bordje naar het noorden, maar ik zie geen vinkje.', 'At compass 10 the board points north, but I see no tick.'];
      r.set('kompas', 180); r.advance(300);
      return isImage(r.board.leds, 'nee') ? null : ['Bij kompas 180 (het zuiden) zou er een kruisje moeten staan.', 'At compass 180 (south) there should be a cross.'];
    },
  },
  {
    key: 'achteruit-parkeren', month: 4, world: 'garage', inputs: [],
    title: ['Achteruit inparkeren', 'Reverse parking'],
    goal: ['Rij de robotauto achteruit de garage in en stop bij de vlag, zonder te botsen.', 'Reverse the robot car into the garage and stop at the flag, without bumping.'],
    tip: ['Een negatieve snelheid laat de wielen achteruit draaien.', 'A negative speed makes the wheels turn backwards.'],
    solution: P({ start: [{ k: 'motoren', l: -40, r: -40 }, { k: 'wacht', ms: 5800 }, { k: 'stop' }] }),
    check: (fresh) => {
      const r = fresh(); drive(r, 12000); const car = r.robot!;
      if (car.bumps) return ['De auto botst. Stop eerder, of rij rechter.', 'The car bumps. Stop earlier, or drive straighter.'];
      if (car.moving) return ['De auto rijdt nog. Zet Stop de motoren aan het eind.', 'The car is still driving. Put Stop the motors at the end.'];
      return Math.hypot(car.x - 40, car.y - 30) <= 8 ? null : car.x > 60 ? ['De auto staat nog voor de garage. Rij langer achteruit.', 'The car is still in front of the garage. Reverse for longer.'] : ['Bijna! Pas de wachttijd aan zodat de auto bij de vlag stopt.', 'Almost! Adjust the wait time so the car stops at the flag.'];
    },
  },
  {
    key: 'zonnetje', month: 5, inputs: ['licht'],
    title: ['Zonnetje', 'Little sun'],
    goal: ['Laat een zonnetje (de ruit) zien als het licht is, en maak het scherm leeg als het donker is.', 'Show a little sun (the diamond) when it is light, and clear the screen when it is dark.'],
    tip: ['De sensor licht gaat van 0 (donker) tot 255 (fel).', 'The light sensor goes from 0 (dark) to 255 (bright).'],
    solution: P({ steeds: [{ k: 'als', c: { k: 'vergelijk', op: '>', a: { k: 'sensor', s: 'licht' }, b: { k: 'getal', v: 100 } }, dan: [{ k: 'plaatje', p: 'ruit' }], anders: [{ k: 'wis' }] }] }),
    check: (fresh) => {
      const r = fresh();
      r.set('licht', 240); r.advance(300);
      if (!isImage(r.board.leds, 'ruit')) return ['Bij veel licht zie ik geen ruit.', 'With a lot of light I see no diamond.'];
      r.set('licht', 10); r.advance(300);
      return litCount(r.board.leds) === 0 ? null : ['In het donker zou het scherm leeg moeten zijn.', 'In the dark the screen should be empty.'];
    },
  },
  {
    key: 'tellen-en-tonen', month: 6, inputs: ['A', 'B'],
    title: ['Snelle vingers', 'Quick fingers'],
    goal: ['Tel stil hoe vaak je op A drukt. Pas bij B zie je het aantal, en begint het tellen opnieuw.', 'Count silently how often you press A. Only on B do you see the number, and counting starts again.'],
    tip: ['A verhoogt de variabele maar laat niets zien. B laat hem zien en zet hem op 0.', 'A increases the variable but shows nothing. B shows it and sets it to 0.'],
    solution: P({ knopA: [{ k: 'verhoog', n: 'keer', e: { k: 'getal', v: 1 } }], knopB: [{ k: 'toongetal', e: { k: 'var', n: 'keer' } }, { k: 'zet', n: 'keer', e: { k: 'getal', v: 0 } }] }),
    check: (fresh) => {
      const r = fresh(); r.advance(100);
      for (let i = 0; i < 3; i++) { r.press('A'); r.advance(200); }
      if (litCount(r.board.leds)) return ['Na A zie ik al iets op het scherm. Het aantal mag pas bij B verschijnen.', 'After A I already see something on the screen. The number should only appear on B.'];
      r.press('B'); r.advance(300);
      if (digitOn(r) !== 3) return ['Na drie keer A en dan B zou er 3 moeten staan.', 'After A three times and then B it should say 3.'];
      r.press('A'); r.advance(200); r.press('B'); r.advance(300);
      return digitOn(r) === 1 ? null : ['Na B begint het tellen niet opnieuw. Zet de variabele in Bij knop B op 0.', 'After B counting does not start again. Set the variable to 0 in On button B.'];
    },
  },
  {
    key: 'robotdans', month: 7, world: 'kamer', inputs: [],
    title: ['De robotdans', 'The robot dance'],
    goal: ['Laat de robotauto op zijn plek naar links en naar rechts draaien, en eindig met een hart.', 'Make the robot car spin left and right on the spot, and end with a heart.'],
    tip: ['Wielen tegen elkaar in laten draaien houdt de auto op zijn plek.', 'Turning the wheels against each other keeps the car on the spot.'],
    solution: P({ start: [{ k: 'herhaal', n: 2, body: [{ k: 'motoren', l: 40, r: -40 }, { k: 'wacht', ms: 600 }, { k: 'motoren', l: -40, r: 40 }, { k: 'wacht', ms: 1200 }, { k: 'motoren', l: 40, r: -40 }, { k: 'wacht', ms: 600 }] }, { k: 'stop' }, { k: 'plaatje', p: 'hart' }] }),
    check: (fresh) => {
      const r = fresh(); let lo = 0, hi = 0, far = 0;
      drive(r, 10000, (x) => { const c = x.robot!; lo = Math.min(lo, c.h); hi = Math.max(hi, c.h); far = Math.max(far, Math.hypot(c.x - 60, c.y - 40)); });
      if (far > 12) return ['De auto rijdt weg. Laat de wielen tegen elkaar in draaien, dan blijft hij op zijn plek.', 'The car drives away. Turn the wheels against each other, then it stays on the spot.'];
      if (hi < 1.5 || lo > -1.5) return ['Draai minstens een kwartslag naar beide kanten.', 'Turn at least a quarter to both sides.'];
      return isImage(r.board.leds, 'hart') ? null : ['Eindig de dans met een hart op het scherm.', 'End the dance with a heart on the screen.'];
    },
  },
  {
    key: 'kop-of-munt', month: 8, inputs: ['schud'],
    title: ['Kop of munt', 'Heads or tails'],
    goal: ['Schud het bordje: het kiest eerlijk tussen een vinkje en een kruisje.', 'Shake the board: it fairly picks between a tick and a cross.'],
    tip: ['Willekeurig van 1 tot 2, en dan Als … anders.', 'Random from 1 to 2, and then If … else.'],
    solution: P({ schud: [{ k: 'zet', n: 'munt', e: { k: 'willekeurig', min: 1, max: 2 } }, { k: 'als', c: { k: 'vergelijk', op: '=', a: { k: 'var', n: 'munt' }, b: { k: 'getal', v: 1 } }, dan: [{ k: 'plaatje', p: 'ja' }], anders: [{ k: 'plaatje', p: 'nee' }] }] }),
    check: (fresh) => {
      const r = fresh(); let ja = 0, nee = 0; r.advance(100);
      for (let i = 0; i < 40; i++) {
        r.shake(); r.advance(200);
        if (isImage(r.board.leds, 'ja')) ja++; else if (isImage(r.board.leds, 'nee')) nee++;
        else return ['Na schudden zie ik geen vinkje en geen kruisje.', 'After shaking I see no tick and no cross.'];
      }
      return ja >= 5 && nee >= 5 ? null : ['Het is niet eerlijk: ik zie bijna altijd hetzelfde. Gebruik Willekeurig van 1 tot 2.', 'It is not fair: I almost always see the same. Use Random from 1 to 2.'];
    },
  },
  {
    key: 'robotstofzuiger', month: 9, world: 'blokken', inputs: [],
    title: ['De robotstofzuiger', 'The robot vacuum'],
    goal: ['Laat de robotauto een halve minuut door de kamer rijden zonder ergens tegenaan te botsen.', 'Make the robot car drive around the room for half a minute without bumping into anything.'],
    tip: ['Kijk steeds met de afstandssensor. Is er iets dichtbij? Draai dan weg.', 'Keep looking with the distance sensor. Is something close? Then turn away.'],
    solution: P({ steeds: [{ k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: 'afstand' }, b: { k: 'getal', v: 15 } }, dan: [{ k: 'motoren', l: 30, r: -30 }, { k: 'wacht', ms: 500 }], anders: [{ k: 'motoren', l: 40, r: 40 }] }] }),
    check: (fresh) => {
      const r = fresh(); drive(r, 30000); const car = r.robot!;
      if (car.bumps) return ['De auto botst ' + car.bumps + ' keer. Draai eerder weg, bijvoorbeeld als de afstand kleiner is dan 15.', 'The car bumps ' + car.bumps + ' times. Turn away earlier, for example when the distance is less than 15.'];
      return car.odo >= 200 ? null : ['De auto rijdt te weinig. Een stofzuiger moet de hele kamer door.', 'The car drives too little. A vacuum has to go through the whole room.'];
    },
  },
  {
    key: 'vorstalarm', month: 10, inputs: ['temperatuur'],
    title: ['Vorstalarm', 'Frost alarm'],
    goal: ['Laat een kruisje zien als het kouder is dan 3 graden, anders een vinkje.', 'Show a cross when it is colder than 3 degrees, otherwise a tick.'],
    tip: ['Gebruik de sensor temperatuur in een Als … anders.', 'Use the temperature sensor in an If … else.'],
    solution: P({ steeds: [{ k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: 'temperatuur' }, b: { k: 'getal', v: 3 } }, dan: [{ k: 'plaatje', p: 'nee' }], anders: [{ k: 'plaatje', p: 'ja' }] }] }),
    check: (fresh) => {
      const r = fresh();
      r.set('temperatuur', -2); r.advance(300);
      if (!isImage(r.board.leds, 'nee')) return ['Bij -2 graden zou er een kruisje moeten staan.', 'At -2 degrees there should be a cross.'];
      r.set('temperatuur', 15); r.advance(300);
      return isImage(r.board.leds, 'ja') ? null : ['Bij 15 graden zou er een vinkje moeten staan.', 'At 15 degrees there should be a tick.'];
    },
  },
  {
    key: 'feestverlichting', month: 11, inputs: [],
    title: ['Feestverlichting', 'Party lights'],
    goal: ['Laat een ruit en een vierkant om de beurt knipperen, de hele tijd door.', 'Make a diamond and a square blink in turns, all the time.'],
    tip: ['Twee plaatjes met elk een Wacht erachter, in Steeds.', 'Two pictures with a Wait after each, in Forever.'],
    solution: P({ steeds: [{ k: 'plaatje', p: 'ruit' }, { k: 'wacht', ms: 400 }, { k: 'plaatje', p: 'vierkant' }, { k: 'wacht', ms: 400 }] }),
    check: (fresh) => {
      const s = seen(fresh(), 4000), a = s.filter((x) => x === IMAGES.ruit).length, b = s.filter((x) => x === IMAGES.vierkant).length;
      return a >= 2 && b >= 2 ? null : ['Ik zie de ruit en het vierkant niet steeds om de beurt. Staan ze allebei in Steeds, met een Wacht erachter?', 'I do not see the diamond and the square taking turns. Are both in Forever, with a Wait after each?'];
    },
  },
];

/** De uitdaging van deze maand. */
export const challengeOfMonth = (d = new Date()): ChallengeDef => CHALLENGES.find((c) => c.month === d.getMonth()) ?? CHALLENGES[0];
export const challengeOf = (key: string): ChallengeDef | undefined => CHALLENGES.find((c) => c.key === key);
/** De sleutel waaronder een gehaalde uitdaging in de voortgang staat. */
export const challengeSlug = (c: ChallengeDef): string => 'uitdaging-' + c.key;
