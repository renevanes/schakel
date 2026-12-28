import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "hele-opteller",
  titel: ["De één die meereist", "The one that travels along"],
  sub: ["Drie bits optellen", "Adding three bits"],
  icoon: "plus",
  les: "drie-ingangen",
  kaarten: [
    {
      kop: ["Drie bits in één kolom", "Three bits in one column"],
      tekst: ["Bij optellen onder elkaar onthoud je soms een 1. Die tel je in de volgende kolom mee. Dan tel je daar drie bits op: A, B en de 1 die meereist. Het hoogste wat eruit kan komen is 1 + 1 + 1 = 3, en dat past in twee bits. Er blijft dus altijd hooguit één 1 over om door te geven, hoe lang de getallen ook zijn. Daarom werkt het voor elke kolom hetzelfde.", "When you add numbers on paper, you sometimes carry a 1. You count it in the next column. There you add three bits: A, B and the 1 that travels along. The most that can come out is 1 + 1 + 1 = 3, and that fits in two bits. So there is always at most one 1 left to pass on, however long the numbers are. That is why it works the same for every column."]
    },
    {
      kop: ["Onder elkaar", "On paper"],
      tekst: ["Kies A en B. Kijk boven elke kolom welke 1 er meereist. Neem bijvoorbeeld 3 en 1: rechts ontstaat een 1 die een kolom opschuift, en daar meteen weer een nieuwe maakt. Neem je 1 en 2, dan reist er niets mee en is het zo klaar. De kleine enen bovenaan schreef je vroeger ook op, als je op papier twee grote getallen optelde.", "Choose A and B. Look above each column to see which 1 travels along. Take 3 and 1, for example: on the right a 1 arises that moves up a column, and immediately makes a new one there. With 1 and 2 nothing travels along and it is done at once. You also used to write those little ones at the top when you added two large numbers on paper."],
      proef: { t: "columns" },
      opdracht: ["Laat in drie kolommen achter elkaar een 1 meereizen.", "Make a 1 travel along in three columns in a row."]
    },
    {
      kop: ["Een hele opteller", "A full adder"],
      tekst: ["Een opteller met drie ingangen heet een hele opteller (full adder). Zet je er vier naast elkaar, dan tel je getallen tot 15 op. Elke opteller geeft zijn overgebleven 1 aan de buurman links. Die moet dus even wachten tot de rechter klaar is, zoals een nieuwtje dat door een rij mensen gaat. Bij vier merk je daar niets van.", "An adder with three inputs is called a full adder. Put four side by side and you can add numbers up to 15. Each adder gives its leftover 1 to the neighbour on the left. So that one has to wait a moment until the right one is finished, like news passing along a line of people. With four you notice nothing of it."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 1 + 1 + 1", "Step by step: 1 + 1 + 1"],
      tekst: ["In een kolom staan A 1, B 1 en een 1 die meereist. Samen is dat drie: in lampjestaal 11. Je schrijft 1 in deze kolom en geeft 1 door naar links. Controleer het maar: 11 is 2 + 1, en dat is 3. Dit is het drukste geval dat kan voorkomen, dus als het hier goed gaat, gaat het overal goed.", "A column holds A 1, B 1 and a 1 that travels along. Together that is three: in light language 11. You write 1 in this column and pass 1 on to the left. Just check it: 11 is 2 + 1, and that is 3. This is the busiest case that can occur, so if it goes right here, it goes right everywhere."]
    },
    {
      kop: ["Gemaakt van twee halve", "Made of two halves"],
      tekst: ["Een hele opteller is twee halve optellers achter elkaar. De eerste telt A en B op, de tweede de 1 die meereist. Geeft één van beide iets door, dan regelt een OF-poort de 1 naar links. Allebei tegelijk iets doorgeven kan niet, dus die ene poort is genoeg.", "A full adder is two half adders in a row. The first adds A and B, the second the 1 that travels along. If either carries, an OR gate sends the 1 to the left. They can never both pass something on at once, so that one gate is enough."]
    }
  ],
  vragen: [
    {
      q: ["Wat is 1 + 1 + 1 in lampjestaal?", "What is 1 + 1 + 1 in the language of lights?"],
      opts: [
        ["11", "11"],
        ["10", "10"],
        ["111", "111"],
        ["01", "01"]
      ],
      a: 0,
      why: ["3 is 2 + 1. In lampjestaal is dat 11.", "3 is 2 + 1. In the language of lights that is 11."]
    },
    {
      q: ["Waarom heeft deze opteller een derde ingang?", "Why does this adder have a third input?"],
      opts: [
        ["Voor de 1 uit de vorige kolom", "For the 1 from the previous column"],
        ["Voor de voeding", "For the power"],
        ["Voor een extra lampje", "For an extra light"],
        ["Voor de 1 die de huidige kolom naar links uitstuurt", "For the 1 the current column sends to the left"]
      ],
      a: 0,
      why: ["De derde ingang telt de 1 mee die uit de kolom ernaast komt.", "The third input counts the 1 that comes from the column next to it."]
    },
    {
      q: ["Hoeveel hele optellers heb je nodig voor getallen tot 15?", "How many full adders do you need for numbers up to 15?"],
      opts: [
        ["4", "4"],
        ["2", "2"],
        ["15", "15"],
        ["8", "8"]
      ],
      a: 0,
      why: ["Eén per bit. Met vier bits kom je tot 15.", "One per bit. With four bits you get to 15."]
    }
  ],
  kern: [
    ["Een hele opteller (full adder) telt drie bits op: A, B en de 1 die meereist.", "A full adder adds three bits: A, B and the 1 that travels along."],
    ["Hij bestaat uit twee halve optellers achter elkaar.", "It consists of two half adders one after the other."],
    ["Vier naast elkaar tellen getallen tot 15 op.", "Four side by side add numbers up to 15."]
  ]
});
