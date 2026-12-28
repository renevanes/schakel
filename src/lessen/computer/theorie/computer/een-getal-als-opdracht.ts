import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "een-getal-als-opdracht",
  titel: ["Een getal als opdracht", "A number as an instruction"],
  sub: ["De vertaler", "The translator"],
  icoon: "cpu",
  les: "de-vertaler",
  kaarten: [
    {
      kop: ["Twee helften", "Two halves"],
      tekst: ["Een opdracht is één getal. De grote helft is het nummer van de opdracht, de kleine helft de plek. 20 = 16 × 1 + 4: opdracht 1 met plek 4. Een huisnummer in een flat werkt vaak net zo: 412 is verdieping 4, deur 12. Eén getal vertelt je dan twee dingen, als je maar weet waar je moet knippen.", "An instruction is one number. The big half is the number of the instruction, the small half the place. 20 = 16 × 1 + 4: instruction 1 with place 4. A flat number often works in the same way: 412 is floor 4, door 12. One number then tells you two things, as long as you know where to cut."]
    },
    {
      kop: ["De vertaler", "The translator"],
      tekst: ["De vertaler kijkt naar het nummer en maakt precies één stuurdraadje laag. Nummer 1 is Laad, nummer 5 is Toon. De andere draadjes blijven hoog, zodat er nooit twee dingen tegelijk beginnen. Het is als een receptie die op het nummer dat je noemt precies één bel laat gaan, en de rest van het gebouw met rust laat.", "The translator looks at the number and makes exactly one control wire low. Number 1 is Load, number 5 is Show. The other wires stay high, so that two things never start at once. It is like a reception desk that rings exactly one bell for the number you mention, and leaves the rest of the building in peace."]
    },
    {
      kop: ["Laad en Toon", "Load and Show"],
      tekst: ["Laad zet het getal van een plek in het werkgetal. Toon kopieert het werkgetal naar de uitgang, waar het blijft staan. Zonder Toon zou de computer rekenen zonder dat jij er iets van ziet. Bij een echte computer is dat net zo: hij doet miljoenen stappen, en laat je alleen af en toe een uitkomst zien.", "Load puts the number from a place into the working number. Show copies the working number to the output, where it stays. Without Show the computer would calculate without your seeing anything of it. It is the same with a real computer: it takes millions of steps, and only shows you a result now and then."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Reken mee", "Work it out"],
      tekst: ["80 = 16 × 5 + 0: opdracht 5, Toon. Bij Toon doet de plek er niet toe. En Laad met plek 12? Dat is 16 × 1 + 12 = 28. Terug kan ook: deel 28 door 16, dat gaat één keer, en er blijft 12 over. Opdracht 1, plek 12. Zo ontcijfer je elk getal in het geheugen, ook als iemand anders het heeft ingetypt.", "80 = 16 × 5 + 0: instruction 5, Show. With Show the place does not matter. And Load with place 12? That is 16 × 1 + 12 = 28. It works backwards too: divide 28 by 16, that goes once, and 12 is left. Instruction 1, place 12. That is how you decode any number in the memory, even if someone else typed it in."]
    },
    {
      kop: ["In lampjes", "In lights"],
      tekst: ["23 is 0001 0111. De linker vier lampjes zijn 0001: opdracht 1, Laad. De rechter vier zijn 0111: plek 7. Zo hoeft de vertaler maar naar vier draadjes te kijken. De vier rechterlampjes gaan rechtstreeks naar het geheugen. Rekenen met 16 is dus alleen iets voor ons: de computer hoeft niet te delen, hij verdeelt gewoon de draadjes.", "23 is 0001 0111. The left four lights are 0001: instruction 1, Load. The right four are 0111: place 7. So the translator only needs to look at four wires. The four lights on the right go straight to the memory. So calculating with 16 is only something for us: the computer does not have to divide, it simply splits the wires."]
    }
  ],
  vragen: [
    {
      q: ["Wat betekent de opdracht 21?", "What does the instruction 21 mean?"],
      opts: [
        ["Laad plek 5", "Load place 5"],
        ["Toon plek 1", "Show place 1"],
        ["Laad plek 21", "Load place 21"],
        ["Spring naar plek 5", "Jump to place 5"]
      ],
      a: 0,
      why: ["21 = 16 + 5. Nummer 1 is Laad, plek 5.", "21 = 16 + 5. Number 1 is Load, place 5."]
    },
    {
      q: ["Welk getal is de opdracht Toon?", "Which number is the Show instruction?"],
      opts: [
        ["80", "80"],
        ["5", "5"],
        ["50", "50"],
        ["208", "208"]
      ],
      a: 0,
      why: ["Toon is nummer 5: 16 × 5 = 80.", "Show is number 5: 16 × 5 = 80."]
    },
    {
      q: ["Hoeveel stuurdraadjes maakt de vertaler tegelijk laag?", "How many control wires does the translator make low at once?"],
      opts: [
        ["1", "1"],
        ["3", "3"],
        ["8", "8"],
        ["4", "4"]
      ],
      a: 0,
      why: ["Precies één: dat van de opdracht die aan de beurt is.", "Exactly one: that of the instruction whose turn it is."]
    }
  ],
  kern: [
    ["Een opdracht is één getal: de grote helft is het opdrachtnummer, de kleine helft de plek.", "An instruction is one number: the big half is the instruction number, the small half the place."],
    ["De vertaler maakt bij elk nummer één stuurdraadje laag.", "The translator pulls one control wire low for each number."],
    ["Laad haalt een getal in het werkgetal, Toon zet het werkgetal op de uitgang.", "Load brings a number into the working number, Show puts the working number on the output."]
  ]
});
