import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "halve-opteller",
  titel: ["Optellen met twee poortwachters", "Adding with two gatekeepers"],
  sub: ["De halve opteller", "The half adder"],
  icoon: "plus",
  les: "optellen-met-lampjes",
  kaarten: [
    {
      kop: ["Twee poortwachters", "Two gatekeepers"],
      tekst: ["Tel twee bits op. ANDERS geeft het cijfer van de kolom. EN zegt of er iets te onthouden is. Zet A en B aan en uit en kijk wat er gebeurt. Ze krijgen allebei precies dezelfde twee draadjes, en werken tegelijk. Je hoeft dus niet te wachten tot de ene klaar is: het cijfer en de 1 om te onthouden komen er samen uit.", "Add two bits. XOR gives the digit of the column. AND says whether there is something to carry. Switch A and B on and off and watch what happens. They both get exactly the same two wires, and work at the same time. So you do not have to wait until one is finished: the digit and the 1 to carry come out together."],
      proef: { t: "halfadder" }
    },
    {
      kop: ["1 + 1 = 10", "1 + 1 = 10"],
      tekst: ["In lampjestaal bestaat geen 2. Daarom schrijf je 1 + 1 als 10: een 0, en een 1 die één plek naar links schuift. Het is dus geen tien, maar twee: één van twee en nul van één. Bij gewone getallen gebeurt dat pas na de 9, want dan zijn de cijfers op. In lampjestaal zijn ze na 1 al op.", "In the language of lights there is no 2. So you write 1 + 1 as 10: a 0, and a 1 that moves one place to the left. So it is not ten, but two: one two and no ones. With ordinary numbers that only happens after the 9, because then the digits run out. In the language of lights they run out after 1."]
    },
    {
      kop: ["Waarom half?", "Why half?"],
      tekst: ["Samen heten deze twee poortwachters een halve opteller (half adder). Half, omdat hij nog niet meetelt wat er uit de vorige kolom komt. Dat leer je in Tel drie lampjes op. In de kolom helemaal rechts is dat geen probleem, want daar komt nooit iets binnen. Voor alle andere kolommen heb je er iets bij nodig.", "Together these two gatekeepers are called a half adder. Half, because it does not yet count what comes from the previous column. You learn that in Add three lights. In the column on the far right that is no problem, because nothing ever comes in there. For all the other columns you need something extra."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Alle vier de gevallen", "All four cases"],
      tekst: ["0 + 0: ANDERS 0, EN 0. 0 + 1 en 1 + 0: ANDERS 1, EN 0. 1 + 1: ANDERS 0, EN 1. Samen gelezen: 00, 01, 01 en 10, dus 0, 1, 1 en 2. Meer sommen zijn er niet met twee bits, dus je hebt nu alles gecontroleerd. Bij gewone cijfers zou je honderd sommen moeten nakijken, van 0 + 0 tot 9 + 9.", "0 + 0: XOR 0, AND 0. 0 + 1 and 1 + 0: XOR 1, AND 0. 1 + 1: XOR 0, AND 1. Read together: 00, 01, 01 and 10, so 0, 1, 1 and 2. There are no more sums with two bits, so you have now checked everything. With ordinary digits you would have to check a hundred sums, from 0 + 0 to 9 + 9."]
    },
    {
      kop: ["Op je bord", "On your board"],
      tekst: ["Op je bord komt ANDERS uit het ene blokje en EN uit het andere. Elk blokje heeft vier poortwachters, dus je hebt er nog zes over voor later. Je prikt dus twee draadjes van A en twee van B, naar elk blokje een. Vergeet niet dat elk blokje ook zelf plus en min nodig heeft; dat wordt het vaakst vergeten.", "On your board XOR comes from one block and AND from the other. Each block has four gatekeepers, so you have six left for later. So you plug in two wires from A and two from B, one to each block. Do not forget that each block also needs its own plus and minus; that is what people forget most often."]
    }
  ],
  vragen: [
    {
      q: ["Wat is 1 + 1 in lampjestaal?", "What is 1 + 1 in the language of lights?"],
      opts: [
        ["10", "10"],
        ["2", "2"],
        ["11", "11"],
        ["01", "01"]
      ],
      a: 0,
      why: ["Een 0 in de kolom en een 1 die naar links schuift.", "A 0 in the column and a 1 that moves to the left."]
    },
    {
      q: ["Welke poortwachter zegt of je iets moet onthouden?", "Which gatekeeper says whether you need to carry something?"],
      opts: [
        ["EN", "AND"],
        ["ANDERS", "XOR"],
        ["NIET", "NOT"],
        ["OF (OR)", "OR"]
      ],
      a: 0,
      why: ["Alleen als A en B allebei 1 zijn, schuift er een 1 door. Dat is EN.", "Only when A and B are both 1 does a 1 move on. That is AND."]
    },
    {
      q: ["A is 1 en B is 0. Wat geeft de halve opteller?", "A is 1 and B is 0. What does the half adder give?"],
      opts: [
        ["Cijfer 1, niets onthouden", "Digit 1, nothing to carry"],
        ["Cijfer 0, een 1 onthouden", "Digit 0, carry a 1"],
        ["Cijfer 0, niets onthouden", "Digit 0, nothing to carry"],
        ["Cijfer 1, een 1 onthouden", "Digit 1, carry a 1"]
      ],
      a: 0,
      why: ["1 + 0 = 1. Er schuift niets door.", "1 + 0 = 1. Nothing moves on."]
    }
  ],
  kern: [
    ["ANDERS (XOR) geeft het cijfer van de kolom, EN (AND) geeft wat je onthoudt.", "XOR gives the digit of the column, AND gives what you carry."],
    ["1 + 1 is in lampjestaal 10.", "In light language 1 + 1 is 10."],
    ["Een halve opteller telt nog niet mee wat er uit de vorige kolom komt.", "A half adder does not yet count what comes from the previous column."]
  ]
});
