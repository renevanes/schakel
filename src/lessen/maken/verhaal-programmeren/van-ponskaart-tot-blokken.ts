import { les } from '../../les.ts';

export default les({
  slug: "verhaal-programmeren-van-ponskaart-tot-blokken",
  titel: ["Van ponskaart tot blokken", "From punched card to blocks"],
  doel: ["Ontdek hoe mensen opdrachten aan computers gaven, van gaatjes in kaarten tot blokken en AI-hulp, en wat een vertaalprogramma doet.", "Discover how people gave instructions to computers, from holes in cards to blocks and AI help, and what a translating program does."],
  leer: ["Een processor begrijpt alleen opdrachtgetallen. Programmeertalen en blokken bestaan zodat mensen makkelijker kunnen schrijven; een vertaalprogramma maakt er weer getallen van.", "A processor only understands instruction numbers. Programming languages and blocks exist so people can write more easily; a translating program turns them back into numbers."],
  kaarten: [
    {
      kop: ["Het eerste programma", "The first program"],
      tekst: ["In 1843 schreef Ada Lovelace een rekenvoorschrift voor een machine die nog niet bestond: de rekenmachine van tandwielen van Charles Babbage. Het was een lijst stappen met herhalingen erin. Ze zag ook al dat zo’n machine niet alleen met getallen kan werken, maar ook met letters of muziek, als je die als getallen schrijft. De machine zelf is in haar tijd nooit afgebouwd.", "In 1843 Ada Lovelace wrote a calculation recipe for a machine that did not exist yet: the machine of gears by Charles Babbage. It was a list of steps with repetitions in it. She also saw that such a machine can work not only with numbers, but also with letters or music, if you write those as numbers. The machine itself was never finished in her time."],
      bouwer: ["Haar voorschrift rekende de getallen van Bernoulli uit en geldt als het eerste gepubliceerde computerprogramma. De machine heette de Analytical Engine en werd nooit afgebouwd.", "Her recipe calculated the Bernoulli numbers and counts as the first published computer program. The machine was called the Analytical Engine and was never finished."],
      maker: ["Babbage wilde de machine besturen met ponskaarten, een idee van het weefgetouw van Jacquard uit 1804. Daar bepaalden gaatjes in kaarten het patroon van de stof: een vroeg voorbeeld van een programma als gegevens.", "Babbage wanted to control the machine with punched cards, an idea from the Jacquard loom of 1804. There, holes in cards decided the pattern of the fabric: an early example of a program as data."]
    },
    {
      kop: ["Gaatjes en getallen", "Holes and numbers"],
      tekst: ["De eerste elektronische computers kregen hun opdrachten via schakelaars, kabels en kaartjes met gaatjes. Een gaatje was een 1, een dichte plek een 0. Eén verkeerd gaatje en het programma deed iets anders. Een programma van duizend regels was een stapel van duizend kaarten. Liet je de stapel vallen, dan kon je alles opnieuw sorteren. Vaak kreeg je pas de volgende dag te horen of het gelukt was.", "The first electronic computers got their instructions through switches, cables and cards with holes. A hole was a 1, a closed spot a 0. One wrong hole and the program did something else. A program of a thousand lines was a stack of a thousand cards. If you dropped the pile, you had to sort it all again. Often you only heard the next day whether it had worked."],
      bouwer: ["Zulke getallen heten machinetaal: precies wat de processor begrijpt, zoals Laad, Plus en Bewaar in een eigen computer. Daarna kwam assembleertaal, met korte woorden zoals ADD in plaats van getallen.", "Such numbers are called machine code: exactly what the processor understands, like Load, Plus and Store in a computer of your own. Then came assembly language, with short words like ADD instead of numbers."],
      maker: ["Een assembler vertaalt elk woord één op één naar een opdrachtgetal. Een ponskaart had meestal 80 kolommen; daarom waren beeldschermen voor programmeurs lang 80 tekens breed.", "An assembler translates each word one to one into an instruction number. A punched card usually had 80 columns; that is why screens for programmers were 80 characters wide for a long time."]
    },
    {
      kop: ["Talen die op mensentaal lijken", "Languages that look like human language"],
      tekst: ["In 1957 kwam Fortran: een taal waarin je een formule schrijft zoals in een rekenboek. Een vertaalprogramma maakt er zelf de opdrachtgetallen van. Grace Hopper had al eerder zo’n vertaalprogramma gemaakt, en wilde dat programma’s op gewoon Engels leken. Daarna volgden honderden talen. Een mens schrijft sindsdien wat er moet gebeuren, en de computer zoekt zelf uit met welke getallen dat gaat.", "In 1957 came Fortran: a language in which you write a formula like in a maths book. A translating program turns it into the instruction numbers itself. Grace Hopper had already made such a translating program earlier, and wanted programs to look like plain English. Hundreds of languages followed. Since then a person writes what should happen, and the computer works out which numbers do it."],
      bouwer: ["Zo’n vertaalprogramma heet een compiler. Andere talen, zoals Python, worden regel voor regel uitgevoerd door een tolk (interpreter). Op de micro:bit draait MicroPython, een kleine versie van Python.", "Such a translating program is called a compiler. Other languages, like Python, are run line by line by an interpreter. The micro:bit runs MicroPython, a small version of Python."],
      maker: ["Een compiler knipt de tekst in woorden, bouwt er een boom van opdrachten van, maakt die sneller en schrijft machinecode. Hoppers werk leidde tot COBOL (1959), dat in banken nog steeds draait.", "A compiler cuts the text into words, builds a tree of instructions from it, makes it faster and writes machine code. Hopper’s work led to COBOL (1959), which still runs in banks today."]
    },
    {
      kop: ["Blokken en AI-hulp", "Blocks and AI help"],
      tekst: ["In 2007 kwam Scratch: programmeren met blokken die alleen in elkaar klikken als ze passen. Zo kun je geen tikfouten maken. De micro:bit gebruikt hetzelfde idee. Nu kan een AI-model uit een beschrijving zelf code schrijven. Wie snapt wat een programma doet, kan controleren of die code klopt. Van gaatjes naar gewone zinnen: het wordt steeds makkelijker om te zeggen wat je wilt.", "In 2007 came Scratch: programming with blocks that only click together when they fit. That way you cannot make typing mistakes. The micro:bit uses the same idea. Now an AI model can write code from a description by itself. Whoever understands what a program does can check whether that code is right. From holes to ordinary sentences: it keeps getting easier to say what you want."],
      bouwer: ["Elk blok staat voor een stukje tekstcode. De blokeditor van de micro:bit (MakeCode) laat je programma ook als JavaScript of Python zien: blokken en tekst zijn twee gezichten van hetzelfde programma.", "Every block stands for a piece of text code. The micro:bit block editor (MakeCode) also shows your program as JavaScript or Python: blocks and text are two faces of the same program."],
      maker: ["Een blokeditor bouwt direct de boom van opdrachten die een compiler anders uit tekst haalt. AI-codehulpen voorspellen code zoals een taalmodel tekst voorspelt; testen blijft nodig, want code kan er goed uitzien en toch fout zijn.", "A block editor directly builds the tree of instructions that a compiler would otherwise get from text. AI code assistants predict code the way a language model predicts text; testing is still needed, because code can look right and still be wrong."]
    },
    {
      kop: ["Waarom er zoveel talen zijn", "Why there are so many languages"],
      tekst: ["Python, JavaScript, C en nog honderden andere: waarom niet één taal? Elke taal is gemaakt voor een klus. C is snel en zit dicht bij de chip, voor apparaten en besturingssystemen. JavaScript draait in elke browser. Python leest bijna als Engels en is fijn om mee te rekenen en te leren. Wie er één snapt, leert de volgende veel sneller. Kies dus gerust er een om mee te beginnen.", "Python, JavaScript, C and hundreds more: why not one language? Every language was made for a job. C is fast and close to the chip, for devices and operating systems. JavaScript runs in every browser. Python reads almost like English and is nice for calculating and learning. Whoever understands one learns the next much faster. So feel free to pick one to start with."],
      bouwer: ["Sommige talen worden vooraf in één keer vertaald naar opdrachtgetallen, zoals C. Andere worden tijdens het draaien regel voor regel vertaald en uitgevoerd, zoals Python. Vooraf vertalen is meestal sneller; regel voor regel is makkelijker om iets uit te proberen.", "Some languages are translated into instruction numbers in one go beforehand, like C. Others are translated and run line by line while the program runs, like Python. Translating beforehand is usually faster; line by line is easier for trying things out."],
      maker: ["Een compiler vertaalt vooraf, een interpreter tijdens het uitvoeren. Veel talen zitten ertussen: Java en Python maken eerst bytecode voor een virtuele machine, en JavaScript-motoren compileren stukken die vaak draaien tijdens het uitvoeren. Kies een taal vooral op wat er al bestaat: bibliotheken, hulp en waar hij moet draaien.", "A compiler translates beforehand, an interpreter while running. Many languages sit in between: Java and Python first make bytecode for a virtual machine, and JavaScript engines compile pieces that run often while running. Choose a language mainly by what already exists: libraries, help and where it has to run."]
    }
  ],
  proef: {
    w: "pv-programmeren-talen",
    kop: ["Zet de geschiedenis op volgorde", "Put the history in order"],
    tekst: ["Tik de stappen aan, van de oudste naar de nieuwste manier om een computer opdrachten te geven.", "Tap the steps, from the oldest to the newest way of giving a computer instructions."],
    opdracht: ["Zet alle vijf op volgorde.", "Put all five in order."]
  },
  vragen: [
    {
      q: ["Wat doet een compiler?", "What does a compiler do?"],
      opts: [
        ["Hij vertaalt een leesbare taal naar opdrachtgetallen", "It turns a readable language into instruction numbers"],
        ["Hij tekent de blokken van je programma op het scherm", "It draws the blocks of your program on the screen"],
        ["Hij laat de processor sneller rekenen dan normaal", "It makes the processor calculate faster than normal"],
        ["Hij bewaart je programma op een kaart met gaatjes", "It stores your program on a card with holes"]
      ],
      a: 0,
      why: ["De processor begrijpt alleen getallen. De compiler maakt die getallen uit tekst die mensen kunnen lezen.", "The processor only understands numbers. The compiler makes those numbers from text that people can read."]
    },
    {
      q: ["Waarom kun je met blokken geen tikfouten maken?", "Why can you not make typing mistakes with blocks?"],
      opts: [
        ["Je typt niets: blokken klikken alleen in elkaar als ze passen", "You type nothing: blocks only click together when they fit"],
        ["De computer verbetert elke tikfout vanzelf terwijl je typt", "The computer fixes every typing mistake as you type"],
        ["Blokken zijn korter dan tekst, dus er past minder fout in", "Blocks are shorter than text, so fewer mistakes fit in"],
        ["Blokken gaan zonder processor rechtstreeks naar het bordje", "Blocks go straight to the board without a processor"]
      ],
      a: 0,
      why: ["Een blok is al een kloppend stukje programma. Je kiest en plaatst het, je typt het niet.", "A block is already a correct piece of program. You choose and place it, you do not type it."]
    },
    {
      q: ["Een AI-model schreef code die er goed uitziet. Wat doe je?", "An AI model wrote code that looks good. What do you do?"],
      opts: [
        ["Testen of hij echt doet wat hij moet doen", "Test whether it really does what it should"],
        ["Meteen gebruiken, want hij ziet er goed uit", "Use it right away, because it looks good"],
        ["Hem op ponskaarten zetten", "Put it on punched cards"],
        ["Hem korter maken", "Make it shorter"]
      ],
      a: 0,
      why: ["Code kan er netjes uitzien en toch iets anders doen dan je wilt. Alleen proberen laat zien of hij klopt.", "Code can look neat and still do something other than you want. Only trying it shows whether it is right."]
    }
  ],
  kern: [
    ["Een processor begrijpt alleen opdrachtgetallen.", "A processor only understands instruction numbers."],
    ["Programmeertalen en blokken bestaan zodat mensen makkelijker kunnen schrijven.", "Programming languages and blocks exist so people can write more easily."],
    ["Een vertaalprogramma maakt er weer opdrachtgetallen van.", "A translating program turns them back into instruction numbers."]
  ]
});
