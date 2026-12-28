import { bouwles } from '../../bouwles.ts';
import { BTN, CHIP, LED, PWR, R, W } from '../../../core.ts';
import { HELP_POWER, POWER, VOEDING, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-54 en opgeslagen voortgang hangen eraan. */
  id: 54,
  nl: {
    chapter: 6, title: 'De stappenteller zonder chip', tech: 'Een ringteller met vier stappen, uit geheugenvakjes en EN-poorten',
    goal: 'Bouw de 74HC4017 na in het klein: bij elke tik schuift het lichtje één stap op, langs vier lampjes.',
    tryText: 'Druk op STAP en kijk hoe het lichtje rondloopt: stap 0, 1, 2, 3 en weer 0. Er brandt altijd precies één lampje.',
    predict: { q: 'Het lichtje staat op stap 3. Je drukt op STAP. Waar gaat het heen?', opts: ['Terug naar stap 0', 'Naar stap 4', 'Het gaat uit', "Nog een tik op stap 3, daarna naar stap 0"], a: 0, why: 'De twee vakjes staan in een kring. Na vier tikken zijn ze terug waar ze begonnen.', set: [{ S: true }, {}, { S: true }, {}, { S: true }, {}, { S: true }] },
    steps: [
      { text: 'Twee [[blokjes|chip|chips]]: de <b>74HC74</b> met pootje 1 in <b>e2</b> en de <b>74HC08</b> met pootje 1 in <b>e11</b>. Inkepingen naar rij 1.', add: [CHIP('74HC74', 2, 'U1'), CHIP('74HC08', 11, 'U2')] },
      { text: 'Stroom voor de blokjes. Verbind onderaan de twee <b>plus-rijen</b> en de twee <b>min-rijen</b>. Draadjes van rechts plus naar <b>j2</b> en <b>j11</b>, en van <b>a8</b> en <b>a17</b> naar de <b>min-rij</b>. Wissen en zetten vast op plus: draadjes van <b>a2</b> en <b>a5</b> naar de <b>plus-rij</b> links, en van <b>j3</b> en <b>j6</b> naar de <b>plus-rij</b> rechts.', add: [W('L+:30', 'R+:30'), W('L-:29', 'R-:29'), W('R+', 'j2'), W('R+', 'j11'), W('a8', 'L-'), W('a17', 'L-'), W('a2', 'L+', 'red'), W('a5', 'L+', 'red'), W('j3', 'R+', 'red'), W('j6', 'R+', 'red')] },
      { text: 'De kring: het eerste vakje krijgt het omgekeerde van het tweede, en het tweede krijgt wat het eerste had. Draadjes van <b>g8</b> naar <b>d3</b> en van <b>c6</b> naar <b>h4</b>.', add: [W('g8', 'd3', 'green'), W('c6', 'h4', 'green')] },
      { text: 'De knop STAP in <b>e26, f26, e28, f28</b>. Draadje van rechts <b>plus</b> naar <b>j26</b>. [[Stroomrem van 10k|r10k]] van <b>a28</b> naar de <b>min-rij</b>. De tik gaat naar beide vakjes: draadjes van <b>b28</b> naar <b>b4</b> en van <b>d4</b> naar <b>g5</b>.', add: [BTN(26, 'S'), W('R+', 'j26'), R('a28', 'L-', 10000), W('b28', 'b4', 'yellow'), W('d4', 'g5', 'yellow')] },
      { text: 'Vier EN-poorten kijken elk naar één stand van de vakjes. Draadjes van <b>d7</b> naar <b>d11</b>, van <b>c7</b> naar <b>g12</b>, van <b>h8</b> naar <b>d12</b>, van <b>i8</b> naar <b>d15</b>, van <b>d6</b> naar <b>d14</b>, van <b>b6</b> naar <b>g16</b>, van <b>g7</b> naar <b>g15</b> en van <b>h7</b> naar <b>h13</b>.', add: [W('d7', 'd11', 'blue'), W('c7', 'g12', 'blue'), W('h8', 'd12', 'blue'), W('i8', 'd15', 'blue'), W('d6', 'd14', 'blue'), W('b6', 'g16', 'blue'), W('g7', 'g15', 'blue'), W('h7', 'h13', 'blue')] },
      { text: 'Vier lampjes, elk met een [[stroomrem van 1k|r1k]]. Stap 0: stroomrem van <b>b13</b> naar <b>b19</b>, lampje van <b>a19</b> naar de <b>min-rij</b>. Stap 1: stroomrem van <b>b16</b> naar <b>b21</b>, lampje van <b>a21</b> naar de <b>min-rij</b>. Stap 2: stroomrem van <b>h17</b> naar <b>h19</b>, lampje van <b>i19</b> naar de <b>min-rij</b> rechts. Stap 3: stroomrem van <b>g14</b> naar <b>g21</b>, lampje van <b>h21</b> naar de <b>min-rij</b> rechts.', add: [R('b13', 'b19', 1000), LED('a19', 'L-', 'green', 'D1'), R('b16', 'b21', 1000), LED('a21', 'L-', 'green', 'D2'), R('h17', 'h19', 1000), LED('i19', 'R-', 'green', 'D3'), R('g14', 'g21', 1000), LED('h21', 'R-', 'green', 'D4')] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min.', add: [PWR('L')] },
    ],
    inputs: [{ id: 'S', label: 'STAP', kind: 'press' }],
    logic: (s, prev, was) => {
      let k = [1, 2, 3].find((i) => prev?.['D' + (i + 1)]) ?? 0;
      if (s.S && !was?.S) k = (k + 1) % 4;
      return { D1: +(k === 0), D2: +(k === 1), D3: +(k === 2), D4: +(k === 3) };
    },
    sequence: [{}, { S: true }, {}, { S: true }, {}, { S: true }, {}, { S: true }, {}, { S: true }, {}],
    say: (s) => (s.S ? 'Tik! Het lichtje schuift één stap op.' : 'Het lichtje wacht op de volgende tik.'),
    help: [
      { q: 'Hebben beide blokjes stroom, en staan wissen en zetten (a2, a5, j3, j6) op plus?', fix: 'Sluit de ontbrekende draadjes aan, en verbind onderaan de plus-rijen en de min-rijen.' },
      { q: 'Loopt het lichtje niet rond? Kijk de kring na: g8 naar d3 en c6 naar h4.', fix: 'Zonder kring geven de vakjes niets aan elkaar door.' },
      { q: 'Branden er twee lampjes tegelijk, of geen? Kijk de acht draadjes naar de EN-poorten na.', fix: 'Elke EN-poort moet precies één stand van de twee vakjes zien.' },
      { q: 'Gaat de tik naar beide vakjes: b28 naar b4 en d4 naar g5?', fix: 'Krijgt één vakje geen tik, dan loopt de kring niet goed rond.' },
      voedingHulp,
    ],
    snap: 'Twee vakjes in een kring gaan langs vier standen: 00, 10, 11, 01. Elke EN-poort herkent één stand en laat zijn lampje branden. De 74HC4017 heeft vijf vakjes in zo’n kring en tien standen, met tien poorten die elk één stand herkennen.',
    names: ['flipflop', 'and'],
    deeper: [
      { level: 1, h: 'Een kring met een draai', p: 'Het laatste vakje komt omgekeerd terug bij het eerste. Daardoor gaan de vakjes eerst één voor één aan en daarna één voor één uit. Zo’n kring heet een Johnson-teller.' },
      { level: 2, h: 'Waarom niet gewoon tellen?', p: 'Bij een gewone teller klappen soms twee vakjes tegelijk om, en dan kan heel even een verkeerd lampje oplichten. In deze kring verandert er per tik maar één vakje. Daarom is de 74HC4017 zo rustig.' },
      { level: 2, h: 'Vijf vakjes, tien stappen', p: 'Met n vakjes in een kring krijg je 2n standen. De 74HC4017 heeft er vijf, dus tien stappen. Elke poort kijkt naar maar twee vakjes.' },
    ],
    challenge: 'Hoeveel vakjes heb je nodig voor zes stappen? En hoeveel EN-poorten?',
    coach: 'Schrijf bij elke stap op welke vakjes aan staan. Zie je dat er per tik maar één verandert?',
    parts: [['bb', 1], ['c74', 1], ['c08', 1], ['btn', 1], ['led', 4], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['L+', 'R+'], ['L-', 'R-'], ['d3', 'f8'], ['c6', 'h4'], ['b4', 'g5']], links: [['a28', 'L-', 'res', 10000]] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je bouwt een stappenteller: een lichtje dat bij elke tik één lampje opschuift. Twee geheugenvakjes in een kring en vier EN-poorten. Zo werkt de 74HC4017 van binnen, met vier stappen in plaats van tien.',
      happens: 'Bij elke druk op STAP gaat het volgende lampje aan en het vorige uit. Na stap 3 begint het weer bij 0.',
      plan: ['Twee blokjes met stroom, wissen en zetten vast.', 'De kring tussen de twee vakjes.', 'De knop STAP voor beide vakjes.', 'Vier EN-poorten die elk één stand herkennen.', 'Vier lampjes en de voeding.'],
      learn: 'Geheugenvakjes in een kring lopen langs vaste standen. Poorten herkennen elke stand en wijzen zo één stap aan.',
    },
    steps: [
      ['De 74HC74 heeft de twee vakjes van de kring. De 74HC08 heeft vier EN-poorten (AND): één per stap. Straks brandt er steeds één van de vier lampjes. Zo weet een computer met welke stap van een opdracht hij bezig is.', 'Zonder vakjes onthoudt niemand bij welke stap je bent.'],
      ['Elk blokje heeft eigen stroom nodig. Wissen en zetten werken op een 0, dus op plus doen ze niets. Na het aansluiten begint de kring op een willekeurige stap. Druk een paar keer en je ziet hem netjes rondgaan.', 'Een losse ingang vangt storing op en dan springt het lichtje zomaar.'],
      ['Het eerste vakje krijgt het omgekeerde van het tweede. Zo wordt het een kring met een draai. Daardoor ontstaan er vier standen na elkaar: 00, 10, 11, 01, en dan weer 00. Bij elke tik verandert er maar één bit.', 'Zonder kring geven de vakjes niets aan elkaar door en staat het lichtje stil.'],
      ['De knop STAP is de klok voor beide vakjes tegelijk. De stroomrem (weerstand) houdt hem in rust op 0. Elke druk is één stap verder in de kring. Na vier drukken ben je helemaal rond.', 'Zonder klok gebeurt er niets.'],
      ['Elke EN-poort krijgt twee draadjes: van elk vakje de stand die bij zijn stap hoort. Kloppen ze allebei, dan zegt die poort ja en gaat zijn lampje aan. Bij de andere drie klopt er altijd minstens één niet.', 'Zonder deze draadjes weet geen enkel lampje wanneer het aan moet.'],
      ['De lampjes (LED) laten zien bij welke stap je bent. Druk een paar keer op STAP en het lichtje loopt rond: 0, 1, 2, 3 en weer 0. Er branden er nooit twee tegelijk.', 'Zonder lampjes zie je de stappen niet.'],
      VOEDING,
    ],
  },
  en: {
    title: 'The step counter without a chip', tech: 'A ring counter with four steps, from memory boxes and AND gates',
    goal: 'Rebuild the 74HC4017 in small: on every tick the light moves one step on, along four lights.',
    tryText: 'Press STEP and watch the light go round: step 0, 1, 2, 3 and 0 again. Exactly one light is always on.',
    snap: 'Two boxes in a ring go through four states: 00, 10, 11, 01. Each AND gate recognises one state and lights its light. The 74HC4017 has five boxes in a ring like this and ten states, with ten gates that each recognise one state.',
    challenge: 'How many boxes do you need for six steps? And how many AND gates?',
    coach: 'At every step, write down which boxes are on. Do you see that only one changes per tick?',
    intro: {
      what: 'You build a step counter: a light that moves on by one light on every tick. Two memory boxes in a ring and four AND gates. That is how the 74HC4017 works inside, with four steps instead of ten.',
      happens: 'Every press of STEP turns on the next light and the previous one off. After step 3 it starts at 0 again.',
      plan: ['Two blocks with power, clear and set tied.', 'The ring between the two boxes.', 'The STEP button for both boxes.', 'Four AND gates that each recognise one state.', 'Four lights and the power.'],
      learn: 'Memory boxes in a ring go through fixed states. Gates recognise each state and so point at one step.',
    },
    predict: { q: 'The light is at step 3. You press STEP. Where does it go?', opts: ['Back to step 0', 'To step 4', 'It goes out', "Another tick at step 3, then to step 0"], why: 'The two boxes are in a ring. After four ticks they are back where they started.' },
    steps: [
      ['Two [[blocks|chip|chips]]: the <b>74HC74</b> with leg 1 in <b>e2</b> and the <b>74HC08</b> with leg 1 in <b>e11</b>. Notches toward row 1.', 'The 74HC74 has the two boxes of the ring. The 74HC08 has four AND gates: one per step. Soon one of the four lights will always be on. That is how a computer knows which step of an instruction it is doing.', 'Without boxes nobody remembers which step you are at.'],
      ['Power for the blocks. At the bottom, connect the two <b>plus rows</b> and the two <b>minus rows</b>. Wires from plus on the right to <b>j2</b> and <b>j11</b>, and from <b>a8</b> and <b>a17</b> to the <b>minus row</b>. Clear and set on plus: wires from <b>a2</b> and <b>a5</b> to the <b>plus row</b> on the left, and from <b>j3</b> and <b>j6</b> to the <b>plus row</b> on the right.', 'Each block needs its own power. Clear and set work on a 0, so on plus they do nothing. After connecting, the ring starts at a random step. Press a few times and you will see it go round neatly.', 'A loose input picks up noise and then the light jumps at random.'],
      ['The ring: the first box gets the opposite of the second, and the second gets what the first had. Wires from <b>g8</b> to <b>d3</b> and from <b>c6</b> to <b>h4</b>.', 'The first box gets the opposite of the second. That makes it a ring with a twist. That gives four states in a row: 00, 10, 11, 01, and then 00 again. At every tick only one bit changes.', 'Without a ring the boxes pass nothing on and the light stands still.'],
      ['The STEP button in <b>e26, f26, e28, f28</b>. A wire from <b>plus</b> on the right to <b>j26</b>. [[10k brake|r10k]] from <b>a28</b> to the <b>minus row</b>. The tick goes to both boxes: wires from <b>b28</b> to <b>b4</b> and from <b>d4</b> to <b>g5</b>.', 'The STEP button is the clock for both boxes at once. The brake (resistor) keeps it at 0 at rest. Every press is one step further round the ring. After four presses you are all the way round, back at the start.', 'Without a clock nothing happens.'],
      ['Four AND gates each look at one state of the boxes. Wires from <b>d7</b> to <b>d11</b>, from <b>c7</b> to <b>g12</b>, from <b>h8</b> to <b>d12</b>, from <b>i8</b> to <b>d15</b>, from <b>d6</b> to <b>d14</b>, from <b>b6</b> to <b>g16</b>, from <b>g7</b> to <b>g15</b> and from <b>h7</b> to <b>h13</b>.', 'Each AND gate gets two wires: from each box the state that belongs to its step. If both match, that gate says yes and its light comes on. For the other three at least one never matches.', 'Without these wires no light knows when to turn on.'],
      ['Four lights, each with a [[1k brake|r1k]]. Step 0: brake from <b>b13</b> to <b>b19</b>, light from <b>a19</b> to the <b>minus row</b>. Step 1: brake from <b>b16</b> to <b>b21</b>, light from <b>a21</b> to the <b>minus row</b>. Step 2: brake from <b>h17</b> to <b>h19</b>, light from <b>i19</b> to the <b>minus row</b> on the right. Step 3: brake from <b>g14</b> to <b>g21</b>, light from <b>h21</b> to the <b>minus row</b> on the right.', 'The lights (LED) show which step you are at. Press STEP a few times and the light runs round: 0, 1, 2, 3 and back to 0. Never two at the same time.', 'Without lights you cannot see the steps.'],
      POWER,
    ],
    inputs: { S: ['STEP'] },
    say: (s) => (s.S ? 'Tick! The light moves one step on.' : 'The light waits for the next tick.'),
    help: [
      ['Do both blocks have power, and are clear and set (a2, a5, j3, j6) on plus?', 'Connect the missing wires, and join the plus rows and the minus rows at the bottom.'],
      ['Does the light not go round? Check the ring: g8 to d3 and c6 to h4.', 'Without a ring the boxes pass nothing on to each other.'],
      ['Are two lights on at once, or none? Check the eight wires to the AND gates.', 'Each AND gate must see exactly one state of the two boxes.'],
      ['Does the tick go to both boxes: b28 to b4 and d4 to g5?', 'If one box gets no tick, the ring does not go round properly.'],
      HELP_POWER,
    ],
    deeper: [
      ['A ring with a twist', 'The last box comes back inverted into the first. So the boxes first turn on one by one and then turn off one by one. A ring like this is called a Johnson counter.'],
      ['Why not just count?', 'In an ordinary counter two boxes sometimes flip at once, and then a wrong light can flash for a moment. In this ring only one box changes per tick. That is why the 74HC4017 is so calm.'],
      ['Five boxes, ten steps', 'With n boxes in a ring you get 2n states. The 74HC4017 has five, so ten steps. Each gate only looks at two boxes.'],
    ],
  },
  kern: [
    ["Geheugenvakjes in een kring lopen langs vaste standen.","Memory cells in a ring move through fixed states."],
    ["Elke EN-poort (AND) herkent één stand en laat zijn lampje branden.","Each AND gate recognises one state and lights its light."],
    ["Zo wijst een stappenteller bij elke tik de volgende stap aan, zoals de 74HC4017.","That way a step counter points to the next step at each tick, like the 74HC4017."],
  ],
});
