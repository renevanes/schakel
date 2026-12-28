import { les } from '../../les.ts';

export default les({
  slug: "geschiedenis-een-programma-in-het-geheugen",
  titel: ["Een programma in het geheugen", "A program in memory"],
  doel: ["Ontdek waarom het zo’n grote stap was om het programma in hetzelfde geheugen te zetten als de getallen.", "Discover why it was such a big step to put the program in the same memory as the numbers."],
  leer: ["De eerste elektronische computers moest je opnieuw bedraden voor elke taak. Sinds 1948 staat het programma als getallen in het geheugen: een ander programma is dan een paar getallen veranderen.", "The first electronic computers had to be rewired for every task. Since 1948 the program has been stored as numbers in memory: another program then means changing a few numbers."],
  kaarten: [
    {
      kop: ["Een computer van kabels", "A computer of cables"],
      tekst: ["De ENIAC uit 1945 rekende duizend keer sneller dan een machine met relais. Maar zijn programma zat in kabels en draaiknoppen. Wilde je iets anders laten uitrekenen, dan moesten mensen dagenlang kabels omsteken. Het rekenen zelf duurde daarna soms maar een paar tellen. Je had dus een razendsnelle machine die het grootste deel van de week stilstond, omdat mensen met stekkers in de weer waren.", "The ENIAC of 1945 calculated a thousand times faster than a machine with relays. But its program lived in cables and turning knobs. If you wanted it to work out something else, people had to replug cables for days. The calculating itself then sometimes took only a few seconds. So you had a lightning-fast machine that stood still for most of the week, because people were busy with plugs."],
      bouwer: ["De ENIAC bestond uit losse rekenkasten die je met kabels aan elkaar koppelde. Hoe de kabels liepen, bepaalde de volgorde van de stappen. Het programma was dus de bedrading zelf.", "The ENIAC consisted of separate calculating cabinets that you linked together with cables. How the cables ran decided the order of the steps. So the program was the wiring itself."],
      maker: ["De ENIAC rekende decimaal met ringen van tien buizen per cijfer en had maar twintig getallen van tien cijfers als werkgeheugen. Een nieuw programma ontwerpen en insteken kostte weken; het rekenen zelf duurde daarna soms maar seconden.", "The ENIAC calculated in decimal with rings of ten tubes per digit and had only twenty ten-digit numbers as working memory. Designing and plugging in a new program took weeks; the calculating itself sometimes took only seconds afterwards."]
    },
    {
      kop: ["De eerste programmeurs", "The first programmers"],
      tekst: ["Zes vrouwen leerden de ENIAC programmeren, zonder handleiding, uit de tekeningen van de machine. Ze bedachten op papier welke kast wat moest doen en staken dan de kabels. Ze vonden ook fouten door de machine stap voor stap te laten rekenen. Toen de machine aan de pers werd getoond, noemde niemand hun namen. Pas tientallen jaren later kregen Betty Holberton, Jean Bartik en de vier anderen de eer die ze verdienden.", "Six women learned to program the ENIAC, without a manual, from the drawings of the machine. They worked out on paper which cabinet had to do what and then plugged in the cables. They also found mistakes by letting the machine calculate step by step. When the machine was shown to the press, nobody mentioned their names. Only decades later did Betty Holberton, Jean Bartik and the four others get the credit they deserved."],
      bouwer: ["Kathleen McNulty, Jean Jennings, Betty Snyder, Marlyn Wescoff, Frances Bilas en Ruth Lichterman deden het werk dat nu een programmeur doet: een berekening opdelen in kleine stappen. Lang werden ze niet genoemd als de computer werd getoond.", "Kathleen McNulty, Jean Jennings, Betty Snyder, Marlyn Wescoff, Frances Bilas and Ruth Lichterman did the work a programmer does now: splitting a calculation into small steps. For a long time they were not named when the computer was shown."],
      maker: ["Ze gebruikten de stap-voor-stapknop van de ENIAC om een programma één puls per keer te volgen: het begin van debuggen. Betty Snyder ontwierp later mee aan programmeertalen voor de UNIVAC.", "They used the step button of the ENIAC to follow a program one pulse at a time: the start of debugging. Betty Snyder later helped design programming languages for the UNIVAC."]
    },
    {
      kop: ["Het programma ook in het geheugen", "The program in memory too"],
      tekst: ["In 1945 schreven John von Neumann en anderen op hoe het beter kon. Een opdracht is ook maar een getal. Zet je de opdrachten in hetzelfde geheugen als de getallen, dan haalt de machine ze zelf op, één voor één. Een ander programma is dan geen kabelwerk meer, maar andere getallen in het geheugen. Het lijkt op een kok die zijn recept niet meer uit het hoofd kent, maar het van een kaartje leest: geef hem een ander kaartje, en hij maakt iets anders.", "In 1945 John von Neumann and others wrote down how it could be done better. An instruction is just a number too. Put the instructions in the same memory as the numbers, and the machine fetches them itself, one by one. Another program is then no longer cabling, but other numbers in memory. It is like a cook who no longer knows the recipe by heart, but reads it from a card: hand over another card, and something else gets made."],
      bouwer: ["Dit heet de Von Neumann-architectuur: één geheugen voor programma en gegevens, een rekeneenheid en een besturing die steeds een opdracht ophaalt en uitvoert. Jouw 8-bit computer is zo gebouwd.", "This is called the von Neumann architecture: one memory for program and data, an arithmetic unit and a control part that keeps fetching and carrying out an instruction. Your 8-bit computer is built that way."],
      maker: ["Het rapport over de EDVAC (1945) beschreef het opgeslagen programma. Het idee ging ook terug op Turings universele machine en op de ontwerpers van de ENIAC zelf. Omdat programma en gegevens dezelfde weg naar de processor delen, is die weg vaak de vertragende factor.", "The report on the EDVAC (1945) described the stored program. The idea also went back to Turing’s universal machine and to the ENIAC designers themselves. Because program and data share the same path to the processor, that path is often the slowing factor."]
    },
    {
      kop: ["Het eerste programma uit het geheugen", "The first program from memory"],
      tekst: ["Op 21 juni 1948 rekende in Manchester een kleine proefmachine, de Baby, als eerste een programma uit zijn eigen elektronische geheugen. Het geheugen was een beeldbuis met puntjes erop: een puntje of een streepje was een 1 of een 0. Het programma zocht 52 minuten naar de grootste deler van een getal. Een moderne telefoon doet diezelfde som in een oogwenk, maar toen was het een doorbraak.", "On 21 June 1948 a small test machine in Manchester, the Baby, was the first to run a program from its own electronic memory. The memory was a picture tube with dots on it: a dot or a dash was a 1 or a 0. The program searched for 52 minutes for the largest divisor of a number. A modern phone does the same sum in the blink of an eye, but at the time it was a breakthrough."],
      bouwer: ["Het geheugen van de Baby had 32 rijen van 32 bits. Je kon de bits op een tweede beeldbuis zien oplichten. Het programma bestond uit 17 opdrachten en zocht de grootste deler van 2 tot de macht 18, behalve dat getal zelf.", "The Baby’s memory had 32 rows of 32 bits. You could see the bits light up on a second picture tube. The program consisted of 17 instructions and searched for the largest divisor of 2 to the power 18 other than the number itself."],
      maker: ["Het geheugen was een Williams-buis: lading op het scherm van een beeldbuis, die steeds opnieuw gelezen en teruggeschreven moest worden voordat ze weglekte. Hetzelfde verversen doet een DRAM-chip nu nog.", "The memory was a Williams tube: charge on the screen of a picture tube, which had to be read and written back over and over before it leaked away. A DRAM chip still does the same refreshing today."]
    },
    {
      kop: ["Halen en doen, steeds opnieuw", "Fetch and do, over and over"],
      tekst: ["Een computer met het programma in zijn geheugen doet steeds hetzelfde. Hij haalt de opdracht op de plek waar zijn teller staat. Hij voert hem uit. Hij zet de teller één verder. Een sprongopdracht zet de teller ergens anders neer, zodat hij kan herhalen of kiezen. Dat rondje heet halen en uitvoeren. Een telefoon doet het miljarden keren per seconde, de Baby ongeveer zevenhonderd keer. Verder is er in al die jaren verrassend weinig veranderd.", "A computer with the program in its memory always does the same thing. It fetches the instruction at the place where its counter points. It carries it out. It moves the counter on by one. A jump instruction puts the counter somewhere else, so it can repeat or choose. That loop is called fetch and execute. A phone does it billions of times per second, the Baby about seven hundred times. Apart from that, surprisingly little has changed in all those years."],
      bouwer: ["De teller heet de programmateller. Ophalen en uitvoeren heet de fetch-execute-cyclus. De EDSAC in Cambridge, uit 1949, was de eerste die zo elke dag echt werk deed voor onderzoekers.", "The counter is called the program counter. Fetching and carrying out is called the fetch-execute cycle. The EDSAC in Cambridge, from 1949, was the first to do real work for researchers that way every day."],
      maker: ["Omdat opdrachten gewone getallen zijn, kan een programma zichzelf veranderen of een ander programma inladen en starten. Zo werken een vertaalprogramma en een besturingssysteem: het ene programma maakt of laadt het andere.", "Because instructions are ordinary numbers, a program can change itself or load and start another program. That is how a translator program and an operating system work: one program makes or loads the other."]
    },
    {
      kop: ["Waarom dit zo’n grote stap was", "Why this was such a big step"],
      tekst: ["Met het programma in het geheugen werd één machine geschikt voor elk werk. Of je nu een rekening maakt, een spel speelt of een brief schrijft, het is steeds een ander programma op dezelfde computer. Jouw computer werkt ook zo: je verandert het programma door andere getallen in de geheugenchip te zetten, niet door draadjes te verleggen. Dat is ook hoe een app installeren werkt.", "With the program in memory one machine became suitable for every job. Whether you make a bill, play a game or write a letter, it is always a different program on the same computer. Your computer works that way too: you change the program by putting other numbers in the memory chip, not by moving wires. That is also how installing an app works."],
      bouwer: ["Het verschil tussen hardware en software is hier compleet: de hardware haalt en doet, de software is een rij getallen. Daardoor kan een programma ook gekopieerd, gedeeld en verbeterd worden zonder iets te bouwen.", "The difference between hardware and software is complete here: the hardware fetches and does, the software is a row of numbers. That is why a program can also be copied, shared and improved without building anything."],
      maker: ["Niet alle computers delen één geheugen: veel kleine microcontrollers hebben gescheiden geheugens voor programma en gegevens, de Harvard-architectuur. Ook daar staat het programma als getallen in een geheugen, alleen in een ander.", "Not all computers share one memory: many small microcontrollers have separate memories for program and data, the Harvard architecture. There too the program is stored as numbers in a memory, just in a different one."]
    },
    {
      kop: ["EDSAC: elke dag aan het werk", "EDSAC: at work every day"],
      tekst: ["De Baby liet zien dat het kon. Maar de eerste computer met het programma in het geheugen die elke dag echt werk deed, stond in Cambridge in Engeland: de EDSAC. Vanaf mei 1949 rekende hij voor onderzoekers. Het team maakte er ook een bibliotheek bij: een la met kleine stukjes programma die iedereen kon hergebruiken, zoals een wortel uitrekenen.", "The Baby showed that it could be done. But the first computer with the program in memory that really did work every day was in Cambridge in England: the EDSAC. From May 1949 it calculated for researchers. The team also made a library for it: a drawer with small pieces of program that everyone could reuse, such as working out a square root."],
      bouwer: ["EDSAC, gebouwd door het team van Maurice Wilkes, draaide zijn eerste programma op 6 mei 1949. Zijn geheugen bestond uit buizen met kwik. Het team bedacht de subroutine: een stukje programma dat je vanuit verschillende plekken aanroept en dat daarna terugspringt. Die bibliotheek van subroutines werd in 1951 een van de eerste boeken over programmeren.", "EDSAC, built by Maurice Wilkes’s team, ran its first program on 6 May 1949. Its memory consisted of tubes of mercury. The team came up with the subroutine: a piece of program you call from different places and that then jumps back. That library of subroutines became one of the first books about programming in 1951."],
      maker: ["EDSAC had 512 woorden van 18 bits in kwikvertragingslijnen en voerde circa 600 instructies per seconde uit. De sprong-terug-truc van David Wheeler gaf een subroutine haar terugkeeradres, de basis van call en return. Wilkes, Wheeler en Gill publiceerden in 1951 het eerste programmeerboek. Wilkes bedacht in 1951 ook microprogrammering.", "EDSAC had 512 words of 18 bits in mercury delay lines and executed about 600 instructions per second. David Wheeler’s jump trick gave a subroutine its return address, the basis of call and return. Wilkes, Wheeler and Gill published the first programming textbook in 1951. Wilkes also invented microprogramming in 1951."]
    }
  ],
  proef: {
    w: "geheugenprogramma",
    kop: ["Verander het programma, niet de kabels", "Change the program, not the cables"],
    tekst: ["In het geheugen staan vier opdrachten. Tik op Doe een stap om ze één voor één te halen en te doen. Tik daarna op een opdracht om hem te veranderen, en laat het nieuwe programma lopen.", "Memory holds four instructions. Tap Do a step to fetch and do them one by one. Then tap an instruction to change it, and run the new program."],
    opdracht: ["Laat het programma lopen, verander één opdracht en laat het nieuwe programma lopen.", "Run the program, change one instruction and run the new program."]
  },
  vragen: [
    {
      q: ["Hoe kreeg je de ENIAC zover dat hij iets anders uitrekende?", "How did you get the ENIAC to work out something else?"],
      opts: [
        ["Door dagenlang kabels om te steken en knoppen te draaien", "By replugging cables and turning knobs for days"],
        ["Door een ander getal in zijn geheugen te zetten, zoals nu", "By putting another number into its memory, as we do now"],
        ["Door een nieuwe stapel ponskaarten in de lezer te stoppen", "By putting a new stack of punched cards into the reader"],
        ["Door hem opnieuw op te starten", "By restarting it"]
      ],
      a: 0,
      why: ["Het programma van de ENIAC was de bedrading zelf. Pas later kwam het programma als getallen in het geheugen.", "The program of the ENIAC was the wiring itself. Only later did the program come as numbers in memory."]
    },
    {
      q: ["Wat is er zo slim aan het programma in hetzelfde geheugen als de getallen?", "What is so clever about the program being in the same memory as the numbers?"],
      opts: [
        ["Een ander programma is dan alleen andere getallen, zonder iets om te bouwen", "Another program is then just other numbers, without rebuilding anything"],
        ["Het geheugen wordt er groter door, zodat er veel meer getallen in passen", "It makes the memory bigger, so that many more numbers fit in it"],
        ["De computer heeft dan geen stroom meer nodig om het programma te bewaren", "The computer then needs no current any more to keep the program"],
        ["Je kunt dan nooit meer een fout maken, want de computer controleert alles", "You can then never make a mistake again, because the computer checks everything"]
      ],
      a: 0,
      why: ["De machine haalt zelf de opdrachten op. Wie het programma verandert, verandert alleen wat er in het geheugen staat.", "The machine fetches the instructions itself. Whoever changes the program only changes what is in memory."]
    },
    {
      q: ["Wat doet een computer met het programma in zijn geheugen steeds opnieuw?", "What does a computer with the program in its memory do over and over?"],
      opts: [
        ["Een opdracht halen, hem uitvoeren en de teller één verder zetten", "Fetch an instruction, carry it out and move the counter on by one"],
        ["Alle opdrachten tegelijk uitvoeren, zodat hij sneller klaar is", "Carry out all instructions at once, so that it finishes sooner"],
        ["Wachten tot iemand een kabel omsteekt voor de volgende stap", "Wait until someone replugs a cable for the next step"],
        ["Het geheugen wissen en de getallen opnieuw inlezen", "Erase the memory and read the numbers in again"]
      ],
      a: 0,
      why: ["Halen en doen, steeds opnieuw. Een sprong zet de teller ergens anders neer, zodat hij kan herhalen of kiezen.", "Fetch and do, over and over. A jump puts the counter somewhere else, so it can repeat or choose."]
    }
  ],
  kern: [
    ["De ENIAC moest je voor elk nieuw programma opnieuw bedraden.", "The ENIAC had to be rewired for every new program."],
    ["Sinds 1948 staat het programma als getallen in hetzelfde geheugen als de gegevens.", "Since 1948 the program has been stored as numbers in the same memory as the data."],
    ["Een computer haalt steeds een opdracht op, voert hem uit en zet de teller één verder.", "A computer keeps fetching an instruction, carrying it out and moving the counter on by one."]
  ],
  gebouwd: {
    slug: "halen-en-doen",
    wat: ["Bij Halen en doen haalde jouw computer een opdracht uit de geheugenchip en voerde hem uit, stap voor stap. Dat is precies het idee van het programma in het geheugen.", "In Fetch and do your computer fetched an instruction from the memory chip and carried it out, step by step. That is exactly the idea of the program in memory."]
  }
});
