import { les } from '../../les.ts';

export default les({
  slug: "vak-van-woorden-naar-opdrachtgetallen",
  titel: ["Van woorden naar opdrachtgetallen", "From words to instruction numbers"],
  doel: ["Vertaal zelf een programma van woorden naar de getallen die de computer leest, zoals een assembler dat doet.", "Translate a program yourself from words into the numbers the computer reads, the way an assembler does."],
  leer: ["Een opdrachtgetal bestaat uit vakjes: welk soort opdracht en welke plek. Een assembler vult die vakjes voor je in.", "An instruction number consists of fields: which kind of instruction and which place. An assembler fills in those fields for you."],
  kaarten: [
    {
      kop: ["Een opdracht is een getal met twee vakjes", "An instruction is a number with two fields"],
      tekst: ["Je computer leest alleen getallen van 8 bits. De bovenste 4 bits zeggen welke opdracht het is, de onderste 4 bits welke plek. Daarom is een opdrachtgetal 16 × het opdrachtnummer + de plek. Laad is opdracht 1, dus Laad plek 14 is 16 × 1 + 14 = 30. In bits: 0001 1110. Keer 16 is trouwens niets anders dan vier plekken opschuiven, zodat er rechts ruimte komt voor de plek.", "Your computer only reads 8-bit numbers. The top 4 bits say which instruction it is, the bottom 4 bits which place. That is why an instruction number is 16 × the instruction number + the place. Load is instruction 1, so Load place 14 is 16 × 1 + 14 = 30. In bits: 0001 1110. Times 16, by the way, is nothing other than shifting four places, so that room appears on the right for the place."],
      bouwer: ["De opdrachtsoort heet de opcode, de plek de operand of het adres. Bij jouw computer: opcode in bit 7–4, adres in bit 3–0. Met 4 bits opcode zijn er 16 mogelijke opdrachten, en met 4 bits adres 16 plekken.", "The kind of instruction is called the opcode, the place the operand or address. In your computer: opcode in bits 7–4, address in bits 3–0. With 4 opcode bits there are 16 possible instructions, and with 4 address bits 16 places."],
      maker: ["Zo’n vaste indeling heet het instructieformaat. Het bepaalt de hele machine: met 4 adresbits kan een programma nooit meer dan 16 plekken gebruiken. Echte processors lossen dat op met langere opdrachten, registers en adressen die in een register staan in plaats van in de opdracht.", "Such a fixed layout is called the instruction format. It shapes the whole machine: with 4 address bits a program can never use more than 16 places. Real processors solve that with longer instructions, registers and addresses held in a register instead of in the instruction."]
    },
    {
      kop: ["De chip pakt het getal uit", "The chip unpacks the number"],
      tekst: ["Als de computer een opdrachtgetal ophaalt, gaan de bovenste 4 draadjes naar de vertaler. Die zet precies de juiste stuurdraden aan, bijvoorbeeld lees uit het geheugen en zet in de rekenaar. De onderste 4 draadjes gaan rechtstreeks naar de adresdraden van het geheugen. Knippen kost de chip dus geen enkele stap: het zijn gewoon draadjes die een andere kant op gaan.", "When the computer fetches an instruction number, the top 4 wires go to the decoder. It switches on exactly the right control wires, for example read from memory and put into the calculator. The bottom 4 wires go straight to the address wires of the memory. So the cutting does not cost the chip a single step: they are simply wires going in a different direction."],
      bouwer: ["Dit is decoderen: de opcode wordt omgezet in stuursignalen voor de besturing. Het opdrachtregister houdt het getal vast zolang de opdracht duurt; de programmateller wijst al naar de volgende.", "This is decoding: the opcode is turned into control signals for the control unit. The instruction register holds the number while the instruction lasts; the program counter already points to the next one."],
      maker: ["De besturing kan bedraad zijn (logica direct uit de opcode, snel) of met microcode (een klein geheugen met per opdracht een reeks stuurwoorden, flexibel). Jouw computer gebruikt in feite microcode: de EEPROM vertaalt opcode plus stap naar stuurdraden.", "The control can be hardwired (logic directly from the opcode, fast) or microcoded (a small memory with a sequence of control words per instruction, flexible). Your computer in effect uses microcode: the EEPROM translates opcode plus step into control wires."]
    },
    {
      kop: ["Een programma dat vertaalt", "A program that translates"],
      tekst: ["Getallen uitrekenen is saai en je maakt snel een fout. Daarom schrijven mensen een programma dat het doet: je typt Laad 14, en het programma schrijft 30. Je mag ook namen geven aan plekken, zoals teller, zodat je niet hoeft te onthouden dat de teller op plek 14 staat. Zo’n vertaler heet een assembler. Verschuift er later iets, dan rekent hij alle plekken opnieuw uit, en hoef jij niets na te lopen.", "Working out numbers is boring and mistakes come easily. That is why people write a program that does it: you type Load 14, and the program writes 30. You may also give names to places, such as counter, so you do not need to remember that the counter is at place 14. Such a translator is called an assembler. If something shifts later, it works out all the places again, and you do not have to check anything."],
      bouwer: ["Zo’n programma heet een assembler; de taal met woorden heet assembly. Een naam voor een plek heet een label. De assembler leest het programma twee keer: eerst om alle labels hun plek te geven, daarna om de getallen te schrijven.", "Such a program is called an assembler; the language with words is called assembly. A name for a place is called a label. The assembler reads the program twice: first to give all labels their place, then to write the numbers."],
      maker: ["De eerste ronde bouwt een symbooltabel (label → adres); de tweede ronde codeert elke regel en vult de adressen in. Zo kun je ook vooruit springen naar een label dat pas later in het programma staat. Een linker doet later hetzelfde over meerdere bestanden heen.", "The first pass builds a symbol table (label → address); the second pass encodes each line and fills in the addresses. That way you can also jump forward to a label that only appears later in the program. A linker later does the same across several files."]
    },
    {
      kop: ["Een lus in getallen", "A loop in numbers"],
      tekst: ["Een aftelprogramma: Laad plek 14, Toon, Min plek 15, Spring als over naar plek 1, Stop. In getallen: 16 × 1 + 14 = 30, dan 16 × 5 = 80, dan 16 × 3 + 15 = 63, dan 16 × 7 + 1 = 113 en tot slot 0. Op plek 14 staat het startgetal, op plek 15 de 1 die er elke ronde af gaat. Zet er 3 op plek 14 en je ziet 3, 2, 1 voorbijkomen. Vijf getallen, en toch een programma dat elk aantal kan aftellen.", "A countdown program: Load place 14, Show, Minus place 15, Jump if over to place 1, Stop. In numbers: 16 × 1 + 14 = 30, then 16 × 5 = 80, then 16 × 3 + 15 = 63, then 16 × 7 + 1 = 113 and finally 0. Place 14 holds the starting number, place 15 the 1 that goes off every round. Put a 3 in place 14 and you see 3, 2, 1 go by. Five numbers, and yet a program that can count down from any amount."],
      bouwer: ["Spring als over is een voorwaardelijke sprong: hij kijkt naar de overloopvlag van de vorige som. Zolang het aftellen niet onder nul gaat, springt hij terug naar plek 1. Met labels schrijf je Spring als over naar lus, en vult de assembler 1 in.", "Jump if over is a conditional jump: it looks at the overflow flag of the previous sum. As long as the countdown does not go below zero, it jumps back to place 1. With labels you write Jump if over to loop, and the assembler fills in 1."],
      maker: ["Bij aftrekken als optellen van het tweecomplement is de carry 1 zolang er geen lening nodig is. De vlag is dus een bijproduct van de opteller. Echte processors hebben vier vlaggen (nul, negatief, carry, overloop) en sprongen op combinaties ervan, zoals groter-dan met of zonder teken.", "With subtraction as adding the two’s complement, the carry is 1 as long as no borrow is needed. So the flag is a by-product of the adder. Real processors have four flags (zero, negative, carry, overflow) and jumps on combinations of them, such as greater-than signed or unsigned."]
    },
    {
      kop: ["Zo doen echte processors het", "How real processors do it"],
      tekst: ["Een processor in je telefoon gebruikt opdrachten van 32 bits. Daarin zitten meer vakjes: het soort opdracht, welke twee kastjes erin gaan, in welk kastje het antwoord komt, en soms een getal. Het idee is hetzelfde als bij jouw computer, alleen met meer vakjes en meer bits. Omdat elk vakje op een vaste plek zit, kan de chip ze allemaal tegelijk lezen, nog voor hij precies weet wat hij moet doen.", "A processor in your phone uses 32-bit instructions. They contain more fields: the kind of instruction, which two boxes go in, which box gets the answer, and sometimes a number. The idea is the same as in your computer, just with more fields and more bits. Because each field sits in a fixed place, the chip can read them all at once, even before it knows exactly what it has to do."],
      bouwer: ["Bij RISC-V en ARM zijn alle opdrachten 32 bits met vaste vakjes, wat het decoderen snel maakt. De x86 in de meeste laptops heeft opdrachten van 1 tot 15 bytes; die worden in de chip eerst vertaald naar eenvoudige interne opdrachten.", "With RISC-V and ARM all instructions are 32 bits with fixed fields, which makes decoding fast. The x86 in most laptops has instructions of 1 to 15 bytes; inside the chip those are first translated into simple internal instructions."],
      maker: ["RISC-V addi x1, x0, 5 (x1 = 0 + 5) is in bits: getal 5 (12 bits) | bron x0 (5) | functie 000 (3) | doel x1 (5) | opcode 0010011 (7) = 0x00500093. Met 5 bits per register zijn er 32 registers. Zo’n vast formaat laat de decoder in één tik alle vakjes tegelijk lezen.", "RISC-V addi x1, x0, 5 (x1 = 0 + 5) in bits is: number 5 (12 bits) | source x0 (5) | function 000 (3) | destination x1 (5) | opcode 0010011 (7) = 0x00500093. With 5 bits per register there are 32 registers. Such a fixed format lets the decoder read all fields in one tick."]
    },
    {
      kop: ["Van gewone taal naar getallen", "From ordinary language to numbers"],
      tekst: ["Bijna niemand schrijft nog opdrachtgetallen of zelfs woorden zoals Laad. Je schrijft in een programmeertaal, of je laat een AI dat doen. Een vertaalprogramma maakt daar woorden zoals Laad en Plus van, en de assembler maakt er getallen van. Wat de chip uiteindelijk leest, zijn altijd zulke getallen. Eén regel in zo’n taal wordt er al gauw tien.", "Hardly anyone still writes instruction numbers or even words like Load. You write in a programming language, or you let an AI do it. A translation program turns that into words like Load and Plus, and the assembler turns those into numbers. What the chip finally reads is always numbers like these. One line in such a language easily becomes ten."],
      bouwer: ["De keten is: broncode → compiler → assembly → assembler → objectcode → linker → programmabestand → lader → geheugen. Talen als Python slaan een deel over: een interpreter leest de code en voert hem stap voor stap uit, en is zelf weer een programma in machinecode.", "The chain is: source code → compiler → assembly → assembler → object code → linker → program file → loader → memory. Languages like Python skip part of it: an interpreter reads the code and runs it step by step, and is itself a program in machine code."],
      maker: ["Een compiler optimaliseert onderweg: hij houdt getallen in registers, haalt berekeningen uit lussen en kiest de snelste opdrachten. Een JIT-compiler doet dat pas tijdens het draaien, met kennis van welke paden echt gebruikt worden. Met een disassembler zie je de getallen weer als woorden.", "A compiler optimises along the way: it keeps numbers in registers, moves calculations out of loops and picks the fastest instructions. A JIT compiler does that only while running, knowing which paths are actually used. With a disassembler you see the numbers as words again."]
    },
    {
      kop: ["Een naam in plaats van een plek", "A name instead of a place"],
      tekst: ["In een programma spring je soms terug naar plek 1. Maar zet je er vooraan een regel bij, dan schuift alles één plek op. De sprong wijst dan naar de verkeerde opdracht. Daarom geef je een plek liever een naam, zoals begin. Het vertaalprogramma telt zelf uit op welke plek begin terechtkomt, en vult het juiste nummer in. Zo voorkom je een gemene fout.", "In a program you sometimes jump back to place 1. But if you add a line at the front, everything shifts one place. The jump then points to the wrong instruction. That is why you would rather give a place a name, such as start. The translating program counts by itself which place start ends up at, and fills in the right number. That way you avoid a nasty mistake."],
      bouwer: ["Zo’n naam heet een label. Het vertaalprogramma (assembler) leest het programma twee keer. De eerste keer telt het de plekken en onthoudt het bij elk label het adres. De tweede keer maakt het de opdrachtgetallen, en vult bij Spring begin het onthouden adres in. Zo kun je regels toevoegen zonder zelf alle sprongen na te rekenen.", "Such a name is called a label. The translating program (assembler) reads the program twice. The first time it counts the places and remembers the address for each label. The second time it makes the instruction numbers, and fills in the remembered address for Jump start. That way you can add lines without recalculating all the jumps yourself."],
      maker: ["Een assembler met twee rondes bouwt in pass 1 een symbooltabel (label → adres) door een locatieteller op te hogen met de lengte van elke instructie; pass 2 codeert de instructies en lost symbolen op. Bij relatieve sprongen wordt de offset t.o.v. de programmateller ingevuld. Een linker doet hetzelfde over meerdere objectbestanden met relocatie-informatie.", "A two-pass assembler builds a symbol table (label → address) in pass 1 by advancing a location counter by the length of each instruction; pass 2 encodes the instructions and resolves symbols. For relative jumps the offset from the program counter is filled in. A linker does the same across several object files using relocation information."]
    }
  ],
  proef: {
    w: "codeer",
    kop: ["Proefje: wees de assembler", "Try it: be the assembler"],
    tekst: ["Hier staat het aftelprogramma in woorden. Kies voor elke regel het goede opdrachtgetal: 16 × het opdrachtnummer + de plek. Laad 1, Min 3, Toon 5, Spring als over 7, Stop 0.", "Here is the countdown program in words. Choose the right instruction number for each line: 16 × the instruction number + the place. Load 1, Minus 3, Show 5, Jump if over 7, Stop 0."],
    opdracht: ["Vertaal alle vijf de regels goed.", "Translate all five lines correctly."]
  },
  vragen: [
    {
      q: ["Plus is opdracht 2. Welk opdrachtgetal hoort bij Plus plek 9?", "Plus is instruction 2. Which instruction number belongs to Plus place 9?"],
      opts: [
        ["41", "41"],
        ["29", "29"],
        ["18", "18"],
        ["11", "11"]
      ],
      a: 0,
      why: ["16 × 2 + 9 = 32 + 9 = 41.", "16 × 2 + 9 = 32 + 9 = 41."]
    },
    {
      q: ["De computer leest opdrachtgetal 99. Wat moet hij doen? (Spring is opdracht 6.)", "The computer reads instruction number 99. What must it do? (Jump is instruction 6.)"],
      opts: [
        ["Springen naar plek 3", "Jump to place 3"],
        ["Springen naar plek 9", "Jump to place 9"],
        ["Laden van plek 99", "Load from place 99"],
        ["Stoppen", "Stop"]
      ],
      a: 0,
      why: ["99 = 16 × 6 + 3: opdracht 6 (Spring) en plek 3.", "99 = 16 × 6 + 3: instruction 6 (Jump) and place 3."]
    },
    {
      q: ["Waarom geef je in een assembler namen aan plekken?", "Why do you give names to places in an assembler?"],
      opts: [
        ["Dan hoef je niet zelf te tellen op welke plek iets staat", "Then you do not have to count yourself which place something is at"],
        ["Dan rekent de computer sneller, want namen zijn korter dan getallen", "Then the computer calculates faster, because names are shorter than numbers"],
        ["Anders past het programma niet in het geheugen", "Otherwise the program does not fit in memory"],
        ["De chip kan alleen namen lezen", "The chip can only read names"]
      ],
      a: 0,
      why: ["De assembler zoekt de plek van elke naam op en vult het getal in.", "The assembler looks up the place of every name and fills in the number."]
    },
    {
      q: ["Hoeveel plekken kun je aanwijzen met een adres van 4 bits?", "How many places can you point to with a 4-bit address?"],
      opts: [
        ["16", "16"],
        ["4", "4"],
        ["8", "8"],
        ["256", "256"]
      ],
      a: 0,
      why: ["Elke bit verdubbelt het aantal: 2 × 2 × 2 × 2 = 16.", "Every bit doubles the number: 2 × 2 × 2 × 2 = 16."]
    }
  ],
  kern: [
    ["Een opdrachtgetal heeft vakjes: welke opdracht en welke plek.", "An instruction number has fields: which instruction and which place."],
    ["De bovenste bits gaan naar de vertaler, die de juiste stuurdraden aanzet.", "The top bits go to the translator, which switches on the right control wires."],
    ["Een assembler is een programma dat woorden als Laad 14 in die vakjes invult.", "An assembler is a program that fills those fields from words like Load 14."]
  ],
  gebouwd: {
    slug: "de-computer-op-je-scherm",
    wat: ["In je computer op het scherm typte je opdrachtgetallen zoals 20 en 80 met de hand. Nu zie je hoe dat vertalen werkt.", "In your computer on the screen you typed instruction numbers like 20 and 80 by hand. Now you see how that translating works."]
  }
});
