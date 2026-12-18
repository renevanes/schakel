/**
 * De computer van Schakel: wat de leerling per les leest, met verhaal, uitleg, vragen en wat er op het bord gebeurt.
 * De onderdelen en draadjes per les zet computer() in computer.ts neer.
 */
import { num, numState, type Leds, type State } from '../core';
import { press, type Language, type Meta, type Words } from './rekenmachine';

const at = (place: number, value: number, extra: State = {}): State => ({ ...numState('P', place, 4), ...numState('D', value), ...extra });
const write = (place: number, value: number): State[] => press(at(place, value), 'S');

export function geheugenchip(): Meta {
  return {
    slug: 'de-geheugenchip', id: 33, level: 1,
    title: ['De geheugenchip', 'The memory chip'], tech: ['Werkgeheugen (RAM) en een bus', 'Working memory (RAM) and a bus'],
    goal: ['Bouw het geheugen van je computer: zestien plekken waar elk een getal tot 255 in past.', 'Build the memory of your computer: sixteen places that each hold a number up to 255.'],
    intro: {
      what: ['Een nieuw bord met een geheugenchip, een poortje (74HC245), twaalf draadjes, een knop Schrijf en acht rode lampjes.', 'A new board with a memory chip, a gate (74HC245), twelve wires, a Write button and eight red lights.'],
      happens: ['Kies met vier draadjes een plek, bijvoorbeeld 3. Maak met acht draadjes een getal, bijvoorbeeld 5, en druk op Schrijf. Kies daarna een andere plek en kom terug: op plek 3 staat nog steeds 5.', 'Choose a place with four wires, for example 3. Make a number with eight wires, for example 5, and press Write. Then choose another place and come back: place 3 still holds 5.'],
      plan: [['Zet de geheugenchip op een nieuw bord en geef hem stroom.', 'Put the memory chip on a new board and power it.'], ['Kies de plek met vier draadjes en zet lampjes op de datapootjes.', 'Choose the place with four wires and put lights on the data pins.'], ['Zet het poortje en de knop Schrijf erbij.', 'Add the gate and the Write button.'], ['Schrijf getallen op een paar plekken en lees ze terug.', 'Write numbers to a few places and read them back.']],
      learn: ['Je ziet hoe een computer veel getallen onthoudt: elk getal heeft een eigen plek met een nummer, het adres. Je leert ook wat een bus is, en waarom er altijd maar één blokje tegelijk op mag praten.', 'You see how a computer remembers many numbers: each number has its own place with a number, the address. You also learn what a bus is, and why only one block at a time may talk on it.'],
    },
    tryText: ['Kies plek 3, maak het getal 5 en druk op Schrijf. Kies plek 9, maak 200 en druk weer op Schrijf. Ga terug naar plek 3: wat zie je?', 'Choose place 3, make the number 5 and press Write. Choose place 9, make 200 and press Write again. Go back to place 3: what do you see?'],
    predict: {
      q: ['Op plek 3 staat 5. Je maakt met de draadjes het getal 77, maar je drukt niet op Schrijf. Wat laten de lampjes zien?', 'Place 3 holds 5. You make the number 77 with the wires, but you do not press Write. What do the lights show?'],
      opts: [['5', '5'], ['77', '77'], ['82', '82'], ["3","3"]], a: 0,
      why: ['Zonder Schrijf blijft het poortje dicht. De lampjes laten zien wat de chip op plek 3 onthoudt: 5. Pas als je op Schrijf drukt, komt 77 erin.', 'Without Write the gate stays closed. The lights show what the chip remembers in place 3: 5. Only when you press Write does 77 go in.'],
      set: [...write(3, 5), at(3, 77)],
    },
    inputs: [
      ...[4, 3, 2, 1].map((i) => ({ id: 'P' + i, label: ['Plek ' + (1 << (i - 1)), 'Place ' + (1 << (i - 1))] as Words, kind: 'bit' as const })),
      ...[8, 7, 6, 5, 4, 3, 2, 1].map((i) => ({ id: 'D' + i, label: ['Getal ' + (1 << (i - 1)), 'Number ' + (1 << (i - 1))] as Words, kind: 'bit' as const })),
      { id: 'S', label: ['Schrijf', 'Write'], kind: 'press', tap: true },
    ],
    say: (lang: Language) => (s, leds = {}) => {
      const place = num(s, 'P'), d = num(s, 'D'), q = Array.from({ length: 8 }, (_, i) => (leds['Q' + (i + 1)] ? 1 << i : 0)).reduce((a, b) => a + b, 0);
      if (s.S) return ['Je drukt op Schrijf. Het poortje zet ', 'You press Write. The gate puts '][lang] + d + [' op de bus, en de chip onthoudt het op plek ', ' on the bus, and the chip stores it in place '][lang] + place + '.';
      return ['Plek ', 'Place '][lang] + place + [' laat ', ' shows '][lang] + q + [' zien. Druk op Schrijf om er ', '. Press Write to store '][lang] + d + [' neer te zetten.', ' there.'][lang];
    },
    help: [
      [['Branden er lampjes die je niet verwacht, ook bij een lege plek?', 'Do lights come on that you do not expect, even at an empty place?'], ['Na het aanzetten staan er willekeurige getallen in de chip. Schrijf eerst op elke plek die je gebruikt een eigen getal.', 'After switching on there are random numbers in the chip. First write your own number to every place you use.']],
      [['Verandert er niets als je op Schrijf drukt?', 'Does nothing change when you press Write?'], ['Volg de paarse draadjes van de knop naar pootje 29 van de chip en pootje 19 van het poortje. Kijk of pootje 1 van het poortje op plus zit.', 'Follow the purple wires from the button to pin 29 of the chip and pin 19 of the gate. Check that pin 1 of the gate is on plus.']],
      [['Klopt één lampje steeds niet?', 'Is one light always wrong?'], ['Volg het blauwe draadje van dat bit, van het poortje naar de chip. Kijk ook of het draadje van dat getal goed in het poortje zit.', 'Follow the blue wire of that bit, from the gate to the chip. Also check that the wire of that number sits properly in the gate.']],
      [['Lijken twee plekken hetzelfde getal te hebben?', 'Do two places seem to have the same number?'], ['Dan zweeft een adrespootje of mist een draadje Plek. Kijk of alle dertien vrije adrespootjes op min zitten.', 'Then an address pin floats or a Place wire is missing. Check that all thirteen free address pins are on minus.']],
    ],
    snap: ['Het geheugen is een kast met genummerde laatjes. De vier draadjes Plek kiezen een laatje: het adres. Bij lezen zet de chip wat in het laatje ligt op de bus. Bij schrijven zet het poortje jouw getal op de bus, en stopt de chip het in het laatje. Er praat altijd maar één blokje tegelijk op de bus.', 'The memory is a cupboard with numbered drawers. The four Place wires choose a drawer: the address. When reading, the chip puts what is in the drawer on the bus. When writing, the gate puts your number on the bus, and the chip puts it in the drawer. Only one block at a time talks on the bus.'],
    names: ['register', 'bit', 'chip'],
    deeper: [
      { level: 1, h: ['Waarom zestien plekken?', 'Why sixteen places?'], p: ['Vier draadjes maken getallen van 0 tot en met 15: zestien adressen. Je computer heeft straks een programmateller van vier bits, dus meer plekken kan hij toch niet aanwijzen. Zestien is genoeg voor een programma dat aftelt of optelt.', 'Four wires make numbers from 0 to 15: sixteen addresses. Your computer will get a program counter of four bits, so it could not point to more places anyway. Sixteen is enough for a program that counts down or adds up.'] },
      { level: 1, h: ['Vergeet hij het als je de stroom uitzet?', 'Does it forget when you switch off?'], p: ['Ja. Dit soort geheugen heet RAM. Het onthoudt alleen zolang het stroom heeft. Daarom typ je na het aanzetten eerst je programma in. Een telefoon bewaart zijn foto’s in een ander soort geheugen, dat het ook zonder stroom onthoudt.', 'Yes. This kind of memory is called RAM. It only remembers while it has power. That is why you type in your program first after switching on. A phone keeps its photos in another kind of memory that remembers without power too.'] },
      { level: 2, h: ['Drie standen', 'Three states'], p: ['Een gewoon blokje zegt altijd 0 of 1. De datapootjes van de chip en de uitgangen van het poortje kunnen ook zwijgen: ze zijn dan los. Zo kunnen ze op dezelfde draadjes zitten. Praten ze tegelijk, dan duwen ze tegen elkaar in. Schakel meldt dat als: twee uitgangen tegelijk aan.', 'An ordinary block always says 0 or 1. The data pins of the chip and the outputs of the gate can also be silent: they are then loose (tri-state). That way they can share the same wires. If they talk at the same time, they push against each other. Schakel reports that as: two outputs on at the same time.'] },
      { level: 2, h: ['Actief laag', 'Active low'], p: ['Pootje 29 van de chip heet WE met een streepje erboven: write enable, actief laag. Het streepje betekent: 0 is aan. Veel stuurpootjes werken zo, omdat een 0 in het begin van de digitale techniek makkelijker en sneller te maken was.', 'Pin 29 of the chip is called WE with a bar over it: write enable, active low. The bar means: 0 is on. Many control pins work like that, because in the early days of digital electronics a 0 was easier and faster to make.'] },
    ],
    challenge: ['Schrijf op plek 0 tot en met 3 de getallen 1, 2, 4 en 8. Kun je zonder te kijken zeggen wat er op plek 2 staat? Wat gebeurt er als je bij Schrijf vasthoudt en dan een andere plek kiest?', 'Write the numbers 1, 2, 4 and 8 to places 0 to 3. Can you say without looking what is in place 2? What happens if you hold Write and then choose another place?'],
    coach: ['Laat je kind een getal op een plek schrijven en het een paar plekken verder weer opzoeken. Vergelijk het met een kast met laatjes: het laatje heeft een nummer, en er ligt een briefje in. Vraag waarom je de plek kiest vóór je op Schrijf drukt.', 'Ask your child to write a number to a place and find it again a few places later. Compare it with a cupboard with drawers: the drawer has a number, and there is a note inside. Ask why you choose the place before you press Write.'],
    sequence: [
      at(0, 0), ...write(0, 0), ...write(3, 5), at(3, 77), ...write(9, 200), at(9, 0), at(3, 0), ...write(15, 255), at(15, 1), ...write(3, 77), at(0, 99), at(3, 99), at(9, 99),
    ],
    numbers: { Q: ['Uit het geheugen', 'From memory'], P: ['Plek', 'Place'], D: ['Getal', 'Number'] },
  };
}

export function programmateller(): Meta {
  const base = geheugenchip();
  const st = (place: number, value: number, extra: State = {}): State => at(place, value, extra);
  const run = { H: true };
  return {
    ...base,
    slug: 'de-programmateller', id: 34, level: 2,
    title: ['De programmateller', 'The program counter'], tech: ['Een teller die het adres aanwijst', 'A counter that points at the address'],
    goal: ['Laat een teller de plekken van het geheugen één voor één aanwijzen, zoals een computer zijn programma leest.', 'Let a counter point at the places of the memory one by one, the way a computer reads its program.'],
    intro: {
      what: ['Bord 2 met een teller (74HC161), een kiezer (74HC157), een 74HC14, de knoppen Stap en Terug en vier gele lampjes.', 'Board 2 with a counter (74HC161), a chooser (74HC157), a 74HC14, the Step and Back buttons and four yellow lights.'],
      happens: ['Zet met de hand vier getallen op plek 0 tot en met 3. Zet het draadje Teller op 1 en druk op Terug. Bij elke druk op Stap gaat de teller één plek verder, en zie je het volgende getal.', 'Put four numbers into places 0 to 3 by hand. Set the Counter wire to 1 and press Back. At every press on Step the counter moves one place on, and you see the next number.'],
      plan: [['Haal de draadjes Plek uit de geheugenchip.', 'Take the Place wires out of the memory chip.'], ['Zet de teller, de kiezer en de knoppen op bord 2.', 'Put the counter, the chooser and the buttons on board 2.'], ['Verbind de kiezer met de adrespootjes van de chip.', 'Connect the chooser to the address pins of the chip.'], ['Schrijf vier getallen en loop ze langs met Stap.', 'Write four numbers and walk past them with Step.']],
      learn: ['Je ziet hoe een computer weet welke opdracht aan de beurt is: de programmateller wijst steeds de volgende plek aan. Je leert ook wat een kiezer (multiplexer) doet.', 'You see how a computer knows which instruction is next: the program counter keeps pointing at the next place. You also learn what a chooser (multiplexer) does.'],
    },
    tryText: ['Zet Teller op 0. Schrijf 1 op plek 0, 2 op plek 1, 4 op plek 2 en 8 op plek 3. Zet Teller op 1, druk op Terug en dan een paar keer op Stap. Wat doen de rode lampjes?', 'Set Counter to 0. Write 1 to place 0, 2 to place 1, 4 to place 2 and 8 to place 3. Set Counter to 1, press Back and then press Step a few times. What do the red lights do?'],
    predict: {
      q: ['De teller staat op 3 en het draadje Teller staat op 1. Je drukt één keer op Stap. Welke plek leest de chip nu?', 'The counter is at 3 and the Counter wire is on 1. You press Step once. Which place does the chip read now?'],
      opts: [['4', '4'], ['3', '3'], ['0', '0'], ["5","5"]], a: 0,
      why: ['Bij elke tik telt de teller één verder: van 3 naar 4. Omdat Teller op 1 staat, laat de kiezer de teller door naar de chip.', 'At every tick the counter moves one on: from 3 to 4. Because Counter is on 1, the chooser lets the counter through to the chip.'],
      set: [{ W: true }, {}, ...[0, 1, 2].flatMap(() => press(run, 'T')), ...press(run, 'T'), run],
    },
    inputs: [{ id: 'H', label: ['Teller', 'Counter'], kind: 'bit' }, { id: 'T', label: ['Stap', 'Step'], kind: 'press', tap: true }, { id: 'W', label: ['Terug', 'Back'], kind: 'press', tap: true }, ...base.inputs],
    say: (lang: Language) => (s, leds = {}) => {
      const pc = [1, 2, 3, 4].reduce((a, i) => a + (leds['A' + i] ? 1 << (i - 1) : 0), 0);
      if (s.W) return ['Je drukt op Terug: de teller wijst plek 0 aan.', 'You press Back: the counter points at place 0.'][lang];
      if (s.T) return ['Stap: de teller wijst nu plek ', 'Step: the counter now points at place '][lang] + pc + '.';
      if (!s.H) return base.say(lang)(s, leds) + [' De teller staat op ', ' The counter is at '][lang] + pc + ['. Zet Teller op 1 om hem te laten kiezen.', '. Set Counter to 1 to let it choose.'][lang];
      return base.say(lang)({ ...s, ...numState('P', pc, 4) }, leds);
    },
    help: [
      [['Gaan de gele lampjes niet verder bij Stap?', 'Do the yellow lights not move on at Step?'], ['Kijk of pootjes 7, 9 en 10 van de 74HC161 op plus zitten. Volg dan het paarse draadje van pootje 2 van de 74HC14 naar pootje 2 van de teller.', 'Check that pins 7, 9 and 10 of the 74HC161 are on plus. Then follow the purple wire from pin 2 of the 74HC14 to pin 2 of the counter.']],
      [['Springt de teller twee of drie plekken bij één druk?', 'Does the counter jump two or three places at one press?'], ['Kijk of het schijfje van 100 nF bij de knop Stap zit, en de stroomrem van 100k naar plus.', 'Check that the 100 nF disc sits by the Step button, and the 100k brake to plus.']],
      [['Klopt het getal niet bij de plek van de teller?', 'Does the number not match the place of the counter?'], ['Volg de gele draadjes van de teller naar de kiezer en de oranje draadjes naar de chip. Een omgedraaid paar laat de chip de verkeerde plek lezen.', 'Follow the yellow wires from the counter to the chooser and the orange wires to the chip. A swapped pair makes the chip read the wrong place.']],
      base.help[0],
    ],
    snap: ['De programmateller wijst één plek in het geheugen aan. Bij elke tik telt hij één verder, dus de chip laat steeds het volgende getal zien. De kiezer bepaalt wie het adres maakt: jij met de draadjes, of de teller. Zo leest een computer zijn programma: plek voor plek.', 'The program counter points at one place in the memory. At every tick it moves one on, so the chip shows the next number each time. The chooser decides who makes the address: you with the wires, or the counter. That is how a computer reads its program: place by place.'],
    names: ['teller', 'programma', 'klok'],
    deeper: [
      { level: 1, h: ['Na plek 15', 'After place 15'], p: ['De teller heeft vier lampjes. Na 15 begint hij weer bij 0, net als een klok die na 12 weer bij 1 begint. Een programma dat niet stopt, loopt dus rond.', 'The counter has four lights. After 15 it starts at 0 again, just like a clock that starts at 1 again after 12. A program that does not stop goes round and round.'] },
      { level: 1, h: ['Waarom zelf schrijven?', 'Why write by hand?'], p: ['Je computer heeft geen toetsenbord. Je zet het programma er dus met de hand in: plek kiezen, getal maken, Schrijf. Zo deden de eerste computers het ook, met rijen schakelaars op de voorkant.', 'Your computer has no keyboard. So you put the program in by hand: choose a place, make a number, Write. The first computers worked like that too, with rows of switches on the front.'] },
      { level: 2, h: ['Multiplexer', 'Multiplexer'], p: ['De 74HC157 is een multiplexer: vier keer een keuze uit twee. Pootje 1 (S) laag laat de A-ingangen door, hoog de B-ingangen. Pootje 15 (E) laag zet de kiezer aan. In een processor kiezen zulke multiplexers steeds welke bron een bus of adres mag sturen.', 'The 74HC157 is a multiplexer: four times a choice of two. Pin 1 (S) low lets the A inputs through, high the B inputs. Pin 15 (E) low switches the chooser on. In a processor such multiplexers keep choosing which source may drive a bus or address.'] },
      { level: 2, h: ['PC', 'PC'], p: ['In het Engels heet de programmateller program counter, kort PC. Ook in je laptop zit er een, alleen met 64 bits in plaats van 4. Een sprong in een programma is niets anders dan een nieuw getal in de PC laden. Dat ga je later met pootje 9 doen.', 'The program counter is called PC for short. Your laptop has one too, only with 64 bits instead of 4. A jump in a program is nothing more than loading a new number into the PC. You will do that later with pin 9.'] },
    ],
    challenge: ['Zet op plek 0 tot en met 7 de getallen 1, 2, 4, 8, 16, 32, 64 en 128. Loop ze langs met Stap: wat zie je? Hoe vaak moet je op Stap drukken tot je weer bij plek 0 bent?', 'Put the numbers 1, 2, 4, 8, 16, 32, 64 and 128 in places 0 to 7. Walk past them with Step: what do you see? How many times do you press Step until you are back at place 0?'],
    coach: ['Laat je kind een lichtje laten wandelen: op elke plek een ander lampje. Vraag bij elke druk op Stap welk lampje er nu komt. Zo voelt je kind hoe een computer stap voor stap zijn programma leest.', 'Ask your child to make a light walk: a different light at every place. At every press on Step ask which light comes next. That way your child feels how a computer reads its program step by step.'],
    sequence: [
      { W: true }, {}, ...press(st(0, 1), 'S'), ...press(st(1, 2), 'S'), ...press(st(2, 4), 'S'), ...press(st(3, 8), 'S'), st(3, 0),
      { ...run, W: true }, run, ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), ...press(st(5, 0), 'T'), st(0, 0),
      { ...run, W: true }, run, ...press(run, 'T'), ...press({ ...run, ...numState('D', 99) }, 'S'), run, { ...run, ...numState('D', 99) }, st(1, 0),
    ],
    numbers: { ...base.numbers, A: ['Teller', 'Counter'] },
  };
}

export function halenEnDoen(): Meta {
  const base = programmateller();
  const st = (place: number, value: number, extra: State = {}): State => at(place, value, extra);
  const run = { H: true };
  const op = (leds: Leds) => [1, 2, 3, 4, 5, 6, 7, 8].reduce((a, i) => a + (leds['I' + i] ? 1 << (i - 1) : 0), 0);
  return {
    ...base,
    slug: 'halen-en-doen', id: 35, level: 3,
    title: ['Halen en doen', 'Fetch and do'], tech: ['De opdrachtcyclus en het opdrachtregister', 'The instruction cycle and the instruction register'],
    goal: ['Laat je computer in twee tikken een opdracht ophalen uit het geheugen en klaarzetten om uit te voeren.', 'Let your computer fetch an instruction from the memory in two ticks and get it ready to carry out.'],
    intro: {
      what: ['Bord 3 met een geheugenvakje voor de fase (74HC74), een opdrachtregister van twee 74HC161, acht groene lampjes en twee lampjes Halen en Doen.', 'Board 3 with a memory box for the phase (74HC74), an instruction register of two 74HC161, eight green lights and two lights Fetch and Do.'],
      happens: ['Bij Halen neemt het opdrachtregister het getal over dat op de plek van de teller staat, en telt de teller één verder. Bij Doen gebeurt er nu nog niets: dat bouw je in de volgende lessen. Zo loopt je computer zijn programma af: steeds om en om Halen en Doen.', 'At Fetch the instruction register takes over the number at the place of the counter, and the counter moves one on. At Do nothing happens yet: you build that in the next lessons. That is how your computer walks through its program: Fetch and Do, taking turns.'],
      plan: [['Laat de teller alleen bij Halen tellen.', 'Let the counter count only at Fetch.'], ['Zet het vakje Fase en het opdrachtregister op bord 3.', 'Put the Phase box and the instruction register on board 3.'], ['Verbind de bus met het opdrachtregister.', 'Connect the bus to the instruction register.'], ['Schrijf een paar opdrachten en tik ze langs.', 'Write a few instructions and tick past them.']],
      learn: ['Je ziet hoe elke computer werkt: opdracht halen, opdracht doen, steeds opnieuw. Dat heet de opdrachtcyclus. Je leert ook waarom de opdracht in een eigen register komt.', 'You see how every computer works: fetch an instruction, do it, again and again. That is called the instruction cycle. You also learn why the instruction goes into a register of its own.'],
    },
    tryText: ['Zet Teller op 0 en schrijf 17 op plek 0 en 34 op plek 1. Zet Teller op 1 en druk op Terug. Druk vier keer op Stap en kijk naar de groene lampjes en naar Halen en Doen.', 'Set Counter to 0 and write 17 to place 0 and 34 to place 1. Set Counter to 1 and press Back. Press Step four times and watch the green lights and Fetch and Do.'],
    predict: {
      q: ['Het lampje Halen brandt en de teller staat op 2. Je drukt één keer op Stap. Waar staat de teller daarna?', 'The Fetch light is on and the counter is at 2. You press Step once. Where is the counter after that?'],
      opts: [['Op 3, en Doen brandt', 'At 3, and Do is on'], ['Op 2, en Doen brandt', 'At 2, and Do is on'], ['Op 4, en Halen brandt', 'At 4, and Fetch is on'], ["Op 2, en Halen brandt nog","At 2, and Fetch is still on"]], a: 0,
      why: ['Bij Halen haalt de computer de opdracht van plek 2 en telt de teller één verder. Daarna is het tijd voor Doen.', 'At Fetch the computer fetches the instruction from place 2 and the counter moves one on. After that it is time for Do.'],
      set: [{ ...run, W: true }, run, ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), run],
    },
    say: (lang: Language) => (s, leds = {}) => {
      if (s.W) return ['Je drukt op Terug: teller op 0, fase Halen.', 'You press Back: counter on 0, phase Fetch.'][lang];
      const o = op(leds), phase = leds.doen ? ['Doen', 'Do'][lang] : ['Halen', 'Fetch'][lang];
      return ['In het opdrachtregister staat ', 'The instruction register holds '][lang] + o + ' (' + (o >> 4) + ' · ' + (o & 15) + ['). De volgende tik is ', '). The next tick is '][lang] + phase + '.';
    },
    help: [
      [['Gaan Halen en Doen niet om en om?', 'Do Fetch and Do not take turns?'], ['Kijk naar het draadje van pootje 6 naar pootje 2 van de 74HC74, en naar het paarse draadje van de tik naar pootje 3.', 'Check the wire from pin 6 to pin 2 of the 74HC74, and the purple tick wire to pin 3.']],
      [['Telt de teller bij elke tik in plaats van om de tik?', 'Does the counter count at every tick instead of every other tick?'], ['Kijk of de draadjes van pootje 7 en 10 van de teller naar plus er echt uit zijn, en of pootje 6 van de 74HC74 eraan zit.', 'Check that the wires from pins 7 and 10 of the counter to plus are really out, and that pin 6 of the 74HC74 is connected.']],
      [['Blijven de groene lampjes uit?', 'Do the green lights stay off?'], ['Volg het oranje draadje van pootje 5 van de 74HC74 naar pootje 9 van beide 74HC161. Kijk of pootje 7 en 10 op min zitten.', 'Follow the orange wire from pin 5 of the 74HC74 to pin 9 of both 74HC161. Check that pins 7 and 10 are on minus.']],
      [['Is één groen lampje steeds fout?', 'Is one green light always wrong?'], ['Volg het blauwe draadje van dat bit, van de geheugenchip naar het opdrachtregister.', 'Follow the blue wire of that bit, from the memory chip to the instruction register.']],
    ],
    snap: ['Een computer doet steeds twee dingen om en om. Halen: de opdracht van de plek van de teller gaat naar het opdrachtregister, en de teller telt één verder. Doen: de besturing kijkt naar de opdracht en voert hem uit. Het vakje Fase onthoudt welke van de twee aan de beurt is.', 'A computer keeps doing two things in turn. Fetch: the instruction at the place of the counter goes to the instruction register, and the counter moves one on. Do: the control looks at the instruction and carries it out. The Phase box remembers which of the two is next.'],
    names: ['register', 'flipflop', 'klok'],
    deeper: [
      { level: 1, h: ['Twee helften', 'Two halves'], p: ['Een opdracht is acht bits. De grote helft (16 tot en met 128) zegt wat de computer moet doen. De kleine helft (1 tot en met 8) zegt met welke plek. 17 is dus opdracht 1 met plek 1.', 'An instruction is eight bits. The big half (16 to 128) says what the computer must do. The small half (1 to 8) says which place. So 17 is instruction 1 with place 1.'] },
      { level: 1, h: ['Waarom een eigen register?', 'Why a register of its own?'], p: ['Bij Doen wil de computer straks iets anders van het geheugen lezen, bijvoorbeeld een getal. De bus laat dan dat getal zien. Het opdrachtregister houdt de opdracht vast, zodat de besturing hem niet kwijtraakt.', 'At Do the computer will soon want to read something else from the memory, such as a number. The bus then shows that number. The instruction register holds on to the instruction, so the control does not lose it.'] },
      { level: 2, h: ['Fetch-execute', 'Fetch-execute'], p: ['In het Engels heet dit de fetch-execute cycle. Echte processors splitsen het vaak in meer stappen: halen, ontcijferen, uitvoeren, terugschrijven. Snelle processors doen die stappen voor verschillende opdrachten tegelijk, als een lopende band (pipeline).', 'This is called the fetch-execute cycle. Real processors often split it into more steps: fetch, decode, execute, write back. Fast processors do those steps for different instructions at the same time, like an assembly line (pipeline).'] },
      { level: 2, h: ['Een 74HC161 als register', 'A 74HC161 as a register'], p: ['Met ENP en ENT (pootje 7 en 10) laag telt de 74HC161 niet. Met LOAD (pootje 9) laag neemt hij bij de tik de data over. Zo wordt een teller een gewoon register van vier bits, met een stuurpootje om te laden.', 'With ENP and ENT (pins 7 and 10) low the 74HC161 does not count. With LOAD (pin 9) low it takes over the data at the tick. That turns a counter into an ordinary four-bit register, with a control pin for loading.'] },
    ],
    challenge: ['Schrijf op plek 0 tot en met 3 de getallen 16, 33, 50 en 67. Wat zie je in de groene lampjes na elke Halen? Hoeveel keer druk je op Stap tot alle vier opgehaald zijn?', 'Write the numbers 16, 33, 50 and 67 to places 0 to 3. What do you see in the green lights after every Fetch? How many times do you press Step until all four have been fetched?'],
    coach: ['Speel het samen na: jij bent de teller en wijst een regel aan, je kind is het register en schrijft over wat er staat. Wissel steeds: halen, doen. Vraag waarom de teller alleen bij halen verdergaat.', 'Act it out together: you are the counter and point at a line, your child is the register and copies what is there. Keep switching: fetch, do. Ask why the counter only moves on at fetch.'],
    sequence: [
      { W: true }, {}, ...press(st(0, 17), 'S'), ...press(st(1, 34), 'S'), ...press(st(2, 255), 'S'), st(2, 0),
      { ...run, W: true }, run, ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'),
      { ...run, W: true }, run, ...press(run, 'T'),
    ],
    numbers: { ...base.numbers, I: ['Opdracht', 'Instruction'] },
  };
}

export function vertaler(): Meta {
  const base = halenEnDoen();
  const st = (place: number, value: number, extra: State = {}): State => at(place, value, extra);
  const run = { H: true }, steps = (n: number): State[] => Array.from({ length: n }, () => press(run, 'T')).flat();
  const sum = (leds: Leds, k: string) => [1, 2, 3, 4, 5, 6, 7, 8].reduce((a, i) => a + (leds[k + i] ? 1 << (i - 1) : 0), 0);
  return {
    ...base,
    slug: 'de-vertaler', id: 36, level: 4,
    title: ['De vertaler', 'The translator'], tech: ['Een decoder voor de opdrachten Laad en Toon', 'A decoder for the Load and Show instructions'],
    goal: ['Laat je computer zijn eerste opdrachten uitvoeren: Laad een getal uit het geheugen en Toon het op de uitgang.', 'Let your computer carry out its first instructions: Load a number from the memory and Show it on the output.'],
    intro: {
      what: ['Een tweede kiezer op bord 2, een vertaler (74HC138) op bord 3, en bord 4 met het werkgetal en de uitgang: vier 74HC161 en zestien lampjes.', 'A second chooser on board 2, a translator (74HC138) on board 3, and board 4 with the working number and the output: four 74HC161 and sixteen lights.'],
      happens: ['Je programma: op plek 0 de opdracht 20 (Laad plek 4), op plek 1 de opdracht 80 (Toon), op plek 4 het getal 42. Laad is opdracht 1 en Toon is opdracht 5. Een opdracht is 16 × het nummer + de plek: 16 × 1 + 4 = 20 en 16 × 5 = 80. Tik vier keer: na Laad staat 42 in het werkgetal, na Toon ook op de uitgang.', 'Your program: at place 0 the instruction 20 (Load place 4), at place 1 the instruction 80 (Show), at place 4 the number 42. Load is instruction 1 and Show is instruction 5. An instruction is 16 × the number + the place: 16 × 1 + 4 = 20 and 16 × 5 = 80. Tick four times: after Load the working number holds 42, after Show the output too.'],
      plan: [['Zet een tweede kiezer op bord 2.', 'Put a second chooser on board 2.'], ['Zet de vertaler op bord 3.', 'Put the translator on board 3.'], ['Zet het werkgetal en de uitgang op bord 4.', 'Put the working number and the output on board 4.'], ['Typ een programma in en laat het lopen.', 'Type in a program and let it run.']],
      learn: ['Je ziet hoe een computer een getal begrijpt als opdracht. De vertaler (decoder) maakt van de grote helft van de opdracht één stuurdraadje. Zo voert de computer zijn eerste programma uit.', 'You see how a computer understands a number as an instruction. The translator (decoder) turns the big half of the instruction into one control wire. That is how the computer runs its first program.'],
    },
    tryText: ['Zet Teller op 0. Schrijf 20 op plek 0, 80 op plek 1 en 42 op plek 4. Zet Teller op 1, druk op Terug en tik vier keer met Stap. Kijk naar het werkgetal en de uitgang.', 'Set Counter to 0. Write 20 to place 0, 80 to place 1 and 42 to place 4. Set Counter to 1, press Back and tick four times with Step. Watch the working number and the output.'],
    predict: {
      q: ['In het opdrachtregister staat 23 en het is tijd voor Doen. Wat doet de computer bij de volgende tik?', 'The instruction register holds 23 and it is time for Do. What does the computer do at the next tick?'],
      opts: [['Hij laadt het getal van plek 7 in het werkgetal', 'It loads the number from place 7 into the working number'], ['Hij laat het getal 23 zien op de uitgang', 'It shows the number 23 on the output'], ['Hij springt naar plek 7 en gaat daar verder', 'It jumps to place 7 and carries on from there'], ["Hij schrijft het getal 23 weg op plek 7","It writes 23 into place 7"]], a: 0,
      why: ['23 = 16 + 7. De grote helft is 1: Laad. De kleine helft is 7: de plek. Dus het getal van plek 7 komt in het werkgetal.', '23 = 16 + 7. The big half is 1: Load. The small half is 7: the place. So the number from place 7 goes into the working number.'],
      set: [{ W: true }, {}, ...press(st(0, 23), 'S'), ...press(st(7, 9), 'S'), { ...run, W: true }, run, ...press(run, 'T'), run],
    },
    say: (lang: Language) => (s, leds = {}) => {
      if (s.W) return ['Je drukt op Terug: alles begint opnieuw bij plek 0.', 'You press Back: everything starts again at place 0.'][lang];
      const o = sum(leds, 'I'), code = o >> 4, what = code === 1 ? ['Laad plek ', 'Load place '][lang] + (o & 15) : code === 5 ? ['Toon', 'Show'][lang] : ['opdracht ', 'instruction '][lang] + code;
      const next = leds.doen ? ['De volgende tik doet: ', 'The next tick does: '][lang] + what + '.' : ['De volgende tik haalt een nieuwe opdracht.', 'The next tick fetches a new instruction.'][lang];
      return ['Werkgetal ', 'Working number '][lang] + sum(leds, 'R') + [', uitgang ', ', output '][lang] + sum(leds, 'O') + '. ' + next;
    },
    help: [
      [['Verandert het werkgetal niet bij Laad?', 'Does the working number not change at Load?'], ['Volg het oranje draadje van pootje 14 van de 74HC138 naar pootje 9 van beide 74HC161 bovenaan bord 4. Kijk of pootje 6 van de vertaler de fase Doen krijgt.', 'Follow the orange wire from pin 14 of the 74HC138 to pin 9 of both 74HC161 at the top of board 4. Check that pin 6 of the translator gets the phase Do.']],
      [['Laadt de computer het verkeerde getal?', 'Does the computer load the wrong number?'], ['Kijk naar de tweede kiezer op bord 2: de groene draadjes van de opdracht en het oranje draadje van de fase naar pootje 1.', 'Check the second chooser on board 2: the green wires from the instruction and the orange phase wire to pin 1.']],
      [['Blijft de uitgang leeg bij Toon?', 'Does the output stay empty at Show?'], ['Volg het oranje draadje van pootje 10 van de vertaler naar pootje 9 van de onderste twee 74HC161, en de gele draadjes van het werkgetal naar de uitgang.', 'Follow the orange wire from pin 10 of the translator to pin 9 of the bottom two 74HC161, and the yellow wires from the working number to the output.']],
      base.help[0],
    ],
    snap: ['De grote helft van de opdracht is een nummer. De vertaler maakt voor elk nummer één ander draadje laag, maar alleen bij Doen. Dat draadje zegt tegen één register: neem bij de tik over. Laad pakt een getal van de bus, Toon kopieert het werkgetal naar de uitgang. Zo is een getal een opdracht geworden.', 'The big half of the instruction is a number. The translator makes one different wire low for every number, but only at Do. That wire tells one register: take over at the tick. Load takes a number from the bus, Show copies the working number to the output. That is how a number has become an instruction.'],
    names: ['decoder', 'register', 'programma'],
    deeper: [
      { level: 1, h: ['Opdrachten zijn getallen', 'Instructions are numbers'], p: ['In het geheugen staan opdrachten en getallen door elkaar. De chip weet niet wat wat is. Alleen het moment bepaalt het: bij Halen is het een opdracht, bij Doen een getal.', 'Instructions and numbers sit side by side in the memory. The chip does not know which is which. Only the moment decides: at Fetch it is an instruction, at Do a number.'] },
      { level: 1, h: ['Opdracht maken', 'Making an instruction'], p: ['Een opdracht is 16 × het nummer + de plek. Laad plek 4 is 16 × 1 + 4 = 20. Toon is 16 × 5 = 80; de plek doet er bij Toon niet toe.', 'An instruction is 16 × the number + the place. Load place 4 is 16 × 1 + 4 = 20. Show is 16 × 5 = 80; the place does not matter for Show.'] },
      { level: 2, h: ['3-naar-8 decoder', '3-to-8 decoder'], p: ['De 74HC138 heeft drie ingangen en acht uitgangen. Bij elk getal van 0 tot en met 7 wordt precies één uitgang laag. Met drie enable-pootjes zet je hem aan of uit. Zo maakt hij van de opcode losse stuursignalen.', 'The 74HC138 has three inputs and eight outputs. For every number from 0 to 7 exactly one output goes low. With three enable pins you switch it on or off. That way it turns the opcode into separate control signals.'] },
      { level: 2, h: ['Von Neumann', 'Von Neumann'], p: ['Programma en getallen in hetzelfde geheugen: dat idee heet de von-neumannarchitectuur, naar een wiskundige uit 1945. Bijna elke computer werkt nog zo.', 'Program and numbers in the same memory: that idea is called the von Neumann architecture, after the mathematician who described it in 1945. Almost every computer still works like that.'] },
    ],
    challenge: ['Schrijf een programma dat eerst het getal van plek 8 laat zien en daarna dat van plek 9. Welke opdrachten zet je op plek 0 tot en met 3?', 'Write a program that first shows the number from place 8 and then the one from place 9. Which instructions do you put in places 0 to 3?'],
    coach: ['Laat je kind een opdracht ontcijferen: wat betekent 20? Eerst 16 eraf: dat is 1, dus Laad, en 4 blijft over: de plek. Vraag daarna wat 80 betekent. Zo leert je kind de taal van de computer lezen.', 'Ask your child to decode an instruction: what does 20 mean? Take off 16 first: that is 1, so Load, and 4 is left: the place. Then ask what 80 means. That way your child learns to read the language of the computer.'],
    sequence: [
      { W: true }, {}, ...press(st(0, 20), 'S'), ...press(st(1, 80), 'S'), ...press(st(2, 21), 'S'), ...press(st(3, 80), 'S'), ...press(st(4, 42), 'S'), ...press(st(5, 200), 'S'), st(5, 0),
      { ...run, W: true }, run, ...steps(8), { ...run, W: true }, run, ...steps(2), st(4, 0), ...press(st(4, 0), 'T'), run,
    ],
    numbers: { ...base.numbers, R: ['Werkgetal', 'Working number'], O: ['Uitgang', 'Output'] },
  };
}

export function rekenen(): Meta {
  const base = vertaler();
  const st = (place: number, value: number, extra: State = {}): State => at(place, value, extra);
  const run = { H: true }, steps = (n: number): State[] => Array.from({ length: n }, () => press(run, 'T')).flat();
  const program = (list: [number, number][]): State[] => list.flatMap(([p, v]) => press(st(p, v), 'S'));
  return {
    ...base,
    slug: 'rekenen-uit-het-geheugen', id: 37, level: 5,
    title: ['Rekenen uit het geheugen', 'Calculating from memory'], tech: ['De ALU met de opdrachten Plus en Min', 'The ALU with the Plus and Minus instructions'],
    goal: ['Geef je computer een rekenhart. Met Plus en Min rekent hij met getallen uit zijn geheugen.', 'Give your computer a calculating heart. With Plus and Minus it calculates with numbers from its memory.'],
    intro: {
      what: ['Bord 5 met een rekenhart (twee 74HC86 en twee 74HC283) en twee kiezers, en een 74HC08 op bord 3.', 'Board 5 with a calculating heart (two 74HC86 and two 74HC283) and two choosers, and a 74HC08 on board 3.'],
      happens: ['Je programma: Laad plek 8 (24), Plus plek 9 (41), Toon (80). Plus is opdracht 2, dus Plus plek 9 is 16 × 2 + 9 = 41. Op plek 8 staat 30 en op plek 9 staat 12. Na zes tikken staat 42 op de uitgang.', 'Your program: Load place 8 (24), Plus place 9 (41), Show (80). Plus is instruction 2, so Plus place 9 is 16 × 2 + 9 = 41. Place 8 holds 30 and place 9 holds 12. After six ticks 42 is on the output.'],
      plan: [['Haal de bus van het werkgetal af.', 'Take the bus off the working number.'], ['Zet het rekenhart op bord 5.', 'Put the calculating heart on board 5.'], ['Laat kiezers kiezen tussen de bus en de som.', 'Let choosers choose between the bus and the sum.'], ['Laat het werkgetal laden bij Laad, Plus en Min.', 'Let the working number load at Load, Plus and Minus.']],
      learn: ['Je ziet hoe een processor rekent: het werkgetal en een getal uit het geheugen gaan samen door het rekenhart (ALU), en de uitkomst gaat terug in het werkgetal.', 'You see how a processor calculates: the working number and a number from the memory go through the calculating heart (ALU) together, and the result goes back into the working number.'],
    },
    tryText: ['Typ het programma in: 24 op plek 0, 41 op plek 1, 80 op plek 2, 30 op plek 8 en 12 op plek 9. Zet Teller op 1, druk op Terug en tik zes keer. Maak er daarna Min van: Min is opdracht 3, dus zet 16 × 3 + 9 = 57 op plek 1.', 'Type in the program: 24 at place 0, 41 at place 1, 80 at place 2, 30 at place 8 and 12 at place 9. Set Counter to 1, press Back and tick six times. Then make it Minus: Minus is instruction 3, so put 16 × 3 + 9 = 57 at place 1.'],
    predict: {
      q: ['Het werkgetal is 30. De opdracht is 57 en op plek 9 staat 12. Wat is het werkgetal na Doen?', 'The working number is 30. The instruction is 57 and place 9 holds 12. What is the working number after Do?'],
      opts: [['18', '18'], ['42', '42'], ['12', '12'], ["30","30"]], a: 0,
      why: ['57 = 48 + 9: opdracht 3 (Min) met plek 9. 30 − 12 = 18.', '57 = 48 + 9: instruction 3 (Minus) with place 9. 30 − 12 = 18.'],
      set: [{ W: true }, {}, ...program([[0, 24], [1, 57], [8, 30], [9, 12]]), { ...run, W: true }, run, ...steps(4), run],
    },
    help: [
      [['Klopt Laad nog, maar rekent Plus verkeerd?', 'Does Load still work, but Plus calculates wrongly?'], ['Volg de rode draadjes van het werkgetal naar de A-ingangen van de optellers, en het groene draadje van pootje 9 naar pootje 7.', 'Follow the red wires from the working number to the A inputs of the adders, and the green wire from pin 9 to pin 7.']],
      [['Telt Min op in plaats van af te trekken?', 'Does Minus add instead of subtract?'], ['Volg het gele draadje van bit 16 van de opdracht naar de poortwachters en naar pootje 7 van de eerste opteller.', 'Follow the yellow wire from bit 16 of the instruction to the gatekeepers and to pin 7 of the first adder.']],
      [['Verandert het werkgetal bij Plus helemaal niet?', 'Does the working number not change at all at Plus?'], ['Kijk naar de 74HC08 op bord 3: uitgang 13 en 12 van de vertaler moeten erin, en pootje 6 naar pootje 9 van het werkgetal. Kijk ook naar het gele draadje van bit 32 naar de kiezers.', 'Check the 74HC08 on board 3: outputs 13 and 12 of the translator must go in, and pin 6 to pin 9 of the working number. Also check the yellow wire from bit 32 to the choosers.']],
      base.help[3],
    ],
    snap: ['Het rekenhart rekent altijd: werkgetal plus het getal op de bus, of min als bit 16 aan staat. Bij Plus en Min laat de kiezer die som door, en neemt het werkgetal hem bij de tik over. Bij Laad laat de kiezer de bus zelf door. Zo rekent een processor: werkgetal, getal uit het geheugen, uitkomst terug.', 'The calculating heart always calculates: working number plus the number on the bus, or minus when bit 16 is on. At Plus and Minus the chooser lets that sum through, and the working number takes it over at the tick. At Load the chooser lets the bus itself through. That is how a processor calculates: working number, number from the memory, result back.'],
    names: ['alu', 'register', 'carry'],
    deeper: [
      { level: 1, h: ['Rekenen met wat er staat', 'Calculating with what is there'], p: ['Je verandert het programma niet als je andere getallen wilt optellen. Je verandert alleen plek 8 en 9. Zo werkt elk programma: dezelfde opdrachten, andere getallen.', 'You do not change the program when you want to add other numbers. You only change places 8 and 9. Every program works like that: the same instructions, other numbers.'] },
      { level: 1, h: ['Het lampje Over', 'The Over light'], p: ['30 + 240 past niet in acht lampjes. Het werkgetal laat dan 14 zien, en het lampje Over brandt: er was 256 te veel. In de volgende les laat je de computer op dat lampje springen.', '30 + 240 does not fit in eight lights. The working number then shows 14, and the Over light is on: there was 256 too much. In the next lesson you let the computer jump on that light.'] },
      { level: 2, h: ['De opcode kiest zelf', 'The opcode chooses itself'], p: ['De bits van de opcode sturen hier direct: bit 4 (16) zet aftrekken aan, bit 5 (32) kiest tussen rekenhart (ALU) en bus. Zo heb je weinig poorten nodig. Echte processors kiezen hun opcodes ook zo dat bits iets betekenen.', 'The bits of the opcode steer directly here: bit 4 (16) is subtract, bit 5 (32) chooses ALU or bus. That way you need few gates. Real processors also choose their opcodes so that bits mean something.'] },
      { level: 2, h: ['Accumulatormachine', 'Accumulator machine'], p: ['Jouw computer heeft één werkgetal (accumulator). Elke som gaat erdoor. Zo werkten veel vroege processors, zoals de 6502 in oude spelcomputers.', 'Your computer has one working number (accumulator). Every sum goes through it. Many early processors worked like that, such as the 6502 in old game consoles.'] },
    ],
    challenge: ['Schrijf een programma dat 10 + 20 + 30 uitrekent en laat zien. Hoeveel plekken heb je nodig? Kan het ook met minder?', 'Write a program that calculates and shows 10 + 20 + 30. How many places do you need? Can it be done with fewer?'],
    coach: ['Laat je kind een som bedenken en die eerst op papier als programma schrijven: welke opdracht op welke plek, welke getallen achteraan. Typ het dan in en laat de computer het narekenen.', 'Ask your child to think of a sum and first write it on paper as a program: which instruction at which place, which numbers at the end. Then type it in and let the computer calculate it.'],
    sequence: [
      { W: true }, {}, ...program([[0, 24], [1, 41], [2, 80], [3, 57], [4, 80], [5, 42], [6, 80], [8, 30], [9, 12], [10, 240]]), st(10, 0),
      { ...run, W: true }, run, ...steps(14), { ...run, W: true }, run, ...steps(5),
    ],
    numbers: base.numbers,
  };
}

/** Aftellen van 3 naar 0: het voorbeeldprogramma uit het ontwerp. */
const COUNTDOWN: [number, number][] = [[0, 30], [1, 80], [2, 63], [3, 113], [4, 0], [14, 3], [15, 1]];

export function springen(): Meta {
  const base = rekenen();
  const st = (place: number, value: number, extra: State = {}): State => at(place, value, extra);
  const run = { H: true }, steps = (n: number): State[] => Array.from({ length: n }, () => press(run, 'T')).flat();
  const program = (list: [number, number][]): State[] => list.flatMap(([p, v]) => press(st(p, v), 'S'));
  return {
    ...base,
    slug: 'springen-bewaren-en-stoppen', id: 38, level: 6,
    title: ['Springen, bewaren en stoppen', 'Jump, store and stop'], tech: ['Sprongen, een vlag en terugschrijven naar het geheugen', 'Jumps, a flag and writing back to memory'],
    goal: ['Leer je computer de laatste vier opdrachten: Bewaar, Spring, Spring als over en Stop. Dan kan hij herhalen en beslissen.', 'Teach your computer the last four instructions: Store, Jump, Jump if over and Stop. Then it can repeat and decide.'],
    intro: {
      what: ['Een tweede poortje op bord 1, een vlaggetje op bord 6, een 74HC00 op bord 4 en een 74HC08 op bord 2.', 'A second gate on board 1, a flag on board 6, a 74HC00 on board 4 and a 74HC08 on board 2.'],
      happens: ['Je programma telt af: Laad plek 14 (30), Toon (80), Min plek 15 (63), Spring als over naar plek 1 (113), Stop (0). Bewaar is opdracht 4, Spring 6, Spring als over 7 en Stop 0. Spring als over naar plek 1 is dus 16 × 7 + 1 = 113. Met 3 op plek 14 en 1 op plek 15 zie je 3, 2, 1, 0 op de uitgang, en dan stopt de computer.', 'Your program counts down: Load place 14 (30), Show (80), Minus place 15 (63), Jump if over to place 1 (113), Stop (0). Store is instruction 4, Jump 6, Jump if over 7 and Stop 0. So Jump if over to place 1 is 16 × 7 + 1 = 113. With 3 at place 14 and 1 at place 15 you see 3, 2, 1, 0 on the output, and then the computer stops.'],
      plan: [['Haal een paar draadjes weg die in de weg zitten.', 'Remove a few wires that are in the way.'], ['Bewaar: een tweede poortje zet het werkgetal op de bus.', 'Store: a second gate puts the working number on the bus.'], ['Spring en Spring als over: de teller laadt een nieuwe plek.', 'Jump and Jump if over: the counter loads a new place.'], ['Stop: de tik naar het vakje Fase wordt tegengehouden.', 'Stop: the tick to the Phase box is held back.']],
      learn: ['Je ziet hoe een computer herhaalt en beslist. Een sprong zet de programmateller terug, en het vlaggetje zegt of dat moet. Zo kan een klein programma heel lang doorgaan, en weet het zelf wanneer het klaar is.', 'You see how a computer repeats and decides. A jump puts the program counter back, and the flag says whether it should. That way a small program can go on for a long time, and know by itself when it is done.'],
    },
    tryText: ['Typ het aftelprogramma in: 30, 80, 63, 113 en 0 op plek 0 tot en met 4, en 3 en 1 op plek 14 en 15. Zet Teller op 1, druk op Terug en tik tot de computer stopt. Wat zie je op de uitgang?', 'Type in the countdown program: 30, 80, 63, 113 and 0 at places 0 to 4, and 3 and 1 at places 14 and 15. Set Counter to 1, press Back and tick until the computer stops. What do you see on the output?'],
    predict: {
      q: ['Het werkgetal is 0 en de computer doet Min plek 15 (daar staat 1). Springt hij daarna bij Spring als over?', 'The working number is 0 and the computer does Minus place 15 (it holds 1). Does it jump after that at Jump if over?'],
      opts: [['Nee, 1 past niet in 0: hij stopt', 'No, 1 does not fit in 0: it stops'], ['Ja, hij springt terug', 'Yes, it jumps back'], ['Hij laat 255 zien', 'It shows 255'], ["Hij blijft wachten tot plek 15 op 0 gezet wordt","It keeps waiting until place 15 is set to 0"]], a: 0,
      why: ['Bij Min gaat het vlaggetje aan als het getal erin paste. 0 − 1 past niet, dus het vlaggetje blijft uit en de computer gaat door naar Stop.', 'At Minus the flag comes on when the number fitted. 0 − 1 does not fit, so the flag stays off and the computer carries on to Stop.'],
      set: [{ W: true }, {}, ...program(COUNTDOWN), { ...run, W: true }, run, ...steps(30), run],
    },
    say: (lang: Language) => (s, leds = {}) => {
      const o = [1, 2, 3, 4, 5, 6, 7, 8].reduce((x, i) => x + (leds['I' + i] ? 1 << (i - 1) : 0), 0);
      if (leds.doen && o >> 4 === 0 && !s.W) return ['De computer staat op Stop. Druk op Terug om opnieuw te beginnen.', 'The computer is on Stop. Press Back to start again.'][lang];
      const said = base.say(lang)(s, leds);
      return said + (leds.vlag ? [' Het vlaggetje is aan.', ' The flag is on.'][lang] : '');
    },
    help: [
      [['Springt de computer nooit terug?', 'Does the computer never jump back?'], ['Kijk naar het vlaggetje op bord 6: krijgt het bij Min een tik en het oranje draadje van de 74HC08 op pootje 9? Volg dan de twee NEN-poortwachters (NAND) op bord 4 en de EN (AND) op bord 2 naar pootje 9 van de teller.', 'Check the flag on board 6: does it get a tick and the orange wire from the 74HC08 on pin 9 at Minus? Then follow the two NAND gatekeepers on board 4 and the AND on board 2 to pin 9 of the counter.']],
      [['Springt de computer naar een rare plek?', 'Does the computer jump to a strange place?'], ['Volg de groene draadjes van de kleine helft van de opdracht naar pootjes 3 tot en met 6 van de teller.', 'Follow the green wires from the small half of the instruction to pins 3 to 6 of the counter.']],
      [['Blijft het geheugen na Bewaar hetzelfde?', 'Does the memory stay the same after Store?'], ['Volg uitgang 11 van de vertaler naar pootje 19 van het nieuwe poortje en naar de 74HC08. Pootje 11 van de 74HC08 moet naar pootje 29 van de chip.', 'Follow output 11 of the translator to pin 19 of the new gate and to the 74HC08. Pin 11 of the 74HC08 must go to pin 29 of the chip.']],
      [['Loopt de computer door na Stop?', 'Does the computer carry on after Stop?'], ['Het vakje Fase moet zijn tik krijgen van de EN (AND) op bord 2, niet meer rechtstreeks van de teller. Kijk of pootje 15 van de vertaler naar die EN gaat.', 'The Phase box must get its tick from the AND on board 2, no longer straight from the counter. Check that pin 15 of the translator goes to that AND.']],
    ],
    snap: ['Bewaar zet het werkgetal terug in het geheugen. Spring laadt een nieuwe plek in de programmateller, zodat het programma ergens anders verder gaat. Spring als over doet dat alleen als het vlaggetje aan staat: zo beslist de computer zelf. Stop houdt de tik tegen. Met deze acht opdrachten kun je echte programma’s schrijven.', 'Store puts the working number back into the memory. Jump loads a new place into the program counter, so the program carries on somewhere else. Jump if over only does that when the flag is on: that is how the computer decides by itself. Stop holds back the tick. With these eight instructions you can write real programs.'],
    names: ['programma', 'carry', 'flipflop'],
    deeper: [
      { level: 1, h: ['Een lus', 'A loop'], p: ['Het aftelprogramma heeft maar vijf opdrachten, maar de computer voert er veel meer uit. Spring als over stuurt hem steeds terug naar plek 1. Zo’n rondje heet een lus.', 'The countdown program has only five instructions, but the computer carries out many more. Jump if over keeps sending it back to place 1. Such a round is called a loop.'] },
      { level: 1, h: ['Getal of opdracht?', 'Number or instruction?'], p: ['Bewaar kan ook op een plek schrijven waar een opdracht staat. Dan verandert je programma zichzelf. Vroege programmeurs gebruikten die truc echt, maar het maakt fouten zoeken lastig.', 'Store can also write to a place that holds an instruction. Then your program changes itself. Early programmers really used that trick, but it makes finding mistakes hard.'] },
      { level: 2, h: ['Carry-vlag', 'Carry flag'], p: ['Het vlaggetje is de carry-vlag. Bij aftrekken is carry 1 als er niet geleend hoeft te worden: A ≥ B. Daarom betekent Spring als over na Min: spring als het nog paste. Echte processors hebben ook een nul-vlag en een min-vlag.', 'The flag is the carry flag. When subtracting, carry is 1 if no borrow is needed: A ≥ B. That is why Jump if over after Minus means: jump if it still fitted. Real processors also have a zero flag and a negative flag.'] },
      { level: 2, h: ['De klok tegenhouden', 'Gating the clock'], p: ['Stop werkt door de klok van de fase-flipflop te blokkeren (clock gating). Omdat alle andere registers alleen in een bepaalde fase iets doen, staat de hele machine dan stil. Clock gating wordt in chips ook gebruikt om stroom te sparen.', 'Stop works by blocking the clock of the phase flip-flop (clock gating). Because all other registers only act in a certain phase, the whole machine stands still. Clock gating is also used in chips to save power.'] },
    ],
    challenge: ['Maak het aftelprogramma zo dat het van 10 aftelt in stapjes van 2. Welke getallen verander je? En kun je een programma maken dat 5 + 5 + 5 + 5 uitrekent met een lus?', 'Change the countdown program so it counts down from 10 in steps of 2. Which numbers do you change? And can you make a program that calculates 5 + 5 + 5 + 5 with a loop?'],
    coach: ['Loop het aftelprogramma samen op papier na: schrijf bij elke tik op wat de teller, het werkgetal en het vlaggetje doen. Vraag je kind waar de lus begint en waarom hij ophoudt.', 'Walk through the countdown program together on paper: write down at every tick what the counter, the working number and the flag do. Ask your child where the loop starts and why it stops.'],
    sequence: [
      { W: true }, {}, ...program([...COUNTDOWN, [5, 0], [6, 30], [7, 46], [8, 77], [9, 29], [10, 80], [11, 0], [12, 0], [13, 0]]), st(13, 0),
      { ...run, W: true }, run, ...steps(36),
      ...program([[0, 102]]), { ...run, W: true }, run, ...steps(16),
    ],
    numbers: base.numbers,
  };
}

/** 6 × 7 met een lus: zeven keer 6 erbij, met een teller op plek 12. */
const TIMES: [number, number][] = [[0, 29], [1, 46], [2, 77], [3, 28], [4, 63], [5, 76], [6, 112], [7, 29], [8, 80], [9, 0], [12, 6], [13, 0], [14, 6], [15, 1]];

export function jouwProgramma(): Meta {
  const base = springen();
  const st = (place: number, value: number, extra: State = {}): State => at(place, value, extra);
  const auto = { H: true, V: true }, ticks = (n: number): State[] => Array.from({ length: n }, () => [{ ...auto, tick: true }, { ...auto, tick: false }]).flat();
  const program = (list: [number, number][]): State[] => list.flatMap(([p, v]) => press(st(p, v), 'S'));
  return {
    ...base,
    slug: 'jouw-programma', id: 39, level: 7,
    title: ['Jouw programma', 'Your program'], tech: ['Een klok en een programma met een lus', 'A clock and a program with a loop'],
    goal: ['Laat je computer vanzelf lopen en schrijf je eigen programma: 6 × 7 met een lus.', 'Let your computer run by itself and write your own program: 6 × 7 with a loop.'],
    intro: {
      what: ['Een tikker (NE555) onderaan bord 3, een draadje Vanzelf en een geel lampje. Verder is je computer af.', 'A ticker (NE555) at the bottom of board 3, an Auto wire and a yellow light. Apart from that your computer is finished.'],
      happens: ['Je computer kan niet keer rekenen. Maar met een lus telt hij zeven keer 6 bij elkaar op, en een teller op plek 12 zegt wanneer hij klaar is. Na ongeveer honderd tikken staat 42 op de uitgang.', 'Your computer cannot multiply. But with a loop it adds 6 seven times, and a counter at place 12 says when it is done. After about a hundred ticks 42 is on the output.'],
      plan: [['Zet de tikker op bord 3.', 'Put the ticker on board 3.'], ['Kies met het draadje Vanzelf: knop of tikker.', 'Choose with the Auto wire: button or ticker.'], ['Typ het programma voor 6 × 7 in.', 'Type in the program for 6 × 7.'], ['Laat het lopen en schrijf daarna je eigen programma.', 'Let it run and then write your own program.']],
      learn: ['Je ziet dat een computer met een paar simpele opdrachten alles kan, als je ze slim achter elkaar zet. Keer bestaat niet in je computer, maar je programma maakt het toch. Zo werkt alle software.', 'You see that a computer can do anything with a few simple instructions, if you put them in a clever order. Times does not exist in your computer, but your program makes it anyway. That is how all software works.'],
    },
    tryText: ['Typ het programma in (zie de tabel bij Verder). Zet Teller op 1 en Vanzelf op 1, druk op Terug en kijk hoe het werkgetal groeit: 6, 12, 18 … tot 42 op de uitgang staat.', 'Type in the program (see the table under Next). Set Counter to 1 and Auto to 1, press Back and watch the working number grow: 6, 12, 18 … until 42 is on the output.'],
    predict: {
      q: ['Op plek 12 zet je 2 in plaats van 6. Wat staat er aan het eind op de uitgang?', 'At place 12 you put 2 instead of 6. What is on the output at the end?'],
      opts: [['18', '18'], ['12', '12'], ['42', '42'], ["6","6"]], a: 0,
      why: ['De lus loopt één keer meer dan het getal op plek 12: bij 2, 1 en 0 paste er nog 1 af. Dus drie keer 6: 18.', 'The loop runs once more than the number at place 12: at 2, 1 and 0 one more could still be taken off. So three times 6: 18.'],
      set: [{ W: true }, {}, ...program([...TIMES.filter(([p]) => p !== 12), [12, 2]]), { ...auto, W: true }, auto, ...ticks(60), auto],
    },
    inputs: [{ id: 'V', label: ['Vanzelf', 'Auto'], kind: 'bit' }, { id: 'tick', label: ['Tik', 'Tick'], kind: 'clock' }, ...base.inputs],
    help: [
      [['Loopt de computer niet vanzelf?', 'Does the computer not run by itself?'], ['Kijk of het gele lampje T knippert. Zo niet, kijk dan naar de NE555: pootje 4 naar plus, de twee stroomremmen en het emmertje van 100 µF. Steekt het draadje Vanzelf bij de tikker?', 'Check that the yellow light T blinks. If not, check the NE555: pin 4 to plus, the two brakes and the 100 µF bucket. Is the Auto wire in at the ticker?']],
      [['Komt er een ander getal dan 42 uit?', 'Does a number other than 42 come out?'], ['Lees je programma na, plek voor plek, met Teller op 0. Staat er op plek 13 een 0 voordat je begint?', 'Read through your program, place by place, with Counter on 0. Is there a 0 at place 13 before you start?']],
      [['Stopt de computer nooit?', 'Does the computer never stop?'], ['Kijk of plek 15 een 1 heeft en plek 9 een 0. Zonder Stop loopt de computer door je getallen heen.', 'Check that place 15 holds 1 and place 9 holds 0. Without Stop the computer runs right through your numbers.']],
      base.help[0],
    ],
    snap: ['Je computer kent maar acht opdrachten, maar met een lus kan hij keer rekenen: steeds 6 erbij, en een teller die aftelt. De tikker geeft de maat, Halen en Doen wisselen elkaar af, en het programma in het geheugen zegt wat er gebeurt. Dit is een echte computer, en jij hebt hem gebouwd en geprogrammeerd.', 'Your computer only knows eight instructions, but with a loop it can multiply: 6 more each time, and a counter that counts down. The ticker gives the beat, Fetch and Do take turns, and the program in the memory says what happens. This is a real computer, and you built and programmed it.'],
    names: ['programma', 'klok', 'teller'],
    deeper: [
      { level: 1, h: ['Het programma voor 6 × 7', 'The program for 6 × 7'], p: ['0: 29 Laad 13 · 1: 46 Plus 14 · 2: 77 Bewaar 13 · 3: 28 Laad 12 · 4: 63 Min 15 · 5: 76 Bewaar 12 · 6: 112 Spring als over 0 · 7: 29 Laad 13 · 8: 80 Toon · 9: 0 Stop. Getallen: 12: 6 (teller) · 13: 0 (antwoord) · 14: 6 · 15: 1.', '0: 29 Load 13 · 1: 46 Plus 14 · 2: 77 Store 13 · 3: 28 Load 12 · 4: 63 Minus 15 · 5: 76 Store 12 · 6: 112 Jump if over 0 · 7: 29 Load 13 · 8: 80 Show · 9: 0 Stop. Numbers: 12: 6 (counter) · 13: 0 (answer) · 14: 6 · 15: 1.'] },
      { level: 1, h: ['Hoe snel is dit?', 'How fast is this?'], p: ['Jouw tikker tikt ongeveer één keer per anderhalve seconde, dus 6 × 7 duurt een paar minuten. De processor in een telefoon tikt miljarden keren per seconde en heeft een eigen keer-blokje.', 'Your ticker ticks about once every one and a half seconds, so 6 × 7 takes a few minutes. The processor in a phone ticks billions of times per second and has its own multiply block.'] },
      { level: 2, h: ['Turingvolledig?', 'Turing complete?'], p: ['Met optellen, aftrekken, bewaren en een voorwaardelijke sprong kun je in principe alles uitrekenen wat een computer kan. Alleen het geheugen van 16 plekken houdt je tegen. Daarom heet zo’n instructieset bijna turingvolledig.', 'With add, subtract, store and a conditional jump you can in principle compute anything a computer can. Only the memory of 16 places holds you back. That is why such an instruction set is called almost Turing complete.'] },
      { level: 2, h: ['Microcode in draadjes', 'Microcode in wires'], p: ['Jouw besturing is hardwired: de vertaler en de poortwachters bepalen per opdracht wat er gebeurt. Grotere processors zetten die stappen in een eigen geheugen, de microcode. Dan kun je opdrachten toevoegen zonder te solderen.', 'Your control is hardwired: the translator and the gatekeepers decide per instruction what happens. Bigger processors put those steps in a memory of their own, the microcode. Then you can add instructions without soldering.'] },
    ],
    challenge: ['Pas het programma aan voor 9 × 9. Wat verander je? Bedenk daarna zelf een programma: tel af van 10 naar 0 in stappen van 2, of tel de getallen 1 tot en met 5 op.', 'Change the program for 9 × 9. What do you change? Then think up a program yourself: count down from 10 to 0 in steps of 2, or add up the numbers 1 to 5.'],
    coach: ['Laat je kind het programma eerst op papier schrijven, als een tabel met plek, getal en betekenis. Typ het dan samen in en kijk of het klopt. Een fout zoeken in je eigen programma is precies wat programmeurs elke dag doen.', 'Ask your child to write the program on paper first, as a table with place, number and meaning. Then type it in together and check that it works. Finding a mistake in your own program is exactly what programmers do every day.'],
    sequence: [
      { W: true }, {}, ...program(TIMES), st(15, 0),
      { ...auto, W: true }, auto, ...ticks(105),
      { H: true }, ...press({ H: true }, 'T'), { H: true, W: true }, { H: true }, ...press({ H: true }, 'T'), ...press({ H: true }, 'T'),
    ],
    numbers: base.numbers,
  };
}

/** Laad 8, Plus 9, Toon, Stop, met 30 en 12: na de stroom eraf staat het programma er nog, en komt er 42 uit. */
const LASTING: [number, number][] = [[0, 24], [1, 41], [2, 80], [3, 0], [8, 30], [9, 12]];

export function geheugenDatBlijft(): Meta {
  const base = jouwProgramma();
  const program = (list: [number, number][]): State[] => list.flatMap(([p, v]) => press(at(p, v), 'S'));
  const step = (n: number): State[] => Array.from({ length: n }, () => press({ H: true }, 'T')).flat();
  return {
    ...base,
    slug: 'geheugen-dat-blijft', id: 41, level: 8,
    title: ['Geheugen dat blijft', 'Memory that lasts'], tech: ['EEPROM: geheugen zonder stroom', 'EEPROM: memory without power'],
    goal: ['Geef je computer geheugen dat blijft: je programma staat er nog als je de stroom eraf haalt.', 'Give your computer memory that lasts: your program is still there when you take the power off.'],
    intro: {
      what: ['Een AT28C256 (EEPROM) op de plek van de geheugenchip, en vier paarse draadjes naar de 74HC14. Verder blijft je computer zoals hij was.', 'An AT28C256 (EEPROM) in the place of the memory chip, and four purple wires to the 74HC14. Apart from that your computer stays as it was.'],
      happens: ['Je typt een programma in en haalt de stroom eraf. Alle lampjes gaan uit en de registers vergeten alles. Maar als de stroom terug is en je op Terug drukt, loopt je programma gewoon weer: na acht tikken staat 42 op de uitgang.', 'You type in a program and take the power off. All the lights go out and the registers forget everything. But when the power is back and you press Back, your program simply runs again: after eight ticks 42 is on the output.'],
      plan: [['Trek de oude geheugenchip eruit.', 'Pull out the old memory chip.'], ['Druk de EEPROM in, twee rijen lager.', 'Press in the EEPROM, two rows lower.'], ['Laat de 74HC14 het schrijven regelen.', 'Let the 74HC14 handle the writing.'], ['Typ een programma in, haal de stroom eraf en kijk wat er blijft.', 'Type in a program, take the power off and see what stays.']],
      learn: ['Je ziet het verschil tussen werkgeheugen (RAM), dat alles vergeet zonder stroom, en geheugen dat blijft. Zo werken ook de SSD in je laptop en het geheugen van je telefoon.', 'You see the difference between working memory (RAM), which forgets everything without power, and memory that lasts. The SSD in your laptop and the memory of your phone work like this too.'],
    },
    tryText: ['Typ het programma in: 24, 41, 80 en 0 op plek 0 tot en met 3, en 30 en 12 op plek 8 en 9. Druk op Stroom eruit en laat weer los. Zet Teller op 1, druk op Terug en tik acht keer.', 'Type in the program: 24, 41, 80 and 0 at places 0 to 3, and 30 and 12 at places 8 and 9. Press Power off and let go again. Set Counter to 1, press Back and tick eight times.'],
    predict: {
      q: ['Je programma staat erin en de computer heeft net 42 laten zien. Je haalt de stroom eraf en zet hem weer aan. Wat staat er dan op de uitgang?', 'Your program is in and the computer has just shown 42. You take the power off and switch it on again. What is on the output then?'],
      opts: [['0, tot je het programma weer laat lopen', '0, until you run the program again'], ['Nog steeds 42', 'Still 42'], ['Een willekeurig getal', 'A random number'], ["18: hij begint meteen halverwege het programma","18: it immediately starts halfway through the program"]], a: 0,
      why: ['De uitgang is een register: dat vergeet alles zonder stroom. Alleen het geheugen onthoudt het programma. Laat je het opnieuw lopen, dan komt er weer 42 uit.', 'The output is a register: it forgets everything without power. Only the memory keeps the program. If you run it again, 42 comes out again.'],
      set: [{ W: true }, {}, ...program(LASTING), { H: true, W: true }, { H: true }, ...step(8), { OFF: true }, {}],
    },
    inputs: [{ id: 'OFF', label: ['Stroom eruit', 'Power off'], kind: 'press' }, ...base.inputs],
    help: [
      [['Komt je programma er niet in?', 'Does your program not go in?'], ['Kijk of pootje 22 van de nieuwe chip hoog wordt als je op Schrijf drukt. Volg de paarse draadjes van pootje 11 van de 74HC08 naar pootje 3 van de 74HC14, en van pootje 4 en 6 naar de chip.', 'Check that pin 22 of the new chip goes high when you press Write. Follow the purple wires from pin 11 of the 74HC08 to pin 3 of the 74HC14, and from pins 4 and 6 to the chip.']],
      [['Zie je steeds 255?', 'Do you keep seeing 255?'], ['Een nieuwe EEPROM is vaak helemaal gevuld met enen. Schrijf eerst op elke plek die je gebruikt je eigen getal.', 'A new EEPROM is often filled with ones. First write your own number to every place you use.']],
      [['Is een getal na een tijdje toch anders?', 'Is a number different after a while?'], ['Na elk getal is de chip ongeveer een honderdste seconde bezig met schrijven. Druk Schrijf niet heel snel achter elkaar, en laat de tikker niet sneller tikken dan in de les De tikker.', 'After each number the chip spends about a hundredth of a second writing. Do not press Write very quickly in a row, and do not let the ticker tick faster than in the lesson The ticker.']],
      base.help[0],
    ],
    snap: ['Werkgeheugen (RAM) houdt elke bit vast met stroom, dus zonder stroom is alles weg. Een EEPROM sluit elke bit op als een klein beetje lading achter een isolerend laagje. Dat blijft zitten, ook zonder stroom. Daarom staat je programma er nog als je de stroom terugzet. De registers vergeten wel alles: daarom begin je met Terug.', 'Working memory (RAM) holds every bit with power, so without power everything is gone. An EEPROM locks every bit in as a tiny bit of charge behind an insulating layer. That stays put, even without power. That is why your program is still there when you switch the power back on. The registers do forget everything: that is why you start with Back.'],
    names: ['eeprom', 'register', 'programma'],
    deeper: [
      { level: 1, h: ['Waarom niet alles als EEPROM?', 'Why not make everything EEPROM?'], p: ['Schrijven in een EEPROM duurt ongeveer een honderdste seconde, en elke plek kan maar zo’n honderdduizend keer beschreven worden. Werkgeheugen schrijft miljoenen keren sneller en slijt niet. Daarom heeft een computer allebei: werkgeheugen om mee te rekenen, en geheugen dat blijft om te bewaren.', 'Writing to an EEPROM takes about a hundredth of a second, and each place can only be written about a hundred thousand times. Working memory writes millions of times faster and does not wear out. That is why a computer has both: working memory to calculate with, and memory that lasts to keep things.'] },
      { level: 1, h: ['Je laptop doet hetzelfde', 'Your laptop does the same'], p: ['Als je laptop aangaat, staat alles nog in de SSD: geheugen dat blijft, een snel familielid van de EEPROM (flash). Bij het opstarten haalt hij het besturingssysteem van de SSD naar het werkgeheugen. Pas dan kan hij snel werken.', 'When your laptop switches on, everything is still in the SSD: memory that lasts, a fast relative of the EEPROM (flash). When starting up, it copies the operating system from the SSD into working memory. Only then can it work quickly.'] },
      { level: 2, h: ['Zwevende poort', 'Floating gate'], p: ['In elke cel zit een transistor met een extra poort die nergens aan vastzit, helemaal ingepakt in isolatie. Met een hoge spanning duw je er elektronen doorheen (tunnelen). Daarna kunnen ze er jarenlang niet meer uit. De chip maakt die hoge spanning zelf, uit je 5 volt.', 'Every cell holds a transistor with an extra gate that is connected to nothing, fully wrapped in insulation. With a high voltage you push electrons through it (tunnelling). After that they cannot get out for years. The chip makes that high voltage itself, from your 5 volts.'] },
      { level: 2, h: ['Data polling', 'Data polling'], p: ['Tijdens het schrijven geeft de chip bij lezen bit 7 omgekeerd terug. Zo kan een processor wachten tot het schrijven klaar is. Jouw computer tikt zo langzaam dat het altijd al klaar is.', 'While writing, the chip returns bit 7 inverted when read. That way a processor can wait until the writing is done. Your computer ticks so slowly that it is always done already.'] },
    ],
    challenge: ['Zet het programma voor 6 × 7 uit de vorige les in de EEPROM. Haal de stroom eraf, wacht een dag, en laat het lopen. Kun je een programma bedenken dat zelf iets in het geheugen bewaart, zodat het de volgende keer verder telt?', 'Put the program for 6 × 7 from the previous lesson into the EEPROM. Take the power off, wait a day, and run it. Can you think of a program that stores something in the memory itself, so it counts on the next time?'],
    coach: ['Vraag waar je laptop zijn foto’s bewaart als hij uit staat, en waar hij mee werkt als hij aan staat. Laat de stroom eraf halen en vraag van tevoren wat er straks nog brandt.', 'Ask where your laptop keeps its photos when it is off, and what it works with when it is on. Have the power taken off and ask beforehand what will still be lit afterwards.'],
    sequence: [
      { W: true }, {}, ...program(LASTING), { H: true, W: true }, { H: true }, ...step(8),
      { OFF: true }, {}, { H: true }, { H: true, W: true }, { H: true }, ...step(8), { H: true, OFF: true }, { H: true },
    ],
    numbers: base.numbers,
  };
}

export function hetToetsenbord(): Meta {
  const base = geheugenDatBlijft();
  const place = (p: number, extra: State = {}): State => ({ ...numState('P', p, 4), ...extra });
  /** Kies de plek, typ twee toetsen en druk op Schrijf. */
  const type = (p: number, v: number): State[] => [...press(place(p), 'K' + (v >> 4)), ...press(place(p), 'K' + (v & 15)), ...press(place(p), 'S')];
  const program = (list: [number, number][]): State[] => list.flatMap(([p, v]) => type(p, v));
  const step = (n: number): State[] => Array.from({ length: n }, () => press({ H: true }, 'T')).flat();
  const keys = Array.from({ length: 16 }, (_, n) => ({ id: 'K' + n, label: [String(n), String(n)] as Words, kind: 'press' as const, tap: true }));
  return {
    ...base,
    slug: 'het-toetsenbord', id: 42, level: 9,
    title: ['Het toetsenbord', 'The keyboard'], tech: ['Toetsenchips en een schuifregister', 'Key chips and a shift register'],
    goal: ['Geef je computer een toetsenbord: typ je programma met zestien toetsen in plaats van met acht draadjes.', 'Give your computer a keyboard: type your program with sixteen keys instead of eight wires.'],
    intro: {
      what: ['Bord 7 met zestien knoppen, twee toetsenchips (74HC148) en een 74HC00 op bord 6, twee geheugenvakjes (74HC161) en acht groene lampjes.', 'Board 7 with sixteen buttons, two key chips (74HC148) and a 74HC00 on board 6, two memory boxes (74HC161) and eight green lights.'],
      happens: ['Je typt elk getal met twee toetsen: eerst de opdracht, dan de plek. 1 en 8 is Laad plek 8: 16 × 1 + 8 = 24. De groene lampjes laten zien wat je getypt hebt. Met Schrijf zet je het in het geheugen.', 'You type every number with two keys: first the instruction, then the place. 1 and 8 is Load place 8: 16 × 1 + 8 = 24. The green lights show what you have typed. With Write you put it into the memory.'],
      plan: [['Zet zestien knoppen op bord 7.', 'Put sixteen buttons on board 7.'], ['Laat twee toetsenchips zeggen welke toets je indrukt.', 'Let two key chips say which key you press.'], ['Laat twee geheugenvakjes de toetsen onthouden en opschuiven.', 'Let two memory boxes remember the keys and shift them along.'], ['Typ een programma in en laat het lopen.', 'Type in a program and let it run.']],
      learn: ['Je ziet hoe een toetsenbord werkt: elke toets wordt een getal, en de computer onthoudt de toetsen achter elkaar. Het toetsenbord van je laptop doet hetzelfde, met een eigen klein chipje.', 'You see how a keyboard works: every key becomes a number, and the computer remembers the keys one after another. Your laptop keyboard does the same, with a small chip of its own.'],
    },
    tryText: ['Kies plek 0 en typ 1 en 8, dan Schrijf. Plek 1: 2 en 9. Plek 2: 5 en 0. Plek 3: 0 en 0. Plek 8: 1 en 14 (30). Plek 9: 0 en 12 (12). Zet Teller op 1, druk op Terug en tik acht keer.', 'Choose place 0 and type 1 and 8, then Write. Place 1: 2 and 9. Place 2: 5 and 0. Place 3: 0 and 0. Place 8: 1 and 14 (30). Place 9: 0 and 12 (12). Set Counter to 1, press Back and tick eight times.'],
    predict: {
      q: ['Je typt 2 en daarna 10. Welk getal laten de groene lampjes zien?', 'You type 2 and then 10. Which number do the green lights show?'],
      opts: [['42', '42'], ['12', '12'], ['210', '210'], ["10: alleen de laatste toets telt","10: only the last key counts"]], a: 0,
      why: ['De eerste toets schuift naar boven: 2 × 16 = 32. De tweede komt onderin: 32 + 10 = 42.', 'The first key shifts up: 2 × 16 = 32. The second comes in at the bottom: 32 + 10 = 42.'],
      set: [{ W: true }, {}, ...press({}, 'K2'), ...press({}, 'K10')],
    },
    inputs: [...keys, ...base.inputs.filter((i) => !/^D\d$/.test(i.id))],
    help: [
      [['Schuift een toets twee keer op?', 'Does one key shift twice?'], ['De knop stuitert. Kijk of het schijfje van 100 nF bij pootje 9 van de 74HC14 zit, en de stroomrem van 100k ervoor.', 'The button bounces. Check that the 100 nF disc is at pin 9 of the 74HC14, with the 100k brake in front of it.']],
      [['Komt er een verkeerd nummer bij één toets?', 'Does one key give a wrong number?'], ['Volg het witte draadje van die knop naar zijn toetsenchip. Toets 0 hoort bij pootje 10, toets 7 bij pootje 4.', 'Follow the white wire of that button to its key chip. Key 0 belongs at pin 10, key 7 at pin 4.']],
      [['Werken de toetsen 0 tot en met 7 niet?', 'Do keys 0 to 7 not work?'], ['Pootje 15 van de bovenste chip moet naar pootje 5 van de onderste. Anders staat de onderste uit.', 'Pin 15 of the upper chip must go to pin 5 of the lower one. Otherwise the lower one is switched off.']],
      base.help[0],
    ],
    snap: ['Elke toets trekt één draadje laag. De toetsenchips maken daar een nummer van vier bits van, en een NEN (NAND) zegt: er is een toets. Op dat moment schuiven twee geheugenvakjes het getypte getal vier bits op en zetten de nieuwe toets onderin. Twee toetsen vullen zo één getal van acht bits: eerst de opdracht, dan de plek.', 'Every key pulls one wire low. The key chips turn that into a number of four bits, and a NAND says: there is a key. At that moment two memory boxes shift the typed number up four bits and put the new key at the bottom. Two keys fill one number of eight bits this way: first the instruction, then the place.'],
    names: ['register', 'bit', 'programma'],
    deeper: [
      { level: 1, h: ['Zestien toetsen, vier bits', 'Sixteen keys, four bits'], p: ['Met vier bits maak je zestien getallen. Daarom past elke toets in een halve geheugenplek, en vullen twee toetsen een hele. Programmeurs schrijven zulke halve getallen als 0 tot en met 9 en A tot en met F: hexadecimaal.', 'With four bits you make sixteen numbers. That is why each key fits in half a memory place, and two keys fill a whole one. Programmers write such halves as 0 to 9 and A to F: hexadecimal.'] },
      { level: 1, h: ['Het toetsenbord van je laptop', 'Your laptop keyboard'], p: ['Een laptop heeft meer dan honderd toetsen. Daar zit een eigen klein computertje onder dat steeds alle toetsen afloopt (een matrix) en per toets een nummer doorgeeft. Het idee is hetzelfde: elke toets een nummer.', 'A laptop has more than a hundred keys. Underneath sits a small computer of its own that keeps scanning all keys (a matrix) and passes on a number per key. The idea is the same: every key a number.'] },
      { level: 2, h: ['Prioriteit', 'Priority'], p: ['De 74HC148 heet een priority encoder: druk je op meer toetsen tegelijk, dan geeft hij het hoogste nummer. Met EO naar EI geef je de voorrang door aan een tweede chip, zodat je er zestien hebt.', 'The 74HC148 is a priority encoder: if you press several keys at once, it gives the highest number. With EO to EI you pass the priority on to a second chip, so you have sixteen.'] },
      { level: 2, h: ['Ontdenderen', 'Debouncing'], p: ['De RC-tijd van 100k en 100 nF is 10 ms. De Schmitt-trigger van de 74HC14 maakt van de langzame flank één scherpe. Zo krijgt het schuifregister precies één klok per toets, en staat de code van de 148 al stil.', 'The RC time of 100k and 100 nF is 10 ms. The Schmitt trigger of the 74HC14 turns the slow edge into one sharp one. That way the shift register gets exactly one clock per key, and the code of the 148 is already stable.'] },
    ],
    challenge: ['Typ het programma voor 6 × 7 uit Jouw programma in met het toetsenbord. Hoeveel toetsen druk je in? En hoeveel draadjes had je eerst moeten verzetten?', 'Type the program for 6 × 7 from Your program in with the keyboard. How many keys do you press? And how many wires would you have had to move before?'],
    coach: ['Vraag eerst welk getal 3 en 5 samen worden, en controleer het dan met de groene lampjes. Laat daarna een programma van een papiertje overtypen, opdracht en plek per regel.', 'Ask first which number 3 and 5 make together, then check it with the green lights. Then have a program typed over from a piece of paper, instruction and place per line.'],
    sequence: [
      { W: true }, {}, ...program(LASTING), { H: true, W: true }, { H: true }, ...step(8),
      ...press({ H: true }, 'K2'), { H: true, K2: true, K10: true }, { H: true }, ...press({ H: true }, 'K10'), { H: true, OFF: true }, { H: true },
    ],
    numbers: { ...base.numbers, G: ['Getypt', 'Typed'] },
  };
}

/** HOI: zet het scherm aan (12) en schrijf H (72), O (79) en I (73). */
const HOI: [number, number][] = [[0, 28], [1, 208], [2, 29], [3, 80], [4, 30], [5, 80], [6, 31], [7, 80], [8, 0], [12, 12], [13, 72], [14, 79], [15, 73]];

export function hetLettervenster(): Meta {
  const base = hetToetsenbord();
  const place = (p: number, extra: State = {}): State => ({ ...numState('P', p, 4), ...extra });
  const type = (p: number, v: number): State[] => [...press(place(p), 'K' + (v >> 4)), ...press(place(p), 'K' + (v & 15)), ...press(place(p), 'S')];
  const program = (list: [number, number][]): State[] => list.flatMap(([p, v]) => type(p, v));
  const step = (n: number): State[] => Array.from({ length: n }, () => press({ H: true }, 'T')).flat();
  return {
    ...base,
    slug: 'het-lettervenster', id: 43, level: 10,
    title: ['Het lettervenster', 'The letter window'], tech: ['Een LCD met letters en commando’s', 'An LCD with letters and commands'],
    goal: ['Geef je computer een scherm met letters: laat hem HOI schrijven.', 'Give your computer a screen with letters: make it write HOI.'],
    intro: {
      what: ['Een lettervenster van 16 × 2 (LCD) op bord 6, een 74HC00 en tien draadjes. Verder blijft je computer zoals hij was.', 'A 16 × 2 letter window (LCD) on board 6, a 74HC00 and ten wires. Apart from that your computer stays as it was.'],
      happens: ['Toon zet het werkgetal voortaan ook op het scherm, als letter. Een nieuwe opdracht, Commando, stuurt het werkgetal niet als letter maar als commando naar het scherm. Commando is opdracht 13, dus 16 × 13 = 208. Staat er 12 in het werkgetal, dan zet Commando het scherm aan; 1 maakt het leeg. Met acht opdrachten en een Stop schrijft je computer HOI.', 'From now on Show also puts the working number on the screen, as a letter. A new instruction, Command, sends the working number to the screen not as a letter but as a command. Command is instruction 13, so 16 × 13 = 208. If the working number holds 12, Command switches the screen on; 1 clears it. With eight instructions and a Stop your computer writes HOI.'],
      plan: [['Geef bit 7 een nieuwe taak.', 'Give bit 7 a new job.'], ['Maak met een 74HC00 de seintjes E en RS.', 'Make the signals E and RS with a 74HC00.'], ['Steek het scherm in en sluit het werkgetal aan.', 'Put in the screen and connect the working number.'], ['Typ het programma voor HOI in.', 'Type in the program for HOI.']],
      learn: ['Je ziet dat letters voor een computer ook gewoon getallen zijn: H is 72. Een scherm is een apparaat met een eigen chipje, dat je met getallen en commando’s aanstuurt. Zo praat ook je laptop met zijn scherm.', 'You see that letters are just numbers to a computer too: H is 72. A screen is a device with a chip of its own, which you control with numbers and commands. That is how your laptop talks to its screen too.'],
    },
    tryText: ['Typ het programma in: plek 0: 1 en 12, plek 1: 13 en 0, plek 2: 1 en 13, plek 3: 5 en 0, plek 4: 1 en 14, plek 5: 5 en 0, plek 6: 1 en 15, plek 7: 5 en 0, plek 8: 0 en 0. Daarna plek 12: 0 en 12, plek 13: 4 en 8, plek 14: 4 en 15, plek 15: 4 en 9. Zet Teller op 1, druk op Terug en tik.', 'Type in the program: place 0: 1 and 12, place 1: 13 and 0, place 2: 1 and 13, place 3: 5 and 0, place 4: 1 and 14, place 5: 5 and 0, place 6: 1 and 15, place 7: 5 and 0, place 8: 0 and 0. Then place 12: 0 and 12, place 13: 4 and 8, place 14: 4 and 15, place 15: 4 and 9. Set Counter to 1, press Back and tick.'],
    predict: {
      q: ['Op plek 13 zet je 65 in plaats van 72. Wat staat er op het scherm?', 'At place 13 you put 65 instead of 72. What is on the screen?'],
      opts: [['AOI', 'AOI'], ['HOI', 'HOI'], ['65OI', '65OI'], ["A72","A72"]], a: 0,
      why: ['65 is de letter A. Het scherm tekent bij elk getal de letter met dat nummer.', '65 is the letter A. The screen draws the letter with that number for every number.'],
      set: [{ W: true }, {}, ...program(HOI.map(([p, v]): [number, number] => [p, p === 13 ? 65 : v])), { H: true, W: true }, { H: true }, ...step(18)],
    },
    help: [
      [['Zie je alleen blokjes op de bovenste regel?', 'Do you only see blocks on the top line?'], ['Het scherm heeft stroom, maar krijgt geen commando’s. Kijk naar E (pootje 6) en RS (pootje 4), en of plek 12 echt 12 is.', 'The screen has power, but gets no commands. Check E (pin 6) and RS (pin 4), and whether place 12 really is 12.']],
      [['Zie je helemaal niets?', 'Do you see nothing at all?'], ['Kijk naar de stroomrem van 1k op pootje 3. Met een iets grotere of kleinere stroomrem worden de letters donkerder of lichter.', 'Check the 1k brake on pin 3. With a slightly larger or smaller brake the letters get darker or lighter.']],
      [['Komen er verkeerde letters?', 'Do wrong letters appear?'], ['Volg de rode draadjes van het werkgetal naar pootje 7 tot en met 14. Een omgewisseld draadje geeft een andere letter.', 'Follow the red wires from the working number to pins 7 to 14. A swapped wire gives a different letter.']],
      base.help[3],
    ],
    snap: ['Voor de computer is een letter een getal: H is 72, O is 79, I is 73. Het scherm heeft een eigen chipje dat bij elk getal de letter tekent. Toon stuurt het werkgetal als letter. Commando stuurt het als opdracht voor het scherm: aan, leeg, of naar de tweede regel. Zo werkt elk scherm: getallen en commando’s.', 'To the computer a letter is a number: H is 72, O is 79, I is 73. The screen has its own little chip that draws the letter for each number. Show sends the working number as a letter. Command sends it as an instruction for the screen: on, clear, or to the second line. That is how every screen works: numbers and commands.'],
    names: ['register', 'bit', 'programma'],
    deeper: [
      { level: 1, h: ['Letters zijn getallen', 'Letters are numbers'], p: ['De lijst met lettercodes heet ASCII. A is 65, a is 97, 0 is 48, een spatie is 32. Je laptop gebruikt een grotere lijst (Unicode), met ook é, emoji en Chinese tekens. Maar het idee is hetzelfde.', 'The list of letter codes is called ASCII. A is 65, a is 97, 0 is 48, a space is 32. Your laptop uses a bigger list (Unicode), with é, emoji and Chinese characters too. But the idea is the same.'] },
      { level: 1, h: ['Commando’s voor het scherm', 'Commands for the screen'], p: ['1 maakt het scherm leeg. 12 zet het aan zonder streepje, 15 met een knipperend blokje. 128 springt naar het begin van de eerste regel, 192 naar de tweede regel. Een nieuw scherm begint met één regel: stuur eerst 56, dan laat het ook de tweede regel zien.', '1 clears the screen. 12 switches it on without a cursor, 15 with a blinking block. 128 jumps to the start of the first line, 192 to the second line. A new screen starts with one line: send 56 first, then it shows the second line too.'] },
      { level: 2, h: ['De HD44780', 'The HD44780'], p: ['Het chipje op het scherm onthoudt 80 letters en tekent ze uit een eigen lettertype van 5 × 8 puntjes. Het leest op de dalende flank van E. Bij 5 volt is het snel genoeg voor elke tik van jouw computer, behalve wissen: dat duurt 1,5 ms.', 'The chip on the screen remembers 80 letters and draws them from its own font of 5 × 8 dots. It reads on the falling edge of E. At 5 volts it is fast enough for every tick of your computer, except clearing: that takes 1.5 ms.'] },
      { level: 2, h: ['Memory-mapped I/O', 'Memory-mapped I/O'], p: ['Jouw computer praat met het scherm via een eigen opdracht. Grotere computers geven een scherm vaak een plek in het geheugen: schrijven naar die plek is schrijven naar het scherm.', 'Your computer talks to the screen through an instruction of its own. Bigger computers often give a screen a place in the memory: writing to that place is writing to the screen.'] },
    ],
    challenge: ['Laat je computer je naam schrijven. Past hij in 16 plekken? Tip: zet je letters achteraan en gebruik een lus met Spring, of schrijf eerst een korte naam.', 'Make your computer write your name. Does it fit in 16 places? Tip: put your letters at the end and use a loop with Jump, or write a short name first.'],
    coach: ['Vraag welk getal bij de letter A hoort, en laat het opzoeken in de lijst bij Verder. Laat daarna één letter in het programma veranderen en vooraf zeggen wat er op het scherm komt.', 'Ask which number belongs to the letter A, and have it looked up in the list under Next. Then have one letter in the program changed and ask beforehand what will appear on the screen.'],
    sequence: [
      { W: true }, {}, ...program(HOI), { H: true, W: true }, { H: true }, ...step(18), { H: true, OFF: true }, { H: true },
    ],
    numbers: base.numbers,
  };
}

/**
 * 6 × 7 met Spring als nul: tel plek 12 af en spring eruit zodra het werkgetal 0 is. Plek 8 blijft leeg.
 * Laad 12, Spring als nul 9, Min 15, Bewaar 12, Laad 13, Plus 14, Bewaar 13, Spring 0 · Laad 13, Toon, Stop.
 */
export const NUL_KEER = (times: number, n: number): [number, number][] => [[0, 28], [1, 249], [2, 63], [3, 76], [4, 29], [5, 46], [6, 77], [7, 96], [9, 29], [10, 80], [11, 0], [12, times], [13, 0], [14, n], [15, 1]];

export function springAlsNul(): Meta {
  const base = hetLettervenster();
  const place = (p: number, extra: State = {}): State => ({ ...numState('P', p, 4), ...extra });
  const type = (p: number, v: number): State[] => [...press(place(p), 'K' + (v >> 4)), ...press(place(p), 'K' + (v & 15)), ...press(place(p), 'S')];
  const program = (list: [number, number][]): State[] => list.flatMap(([p, v]) => type(p, v));
  const step = (n: number): State[] => Array.from({ length: n }, () => press({ H: true }, 'T')).flat();
  return {
    ...base,
    slug: 'spring-als-nul', id: 64, level: 11,
    title: ['Spring als nul', 'Jump if zero'], tech: ['Een nul-vlag uit OF-poorten', 'A zero flag from OR gates'],
    goal: ['Leer je computer een negende opdracht: Spring als nul. Dan kan hij zien of een getal 0 is, en precies op tijd uit een lus springen.', 'Teach your computer a ninth instruction: Jump if zero. Then it can see whether a number is 0, and jump out of a loop at exactly the right time.'],
    intro: {
      what: ['Twee 74HC32 (OF) op bord 7, de twee vrije NEN-poorten (NAND) van de 74HC00 op bord 6 en zestien draadjes. Verder blijft je computer zoals hij was.', 'Two 74HC32 (OR) on board 7, the two free NAND gates of the 74HC00 on board 6 and sixteen wires. Apart from that your computer stays as it was.'],
      happens: ['Spring als nul is Spring als over met bit 7 aan. Spring als over is 16 × 7 = 112, en bit 7 (128) erbij maakt 240. Spring als nul naar plek 9 is dus 240 + 9 = 249. De computer springt alleen als het werkgetal 0 is. Een nieuw programma voor 6 × 7 telt plek 12 af en springt eruit zodra die 0 is. Op de uitgang komt 42.', 'Jump if zero is Jump if over with bit 7 on. Jump if over is 16 × 7 = 112, and bit 7 (128) on top makes 240. So Jump if zero to place 9 is 240 + 9 = 249. The computer only jumps when the working number is 0. A new program for 6 × 7 counts place 12 down and jumps out as soon as it is 0. The output shows 42.'],
      plan: [['Maak plek bij het vlaggetje.', 'Make room at the flag.'], ['Laat zeven OF-poorten (OR) zien of het werkgetal 0 is.', 'Let seven OR gates show whether the working number is 0.'], ['Laat bit 7 kiezen tussen het vlaggetje en de nul-vlag.', 'Let bit 7 choose between the flag and the zero flag.'], ['Typ het programma voor 6 × 7 in en laat het lopen.', 'Type in the program for 6 × 7 and let it run.']],
      learn: ['Je ziet hoe een computer een vraag stelt over een getal: is het 0? Met dat ene antwoord kan hij een lus precies vaak genoeg doen. Elke processor heeft zo’n nul-vlag.', 'You see how a computer asks a question about a number: is it 0? With that one answer it can run a loop exactly often enough. Every processor has a zero flag like this.'],
    },
    tryText: ['Typ het programma in: plek 0: 1 en 12, plek 1: 15 en 9, plek 2: 3 en 15, plek 3: 4 en 12, plek 4: 1 en 13, plek 5: 2 en 14, plek 6: 4 en 13, plek 7: 6 en 0. Plek 9: 1 en 13, plek 10: 5 en 0, plek 11: 0 en 0. Getallen: plek 12: 0 en 6, plek 13: 0 en 0, plek 14: 0 en 7, plek 15: 0 en 1. Zet Teller op 1, druk op Terug en laat hem lopen.', 'Type in the program: place 0: 1 and 12, place 1: 15 and 9, place 2: 3 and 15, place 3: 4 and 12, place 4: 1 and 13, place 5: 2 and 14, place 6: 4 and 13, place 7: 6 and 0. Place 9: 1 and 13, place 10: 5 and 0, place 11: 0 and 0. Numbers: place 12: 0 and 6, place 13: 0 and 0, place 14: 0 and 7, place 15: 0 and 1. Set Counter to 1, press Back and let it run.'],
    predict: {
      q: ['Op plek 12 zet je 0 in plaats van 6. Wat komt er op de uitgang?', 'At place 12 you put 0 instead of 6. What comes out on the output?'],
      opts: [['0', '0'], ['7', '7'], ['42', '42'], ["6","6"]], a: 0,
      why: ['Laad 12 maakt het werkgetal meteen 0. Spring als nul springt dan direct naar plek 9, en daar staat nog 0. Nul keer 7 is 0: de lus gaat geen enkele keer rond.', 'Load 12 makes the working number 0 straight away. Jump if zero then jumps right to place 9, which still holds 0. Zero times 7 is 0: the loop does not go round even once.'],
      set: [{ W: true }, {}, ...program(NUL_KEER(0, 7)), { H: true, W: true }, { H: true }, ...step(10)],
    },
    help: [
      [['Gaat de lus eindeloos door?', 'Does the loop go on forever?'], ['De computer ziet niet dat het werkgetal 0 is. Volg de acht rode draadjes naar de bovenste 74HC32, en kijk of pootje 8 van de onderste 0 wordt als alle rode lampjes van het werkgetal uit zijn.', 'The computer does not see that the working number is 0. Follow the eight red wires to the upper 74HC32, and check whether pin 8 of the lower one becomes 0 when all red lights of the working number are off.']],
      [['Springt hij meteen naar plek 9, ook met 6 op plek 12?', 'Does it jump straight to place 9, even with 6 at place 12?'], ['Kijk of pootje 13 van de onderste 74HC32 aan pootje 8 zit, en pootje 12 aan pootje 6 van de 74HC00. Kijk ook of plek 1 echt 249 is.', 'Check that pin 13 of the lower 74HC32 is connected to pin 8, and pin 12 to pin 6 of the 74HC00. Also check that place 1 really is 249.']],
      [['Werkt Spring als over niet meer?', 'Does Jump if over no longer work?'], ['Het vlaggetje gaat nu via pootje 10 van de 74HC00 op bord 6. Kijk of het gele draadje van pootje 14 van de 74HC161 daar zit, en pootje 11 aan de NEN op bord 4.', 'The flag now goes through pin 10 of the 74HC00 on board 6. Check that the yellow wire from pin 14 of the 74HC161 is there, and pin 11 at the NAND on board 4.']],
      base.help[3],
    ],
    snap: ['Zeven OF-poorten (OR) kijken samen naar alle acht bits van het werkgetal. Staat er nergens een 1, dan is het werkgetal 0: de nul-vlag. Spring als nul is Spring als over met bit 7 aan. Bit 7 kiest welke vraag telt: ging het over de rand, of is het 0? Met Spring als nul telt een lus af tot 0 en springt er dan precies op tijd uit, ook als hij nul keer rond moet.', 'Seven OR gates look together at all eight bits of the working number. If there is no 1 anywhere, the working number is 0: the zero flag. Jump if zero is Jump if over with bit 7 on. Bit 7 chooses which question counts: did it go over the edge, or is it 0? With Jump if zero a loop counts down to 0 and then jumps out at exactly the right time, even when it has to go round zero times.'],
    names: ['register', 'bit', 'programma'],
    deeper: [
      { level: 1, h: ['Waarom niet Spring als over?', 'Why not Jump if over?'], p: ['Het programma voor 6 × 7 uit Jouw programma telt af met Spring als over. Die lus gaat altijd één keer meer rond dan het getal op plek 12: daarom staat daar 6 voor zeven keer. Nul keer kan dus niet: met 0 op plek 12 gaat hij toch één keer rond. Met Spring als nul zet je op plek 12 gewoon hoe vaak het moet, en klopt het ook bij 0.', 'The program for 6 × 7 from Your program counts down with Jump if over. That loop always goes round once more than the number at place 12: that is why it holds 6 for seven times. So zero times is impossible: with 0 at place 12 it still goes round once. With Jump if zero you simply put at place 12 how many times it should go, and it is right for 0 too.'] },
      { level: 1, h: ['Is het gelijk?', 'Is it equal?'], p: ['Wil je weten of het werkgetal 5 is? Doe Min met een plek waar 5 staat. Is het antwoord 0, dan was het 5. Zo vergelijkt elke computer twee getallen.', 'Want to know whether the working number is 5? Do Minus with a place that holds 5. If the answer is 0, it was 5. That is how every computer compares two numbers.'] },
      { level: 2, h: ['De nul-vlag', 'The zero flag'], p: ['Echte processors bewaren de nul-vlag in een vakje, naast de carry-vlag, op het moment dat ze rekenen. Jouw computer kijkt steeds naar het werkgetal zelf. Dat scheelt een vakje en geeft hetzelfde antwoord, omdat alleen Laad, Plus en Min het werkgetal veranderen.', 'Real processors store the zero flag in a box, next to the carry flag, at the moment they calculate. Your computer keeps looking at the working number itself. That saves a box and gives the same answer, because only Load, Plus and Minus change the working number.'] },
      { level: 2, h: ['Een kiezer uit NEN-poorten', 'A chooser from NAND gates'], p: ['Springen mag = NEN(NEN(niet bit 7, vlag), OF(niet bit 7, niet nul)). Met bit 7 op 0 is dat de vlag, met bit 7 op 1 is het nul. Zo maak je een kiezer (multiplexer) zonder 74HC157, met poorten die toch al op je bord zaten.', 'Jump allowed = NAND(NAND(not bit 7, flag), OR(not bit 7, not zero)). With bit 7 at 0 that is the flag, with bit 7 at 1 it is zero. That way you make a chooser (multiplexer) without a 74HC157, from gates that were on your board anyway.'] },
    ],
    challenge: ['Schrijf een programma dat Spring als nul gebruikt om te kijken of plek 14 gelijk is aan plek 15. Laat het 1 tonen als ze gelijk zijn, en 0 als ze verschillen.', 'Write a program that uses Jump if zero to check whether place 14 equals place 15. Make it show 1 when they are equal, and 0 when they differ.'],
    coach: ['Vraag eerst wat er gebeurt als plek 12 met 0 begint, met Spring als over en met Spring als nul. Laat het daarna echt proberen. Vraag ook hoe je met Min en Spring als nul kunt kijken of twee getallen gelijk zijn.', 'Ask first what happens when place 12 starts at 0, with Jump if over and with Jump if zero. Then have it tried for real. Also ask how you could use Minus and Jump if zero to check whether two numbers are equal.'],
    sequence: [
      { W: true }, {}, ...program(NUL_KEER(2, 3)), { H: true, W: true }, { H: true }, ...step(42), { H: true, OFF: true }, { H: true },
    ],
    numbers: base.numbers,
  };
}
