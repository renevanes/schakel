import { lessonEstimate } from './lesson-guide.ts';
import { chipShortOf } from './chips.ts';
import {
  BTN,
  CAP,
  CHIP,
  CHIPS,
  LED,
  PWR,
  R,
  TG,
  W,
  pinHole,
  type Chip,
  type ChipType,
  type Part,
  type State,
} from '../core.ts';
import type { Lesson, Step } from './types.ts';

type Words = [nl: string, en: string];
type Language = 0 | 1;
const chipIds: Partial<Record<ChipType, string>> = {
  '74HC86': 'c86',
  '74HC08': 'c08',
  '74HC00': 'c00',
  '74HC74': 'c74',
  '74HC14': 'c14',
  '74HC4017': 'c4017',
};

/** Assign a separate socket on a pin's metal strip to each wire.
 * Rails use explicit sockets in the first half, including on boards with split rails. */
class Layout {
  chips: Record<string, Chip> = {};
  used = new Map<string, number>();
  railIndex: Record<string, number> = {};
  readonly lang: Language;
  constructor(lang: Language) { this.lang = lang; }
  rail(sign: string) {
    const i = (this.railIndex[sign] ?? 1) + 1;
    this.railIndex[sign] = i;
    if (i > 30) throw Error('Power rail is full');
    return 'L' + sign + ':' + i;
  }
  socket(name: string): string {
    if (['+', '-'].includes(name)) return this.rail(name);
    const [ref, pin] = name.split('.');
    const strip = pin ? pinHole(this.chips[ref], Number(pin)) : name;
    const index = this.used.get(strip) ?? 0;
    const col = (strip[0] === 'e' ? 'abcd' : 'jihg')[index];
    if (!col) throw Error('Full strip ' + strip);
    this.used.set(strip, index + 1);
    return col + strip.slice(1);
  }
  wire(a: string, b: string) {
    return W(this.socket(a), this.socket(b));
  }
  net(...pins: string[]) {
    return pins.slice(1).map((pin, i) => this.wire(pins[i], pin));
  }
  chipsAt(spec: [string, ChipType, number][]) {
    return spec.map(([id, type, row]) => (this.chips[id] = CHIP(type, row, id)));
  }
  power() {
    return Object.values(this.chips).flatMap((c) => {
      const v = c.id + '.' + CHIPS[c.type].vcc,
        g = c.id + '.' + CHIPS[c.type].gnd;
      return [this.wire('+', v), this.wire('-', g), CAP(this.socket(v), this.socket(g), 0.1)];
    });
  }
  lamp(pin: string, strip: string, id: string, label: string) {
    return [
      R(this.socket(pin), this.socket(strip), 1000),
      LED(this.socket(strip), this.rail('-'), 'red', id, label),
    ];
  }
  step(title: Words, why: Words, parts: Part[], without?: Words): Step {
    const en = this.lang === 1;
    const hole = (s: string) =>
      '<b>' + s.replace(/^L([+-]):(\d+)$/, en ? 'left $1 ($2)' : 'links $1 ($2)') + '</b>';
    const text = parts.map((p) => {
      switch (p.t) {
        case 'chip':
          return p.id + ' · ' + p.type + ' (' + chipShortOf(p.type, en ? 'en' : 'nl') + ') · ' + (en ? 'pin 1 in ' : 'poot 1 in ') + hole('e' + p.row);
        case 'wire':
          return p.toggle
            ? p.toggle +
                ' · ' +
                hole(p.from) +
                (en ? ' → minus (0) / plus (1)' : ' → min (0) / plus (1)')
            : hole(p.from) + ' → ' + hole(p.to!);
        case 'res':
          return (
            (p.ohm >= 1000 ? p.ohm / 1000 + ' kΩ' : p.ohm + ' Ω') +
            ' · ' +
            hole(p.from) +
            ' → ' +
            hole(p.to)
          );
        case 'led':
          return p.label + ' · ' + (en ? 'long leg ' : 'lange poot ') + hole(p.a) + ' → ' + hole(p.k);
        case 'btn':
          return (
            (en ? 'Button: ' : 'Knop: ') +
            ['e' + p.row, 'f' + p.row, 'e' + (p.row + 2), 'f' + (p.row + 2)].map(hole).join(' · ')
          );
        case 'cap':
          return '100 nF · ' + hole(p.plus) + ' ↔ ' + hole(p.min);
        case 'power':
          return en ? '5 V: red to left +, black to left −.' : '5 V: rood op links +, zwart op links −.';
        default:
          throw Error('Unsupported workshop part');
      }
    });
    return {
      text: title[this.lang] + '<ul class="plain"><li>' + text.join('</li><li>') + '</li></ul>',
      why: why[this.lang],
      without: (without ?? [
        'Dan mist er een verbinding en lukt deze proef niet. De lampjes geven dan een verkeerd antwoord, of helemaal geen antwoord.',
        'Then a connection is missing and this test cannot work. The lights give a wrong answer, or no answer at all.',
      ])[this.lang],
      add: parts,
    };
  }
}

const fullLogic: Lesson['logic'] = (s) => {
  const n = +!!s.A + +!!s.B + +!!s.C;
  return { S: n % 2, H: n >> 1 };
};
const pairLogic: Lesson['logic'] = (s) => {
  const low = +!!s.A1 + +!!s.B1,
    n = low + 2 * (+!!s.A2 + +!!s.B2);
  return { S: n % 2, K: low >> 1, T: (n >> 1) & 1, H: n >> 2 };
};
const programLogic: Lesson['logic'] = (s, before = {}, was = {}) => {
  let pc = before.P4 ? 4 : before.P3 ? 3 : before.P2 ? 2 : before.P1 ? 1 : 0;
  let acc = (before.A0 || 0) + 2 * (before.A1 || 0),
    display = (before.D0 || 0) + 2 * (before.D1 || 0);
  if (s.R) pc = 0;
  else if (s.K && !was.K && pc < 4) {
    pc++;
    if (pc === 1) {
      acc = 2;
      display = 0;
    }
    if (pc === 2) acc = (acc + 1) % 4;
    if (pc === 3) display = acc;
  }
  return {
    P1: +(pc === 1),
    P2: +(pc === 2),
    P3: +(pc === 3),
    P4: +(pc === 4),
    A0: acc & 1,
    A1: acc >> 1,
    D0: display & 1,
    D1: display >> 1,
  };
};

export function workshop(id: number, lang: Language): Lesson {
  const pair = id === 19,
    cpu = id === 20,
    L = new Layout(lang),
    steps: Step[] = [];
  const w = (nl: string, en: string) => (lang ? en : nl);
  const step = (title: Words, why: Words, items: Part[]) => steps.push(L.step(title, why, items));
  const wire = (a: string, b: string) => L.wire(a, b);
  const net = (...pins: string[]) => L.net(...pins);
  const ground = (pins: string[]) => pins.map((p) => wire(p, '-'));
  const input = (p: string, id: string) => TG(L.socket(p), id, 'R');
  const chips: [string, ChipType, number][] = cpu
    ? [
        ['U1', '74HC4017', 2],
        ['U2', '74HC14', 12],
        ['U3', '74HC74', 21],
        ['U4', '74HC74', 30],
        ['U5', '74HC86', 39],
      ]
    : [
        ['X', '74HC86', 2],
        ['N', '74HC00', 11],
        ...(pair ? [['G', '74HC08', 20] as [string, ChipType, number]] : []),
      ];
  step(
    [
      'Haal de voeding los. Zet de inkepingen naar rij 1.',
      'Disconnect power. Point every notch towards row 1.',
    ],
    [
      'Elk blokje ligt over de middengleuf. Zo heeft elk pootje zijn eigen metalen strip. Bij een plus- of minlijn is het nummer een plek op de bovenste helft van de rail. Zit daar een opening? Kies het dichtstbijzijnde vrije gat op dezelfde doorlopende lijn.',
      'Each block straddles the gap so every leg gets a separate metal strip. A rail number marks a position on the upper half of the rail. If there is a gap, use the nearest free hole on the same continuous rail.',
    ],
    L.chipsAt(chips),
  );
  const supply = L.power();
  for (let i = 0; i < supply.length; i += 3)
    step(
      [chips[i / 3][0] + ' van stroom voorzien', 'Power ' + chips[i / 3][0]],
      [
        'Het kleine emmertje (condensator) tussen de voedingspootjes vangt korte schommelingen op. Beide richtingen zijn goed. Schakelt een blokje om, dan vraagt het heel even extra stroom. Die komt nu van vlakbij, zodat de rest van het bord er niets van merkt.',
        'The small bucket (capacitor) between the supply pins smooths brief changes. Either orientation works. When a block switches, it briefly needs extra current. That now comes from close by, so the rest of the board does not notice.',
      ],
      supply.slice(i, i + 3),
    );
  if (!cpu) {
    step(
      ['Verbind de voedingsrails.', 'Join the supply rails.'],
      [
        'Straks kies je met elk los ingangsdraadje tussen plus en min rechts. Vanaf nu ligt aan beide kanten van het bord plus en min klaar. Een draadje dat je verzet, hoeft dan nooit ver te reiken.',
        'Each input wire will select either the positive or the negative rail on the right. From now on plus and minus are ready on both sides of the board. A wire you move never has to reach far.',
      ],
      [W(L.rail('+'), 'R+:1'), W(L.rail('-'), 'R-:1')],
    );
    if (pair) {
      step(
        ['Bouw eerst de kolom van één.', 'Build the ones column first.'],
        [
          'Twee enen maken hier nul en geven een één door aan de volgende kolom. Dat is net als op papier: kom je boven wat er in één kolom past, dan schuift er een één door naar links.',
          'Two ones make zero here and send a one to the next column. That is just like on paper: when a column gets more than it can hold, a one moves on to the left.',
        ],
        [
          input('X.9', 'A1'),
          input('X.10', 'B1'),
          wire('X.9', 'G.1'),
          wire('X.10', 'G.2'),
          wire('G.3', 'X.5'),
        ],
      );
      step(
        ['Laat het tussenantwoord zien.', 'Light up the intermediate answer.'],
        [
          'De lamp K zit direct op het draadje dat de één doorgeeft. Tel K niet nog eens bij de uitkomst op. Zie je K branden, dan is er net een één onderweg. Zo kun je het rekenen halverwege volgen, op een plek die je anders niet ziet.',
          'Lamp K taps the carry wire itself. Do not add K to the displayed answer a second time. If K is on, a one is on its way. That lets you follow the calculation halfway, in a place you normally cannot see.',
        ],
        [...L.lamp('X.8', 'e28', 'S', '1'), ...L.lamp('G.3', 'f28', 'K', 'K')],
      );
    }
    step(
      ['Kies de twee cijfers.', 'Choose the two digits.'],
      [
        'De eerste poort zegt ja bij twee verschillende cijfers. De tweede geeft juist nul als beide cijfers één zijn. Dat gebruiken we straks voor het doorgeven. Samen weten ze genoeg om A en B op te tellen.',
        'The first gate detects different inputs. The second detects the case where both are on, with its output inverted. Together they know enough to add A and B.',
      ],
      [
        input('X.1', pair ? 'A2' : 'A'),
        input('X.2', pair ? 'B2' : 'B'),
        wire('X.1', 'N.1'),
        wire('X.2', 'N.2'),
      ],
    );
    step(
      ['Voeg de meegenomen één toe.', 'Add the incoming carry.'],
      [
        'Deze ingang is de één die van een eerdere kolom komt. Het somlampje wisselt zodra deze ingang wisselt. Zo tel je drie cijfers op in plaats van twee: A, B en wat er van rechts binnenkomt. Dat heet een volle opteller.',
        'This is the one carried in from a previous column. Changing it flips the sum light. That way you add three digits instead of two: A, B and what comes in from the right. That is called a full adder.',
      ],
      [
        ...(!pair ? [input('X.5', 'C')] : []),
        wire('X.3', 'X.4'),
        wire('X.3', 'N.4'),
        wire('X.5', 'N.5'),
      ],
    );
    step(
      ['Maak de uitgang voor de volgende kolom.', 'Build the outgoing carry.'],
      [
        'Een paar enen bij de eerste optelling of bij de tweede is genoeg om een één door te geven. Lees de lampen samen: de ene is 1 waard, de andere 2. Bij drie enen branden ze allebei, en 1 plus 2 is 3.',
        'A pair of ones in either addition is enough to carry a one. Read the lamps together: one is worth 1, the other 2. With three ones both are on, and 1 plus 2 is 3.',
      ],
      [
        wire('N.3', 'N.9'),
        wire('N.6', 'N.10'),
        ...L.lamp('X.6', 'e29', pair ? 'T' : 'S', pair ? '2' : '1'),
        ...L.lamp('N.8', 'f29', 'H', pair ? '4' : '2'),
      ],
    );
    step(
      ['Geef ongebruikte ingangen een vaste stand.', 'Give spare inputs a defined level.'],
      [
        'Zo reageren de overgebleven ingangen niet op je hand in de buurt van het bord. Laat ongebruikte uitgangen vrij. Aan de som verandert dit niets. Het zorgt er alleen voor dat de poorten die je wel gebruikt rustig kunnen werken.',
        'This keeps unused inputs from responding to a nearby hand. Leave unused outputs disconnected. This changes nothing about the sum. It only makes sure the gates you do use can work undisturbed.',
      ],
      ground([
        'X.12',
        'X.13',
        'N.12',
        'N.13',
        ...(pair ? ['G.4', 'G.5', 'G.9', 'G.10', 'G.12', 'G.13'] : ['X.9', 'X.10']),
      ]),
    );
  } else {
    step(
      ['Maak de stapknop.', 'Build the step button.'],
      [
        'De knop trekt de ingang naar min. De stroomrem en het emmertje (condensator) zorgen voor een rustig signaal als het metaal even natrilt. Eén keer drukken wordt zo één tik, en de teller gaat precies één opdracht verder. Zo bepaal jij het tempo van het programma.',
        'The button pulls the input low. The brake (resistor) and the bucket (capacitor) smooth out contact bounce. That way one press becomes one tick, and the counter moves exactly one instruction on. You set the pace of the program.',
      ],
      [
        BTN(48, 'K'),
        wire('e48', '-'),
        wire('e50', 'U2.1'),
        R(L.rail('+'), L.socket('U2.1'), 1000000),
        R(L.socket('e50'), L.socket('e52'), 1000),
        CAP(L.socket('e52'), L.rail('-'), 0.1),
        wire('U2.2', 'U1.14'),
      ],
    );
    step(
      ['Maak een herstartdraad.', 'Add a reset wire.'],
      [
        'Zet R even op plus en terug op min voordat je begint. De teller wijst nu naar de startpositie. De eerste druk kiest opdracht één. Zonder dat begin zou het programma op een willekeurige plek starten. Een echte computer krijgt bij het aanzetten ook eerst zo’n seintje.',
        'Touch R to positive and return it to negative before starting. The counter now points to the starting position. The first press selects instruction one. Without that start the program would begin in a random place. A real computer also gets a signal like this first when it is switched on.',
      ],
      [W(L.rail('+'), 'R+:1'), W(L.rail('-'), 'R-:1'), input('U1.15', 'R')],
    );
    step(
      ['Steek opdracht 1: laad het getal twee.', 'Patch instruction 1: load two.'],
      [
        'Dit ene programmadraadje kiest laden. Het lage vakje wordt nul, het hoge één. Beide lampjes van de aparte aflezing worden gewist. Hier zie je wat een programma eigenlijk is: een draadje dat op het juiste moment aan staat en iets anders in gang zet.',
        'This program wire selects load. It clears the low bit, sets the high bit and clears the separate display register. Here you see what a program really is: a wire that is on at the right moment and sets something else in motion.',
      ],
      [
        wire('U1.2', 'U2.3'),
        ...net('U2.4', 'U3.1', 'U3.10', 'U4.1', 'U4.13'),
        ...['U3.4', 'U3.13', 'U4.4', 'U4.10'].map((p) => wire(p, '+')),
      ],
    );
    step(
      ['Bouw de rekenregel voor één erbij.', 'Build the add-one rule.'],
      [
        'Het laagste vakje keert altijd om. Het hoge vakje wisselt alleen als het lage eerst één was. Zo loopt het getal van 0 naar 1, 2, 3 en terug naar 0. De machine telt er dus niet echt een getal bij op. Hij volgt een regel, en die regel komt altijd goed uit.',
        'The low bit always flips. The high bit flips only if the old low bit was one. This counts from zero through three and wraps around. So the machine does not really add a number. It follows a rule, and that rule always works out.',
      ],
      [wire('U3.6', 'U3.2'), wire('U3.5', 'U5.1'), wire('U3.9', 'U5.2'), wire('U5.3', 'U3.12')],
    );
    step(
      ['Steek opdracht 2: tel één erbij.', 'Patch instruction 2: add one.'],
      [
        'Dit programmadraadje geeft de rekenvakjes een tik. De kleine vertraging geeft de vorige opdracht tijd om los te laten. Staat er 2 in de vakjes, dan staat er na deze tik 3. Het antwoord zie je nog niet: dat komt pas bij de volgende opdracht.',
        'This instruction clocks the working register. The short delay lets the previous load signal settle first. If the cells hold 2, they hold 3 after this tick. You do not see the answer yet: that comes with the next instruction.',
      ],
      [
        wire('U1.4', 'e53'),
        R(L.socket('e53'), L.socket('U2.5'), 10000),
        CAP(L.socket('U2.5'), L.rail('-'), 0.1),
        wire('U2.6', 'U2.9'),
        ...net('U2.8', 'U3.3', 'U3.11'),
      ],
    );
    step(
      ['Steek opdracht 3: toon het getal.', 'Patch instruction 3: show the number.'],
      [
        'De aflezing heeft twee eigen geheugenvakjes. Alleen bij de opdracht TOON nemen ze het rekenantwoord over. Tot dan blijven de lampjes van het antwoord uit, ook al is het rekenen klaar. Rekenen en laten zien zijn twee aparte opdrachten.',
        'The display has two memory cells of its own. Only SHOW copies the working answer into them. Until then the answer lights stay off, even though the calculation is done. Calculating and showing are two separate instructions.',
      ],
      [wire('U3.5', 'U4.2'), wire('U3.9', 'U4.12'), ...net('U1.7', 'U4.3', 'U4.11')],
    );
    step(
      ['Steek opdracht 4: stop.', 'Patch instruction 4: stop.'],
      [
        'De vierde uitgang gaat naar de rem van de teller. Alle volgende drukken laten hetzelfde antwoord staan, tot je R gebruikt. Zo houdt de machine zichzelf tegen. Zonder stop zou hij na opdracht vier gewoon doorlopen naar plekken waar niets staat.',
        'The fourth output goes to the counter inhibit input. Further presses hold the result until you reset. That way the machine stops itself. Without a stop it would run on after instruction four, to places where there is nothing.',
      ],
      [wire('U1.10', 'U1.13')],
    );
    for (const [i, p] of ['U1.2', 'U1.4', 'U1.7', 'U1.10'].entries())
      step(
        [
          ['LADEN', 'ERBIJ', 'TONEN', 'STOP'][i] + ' zichtbaar maken',
          ['LOAD', 'ADD', 'SHOW', 'STOP'][i] + ' indicator',
        ],
        [
          'Aan dit lampje zie je welke opdracht aan de beurt is. Er brandt er steeds maar één. Druk je op de knop, dan gaat hij uit en gaat het lampje van de volgende opdracht aan.',
          'This light shows which instruction is currently selected. Only one of them is on at a time. Press the button and it goes off, and the light of the next instruction comes on.',
        ],
        L.lamp(p, 'f' + (52 + i), 'P' + (i + 1), String(i + 1)),
      );
    step(
      ['Bekijk het werkgetal.', 'Read the working register.'],
      [
        'Deze twee lampjes tonen het getal waarmee de machine rekent. Plak er een etiket 1 en 2 naast. Na opdracht 1 zie je 2, na opdracht 2 zie je 3. Zo kun je stap voor stap controleren of het rekenen klopt.',
        'These two lights show the working number. Label them 1 and 2. After instruction 1 you see 2, after instruction 2 you see 3. That lets you check step by step whether the calculation is right.',
      ],
      [...L.lamp('U3.5', 'e56', 'A0', 'A·1'), ...L.lamp('U3.9', 'f56', 'A1', 'A·2')],
    );
    step(
      ['Bekijk de aflezing.', 'Read the display.'],
      [
        'Deze twee lampjes samen zijn je antwoord. Als beide branden, lees je één plus twee: drie. Ze gaan pas aan bij opdracht 3. Vergelijk ze met het werkgetal: na die opdracht staat op beide plekken hetzelfde.',
        'These lights are your output. Both lit means one plus two, or three. They only come on at instruction 3. Compare them with the working number: after that instruction both places show the same.',
      ],
      [...L.lamp('U4.5', 'e57', 'D0', 'D·1'), ...L.lamp('U4.9', 'f57', 'D1', 'D·2')],
    );
    step(
      ['Zet de reserve-ingangen op min.', 'Tie spare inputs to negative.'],
      [
        'Alle ongebruikte ingangen van de poorten krijgen een vaste waarde. De ongebruikte uitgangen van de teller blijven vrij. Je programma doet er niet meer door. Het zorgt er wel voor dat elke druk op de knop steeds hetzelfde oplevert.',
        'Unused gate inputs need a defined level. Unused counter outputs stay disconnected. It does not make your program do more. But it does make sure every press of the button gives the same result.',
      ],
      ground(['U2.11', 'U2.13', 'U5.4', 'U5.5', 'U5.9', 'U5.10', 'U5.12', 'U5.13']),
    );
  }
  step(
    ['Sluit de voeding als laatste aan.', 'Connect power last.'],
    [
      'Vergelijk eerst de plus en min met de tekening. Gebruik een geregelde voeding van 5 volt. Klopt alles, sluit hem dan aan. Kies een stand, bedenk eerst zelf wat je verwacht en kijk daarna pas naar de lampen.',
      'Check positive and negative against the drawing first. Use a regulated 5 volt supply. If everything is right, connect it. Choose a setting, first think for yourself what you expect, and only then look at the lamps.',
    ],
    [PWR('L')],
  );
  const title = cpu
    ? w('Jouw eerste programma', 'Your first program')
    : pair
      ? w('De één reist verder', 'Watch the carry travel')
      : w('Tel drie lampjes op', 'Add three lights');
  const goal = cpu
    ? w(
        'Druk vier keer op dezelfde knop. Je bord laadt 2, telt 1 erbij, toont 3 en stopt.',
        'Press the same button four times. Your board loads 2, adds 1, displays 3 and stops.',
      )
    : pair
      ? w(
          'Bouw twee rekenkolommen en volg de meegenomen één bij 3 + 1.',
          'Build two columns and watch the carry travel when adding 3 + 1.',
        )
      : w(
          'Bouw een opteller die ook de één uit de vorige kolom meetelt.',
          'Build an adder that accepts the one carried in from another column.',
        );
  const test = cpu
    ? w(
        'Vóór de eerste laadopdracht kunnen de geheugenlampjes willekeurig staan. Herstart met R. Laat tussen drukken steeds een halve seconde. Na druk 1 is A twee en D nul. Druk 2 maakt A drie. Druk 3 maakt D drie. Druk 4 stopt. Druk nogmaals ter controle.',
        'Before the first load the memory lights can be in any state. Reset with R. Leave half a second between presses. Press 1 sets A to two and D to zero. Press 2 makes A three. Press 3 makes D three. Press 4 stops. Press once more to check.',
      )
    : pair
      ? w(
          'Zet A op 3 en B op 1. Lamp K licht op. Van de uitkomstlampen brandt alleen 4.',
          'Set A to 3 and B to 1. K lights up. Of the answer lamps only 4 lights up.',
        )
      : w(
          'Zet A en B aan. Je leest twee. Zet nu ook C aan. Het lampje van één gaat erbij aan: drie.',
          'Turn on A and B: you read two. Now turn on C as well. The ones light joins the twos light: three.',
        );
  const challenge = cpu
    ? w(
        'Zet de voeding uit. Verwissel alleen de teller-uiteinden van de programmadraadjes ERBIJ en TONEN. Herstart. Welk getal blijft nu op D staan? Voorspel het eerst, bouw het en controleer het dan. D toont 2 en het werkgetal wordt later 3.',
        'Power down. Swap only the counter ends of the ADD and SHOW program wires. Reset. Predict and test: D now holds 2 while the working number later becomes 3.',
      )
    : pair
      ? w(
          'Laat K branden bij 1 + 1. Kun je ook 2 + 2 bouwen? Waarom blijft K dan uit?',
          'Light K with 1 + 1. Now build 2 + 2. Why does K stay dark?',
        )
      : w(
          'Probeer alle acht standen. Bij welke vier standen brandt het lampje van twee?',
          'Try all eight settings. Which four light the twos lamp?',
        );
  const ids = cpu ? ['R', 'K'] : pair ? ['A1', 'A2', 'B1', 'B2'] : ['A', 'B', 'C'];
  const counts: Record<string, number> = {
    bb: 1,
    pwr: 1,
    wire: 1,
    res: 1,
    led: 1,
    cer: steps.flatMap((s) => s.add).filter((p) => p.t === 'cap').length,
  };
  for (const [, type] of chips) {
    const key = chipIds[type]!;
    counts[key] = (counts[key] ?? 0) + 1;
  }
  if (cpu) counts.btn = 1;
  const slug = ['drie-ingangen', 'twee-kolommen', 'eerste-programma'][id - 18];
  return {
    id,
    slug,
    title,
    goal,
    tech: cpu
      ? w('Programmateller en bedraad programmageheugen', 'Program counter and patch memory')
      : pair
        ? w('Twee kolommen met overdracht', 'Two-column ripple carry')
        : w('Volledige opteller', 'Full adder'),
    chapter: cpu ? 5 : 3,
    estimate: lessonEstimate(slug),
    rows: cpu ? 60 : 30,
    intro: {
      what: cpu
        ? w(
            'Een machine met twee rijen antwoordlampjes. Jij kiest met vier draadjes de volgorde van de opdrachten.',
            'A machine with two sets of number lights. Four patch wires set the instruction order.',
          )
        : pair
          ? w(
              'Twee verbonden rekenkolommen met een apart lampje op de draad ertussen.',
              'Two connected columns with a separate lamp on the wire between them.',
            )
          : w(
              'Drie ingangsdraadjes en twee lampjes die samen laten zien hoeveel ingangen aan staan.',
              'Three input wires and two lights that show how many inputs are on.',
            ),
      happens: test,
      plan: [
        w('Leg alle onderdelen per soort klaar.', 'Sort the loose parts on your bench.'),
        w(
          'Steek de blokjes over de gleuf en volg de verbindingen.',
          'Place the chips across the gap and follow the connections.',
        ),
        w('Test de lampjes met de proef hieronder.', 'Check the lights with the experiment below.'),
      ],
      learn: cpu
        ? w(
            'Je kunt aanwijzen waar de opdracht staat, waar het werkgetal blijft en wanneer de antwoordlampjes dat getal overnemen.',
            'Trace where an instruction lives, where the working number is held, and when the display copies it.',
          )
        : pair
          ? w(
              'Je ontdekt waarom een één die naar links verhuist twee waard wordt. Volg hem met je vinger over het draadje.',
              'Discover why a one moving one column to the left is worth two. Trace it along the wire.',
            )
          : w(
              'Je kunt voorspellen wanneer twee enen samen één plek naar links opschuiven en wat de derde ingang verandert.',
              'Predict when two ones carry into the next place and how a third input changes the result.',
            ),
    },
    steps,
    tryText: test,
    expect: test,
    snap: cpu
      ? w(
          'De teller kiest één draad per stap. Die draad kiest de handeling. Je programma zit dus in de vier draden die jij zelf hebt gestoken.',
          'The counter selects one wire at each step. That wire selects the operation. The four wires you inserted store the program.',
        )
      : w(
          'Het extra lampje geeft een één door. In de volgende kolom is die één twee keer zoveel waard.',
          'The extra light carries a one. One place to the left, that one is worth twice as much.',
        ),
    predict: {
      q: cpu
        ? w('Na STOP druk je nog een vijfde keer. Wat staat er op het scherm en gaat het programma verder?', 'After STOP you press a fifth time. What is on the display, and does the program continue?')
        : w(
            'Een kolom krijgt precies twee enen. Wat doet het eigen lampje en gaat er een één door?',
            'A column gets exactly two ones. What does its own light do, and does it carry a one?',
          ),
      opts: cpu
        ? [
            w('3 · het programma blijft gestopt', '3 · the program stays stopped'),
            w('3 · het programma begint opnieuw', '3 · the program restarts'),
            w('0 · het programma blijft gestopt', '0 · the program stays stopped'),
            w('0 · het programma begint opnieuw', '0 · the program restarts'),
          ]
        : [
            w('Eigen lampje uit · één door', 'Own light off · carry a one'),
            w('Eigen lampje uit · niets door', 'Own light off · no carry'),
            w('Eigen lampje aan · één door', 'Own light on · carry a one'),
            w('Eigen lampje aan · niets door', 'Own light on · no carry'),
          ],
      a: 0,
      why: test,
    },
    inputs: ids.map((k) => ({
      id: k,
      label: k === 'K' ? w('Stap', 'Step') : k === 'R' ? w('Herstart', 'Reset') : k,
      kind: k === 'K' ? 'press' : 'bit',
    })),
    logic: cpu ? programLogic : pair ? pairLogic : fullLogic,
    simulate: true,
    sequence: cpu
      ? [
          { R: true },
          {},
          ...Array.from({ length: 6 }, (): State[] => [{ K: true }, {}]).flat(),
          { R: true },
          {},
          { K: true },
          {},
        ]
      : undefined,
    /* Wat er nu gebeurt, met de getallen van nu. Eerder stond hier de opdracht, en die veranderde niet als je iets omzette. */
    say: cpu
      ? (_s, leds = {}) => {
          const step = leds.P4 ? 4 : leds.P3 ? 3 : leds.P2 ? 2 : leds.P1 ? 1 : 0;
          const a = (leds.A0 || 0) + 2 * (leds.A1 || 0), d = (leds.D0 || 0) + 2 * (leds.D1 || 0);
          return w('Stap ', 'Step ') + step + ': A = ' + a + ', D = ' + d + '.';
        }
      : pair
        ? (s) => {
            const a = +!!s.A1 + 2 * +!!s.A2, b = +!!s.B1 + 2 * +!!s.B2;
            return a + ' + ' + b + ' = ' + (a + b) + (s.A1 && s.B1 ? w(': de één reist via K naar de volgende kolom.', ': the one travels through K to the next column.') : '.');
          }
        : (s) => {
            const n = +!!s.A + +!!s.B + +!!s.C;
            return +!!s.A + ' + ' + +!!s.B + ' + ' + +!!s.C + ' = ' + n + (n > 1 ? w(': er schuift een één door naar het lampje van 2.', ': a one carries to the light worth 2.') : '.');
          },
    help: [
      {
        q: w(
          'Zit poot één bij elk blokje op de aangegeven rij?',
          'Is pin one of each chip in the indicated row?',
        ),
        fix: w(
          'Haal de voeding los, zoek de inkeping en vergelijk het bord van boven.',
          'Disconnect power, find the notch and compare the board from above.',
        ),
      },
    ],
    challenge,
    coach: w(
      'Laat de bouwer vóór elke verandering aanwijzen welk lampje zal wisselen.',
      'Ask the builder to point to the lamp they expect to change first.',
    ),
    deeper: [
      { level: 1, h: w('Zelf ontdekken', 'Try a variation'), p: challenge },
      { level: 2, h: w('De technische proef', 'The technical check'), p: test },
    ],
    names: cpu ? ['chip', 'binair'] : ['carry', 'xor'],
    parts: Object.entries(counts),
    checks: [],
    own: !cpu,
  };
}
