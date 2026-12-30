import { les } from '../../les.ts';

export default les({
  slug: "maak-binnen-onderbrekingen-van-binnen",
  titel: ["Onderbrekingen van binnen", "Interrupts from the inside"],
  doel: ["Ontdek wat de chip precies doet als een knop of timer hem onderbreekt, en waarom het stukje dan kort moet zijn.", "Discover what the chip does exactly when a button or timer interrupts it, and why that piece must then be short."],
  leer: ["Bij een onderbreking bewaart de chip eerst waar hij was. Dan zoekt hij in een vaste tabel op welk stukje programma bij het seintje hoort, voert dat uit en gaat terug. Dat stukje moet kort zijn, want zolang het draait, staat de rest stil.", "At an interrupt the chip first saves where it was. Then it looks up in a fixed table which piece of program belongs to the signal, runs it and goes back. That piece must be short, because while it runs, the rest stands still."],
  kaarten: [
    {
      kop: ["Een seintje van een onderdeel", "A signal from a part"],
      tekst: ["Een knop, een timer of de radio kan de processor een seintje geven: er is iets gebeurd. De processor maakt dan de opdracht af waar hij mee bezig was, en springt naar een stukje programma dat bij dat seintje hoort. Het lijkt op een deurbel terwijl je aan het lezen bent: je maakt je zin af, doet open, en leest daarna verder. Zonder deurbel zou je elke minuut naar de deur moeten lopen om te kijken of er iemand staat.", "A button, a timer or the radio can give the processor a signal: something has happened. The processor then finishes the instruction it was busy with, and jumps to a piece of program that belongs to that signal. It is like a doorbell while you are reading: you finish your sentence, open the door, and then read on. Without a doorbell you would have to walk to the door every minute to see if anyone is there."],
      bouwer: ["Zo’n seintje heet een interrupt. Elk onderdeel van de chip heeft een eigen draadje naar een verkeersregelaar bij de processor. Die regelaar beslist of en wanneer de processor onderbroken wordt.", "Such a signal is called an interrupt. Every part of the chip has its own small wire to a traffic controller next to the processor. That controller decides whether and when the processor is interrupted."],
      maker: ["Bij de Arm-processor op de micro:bit kent die regelaar per seintje aan of uit, een voorrang en een vlag die zegt dat het seintje wacht. Een seintje dat uit staat, blijft wachten tot je het aanzet; het gaat niet verloren.", "With the Arm processor on the micro:bit that controller knows on or off, a priority and a flag that says the signal is waiting. A signal that is switched off stays waiting until you switch it on; it is not lost."]
    },
    {
      kop: ["Eerst bewaren waar je was", "First save where you were"],
      tekst: ["Voor de processor wegspringt, bewaart hij waar hij was en wat er in zijn registers stond. Hij legt dat op een stapel in het werkgeheugen. Na het stukje haalt hij alles terug en gaat hij verder alsof er niets gebeurd is. Vergelijk het met een bladwijzer in je boek. Vergeet je die, dan weet je niet meer op welke bladzijde je was. De chip doet dit helemaal zelf, in minder dan een miljoenste seconde.", "Before the processor jumps away, it saves where it was and what was in its registers. It puts that on a stack in working memory. After the piece it takes everything back and carries on as if nothing happened. Compare it with a bookmark in your book. If you forget it, you no longer know which page you were on. The chip does this all by itself, in less than a millionth of a second."],
      bouwer: ["Die stapel werkt als een stapel borden: wat het laatst erop ging, gaat er het eerst af. Daardoor kan een onderbreking zelf ook onderbroken worden; elke laag legt zijn eigen bord erbovenop.", "That stack works like a stack of plates: what went on last comes off first. Because of that an interrupt can itself be interrupted too; each layer puts its own plate on top."],
      maker: ["Een Arm Cortex-M4 zet acht registers vanzelf op de stapel, in 12 tikken. Op 64 miljoen tikken per seconde is dat minder dan een vijfde microseconde. Komt er tijdens het terugzetten een nieuw seintje, dan slaat hij het terugzetten en opnieuw bewaren over.", "An Arm Cortex-M4 puts eight registers on the stack by itself, in 12 ticks. At 64 million ticks per second that is less than a fifth of a microsecond. If a new signal arrives during the restoring, it skips the restoring and saving again."]
    },
    {
      kop: ["Een tabel met adressen", "A table of addresses"],
      tekst: ["Hoe weet de chip welk stukje bij de knop hoort en welk bij de timer? Helemaal aan het begin van het flashgeheugen staat een tabel. Op plek 1 staat het adres voor het ene seintje, op plek 2 dat voor het volgende, en zo verder. Net als de bordjes naast de bellen van een flat: elke bel hoort bij één deur. Staat er een verkeerd adres in de tabel, dan springt de processor naar onzin en loopt alles vast.", "How does the chip know which piece belongs to the button and which to the timer? Right at the start of flash memory there is a table. In place 1 is the address for one signal, in place 2 the one for the next, and so on. Just like the name plates next to the doorbells of a block of flats: each bell belongs to one door. If there is a wrong address in the table, the processor jumps to nonsense and everything freezes."],
      bouwer: ["Die tabel heet de vectortabel. Je zet hem niet zelf in elkaar: de bibliotheek van je bordje vult hem bij het bouwen van je programma. Als je in MicroPython een functie aan een knop koppelt, zet de bibliotheek die functie achter het seintje.", "That table is called the vector table. You do not put it together yourself: the library of your board fills it in when your program is built. When you link a function to a button in MicroPython, the library puts that function behind the signal."],
      maker: ["Op een Cortex-M staat op adres 0 de beginwaarde van de stapel en op adres 4 het startadres na een herstart. Daarna volgen de foutmeldingen van de processor en dan de seintjes van de onderdelen, elk 4 bytes. Een seintje zonder eigen stukje springt naar een standaardstukje dat blijft hangen.", "On a Cortex-M address 0 holds the starting value of the stack and address 4 the start address after a restart. After that come the fault reports of the processor and then the signals of the parts, each 4 bytes. A signal without its own piece jumps to a default piece that hangs."]
    },
    {
      kop: ["Kort houden", "Keep it short"],
      tekst: ["Zolang het stukje bij een onderbreking draait, wacht de rest van je programma. Ook andere seintjes kunnen moeten wachten. Daarom doe je in zo’n stukje zo weinig mogelijk: zet een vlag of tel één op, en laat het echte werk aan de hoofdlus. Neem de telefoon dus wel op, maar zeg dat je straks terugbelt. Een pauze of een lange berekening hoort er nooit in.", "While the piece of an interrupt runs, the rest of your program waits. Other signals may have to wait too. That is why you do as little as possible in such a piece: set a flag or add one, and leave the real work to the main loop. So do pick up the phone, but say that you will call back later. A pause or a long calculation never belongs in there."],
      bouwer: ["Iets op het scherm zetten, wachten of een bericht over wifi sturen hoort er niet in. Een seintje met voorrang mag een minder belangrijk stukje wel onderbreken; zo komt een snelle teller voor een motor altijd op tijd.", "Putting something on the screen, waiting or sending a message over wifi does not belong in it. A signal with priority may interrupt a less important piece; that way a fast counter for a motor is always on time."],
      maker: ["In MicroPython mag een onderbreking geen nieuw geheugen aanvragen: een lijst langer maken of een tekst samenvoegen geeft een fout. Met micropython.schedule() zet je een functie in de wachtrij, en die draait dan zo snel mogelijk buiten de onderbreking.", "In MicroPython an interrupt may not request new memory: making a list longer or joining a text gives an error. With micropython.schedule() you put a function in the queue, and it then runs as soon as possible outside the interrupt."]
    },
    {
      kop: ["Een getal dat twee kanten op gaat", "A number shared by two sides"],
      tekst: ["Telt de onderbreking hoe vaak je drukte, en leest de hoofdlus dat getal, dan gebruiken twee stukken programma hetzelfde vakje. Dat gaat meestal goed, maar soms net niet: de onderbreking komt precies terwijl de hoofdlus het getal aan het veranderen is. Dan raakt er een druk kwijt, en je ziet het maar één keer in de duizend. De oplossing: zet de seintjes heel even uit terwijl je het getal verandert.", "If the interrupt counts how often you pressed, and the main loop reads that number, then two pieces of program use the same box. That usually goes well, but sometimes just not: the interrupt comes exactly while the main loop is changing the number. Then a press gets lost, and you only see it once in a thousand times. The solution: switch the signals off for a moment while you change the number."],
      bouwer: ["Zo’n fout heet een race condition. Stap voor stap: de hoofdlus leest 5, de onderbreking maakt er 6 van, en daarna schrijft de hoofdlus een 0. De zesde druk is dan nooit geteld. Doe het lezen en het op 0 zetten daarom samen, terwijl de onderbrekingen uit staan.", "Such an error is called a race condition. Step by step: the main loop reads 5, the interrupt turns it into 6, and then the main loop writes a 0. The sixth press is then never counted. So do the reading and the setting to 0 together, while the interrupts are switched off."],
      maker: ["In C moet zo’n gedeeld getal volatile heten, anders mag de vertaler het in een register houden en ziet de hoofdlus de nieuwe waarde nooit. Een getal van 64 bits op een 32-bits chip lees je in twee keer, dus ook daar kan een onderbreking net tussen komen.", "In C such a shared number must be called volatile, otherwise the compiler may keep it in a register and the main loop never sees the new value. A 64-bit number on a 32-bit chip is read in two goes, so there too an interrupt can come just in between."]
    },
    {
      kop: ["Wie gaat voor?", "Who goes first?"],
      tekst: ["Wat als er twee seintjes tegelijk komen, bijvoorbeeld van de knop en van de timer? Elk soort seintje krijgt een voorrangsnummer. Het belangrijkste wordt eerst afgehandeld, het andere wacht even. Een seintje dat over geluid of een motor gaat, krijgt vaak voorrang, omdat dat niet mag haperen. Zo gaat een ambulance ook voor op een gewone auto.", "What if two signals arrive at once, for example from the button and from the timer? Each kind of signal gets a priority number. The most important one is handled first, the other waits a moment. A signal about sound or a motor often gets priority, because that must not stutter. In the same way an ambulance goes before an ordinary car."],
      bouwer: ["Komt er tijdens het afhandelen een belangrijker seintje binnen, dan kan de processor het werk zelfs onderbreken voor dat belangrijkere, en daarna verder gaan waar hij was. Een minder belangrijk seintje onderbreekt nooit een belangrijker. Zo blijft het belangrijkste altijd op tijd, ook als er veel tegelijk gebeurt.", "If a more important signal arrives while handling one, the processor can even interrupt that work for the more important one, and then continue where it was. A less important signal never interrupts a more important one. That way the most important always stays on time, even when a lot happens at once."],
      maker: ["Bij Arm Cortex-M regelt de NVIC (nested vectored interrupt controller) prioriteiten, vaak 8 of 16 niveaus, waarbij een lager getal voorgaat. Een interrupt met hogere prioriteit kan een lopende afhandeling onderbreken (nesting). Gelijke prioriteit wacht (tail-chaining). Een kritieke sectie zet interrupts kort uit.", "On Arm Cortex-M the NVIC (nested vectored interrupt controller) manages priorities, often 8 or 16 levels, where a lower number goes first. An interrupt with higher priority can interrupt a running handler (nesting). Equal priority waits (tail-chaining). A critical section switches interrupts off briefly."]
    }
  ],
  proef: {
    w: "maak-binnen-onderbreking",
    kop: ["Klopt het of niet?", "True or not?"],
    tekst: ["Lees wat er over onderbrekingen gezegd wordt, en tik bij elke zin of hij klopt.", "Read what is said about interrupts, and tap for each sentence whether it is true."],
    opdracht: ["Beoordeel alle vijf zinnen goed.", "Judge all five sentences correctly."]
  },
  vragen: [
    {
      q: ["Wat doet de chip als eerste bij een onderbreking?", "What does the chip do first at an interrupt?"],
      opts: [
        ["Hij bewaart waar hij was en wat er in zijn registers stond", "It saves where it was and what was in its registers"],
        ["Hij begint het hele programma opnieuw vanaf de eerste regel", "It starts the whole program again from the first line"],
        ["Hij wist het werkgeheugen zodat er ruimte is voor het stukje", "It clears the working memory so there is room for the piece"],
        ["Hij wacht tot de hoofdlus helemaal klaar is met zijn ronde", "It waits until the main loop has completely finished its round"]
      ],
      a: 0,
      why: ["Daarna kan hij precies verder waar hij was.", "After that it can carry on exactly where it was."]
    },
    {
      q: ["Waar staat welk stukje bij welk seintje hoort?", "Where is it stored which piece belongs to which signal?"],
      opts: [
        ["In een tabel met adressen aan het begin van het flashgeheugen", "In a table of addresses at the start of flash memory"],
        ["In het register waarmee je de pinnen aan en uit zet", "In the register with which you switch the pins on and off"],
        ["In de klok die de maat aangeeft voor de hele chip", "In the clock that sets the pace for the whole chip"],
        ["Op een server die het bordje via wifi om raad vraagt", "On a server the board asks for advice over wifi"]
      ],
      a: 0,
      why: ["Dat is de vectortabel.", "That is the vector table."]
    },
    {
      q: ["Zet op volgorde wat er gebeurt als je op een knop drukt die een onderbreking geeft.", "Put in order what happens when you press a button that gives an interrupt."],
      opts: [
        ["De pin verandert en de regelaar geeft een seintje", "The pin changes and the controller gives a signal"],
        ["De processor bewaart waar hij was op de stapel", "The processor saves where it was on the stack"],
        ["De processor zoekt het adres op in de tabel", "The processor looks up the address in the table"],
        ["Het korte stukje zet een vlag", "The short piece sets a flag"],
        ["De processor haalt alles terug en gaat verder", "The processor takes everything back and carries on"]
      ],
      why: ["Eerst het seintje en het bewaren, dan opzoeken, uitvoeren en terug.", "First the signal and the saving, then looking up, running and going back."],
      kind: "order"
    }
  ],
  kern: [
    ["Bij een onderbreking bewaart de chip eerst waar hij was op de stapel.", "At an interrupt the chip first saves where it was on the stack."],
    ["De vectortabel zegt welk stukje programma bij welk seintje hoort.", "The vector table says which piece of program belongs to which signal."],
    ["Houd het stukje kort en wees voorzichtig met een getal dat ook de hoofdlus gebruikt.", "Keep the piece short and be careful with a number the main loop uses too."]
  ]
});
