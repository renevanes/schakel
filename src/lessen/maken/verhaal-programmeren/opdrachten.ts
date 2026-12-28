import { les } from '../../les.ts';

export default les({
  slug: "verhaal-programmeren-opdrachten",
  titel: ["Een computer doet precies wat je zegt", "A computer does exactly what you say"],
  doel: ["Ontdek dat een programma een rij opdrachten is, en dat de volgorde telt.", "Discover that a program is a row of instructions, and that the order matters."],
  leer: ["Een programma is een lijstje opdrachten die een computer één voor één uitvoert, precies zoals ze er staan.", "A program is a list of instructions that a computer carries out one by one, exactly as they are written."],
  kaarten: [
    {
      kop: ["Een lijstje opdrachten", "A list of instructions"],
      tekst: ["Een computer bedenkt zelf niets. Hij volgt een lijstje opdrachten, één voor één, van boven naar beneden. Zo’n lijstje heet een programma. Een recept is ook zo’n lijstje: eerst het meel, dan de eieren. Hij slaat ook niets over en vraagt nooit wat je bedoelt. Dat is lastig als je iets vergeet, maar ook prettig: hetzelfde lijstje geeft morgen en over tien jaar precies hetzelfde resultaat.", "A computer thinks of nothing by itself. It follows a list of instructions, one by one, from top to bottom. Such a list is called a program. A recipe is a list like that too: first the flour, then the eggs. It does not skip anything either and never asks what you mean. That is awkward if you forget something, but also nice: the same list gives exactly the same result tomorrow and in ten years."],
      bouwer: ["Een programma is een rij opdrachten die de processor van boven naar beneden uitvoert. Elke opdracht is klein: toon een plaatje, wacht een seconde, tel één op. Door veel kleine opdrachten achter elkaar te zetten, doet het bordje iets groots.", "A program is a row of instructions that the processor carries out from top to bottom. Every instruction is small: show a picture, wait a second, add one. By putting many small instructions in a row, the board does something big."],
      maker: ["De processor haalt steeds de volgende opdracht uit het geheugen en voert hem uit. Een programmeertaal zoals Python is een leesbare manier om die opdrachten op te schrijven; een vertaler maakt er opdrachtgetallen van die de processor kent.", "The processor keeps fetching the next instruction from memory and carries it out. A programming language like Python is a readable way to write those instructions down; a translator turns them into instruction numbers that the processor knows."]
    },
    {
      kop: ["De volgorde telt", "The order matters"],
      tekst: ["Eerst je sokken, dan je schoenen. Andersom lukt niet. Bij een computer is het net zo: zet je wachten vóór het plaatje, dan zie je eerst niets. Een computer doet wat er staat, ook als dat niet is wat je bedoelde. Zo’n fout heet een bug. Bijna elk programma heeft er wel een paar. Je zoekt ze door rustig van boven naar beneden mee te lezen en bij elke regel te vragen wat er nu echt gebeurt.", "First your socks, then your shoes. The other way round does not work. A computer is the same: put the waiting before the picture, and at first you see nothing. A computer does what is written, even if that is not what you meant. Such a mistake is called a bug. Almost every program has a few. You find them by calmly reading along from top to bottom and asking at each line what really happens now."],
      bouwer: ["Een computer voert opdrachten uit in de volgorde waarin ze staan. Verwissel je twee regels, dan doet het programma iets anders. Een fout in een programma heet een bug. Zoeken en herstellen heet debuggen: je volgt het programma stap voor stap en kijkt waar het anders gaat dan je dacht.", "A computer carries out instructions in the order they are written. Swap two lines and the program does something else. A mistake in a program is called a bug. Finding and fixing it is called debugging: you follow the program step by step and look where it goes differently from what you expected."],
      maker: ["Een programma is deterministisch: met dezelfde invoer doet het elke keer precies hetzelfde. Daardoor kun je een bug terugvinden. Je zet het programma stap voor stap door, of laat tussendoor een waarde zien, en vergelijkt wat er gebeurt met wat je verwachtte.", "A program is deterministic: with the same input it does exactly the same every time. That is why you can track down a bug. You step through the program, or show a value along the way, and compare what happens with what you expected."]
    },
    {
      kop: ["Blokken en Python", "Blocks and Python"],
      tekst: ["Je schrijft een programma met blokken die je in elkaar schuift. Ernaast zie je dezelfde opdrachten in Python, een programmeertaal van woorden. Het zijn twee manieren om hetzelfde te zeggen, net als een tekening en een zin. Met blokken kun je geen typefout maken, en dat is fijn om mee te beginnen. Met woorden schrijf je sneller als een programma groter wordt. Je mag steeds wisselen, want de computer doet precies hetzelfde.", "You write a program with blocks that you snap together. Next to them you see the same instructions in Python, a programming language of words. They are two ways to say the same thing, like a drawing and a sentence. With blocks you cannot make a typing mistake, which is a nice way to start. With words you write faster once a program gets bigger. You can switch at any time, because the computer does exactly the same."],
      bouwer: ["Blokken zijn handig om te beginnen: een blok past alleen waar het hoort, dus je maakt geen tikfouten. Python is tekst en wordt veel gebruikt door echte programmeurs. Elk blok hoort bij een regel Python, zodat je die taal ongemerkt leert lezen.", "Blocks are handy to start with: a block only fits where it belongs, so you make no typing mistakes. Python is text and is used a lot by real programmers. Every block belongs to a line of Python, so you learn to read that language without noticing."],
      maker: ["Blokken en tekst zijn twee weergaven van dezelfde programmastructuur. De blokkenbewerker maakt er MicroPython van; die tekst gaat naar de micro:bit, waar een vertaler hem regel voor regel uitvoert. Wie de structuur snapt (volgorde, herhalen, als-dan), kan elke programmeertaal leren lezen.", "Blocks and text are two views of the same program structure. The block editor turns it into MicroPython; that text goes to the micro:bit, where a translator runs it line by line. Whoever understands the structure (order, repeating, if-then) can learn to read any programming language."]
    },
    {
      kop: ["Een voorbeeld: thee zetten", "An example: making tea"],
      tekst: ["Vraag je iemand om thee, dan snapt die wat je bedoelt. Een computer niet. Je moet alles zeggen: zet water op, wacht tot het kookt, doe een zakje in de beker, giet het water erop, wacht drie minuten en haal het zakje eruit. Vergeet je één stap, dan krijg je een beker heet water zonder thee. Probeer het eens met iemand die alles letterlijk doet, bijvoorbeeld bij het smeren van een boterham.", "Ask someone for tea and they understand what you mean. A computer does not. You have to say everything: put the water on, wait until it boils, put a bag in the mug, pour the water on it, wait three minutes and take the bag out. Forget one step and you get a mug of hot water without tea. Try it with someone who does everything literally, for example when making a sandwich."],
      bouwer: ["Een precieze rij stappen die altijd tot het goede resultaat leidt, heet een algoritme. Een programma is zo’n rij stappen in een taal die de computer kan uitvoeren. Elke stap moet zo duidelijk zijn dat er maar één manier is om hem te doen.", "A precise row of steps that always leads to the right result is called an algorithm. A program is such a row of steps in a language the computer can carry out. Every step has to be so clear that there is only one way to do it."],
      maker: ["Programmeertalen zijn met opzet streng: elke regel heeft één betekenis. Een mens vult gaten op met wat hij weet over thee; een processor heeft alleen de opdrachten. Daarom schrijven programmeurs de stappen vaak eerst in gewone taal uit en zetten ze die daarna om in code.", "Programming languages are strict on purpose: every line has one meaning. A person fills gaps with what they know about tea; a processor only has the instructions. That is why programmers often write the steps out in plain language first and then turn them into code."]
    },
    {
      kop: ["Herhalen in plaats van overschrijven", "Repeating instead of copying"],
      tekst: ["Wil je een lampje tien keer laten knipperen, dan kun je tien keer hetzelfde opschrijven. Korter is: herhaal tien keer: aan, wacht, uit, wacht. Een computer vindt herhalen niet saai. Hij doet hetzelfde net zo graag een miljoen keer, en elke keer precies even nauwkeurig. En wil je twintig keer knipperen, dan verander je één getal in plaats van tientallen regels bij te schrijven.", "If you want a light to blink ten times, you can write the same thing down ten times. Shorter is: repeat ten times: on, wait, off, wait. A computer does not find repeating boring. It does the same thing a million times just as happily, and every time exactly as carefully. And if you want twenty flashes, you change one number instead of adding dozens of lines."],
      bouwer: ["Een stuk programma dat steeds opnieuw wordt uitgevoerd, heet een lus. Een lus met een vast aantal keer telt mee hoe vaak hij al rondging. Een andere lus gaat door zolang iets waar is. Een lus zonder einde draait door tot de stroom eraf gaat.", "A piece of program that is carried out again and again is called a loop. A loop with a fixed number of times counts how often it has gone round. Another loop keeps going as long as something is true. A loop without an end keeps running until the power is switched off."],
      maker: ["In Python schrijf je for i in range(10): met de regels die herhaald worden eronder ingesprongen. De processor maakt daar een sprong van: aan het eind van het blok springt hij terug naar het begin, en een teller beslist wanneer hij stopt.", "In Python you write for i in range(10): with the lines to repeat indented below it. The processor turns that into a jump: at the end of the block it jumps back to the start, and a counter decides when it stops."]
    }
  ],
  proef: {
    w: "pv-dobbelsteen",
    kop: ["Een dobbelsteen op volgorde", "A dice in order"],
    tekst: ["Zo werkt een dobbelsteen op een micro:bit. Tik de opdrachten aan in de volgorde waarin het bordje ze uitvoert.", "This is how a dice works on a micro:bit. Tap the instructions in the order in which the board carries them out."],
    opdracht: ["Zet alle vier de opdrachten in de goede volgorde.", "Put all four instructions in the right order."]
  },
  vragen: [
    {
      q: ["Wat is een programma?", "What is a program?"],
      opts: [
        ["Een rij opdrachten die een computer één voor één uitvoert", "A row of instructions a computer runs one by one"],
        ["Een computer die zelf bedenkt wat hij als volgende doet", "A computer that thinks up by itself what to do next"],
        ["Een plaatje of tekst dat op een schermpje verschijnt", "A picture or text that appears on a little screen"],
        ["Een draadje dat de opdrachten naar het bordje brengt", "A wire that carries the instructions to the board"]
      ],
      a: 0,
      why: ["Een computer volgt het lijstje, van boven naar beneden. Zelf bedenkt hij niets.", "A computer follows the list, from top to bottom. It thinks of nothing by itself."]
    },
    {
      q: ["Je verwisselt twee regels in een programma. Wat gebeurt er?", "You swap two lines in a program. What happens?"],
      opts: [
        ["Het programma doet iets anders, want de volgorde telt", "The program does something else, because the order matters"],
        ["Niets, de computer zet ze zelf in de goede volgorde", "Nothing, the computer puts them back in the right order"],
        ["Het bordje loopt vast en moet opnieuw opstarten", "The board freezes and has to start up again"],
        ["Het programma wordt sneller, want het slaat een regel over", "The program gets faster, as it skips a line"]
      ],
      a: 0,
      why: ["De computer doet wat er staat, in die volgorde. Hij snapt niet wat je bedoelde.", "The computer does what is written, in that order. It does not understand what you meant."]
    },
    {
      q: ["Wat is het verschil tussen blokken en Python?", "What is the difference between blocks and Python?"],
      opts: [
        ["Het zijn twee manieren om dezelfde opdrachten op te schrijven", "They are two ways to write down the same instructions"],
        ["Blokken werken alleen op het scherm, Python alleen op het bordje", "Blocks only work on the screen, Python only on the board"],
        ["Python kan meer kleuren laten zien", "Python can show more colours"],
        ["Blokken zijn voor spelletjes, Python voor rekenen", "Blocks are for games, Python for calculating"]
      ],
      a: 0,
      why: ["Elk blok hoort bij een regel Python. Het programma is hetzelfde.", "Every block belongs to a line of Python. The program is the same."]
    }
  ],
  kern: [
    ["Een programma is een lijstje opdrachten die een computer één voor één uitvoert.", "A program is a list of instructions a computer carries out one by one."],
    ["De volgorde telt: dezelfde opdrachten in een andere volgorde doen iets anders.", "The order matters: the same instructions in a different order do something else."],
    ["Blokken en Python zijn twee manieren om dezelfde opdrachten op te schrijven.", "Blocks and Python are two ways to write down the same instructions."]
  ]
});
