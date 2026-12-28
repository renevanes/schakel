import { bouwles } from '../../bouwles.ts';
import { BTN, CHIP, LED, PWR, R, W } from '../../../core.ts';
import { HELP_POWER, POWER, VOEDING, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-52 en opgeslagen voortgang hangen eraan. */
  id: 52,
  nl: {
    chapter: 6, title: 'De teller zonder chip', tech: 'Een teller van twee bits uit geheugenvakjes en een ANDERS-poort',
    goal: 'Bouw de 74HC161 na in het klein: twee geheugenvakjes die bij elke tik samen één verder tellen.',
    tryText: 'Druk op TEL en kijk naar de twee lampjes: 0, 1, 2, 3 en dan weer 0. Het linker lampje is 1 waard, het rechter 2.',
    predict: { q: 'De teller staat op 3: beide lampjes branden. Je drukt op TEL. Wat zie je?', opts: ['Beide lampjes uit: de teller begint weer bij 0', 'Er gaat een derde lampje aan', 'Er verandert niets', "Alleen het lampje van 1 gaat uit, zodat er 2 overblijft"], a: 0, why: 'Met twee bits kun je tot 3 tellen. Bij de volgende tik klappen beide vakjes om en sta je weer op 0, net als de 74HC161 na 15.', set: [{ S: true }, {}, { S: true }, {}, { S: true }, {}, { S: true }] },
    steps: [
      { text: 'Twee [[blokjes|chip|chips]]: de <b>74HC74</b> met pootje 1 in <b>e2</b> en de <b>74HC86</b> met pootje 1 in <b>e11</b>. Inkepingen naar rij 1.', add: [CHIP('74HC74', 2, 'U1'), CHIP('74HC86', 11, 'U2')] },
      { text: 'Stroom voor de blokjes. Verbind onderaan de twee <b>plus-rijen</b> en de twee <b>min-rijen</b>. Draadjes van rechts plus naar <b>j2</b> en <b>j11</b>, en van <b>a8</b> en <b>a17</b> naar de <b>min-rij</b>.', add: [W('L+:30', 'R+:30'), W('L-:29', 'R-:29'), W('R+', 'j2'), W('R+', 'j11'), W('a8', 'L-'), W('a17', 'L-')] },
      { text: 'Wissen en zetten staan vast op plus: draadjes van <b>a2</b> en <b>a5</b> naar de <b>plus-rij</b> links, en van <b>j3</b> en <b>j6</b> naar de <b>plus-rij</b> rechts. De ANDERS-poorten die je niet gebruikt gaan naar min: draadjes van <b>a14</b> en <b>a15</b> naar de <b>min-rij</b> links, en van <b>j12</b>, <b>j13</b>, <b>j15</b> en <b>j16</b> naar de <b>min-rij</b> rechts.', add: [W('a2', 'L+', 'red'), W('a5', 'L+', 'red'), W('j3', 'R+', 'red'), W('j6', 'R+', 'red'), W('a14', 'L-', 'black'), W('a15', 'L-', 'black'), W('j12', 'R-', 'black'), W('j13', 'R-', 'black'), W('j15', 'R-', 'black'), W('j16', 'R-', 'black')] },
      { text: 'Het eerste vakje (de 1) klapt bij elke tik om: het krijgt zijn eigen omgekeerde terug. Draadje van <b>d7</b> naar <b>d3</b>.', add: [W('d7', 'd3', 'green')] },
      { text: 'Het tweede vakje (de 2) klapt om als het eerste op 1 staat. Dat regelt de ANDERS-poort. Draadjes van <b>g7</b> naar <b>d11</b>, van <b>c6</b> naar <b>c12</b> en van <b>d13</b> naar <b>g4</b>.', add: [W('g7', 'd11', 'blue'), W('c6', 'c12', 'blue'), W('d13', 'g4', 'green')] },
      { text: 'De knop TEL in <b>e20, f20, e22, f22</b>. Draadje van rechts <b>plus</b> naar <b>j20</b>. [[Stroomrem van 10k|r10k]] van <b>a22</b> naar de <b>min-rij</b>. De tik gaat naar beide vakjes: draadjes van <b>b22</b> naar <b>b4</b> en van <b>d4</b> naar <b>g5</b>.', add: [BTN(20, 'S'), W('R+', 'j20'), R('a22', 'L-', 10000), W('b22', 'b4', 'yellow'), W('d4', 'g5', 'yellow')] },
      { text: 'Twee lampjes, elk met een [[stroomrem van 1k|r1k]]. De 1: stroomrem van <b>b6</b> naar <b>b9</b>, lampje van <b>a9</b> naar de <b>min-rij</b> links. De 2: stroomrem van <b>h7</b> naar <b>h9</b>, lampje van <b>i9</b> naar de <b>min-rij</b> rechts.', add: [R('b6', 'b9', 1000), LED('a9', 'L-', 'red', 'D1'), R('h7', 'h9', 1000), LED('i9', 'R-', 'red', 'D2')] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min.', add: [PWR('L')] },
    ],
    inputs: [{ id: 'S', label: 'TEL', kind: 'press' }],
    logic: (s, prev, was) => {
      let n = (prev?.D1 ?? 0) + 2 * (prev?.D2 ?? 0);
      if (s.S && !was?.S) n = (n + 1) & 3;
      return { D1: n & 1, D2: n >> 1 };
    },
    sequence: [{}, { S: true }, {}, { S: true }, {}, { S: true }, {}, { S: true }, {}, { S: true }, {}],
    say: (s) => (s.S ? 'Tik! De teller telt één verder.' : 'De teller wacht op de volgende tik.'),
    help: [
      { q: 'Hebben beide blokjes stroom: plus naar j2 en j11, min naar a8 en a17?', fix: 'Sluit de ontbrekende draadjes aan, en verbind onderaan de plus-rijen en de min-rijen.' },
      { q: 'Klapt het linker lampje niet om bij elke tik? Kijk het draadje van d7 naar d3 na.', fix: 'Dat draadje geeft het eerste vakje zijn eigen omgekeerde terug.' },
      { q: 'Telt het rechter lampje niet mee? Kijk de draadjes van g7 naar d11, van c6 naar c12 en van d13 naar g4 na.', fix: 'Die gaan langs de ANDERS-poort, die beslist of het tweede vakje omklapt.' },
      { q: 'Gaat de tik naar beide vakjes: b22 naar b4 en d4 naar g5?', fix: 'Krijgt één vakje geen tik, dan telt de teller niet goed.' },
      voedingHulp,
    ],
    snap: 'Een teller is een rij geheugenvakjes die op dezelfde tik letten. Het eerste vakje klapt altijd om. Het tweede klapt alleen om als het eerste op 1 staat. Zo tel je binair: 00, 01, 10, 11. In de 74HC161 zitten vier vakjes, en voor het derde en vierde vakje zorgen EN-poorten dat ze alleen omklappen als alle vakjes ervoor op 1 staan.',
    names: ['teller', 'binair'],
    deeper: [
      { level: 1, h: 'Waarom ANDERS?', p: 'Het tweede vakje moet omklappen als het eerste 1 is, en blijven als het eerste 0 is. Nieuw = oud ANDERS eerste. Dat is precies wat een ANDERS-poort doet.' },
      { level: 2, h: 'Een derde vakje', p: 'Het derde vakje klapt om als het eerste én het tweede op 1 staan: nieuw = oud ANDERS (eerste EN tweede). Met een EN-poort erbij tel je tot 7.' },
      { level: 2, h: 'Laden en wissen', p: 'De 74HC161 kan ook een getal overnemen (laden) in plaats van tellen. Daarvoor zit voor elk vakje een kiezer: tellen of laden. Zo springt de programmateller.' },
    ],
    challenge: 'Hoeveel keer moet je drukken voordat de teller weer bij 0 is? En met drie vakjes?',
    coach: 'Tel hardop mee in gewone getallen terwijl je drukt: 0, 1, 2, 3, 0. Klopt het met de lampjes?',
    parts: [['bb', 1], ['c74', 1], ['c86', 1], ['btn', 1], ['led', 2], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['L+', 'R+'], ['L-', 'R-'], ['d3', 'e7'], ['b4', 'g5']], links: [['a22', 'L-', 'res', 10000]] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je bouwt een kleine teller: twee geheugenvakjes en een ANDERS-poort. Zo werkt de 74HC161 van binnen, alleen met twee bits in plaats van vier.',
      happens: 'Bij elke druk op TEL telt de teller één verder: 0, 1, 2, 3 en weer 0.',
      plan: ['Twee blokjes met stroom.', 'Wissen, zetten en ongebruikte poorten vastzetten.', 'Het eerste vakje klapt om bij elke tik.', 'Het tweede vakje via de ANDERS-poort.', 'De knop TEL, de lampjes en de voeding.'],
      learn: 'Een teller is een rij geheugenvakjes die samen op één tik letten en omklappen volgens een vaste regel.',
    },
    steps: [
      ['De 74HC74 heeft twee geheugenvakjes: de 1 en de 2 van je getal. De ANDERS-poort (XOR) beslist wanneer de 2 omklapt. Met twee vakjes tel je tot 3. Voor elk vakje erbij kun je twee keer zo ver tellen. Grote tellers zijn net zo gebouwd.', 'Zonder geheugenvakjes is er niets om te tellen.'],
      ['Elk blokje heeft eigen stroom nodig: plus rechtsboven, min linksonder. Zodra de voeding aan gaat, geven alle poorten meteen antwoord op wat er op hun ingangen staat. Nu nog de draadjes ertussen.', 'Zonder stroom geven de blokjes geen antwoord.'],
      ['Wissen en zetten werken op een 0, dus op plus doen ze niets. Ongebruikte poorten mogen niet loshangen. De teller begint na het aansluiten op een willekeurig getal. Met tellen kom je vanzelf weer bij 0 uit.', 'Een losse ingang vangt storing op: de teller springt dan zomaar naar 0 of het blokje wordt warm.'],
      ['Het vakje krijgt zijn eigen omgekeerde als nieuwe waarde. Bij elke tik klapt het dus om: 0, 1, 0, 1. Dat is precies wat het rechtercijfer van een binair getal doet: om en om 0 en 1.', 'Zonder dit draadje weet het eerste vakje niet wat het moet bewaren.'],
      ['Nieuw = oud ANDERS eerste: het tweede vakje klapt alleen om als het eerste op 1 staat. Zo krijg je 00, 01, 10, 11 en weer 00. Met gewone cijfers is dat 0, 1, 2, 3 en opnieuw.', 'Zonder de ANDERS-poort telt het tweede vakje niet mee en kom je niet verder dan 1.'],
      ['De knop TEL is de klok voor beide vakjes tegelijk. De stroomrem (weerstand) houdt hem in rust op 0. Omdat ze samen kijken, zie je nooit een tussenstand. Daarom heet dit een teller met één gezamenlijke klok.', 'Zonder klok kijken de vakjes nooit en blijft de teller staan.'],
      ['De lampjes (LED) laten het getal zien: links is 1 waard, rechts 2. Druk vier keer op TEL en je bent weer terug waar je begon. Een losse knop kan natrillen, dan telt hij er soms twee.', 'Zonder lampjes zie je niet tot hoever je geteld hebt.'],
      VOEDING,
    ],
  },
  en: {
    title: 'The counter without a chip', tech: 'A two-bit counter from memory boxes and an XOR gate',
    goal: 'Rebuild the 74HC161 in small: two memory boxes that count one further together on every tick.',
    tryText: 'Press COUNT and watch the two lights: 0, 1, 2, 3 and then 0 again. The left light is worth 1, the right one 2.',
    snap: 'A counter is a row of memory boxes that watch the same tick. The first box always flips. The second only flips when the first is 1. That is how you count in binary: 00, 01, 10, 11. The 74HC161 holds four boxes, and for the third and fourth box AND gates make sure they only flip when all boxes before them are 1.',
    challenge: 'How many times do you have to press before the counter is back at 0? And with three boxes?',
    coach: 'Count out loud in ordinary numbers while you press: 0, 1, 2, 3, 0. Does it match the lights?',
    intro: {
      what: 'You build a small counter: two memory boxes and an XOR gate. That is how the 74HC161 works inside, only with two bits instead of four.',
      happens: 'Every press of COUNT counts one further: 0, 1, 2, 3 and back to 0.',
      plan: ['Two blocks with power.', 'Tie clear, set and unused gates.', 'The first box flips on every tick.', 'The second box through the XOR gate.', 'The COUNT button, the lights and the power.'],
      learn: 'A counter is a row of memory boxes that watch one tick together and flip by a fixed rule.',
    },
    predict: { q: 'The counter is at 3: both lights are on. You press COUNT. What do you see?', opts: ['Both lights off: the counter starts at 0 again', 'A third light turns on', 'Nothing changes', "Only the light for 1 turns off, leaving 2"], why: 'With two bits you can count to 3. On the next tick both boxes flip and you are back at 0, just like the 74HC161 after 15.' },
    steps: [
      ['Two [[blocks|chip|chips]]: the <b>74HC74</b> with leg 1 in <b>e2</b> and the <b>74HC86</b> with leg 1 in <b>e11</b>. Notches toward row 1.', 'The 74HC74 has two memory boxes: the 1 and the 2 of your number. The XOR gate decides when the 2 flips. With two boxes you count up to 3. Every extra box lets you count twice as far. Large counters are built the same way.', 'Without memory boxes there is nothing to count.'],
      ['Power for the blocks. At the bottom, connect the two <b>plus rows</b> and the two <b>minus rows</b>. Wires from plus on the right to <b>j2</b> and <b>j11</b>, and from <b>a8</b> and <b>a17</b> to the <b>minus row</b>.', 'Each block needs its own power: plus top right, minus bottom left. As soon as the power goes on, all gates answer at once to what is on their inputs. Now only the wires in between are missing.', 'Without power the blocks give no answer.'],
      ['Clear and set stay on plus: wires from <b>a2</b> and <b>a5</b> to the <b>plus row</b> on the left, and from <b>j3</b> and <b>j6</b> to the <b>plus row</b> on the right. The XOR gates you do not use go to minus: wires from <b>a14</b> and <b>a15</b> to the <b>minus row</b> on the left, and from <b>j12</b>, <b>j13</b>, <b>j15</b> and <b>j16</b> to the <b>minus row</b> on the right.', 'Clear and set work on a 0, so on plus they do nothing. Unused gates must not dangle. After connecting, the counter starts at a random number. By counting on, you get back to 0 by yourself.', 'A loose input picks up noise: the counter then jumps to 0 at random or the block gets warm.'],
      ['The first box (the 1) flips on every tick: it gets its own opposite back. A wire from <b>d7</b> to <b>d3</b>.', 'The box gets its own opposite as its new value. So it flips on every tick: 0, 1, 0, 1. That is exactly what the right-hand digit of a binary number does: 0 and 1 in turn, however far you count.', 'Without this wire the first box does not know what to store.'],
      ['The second box (the 2) flips when the first is 1. The XOR gate takes care of that. Wires from <b>g7</b> to <b>d11</b>, from <b>c6</b> to <b>c12</b> and from <b>d13</b> to <b>g4</b>.', 'New = old XOR first: the second box only flips when the first is 1. That gives you 00, 01, 10, 11 and 00 again. In ordinary digits that is 0, 1, 2, 3 and round again.', 'Without the XOR gate the second box does not count along and you never get past 1.'],
      ['The COUNT button in <b>e20, f20, e22, f22</b>. A wire from <b>plus</b> on the right to <b>j20</b>. [[10k brake|r10k]] from <b>a22</b> to the <b>minus row</b>. The tick goes to both boxes: wires from <b>b22</b> to <b>b4</b> and from <b>d4</b> to <b>g5</b>.', 'The COUNT button is the clock for both boxes at once. The brake (resistor) keeps it at 0 at rest. Because they look together, you never see an in-between state. That is why this is called a counter with one shared clock.', 'Without a clock the boxes never look and the counter stands still.'],
      ['Two lights, each with a [[1k brake|r1k]]. The 1: brake from <b>b6</b> to <b>b9</b>, light from <b>a9</b> to the <b>minus row</b> on the left. The 2: brake from <b>h7</b> to <b>h9</b>, light from <b>i9</b> to the <b>minus row</b> on the right.', 'The lights (LED) show the number: left is worth 1, right 2. Press COUNT four times and you are back where you started. A loose button can bounce, and then it sometimes counts two.', 'Without lights you cannot see how far you have counted.'],
      POWER,
    ],
    inputs: { S: ['COUNT'] },
    say: (s) => (s.S ? 'Tick! The counter counts one further.' : 'The counter waits for the next tick.'),
    help: [
      ['Do both blocks have power: plus to j2 and j11, minus to a8 and a17?', 'Connect the missing wires, and join the plus rows and the minus rows at the bottom.'],
      ['Does the left light not flip on every tick? Check the wire from d7 to d3.', 'That wire gives the first box its own opposite back.'],
      ['Does the right light not count along? Check the wires from g7 to d11, from c6 to c12 and from d13 to g4.', 'They go through the XOR gate, which decides whether the second box flips.'],
      ['Does the tick go to both boxes: b22 to b4 and d4 to g5?', 'If one box gets no tick, the counter does not count properly.'],
      HELP_POWER,
    ],
    deeper: [
      ['Why XOR?', 'The second box must flip when the first is 1, and stay when the first is 0. New = old XOR first. That is exactly what an XOR gate does.'],
      ['A third box', 'The third box flips when the first and the second are 1: new = old XOR (first AND second). With an AND gate added you count to 7.'],
      ['Loading and clearing', 'The 74HC161 can also take over a number (load) instead of counting. For that each box has a selector in front: count or load. That is how the program counter jumps.'],
    ],
  },
  kern: [
    ["Een teller is een rij geheugenvakjes die op dezelfde tik letten.","A counter is a row of memory cells that watch the same tick."],
    ["Het eerste vakje klapt bij elke tik om.","The first cell flips at every tick."],
    ["Een volgend vakje klapt alleen om als alle vakjes ervoor op 1 staan; daar zorgen EN-poorten (AND) voor.","A later cell only flips when all cells before it are 1; AND gates take care of that."],
  ],
});
