import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "meer-poorten",
  titel: ["OF, NIET en NOF", "OR, NOT and NOR"],
  sub: ["De hele familie", "The whole family"],
  icoon: "gates",
  les: "de-traplamp",
  spel: "poortdetective",
  kaarten: [
    {
      kop: ["OF: één is genoeg", "OR: one is enough"],
      tekst: ["De OF-poort (OR) geeft 1 als A of B 1 is, of allebei. Alleen 0 en 0 geeft 0. Het is een soepele poortwachter: één ja en je mag door. Een deurbel met twee knoppen werkt zo, en het lampje in een auto ook: dat gaat aan als de linker- of de rechterdeur opengaat. Hoe meer ingangen, hoe vaker hij ja zegt.", "The OR gate gives 1 when A or B is 1, or both. Only 0 and 0 gives 0. It is an easy-going gatekeeper: one yes and you may pass. A doorbell with two buttons works like that, and so does the light in a car: it comes on if the left or the right door opens. The more inputs, the more often it says yes."],
      proef: { t: "gate", g: "OR" }
    },
    {
      kop: ["NIET: de omkeerder", "NOT: the inverter"],
      tekst: ["De NIET-poort (NOT) heeft maar één ingang en draait die om. Gaat er 1 in, dan komt er 0 uit. Een nachtlampje heeft hem nodig: licht buiten moet lamp uit worden. Zet er een voor een andere poort, dan reageert die ineens op loslaten in plaats van drukken. Klein, maar zonder hem kun je veel schakelingen niet maken.", "The NOT gate has just one input and flips it. Put 1 in and 0 comes out. A night light needs it: light outside must become lamp off. Put one in front of another gate, and that suddenly responds to letting go instead of pressing. It is small, but without it there are many circuits you cannot make."],
      proef: { t: "gate", g: "NOT" }
    },
    {
      kop: ["Met een rondje erbij", "With a circle added"],
      tekst: ["NEN (NAND) is EN, maar omgekeerd. NOF (NOR) is OF, maar omgekeerd. Kies een poort en probeer hem uit. Dat rondje zie je ook in de tekening, aan de uitgang van het symbool. Ken je EN en OF, dan hoef je er dus niets nieuws voor te leren: neem het antwoord en draai het om. Van elke 0 maak je een 1, en van elke 1 een 0.", "NAND is AND, but flipped. NOR is OR, but flipped. Pick a gate and try it out. You see that circle in the drawing too, at the output of the symbol. So if you know AND and OR, you have nothing new to learn: take the answer and turn it round. Every 0 becomes a 1, and every 1 becomes a 0."],
      proef: { t: "gates" }
    },
    {
      kop: ["Eén poort voor alles", "One gate for everything"],
      tekst: ["Met alleen NEN-poorten kun je NIET, EN en OF maken. Daarom bestaan veel chips uit duizenden NEN-poorten. Vergelijk het met een doos met maar één soort bouwsteen: je hebt er soms wat meer van nodig, maar je grijpt nooit mis. Voor een fabriek is dat fijn, want één soort heel goed maken is makkelijker dan vijf soorten.", "With only NAND gates you can make NOT, AND and OR. That is why many chips are made of thousands of NAND gates. Compare it with a box with only one kind of building brick: you sometimes need a few more, but you never run out of the right one. For a factory that is nice, because making one kind very well is easier than five kinds."],
      proef: { t: "nand" }
    }
  ],
  voorbeelden: [
    {
      kop: ["NOF stap voor stap", "NOR step by step"],
      tekst: ["NOF (NOR) zegt alleen 1 als A en B allebei 0 zijn. Zodra één van de twee 1 is, zegt hij 0. Het is precies OF met een omkeerder erachter. Hij is dus de poort voor ‘helemaal niets’: geen van de ramen open, niemand in de kamer. Pas dan mag het alarm aan of het licht uit.", "NOR says 1 only if A and B are both 0. As soon as one of the two is 1, it says 0. It is exactly OR with an inverter behind it. So it is the gate for ‘nothing at all’: none of the windows open, nobody in the room. Only then may the alarm go on or the light go off."]
    },
    {
      kop: ["Welke poort kies je?", "Which gate do you choose?"],
      tekst: ["Is minstens één aan genoeg? Neem OF. Moeten ze allebei aan? Neem EN. Moeten ze verschillen? Neem ANDERS. Wil je precies het omgekeerde, neem dan de poort met een rondje: NEN of NOF. Twijfel je, zeg de voorwaarde dan hardop in gewone taal; het woordje dat je gebruikt, is vaak al de naam van de poort.", "Is at least one on enough? Take OR. Must both be on? Take AND. Must they differ? Take XOR. Want exactly the opposite? Take the gate with a little circle: NAND or NOR. If in doubt, say the condition aloud in plain language; the word you use is often already the name of the gate."]
    }
  ],
  vragen: [
    {
      q: ["A blijft 0. B is eerst 1 en dan 0. Wat geeft OF?", "A stays 0. B is 1 first and then 0. What does OR output?"],
      opts: [
        ["1 → 0", "1 → 0"],
        ["0 → 0", "0 → 0"],
        ["0 → 1", "0 → 1"],
        ["1 → 1", "1 → 1"]
      ],
      a: 0,
      why: ["Eén 1 is genoeg voor OF. Als allebei uit staan, geeft OF 0.", "One 1 is enough for OR. When both are off, OR outputs 0."]
    },
    {
      q: ["Een NIET-poort krijgt eerst 1 en daarna 0. Wat komt eruit?", "A NOT gate gets 1 first and then 0. What are its outputs?"],
      opts: [
        ["0 → 1", "0 → 1"],
        ["0 → 0", "0 → 0"],
        ["1 → 0", "1 → 0"],
        ["1 → 1", "1 → 1"]
      ],
      a: 0,
      why: ["NIET keert om: 1 wordt 0. En omgekeerd: 0 wordt 1.", "NOT flips: 1 becomes 0. And the reverse: 0 becomes 1."]
    },
    {
      q: ["A is 1. B is eerst 1 en dan 0. Wat geeft NEN (NAND)?", "A is 1. B is 1 first and then 0. What does NAND output?"],
      opts: [
        ["0 → 1", "0 → 1"],
        ["0 → 0", "0 → 0"],
        ["1 → 0", "1 → 0"],
        ["1 → 1", "1 → 1"]
      ],
      a: 0,
      why: ["EN zou 1 geven. NEN keert dat om: 0. Na het wisselen is EN 0 en NEN juist 1.", "AND would give 1. NAND flips that: 0. After changing B, AND is 0 and NAND is 1."]
    }
  ],
  kern: [
    ["OF (OR): één is genoeg; NIET (NOT): omgekeerd.", "OR: one is enough; NOT: inverted."],
    ["NEN (NAND) en NOF (NOR) zijn EN en OF, maar omgekeerd.", "NAND and NOR are AND and OR, but inverted."],
    ["NOF zegt alleen 1 als beide ingangen 0 zijn.", "NOR only says 1 when both inputs are 0."]
  ]
});
