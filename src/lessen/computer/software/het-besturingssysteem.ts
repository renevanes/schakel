import { les } from '../../les.ts';

export default les({
  slug: "ai-het-besturingssysteem",
  titel: ["Het besturingssysteem", "The operating system"],
  doel: ["Ontdek hoe één processor muziek, een browser en een download tegelijk laat lopen.", "Discover how one processor runs music, a browser and a download at the same time."],
  leer: ["Het besturingssysteem geeft programma’s om de beurt een paar tikken.", "The operating system gives programs a few ticks each, in turn."],
  kaarten: [
    {
      kop: ["Eén processor, veel programma’s", "One processor, many programs"],
      tekst: ["Jouw computer voert één programma uit, opdracht na opdracht. Je laptop lijkt er honderd tegelijk te doen: muziek, een browser, een download. Toch doet een processor maar één opdracht tegelijk. Een laptop heeft wel een paar kernen: kleine processors naast elkaar. Maar ook elke kern doet maar één ding tegelijk. Hoe kan dat dan? Door heel snel te wisselen, zo snel dat jij de wisselingen niet ziet.", "Your computer runs one program, instruction after instruction. Your laptop seems to do a hundred at once: music, a browser, a download. Yet a processor does only one instruction at a time. A laptop does have a few cores: small processors side by side. But each core also does only one thing at a time. How is that possible? By switching very fast, so fast that you do not see the changes."],
      bouwer: ["In vaktaal heet een programma dat draait een proces, en een kern een core. Dat snelle wisselen heet multitasking. Heeft een laptop 8 kernen en 300 processen, dan kunnen er dus hooguit 8 op hetzelfde moment rekenen. De rest wacht, en de meeste hebben op dat moment ook niets te doen.", "The technical name for a program that is running is a process. That fast switching is called multitasking. If a laptop has 8 cores and 300 processes, at most 8 can calculate at the same moment. The rest wait, and most of them have nothing to do at that moment anyway."],
      maker: ["Een kern heeft één programmateller en voert één opdrachtenstroom uit. Met 8 kernen lopen er hooguit 8 tegelijk; de honderden andere programma’s wachten. Het besturingssysteem bepaalt wie er op welke kern draait.", "A core has one program counter and runs one stream of instructions. With 8 cores at most 8 run at once; the hundreds of other programs wait. The operating system decides who runs on which core."]
    },
    {
      kop: ["Om de beurt", "Taking turns"],
      tekst: ["Het besturingssysteem (zoals Windows, macOS of Android) is het programma dat de beurten verdeelt. Elk programma krijgt een paar duizendste seconde, dan is de volgende aan de beurt. Zo snel dat het tegelijk lijkt. Het lijkt op een ober met tien tafels: hij staat steeds maar bij één tafel, en toch voelt niemand zich vergeten. Bij elke wissel onthoudt het systeem precies waar een programma gebleven was, zodat het later zonder hapering verdergaat.", "The operating system (like Windows, macOS or Android) is the program that hands out the turns. Each program gets a few thousandths of a second, then the next one has its turn. So fast that it seems simultaneous. It is like a waiter with ten tables: they are only ever at one table, and yet nobody feels forgotten. At each switch the system remembers exactly where a program had got to, so that it carries on later without a hitch."],
      bouwer: ["Zo’n beurt heet een tijdsplakje (time slice). Een klok in de processor geeft na een paar milliseconden een seintje, een interrupt, en dan neemt het besturingssysteem het over. Het bewaart de registers en de programmateller van het ene proces en zet die van het andere terug. Dat heet een context switch.", "Such a turn is called a time slice. A clock in the processor gives a signal after a few milliseconds, an interrupt, and then the operating system takes over. It saves the registers and the program counter of one process and puts back those of the other. That is called a context switch."],
      maker: ["Elke paar ms geeft een timer een interrupt. De processor springt dan naar de planner (scheduler) van het besturingssysteem, die kiest welk programma nu mag. Programma’s die wachten op een toets of op de SSD slaat hij over.", "Every few ms a timer gives an interrupt. The processor then jumps to the scheduler of the operating system, which chooses which program may run now. Programs waiting for a key or for the SSD are skipped."]
    },
    {
      kop: ["Wisselen kost tijd", "Switching takes time"],
      tekst: ["Bij elke wissel moet de processor opschrijven waar het programma was: bij welke opdracht hij stond en welk getal hij aan het uitrekenen was. Bij jouw computer houdt de programmateller bij welke opdracht aan de beurt is. Later zet de processor alles terug en gaat hij verder waar hij was. Dat opschrijven en terugzetten kost tikken (stapjes van de klok) waarin niets nuttigs gebeurt. Te vaak wisselen kost dus tijd; te weinig wisselen laat de muziek haperen.", "At every switch the processor must write down where the program was: which instruction it was at and which number it was working on. In your computer the program counter keeps track of which instruction is next. Later the processor puts everything back and carries on where it was. Writing down and putting back takes ticks (steps of the clock) in which nothing useful happens. Switching too often costs time; switching too rarely makes the music stutter."],
      bouwer: ["Bij elke wissel bewaart de processor de programmateller en de registers van het ene programma in het geheugen, en zet die van het volgende terug. Dat heet een contextwissel (context switch). Het kost tikken van de klok waarin niets nuttigs gebeurt.", "At every switch the processor saves the program counter and the registers of one program in memory, and restores those of the next. That is called a context switch. It costs ticks of the clock in which nothing useful happens."],
      maker: ["Een context switch bewaart de programmateller, registers en geheugeninstellingen en laadt die van het volgende programma; dat kost enkele microseconden. Een kortere beurt maakt muziek en muis vloeiender, maar verspilt meer tijd aan wisselen.", "A context switch saves the program counter, registers and memory settings and loads those of the next program; that takes a few microseconds. A shorter turn makes music and mouse smoother, but wastes more time on switching."]
    },
    {
      kop: ["Wachten kost geen beurt", "Waiting costs no turn"],
      tekst: ["De meeste programma’s doen meestal niets. De tekstverwerker wacht op een toets, de download op het volgende stukje van internet. Het besturingssysteem slaat ze over tot er iets gebeurt. Druk je op een toets, dan geeft het toetsenbord een seintje en is de tekstverwerker meteen weer aan de beurt. Daarom kunnen er honderd programma’s openstaan zonder dat je laptop trager wordt.", "Most programs do nothing most of the time. The word processor waits for a key, the download for the next piece from the internet. The operating system skips them until something happens. Press a key, and the keyboard gives a signal and the word processor gets a turn straight away. That is why a hundred programs can be open without your laptop getting slower."],
      bouwer: ["Een programma dat wacht op een toets, de SSD of het netwerk staat op wachten en krijgt geen tijdsplakje. Komt de toets binnen, dan geeft het toetsenbord een interrupt en zet het besturingssysteem het programma terug in de rij. Zo gaat bijna alle tijd naar programma’s die echt iets te doen hebben.", "A program waiting for a key, the SSD or the network is set to waiting and gets no time slice. When the key comes in, the keyboard gives an interrupt and the operating system puts the program back in the queue. That way almost all the time goes to programs that really have something to do."],
      maker: ["Elk programma is klaar, bezig of wachtend. Alleen klare programma’s staan in de rij van de planner (scheduler). Een interrupt van een apparaat maakt een wachtend programma weer klaar. Staat er niets klaar, dan zet het besturingssysteem de kern in een zuinige slaapstand tot de volgende interrupt.", "Every program is ready, running or waiting. Only ready programs are in the queue of the scheduler. An interrupt from a device makes a waiting program ready again. If nothing is ready, the operating system puts the core into a frugal sleep until the next interrupt."]
    },
    {
      kop: ["Een voorbeeld: wie gaat voor", "An example: who goes first"],
      tekst: ["Stel dat er twintig programma’s iets te doen hebben en elk een beurt van 10 duizendste seconde krijgt. Dan wacht de muziek na elke beurt 19 × 10 = 190 duizendste seconde. Dat hoor je als een tik. Daarom krijgt wat je nu ziet en hoort voorrang. De muziek mag na elke andere beurt weer, en wacht nooit langer dan 10 duizendste seconde. Een download die een tel later klaar is, merk je niet.", "Suppose twenty programs have something to do and each gets a turn of 10 thousandths of a second. Then the music waits 19 × 10 = 190 thousandths of a second after each turn. You hear that as a click. That is why what you see and hear right now gets priority. The music may go again after every other turn, and never waits longer than 10 thousandths of a second. A download that finishes a second later, you do not notice."],
      bouwer: ["Twintig programma’s met een tijdsplakje van 10 ms: de muziek wacht 19 × 10 = 190 ms tussen twee beurten, en hapert. Met voorrang (prioriteit) komt de muziek na elke andere beurt aan de beurt: hooguit 10 ms wachten. De download krijgt minder vaak een beurt, maar is maar een fractie later klaar.", "Twenty programs with a time slice of 10 ms: the music waits 19 × 10 = 190 ms between two turns, and stutters. With priority the music gets a turn after every other turn: at most 10 ms of waiting. The download gets a turn less often, but finishes only a fraction later."],
      maker: ["Een planner met prioriteiten kiest steeds het klare programma met de hoogste voorrang. Programma’s die vaak wachten, zoals muziek en de muis, krijgen vanzelf voorrang, want ze gebruiken hun beurt maar kort. Rekenwerk dat zijn hele beurt opmaakt, zakt naar achteren. Zo blijft de laptop vlot terwijl op de achtergrond een update draait.", "A scheduler with priorities always picks the ready program with the highest priority. Programs that wait often, like music and the mouse, get priority automatically, because they use their turn only briefly. Number crunching that uses up its whole turn sinks to the back. That way the laptop stays responsive while an update runs in the background."]
    },
    {
      kop: ["Een voorbeeld: zelf kijken", "An example: see for yourself"],
      tekst: ["Op een laptop kun je zelf zien welke programma’s er draaien. Op Windows heet dat Taakbeheer, op een Mac Activiteitenweergave. Je ziet er een lange lijst, vaak meer dan honderd. Bij bijna allemaal staat dat ze nul procent van de processor gebruiken: ze wachten. Alleen het programma waar je nu mee bezig bent, gebruikt echt een stuk. Klik je op de kolom, dan staat de drukste bovenaan.", "On a laptop you can see for yourself which programs are running. On Windows it is called Task Manager, on a Mac Activity Monitor. You see a long list there, often more than a hundred. Almost all of them say they use zero percent of the processor: they are waiting. Only the program you are busy with right now really uses a share. Click the column and the busiest is at the top."],
      bouwer: ["In Taakbeheer staat per proces hoeveel procent van de processortijd het de laatste seconde kreeg, en hoeveel werkgeheugen het gebruikt. Honderd procent betekent: alle kernen waren de hele tijd bezig. Een programma dat lang veel processortijd vraagt terwijl je niets doet, is verdacht: het kan vastzitten in een lus of iets doen wat je niet weet.", "Task Manager shows per process what percentage of processor time it got in the last second, and how much working memory it uses. A hundred percent means: all cores were busy all the time. A program that asks for a lot of processor time for a long while when you are doing nothing is suspicious: it may be stuck in a loop or doing something you do not know about."],
      maker: ["Het percentage is de som van de CPU-tijd van alle threads van het proces gedeeld door de wandkloktijd maal het aantal logische kernen. Op Linux toont top het per kern, zodat één proces 400 procent kan halen. Een systeem met honderden processen heeft vaak duizenden threads, waarvan de meeste in een wachttoestand staan en niet in de wachtrij van de planner.", "The percentage is the sum of the CPU time of all the process’s threads divided by the wall-clock time times the number of logical cores. On Linux top shows it per core, so one process can reach 400 percent. A system with hundreds of processes often has thousands of threads, most of which are in a waiting state and not in the scheduler’s queue."]
    }
  ],
  proef: {
    w: "os",
    kop: ["Proefje: beurten verdelen", "Try it: handing out turns"],
    tekst: ["Drie programma’s delen één processor. Kies hoeveel tikken elk programma per beurt krijgt. De muziek hapert als hij langer dan 8 tikken moet wachten.", "Three programs share one processor. Choose how many ticks each program gets per turn. The music stutters if it has to wait longer than 8 ticks."],
    opdracht: ["Laat de muziek niet haperen, met zo weinig mogelijk wissels.", "Keep the music from stuttering, with as few switches as possible."]
  },
  vragen: [
    {
      q: ["Wat doet het besturingssysteem?", "What does the operating system do?"],
      opts: [
        ["Het verdeelt de beurten tussen programma’s", "It hands out turns between programs"],
        ["Het maakt de processor groter", "It makes the processor bigger"],
        ["Het vertaalt woorden naar getallen", "It translates words into numbers"],
        ["Het schrijft zelf de inhoud van elk open bestand", "It writes the contents of every open file itself"]
      ],
      a: 0,
      why: ["Vertalen is de compiler. Het besturingssysteem regelt wie de processor mag gebruiken.", "Translating is the compiler. The operating system decides who may use the processor."]
    },
    {
      q: ["Waarom niet na elke tik wisselen?", "Why not switch after every tick?"],
      opts: [
        ["Elke wissel kost zelf ook tijd", "Every switch takes time itself"],
        ["Dan hapert de muziek", "Then the music stutters"],
        ["Dat kan de processor niet", "The processor cannot do that"],
        ["De snelheid van de klok daalt bij iedere wissel", "The clock slows down at every switch"]
      ],
      a: 0,
      why: ["Bij elke wissel bewaart de processor waar hij was. Dat zijn tikken waarin niets nuttigs gebeurt.", "At every switch the processor saves where it was. Those are ticks in which nothing useful happens."]
    },
    {
      q: ["De muziek en de browser delen één processor. Zet één wissel van de muziek naar de browser op volgorde.", "The music and the browser share one processor. Put one switch from the music to the browser in order."],
      opts: [
        ["De beurt van de muziek is om", "The music’s turn is over"],
        ["De processor schrijft op waar de muziek was, met de programmateller", "The processor writes down where the music was, with the program counter"],
        ["De processor zet terug waar de browser was", "The processor puts back where the browser was"],
        ["De browser rekent verder waar hij stopte", "The browser carries on where it stopped"]
      ],
      why: ["Eerst opschrijven, dan terugzetten: zo kan elk programma later verder waar het was.", "First write down, then put back: that way each program can later carry on where it was."],
      kind: "order"
    }
  ],
  kern: [
    ["Een processor doet één ding tegelijk, maar wisselt heel snel tussen programma’s.", "A processor does one thing at a time, but switches very quickly between programs."],
    ["Het besturingssysteem verdeelt de beurten: elk programma krijgt een paar duizendste seconde.", "The operating system shares out the turns: each program gets a few thousandths of a second."],
    ["Bij elke wissel schrijft de processor op waar het programma was, en dat kost tijd.", "At each switch the processor writes down where the program was, and that takes time."]
  ]
});
