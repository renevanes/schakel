import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "het-rekenhart-van-de-computer",
  titel: ["Het rekenhart van de computer", "The calculating heart of the computer"],
  sub: ["Plus en Min", "Plus and Minus"],
  icoon: "alu",
  les: "rekenen-uit-het-geheugen",
  kaarten: [
    {
      kop: ["Werkgetal en geheugen", "Working number and memory"],
      tekst: ["Bij Plus rekent de computer: werkgetal plus het getal van een plek. De uitkomst gaat terug in het werkgetal. Het oude werkgetal ben je dan kwijt, want er is maar één plek voor. Doe je drie keer Plus achter elkaar, dan staat aan het eind dus de som van alles bij elkaar, zoals op een kassabon.", "At Plus the computer calculates: working number plus the number from a place. The result goes back into the working number. The old working number is then gone, because there is only one place for it. If you do Plus three times in a row, the sum of everything is there at the end, just as on a till receipt."]
    },
    {
      kop: ["Min is omgekeerd plus", "Minus is flipped plus"],
      tekst: ["Voor Min draaien poortwachters elk bit van het getal om en komt er 1 bij. Dan geeft optellen precies het verschil. Zo is er maar één opteller nodig voor twee opdrachten. Dat scheelt onderdelen, en het gaat net zo snel. Een echte processor doet precies hetzelfde, alleen met veel meer bits tegelijk.", "For Minus gatekeepers flip every bit of the number and add 1. Then adding gives exactly the difference. So only one adder is needed for two instructions. That saves parts, and it is just as fast. A real processor does exactly the same, only with many more bits at once."]
    },
    {
      kop: ["Een kiezer voor het werkgetal", "A chooser for the working number"],
      tekst: ["Bij Laad neemt het werkgetal de bus over, bij Plus en Min de som. Een kiezer laat het juiste getal door. Dat kiest het bit van de opdracht dat 32 waard is: Plus en Min hebben het, Laad niet. Zonder die kiezer zouden twee blokjes tegelijk hun getal op dezelfde draadjes zetten.", "At Load the working number takes over the bus, at Plus and Minus the sum. A chooser lets the right number through. The bit of the instruction worth 32 decides: Plus and Minus have it, Load does not. Without that chooser two blocks would put their number on the same wires at the same time."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 9 − 4", "Step by step: 9 − 4"],
      tekst: ["4 is 0000 0100. Omdraaien geeft 1111 1011, plus 1 geeft 1111 1100. Optellen bij 9 geeft 1 0000 0101. De negende 1 valt weg en er blijft 5 over. Klopt het? Tel terug: 5 + 4 is weer 9. Die weggevallen 1 is geen fout, maar hoort bij de truc: hij vertelt zelfs dat het paste en dat er niets geleend hoefde te worden.", "4 is 0000 0100. Flipping gives 1111 1011, plus 1 gives 1111 1100. Adding to 9 gives 1 0000 0101. The ninth 1 falls off and 5 remains. Is it right? Count back: 5 + 4 is 9 again. That dropped 1 is no mistake but part of the trick: it even tells you that it fitted and that nothing had to be borrowed."]
    },
    {
      kop: ["Het bit van 32", "The bit worth 32"],
      tekst: ["Laad is 16, Plus 32 en Min 48. In lampjes is de linker helft 0001, 0010 en 0011. Het lampje van 32 brandt bij Plus en Min, en niet bij Laad. De nummers zijn dus niet zomaar gekozen: wie ze bedacht, heeft ervoor gezorgd dat één lampje al genoeg vertelt. Zo zijn er minder draadjes en minder poorten nodig om te kiezen.", "Load is 16, Add 32 and Subtract 48. In lights the left half is 0001, 0010 and 0011. The light worth 32 is on for Add and Subtract, and not for Load. So the numbers were not chosen just like that: whoever devised them made sure that one light already tells enough. That way fewer wires and fewer gates are needed to choose."]
    }
  ],
  vragen: [
    {
      q: ["Het werkgetal is 30 en op plek 9 staat 12. Wat doet Plus plek 9?", "The working number is 30 and place 9 holds 12. What does Plus place 9 do?"],
      opts: [
        ["Werkgetal wordt 42", "Working number becomes 42"],
        ["Werkgetal wordt 12", "Working number becomes 12"],
        ["Plek 9 wordt 42", "Place 9 becomes 42"],
        ["Werkgetal wordt 39, omdat 9 het adres is", "Working value becomes 39 because 9 is the address"]
      ],
      a: 0,
      why: ["30 + 12 = 42, en dat gaat terug in het werkgetal.", "30 + 12 = 42, and that goes back into the working number."]
    },
    {
      q: ["Welk getal is de opdracht Min plek 9?", "Which number is the instruction Minus place 9?"],
      opts: [
        ["57", "57"],
        ["39", "39"],
        ["93", "93"],
        ["48", "48"]
      ],
      a: 0,
      why: ["Min is nummer 3: 16 × 3 + 9 = 57.", "Minus is number 3: 16 × 3 + 9 = 57."]
    },
    {
      q: ["Het werkgetal is 200 en je telt 100 op. Wat gebeurt er?", "The working number is 200 and you add 100. What happens?"],
      opts: [
        ["Werkgetal wordt 44 en Over brandt", "Working number becomes 44 and Over lights up"],
        ["Werkgetal wordt 300", "Working number becomes 300"],
        ["Er gebeurt niets", "Nothing happens"],
        ["Werkgetal wordt 44 zonder Over-signaal", "Working value becomes 44 with no Overflow signal"]
      ],
      a: 0,
      why: ["300 past niet in acht lampjes: 300 − 256 = 44, en Over brandt.", "300 does not fit in eight lights: 300 − 256 = 44, and Over lights up."]
    }
  ],
  kern: [
    ["Plus rekent werkgetal plus het getal van een plek; de uitkomst gaat terug in het werkgetal.", "Plus calculates working number plus the number from a place; the result goes back into the working number."],
    ["Min is omgekeerd plus: bits omdraaien en 1 erbij.", "Minus is inverted plus: flip the bits and add 1."],
    ["Een kiezer bepaalt of het werkgetal de bus of de som overneemt.", "A selector decides whether the working number takes the bus or the sum."]
  ]
});
