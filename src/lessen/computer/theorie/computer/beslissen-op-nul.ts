import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "beslissen-op-nul",
  titel: ["Beslissen op nul", "Deciding on zero"],
  sub: ["Spring als nul", "Jump if zero"],
  icoon: "cpu",
  les: "spring-als-nul",
  kaarten: [
    {
      kop: ["Een vraag aan het werkgetal", "A question for the working number"],
      tekst: ["Spring als nul kijkt naar het werkgetal. Is het 0, dan springt de computer naar de plek uit de opdracht. Is het iets anders, dan gaat hij gewoon door met de volgende plek. Eén vraag met twee wegen dus, net als bij een splitsing met een bordje. De computer hoeft nooit te twijfelen, want een getal is nul of het is het niet.", "Jump if zero looks at the working number. If it is 0, the computer jumps to the place in the instruction. If it is anything else, it just carries on with the next place. So one question with two ways to go, just like a fork in the road with a sign. The computer never has to doubt, because a number is zero or it is not."]
    },
    {
      kop: ["Acht bits, één antwoord", "Eight bits, one answer"],
      tekst: ["OF-poorten (OR) kijken twee aan twee of er een 1 in het werkgetal staat. Na drie rondes is er één antwoord over. Is dat 0, dan is het hele getal 0. Dat seintje heet de nul-vlag. Het lijkt op een zaal vol mensen: je vraagt per rij of er nog iemand zit, en daarna alleen nog aan de rijen samen. Zo ben je snel klaar, ook bij een grote zaal.", "OR gates check two by two whether there is a 1 in the working number. After three rounds one answer is left. If that is 0, the whole number is 0. That signal is called the zero flag. It is like a hall full of people: you ask each row whether anyone is still seated, and then only the rows together. That way you are done quickly, even in a big hall."]
    },
    {
      kop: ["Een lus die op tijd stopt", "A loop that stops in time"],
      tekst: ["Tel een teller af en spring uit de lus zodra hij 0 is: zo werkt bijna elke lus in een computer. Ook nul keer rond klopt dan. Zet je die vraag vooraan, dan kijkt de computer eerst en doet hij daarna pas iets. Met de vraag achteraan had hij altijd minstens één rondje gedaan, ook als dat niet de bedoeling was.", "Count a counter down and jump out of the loop as soon as it is 0: almost every loop in a computer works like that. Going round zero times is right too. If you put that question at the front, the computer looks first and only then does something. With the question at the end it would always do at least one round, even when that was not intended."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 0000 0100", "Step by step: 0000 0100"],
      tekst: ["Ronde 1: OF van elk paar geeft 0, 0, 1 en 0. Ronde 2: 0 en 1. Ronde 3: 1. Er staat dus een 1 in het getal. Het is niet 0 en de computer springt niet. Probeer het ook met 0000 0000: dan geeft elke ronde alleen maar nullen, en springt de computer wel. Welk van de acht lampjes brandt, maakt voor het antwoord niets uit.", "Round 1: OR of each pair gives 0, 0, 1 and 0. Round 2: 0 and 1. Round 3: 1. So there is a 1 in the number. It is not 0 and the computer does not jump. Try it with 0000 0000 too: then every round gives only zeros, and the computer does jump. Which of the eight lights is on makes no difference to the answer."]
    },
    {
      kop: ["Tel af tot nul", "Count down to zero"],
      tekst: ["Een lus die 3 keer moet: zet 3 klaar. Spring als nul naar het eind. Doe het werk, haal 1 af, spring terug. Bij 3, 2 en 1 werkt hij, bij 0 springt hij eruit. Zo tel je zelf ook af als je drie potten verft: elke keer streep je er één weg, en als het lijstje leeg is, stop je. Vergeet je het afstrepen, dan blijf je eeuwig bezig.", "A loop that must run 3 times: get 3 ready. Jump if zero to the end. Do the work, take off 1, jump back. At 3, 2 and 1 it works, at 0 it jumps out. You count down like that yourself when you paint three pots: each time you cross one off, and when the list is empty, you stop. If you forget to cross off, you go on forever."]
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
