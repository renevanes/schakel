import { bouwles } from '../../bouwles.ts';


export default bouwles({
  /** Vast nummer: het adres #les-23 en opgeslagen voortgang hangen eraan. */
  id: 23,
  nl: {
    chapter: 5, title: 'De computer op je scherm', tech: 'De programmeerbare computer', play: 'computer',
    goal: 'Schrijf een programma en kijk hoe de computer het stap voor stap uitvoert.',
    tryText: 'Dit is een kleine computer, gemaakt van alles wat je al bouwde. Zet opdrachten in het geheugen en druk op Start.',
    predict: { q: 'Het programma is: tel 3 op, tel 3 op, ga terug naar stap 1. Wat laat het schermpje zien na vier tikken?', opts: ['9', '12', '6', "3"], a: 0, why: 'Na twee opdrachten staat er 6. Opdracht 3 springt terug naar stap 1. Tik vier telt er weer 3 bij: 9.' },
    steps: [], inputs: [], logic: () => ({}), say: () => '',
    help: [],
    snap: 'Een computer is wat jij al gebouwd hebt: een tikker, een teller, een geheugen met opdrachten, een rekenblok en een register. Het programma is de lijst opdrachten. Geef je hem een ander programma, dan doet hij ander werk.',
    names: ['programma', 'teller', 'alu', 'register'],
    deeper: [
      { level: 1, h: 'Waarom kan hij maar tot 15?', p: 'Het register heeft vier vakjes. Na 15 loopt het rond naar 0, net als de teller. Een echte computer heeft registers van 64 vakjes.' },
      { level: 1, h: 'Opdrachten zijn ook getallen', p: 'In een echte computer staan de opdrachten als getallen in het geheugen. Tel op is bijvoorbeeld 0001 en ga terug 0011. De computer leest het getal en weet wat hij moet doen.' },
      { level: 2, h: 'Kun je deze computer echt bouwen?', p: 'Ja. Hij bestaat uit de tikker, de teller, Plus en min, het register en het cijferschermpje. Het geheugen voor de opdrachten maak je met schakelaars. Samen past dat op twee prikborden. In het hoofdstuk De computer van Schakel bouw je een grotere: 8-bit, met een geheugenchip. Kies hierboven Computer van Schakel om hem eerst op je scherm te proberen.' },
    ],
    challenge: 'Schrijf een programma dat aftelt van 9 naar 0 en dan stopt.',
    coach: 'Voorspel eerst op papier wat het programma doet, en voer het dan uit. Het verschil tussen het plan en wat de computer doet is precies hoe programmeurs fouten vinden.',
    parts: [], checks: [],
  },
  uitleg: {
    intro: {
      what: 'Je schrijft je eerste programma: een lijstje opdrachten voor een kleine computer. De computer bestaat uit onderdelen die je al hebt gebouwd: de tikker, de teller, het rekenblok en het register.',
      happens: 'Je kiest per stap een opdracht, zoals tel 3 op of ga terug naar stap 1. Bij Start loopt de computer de stappen af en zie je het getal veranderen.',
      plan: ['Bekijk de computer en zijn onderdelen.', 'Probeer een voorbeeldprogramma.', 'Schrijf zelf een programma en los de opdrachten op.'],
      learn: 'Een programma is een lijst opdrachten, en dezelfde computer doet iets anders als je het programma verandert.',
    },
    steps: [],
  },
  en: {
    title: 'The computer on your screen', tech: 'The programmable computer',
    goal: 'Write a program and watch the computer carry it out step by step.',
    tryText: 'This is a small computer, made of everything you have built. Put instructions in the memory and press Start.',
    snap: 'A computer is what you have already built: a ticker, a counter, a memory with instructions, a calculating block and a register. The program is the list of instructions. Give it another program and it does another job.',
    challenge: 'Write a program that counts down from 9 to 0 and then stops.',
    coach: 'Predict on paper what the program will do first, and then run it. The difference between the plan and what the computer does is exactly how programmers find mistakes.',
    intro: {
      what: 'You write your first program: a list of instructions for a small computer. The computer is made of parts you have already built: the ticker, the counter, the calculating block and the register.',
      happens: 'You choose an instruction for each step, such as add 3 or go back to step 1. When you press Start, the computer walks through the steps and you see the number change.',
      plan: ['Look at the computer and its parts.', 'Try an example program.', 'Write a program yourself and solve the challenges.'],
      learn: 'A program is a list of instructions, and the same computer does something else when you change the program.',
    },
    predict: { q: 'The program is: add 3, add 3, go back to step 1. What does the display show after four ticks?', opts: ['9', '12', '6', "3"], why: 'After two instructions it shows 6. Instruction 3 jumps back to step 1. Tick four adds 3 again: 9.' },
    steps: [],
    say: () => '',
    help: [],
    deeper: [
      ['Why can it only go up to 15?', 'The register has four boxes. After 15 it rolls over to 0, just like the counter. A real computer has registers of 64 boxes.'],
      ['Instructions are numbers too', 'In a real computer the instructions are stored as numbers in the memory. Add might be 0001 and go back 0011. The computer reads the number and knows what to do.'],
      ['Can you really build this computer?', 'Yes. It consists of the ticker, the counter, Plus and minus, the register and the digit display. You make the memory for the instructions with switches. Together that fits on two breadboards. In the chapter The computer of Schakel you build a bigger one: 8-bit, with a memory chip. Choose Computer of Schakel above to try it on your screen first.'],
    ],
  },
  kern: [
    ["Een computer bestaat uit een tikker, een teller, een geheugen, een rekenblok en een register.","A computer consists of a ticker, a counter, a memory, an arithmetic block and a register."],
    ["Een programma is een lijst opdrachten in het geheugen.","A program is a list of instructions in memory."],
    ["Verander je het programma, dan doet dezelfde computer iets anders.","Change the program and the same computer does something else."],
  ],
});
