import { theorie } from '../../../theorie';

export default theorie({
  slug: "halve-opteller",
  titel: ["Optellen met twee poortwachters", "Adding with two gatekeepers"],
  sub: ["De halve opteller", "The half adder"],
  icoon: "plus",
  les: "optellen-met-lampjes",
  kaarten: [
    {
      kop: ["Twee poortwachters", "Two gatekeepers"],
      tekst: ["Tel twee bits op. ANDERS geeft het cijfer van de kolom. EN zegt of er iets te onthouden is. Zet A en B aan en uit en kijk wat er gebeurt.", "Add two bits. XOR gives the digit of the column. AND says whether there is something to carry. Switch A and B on and off and watch what happens."],
      proef: { t: "halfadder" }
    },
    {
      kop: ["1 + 1 = 10", "1 + 1 = 10"],
      tekst: ["In lampjestaal bestaat geen 2. Daarom schrijf je 1 + 1 als 10: een 0, en een 1 die één plek naar links schuift.", "In the language of lights there is no 2. So you write 1 + 1 as 10: a 0, and a 1 that moves one place to the left."]
    },
    {
      kop: ["Waarom half?", "Why half?"],
      tekst: ["Samen heten deze twee poortwachters een halve opteller (half adder). Half, omdat hij nog niet meetelt wat er uit de vorige kolom komt. Dat leer je in Tel drie lampjes op.", "Together these two gatekeepers are called a half adder. Half, because it does not yet count what comes from the previous column. You learn that in Add three lights."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Alle vier de gevallen", "All four cases"],
      tekst: ["0 + 0: ANDERS 0, EN 0. 0 + 1 en 1 + 0: ANDERS 1, EN 0. 1 + 1: ANDERS 0, EN 1. Samen gelezen: 00, 01, 01 en 10, dus 0, 1, 1 en 2.", "0 + 0: XOR 0, AND 0. 0 + 1 and 1 + 0: XOR 1, AND 0. 1 + 1: XOR 0, AND 1. Read together: 00, 01, 01 and 10, so 0, 1, 1 and 2."]
    },
    {
      kop: ["Op je bord", "On your board"],
      tekst: ["Op je bord komt ANDERS uit het ene blokje en EN uit het andere. Elk blokje heeft vier poortwachters, dus je hebt er nog zes over voor later.", "On your board XOR comes from one block and AND from the other. Each block has four gatekeepers, so you have six left for later."]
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
