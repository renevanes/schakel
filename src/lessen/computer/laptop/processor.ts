import { les } from '../../les.ts';

export default les({
  slug: "pc-processor",
  titel: ["De processor van je laptop", "The processor in your laptop"],
  doel: ["Vergelijk jouw 8-bit computer met de processor in een laptop.", "Compare your 8-bit computer with the processor in a laptop."],
  leer: ["Wat kernen, gigahertz en 64-bit betekenen, en dat het idee hetzelfde is als bij jouw computer.", "What cores, gigahertz and 64-bit mean, and that the idea is the same as in your computer."],
  kaarten: [
    {
      kop: ["Hetzelfde idee", "The same idea"],
      tekst: ["De processor (CPU) in een laptop doet wat jouw computer van Schakel doet: een opdracht ophalen uit het geheugen, uitvoeren, en door naar de volgende. Halen en doen, tik na tik. Alleen kent hij veel meer opdrachten, en zijn er slimmigheden toegevoegd om niet te hoeven wachten. Maar zou je hem miljarden keren vertragen, dan zag je precies hetzelfde gebeuren als bij de lampjes op jouw prikbord. Dat maakt jouw computer zo leerzaam: niets is verstopt.", "The processor (CPU) in a laptop does what your Schakel computer does: fetch an instruction from memory, carry it out, and move on to the next. Fetch and do, tick after tick. It only knows many more instructions, and clever tricks have been added so that it does not have to wait. But if you slowed it down billions of times, you would see exactly the same happen as with the lights on your breadboard. That makes your computer so instructive: nothing is hidden."],
      bouwer: ["Ophalen heet fetch en uitvoeren heet execute. Daartussen zit nog het uitzoeken wat de opdracht betekent: decode. Een laptopprocessor doet die stappen als aan een lopende band. Terwijl hij de ene opdracht uitvoert, haalt hij de volgende al op.", "Getting an instruction is called fetch and doing it is called execute. In between comes working out what the instruction means: decode. A laptop processor does these steps like an assembly line. While it executes one instruction, it already fetches the next."],
      maker: ["Elke CPU draait de fetch-execute-cyclus: de programmateller wijst een adres aan, de opdracht gaat naar het opdrachtregister, de decoder zet de stuurdraadjes en de ALU rekent. Jouw computer doet dat in twee klokpulsen per opdracht.", "Every CPU runs the fetch-execute cycle: the program counter points at an address, the instruction goes to the instruction register, the decoder sets the control lines and the ALU calculates. Your computer does that in two clock pulses per instruction."]
    },
    {
      kop: ["Sneller tikken (gigahertz)", "Ticking faster (gigahertz)"],
      tekst: ["Jouw tikker tikt ongeveer één keer per seconde. Een laptop tikt drie tot vijf miljard keer per seconde. Eén miljard tikken per seconde heet een gigahertz (GHz). In één tik komt het licht niet eens tien centimeter ver. Alles in de chip moet daarom dicht bij elkaar zitten. Wordt hij te warm of heeft hij weinig te doen, dan tikt hij vanzelf langzamer. Alleen op gigahertz vergelijken zegt trouwens niet alles: het telt ook hoeveel hij per tik doet.", "Your ticker ticks about once a second. A laptop ticks three to five billion times a second. One billion ticks per second is called a gigahertz (GHz). In one tick light does not even travel ten centimetres. So everything in the chip has to sit close together. If it gets too warm or has little to do, it ticks more slowly by itself. Comparing only gigahertz does not say everything, by the way: how much it does per tick counts too."],
      bouwer: ["De tikker heet in een chip de klok, en het tempo meet je in hertz (Hz): tikken per seconde. Reken maar mee: bij 4 gigahertz duurt één tik een kwart miljardste seconde. Jouw computer op 1 hertz zou over dezelfde vier miljard tikken ruim 126 jaar doen.", "In a chip the ticker is called the clock, and you measure the pace in hertz (Hz): ticks per second. Do the sum: at 4 gigahertz one tick takes a quarter of a billionth of a second. Your computer at 1 hertz would need over 126 years for the same four billion ticks."],
      maker: ["Jouw 555-klok draait op circa 1 Hz, een laptop-CPU op 3 tot 5 GHz, dus een tik duurt een paar tienden van een miljardste seconde. De klok kan niet sneller dan een signaal nodig heeft om door de traagste rij poorten te lopen.", "Your 555 clock runs at about 1 Hz, a laptop CPU at 3 to 5 GHz, so one tick lasts a few tenths of a billionth of a second. The clock cannot go faster than a signal needs to pass through the slowest row of gates."]
    },
    {
      kop: ["Bredere getallen (64-bit)", "Wider numbers (64-bit)"],
      tekst: ["Jouw computer rekent met 8 lampjes tegelijk: getallen tot 255. Een laptop rekent met 64 bits tegelijk. Dat zijn getallen tot ruim 18 triljoen, in één tik. Jouw computer kan zulke grote getallen ook aan, maar dan in acht stukjes na elkaar, met steeds onthouden wat er overbleef. Dat is het verschil tussen acht keer lopen met een emmertje en één keer met een kruiwagen. Vooral bij foto’s, geluid en grote bestanden merk je dat.", "Your computer works with 8 lights at once: numbers up to 255. A laptop works with 64 bits at once. That is numbers up to more than 18 quintillion, in one tick. Your computer can handle such big numbers too, but in eight pieces one after another, each time remembering what was left. That is the difference between walking eight times with a small bucket and once with a wheelbarrow. You notice it most with photos, sound and large files."],
      bouwer: ["Het aantal bits is de breedte van de registers, van het rekenblok (ALU) en meestal ook van de bus ertussen. Met 8 bits maak je 2 tot de macht 8 getallen: 0 tot en met 255. Met 64 bits zijn het er 2 tot de macht 64. Elk bit erbij verdubbelt het aantal.", "The number of bits is the width of the registers, of the calculating block (ALU) and usually of the bus in between. With 8 bits you make 2 to the power of 8 numbers: 0 up to 255. With 64 bits it is 2 to the power of 64. Each extra bit doubles the count."],
      maker: ["Breedte: 8 bits geeft 2⁸ = 256 waarden, 64 bits geeft 2⁶⁴ ≈ 1,8 × 10¹⁹. Een bredere ALU telt in één klokpuls op wat jouw computer in acht stappen zou moeten doen, en kan veel meer geheugenplekken aanwijzen.", "Width: 8 bits gives 2⁸ = 256 values, 64 bits gives 2⁶⁴ ≈ 1.8 × 10¹⁹. A wider ALU adds in one clock pulse what your computer would need eight steps for, and can address far more memory."]
    },
    {
      kop: ["Meer processors in één (kernen)", "Several processors in one (cores)"],
      tekst: ["In één processorchip zitten vaak 8 of meer complete processors naast elkaar. Die heten kernen (cores). Elke kern kan een eigen programma uitvoeren, zodat je muziek luistert terwijl je typt. Vaak zijn ze niet allemaal gelijk: een paar snelle voor zwaar werk en een paar zuinige voor kleine klusjes. Acht kernen maken één programma niet vanzelf acht keer zo snel, want niet elk werk is te verdelen.", "One processor chip often holds 8 or more complete processors side by side. They are called cores. Each core can run its own program, so you can listen to music while you type. Often they are not all the same: a few fast ones for heavy work and a few thrifty ones for small jobs. Eight cores do not automatically make one program eight times as fast, because not all work can be shared out."],
      bouwer: ["Elke kern heeft een eigen programmateller, eigen registers en een eigen rekenblok (ALU). Het besturingssysteem verdeelt het werk en wisselt honderden keren per seconde van programma. Zo lijkt alles tegelijk te gaan, ook als er meer programma’s zijn dan kernen.", "Each core has its own program counter, its own registers and its own calculating block (ALU). The operating system shares out the work and switches programs hundreds of times a second. That way everything seems to happen at once, even with more programs than cores."],
      maker: ["Een CPU met meerdere kernen geeft elke kern eigen registers en een eigen ALU; samen delen ze het werkgeheugen. Het besturingssysteem verdeelt de taken over de kernen. Twee keer zoveel kernen is alleen twee keer zo snel als het werk te verdelen is.", "A CPU with several cores gives each core its own registers and its own ALU; together they share the working memory. The operating system divides the tasks over the cores. Twice as many cores is only twice as fast if the work can be divided."]
    },
    {
      kop: ["Miljarden stroomdeurtjes", "Billions of valves"],
      tekst: ["In de blokjes van jouw computer zitten samen een paar miljoen stroomdeurtjes (transistors), de meeste in de geheugenchip. Een laptopprocessor heeft er tientallen miljarden, elk duizenden keren dunner dan een haar. Een groot deel daarvan rekent niet eens, maar vormt het snelle geheugen in de chip. Zou je elk deurtje zo groot maken als een korrel zand, dan vulden ze samen een paar vrachtwagens.", "The blocks of your computer hold a few million valves (transistors) together, most of them in the memory chip. A laptop processor has tens of billions, each thousands of times thinner than a hair. A large part of those do not even calculate, but form the fast memory in the chip. If you made each gate as big as a grain of sand, together they would fill a few lorries."],
      bouwer: ["Vergelijk het met een blokje van jouw bord: een 74HC00 met vier NEN-poorten (NAND) heeft maar een paar tientallen transistors. Elke transistor is nog steeds een schakelaar die open of dicht staat. Het verschil zit in het aantal en in hoe dicht ze op elkaar zitten.", "Compare it with a block on your board: a 74HC00 with four NAND gates has only a few dozen transistors. Each transistor is still a switch that is open or closed. The difference is in how many there are and how closely they are packed."],
      maker: ["Een 74HC-chip bevat tientallen tot honderden transistors; een SRAM-chip van 32 kilobyte ruim een miljoen. Een moderne CPU heeft tientallen miljarden CMOS-transistors, elk maar een paar miljardste meter groot.", "A 74HC chip contains tens to hundreds of transistors; a 32 kilobyte SRAM chip more than a million. A modern CPU has tens of billions of CMOS transistors, each only a few billionths of a metre in size."]
    },
    {
      kop: ["Reken mee: hoeveel sneller?", "Work it out: how much faster?"],
      tekst: ["Jouw computer tikt ongeveer één keer per seconde en doet een opdracht in twee tikken. Een laptop van 4 gigahertz doet per kern vaak een paar opdrachten per tik. Dat is ruim tien miljard keer zo snel als jouw computer. Wat een laptop in één seconde doet, zou jouw computer dus ruim driehonderd jaar kosten. Het zijn wel dezelfde stapjes: alleen het tempo en de breedte zijn anders.", "Your computer ticks about once per second and does an instruction in two ticks. A 4 gigahertz laptop often does a few instructions per tick per core. That is more than ten billion times as fast as your computer. So what a laptop does in one second would take your computer over three hundred years. They are the same steps, though: only the pace and the width differ."],
      bouwer: ["Het aantal opdrachten per tik heet IPC (instructions per cycle). Moderne kernen halen 3 tot 6, doordat ze opdrachten tegelijk uitvoeren als die niet op elkaar wachten.", "The number of instructions per tick is called IPC (instructions per cycle). Modern cores reach 3 to 6, because they run instructions at the same time when those do not wait for each other."],
      maker: ["Daarvoor werkt een kern als een lopende band (pipeline): halen, vertalen, uitvoeren en wegschrijven gebeuren tegelijk voor verschillende opdrachten. Sprongvoorspelling raadt waar een sprong heen gaat, zodat de band niet leeg raakt.", "For this a core works like a conveyor belt (pipeline): fetching, decoding, executing and writing back happen at the same time for different instructions. Branch prediction guesses where a jump goes, so the belt does not run empty."]
    },
    {
      kop: ["Een klein geheugen vlakbij", "A small memory close by"],
      tekst: ["Voor een laptopprocessor is het werkgeheugen eigenlijk traag. Een getal ophalen duurt zo’n honderd tikken, en al die tijd staat de processor te wachten. Daarom zit er in de processor zelf een klein, heel snel geheugen. Wat hij net gebruikte, en wat er vlak naast ligt, staat daar al klaar. Zo hoeft hij bijna nooit lang te wachten. Meer daarvan helpt vaak zichtbaar.", "For a laptop processor the working memory is actually slow. Fetching a number takes about a hundred ticks, and all that time the processor is waiting. That is why there is a small, very fast memory inside the processor itself. What it just used, and what lies right next to it, is already waiting there. That way it hardly ever has to wait long. More of it often helps visibly."],
      bouwer: ["Dat snelle geheugen heet cache. Er zijn meestal drie lagen: een heel kleine en snelle per kern (L1), een grotere (L2) en een gedeelde voor alle kernen (L3). Een programma gebruikt vaak dezelfde getallen opnieuw, of getallen die naast elkaar liggen. Daardoor vindt de processor bijna altijd wat hij zoekt in de cache.", "That fast memory is called a cache. There are usually three layers: a very small and fast one per core (L1), a bigger one (L2) and a shared one for all cores (L3). A program often reuses the same numbers, or numbers that lie next to each other. That is why the processor almost always finds what it is looking for in the cache."],
      maker: ["Typische latenties: L1 circa 4 cycli (32 tot 64 KiB per kern), L2 circa 12 cycli (1 tot 2 MiB), L3 circa 40 cycli (tientallen MiB gedeeld), DRAM 200 tot 400 cycli. Caches werken met regels van 64 bytes en benutten tijdelijke en ruimtelijke lokaliteit. Een hitrate van 95 procent in L1 bepaalt meer van de snelheid dan de klokfrequentie.", "Typical latencies: L1 about 4 cycles (32 to 64 KiB per core), L2 about 12 cycles (1 to 2 MiB), L3 about 40 cycles (tens of MiB shared), DRAM 200 to 400 cycles. Caches work in lines of 64 bytes and exploit temporal and spatial locality. A hit rate of 95 percent in L1 determines more of the speed than the clock frequency."]
    },
    {
      kop: ["Een voorbeeld: de wasstraat", "An example: the car wash"],
      tekst: ["In een wasstraat staat niet één auto tegelijk. Terwijl de ene wordt gedroogd, wordt de volgende geborsteld en de derde nat gemaakt. Elke auto duurt even lang, maar er komen veel meer auto’s per uur uit. Een laptopprocessor werkt ook zo. Terwijl hij één opdracht uitvoert, haalt hij de volgende al op en leest hij de derde. Alleen bij een splitsing in het programma moet hij soms opnieuw beginnen.", "In a car wash there is not just one car at a time. While one is being dried, the next is brushed and the third is made wet. Each car takes just as long, but many more cars come out per hour. A laptop processor works the same way. While it runs one instruction, it is already fetching the next one and reading the third. Only at a fork in the program does it sometimes have to start again."],
      bouwer: ["Dat heet een pijplijn (pipeline). Jouw computer doet Halen en Doen na elkaar. Een laptop splitst elke opdracht in vijftien tot twintig stapjes en heeft in elke stap een andere opdracht. Bij een sprong weet hij niet zeker welke opdracht volgt. Dan gokt hij; gokt hij fout, dan moet hij de pijplijn leeggooien en opnieuw beginnen.", "That is called a pipeline. Your computer does Fetch and Do one after the other. A laptop splits each instruction into fifteen to twenty small steps and has a different instruction in each step. At a jump it does not know for sure which instruction comes next. Then it guesses; if it guesses wrong, it has to empty the pipeline and start again."],
      maker: ["Moderne kernen hebben 14 tot 20 pijplijntrappen en zijn superscalair: ze starten 4 tot 8 micro-ops per cyclus en voeren ze uit buiten volgorde (out-of-order). Een sprongvoorspeller raadt meer dan 95 procent goed; een misvoorspelling kost 15 tot 20 cycli. Speculatief uitvoeren gaf in 2018 ook de beveiligingslekken Spectre en Meltdown.", "Modern cores have 14 to 20 pipeline stages and are superscalar: they start 4 to 8 micro-ops per cycle and execute them out of order. A branch predictor guesses over 95 percent right; a misprediction costs 15 to 20 cycles. Speculative execution also gave the security holes Spectre and Meltdown in 2018."]
    }
  ],
  proef: {
    w: "speed",
    kop: ["Hoe lang zou jouw computer erover doen?", "How long would your computer take?"],
    tekst: ["Kies hoe snel een laptop tikt. Je ziet hoe lang jouw computer, met één tik per seconde, bezig is met wat de laptop in één seconde doet.", "Choose how fast a laptop ticks. You see how long your computer, at one tick per second, needs for what the laptop does in one second."],
    opdracht: ["Zoek uit bij hoeveel gigahertz het meer dan honderd jaar duurt.", "Find out at how many gigahertz it takes more than a hundred years."]
  },
  vragen: [
    {
      q: ["Wat doet de processor van een laptop, net als jouw computer?", "What does a laptop processor do, just like your computer?"],
      opts: [
        ["Opdrachten ophalen en uitvoeren, één voor één", "Fetch and carry out instructions, one by one"],
        ["Bestanden bewaren als de stroom uit is", "Keep files when the power is off"],
        ["Stroom uit het stopcontact omzetten", "Convert power from the wall socket"],
        ["De pixels van het scherm tekenen", "Draw the pixels on the display"]
      ],
      a: 0,
      why: ["Halen en doen: dat is wat elke processor doet, ook de jouwe.", "Fetch and do: that is what every processor does, yours too."]
    },
    {
      q: ["Wat betekent 4 gigahertz?", "What does 4 gigahertz mean?"],
      opts: [
        ["Vier miljard tikken per seconde", "Four billion ticks per second"],
        ["Vier miljard bits geheugen", "Four billion bits of memory"],
        ["Vier kernen", "Four cores"],
        ["Vier miljard opdrachten per tik", "Four billion instructions per tick"]
      ],
      a: 0,
      why: ["Giga is miljard, hertz is per seconde. Het gaat over de tikker.", "Giga is billion, hertz is per second. It is about the ticker."]
    },
    {
      q: ["Wat is een kern (core)?", "What is a core?"],
      opts: [
        ["Een complete processor, waarvan er meer in één chip zitten", "A complete processor, several of which sit in one chip"],
        ["De koeler bovenop de processor, die de warmte van de chip afvoert", "The cooler on top of the processor, which carries the heat away from the chip"],
        ["Het middelste lampje van een register", "The middle light of a register"],
        ["Het gedeelde werkgeheugen naast de chip, waar alle programma’s in staan", "The shared working memory next to the chip, where all programs are kept"]
      ],
      a: 0,
      why: ["Met meer kernen doet een chip meer dingen tegelijk.", "With more cores a chip does more things at the same time."]
    }
  ],
  kern: [
    ["Een laptopprocessor doet hetzelfde als jouw computer: halen en doen, tik na tik.", "A laptop processor does the same as your computer: fetch and execute, tick after tick."],
    ["Gigahertz zegt hoe snel hij tikt: miljarden keren per seconde.", "Gigahertz says how fast it ticks: billions of times a second."],
    ["64-bit betekent dat hij met 64 bits tegelijk rekent, en kernen zijn meerdere processors in één chip.", "64-bit means it calculates with 64 bits at once, and cores are several processors in one chip."]
  ],
  plek: "cpu",
  gebouwd: {
    slug: "jouw-programma",
    wat: ["Een computer die opdrachten ophaalt en uitvoert, met een tikker, een programmateller en een rekenblok.", "A computer that fetches and runs instructions, with a ticker, a program counter and an arithmetic block."]
  }
});
