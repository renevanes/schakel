import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "aftrekken",
  titel: ["Aftrekken met een trucje", "Subtracting with a trick"],
  sub: ["Omkeren en 1 erbij", "Flip and add 1"],
  icoon: "minus",
  les: "plus-en-min",
  kaarten: [
    {
      kop: ["Geen aparte min", "No separate minus"],
      tekst: ["Een computer trekt niet echt af. Hij keert B om, telt er 1 bij en telt dan op. Het antwoord klopt precies. Dat scheelt een heel blok: dezelfde opteller doet twee klussen. Jij doet het soms ook, als je wisselgeld telt: je begint bij het bedrag en telt omhoog tot je bij het briefje bent. Zo krijg je een verschil zonder af te trekken.", "A computer does not really subtract. It flips B, adds 1 and then adds. The answer comes out exactly right. That saves a whole block: the same adder does two jobs. You sometimes do it too when you count change: you start at the amount and count up until you reach the note. That gives you a difference without subtracting."],
      proef: { t: "sub" },
      opdracht: ["Reken 7 − 5 uit.", "Work out 7 − 5."]
    },
    {
      kop: ["Waarom het werkt", "Why it works"],
      tekst: ["Met 4 bits loopt het getal rond na 15, net als een klok na 12. B omkeren plus 1 is precies 16 − B. En 16 valt weer weg. Tel je er 16 − B bij, dan heb je er dus eigenlijk 16 te veel bij gedaan. Maar die 16 heeft een vijfde lampje nodig, en dat is er niet. Zo verdwijnt de fout helemaal vanzelf.", "With 4 bits the number wraps around after 15, like a clock after 12. Flipping B plus 1 is exactly 16 − B. And the 16 drops off again. If you add 16 − B, you have really added 16 too much. But that 16 needs a fifth light, and there is none. So the error disappears entirely by itself."]
    },
    {
      kop: ["Eén draadje kiest", "One wire chooses"],
      tekst: ["Daardoor kan dezelfde opteller ook aftrekken. Eén draadje kiest tussen plus en min. Staat het op 1, dan keren vier ANDERS-poorten het getal B om, en gaat er meteen 1 extra de opteller in. Staat het op 0, dan laten ze B gewoon door. Met één knop maak je van een optelmachine dus een aftrekmachine.", "That way the same adder can also subtract. One wire chooses: plus or minus. If it is at 1, four XOR gates invert the number B, and 1 extra goes into the adder at the same time. If it is at 0, they simply let B through. So one button turns an adding machine into a subtracting one."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 7 − 3", "Step by step: 7 − 3"],
      tekst: ["3 is 0011. Omkeren geeft 1100, plus 1 geeft 1101. Tel op bij 7: 0111 + 1101 = 10100. De vijfde 1 past niet in vier bits en valt weg. Over blijft 0100: 4. Probeer zelf eens 5 − 2: 2 is 0010, omgekeerd 1101, plus 1 is 1110. Tel dat bij 0101 op, en je houdt 0011 over: 3.", "3 is 0011. Flipping gives 1100, plus 1 gives 1101. Add to 7: 0111 + 1101 = 10100. The fifth 1 does not fit in four bits and falls off. What remains is 0100: 4. Try 5 − 2 yourself: 2 is 0010, inverted 1101, plus 1 is 1110. Add that to 0101, and you are left with 0011: 3."]
    },
    {
      kop: ["Net als op de klok", "Just like on a clock"],
      tekst: ["Op een klok is 3 uur terug hetzelfde als 9 uur vooruit, want 3 + 9 = 12. Met vier bits is 3 terug hetzelfde als 13 vooruit, want 3 + 13 = 16. Zo rekenen we op een klok zonder erbij na te denken: van 1 uur drie terug is 10 uur. Een computer doet hetzelfde, alleen met een klok van 16 in plaats van 12.", "On a clock, 3 hours back is the same as 9 hours forward, because 3 + 9 = 12. With four bits, 3 back is the same as 13 forward, because 3 + 13 = 16. That is how we calculate on a clock without thinking: three back from 1 o’clock is 10 o’clock. A computer does the same, only with a clock of 16 instead of 12."]
    }
  ],
  vragen: [
    {
      q: ["Wat doet de computer eerst bij A − B?", "What does the computer do first for A − B?"],
      opts: [
        ["B omkeren", "Flip B"],
        ["A omkeren", "Flip A"],
        ["A en B wisselen", "Swap A and B"],
        ["De uitkomst één plek opschuiven", "Shift the result one place"]
      ],
      a: 0,
      why: ["B wordt omgekeerd en daarna komt er 1 bij.", "B is flipped and then 1 is added."]
    },
    {
      q: ["B is 0101. Wat is B omgekeerd?", "B is 0101. What is B flipped?"],
      opts: [
        ["1010", "1010"],
        ["0101", "0101"],
        ["1111", "1111"],
        ["1011", "1011"]
      ],
      a: 0,
      why: ["Elke 1 wordt 0 en elke 0 wordt 1.", "Every 1 becomes 0 and every 0 becomes 1."]
    },
    {
      q: ["Waarom hoeft er geen aparte aftrekker te zijn?", "Why is no separate subtractor needed?"],
      opts: [
        ["Aftrekken is optellen met een trucje", "Subtracting is adding with a trick"],
        ["Computers trekken nooit af", "Computers never subtract"],
        ["Een chip kan het niet", "A chip cannot do it"],
        ["Aftrekken kan alleen door het getal eerst op het scherm te zetten", "Subtraction only works after displaying the number"]
      ],
      a: 0,
      why: ["Omkeren plus 1, en dan dezelfde opteller gebruiken.", "Flip, add 1, and then use the same adder."]
    }
  ],
  kern: [
    ["Een computer trekt af door B om te keren, er 1 bij te tellen en dan op te tellen.", "A computer subtracts by flipping B, adding 1 and then adding."],
    ["Dat werkt omdat 4 bits na 15 rondlopen, zoals een klok na 12.", "That works because 4 bits wrap around after 15, like a clock after 12."],
    ["Zo kan één opteller ook aftrekken; één draadje kiest tussen plus en min.", "That way one adder can also subtract; one wire chooses between plus and minus."]
  ]
});
