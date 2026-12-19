import { theorie } from '../../../theorie';

export default theorie({
  slug: "register-en-teller",
  titel: ["Register en teller", "Register and counter"],
  sub: ["Een getal vasthouden en tellen", "Holding a number and counting"],
  icoon: "register",
  les: "de-teller",
  kaarten: [
    {
      kop: ["Kijken op de tik", "Looking on the tick"],
      tekst: ["Dit vakje (D-flipflop) kijkt alleen naar D op het moment van de tik. Daarna mag D veranderen.", "This box (D flip-flop) only looks at D at the moment of the tick. After that, D may change."],
      proef: { t: "dff" },
      opdracht: ["Bewaar een 1 en zet D daarna op 0.", "Store a 1 and then set D to 0."]
    },
    {
      kop: ["Een register", "A register"],
      tekst: ["Vier vakjes naast elkaar met dezelfde tik bewaren een heel getal. Zo’n rij heet een register.", "Four boxes side by side with the same tick store a whole number. A row like that is called a register."]
    },
    {
      kop: ["De teller", "The counter"],
      tekst: ["Een teller telt bij elke tik er één bij. Een computer houdt zo bij bij welke stap van zijn programma hij is.", "A counter adds one at every tick. That is how a computer keeps track of which step of its program it is on."],
      proef: { t: "counter" }
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: van 7 naar 8", "Step by step: from 7 to 8"],
      tekst: ["De teller staat op 0111: dat is 7. Bij de volgende tik wordt het 1000: 8. Drie lampjes gaan uit en één gaat aan, allemaal op hetzelfde moment, omdat ze dezelfde tik volgen.", "The counter shows 0111: that is 7. On the next tick it becomes 1000: 8. Three lights go off and one goes on, all at the same moment, because they follow the same tick."]
    },
    {
      kop: ["Een teller als klok", "A counter as a clock"],
      tekst: ["Een teller die elke seconde één optelt, is een stopwatch. Laat hem na 59 weer bij 0 beginnen en geef dan een tik aan een tweede teller. Die telt de minuten.", "A counter that adds one every second is a stopwatch. Let it start at 0 again after 59 and then give a tick to a second counter. That one counts the minutes."]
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
