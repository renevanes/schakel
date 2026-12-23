import { les } from '../../les';

export default les({
  slug: "pcb-processors-vergelijken",
  titel: ["Processors vergelijken", "Comparing processors"],
  doel: ["Leer twee processors vergelijken aan de hand van kernen, kloksnelheid en generatie, en waarom een test meer zegt dan de getallen.", "Learn to compare two processors by cores, clock speed and generation, and why a test says more than the numbers."],
  leer: ["Een processor heeft kernen die elk een eigen klus doen, en een kloksnelheid die zegt hoeveel stapjes per seconde. Meer kernen helpt alleen als een programma zijn werk kan verdelen. Een nieuwere generatie doet meer per stapje, dus twee getallen naast elkaar zeggen weinig. Een test met echte programma’s (een benchmark) zegt het meest.", "A processor has cores that each do their own job, and a clock speed that says how many steps per second. More cores only help if a program can split its work. A newer generation does more per step, so two numbers side by side say little. A test with real programs (a benchmark) says the most."],
  kaarten: [
    {
      kop: ["Kernen: meer handen", "Cores: more hands"],
      tekst: ["Een processor met 8 kernen is als 8 koks in één keuken. Een video omzetten kun je in stukken verdelen, en dan zijn 8 koks bijna 8 keer zo snel als één. Maar een recept dat stap voor stap moet, gaat met 8 koks niet sneller. Kijk dus naar je eigen werk. Doe je veel dingen na elkaar, dan wil je een paar snelle koks. Heb je één grote klus die in stukken kan, dan wil je er juist veel. De meeste mensen zitten er tussenin.", "A processor with 8 cores is like 8 cooks in one kitchen. Converting a video can be split into pieces, and then 8 cooks are almost 8 times as fast as one. But a recipe that must go step by step is not faster with 8 cooks. So look at your own work. If you do many things one after another, you want a few fast cooks. If you have one big job that can be cut up, you want many. Most people are somewhere in between."],
      bouwer: ["Video, 3D-tekeningen en code bouwen zijn goed te verdelen. Veel spellen, een webpagina en oudere programma’s gebruiken vooral één of een paar kernen. Voor gewoon werk zijn 6 tot 8 kernen ruim genoeg.", "Video, 3D drawings and building code split well. Many games, a web page and older programs mostly use one or a few cores. For ordinary work 6 to 8 cores are plenty."],
      maker: ["De wet van Amdahl: is een deel p van het werk te verdelen over n kernen, dan is de winst 1 / ((1 − p) + p / n). Bij p = 0,9 en 8 kernen is dat 4,7 keer, niet 8. Veel processors hebben ook snelle en zuinige kernen door elkaar (P- en E-cores).", "Amdahl’s law: if a share p of the work can be split over n cores, the gain is 1 / ((1 − p) + p / n). At p = 0.9 and 8 cores that is 4.7 times, not 8. Many processors also mix fast and frugal cores (P- and E-cores)."]
    },
    {
      kop: ["Kloksnelheid: hoe vaak per seconde", "Clock speed: how often per second"],
      tekst: ["De kloksnelheid in gigahertz zegt hoeveel miljard stapjes een kern per seconde zet. 4,5 GHz is 4,5 miljard stapjes. Bij twee processors van dezelfde soort en generatie is een hogere kloksnelheid ook echt sneller. Maar pas op: een stapje is niet overal even groot. Twee mensen kunnen even vaak een stap zetten, en toch loopt de een met grotere passen sneller. Daarom zegt dit getal niets over processors van verschillende merken.", "The clock speed in gigahertz says how many billion steps a core takes per second. 4.5 GHz is 4.5 billion steps. With two processors of the same kind and generation, a higher clock speed really is faster. But take care: a step is not the same size everywhere. Two people can take steps equally often, and yet the one with longer strides goes faster. That is why this number says nothing about processors of different brands."],
      bouwer: ["Op de doos staat vaak tot 5,0 GHz. Dat haalt de processor alleen even, met één kern, als hij koel genoeg is. Onder volle belasting zakt hij naar een lagere snelheid.", "The box often says up to 5.0 GHz. The processor reaches that only briefly, with one core, when it is cool enough. Under full load it drops to a lower speed."],
      maker: ["De hoogste kloksnelheid heet de boost of turbo. Hoelang de processor die volhoudt, hangt af van de koeler en van de stroomgrenzen (PL1 en PL2 bij Intel, PPT bij AMD). Een slecht gekoelde laptop met een snelle processor kan daardoor trager zijn dan een goed gekoelde met een tragere.", "The highest clock speed is called boost or turbo. How long the processor keeps it up depends on the cooler and on the power limits (PL1 and PL2 at Intel, PPT at AMD). A poorly cooled laptop with a fast processor can therefore be slower than a well-cooled one with a slower processor."]
    },
    {
      kop: ["Een nieuwere generatie doet meer per tik", "A newer generation does more per tick"],
      tekst: ["Elke paar jaar komt er een nieuwe generatie processors. Die doet per stapje meer werk, door slimmere schakelingen en meer transistors. Een nieuwe processor op 4 GHz kan daardoor sneller zijn dan een oude op 4,5 GHz. De reden is dat er steeds iets slimmers wordt bedacht. Een nieuwe processor raadt bijvoorbeeld beter wat er straks nodig is en zet het alvast klaar. Zo hoeft hij minder vaak te wachten.", "Every few years a new generation of processors arrives. It does more work per step, through smarter circuits and more transistors. A new processor at 4 GHz can therefore be faster than an old one at 4.5 GHz. The reason is that something cleverer keeps being invented. A new processor, for example, is better at guessing what will be needed soon and gets it ready. That way it has to wait less often."],
      bouwer: ["De generatie zie je aan het typenummer: bij de meeste merken zegt het eerste cijfer of de eerste cijfers welke generatie het is. Zoek bij twijfel het jaar van uitkomen op.", "You see the generation in the model number: with most brands the first digit or digits say which generation it is. When in doubt, look up the year it came out."],
      maker: ["Werk per tik heet IPC (instructions per clock). Winst komt uit betere sprongvoorspelling, bredere uitvoering en grotere caches. Snelheid is ruwweg IPC × kloksnelheid × kernen die meedoen; een nieuwe generatie wint vaak 10 tot 20 procent IPC.", "Work per tick is called IPC (instructions per clock). Gains come from better branch prediction, wider execution and bigger caches. Speed is roughly IPC × clock speed × cores taking part; a new generation often gains 10 to 20 percent IPC."]
    },
    {
      kop: ["Een test zegt het meest", "A test says the most"],
      tekst: ["Omdat kernen, kloksnelheid en generatie samen tellen, kun je processors het best vergelijken met een test: een benchmark. Die laat beide processors dezelfde klus doen en meet hoe lang het duurt. Je kent het van hardlopen: je kunt praten over schoenen en spieren, maar één rondje met een stopwatch zegt meer. Kijk wel of er een paar tests naast elkaar staan, want iedereen heeft weleens een goede dag.", "Because cores, clock speed and generation count together, you compare processors best with a test: a benchmark. It makes both processors do the same job and measures how long it takes. You know it from running: you can talk about shoes and muscles, but one lap with a stopwatch says more. Do check that there are a few tests side by side, because anyone can have a good day."],
      bouwer: ["Kijk naar een test die lijkt op wat jij doet: een test met video omzetten zegt niets over spellen. Kijk ook of de test met dezelfde koeling en hetzelfde geheugen is gedaan.", "Look at a test that resembles what you do: a test with video conversion says nothing about games. Also check whether the test was done with the same cooling and the same memory."],
      maker: ["Er zijn tests met één kern (single-thread) en met alle kernen (multi-thread). Een synthetische test meet een kunstmatige klus; een test met echte programma’s (application benchmark) zegt meer over jouw werk. Let ook op het stroomverbruik tijdens de test.", "There are tests with one core (single-thread) and with all cores (multi-thread). A synthetic test measures an artificial job; a test with real programs (application benchmark) says more about your work. Also watch the power use during the test."]
    },
    {
      kop: ["Een voorbeeld: 8 of 12 kernen?", "An example: 8 or 12 cores?"],
      tekst: ["Twee processors: een met 8 kernen, een met 12. Voor spellen zijn ze bijna even snel, want een spel gebruikt er maar een paar. Voor het omzetten van een video is de processor met 12 kernen ongeveer een derde sneller. De vraag is dus hoe vaak je dat doet. Eén filmpje per maand: dan wacht je die paar minuten gewoon. Elke dag drie: dan verdien je de 12 kernen snel terug in tijd.", "Two processors: one with 8 cores, one with 12. For games they are almost equally fast, because a game uses only a few. For converting a video the one with 12 cores is about a third faster. So the question is how often you do that. One video a month: then you just wait those few minutes. Three every day: then the 12 cores soon pay for themselves in time."],
      heel: ['maker'], bouwer: ["De processor met 12 kernen gebruikt ook meer stroom en heeft een grotere koeler nodig. Zet je hem in een kleine kast, dan wordt hij warm en zakt hij terug.", "The 12-core processor also uses more power and needs a bigger cooler. Put it in a small case and it gets hot and drops back."],
      maker: ["12 tegen 8 kernen is anderhalf keer zoveel, maar video omzetten is niet helemaal te verdelen en de kloksnelheid ligt bij alle kernen samen lager. Daarom wordt het ongeveer 1,35 keer sneller, niet 1,5.", "12 against 8 cores is one and a half times as many, but converting video cannot be split completely and the clock speed is lower with all cores together. That is why it becomes about 1.35 times faster, not 1.5."]
    },
    {
      kop: ["Snelle en zuinige kernen", "Fast and frugal cores"],
      tekst: ["Veel nieuwe processors hebben twee soorten kernen. Een paar grote, snelle kernen voor zwaar werk, en een groep kleine, zuinige kernen voor achtergrondwerk. Het besturingssysteem kiest welke kern welk werk krijgt. Zo blijft je laptop koel en zuinig bij mailen, en heb je toch kracht als het nodig is. Je ziet het in Taakbeheer: bij een filmpje kijken werken alleen de kleintjes.", "Many new processors have two kinds of cores. A few big, fast cores for heavy work, and a group of small, frugal cores for background work. The operating system chooses which core gets which work. That way your laptop stays cool and frugal when emailing, and still has power when needed. You can see it in Task Manager: while you watch a video only the little ones are working."],
      bouwer: ["Veel processors hebben snelle en zuinige kernen door elkaar. Kijk dus wat er bij het aantal kernen staat. Een processor met 14 kernen kan 6 snelle en 8 zuinige hebben. Voor een spel tellen vooral de snelle. Voor een video omzetten helpen ook de zuinige flink mee. Een test met jouw soort werk zegt opnieuw meer dan het getal op de doos.", "Many processors mix fast and frugal cores. So look at what is stated alongside the number of cores. A processor with 14 cores may have 6 fast and 8 frugal ones. For a game mainly the fast ones count. For converting a video the frugal ones help a lot too. Once again a test with your kind of work says more than the number on the box."],
      maker: ["Intel noemt zijn snelle kernen P-cores (performance) en zijn zuinige E-cores (efficiency), sinds Alder Lake (2021); de Thread Director helpt de planner van het besturingssysteem. AMD gebruikt in sommige chips compacte Zen-c-kernen met dezelfde instructies maar minder cache en lagere klok. Apple heeft vergelijkbare prestatie- en efficiëntiekernen.", "Intel calls its fast cores P-cores (performance) and its frugal ones E-cores (efficiency), since Alder Lake (2021); the Thread Director helps the operating system’s scheduler. AMD uses compact Zen c cores in some chips with the same instructions but less cache and lower clock. Apple has comparable performance and efficiency cores."]
    },
    {
      kop: ["Beeld uit de processor", "Picture from the processor"],
      tekst: ["De meeste processors hebben een klein beeldchipje ingebouwd. Dan heb je voor een scherm, video kijken en kantoorwerk geen aparte videokaart nodig. Dat scheelt geld, stroom en warmte. Voor zware spellen of AI is het ingebouwde deel te zwak, en wil je er toch een kaart bij. Koop je later toch een kaart, dan kan die er gewoon bij. Je zit dus nergens aan vast.", "Most processors have a small picture chip built in. Then you need no separate graphics card for a screen, watching video and office work. That saves money, power and heat. For heavy games or AI the built-in part is too weak, and you will want a card anyway. If you buy a card later after all, it can simply be added. So you are not tied to anything."],
      bouwer: ["De meeste processors kunnen zelf beeld maken met een ingebouwd chipje. Sommige hebben dat niet, en zijn daardoor iets goedkoper. Zonder videokaart blijft je scherm dan zwart. Ook handig: als je videokaart ooit kapotgaat, kun je met het ingebouwde beeld nog verder werken en zoeken wat er mis is. Je sluit het scherm dan aan op het moederbord in plaats van op de kaart.", "Most processors can make a picture themselves with a built-in chip. Some lack it, and are slightly cheaper because of it. Without a graphics card your screen then stays black. Also handy: if your graphics card ever breaks, you can keep working with the built-in picture and search for what is wrong. You then connect the screen to the motherboard instead of the card."],
      maker: ["Een processor die zelf beeld maakt, heeft een ingebouwde grafische processor (integrated GPU). Intel-processors met F in de naam, zoals een 14400F, missen die; bij AMD hebben de meeste Ryzen 7000- en 9000-chips een kleine ingebouwde GPU, en G-modellen een sterkere. De beelduitgangen op het moederbord werken alleen met een ingebouwde GPU.", "A processor that makes the picture itself has an integrated graphics processor (integrated GPU). Intel processors with F in the name, such as a 14400F, lack it; at AMD most Ryzen 7000 and 9000 chips have a small integrated GPU, and G models a stronger one. The video outputs on the motherboard only work with an integrated GPU."]
    }
  ],
  proef: {
    w: "kernen",
    kop: ["Proefje: hoe lang duurt het?", "Try it: how long does it take?"],
    tekst: ["Reken uit hoe lang een klus duurt, verdeeld over de kernen.", "Work out how long a job takes, split over the cores."],
    opdracht: ["Reken alle vier de klussen goed uit.", "Work out all four jobs correctly."]
  },
  vragen: [
    {
      q: ["Wanneer helpen meer kernen niet?", "When do more cores not help?"],
      opts: [
        ["Als het programma zijn werk niet kan verdelen", "When the program cannot split its work"],
        ["Als de processor nieuw is en snel kan rekenen", "When the processor is new and can calculate fast"],
        ["Als je veel foto’s op de schijf bewaart", "When you keep many photos on the disk"],
        ["Als de computer een grote voeding heeft", "When the computer has a big power supply"]
      ],
      a: 0,
      why: ["Een klus die stap voor stap moet, gaat met meer kernen niet sneller.", "A job that must go step by step is not faster with more cores."]
    },
    {
      q: ["Waarom kan een nieuwe processor op 4 GHz sneller zijn dan een oude op 4,5 GHz?", "Why can a new processor at 4 GHz be faster than an old one at 4.5 GHz?"],
      opts: [
        ["Hij doet meer werk per stapje", "It does more work per step"],
        ["Hij gebruikt altijd minder stroom", "It always uses less power"],
        ["Hij heeft een grotere doos", "It comes in a bigger box"],
        ["Hij telt de gigahertz anders", "It counts the gigahertz differently"]
      ],
      a: 0,
      why: ["Een nieuwe generatie haalt meer uit elke tik van de klok.", "A new generation gets more out of every tick of the clock."]
    },
    {
      q: ["Zet de stappen om twee processors eerlijk te vergelijken in volgorde.", "Put the steps for comparing two processors fairly in order."],
      opts: [
        ["Opschrijven welke klussen je doet", "Write down which jobs you do"],
        ["Een test zoeken die op die klussen lijkt", "Find a test that resembles those jobs"],
        ["Kijken of de test met dezelfde koeling is gedaan", "Check whether the test used the same cooling"],
        ["De uitslagen naast elkaar leggen", "Put the results side by side"]
      ],
      why: ["Eerst weten wat je doet, dan pas een test die daarop lijkt.", "First know what you do, only then a test that resembles it."],
      kind: "order"
    }
  ],
  kern: [
    ["Meer kernen helpen alleen als een programma zijn werk kan verdelen.", "More cores only help if a program can split its work."],
    ["Een nieuwere generatie doet meer per tik, dus kloksnelheden van verschillende generaties zeggen weinig.", "A newer generation does more per tick, so clock speeds from different generations say little."],
    ["Een benchmark die lijkt op jouw klussen zegt het meest.", "A benchmark that resembles your jobs says the most."]
  ]
});
