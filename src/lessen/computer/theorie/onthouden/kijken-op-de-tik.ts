import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "kijken-op-de-tik",
  titel: ["Kijken op de tik", "Looking on the tick"],
  sub: ["Het geheugenvakje", "The memory box"],
  icoon: "latch",
  les: "het-geheugenvakje",
  kaarten: [
    {
      kop: ["Kijken op de tik", "Looking on the tick"],
      tekst: ["Een geheugenvakje (D-flipflop) kijkt alleen naar D op het moment van de tik. Zet D aan, druk op Tik en kijk naar Q. Het is als een foto maken: wat er op dat moment staat, leg je vast. Wat er daarna gebeurt, zie je op de foto niet meer. Zo weet je precies van welk moment het bewaarde bit is.", "A memory box (D flip-flop) only looks at D at the moment of the tick. Switch D on, press Tick and watch Q. It is like taking a photo: you capture what is there at that moment. What happens afterwards you no longer see in the photo. So you know exactly which moment the stored bit is from."],
      proef: { t: "dff" }
    },
    {
      kop: ["Daarna maakt D niet uit", "After that D does not matter"],
      tekst: ["Zet je D om zonder tik, dan blijft Q hetzelfde. Pas bij de volgende tik neemt het vakje de nieuwe stand over. Bij S en R was dat anders: daar deed elke druk meteen iets. Een vakje dat op de tik wacht is veel rustiger, want een draadje dat per ongeluk even wiebelt, verandert het geheugen niet.", "If you flip D without a tick, Q stays the same. Only at the next tick does the box take the new position. With S and R that was different: there every press did something straight away. A box that waits for the tick is much calmer, because a wire that wobbles by accident does not change the memory."]
    },
    {
      kop: ["Acht vakjes, één getal", "Eight boxes, one number"],
      tekst: ["Zet acht vakjes naast elkaar met dezelfde tik. Dan onthouden ze samen een getal tot 255. Zo’n rij heet een register. Die ene tik is belangrijk: zo nemen alle acht het nieuwe getal op hetzelfde moment over. Zou de een eerder zijn dan de ander, dan stond er heel even een getal dat niemand bedoeld had.", "Put eight boxes side by side with the same tick. Together they remember a number up to 255. Such a row is called a register. That one tick is important: it makes all eight take over the new number at the same moment. If one were earlier than another, there would briefly be a number that nobody meant."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap", "Step by step"],
      tekst: ["D staat op 1. Tik: Q wordt 1. Zet D op 0: Q blijft 1. Zet D weer op 1 en daarna op 0, nog steeds zonder tik: Q blijft 1. Pas bij de volgende tik wordt Q 0. Tussen de tikken door mag er met D dus van alles gebeuren. Teken het eens als twee lijntjes onder elkaar, dan zie je dat Q alleen verspringt waar de tik staat.", "D is 1. Tick: Q becomes 1. Set D to 0: Q stays 1. Set D to 1 again and then to 0, still without a tick: Q stays 1. Only on the next tick does Q become 0. So between the ticks all sorts of things may happen to D. Draw it as two lines, one below the other, and you see that Q only changes where the tick is."]
    },
    {
      kop: ["Waarom op de tik?", "Why on the tick?"],
      tekst: ["In een computer wiebelen draadjes even heen en weer voordat ze stil staan. Kijkt elk vakje alleen op de tik, dan maakt dat gewiebel niets uit. Iedereen kijkt tegelijk, als alles klaar is. Het is het fluitje van een gymleraar: iedereen wacht, en dan beweegt de hele groep tegelijk.", "In a computer wires wobble back and forth for a moment before they settle. If every box only looks on the tick, that wobbling does not matter. Everyone looks at the same time, when everything is ready. It is a gym teacher’s whistle: everyone waits, and then the whole group moves at once."]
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
