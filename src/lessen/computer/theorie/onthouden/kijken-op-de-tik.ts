import { theorie } from '../../../theorie';

export default theorie({
  slug: "kijken-op-de-tik",
  titel: ["Kijken op de tik", "Looking on the tick"],
  sub: ["Het geheugenvakje", "The memory box"],
  icoon: "latch",
  les: "het-geheugenvakje",
  kaarten: [
    {
      kop: ["Kijken op de tik", "Looking on the tick"],
      tekst: ["Een geheugenvakje (D-flipflop) kijkt alleen naar D op het moment van de tik. Zet D aan, druk op Tik en kijk naar Q.", "A memory box (D flip-flop) only looks at D at the moment of the tick. Switch D on, press Tick and watch Q."],
      proef: { t: "dff" }
    },
    {
      kop: ["Daarna maakt D niet uit", "After that D does not matter"],
      tekst: ["Zet je D om zonder tik, dan blijft Q hetzelfde. Pas bij de volgende tik neemt het vakje de nieuwe stand over.", "If you flip D without a tick, Q stays the same. Only at the next tick does the box take the new position."]
    },
    {
      kop: ["Acht vakjes, één getal", "Eight boxes, one number"],
      tekst: ["Zet acht vakjes naast elkaar met dezelfde tik. Dan onthouden ze samen een getal tot 255. Zo’n rij heet een register.", "Put eight boxes side by side with the same tick. Together they remember a number up to 255. Such a row is called a register."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap", "Step by step"],
      tekst: ["D staat op 1. Tik: Q wordt 1. Zet D op 0: Q blijft 1. Zet D weer op 1 en daarna op 0, nog steeds zonder tik: Q blijft 1. Pas bij de volgende tik wordt Q 0.", "D is 1. Tick: Q becomes 1. Set D to 0: Q stays 1. Set D to 1 again and then to 0, still without a tick: Q stays 1. Only on the next tick does Q become 0."]
    },
    {
      kop: ["Waarom op de tik?", "Why on the tick?"],
      tekst: ["In een computer wiebelen draadjes even heen en weer voordat ze stil staan. Kijkt elk vakje alleen op de tik, dan maakt dat gewiebel niets uit. Iedereen kijkt tegelijk, als alles klaar is.", "In a computer wires wobble back and forth for a moment before they settle. If every box only looks on the tick, that wobbling does not matter. Everyone looks at the same time, when everything is ready."]
    }
  ],
  vragen: [
    {
      q: ["Wanneer kijkt het geheugenvakje naar D?", "When does the memory box look at D?"],
      opts: [
        ["Alleen op de tik", "Only on the tick"],
        ["De hele tijd", "All the time"],
        ["Nooit", "Never"],
        ["Bij elke nieuwe stand van D, ook zonder tik", "At each new D value, even without a tick"]
      ],
      a: 0,
      why: ["Alleen op de tik. Daarna houdt het vast wat het zag.", "Only on the tick. After that it holds on to what it saw."]
    },
    {
      q: ["Je zet D om, maar je tikt niet. Wat doet Q?", "You flip D, but you do not tick. What does Q do?"],
      opts: [
        ["Q blijft hetzelfde", "Q stays the same"],
        ["Q verandert mee", "Q changes along"],
        ["Q gaat knipperen", "Q starts blinking"],
        ["Q wordt altijd nul tot de volgende tik", "Q always becomes zero until the next tick"]
      ],
      a: 0,
      why: ["Zonder tik kijkt het vakje niet.", "Without a tick the box does not look."]
    },
    {
      q: ["Hoeveel geheugenvakjes heb je nodig voor een getal tot 255?", "How many memory boxes do you need for a number up to 255?"],
      opts: [
        ["8", "8"],
        ["4", "4"],
        ["255", "255"],
        ["16", "16"]
      ],
      a: 0,
      why: ["Acht bits gaan tot 255.", "Eight bits go up to 255."]
    }
  ],
  kern: [
    ["Een geheugenvakje neemt de stand van D alleen over bij de tik.", "A memory cell only takes the state of D at the tick."],
    ["Daarna maakt het niet uit hoe D verandert.", "After that it does not matter how D changes."],
    ["Zo maakt het gewiebel van draadjes vóór de tik niets uit.", "That way wires wobbling before the tick do not matter."]
  ]
});
