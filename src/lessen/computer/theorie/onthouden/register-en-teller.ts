import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "register-en-teller",
  titel: ["Register en teller", "Register and counter"],
  sub: ["Een getal vasthouden en tellen", "Holding a number and counting"],
  icoon: "register",
  les: "de-teller",
  kaarten: [
    {
      kop: ["Kijken op de tik", "Looking on the tick"],
      tekst: ["Dit vakje (D-flipflop) kijkt alleen naar D op het moment van de tik. Daarna mag D veranderen. De tik is het fototoestel, en D staat voor de lens. Druk je af, dan ligt het beeld vast. Daardoor kun je D rustig klaarzetten voor de volgende keer, terwijl het oude antwoord gewoon te zien blijft.", "This box (D flip-flop) only looks at D at the moment of the tick. After that, D may change. The tick is the camera, and D stands in front of the lens. When you press, the picture is fixed. So you can calmly set D ready for the next time, while the old answer simply stays visible."],
      proef: { t: "dff" },
      opdracht: ["Bewaar een 1 en zet D daarna op 0.", "Store a 1 and then set D to 0."]
    },
    {
      kop: ["Een register", "A register"],
      tekst: ["Vier vakjes naast elkaar met dezelfde tik bewaren een heel getal. Zo’n rij heet een register. Met vier vakjes onthoud je een getal van 0 tot en met 15. Een processor heeft er maar een paar, maar die zijn wel het snelst van alles: wat hij nu nodig heeft, houdt hij daar bij de hand, zoals een timmerman spijkers in zijn schort.", "Four boxes side by side with the same tick store a whole number. A row like that is called a register. With four boxes you remember a number from 0 to 15. A processor has only a few, but they are the fastest of all: what it needs now it keeps to hand there, like a carpenter with nails in an apron."]
    },
    {
      kop: ["De teller", "The counter"],
      tekst: ["Een teller telt bij elke tik er één bij. Een computer houdt zo bij bij welke stap van zijn programma hij is. Van binnen is het een register met een opteller erachter: het neemt steeds zijn eigen getal plus één over. Het telpoortje bij de ingang van een museum werkt net zo, alleen geven daar de bezoekers de tik.", "A counter adds one at every tick. That is how a computer keeps track of which step of its program it is on. Inside it is a register with an adder behind it: it keeps taking over its own number plus one. The counting gate at a museum entrance works in the same way, only there the visitors give the tick."],
      proef: { t: "counter" }
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: van 7 naar 8", "Step by step: from 7 to 8"],
      tekst: ["De teller staat op 0111: dat is 7. Bij de volgende tik wordt het 1000: 8. Drie lampjes gaan uit en één gaat aan, allemaal op hetzelfde moment, omdat ze dezelfde tik volgen. Zouden ze één voor één omklappen, dan zag je heel even getallen die er niet horen, zoals 6 of 4. Op een kilometerteller van 0999 naar 1000 zie je hetzelfde: alles verspringt.", "The counter shows 0111: that is 7. On the next tick it becomes 1000: 8. Three lights go off and one goes on, all at the same moment, because they follow the same tick. If they flipped one by one, you would briefly see numbers that do not belong there, such as 6 or 4. On a mileage counter going from 0999 to 1000 you see the same: everything changes."]
    },
    {
      kop: ["Een teller als klok", "A counter as a clock"],
      tekst: ["Een teller die elke seconde één optelt, is een stopwatch. Laat hem na 59 weer bij 0 beginnen en geef dan een tik aan een tweede teller. Die telt de minuten. De minuten tikken op hun beurt de uren aan, en zo krijg je met drie tellers een hele klok. In een digitaal horloge zit precies dat.", "A counter that adds one every second is a stopwatch. Let it start at 0 again after 59 and then give a tick to a second counter. That one counts the minutes. The minutes in turn tick the hours, and so three counters give you a whole clock. That is exactly what is in a digital watch."]
    }
  ],
  vragen: [
    {
      q: ["Wanneer kijkt een D-flipflop naar D?", "When does a D flip-flop look at D?"],
      opts: [
        ["Op het moment van de tik", "At the moment of the tick"],
        ["Altijd", "Always"],
        ["Nooit", "Never"],
        ["Elke keer dat D verandert, ook zonder tik", "Whenever D changes, even without a tick"]
      ],
      a: 0,
      why: ["Alleen op de tik. Daarna houdt hij vast.", "Only on the tick. After that it holds on."]
    },
    {
      q: ["Wat is een register?", "What is a register?"],
      opts: [
        ["Een rij vakjes die samen een getal bewaren", "A row of boxes that store a number together"],
        ["Een lijst opdrachten", "A list of instructions"],
        ["Een soort lampje", "A kind of light"],
        ["Een schakelaar die de volgende opdracht uitvoert", "A switch that runs the next instruction"]
      ],
      a: 0,
      why: ["Vier vakjes met dezelfde tik: één getal.", "Four boxes with the same tick: one number."]
    },
    {
      q: ["De teller staat op 0111. Wat staat er na de tik?", "The counter shows 0111. What does it show after the tick?"],
      opts: [
        ["1000", "1000"],
        ["0110", "0110"],
        ["1111", "1111"],
        ["0000", "0000"]
      ],
      a: 0,
      why: ["7 + 1 = 8.", "7 + 1 = 8."]
    }
  ],
  kern: [
    ["Een D-flipflop kijkt alleen naar D op het moment van de tik.", "A D flip-flop only looks at D at the moment of the tick."],
    ["Vier vakjes met dezelfde tik bewaren een getal: een register.", "Four cells with the same tick store a number: a register."],
    ["Een teller telt bij elke tik één op en houdt zo bij welke programmastap aan de beurt is.", "A counter adds one at each tick and so keeps track of which program step is next."]
  ]
});
