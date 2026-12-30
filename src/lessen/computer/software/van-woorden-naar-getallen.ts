import { les } from '../../les.ts';

export default les({
  slug: "ai-van-woorden-naar-getallen",
  titel: ["Van woorden naar getallen", "From words to numbers"],
  doel: ["Zie hoe een compiler een zin als ‘toon 30 + 12’ vertaalt naar de getallen van jouw computer.", "See how a compiler translates a line like ‘show 30 + 12’ into the numbers of your computer."],
  leer: ["Programmeurs schrijven woorden; een compiler maakt er opdrachtgetallen van.", "Programmers write words; a compiler turns them into instruction numbers."],
  kaarten: [
    {
      kop: ["Een rij genummerde plekken", "A row of numbered places"],
      tekst: ["Het geheugen van jouw computer is een rij vakjes met een nummer, zoals kluisjes op school: plek 0, plek 1, plek 2, tot en met plek 15. In elk vakje past één getal. Een woord past er niet in. Ook de opdrachten van je programma staan er dus als getal in. Aan een getal kun je dus niet zien of het een opdracht is, of iets om mee te rekenen. Dat hangt er alleen van af wie ernaar kijkt: leest de computer het als volgende stap, dan voert hij het uit.", "The memory of your computer is a row of boxes with a number, like lockers at school: place 0, place 1, place 2, up to place 15. Each box holds one number. A word does not fit. So the instructions of your program are stored as numbers too. So you cannot tell from a number whether it is an instruction or something to calculate with. That only depends on who looks at it: if the computer reads it as the next step, it carries it out."],
      bouwer: ["Het geheugen heeft zestien plekken, elk met een adres van 0 tot en met 15. Elke plek bewaart een getal van 0 tot en met 255. Opdrachten en gewone getallen staan door elkaar in hetzelfde geheugen.", "The memory has sixteen places, each with an address from 0 to 15. Each place stores a number from 0 to 255. Instructions and ordinary numbers sit side by side in the same memory."],
      maker: ["Het geheugen is 16 plekken van 8 bits, met een adres van 4 bits. Programma en gegevens delen hetzelfde geheugen: of een byte een opdracht of een getal is, hangt alleen af van wanneer de processor hem leest.", "The memory is 16 places of 8 bits, with a 4-bit address. Program and data share the same memory: whether a byte is an instruction or a number depends only on when the processor reads it."]
    },
    {
      kop: ["Hoe een opdracht een getal wordt", "How an instruction becomes a number"],
      tekst: ["Elke opdracht heeft een nummer: Laad is 1, Plus is 2, Min is 3 en Toon is 5. Laad betekent: pak het getal van een plek. Van welke plek, dat moet er ook bij. Voor Laad van plek 8 typ je twee toetsen: 1 en 8. De computer maakt daar één getal van: 1 × 16 + 8 = 24. Staat er 24 tussen de opdrachten, dan betekent dat dus: pak het getal van plek 8.", "Every instruction has a number: Load is 1, Plus is 2, Minus is 3 and Show is 5. Load means: take the number from a place. Which place has to be in it too. For Load from place 8 you type two keys: 1 and 8. The computer makes one number out of that: 1 × 16 + 8 = 24. So if 24 is among the instructions, it means: take the number from place 8."],
      bouwer: ["Het opdrachtnummer heet de opcode, en de plek het adres. Samen passen ze in één byte: vier bits voor de opcode en vier bits voor het adres. Keer 16 betekent: schuif het getal vier bits naar links. Zo is 24 in bits 0001 1000. Links staat de 1 van Laad, rechts de 8 van de plek.", "The instruction number is called the opcode, and the place the address. Together they fit in one byte: four bits for the opcode and four bits for the address. Times 16 means: shift the number four bits to the left. So 24 in bits is 0001 1000. On the left is the 1 of Load, on the right the 8 of the place."],
      maker: ["Een opdracht is één byte: 4 bits opcode en 4 bits adres. 24 is 0001 1000: hoge nibble 1 (LDA), lage nibble 8. Getallen in deze vorm heten machinecode.", "An instruction is one byte: 4 bits of opcode and 4 bits of address. 24 is 0001 1000: high nibble 1 (LDA), low nibble 8. Numbers in this form are called machine code."]
    },
    {
      kop: ["Getallen typen is lastig", "Typing numbers is hard"],
      tekst: ["De som 30 + 12 wordt voor jouw computer: 20, 37, 80, 0, 30, 12. Zie jij meteen wat 37 betekent? Je moet het eerst terugrekenen: 37 = 2 × 16 + 5, dus Plus plek 5. Typ je per ongeluk 38 (Plus plek 6), dan telt de computer een lege plek op, en komt er 30 uit in plaats van 42. Niemand ziet die fout. Een spel op je telefoon bestaat uit miljoenen van zulke getallen. Dat typt niemand foutloos.", "For your computer the sum 30 + 12 becomes: 20, 37, 80, 0, 30, 12. Can you see straight away what 37 means? You first have to work it back: 37 = 2 × 16 + 5, so Plus place 5. Type 38 (Plus place 6) by mistake, and the computer adds an empty place, and 30 comes out instead of 42. Nobody sees that mistake. A game on your phone is made of millions of numbers like that. Nobody types that without mistakes."],
      bouwer: ["Programmeren in losse getallen heet programmeren in machinecode. Eén verkeerd getal verandert de opcode of het adres, en het programma doet stilletjes iets anders. Je moet ook zelf bijhouden welke plekken nog vrij zijn.", "Programming in bare numbers is called programming in machine code. One wrong number changes the opcode or the address, and the program quietly does something else. You also have to keep track yourself of which places are still free."],
      maker: ["Bij machinecode met de hand houd je zelf bij wat waar in het geheugen staat. Voeg je één opdracht toe, dan schuiven alle getallen een plek op en moet je elk adres in het programma aanpassen. Daarom kwamen eerst assemblers (LDA 4 in plaats van 20) en later compilers.", "With hand-written machine code you keep track yourself of what is where in the memory. Add one instruction, and all numbers shift one place, so you have to change every address in the program. That is why assemblers came first (LDA 4 instead of 20), and compilers later."]
    },
    {
      kop: ["De compiler", "The compiler"],
      tekst: ["Daarom schrijven programmeurs woorden, zoals toon 30 + 12. Een compiler is een programma dat die woorden vertaalt naar opdrachtgetallen. Hij zoekt ook zelf vrije plekken: 30 en 12 zet hij achter het programma, op plek 4 en 5. Er komt precies uit: 20, 37, 80, 0, 30, 12. De computer krijgt nog steeds getallen, maar de mens leest en schrijft woorden.", "That is why programmers write words, like show 30 + 12. A compiler is a program that translates those words into instruction numbers. It also finds free places by itself: it puts 30 and 12 after the program, in places 4 and 5. Out comes exactly: 20, 37, 80, 0, 30, 12. The computer still gets numbers, but people read and write words."],
      bouwer: ["De woorden heten broncode, de getallen machinecode. Lees de zes getallen maar terug: 20 is 1 × 16 + 4, dus Laad plek 4. 37 is 2 × 16 + 5, dus Plus plek 5. 80 is Toon, 0 is Stop, en daarachter staan 30 en 12 zelf. Een compiler ziet ook tikfouten, nog voordat er iets draait.", "The words are called source code, the numbers machine code. Read the six numbers back: 20 is 1 × 16 + 4, so Load place 4. 37 is 2 × 16 + 5, so Plus place 5. 80 is Show, 0 is Stop, and behind them are 30 and 12 themselves. A compiler also spots typing errors, before anything runs."],
      maker: ["Dit is een compiler in het klein: hij leest de som, maakt per getal een opdracht en kiest geheugen voor de vaste getallen. Echte compilers zoeken ook naar kortere programma’s: 30 + 12 kun je vooraf al uitrekenen tot 42, dat scheelt twee opdrachten.", "This is a compiler in miniature: it reads the sum, makes an instruction per number and picks memory for the fixed numbers. Real compilers also look for shorter programs: 30 + 12 can be worked out beforehand as 42, which saves two instructions."]
    },
    {
      kop: ["Elke taal, dezelfde processor", "Every language, the same processor"],
      tekst: ["Of je nu Python, JavaScript of blokken gebruikt, uiteindelijk wordt alles opdrachtgetallen voor de processor. Jouw computer kent acht opdrachten, zoals Laad, Plus en Toon. De processor in je laptop kent er honderden, maar het idee is hetzelfde: elke opdracht is een getal. Daarom werkt een programma voor een telefoon niet zomaar op een laptop: de woorden zijn hetzelfde, maar de getallen zijn anders. De maker laat het dan nog eens vertalen voor die andere processor.", "Whether you use Python, JavaScript or blocks, in the end everything becomes instruction numbers for the processor. Your computer knows eight instructions, like Load, Plus and Show. The processor in your laptop knows hundreds, but the idea is the same: every instruction is a number. That is why a program for a phone does not simply work on a laptop: the words are the same, but the numbers are different. The maker then has it translated again for that other processor."],
      bouwer: ["Elke soort processor heeft zijn eigen lijst opdrachten, de instructieset. Een compiler maakt van dezelfde woorden voor elke soort processor andere machinecode. Daarom bestaat een app vaak in een versie voor een laptop en een andere voor een telefoon.", "Every kind of processor has its own list of instructions, the instruction set. A compiler makes different machine code from the same words for each kind of processor. That is why an app often comes in one version for a laptop and another for a phone."],
      maker: ["De processor in een gewone laptop kent meer dan duizend opdrachten, van 1 tot 15 bytes lang; die in een telefoon gebruikt opdrachten van steeds 4 bytes. Python wordt meestal niet vooraf naar machinecode vertaald, maar uitgevoerd door een ander programma, en dat programma draait zelf weer als machinecode.", "The processor in an ordinary laptop knows more than a thousand instructions, from 1 to 15 bytes long; the one in a phone uses instructions of 4 bytes each. Python is usually not translated into machine code beforehand, but run by another program, and that program itself runs as machine code."]
    },
    {
      kop: ["Vooraf vertalen of onderweg", "Translating beforehand or on the way"],
      tekst: ["Je kunt een programma op twee manieren vertalen. Je vertaalt het hele programma vooraf, zoals een boek dat je in een andere taal laat drukken. Of je vertaalt het onderweg, regel voor regel, zoals een tolk die naast je zit. Vooraf vertalen kost even tijd, maar daarna draait het programma snel. Onderweg vertalen kan meteen, maar is trager. Veel talen doen nu iets ertussenin.", "You can translate a program in two ways. You translate the whole program beforehand, like a book you have printed in another language. Or you translate it on the way, line by line, like an interpreter sitting next to you. Translating beforehand takes a while, but then the program runs fast. Translating on the way can start at once, but is slower. Many languages now do something in between."],
      bouwer: ["Een compiler vertaalt vooraf naar opdrachtgetallen; een interpreter leest het programma tijdens het uitvoeren en doet steeds wat er staat. C en Rust gebruiken meestal een compiler, Python een interpreter. JavaScript in je browser begint met een interpreter en vertaalt stukken die vaak draaien alsnog naar opdrachtgetallen, terwijl het programma loopt.", "A compiler translates beforehand into instruction numbers; an interpreter reads the program while running and keeps doing what it says. C and Rust usually use a compiler, Python an interpreter. JavaScript in your browser starts with an interpreter and still translates pieces that run often into instruction numbers, while the program is running."],
      maker: ["Ahead-of-time compilatie levert machinecode voor één architectuur. Python compileert naar bytecode en interpreteert die in een lus. JavaScript-engines zoals V8 hebben een gelaagde pijplijn: een bytecode-interpreter, en just-in-time compilers die hete functies met verzamelde typegegevens optimaliseren, en terugvallen als een aanname niet meer klopt (deoptimalisatie).", "Ahead-of-time compilation delivers machine code for one architecture. Python compiles to bytecode and interprets it in a loop. JavaScript engines such as V8 have a tiered pipeline: a bytecode interpreter, and just-in-time compilers that optimise hot functions with collected type information, and fall back when an assumption no longer holds (deoptimisation)."]
    }
  ],
  proef: {
    w: "compile",
    kop: ["Proefje: de compiler", "Try it: the compiler"],
    tekst: ["Kies getallen en plus of min. De compiler maakt er een programma van voor de computer van Schakel, en laat het meteen lopen.", "Choose numbers and plus or minus. The compiler turns it into a program for the computer of Schakel, and runs it straight away."],
    opdracht: ["Maak een som met drie getallen waar 42 uit komt.", "Make a sum with three numbers that gives 42."]
  },
  vragen: [
    {
      q: ["Wat doet een compiler?", "What does a compiler do?"],
      opts: [
        ["Hij vertaalt woorden naar opdrachtgetallen", "It translates words into instruction numbers"],
        ["Hij rekent de som zelf uit", "It calculates the sum itself"],
        ["Hij maakt de processor sneller", "It makes the processor faster"],
        ["Hij bewaart alle woorden onveranderd in het geheugen", "It stores all the words unchanged in memory"]
      ],
      a: 0,
      why: ["De compiler vertaalt. De processor voert daarna de getallen uit.", "The compiler translates. The processor then carries out the numbers."]
    },
    {
      q: ["toon 30 + 12 wordt Laad, Plus, Toon, Stop. Waar staan 30 en 12?", "show 30 + 12 becomes Load, Plus, Show, Stop. Where are 30 and 12?"],
      opts: [
        ["Op plekken achter het programma", "In places after the program"],
        ["In de processor", "In the processor"],
        ["Nergens, die zitten in de opdrachten", "Nowhere, they are inside the instructions"],
        ["In de klok die de opdrachten afloopt", "In the clock that steps through the instructions"]
      ],
      a: 0,
      why: ["De compiler zet de getallen op vrije plekken, en de opdrachten wijzen ernaar.", "The compiler puts the numbers in free places, and the instructions point to them."]
    },
    {
      q: ["Tussen de opdrachten staat 24. Wat betekent dat?", "24 is among the instructions. What does it mean?"],
      opts: [
        ["Pak het getal van plek 8", "Take the number from place 8"],
        ["Laat het getal 24 op het scherm zien", "Show the number 24 on the screen"],
        ["Tel 2 en 4 bij elkaar op", "Add 2 and 4 together"],
        ["Schrijf het getal 24 op plek 0", "Write the number 24 into place 0"]
      ],
      a: 0,
      why: ["24 = 1 × 16 + 8. Opdracht 1 is Laad, en 8 is de plek.", "24 = 1 × 16 + 8. Instruction 1 is Load, and 8 is the place."]
    },
    {
      q: ["Waarom schrijven programmeurs geen getallen meer?", "Why do programmers no longer write numbers?"],
      opts: [
        ["Woorden zijn makkelijker te lezen en te controleren", "Words are easier to read and check"],
        ["Processors begrijpen geen getallen", "Processors do not understand numbers"],
        ["Getallen zijn te langzaam", "Numbers are too slow"],
        ["Dan voert de computer het programma uit zonder vertaling", "Then the computer executes the program without translation"]
      ],
      a: 0,
      why: ["De processor wil nog steeds getallen. Woorden zijn voor de mens.", "The processor still wants numbers. Words are for people."]
    }
  ],
  kern: [
    ["Elke opdracht voor de processor is een getal, net als de plek waar het getal staat.", "Every instruction for the processor is a number, just like the place the number is stored."],
    ["Een compiler is een programma dat woorden van programmeurs vertaalt naar opdrachtgetallen.", "A compiler is a program that translates programmers’ words into instruction numbers."],
    ["Elke programmeertaal wordt uiteindelijk opdrachtgetallen voor dezelfde processor.", "Every programming language ends up as instruction numbers for the same processor."]
  ],
  gebouwd: {
    slug: "jouw-programma",
    wat: ["Je typte je programma als getallen: 29 is Laad plek 13, 46 is Plus plek 14.", "You typed your program as numbers: 29 is Load place 13, 46 is Plus place 14."]
  }
});
