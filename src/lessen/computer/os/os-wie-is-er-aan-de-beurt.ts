import { les } from '../../les.ts';

export default les({
  slug: "ai-os-wie-is-er-aan-de-beurt",
  titel: ["Wie is er aan de beurt?", "Whose turn is it?"],
  doel: ["Ontdek hoe het besturingssysteem kiest welk programma de processor krijgt, en hoe lang.", "Discover how the operating system chooses which program gets the processor, and for how long."],
  leer: ["Een klokje in de processor onderbreekt elk programma na een paar milliseconden. Dan kiest het besturingssysteem wie er nu aan de beurt is. Programma’s die op iets wachten slaan een beurt over, en wat haast heeft gaat voor.", "A small timer in the processor interrupts every program after a few milliseconds. Then the operating system chooses whose turn it is now. Programs that are waiting for something skip a turn, and what is in a hurry goes first."],
  kaarten: [
    {
      kop: ["Een wekker in de processor", "An alarm clock in the processor"],
      tekst: ["Een programma geeft de processor niet uit zichzelf terug. Daarom zet het besturingssysteem een wekkertje in de processor. Na een paar milliseconden gaat hij af, stopt het programma even en krijgt het besturingssysteem de beurt om de volgende te kiezen. Zonder zo’n wekker kon één programma dat in een rondje vastzit alles ophouden. Bij oude computers gebeurde dat ook, en dan bewoog zelfs de muis niet meer.", "A program does not give the processor back by itself. That is why the operating system sets a small alarm in the processor. After a few milliseconds it goes off, the program stops for a moment and the operating system gets the turn to choose the next one. Without such an alarm one program stuck in a loop could hold up everything. On old computers that did happen, and then even the mouse stopped moving."],
      bouwer: ["Die wekker is een tijdonderbreking. Zo kan geen enkel programma de processor voor zich houden, ook niet als het vastzit in een lus.", "That alarm is a timer interrupt. That way no program can keep the processor to itself, not even when it is stuck in a loop."],
      maker: ["Vroeger tikte de wekker op een vaste maat, bijvoorbeeld 100 of 1000 keer per seconde. Moderne systemen zetten hem alleen als er meer dan één programma klaarstaat, en anders helemaal niet: zo slaapt een laptop zuiniger.", "In the past the timer ticked at a fixed rate, for example 100 or 1000 times per second. Modern systems only set it when more than one program is ready, and otherwise not at all: that way a laptop sleeps more economically."]
    },
    {
      kop: ["Om de beurt", "Taking turns"],
      tekst: ["De eenvoudigste regel: iedereen om de beurt, even lang. Staan er drie programma’s klaar met beurten van 10 milliseconden, dan wacht elk programma 20 milliseconden tot het weer mag. Zo lijkt het alsof ze alle drie tegelijk lopen. Kortere beurten voelen vlotter, maar elke wissel kost zelf ook een beetje tijd. Maak je ze te kort, dan is de processor vooral aan het wisselen. Een paar milliseconden blijkt een goede middenweg.", "The simplest rule: everyone in turn, equally long. If three programs are ready with turns of 10 milliseconds, each program waits 20 milliseconds until it may go again. That way it seems as if all three run at the same time. Shorter turns feel smoother, but each switch takes a little time itself. Make them too short, and the processor is mostly switching. A few milliseconds turns out to be a good middle way."],
      bouwer: ["De wachttijd is het aantal andere programma’s keer de lengte van een beurt. Korte beurten maken alles vlotter, maar elke wissel kost ook tijd.", "The waiting time is the number of other programs times the length of a turn. Short turns make everything smoother, but every switch also costs time."],
      maker: ["Een wissel bewaart alle registers van het oude programma, zet die van het nieuwe terug en wisselt de paginatabel. Dat kost een paar microseconden, maar de grootste prijs is daarna: de tussengeheugens van de processor zitten vol met gegevens van het vorige programma.", "A switch saves all registers of the old program, restores those of the new one and swaps the page table. That costs a few microseconds, but the biggest price comes afterwards: the processor’s caches are full of data from the previous program."]
    },
    {
      kop: ["Wachten kost geen beurt", "Waiting costs no turn"],
      tekst: ["De meeste programma’s wachten vooral: op een toets, op het netwerk, op de schijf. Zo’n programma krijgt geen beurt tot er iets binnenkomt. Daarom kan een computer honderden programma’s open hebben terwijl de processor bijna niets doet. Tussen twee toetsen die jij indrukt, zit voor een processor een eeuwigheid. Is er echt niemand die iets wil, dan gaat hij even slapen, en dat scheelt stroom en houdt de laptop koel.", "Most programs mainly wait: for a key, for the network, for the disk. Such a program gets no turn until something comes in. That is why a computer can have hundreds of programs open while the processor does almost nothing. Between two keys that you press lies an eternity for a processor. If really nobody wants anything, it goes to sleep for a moment, which saves power and keeps the laptop cool."],
      bouwer: ["Het besturingssysteem houdt twee rijen bij: programma’s die klaarstaan en programma’s die wachten. Komt het antwoord van de schijf binnen, dan schuift het wachtende programma naar de rij die klaarstaat.", "The operating system keeps two queues: programs that are ready and programs that are waiting. When the answer from the disk comes in, the waiting program moves to the ready queue."],
      maker: ["In je takenbeheer zie je honderden processen en duizenden draden, maar het processorgebruik staat vaak onder 5 procent. Een programma dat wacht, kost alleen geheugen, geen rekentijd.", "In your task manager you see hundreds of processes and thousands of threads, but processor use is often below 5 percent. A program that waits only costs memory, not computing time."]
    },
    {
      kop: ["Wat haast heeft gaat voor", "What is in a hurry goes first"],
      tekst: ["Niet alles is even dringend. Muziek moet op tijd door, anders hapert hij. Een grote download mag best even wachten. Daarom krijgen programma’s een voorrang: wie meer voorrang heeft, komt eerder aan de beurt. Er zit wel een gevaar in: gaat de haast altijd voor, dan komt de rest nooit aan de beurt. Daarom krijgt wie lang wacht langzaam meer voorrang, net als bij een arts die ook de rustige patiënten niet vergeet.", "Not everything is equally urgent. Music has to go through on time, or it stutters. A big download can wait a while. That is why programs get a priority: whoever has more priority gets a turn sooner. There is a danger in it, though: if urgent things always go first, the rest never gets a turn. So whoever waits long slowly gets more priority, like a doctor who does not forget the quiet patients either."],
      bouwer: ["Het besturingssysteem past de voorrang ook zelf aan. Een programma dat net een toets kreeg, gaat even voor, zodat het scherm meteen reageert. Een programma dat lang rekent, zakt een beetje.", "The operating system also adjusts the priority itself. A program that has just received a key goes first for a moment, so the screen reacts immediately. A program that calculates for a long time drops a bit."],
      maker: ["Linux verdeelt sinds 2023 de tijd zo: elk programma heeft recht op een deel van de processor naar zijn gewicht, en wie het minst gehad heeft en de vroegste termijn heeft, gaat eerst. Echt dringende taken, zoals geluid, krijgen een vaste voorrang die altijd voorgaat.", "Since 2023 Linux divides time like this: every program is entitled to a share of the processor according to its weight, and whoever has had least and has the earliest deadline goes first. Truly urgent tasks, like sound, get a fixed priority that always goes first."]
    },
    {
      kop: ["Meer kernen", "More cores"],
      tekst: ["Een processor met acht kernen kan acht programma’s echt tegelijk laten lopen. Het besturingssysteem verdeelt de programma’s dan over de kernen. Liefst houdt het een programma op dezelfde kern, omdat de kern zijn gegevens dan nog bij de hand heeft. In een telefoon kiest het ook nog tussen snelle en zuinige kernen. Je berichten ophalen gaat op een zuinige, een spel krijgt de snelle, en zo houdt je batterij het langer vol.", "A processor with eight cores can run eight programs truly at the same time. The operating system then divides the programs over the cores. It prefers to keep a program on the same core, because the core then still has its data at hand. In a phone it also chooses between fast and thrifty cores. Fetching your messages happens on a thrifty one, a game gets the fast ones, and that way your battery lasts longer."],
      bouwer: ["Op telefoons en nieuwe laptops zijn de kernen niet gelijk: er zijn snelle kernen en zuinige kernen. Een programma op de achtergrond gaat naar een zuinige kern, de app die je gebruikt naar een snelle.", "On phones and new laptops the cores are not equal: there are fast cores and economical cores. A program in the background goes to an economical core, the app you are using to a fast one."],
      maker: ["Elke kern heeft zijn eigen rij met programma’s die klaarstaan. Raakt een rij leeg terwijl een andere vol is, dan steelt de lege kern werk van de volle. Verhuizen naar een kern op een andere chip in een server kost extra, omdat het geheugen daar verder weg is.", "Every core has its own queue of programs that are ready. If one queue runs empty while another is full, the empty core steals work from the full one. Moving to a core on another chip in a server costs extra, because the memory there is further away."]
    },
    {
      kop: ["Zuinige en snelle kernen", "Thrifty and fast cores"],
      tekst: ["In veel telefoons en nieuwe laptops zitten twee soorten kernen: een paar snelle en een paar zuinige. De zuinige doen het rustige werk, zoals berichten ophalen terwijl je scherm uit staat. Start je een spel of zet je een filmpje om, dan gaan de snelle aan. Het besturingssysteem kiest voor elk programma welke soort kern het krijgt. Zo gaat de accu langer mee.", "Many phones and new laptops have two kinds of cores: a few fast ones and a few thrifty ones. The thrifty ones do the quiet work, such as fetching messages while your screen is off. If you start a game or convert a video, the fast ones switch on. The operating system chooses for every program which kind of core it gets. That way the battery lasts longer."],
      bouwer: ["Een zuinige kern is kleiner en tikt langzamer, maar doet hetzelfde werk met veel minder energie. Het besturingssysteem kijkt hoeveel een programma vraagt en hoe belangrijk het is. Werk op de achtergrond gaat naar de zuinige kernen, wat je nu ziet naar de snelle. Moet er even veel gebeuren, dan helpen de zuinige kernen ook mee.", "A thrifty core is smaller and ticks slower, but does the same work with much less energy. The operating system looks at how much a program asks for and how important it is. Background work goes to the thrifty cores, what you see now to the fast ones. When a lot has to happen at once, the thrifty cores help out too."],
      maker: ["Heterogene multiprocessing (ARM big.LITTLE, Intel P- en E-cores, Apple performance- en efficiencykernen) vraagt een planner die energie meeweegt. Linux gebruikt energy-aware scheduling met een energiemodel per kerntype; Windows krijgt van de processor zelf hints per thread. macOS plant op basis van QoS-klassen die de app zelf opgeeft.", "Heterogeneous multiprocessing (ARM big.LITTLE, Intel P- and E-cores, Apple performance and efficiency cores) needs a scheduler that weighs energy. Linux uses energy-aware scheduling with an energy model per core type; Windows gets per-thread hints from the processor itself. macOS schedules based on QoS classes the app itself declares."]
    }
  ],
  proef: {
    w: "osBeurt",
    kop: ["Hoe lang wachten?", "How long to wait?"],
    tekst: ["Je programma heeft net zijn beurt gehad. Hoeveel milliseconden wacht het tot de volgende?", "Your program has just had its turn. How many milliseconds does it wait until the next one?"],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Waarom zet het besturingssysteem een wekker in de processor?", "Why does the operating system set an alarm in the processor?"],
      opts: [
        ["Zodat geen programma de processor kan vasthouden", "So no program can hold on to the processor"],
        ["Zodat de klok op het scherm de goede tijd blijft aangeven", "So the clock on the screen keeps showing the right time"],
        ["Zodat de computer om middernacht vanzelf opnieuw opstart", "So the computer restarts by itself at midnight"],
        ["Zodat programma’s weten wanneer ze moeten opslaan", "So programs know when they have to save"]
      ],
      a: 0,
      why: ["Na een paar milliseconden krijgt het systeem altijd de beurt terug.", "After a few milliseconds the system always gets the turn back."]
    },
    {
      q: ["Vier programma’s staan klaar, beurten van 10 milliseconden. Hoe lang wacht je programma na zijn beurt?", "Four programs are ready, turns of 10 milliseconds. How long does your program wait after its turn?"],
      opts: [
        ["30 milliseconden", "30 milliseconds"],
        ["40 milliseconden", "40 milliseconds"],
        ["10 milliseconden", "10 milliseconds"],
        ["4 milliseconden", "4 milliseconds"]
      ],
      a: 0,
      why: ["De drie anderen zijn eerst: 3 × 10 = 30.", "The three others go first: 3 × 10 = 30."]
    },
    {
      q: ["Waarom kan een computer honderden programma’s open hebben zonder traag te worden?", "Why can a computer have hundreds of programs open without getting slow?"],
      opts: [
        ["De meeste wachten en krijgen dan geen beurt", "Most are waiting and then get no turn"],
        ["Elk programma krijgt zijn eigen processor in de computer", "Every program gets its own processor in the computer"],
        ["Programma’s die open staan worden steeds kleiner gemaakt", "Programs that are open are made smaller and smaller"],
        ["Het besturingssysteem sluit stiekem de helft af", "The operating system secretly closes half of them"]
      ],
      a: 0,
      why: ["Wachten kost geen rekentijd.", "Waiting costs no computing time."]
    }
  ],
  kern: [
    ["Een wekker in de processor geeft het besturingssysteem steeds de beurt terug.", "An alarm in the processor keeps giving the turn back to the operating system."],
    ["De wachttijd is het aantal andere programma’s keer de lengte van een beurt.", "The waiting time is the number of other programs times the length of a turn."],
    ["Wachtende programma’s krijgen geen beurt, en wat haast heeft gaat voor.", "Waiting programs get no turn, and what is in a hurry goes first."]
  ]
});
