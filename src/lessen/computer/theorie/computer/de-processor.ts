import { theorie } from '../../../theorie';

export default theorie({
  slug: "de-processor",
  titel: ["De processor", "The processor"],
  sub: ["Ophalen, begrijpen, doen", "Fetch, understand, do"],
  icoon: "cpu",
  les: "de-computer-op-je-scherm",
  kaarten: [
    {
      kop: ["Drie stappen, steeds weer", "Three steps, again and again"],
      tekst: ["Bij elke tik: haal de opdracht op waar de teller wijst. Begrijp wat hij vraagt. Doe het. Dan de volgende.", "At every tick: fetch the instruction the counter points at. Understand what it asks. Do it. Then the next one."],
      proef: { t: "cycle" }
    },
    {
      kop: ["Alles wat je al kent", "Everything you already know"],
      tekst: ["De tik, de teller, het geheugen met opdrachten, het rekenblok en een register. Samen is dat een processor.", "The tick, the counter, the memory with instructions, the calculating block and a register. Together that is a processor."]
    },
    {
      kop: ["Probeer zelf", "Try it yourself"],
      tekst: ["Zet een paar opdrachten in het geheugen en druk op Start. Kijk hoe de teller stap voor stap verder gaat.", "Put a few instructions in the memory and press Start. Watch the counter move on step by step."],
      proef: { t: "computer" }
    },
    {
      kop: ["Een programma", "A program"],
      tekst: ["Een programma is gewoon een lijst opdrachten. Met een ander programma doet dezelfde processor ander werk.", "A program is simply a list of instructions. With another program the same processor does another job."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: drie opdrachten", "Step by step: three instructions"],
      tekst: ["Plek 0 zegt: zet 5 klaar. Plek 1 zegt: tel er 3 bij. Plek 2 zegt: laat het zien. De teller wijst 0, 1 en dan 2 aan. Na drie keer halen en doen staat er 8 in beeld.", "Place 0 says: get 5 ready. Place 1 says: add 3. Place 2 says: show it. The counter points at 0, 1 and then 2. After fetching and doing three times, 8 is on the screen."]
    },
    {
      kop: ["Een echte processor", "A real processor"],
      tekst: ["De processor in een laptop doet miljarden opdrachten per seconde en heeft meerdere kernen: losse processors op één chip. Toch doet elke kern hetzelfde als jouw computer: halen, begrijpen, doen.", "The processor in a laptop does billions of instructions per second and has several cores: separate processors on one chip. Yet every core does the same as your computer: fetch, understand, do."]
    }
  ],
  vragen: [
    {
      q: ["Wat doet een processor bij elke tik?", "What does a processor do at every tick?"],
      opts: [
        ["Ophalen, begrijpen, doen", "Fetch, understand, do"],
        ["Alleen rekenen", "Only calculate"],
        ["Het scherm tekenen", "Draw the screen"],
        ["Hij onthoudt de opdracht, zonder ze ooit uit te voeren", "It remembers the instruction without ever carrying it out"]
      ],
      a: 0,
      why: ["Bij elke tik haalt de processor een opdracht op, begrijpt hem en voert hem uit. Dat doet hij steeds weer.", "At every tick the processor fetches an instruction, understands it and carries it out. It does that again and again."]
    },
    {
      q: ["Wat houdt bij welke opdracht de volgende is?", "What keeps track of which instruction is next?"],
      opts: [
        ["De teller", "The counter"],
        ["Het rekenblok", "The calculating block"],
        ["Het emmertje", "The bucket"],
        ["De lampjes van de uitgang", "The output lights"]
      ],
      a: 0,
      why: ["De programmateller wijst naar de volgende opdracht.", "The program counter points at the next instruction."]
    },
    {
      q: ["Wat is een programma?", "What is a program?"],
      opts: [
        ["Een lijst opdrachten", "A list of instructions"],
        ["Een chip", "A chip"],
        ["Een soort stroom", "A kind of current"],
        ["Een getal op de uitgang dat nooit verandert", "A number at the output that never changes"]
      ],
      a: 0,
      why: ["De processor voert de lijst stap voor stap uit.", "The processor carries out the list step by step."]
    }
  ],
  kern: [
    ["Een processor haalt bij elke tik een opdracht op, begrijpt hem en voert hem uit.", "At each tick a processor fetches an instruction, decodes it and carries it out."],
    ["Hij bestaat uit een tikker, een teller, geheugen, een rekenblok en registers.", "It consists of a ticker, a counter, memory, an arithmetic block and registers."],
    ["Met een ander programma doet dezelfde processor ander werk.", "With a different program the same processor does different work."]
  ]
});
