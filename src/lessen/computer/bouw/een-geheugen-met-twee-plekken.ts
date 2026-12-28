import { bouwles } from '../../bouwles.ts';
import { BTN, CHIP, LED, PWR, R, TG, W } from '../../../core.ts';
import { HELP_POWER, POWER, VOEDING, bit, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-51 en opgeslagen voortgang hangen eraan. */
  id: 51,
  nl: {
    chapter: 6, title: 'Een geheugen met twee plekken', tech: 'Zo werkt de geheugenchip (SRAM) van binnen',
    goal: 'Bouw een heel klein werkgeheugen: twee plekken van één bit, met een adres om de plek te kiezen.',
    tryText: 'Kies plek 0 of 1 met het adres. Kies wat je wilt bewaren en druk op SCHRIJF. Wissel daarna van plek: het lampje Lezen laat zien wat op de gekozen plek staat.',
    predict: { q: 'Op plek 0 staat een 1, op plek 1 een 0. Je zet het adres op 1. Wat laat het lampje Lezen zien?', opts: ['0, wat op plek 1 staat', '1, wat op plek 0 staat', 'Niets, je hebt niet geschreven', "2, de twee plekken samen"], a: 0, why: 'Het adres kiest welke plek je leest. Lezen gaat vanzelf, daarvoor hoef je niet te drukken.', set: [{ D: true }, { D: true, S: true }, {}, { A: true }] },
    steps: [
      { text: 'Drie [[blokjes|chip|chips]]: de <b>74HC74</b> met pootje 1 in <b>e2</b>, en twee keer de <b>74HC00</b>: pootje 1 in <b>e11</b> en in <b>e20</b>. Inkepingen naar rij 1. De 74HC74 heeft de twee geheugenplekken, de NEN-poorten kiezen de plek.', add: [CHIP('74HC74', 2, 'U1'), CHIP('74HC00', 11, 'U2'), CHIP('74HC00', 20, 'U3')] },
      { text: 'Stroom voor de blokjes. Verbind onderaan de twee <b>plus-rijen</b> en de twee <b>min-rijen</b>. Draadjes van rechts plus naar <b>j2</b>, <b>j11</b> en <b>j20</b>, en van <b>a8</b>, <b>a17</b> en <b>a26</b> naar de <b>min-rij</b>.', add: [W('L+:30', 'R+:30'), W('L-:29', 'R-:29'), W('R+', 'j2'), W('R+', 'j11'), W('R+', 'j20'), W('a8', 'L-'), W('a17', 'L-'), W('a26', 'L-')] },
      { text: 'Wissen en zetten van de geheugenplekken staan vast op plus: draadjes van <b>a2</b> en <b>a5</b> naar de <b>plus-rij</b> links, en van <b>j3</b> en <b>j6</b> naar de <b>plus-rij</b> rechts.', add: [W('a2', 'L+', 'red'), W('a5', 'L+', 'red'), W('j3', 'R+', 'red'), W('j6', 'R+', 'red')] },
      { text: 'Het adres: het draadje in <b>a11</b> kiest de plek. Min is plek 0, plus is plek 1. Breng het adres rond met draadjes van <b>d11</b> naar <b>d12</b>, van <b>c12</b> naar <b>c15</b> en van <b>b15</b> naar <b>g21</b>. Het omgekeerde adres gaat van <b>d13</b> naar <b>g12</b> en van <b>c13</b> naar <b>c24</b>.', add: [TG('a11', 'A', 'L'), W('d11', 'd12'), W('c12', 'c15'), W('b15', 'g21', 'blue'), W('d13', 'g12'), W('c13', 'c24')] },
      { text: 'De knop SCHRIJF in <b>e27, f27, e29, f29</b>. Draadje van rechts <b>plus</b> naar <b>j27</b>. [[Stroomrem van 10k|r10k]] van <b>a29</b> naar de <b>min-rij</b>. Draadjes van <b>b29</b> naar <b>b14</b> en van <b>d14</b> naar <b>h13</b>.', add: [BTN(27, 'S'), W('R+', 'j27'), R('a29', 'L-:28', 10000), W('b29', 'b14', 'yellow'), W('d14', 'h13', 'yellow')] },
      { text: 'SCHRIJF EN adres maakt de klok van elke plek. Draadjes van <b>d16</b> naar <b>g16</b>, van <b>h16</b> naar <b>h15</b>, van <b>i17</b> naar <b>i5</b>, van <b>g14</b> naar <b>d20</b>, van <b>c20</b> naar <b>c21</b> en van <b>d22</b> naar <b>d4</b>.', add: [W('d16', 'g16'), W('h16', 'h15'), W('i17', 'i5', 'yellow'), W('g14', 'd20'), W('c20', 'c21'), W('d22', 'd4', 'yellow')] },
      { text: 'Wat je wilt bewaren: het draadje in <b>a3</b>. Min is 0, plus is 1. Draadje van <b>b3</b> naar <b>g4</b>, zodat beide plekken het zien.', add: [TG('a3', 'D', 'L'), W('b3', 'g4', 'green')] },
      { text: 'Lezen: het adres kiest welke plek naar buiten komt. Draadjes van <b>d6</b> naar <b>d23</b>, van <b>g7</b> naar <b>g22</b>, van <b>d25</b> naar <b>g25</b> en van <b>h23</b> naar <b>h24</b>.', add: [W('d6', 'd23', 'green'), W('g7', 'g22', 'green'), W('d25', 'g25'), W('h23', 'h24')] },
      { text: 'Drie lampjes, elk met een [[stroomrem van 1k|r1k]]. Plek 0: stroomrem van <b>c6</b> naar <b>c9</b>, lampje van <b>b9</b> naar de <b>min-rij</b> links. Plek 1: stroomrem van <b>h7</b> naar <b>h9</b>, lampje van <b>i9</b> naar de <b>min-rij</b> rechts. Lezen: stroomrem van <b>h26</b> naar <b>h28</b>, lampje van <b>i28</b> naar de <b>min-rij</b> rechts.', add: [R('c6', 'c9', 1000), LED('b9', 'L-', 'yellow', 'D1'), R('h7', 'h9', 1000), LED('i9', 'R-', 'yellow', 'D2'), R('h26', 'h28', 1000), LED('i28', 'R-', 'green', 'D3')] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min.', add: [PWR('L')] },
    ],
    inputs: [{ id: 'A', label: 'Adres', kind: 'bit' }, { id: 'D', label: 'Bewaar', kind: 'bit' }, { id: 'S', label: 'SCHRIJF', kind: 'press' }],
    logic: (s, prev, was) => {
      const write = s.S && !was?.S, p0 = write && !s.A ? bit(s.D) : prev?.D1 ?? 0, p1 = write && s.A ? bit(s.D) : prev?.D2 ?? 0;
      return { D1: p0, D2: p1, D3: s.A ? p1 : p0 };
    },
    sequence: [{}, { D: true }, { D: true, S: true }, { D: true }, { A: true }, { A: true, S: true }, { A: true }, {}, { A: true }, { A: true, D: true }, { A: true, D: true, S: true }, { A: true }, {}, { S: true }, {}, { A: true }],
    say: (s) => 'Adres ' + bit(s.A) + ', bewaar een ' + bit(s.D) + (s.S ? '. Je drukt op SCHRIJF.' : '.'),
    help: [
      { q: 'Hebben alle drie de blokjes stroom: plus naar j2, j11 en j20, min naar a8, a17 en a26?', fix: 'Sluit de ontbrekende draadjes aan, en verbind onderaan de plus-rijen en de min-rijen.' },
      { q: 'Staan wissen en zetten vast op plus: a2, a5, j3 en j6?', fix: 'Anders wordt een plek steeds gewist of gezet, wat je ook schrijft.' },
      { q: 'Verandert de verkeerde plek als je schrijft? Kijk de draadjes van i17 naar i5 en van d22 naar d4 na.', fix: 'Dat zijn de klokken van plek 1 en plek 0. Zitten ze omgewisseld, dan schrijf je op de andere plek.' },
      { q: 'Laat Lezen niet de goede plek zien? Kijk de draadjes van d6 naar d23 en van g7 naar g22 na.', fix: 'Die brengen beide plekken naar de poorten die kiezen wat je leest.' },
      voedingHulp,
    ],
    snap: 'Een geheugenchip is een heleboel plekken met een adres. Het adres kiest welke plek je leest, en bij SCHRIJF ook welke plek het nieuwe bit krijgt. Jouw geheugen heeft twee plekken van één bit. De AS6C1008 heeft er 131 072, van acht bits elk, maar werkt precies zo.',
    names: ['register'],
    deeper: [
      { level: 1, h: 'Twee keer kiezen', p: 'Bij schrijven kiest het adres welke klok een tik krijgt. Bij lezen kiest het adres welke plek naar buiten komt. Dat is twee keer dezelfde keuze, met andere poorten.' },
      { level: 2, h: 'Meer plekken', p: 'Met twee adresdraadjes heb je vier plekken, met drie acht. Elk extra draadje verdubbelt het geheugen. De AS6C1008 heeft er zeventien: 131 072 plekken.' },
      { level: 2, h: 'Zo zit het in de echte chip', p: 'Een echte plek is geen 74HC74 maar een kringetje van zes stroomdeurtjes, zoals in Onthouden zonder chip. En het kiezen doet een grote vertaler zoals de 74HC138.' },
    ],
    challenge: 'Schrijf op plek 0 een 1 en op plek 1 een 0. Zet de stroom uit en weer aan. Wat is er nog over?',
    coach: 'Zeg hardop wat je doet: adres, bewaren, schrijven. Zo praat een processor ook met zijn geheugen.',
    parts: [['bb', 1], ['c74', 1], ['c00', 2], ['btn', 1], ['led', 3], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['L+', 'R+'], ['L-', 'R-'], ['a11', 'g21'], ['b3', 'g4']], links: [['a29', 'L-', 'res', 10000]] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je bouwt het kleinste werkgeheugen dat er is: twee plekken van één bit, en een adres dat kiest welke plek je gebruikt. Zo werkt de geheugenchip van binnen.',
      happens: 'Je kiest een plek met het adres, schrijft er een bit in en leest het daarna terug, ook als je tussendoor de andere plek gebruikt.',
      plan: ['Drie blokjes met stroom.', 'Het adres en het omgekeerde adres.', 'De knop SCHRIJF en de klokken per plek.', 'Wat je bewaart en hoe je leest.', 'Drie lampjes en de voeding.'],
      learn: 'Een geheugen is een rij plekken met een adres. Het adres kiest waar je schrijft en wat je leest.',
    },
    steps: [
      ['Twee geheugenvakjes uit de 74HC74 zijn je twee plekken. Acht NEN-poorten (NAND) kiezen de plek. Geheugen bestaat dus uit twee delen: vakjes die bewaren, en poorten die de weg wijzen naar het goede vakje. Dat geldt ook voor een grote geheugenchip.', 'Zonder geheugenvakjes is er niets om in te bewaren.'],
      ['Elk blokje heeft eigen stroom nodig: plus rechtsboven, min linksonder. Zodra de voeding aan gaat, geven alle poorten meteen antwoord op wat er op hun ingangen staat. Nu nog de draadjes ertussen.', 'Zonder stroom geven de blokjes geen antwoord.'],
      ['Wissen en zetten werken op een 0. Op plus doen ze niets, en zo hoort het. De vakjes veranderen nu alleen nog als ze een tik krijgen, en die krijgen ze pas als jij op SCHRIJF drukt.', 'Een losse ingang vangt storing op: dan wordt een plek zomaar gewist of gezet.'],
      ['Het adres en het omgekeerde adres gaan naar alle poorten die kiezen. Bij adres 0 is de weg naar plek 0 open, bij adres 1 die naar plek 1. Er staat er altijd precies één open.', 'Zonder adres weet het geheugen niet welke plek je bedoelt.'],
      ['SCHRIJF is de knop die het bit echt in de plek zet. De stroomrem (weerstand) houdt hem in rust op 0. Zolang je niet drukt, is het geheugen alleen om te lezen. Zo kan er niet per ongeluk iets veranderen.', 'Zonder knop kun je niets bewaren.'],
      ['Twee poorten maken samen SCHRIJF EN adres: alleen de gekozen plek krijgt een tik. De andere plek merkt niets van je druk en houdt wat hij had. Daarom kunnen twee plekken verschillende bits bewaren.', 'Zonder deze poorten krijgen beide plekken tegelijk het nieuwe bit.'],
      ['Wat je wilt bewaren gaat naar beide plekken. Alleen de plek met een tik neemt het over. Dat scheelt bedrading: er is maar één draad voor de gegevens nodig, hoeveel plekken je ook hebt. In een groot geheugen maakt dat veel uit.', 'Zonder dit draadje weet het geheugen niet wat het moet bewaren.'],
      ['Drie poorten vormen een kiezer: het adres bepaalt welke plek naar het lampje Lezen gaat. Verander je alleen het adres, dan zie je de andere plek, zonder dat er iets bewaard of gewist wordt.', 'Zonder kiezer kun je niet teruglezen wat je schreef.'],
      ['De lampjes (LED) laten beide plekken zien, en wat je leest. Bewaar een 1 op plek 0 en een 0 op plek 1. Wissel dan van adres en kijk hoe Lezen meeverandert.', 'Zonder lampjes zie je niet wat er in het geheugen staat.'],
      VOEDING,
    ],
  },
  en: {
    title: 'A memory with two places', tech: 'How the memory chip (SRAM) works inside',
    goal: 'Build a tiny working memory: two places of one bit, with an address to choose the place.',
    tryText: 'Choose place 0 or 1 with the address. Choose what you want to store and press WRITE. Then switch places: the Read light shows what is in the chosen place.',
    snap: 'A memory chip is lots of places with an address. The address chooses which place you read, and on WRITE also which place gets the new bit. Your memory has two places of one bit. The AS6C1008 has 131,072, of eight bits each, but works exactly the same.',
    challenge: 'Write a 1 in place 0 and a 0 in place 1. Switch the power off and on again. What is left?',
    coach: 'Say out loud what you do: address, store, write. That is how a processor talks to its memory too.',
    intro: {
      what: 'You build the smallest working memory there is: two places of one bit, and an address that chooses which place you use. That is how the memory chip works inside.',
      happens: 'You choose a place with the address, write a bit into it and read it back later, even if you use the other place in between.',
      plan: ['Three blocks with power.', 'The address and the inverted address.', 'The WRITE button and the clocks per place.', 'What you store and how you read.', 'Three lights and the power supply.'],
      learn: 'A memory is a row of places with an address. The address chooses where you write and what you read.',
    },
    predict: { q: 'Place 0 holds a 1, place 1 holds a 0. You set the address to 1. What does the Read light show?', opts: ['0, what is in place 1', '1, what is in place 0', 'Nothing, you did not write', "2, the two locations combined"], why: 'The address chooses which place you read. Reading happens by itself, you do not need to press anything.' },
    steps: [
      ['Three [[blocks|chip|chips]]: the <b>74HC74</b> with leg 1 in <b>e2</b>, and two <b>74HC00</b>: leg 1 in <b>e11</b> and in <b>e20</b>. Notches toward row 1. The 74HC74 has the two memory places, the NAND gates choose the place.', 'Two memory boxes from the 74HC74 are your two places. Eight NAND gates choose the place. So memory has two parts: boxes that store, and gates that show the way to the right box. That is also true of a big chip.', 'Without memory boxes there is nothing to store in.'],
      ['Power for the blocks. At the bottom, connect the two <b>plus rows</b> and the two <b>minus rows</b>. Wires from plus on the right to <b>j2</b>, <b>j11</b> and <b>j20</b>, and from <b>a8</b>, <b>a17</b> and <b>a26</b> to the <b>minus row</b>.', 'Each block needs its own power: plus top right, minus bottom left. As soon as the power goes on, all gates answer at once to what is on their inputs. Now only the wires in between are missing.', 'Without power the blocks give no answer.'],
      ['Clear and set of the memory places stay on plus: wires from <b>a2</b> and <b>a5</b> to the <b>plus row</b> on the left, and from <b>j3</b> and <b>j6</b> to the <b>plus row</b> on the right.', 'Clear and set work on a 0. On plus they do nothing, and that is how it should be. Now the boxes only change when they get a tick, and they only get one when you press WRITE.', 'A loose input picks up noise: then a place gets cleared or set at random.'],
      ['The address: the wire in <b>a11</b> chooses the place. Minus is place 0, plus is place 1. Take the address around with wires from <b>d11</b> to <b>d12</b>, from <b>c12</b> to <b>c15</b> and from <b>b15</b> to <b>g21</b>. The inverted address goes from <b>d13</b> to <b>g12</b> and from <b>c13</b> to <b>c24</b>.', 'The address and the inverted address go to all gates that choose. At address 0 the path to place 0 is open, at address 1 the path to place 1. Exactly one of them is always open.', 'Without an address the memory does not know which place you mean.'],
      ['The WRITE button in <b>e27, f27, e29, f29</b>. A wire from <b>plus</b> on the right to <b>j27</b>. [[10k brake|r10k]] from <b>a29</b> to the <b>minus row</b>. Wires from <b>b29</b> to <b>b14</b> and from <b>d14</b> to <b>h13</b>.', 'WRITE is the button that really puts the bit into the place. The brake (resistor) keeps it at 0 at rest. As long as you do not press, the memory is for reading only. That way nothing can change by accident.', 'Without the button you cannot store anything.'],
      ['WRITE AND address makes the clock of each place. Wires from <b>d16</b> to <b>g16</b>, from <b>h16</b> to <b>h15</b>, from <b>i17</b> to <b>i5</b>, from <b>g14</b> to <b>d20</b>, from <b>c20</b> to <b>c21</b> and from <b>d22</b> to <b>d4</b>.', 'Two gates together make WRITE AND address: only the chosen place gets a tick. The other place does not notice your press and keeps what it had. That is why two places can store different bits.', 'Without these gates both places get the new bit at once.'],
      ['What you want to store: the wire in <b>a3</b>. Minus is 0, plus is 1. A wire from <b>b3</b> to <b>g4</b>, so both places see it.', 'What you store goes to both places. Only the place that gets a tick takes it over. That saves wiring: you only need one wire for the data, however many places you have. In a big memory that matters a lot.', 'Without this wire the memory does not know what to store.'],
      ['Reading: the address chooses which place comes out. Wires from <b>d6</b> to <b>d23</b>, from <b>g7</b> to <b>g22</b>, from <b>d25</b> to <b>g25</b> and from <b>h23</b> to <b>h24</b>.', 'Three gates form a selector: the address decides which place goes to the Read light. If you only change the address, you see the other place, without anything being stored or erased.', 'Without a selector you cannot read back what you wrote.'],
      ['Three lights, each with a [[1k brake|r1k]]. Place 0: brake from <b>c6</b> to <b>c9</b>, light from <b>b9</b> to the <b>minus row</b> on the left. Place 1: brake from <b>h7</b> to <b>h9</b>, light from <b>i9</b> to the <b>minus row</b> on the right. Read: brake from <b>h26</b> to <b>h28</b>, light from <b>i28</b> to the <b>minus row</b> on the right.', 'The lights (LED) show both places, and what you read. Store a 1 in place 0 and a 0 in place 1. Then change the address and watch how Read changes along.', 'Without lights you cannot see what is in the memory.'],
      POWER,
    ],
    inputs: { A: ['Address'], D: ['Store'], S: ['WRITE'] },
    say: (s) => 'Address ' + (s.A ? 1 : 0) + ', store a ' + (s.D ? 1 : 0) + (s.S ? '. You press WRITE.' : '.'),
    help: [
      ['Do all three blocks have power: plus to j2, j11 and j20, minus to a8, a17 and a26?', 'Connect the missing wires, and join the plus rows and the minus rows at the bottom.'],
      ['Are clear and set tied to plus: a2, a5, j3 and j6?', 'Otherwise a place keeps getting cleared or set, whatever you write.'],
      ['Does the wrong place change when you write? Check the wires from i17 to i5 and from d22 to d4.', 'Those are the clocks of place 1 and place 0. If they are swapped, you write to the other place.'],
      ['Does Read not show the right place? Check the wires from d6 to d23 and from g7 to g22.', 'They bring both places to the gates that choose what you read.'],
      HELP_POWER,
    ],
    deeper: [
      ['Choosing twice', 'When writing, the address chooses which clock gets a tick. When reading, the address chooses which place comes out. That is the same choice twice, with different gates.'],
      ['More places', 'With two address wires you have four places, with three eight. Every extra wire doubles the memory. The AS6C1008 has seventeen: 131,072 places.'],
      ['How it is in the real chip', 'A real place is not a 74HC74 but a loop of six valves, as in Remembering without a chip. And the choosing is done by a big translator like the 74HC138.'],
    ],
  },
  kern: [
    ["Een geheugen is een rij plekken, en elke plek heeft een nummer: het adres.","A memory is a row of places, and each place has a number: the address."],
    ["Het adres kiest welke plek je leest, en bij schrijven welke plek het nieuwe bit krijgt.","The address chooses which place you read, and when writing which place gets the new bit."],
    ["Een echte geheugenchip werkt precies zo, alleen met veel meer plekken van acht bits.","A real memory chip works exactly like this, only with many more eight-bit places."],
  ],
});
