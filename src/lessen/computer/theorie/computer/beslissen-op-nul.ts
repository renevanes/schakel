import { theorie } from '../../../theorie';

export default theorie({
  slug: "beslissen-op-nul",
  titel: ["Beslissen op nul", "Deciding on zero"],
  sub: ["Spring als nul", "Jump if zero"],
  icoon: "cpu",
  les: "spring-als-nul",
  kaarten: [
    {
      kop: ["Een vraag aan het werkgetal", "A question for the working number"],
      tekst: ["Spring als nul kijkt naar het werkgetal. Is het 0, dan springt de computer naar de plek uit de opdracht. Is het iets anders, dan gaat hij gewoon door met de volgende plek.", "Jump if zero looks at the working number. If it is 0, the computer jumps to the place in the instruction. If it is anything else, it just carries on with the next place."]
    },
    {
      kop: ["Acht bits, één antwoord", "Eight bits, one answer"],
      tekst: ["OF-poorten (OR) kijken twee aan twee of er een 1 in het werkgetal staat. Na drie rondes is er één antwoord over. Is dat 0, dan is het hele getal 0. Dat seintje heet de nul-vlag.", "OR gates check two by two whether there is a 1 in the working number. After three rounds one answer is left. If that is 0, the whole number is 0. That signal is called the zero flag."]
    },
    {
      kop: ["Een lus die op tijd stopt", "A loop that stops in time"],
      tekst: ["Tel een teller af en spring uit de lus zodra hij 0 is: zo werkt bijna elke lus in een computer. Ook nul keer rond klopt dan.", "Count a counter down and jump out of the loop as soon as it is 0: almost every loop in a computer works like that. Going round zero times is right too."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 0000 0100", "Step by step: 0000 0100"],
      tekst: ["Ronde 1: OF van elk paar geeft 0, 0, 1 en 0. Ronde 2: 0 en 1. Ronde 3: 1. Er staat dus een 1 in het getal. Het is niet 0 en de computer springt niet.", "Round 1: OR of each pair gives 0, 0, 1 and 0. Round 2: 0 and 1. Round 3: 1. So there is a 1 in the number. It is not 0 and the computer does not jump."]
    },
    {
      kop: ["Tel af tot nul", "Count down to zero"],
      tekst: ["Een lus die 3 keer moet: zet 3 klaar. Spring als nul naar het eind. Doe het werk, haal 1 af, spring terug. Bij 3, 2 en 1 werkt hij, bij 0 springt hij eruit.", "A loop that must run 3 times: get 3 ready. Jump if zero to the end. Do the work, take off 1, jump back. At 3, 2 and 1 it works, at 0 it jumps out."]
    }
  ],
  vragen: [
    {
      q: ["Het werkgetal is 0. Wat doet Spring als nul naar plek 9?", "The working number is 0. What does Jump if zero to place 9 do?"],
      opts: [
        ["Hij springt naar plek 9", "It jumps to place 9"],
        ["Hij gaat door met de volgende plek", "It carries on with the next place"],
        ["Hij stopt", "It stops"],
        ["Hij springt naar plek 0, ongeacht het gekozen adres", "It jumps to place 0 regardless of the chosen address"]
      ],
      a: 0,
      why: ["Bij 0 springt hij. Bij elk ander getal gaat hij gewoon door.", "At 0 it jumps. At any other number it just carries on."]
    },
    {
      q: ["Hoe ziet de computer dat het werkgetal 0 is?", "How does the computer see that the working number is 0?"],
      opts: [
        ["De OF-poorten vinden nergens een 1", "The OR gates find no 1 anywhere"],
        ["Het vlaggetje Over gaat aan", "The Over flag goes on"],
        ["Het werkgetal wordt rood", "The working number turns red"],
        ["Het leest of het adres van het geheugen op 0 staat", "It checks whether the memory address is set to 0"]
      ],
      a: 0,
      why: ["Alleen als alle acht bits 0 zijn, komt er uit de OF-poorten een 0.", "Only when all eight bits are 0 does a 0 come out of the OR gates."]
    },
    {
      q: ["Welk getal is de opdracht Spring als nul naar plek 9?", "Which number is the instruction Jump if zero to place 9?"],
      opts: [
        ["249", "249"],
        ["121", "121"],
        ["9", "9"],
        ["240", "240"]
      ],
      a: 0,
      why: ["Spring als nul is opdracht 15: 15 × 16 + 9 = 249. 121 is Spring als over naar plek 9.", "Jump if zero is instruction 15: 15 × 16 + 9 = 249. 121 is Jump if over to place 9."]
    }
  ],
  kern: [
    ["Spring als nul springt als het werkgetal 0 is.", "Jump if zero jumps when the working number is 0."],
    ["OF-poorten (OR) kijken samen of er ergens een 1 in het werkgetal staat.", "OR gates check together whether there is a 1 anywhere in the working number."],
    ["Zo stopt een lus precies op tijd, ook als hij nul keer rond moet.", "That way a loop stops exactly on time, even if it must run zero times."]
  ]
});
