import { bouwles } from '../../bouwles.ts';
import { CAP, CHIP, LED, PWR, R, W } from '../../../core.ts';
import { HELP_POWER, POWER, VOEDING, bit, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-22 en opgeslagen voortgang hangen eraan. */
  id: 22,
  nl: {
    chapter: 5, title: 'De teller', tech: 'De binaire teller',
    goal: 'Bouw een teller die de tikken van een klok bijhoudt.',
    tryText: 'Kijk naar de groene lampjes. Bij elke tik komt er één bij: 1, 2, 3… tot 15. Dan begint hij weer bij 0.',
    predict: { q: 'De teller staat op 15: alle vier de groene lampjes branden. Wat gebeurt er bij de volgende tik?', opts: ['Alle lampjes gaan uit: hij begint weer bij 0', 'Er gaat een vijfde lampje aan', 'Hij blijft op 15 staan', "Alleen het lampje van 1 brandt: hij telt verder vanaf 1"], a: 0, why: 'Vier lampjes kunnen tot 15 tellen. Daarna loopt de teller rond, net als een kilometerteller die van 9999 naar 0000 springt.' },
    steps: [
      { text: 'Druk het kleine [[blokje|chip]] <b>NE555</b> in met pootje 1 in <b>e2</b>, en het blokje <b>74HC161</b> met pootje 1 in <b>e12</b>. Inkepingen naar rij 1.', add: [CHIP('NE555', 2, 'U1'), CHIP('74HC161', 12, 'U2')] },
      { text: 'Stroom voor beide blokjes. Verbind onderaan de twee <b>plus-rijen</b>. Draadjes van rechts plus naar <b>j2</b> en <b>j12</b>. Draadjes van <b>a2</b> en <b>a19</b> naar de <b>min-rij</b>.', add: [W('L+:30', 'R+:30'), W('R+', 'j2'), W('R+', 'j12'), W('a2', 'L-'), W('a19', 'L-')] },
      { text: 'Bouw de tikker, net als in de les De tikker. Draadje van <b>a5</b> naar de <b>plus-rij</b>. [[Stroomrem van 1k|r1k]] van de <b>plus-rij</b> rechts naar <b>j3</b>. [[Stroomrem van 10k|r10k]] van <b>h3</b> naar <b>h9</b>, en een draadje van <b>g9</b> terug naar <b>g4</b>.', add: [W('a5', 'L+'), R('R+:4', 'j3', 1000), R('h3', 'h9', 10000), W('g9', 'g4', 'yellow')] },
      { text: 'Een draadje over het blokje heen, van <b>i4</b> naar <b>d3</b>. Het [[emmertje|condensator]]: <b>lange poot in a3</b>, korte poot in de <b>min-rij</b>.', add: [W('i4', 'd3', 'green'), CAP('a3', 'L-', 100)] },
      { text: '[[Stroomrem van 1k|r1k]] van <b>b4</b> naar <b>b8</b>. Het gele lampje met de lange poot in <b>a8</b> en de korte in de <b>min-rij</b>.', add: [R('b4', 'b8', 1000), LED('a8', 'L-', 'yellow', 'T')] },
      { text: 'Breng de tik naar de teller: draadje van <b>c4</b> naar <b>c13</b>.', add: [W('c4', 'c13', 'yellow')] },
      { text: 'Zet de pootjes van de teller vast. Naar de <b>plus-rij</b>: <b>a12</b> en <b>a18</b> links, <b>j18</b> en <b>j19</b> rechts. Naar de <b>min-rij</b>: <b>a14</b>, <b>a15</b>, <b>a16</b> en <b>a17</b>.', add: [W('a12', 'L+', 'red'), W('a18', 'L+', 'red'), W('j18', 'R+', 'red'), W('j19', 'R+', 'red'), W('a14', 'L-', 'black'), W('a15', 'L-', 'black'), W('a16', 'L-', 'black'), W('a17', 'L-', 'black')] },
      { text: 'Breng de vier uitgangen naar links: draadjes van <b>g14</b> naar <b>d21</b>, van <b>g15</b> naar <b>d23</b>, van <b>g16</b> naar <b>d25</b> en van <b>g17</b> naar <b>d27</b>.', add: [W('g14', 'd21', 'blue'), W('g15', 'd23', 'blue'), W('g16', 'd25', 'blue'), W('g17', 'd27', 'blue')] },
      { text: 'Vier lampjes, elk met een [[stroomrem van 1k|r1k]]: van <b>b21</b> naar <b>b22</b> met het lampje van <b>a22</b> naar min, en zo ook <b>b23</b> naar <b>b24</b> met <b>a24</b>, <b>b25</b> naar <b>b26</b> met <b>a26</b>, en <b>b27</b> naar <b>b28</b> met <b>a28</b>.', add: [R('b21', 'b22', 1000), LED('a22', 'L-', 'green', 'Q1', '1'), R('b23', 'b24', 1000), LED('a24', 'L-', 'green', 'Q2', '2'), R('b25', 'b26', 1000), LED('a26', 'L-', 'green', 'Q3', '4'), R('b27', 'b28', 1000), LED('a28', 'L-', 'green', 'Q4', '8')] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min. Gebruik hier een USB-voeding van 5 volt.', add: [PWR('L')] },
    ],
    inputs: [{ id: 'tick', label: 'Tik', kind: 'clock' }],
    logic: (s, prev, was) => {
      const now = (prev?.Q1 ?? 0) + 2 * (prev?.Q2 ?? 0) + 4 * (prev?.Q3 ?? 0) + 8 * (prev?.Q4 ?? 0), n = !was?.tick && s.tick ? (now + 1) & 15 : now;
      return { T: bit(s.tick), Q1: n & 1, Q2: (n >> 1) & 1, Q3: (n >> 2) & 1, Q4: (n >> 3) & 1 };
    },
    sequence: [{}, ...Array.from({ length: 34 }, (_, i) => ({ tick: i % 2 === 0 }))],
    say: (s) => (s.tick ? 'Tik! De teller telt één op.' : 'De tikker wacht op de volgende tik.'),
    expect: 'Het gele lampje knippert. Elke keer dat het aangaat, telt de teller één op: de groene lampjes laten 1, 2, 3 tot en met 15 zien en beginnen dan weer bij 0.',
    help: [
      { q: 'Knippert het gele lampje?', fix: 'Dan zit de fout in de tikker. Loop stap 3, 4 en 5 na, net als in de les De tikker.' },
      { q: 'Lopen er draadjes van a12 en a18 naar de plus-rij, en van j18 en j19 naar de plus-rij rechts?', fix: 'Staat een van deze pootjes op min, dan wist de teller zichzelf of telt hij niet verder.' },
      { q: 'Loopt het draadje van c4 naar c13?', fix: 'Zonder dit draadje hoort de teller de tik niet.' },
      voedingHulp,
    ],
    snap: 'De teller onthoudt een getal in vier vakjes. Bij elke tik telt hij er zelf één bij op. Zo houdt een computer bij bij welke stap van zijn programma hij is.',
    names: ['teller', 'klok', 'binair'],
    deeper: [
      { level: 1, h: 'Tellen zonder rekenblok', p: 'De teller heeft geen opteller nodig. Een vakje klapt om als alle vakjes met een lagere waarde op 1 staan. Zo gaat 0111 bij de volgende tik naar 1000.' },
      { level: 1, h: 'Hier begint de computer', p: 'Een computer werkt zijn programma stap voor stap af. De programmateller zegt welke stap aan de beurt is. In de les Jouw eerste programma zie je dat gebeuren.' },
      { level: 2, h: 'De pootjes van de 74HC161', p: 'Pin 1 wist (bij een 0), pin 2 is de klok, pin 3 tot en met 6 zijn data om een getal in te laden, pin 7 en 10 zetten het tellen aan, pin 9 laadt (bij een 0). De uitgangen zijn 14, 13, 12 en 11, van waarde 1 tot 8. Pin 15 gaat aan bij 15: daarmee koppel je twee tellers.' },
      { level: 2, h: 'Waarom de data-pootjes op min?', p: 'Je laadt nu geen getal in, maar een ingang mag nooit loshangen. Op min staan ze rustig.' },
    ],
    challenge: 'Hoe lang duurt het voordat de teller weer bij 0 is? Meet het met een stopwatch en reken uit hoe lang één tik duurt.',
    coach: 'Tel hardop mee met de lampjes. Vraag bij 7: welke lampjes gaan er bij de volgende tik om?',
    parts: [['bb', 1], ['c555', 1], ['c161', 1], ['cap', 1], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['@U1.3', '@U2.2'], ['@U2.1', 'L+'], ['@U2.9', 'R+'], ['@U2.7', 'L+'], ['@U2.10', 'R+'], ['@U2.3', 'L-'], ['@U2.6', 'L-'], ['@U2.14', 'd21'], ['@U2.11', 'd27'], ['@U1.2', '@U1.6'], ['@U1.4', 'L+']], diff: [['L+', 'L-']], links: [['R+', '@U1.7', 'res', 1000], ['@U1.7', '@U1.6', 'res', 10000], ['@U1.2', 'L-', 'cap', 100]] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je maakt een teller die vanzelf telt. Een computer gebruikt zo’n teller om bij te houden bij welke stap van zijn programma hij is.',
      happens: 'Het gele lampje knippert. Bij elke tik telt de teller één op, en de vier groene lampjes laten het getal zien: 1, 2, 3 tot 15, en dan weer 0.',
      plan: ['Twee blokjes plaatsen en stroom geven.', 'De tikker bouwen, met het gele lampje.', 'De tik naar de teller brengen.', 'De pootjes van de teller vastzetten.', 'Vier lampjes voor het getal, en de voeding als laatste.'],
      learn: 'Je leert een getal aflezen uit vier lampjes en ontdekt hoe een computer met een teller zijn programmastappen bijhoudt.',
      cover: [
        'Links zie je de tikken van de klok als een lijn. Zodra de lijn omhooggaat en het gele lampje aangaat, telt de teller één op. Tussen twee tikken blijft het getal staan.',
        'De groene lampjes zijn 8, 4, 2 en 1 waard. Branden 4 en 1? Dan lees je 5. In de bouwstappen maak je beide, op je prikbord of op het scherm.',
      ],
    },
    steps: [
      ['Het kleine blokje (NE555) is de tikker uit hoofdstuk Geheugen. Het grote (74HC161) is de teller. De tikker geeft de maat aan en de teller telt mee, zoals iemand die bij elke klap van een trommel één verder telt.', 'Zonder tikker telt de teller niet, want er komt geen tik.'],
      ['Allebei de blokjes krijgen eigen plus en min. Het draadje onderaan brengt plus naar rechts. Ze delen dezelfde voeding. Dat moet ook, want anders begrijpt de teller de seintjes van de tikker niet.', 'Een blokje zonder stroom doet niets.'],
      ['Dit is dezelfde tikker als in de les De tikker, alleen op een andere plek op het bord. Je kent alle onderdelen al. Zo bouw je iets groots: je neemt iets dat werkt en zet er iets nieuws naast.', 'Mist er een stroomrem of draadje, dan tikt de tikker niet en blijft de teller staan.'],
      ['Via dit draadje voelt het blokje hoe vol het emmertje (condensator) is. Vol- en leeglopen kost tijd, en die tijd is de tik. Vanaf nu tikt het blokje uit zichzelf, ongeveer één keer per anderhalve seconde. Rustig genoeg om met je ogen te volgen.', 'Zonder emmertje of draadje tikt de tikker niet.'],
      ['Het gele lampje (LED) laat elke tik zien, zodat je kunt meekijken. Elke keer dat het aangaat, telt de teller er straks één bij. Klopt het tellen niet, kijk dan eerst of dit lampje knippert.', 'Zonder dit lampje telt de teller nog steeds, maar zie je de tik niet.'],
      ['Dit draadje brengt de tik naar de klok-ingang van de teller. De teller telt op het moment dat de tik van uit naar aan gaat. Hoe lang het lampje daarna brandt, maakt niet uit.', 'Zonder dit draadje hoort de teller de tik niet en blijft hij op 0.'],
      ['De teller heeft pootjes om te wissen, te laden en te tellen. Zo vastgezet telt hij gewoon door. Hij telt van 0 tot en met 15 en begint dan opnieuw bij 0. Er zijn namelijk maar vier lampjes, en meer past daar niet in.', 'Staat het wis-pootje op min, dan blijft hij op 0. Staan de tel-pootjes op min, dan telt hij niet.'],
      ['De uitgangen van de teller zitten rechts. Deze draadjes brengen ze naar links, waar plaats is voor de lampjes. Elke uitgang is één plaats van het getal: 1, 2, 4 en 8. Je ziet er nog niets van tot de lampjes erop zitten.', 'Zonder deze draadjes zie je het getal niet.'],
      ['De lampjes (LED’s) van 1, 2, 4 en 8 laten het getal zien. Elk krijgt een eigen stroomrem (weerstand). Kijk naar het lampje van 1: dat wisselt bij elke tik. Dat van 2 wisselt half zo vaak, en dat van 4 weer half zo vaak.', 'Zonder stroomrem vraagt een lampje te veel stroom van het blokje.'],
      VOEDING,
    ],
  },
  en: {
    title: 'The counter', tech: 'The binary counter',
    goal: 'Build a counter that keeps track of a clock’s ticks.',
    tryText: 'Watch the green lights. Every tick adds one: 1, 2, 3… up to 15. Then it starts at 0 again.',
    snap: 'The counter remembers a number in four boxes. At every tick it adds one by itself. That is how a computer keeps track of which step of its program it is on.',
    challenge: 'How long does it take for the counter to get back to 0? Time it with a stopwatch and work out how long one tick takes.',
    coach: 'Count out loud along with the lights. At 7, ask: which lights will flip at the next tick?',
    expect: 'The yellow light blinks. Every time it comes on, the counter adds one: the green lights show 1, 2, 3 up to 15 and then start at 0 again.',
    intro: {
      what: 'You make a counter that counts by itself. A computer uses a counter like this to keep track of which step of its program it is on.',
      happens: 'The yellow light blinks. At every tick the counter adds one, and the four green lights show the number: 1, 2, 3 up to 15, and then 0 again.',
      plan: ['Place two blocks and give them power.', 'Build the ticker, with the yellow light.', 'Bring the tick to the counter.', 'Fix the legs of the counter.', 'Four lights for the number, and the power supply last.'],
      learn: 'Learn to read a number from four lights, and see how a computer uses a counter to track the steps of a program.',
      cover: [
        'The line on the left shows the clock’s ticks. When it rises and the yellow light comes on, the counter adds one. Between ticks the number stays the same.',
        'The green lights are worth 8, 4, 2 and 1. Are 4 and 1 on? Then the count is 5. In the build steps, make both on your board or on screen.',
      ],
    },
    predict: { q: 'The counter is at 15: all four green lights are on. What happens at the next tick?', opts: ['All lights go out: it starts at 0 again', 'A fifth light comes on', 'It stays at 15', "Only the light for 1 stays on: it continues from 1"], why: 'Four lights can count to 15. After that the counter rolls over, like an odometer jumping from 9999 to 0000.' },
    steps: [
      ['Press in the small [[block|chip]] <b>NE555</b> with leg 1 in <b>e2</b>, and the block <b>74HC161</b> with leg 1 in <b>e12</b>. Notches toward row 1.', 'The small block (NE555) is the ticker from the Memory chapter. The big one (74HC161) is the counter. The ticker sets the beat and the counter counts along, like someone who counts one further at every beat of a drum.', 'Without the ticker the counter does not count, because no tick arrives.'],
      ['Power for both blocks. At the bottom, connect the two <b>plus rows</b>. Wires from plus on the right to <b>j2</b> and <b>j12</b>. Wires from <b>a2</b> and <b>a19</b> to the <b>minus row</b>.', 'Both blocks get their own plus and minus. The wire at the bottom brings plus to the right. They share the same power supply. That is needed, because otherwise the counter does not understand the signals of the ticker.', 'A block without power does nothing.'],
      ['Build the ticker, just like in the lesson The ticker. A wire from <b>a5</b> to the <b>plus row</b>. [[1k brake|r1k]] from the <b>plus row</b> on the right to <b>j3</b>. [[10k brake|r10k]] from <b>h3</b> to <b>h9</b>, and a wire from <b>g9</b> back to <b>g4</b>.', 'This is the same ticker as in the lesson The ticker, just in a different place on the board. You already know all the parts. That is how you build something big: you take something that works and add something new beside it.', 'If a brake or wire is missing, the ticker does not tick and the counter stands still.'],
      ['A wire over the top of the block, from <b>i4</b> to <b>d3</b>. The [[bucket|condensator]]: <b>long leg in a3</b>, short leg in the <b>minus row</b>.', 'Through this wire the block feels how full the bucket (capacitor) is. Filling and draining takes time, and that time is the tick. From now on the block ticks by itself, about once every second and a half. Slow enough to follow with your eyes.', 'Without the bucket or the wire the ticker does not tick.'],
      ['[[1k brake|r1k]] from <b>b4</b> to <b>b8</b>. The yellow light goes with the long leg in <b>a8</b> and the short one in the <b>minus row</b>.', 'The yellow light (LED) shows every tick, so you can watch along. Every time it comes on, the counter will add one. If the counting goes wrong, first check whether this light blinks.', 'Without this light the counter still counts, but you do not see the tick.'],
      ['Bring the tick to the counter: a wire from <b>c4</b> to <b>c13</b>.', 'This wire brings the tick to the clock input of the counter. The counter counts at the moment the tick goes from off to on. How long the light stays on after that does not matter.', 'Without this wire the counter does not hear the tick and stays at 0.'],
      ['Fix the legs of the counter. To the <b>plus row</b>: <b>a12</b> and <b>a18</b> on the left, <b>j18</b> and <b>j19</b> on the right. To the <b>minus row</b>: <b>a14</b>, <b>a15</b>, <b>a16</b> and <b>a17</b>.', 'The counter has legs for clearing, loading and counting. Fixed like this it simply keeps counting. It counts from 0 to 15 and then starts again at 0. There are only four lights, and nothing bigger fits in them.', 'If the clear leg is at minus, it stays at 0. If the count legs are at minus, it does not count.'],
      ['Bring the four outputs to the left: wires from <b>g14</b> to <b>d21</b>, from <b>g15</b> to <b>d23</b>, from <b>g16</b> to <b>d25</b> and from <b>g17</b> to <b>d27</b>.', 'The outputs of the counter are on the right. These wires bring them to the left, where there is room for the lights. Each output is one place of the number: 1, 2, 4 and 8. You see nothing yet until the lights are connected.', 'Without these wires you do not see the number.'],
      ['Four lights, each with a [[1k brake|r1k]]: from <b>b21</b> to <b>b22</b> with the light from <b>a22</b> to minus, and likewise <b>b23</b> to <b>b24</b> with <b>a24</b>, <b>b25</b> to <b>b26</b> with <b>a26</b>, and <b>b27</b> to <b>b28</b> with <b>a28</b>.', 'The lights (LEDs) of 1, 2, 4 and 8 show the number. Each gets its own brake (resistor). Look at the light of 1: it changes at every tick. The light of 2 changes half as often, and the light of 4 half as often again.', 'Without a brake a light asks the block for too much current.'],
      ['Connect the power supply: red to plus, black to minus. Use a 5 volt USB power supply here.', POWER[1], POWER[2]],
    ],
    inputs: { tick: ['Tick'] },
    say: (s) => (s.tick ? 'Tick! The counter adds one.' : 'The ticker is waiting for the next tick.'),
    help: [
      ['Does the yellow light blink?', 'If not, the mistake is in the ticker. Go through steps 3, 4 and 5, just like in the lesson The ticker.'],
      ['Are there wires from a12 and a18 to the plus row, and from j18 and j19 to the plus row on the right?', 'If one of these legs is at minus, the counter clears itself or does not count on.'],
      ['Does the wire run from c4 to c13?', 'Without this wire the counter does not hear the tick.'],
      HELP_POWER,
    ],
    deeper: [
      ['Counting without a calculating block', 'The counter does not need an adder. A box flips when all the boxes with a lower value are at 1. That is how 0111 becomes 1000 at the next tick.'],
      ['This is where the computer begins', 'A computer works through its program step by step. The program counter says which step is next. In the lesson Your first program you see that happen.'],
      ['The legs of the 74HC161', 'Pin 1 clears (on a 0), pin 2 is the clock, pins 3 to 6 are data for loading a number, pins 7 and 10 switch counting on, pin 9 loads (on a 0). The outputs are 14, 13, 12 and 11, from value 1 to 8. Pin 15 comes on at 15: with it you link two counters.'],
      ['Why are the data legs at minus?', 'You are not loading a number now, but an input must never dangle loose. At minus they stay calm.'],
    ],
  },
  kern: [
    ["Een teller onthoudt een getal en telt bij elke tik er één bij op.","A counter remembers a number and adds one with each tick."],
    ["Je leest het getal af uit vier lampjes: 1, 2, 4 en 8.","You read the number from four lights: 1, 2, 4 and 8."],
    ["Een computer houdt met een teller bij welke programmastap aan de beurt is.","A computer uses a counter to keep track of which program step is next."],
  ],
});
