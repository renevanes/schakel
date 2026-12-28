import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "de-processor",
  titel: ["De processor", "The processor"],
  sub: ["Ophalen, begrijpen, doen", "Fetch, understand, do"],
  icoon: "cpu",
  les: "de-computer-op-je-scherm",
  kaarten: [
    {
      kop: ["Drie stappen, steeds weer", "Three steps, again and again"],
      tekst: ["Bij elke tik: haal de opdracht op waar de teller wijst. Begrijp wat hij vraagt. Doe het. Dan de volgende. Het is als koken uit een kookboek: regel lezen, snappen wat er staat, het doen, en dan de volgende regel. Een processor kan niets anders dan dit, maar hij houdt het dag en nacht vol.", "At every tick: fetch the instruction the counter points at. Understand what it asks. Do it. Then the next one. It is like cooking from a cookbook: read a line, understand what it says, do it, and then the next line. A processor can do nothing but this, yet it keeps it up day and night."],
      proef: { t: "cycle" }
    },
    {
      kop: ["Alles wat je al kent", "Everything you already know"],
      tekst: ["De tik, de teller, het geheugen met opdrachten, het rekenblok en een register. Samen is dat een processor. Geen van die delen is op zichzelf slim. De tik geeft de maat, de teller wijst aan, het geheugen onthoudt en het rekenblok rekent. Pas als ze samenwerken, ontstaat er iets dat een heel programma kan afwerken.", "The tick, the counter, the memory with instructions, the calculating block and a register. Together that is a processor. None of those parts is clever by itself. The tick sets the pace, the counter points, the memory remembers and the arithmetic block calculates. Only when they work together do you get something that can finish a whole program."]
    },
    {
      kop: ["Probeer zelf", "Try it yourself"],
      tekst: ["Zet een paar opdrachten in het geheugen en druk op Start. Kijk hoe de teller stap voor stap verder gaat. Begin met iets kleins, zoals een getal klaarzetten en er één bij tellen. Ga daarna een opdracht veranderen en druk opnieuw op Start. Zo zie je goed welk deel van het antwoord bij welke opdracht hoort.", "Put a few instructions in the memory and press Start. Watch the counter move on step by step. Begin with something small, such as setting a number ready and adding one to it. Then change one instruction and press Start again. That way you see clearly which part of the answer belongs to which instruction."],
      proef: { t: "computer" }
    },
    {
      kop: ["Een programma", "A program"],
      tekst: ["Een programma is gewoon een lijst opdrachten. Met een ander programma doet dezelfde processor ander werk. Vergelijk het met een draaiorgel: het orgel blijft hetzelfde, maar met een ander boek erin speelt het een ander lied. Daarom kan één laptop rekenen, muziek afspelen en brieven schrijven.", "A program is simply a list of instructions. With another program the same processor does another job. Compare it with a barrel organ: the organ stays the same, but with another book in it, it plays another tune. That is why one laptop can calculate, play music and write letters."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: drie opdrachten", "Step by step: three instructions"],
      tekst: ["Plek 0 zegt: zet 5 klaar. Plek 1 zegt: tel er 3 bij. Plek 2 zegt: laat het zien. De teller wijst 0, 1 en dan 2 aan. Na drie keer halen en doen staat er 8 in beeld. Verander je alleen plek 1 in tel er 4 bij, dan krijg je 9, terwijl er aan de processor niets veranderd is. Het antwoord zit dus in de opdrachten, niet in de machine.", "Place 0 says: get 5 ready. Place 1 says: add 3. Place 2 says: show it. The counter points at 0, 1 and then 2. After fetching and doing three times, 8 is on the screen. If you only change place 1 to add 4, you get 9, while nothing about the processor has changed. So the answer is in the instructions, not in the machine."]
    },
    {
      kop: ["Een echte processor", "A real processor"],
      tekst: ["De processor in een laptop doet miljarden opdrachten per seconde en heeft meerdere kernen: losse processors op één chip. Toch doet elke kern hetzelfde als jouw computer: halen, begrijpen, doen. Het verschil zit in de snelheid en in hoeveel er tegelijk kan, niet in het idee. Wie de kleine begrijpt, begrijpt dus ook het hart van de grote.", "The processor in a laptop does billions of instructions per second and has several cores: separate processors on one chip. Yet every core does the same as your computer: fetch, understand, do. The difference is in the speed and in how much can happen at once, not in the idea. So whoever understands the small one also understands the heart of the big one."]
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
