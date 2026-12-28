import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "herhalen-en-beslissen",
  titel: ["Herhalen en beslissen", "Repeating and deciding"],
  sub: ["Springen, bewaren en stoppen", "Jump, store and stop"],
  icoon: "cpu",
  les: "springen-bewaren-en-stoppen",
  kaarten: [
    {
      kop: ["Springen", "Jumping"],
      tekst: ["Spring zet een nieuwe plek in de programmateller. Het programma gaat daar verder. Spring terug, en je hebt een lus. Zonder springen kon een programma alleen van boven naar beneden, en was het na zestien plekken klaar. Met één sprong kan hetzelfde korte lijstje eindeloos doorgaan, zoals een refrein dat steeds terugkomt.", "Jump puts a new place into the program counter. The program carries on there. Jump back, and you have a loop. Without jumping a program could only go from top to bottom, and would be finished after sixteen places. With one jump the same short list can go on endlessly, like a chorus that keeps coming back."]
    },
    {
      kop: ["Beslissen", "Deciding"],
      tekst: ["Spring als over springt alleen als het vlaggetje Over aan staat. Na Min betekent dat: het paste nog. Zo stopt een lus vanzelf. Dat ene vlaggetje is alles wat de computer van de vorige som onthoudt. Toch is het genoeg om te kiezen, zoals jij aan een leeg pak melk ziet dat je naar de winkel moet.", "Jump if over only jumps when the Over flag is on. After Minus that means: it still fitted. That way a loop stops by itself. That one flag is all the computer remembers of the last sum. Yet it is enough to choose by, just as an empty milk carton tells you that you need to go shopping."]
    },
    {
      kop: ["Bewaren en stoppen", "Storing and stopping"],
      tekst: ["Bewaar zet het werkgetal terug op een plek in het geheugen. Stop houdt de tik tegen: de computer blijft staan tot je op Terug drukt. Zonder Stop loopt de teller gewoon door naar de volgende plekken. Staan daar getallen in plaats van opdrachten, dan voert hij die ook uit, en gebeuren er vreemde dingen.", "Store puts the working number back into a place in the memory. Stop holds back the tick: the computer stays put until you press Back. Without Stop the counter simply runs on to the next places. If there are numbers there instead of instructions, it carries those out too, and strange things happen."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: een lus", "Step by step: a loop"],
      tekst: ["Plek 0: Min, haal 1 af. Plek 1: Spring als over, naar plek 0. Begin met 3. Bij 2, 1 en 0 paste het, dus springt hij terug. Bij 0 − 1 past het niet: door naar plek 2. Schrijf bij zo’n lus na elke ronde het getal op een blaadje. Dan zie je precies wanneer hij stopt, en of dat één ronde te vroeg of te laat is.", "Place 0: Subtract, take off 1. Place 1: Jump if over, to place 0. Start with 3. At 2, 1 and 0 it fitted, so it jumps back. At 0 − 1 it does not fit: on to place 2. With a loop like this, write the number on a piece of paper after every round. Then you see exactly when it stops, and whether that is one round too early or too late."]
    },
    {
      kop: ["Bewaren voor later", "Saving for later"],
      tekst: ["Bewaar zet het werkgetal op een plek, zodat je het later terug kunt laden. Zo onthoudt een programma een teller of een tussenantwoord, terwijl het werkgetal iets anders doet. Er is maar één werkgetal, dus wie iets wil onthouden moet het even wegleggen, zoals je een schaal op het aanrecht zet omdat je je handen nodig hebt.", "Save puts the working number in a place, so you can load it back later. That way a program remembers a counter or a running total while the working number does something else. There is only one working number, so to remember something you have to put it aside for a moment, just as you put a bowl on the worktop because you need your hands."]
    }
  ],
  vragen: [
    {
      q: ["Wat doet de opdracht 102?", "What does the instruction 102 do?"],
      opts: [
        ["Spring naar plek 6", "Jump to place 6"],
        ["Bewaar op plek 6", "Store at place 6"],
        ["Laad plek 6", "Load place 6"],
        ["Toon wat er op plek 6 staat", "Show what is in place 6"]
      ],
      a: 0,
      why: ["102 = 96 + 6. Nummer 6 is Spring, plek 6.", "102 = 96 + 6. Number 6 is Jump, place 6."]
    },
    {
      q: ["Het werkgetal is 2 en je doet Min 1. Springt Spring als over?", "The working number is 2 and you do Minus 1. Does Jump if over jump?"],
      opts: [
        ["Ja, 1 past in 2", "Yes, 1 fits in 2"],
        ["Nee", "No"],
        ["Alleen bij Plus", "Only at Plus"],
        ["Alleen als het werkgetal al 0 was", "Only if the working value was already 0"]
      ],
      a: 0,
      why: ["2 − 1 = 1 past: het vlaggetje gaat aan, dus de computer springt.", "2 − 1 = 1 fits: the flag comes on, so the computer jumps."]
    },
    {
      q: ["Welke opdracht is 0?", "Which instruction is 0?"],
      opts: [
        ["Stop", "Stop"],
        ["Laad", "Load"],
        ["Toon", "Show"],
        ["Bewaar", "Store"]
      ],
      a: 0,
      why: ["Nummer 0 is Stop. Een lege plek is dus ook Stop.", "Number 0 is Stop. So an empty place is also Stop."]
    }
  ],
  kern: [
    ["Spring zet een nieuwe plek in de programmateller.", "Jump puts a new place into the program counter."],
    ["Spring als over springt alleen als het vlaggetje aan staat: zo beslist een programma.", "Jump if over only jumps when the flag is on: that is how a program decides."],
    ["Bewaar zet het werkgetal terug in het geheugen en Stop houdt de tik tegen.", "Store puts the working number back in memory and Stop holds back the tick."]
  ]
});
