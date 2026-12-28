import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "keer-zonder-keer",
  titel: ["Keer zonder keer", "Times without times"],
  sub: ["Jouw programma", "Your program"],
  icoon: "cpu",
  les: "jouw-programma",
  kaarten: [
    {
      kop: ["Een klok", "A clock"],
      tekst: ["De tikker geeft de maat. Bij elke tik zet de computer één stap: halen of doen. Zo loopt hij vanzelf door je programma. Zet je de tikker langzaam, dan kun je elke stap volgen met je ogen. Zet je hem snel, dan zie je alleen nog het antwoord verschijnen. Het programma en de uitkomst blijven hetzelfde, alleen het tempo verandert.", "The ticker gives the beat. At every tick the computer takes one step: fetch or do. That way it runs through your program by itself. If you set the ticker slow, you can follow every step with your eyes. If you set it fast, you only see the answer appear. The program and the result stay the same, only the pace changes."]
    },
    {
      kop: ["Keer met een lus", "Times with a loop"],
      tekst: ["Je computer kan niet keer rekenen. Maar 6 × 7 is zeven keer 6 erbij. Een lus doet dat, en een teller op een plek in het geheugen telt af. Draai je het om, dan doe je zes keer 7 erbij: een ronde minder, en hetzelfde antwoord. Zo kan een slimme keuze een programma sneller maken, zonder dat de computer verandert.", "Your computer cannot multiply. But 6 × 7 is adding 6 seven times. A loop does that, and a counter at a place in the memory counts down. Turn it round, and you add 7 six times: one round less, and the same answer. That is how a clever choice can make a program faster, without the computer changing."]
    },
    {
      kop: ["Software", "Software"],
      tekst: ["Met acht simpele opdrachten kun je veel meer maken dan die acht. Dat is software: slimme volgordes van simpele opdrachten. Met 26 letters schrijf je ook elk boek dat er bestaat. Niet het aantal bouwstenen bepaalt wat er kan, maar wat je ermee durft te bedenken. Alleen duurt het met simpele opdrachten soms wat langer.", "With eight simple instructions you can make much more than those eight. That is software: clever orders of simple instructions. With 26 letters you also write every book there is. It is not the number of building blocks that decides what is possible, but what you can think up with them. It just sometimes takes longer with simple instructions."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 6 × 3", "Step by step: 6 × 3"],
      tekst: ["De som is 0, de teller 3. Elke ronde: som plus 6 en teller min 1. Na ronde 1: 6 en 2. Na ronde 2: 12 en 1. Na ronde 3: 18 en 0. Klaar: 18. Controleer het met gewoon optellen: 6 + 6 + 6 is ook 18. Bij 6 × 0 staat de teller meteen op nul, en dan hoort de lus dus helemaal niet te draaien.", "The sum is 0, the counter 3. Every round: sum plus 6 and counter minus 1. After round 1: 6 and 2. After round 2: 12 and 1. After round 3: 18 and 0. Done: 18. Check it with ordinary adding: 6 + 6 + 6 is 18 too. With 6 × 0 the counter is at zero straight away, so then the loop should not run at all."]
    },
    {
      kop: ["Software in je telefoon", "Software in your phone"],
      tekst: ["Een app op je telefoon bestaat ook uit simpele opdrachten: laden, rekenen, vergelijken, springen en bewaren. Alleen zijn het er miljoenen, en een vertaalprogramma maakte ze uit een taal die mensen kunnen lezen. Zo hoeft niemand die miljoenen stapjes zelf op te schrijven, net zomin als een architect elke baksteen tekent.", "An app on your phone also consists of simple instructions: load, calculate, compare, jump and save. Only there are millions of them, and a translating program made them from a language people can read. So nobody has to write down those millions of steps, any more than an architect draws every brick."]
    }
  ],
  vragen: [
    {
      q: ["Hoe rekent jouw computer 6 × 7?", "How does your computer calculate 6 × 7?"],
      opts: [
        ["Zeven keer 6 erbij", "Adding 6 seven times"],
        ["Met een keer-blokje", "With a multiply block"],
        ["Dat kan hij niet", "It cannot"],
        ["Hij telt 6 en 7 één keer op", "It adds 6 and 7 once"]
      ],
      a: 0,
      why: ["Met een lus: steeds 6 erbij en een teller die aftelt.", "With a loop: 6 more each time and a counter that counts down."]
    },
    {
      q: ["Hoeveel tikken kost één opdracht?", "How many ticks does one instruction take?"],
      opts: [
        ["2", "2"],
        ["1", "1"],
        ["7", "7"],
        ["3", "3"]
      ],
      a: 0,
      why: ["Eén om te halen, één om te doen.", "One to fetch, one to do."]
    },
    {
      q: ["Waarom bewaart het programma het tussenantwoord op een plek?", "Why does the program keep the answer so far at a place?"],
      opts: [
        ["Er is maar één werkgetal, en dat heeft de teller ook nodig", "There is only one working number, and the counter needs it too"],
        ["Zo kost het rekenen de computer minder stroom", "That way the sums cost the computer less power"],
        ["Dat hoeft niet, het werkgetal onthoudt alles al", "It does not need to, the working number remembers it all"],
        ["Omdat optellen alleen op één vast adres mag", "Because addition is allowed only at one fixed address"]
      ],
      a: 0,
      why: ["Het werkgetal wordt ook gebruikt om de teller af te tellen. Daarom gaat het antwoord even naar een eigen plek in het geheugen (in de les is dat plek 13).", "The working number is also used to count the counter down. That is why the answer goes to a place of its own in the memory for a while (in the lesson that is place 13)."]
    }
  ],
  kern: [
    ["Met een lus kun je keer rekenen zonder keer-opdracht.", "With a loop you can multiply without a multiply instruction."],
    ["Software is een slimme volgorde van simpele opdrachten.", "Software is a clever sequence of simple instructions."],
    ["Ook apps bestaan uit laden, rekenen, vergelijken, springen en bewaren, alleen miljoenen keren.", "Apps too consist of loading, calculating, comparing, jumping and storing, only millions of times."]
  ]
});
