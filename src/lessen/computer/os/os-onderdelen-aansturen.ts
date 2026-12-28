import { les } from '../../les.ts';

export default les({
  slug: "ai-os-onderdelen-aansturen",
  titel: ["Onderdelen aansturen", "Driving the parts"],
  doel: ["Ontdek hoe het besturingssysteem met toetsenbord, schijf en netwerkkaart praat: met stuurprogramma’s, onderbrekingen en een kopieerhulp.", "Discover how the operating system talks to the keyboard, disk and network card: with device drivers, interrupts and a copy helper."],
  leer: ["Voor elk soort onderdeel heeft het besturingssysteem een stuurprogramma. Onderdelen melden zich met een onderbreking als er iets is, zodat niemand steeds hoeft te kijken. Grote hoeveelheden gegevens kopieert een kopieerhulp zelf, zonder de processor.", "For every kind of part the operating system has a device driver. Parts report with an interrupt when something happens, so nobody has to keep looking. Large amounts of data are copied by a copy helper itself, without the processor."],
  kaarten: [
    {
      kop: ["Een vertaler per onderdeel", "A translator per part"],
      tekst: ["Elke printer, netwerkkaart en videokaart praat anders. Het besturingssysteem kan ze niet allemaal kennen. Daarom heeft elk onderdeel een stuurprogramma: een vertaler tussen de algemene vragen van het systeem en de taal van dat ene onderdeel. Een app zegt alleen: druk deze bladzijde af. Welk merk printer het is, hoeft hij niet te weten. Koop je een andere printer, dan verandert er dus niets aan de app, alleen aan de vertaler ertussen.", "Every printer, network card and graphics card talks differently. The operating system cannot know them all. That is why every part has a device driver: a translator between the general requests of the system and the language of that one part. An app only says: print this page. It does not have to know what make of printer it is. So if you buy another printer, nothing changes in the app, only in the translator in between."],
      bouwer: ["Een app zegt alleen: print dit. Het besturingssysteem geeft dat door aan het stuurprogramma van jouw printer, en dat weet welke getallen de printer nodig heeft.", "An app only says: print this. The operating system passes that to the driver of your printer, and that knows which numbers the printer needs."],
      maker: ["Veel apparaten volgen een standaard, zoals USB-toetsenborden en -sticks. Dan is één algemeen stuurprogramma genoeg. Videokaarten en wifichips hebben bijna altijd een eigen stuurprogramma van de maker nodig, met duizenden regels code die in de beschermde stand draaien.", "Many devices follow a standard, like USB keyboards and sticks. Then one general driver is enough. Graphics cards and wifi chips almost always need their own driver from the maker, with thousands of lines of code running in protected mode."]
    },
    {
      kop: ["Een seintje als er iets is", "A signal when something happens"],
      tekst: ["Het besturingssysteem kan niet steeds bij het toetsenbord gaan kijken of je iets typt. Daarom geeft het toetsenbord een seintje als je drukt. De processor onderbreekt dan even wat hij deed, en het stuurprogramma haalt de toets op. Dat heet een interrupt. Het is het verschil tussen steeds uit het raam kijken of er bezoek is, en gewoon wachten op de bel. Zo kan de processor intussen iets anders doen, of zelfs even slapen.", "The operating system cannot keep going to the keyboard to see whether you type something. That is why the keyboard gives a signal when you press. The processor then briefly interrupts what it was doing, and the driver fetches the key. That is called an interrupt. It is the difference between constantly looking out of the window for visitors, and simply waiting for the bell. That way the processor can do something else in the meantime, or even sleep for a while."],
      bouwer: ["Zo’n seintje is een onderbreking (interrupt). Elk onderdeel heeft zijn eigen nummer, zodat de processor weet welk stuurprogramma hij moet starten.", "Such a signal is an interrupt. Every part has its own number, so the processor knows which driver to start."],
      maker: ["De afhandeling moet heel kort zijn, want zolang hij loopt wachten andere onderbrekingen. Het stuurprogramma doet daarom alleen het hoogstnodige en zet de rest als klusje in de rij voor later. Een snelle netwerkkaart met miljoenen pakketjes per seconde schakelt bij drukte juist over op steeds kijken, omdat onderbrekingen dan meer kosten dan ze opleveren.", "Handling must be very short, because while it runs other interrupts wait. The driver therefore only does what is strictly needed and puts the rest in the queue as a job for later. A fast network card with millions of packets per second actually switches to polling when busy, because interrupts then cost more than they deliver."]
    },
    {
      kop: ["Steeds kijken", "Keep looking"],
      tekst: ["Soms is steeds kijken toch handig: als iets heel vaak gebeurt, of als je het op een vaste maat wilt weten. Een thermometer die je elke seconde leest, hoeft geen seintje te geven. Bij een heel snelle netwerkkaart zou elk seintje zelfs in de weg zitten: miljoenen keren per seconde gestoord worden kost meer tijd dan het werk zelf. Dan haalt het systeem de berichten liever in stapels op, zoals jij de brievenbus één keer per dag leegt.", "Sometimes polling is handy after all: when something happens very often, or when you want to know it at a fixed rate. A thermometer that you read every second does not need to give a signal. With a very fast network card each signal would even get in the way: being disturbed millions of times per second takes more time than the work itself. Then the system prefers to collect the messages in piles, just as you empty the letterbox once a day."],
      bouwer: ["Polling is eenvoudig, maar kost rekentijd als er bijna nooit iets is. Een onderbreking kost niets zolang er niets gebeurt, maar elke keer dat hij komt, kost hij meer.", "Polling is simple, but costs computing time when there is almost never anything. An interrupt costs nothing as long as nothing happens, but every time it comes, it costs more."],
      maker: ["Op een bordje zonder besturingssysteem, zoals in Zelf apparaten maken, kies je dat zelf. In een groot besturingssysteem kiest het stuurprogramma, soms per seconde opnieuw, afhankelijk van hoe druk het is.", "On a board without an operating system, like in Make devices yourself, you choose that yourself. In a large operating system the driver chooses, sometimes again every second, depending on how busy it is."]
    },
    {
      kop: ["Een kopieerhulp", "A copy helper"],
      tekst: ["Een film van 2 gigabyte van de schijf naar het geheugen kopiëren, byte voor byte, zou de processor lang bezighouden. Daarom heeft de computer een kopieerhulp. De processor zegt: kopieer dit stuk naar daar. De hulp doet het en geeft een seintje als het klaar is. Dat heet DMA. Zo kan een film afspelen terwijl er op de achtergrond van alles wordt gekopieerd, zonder dat het beeld hapert.", "Copying a 2-gigabyte film from the disk to memory, byte by byte, would keep the processor busy for a long time. That is why the computer has a copy helper. The processor says: copy this piece to there. The helper does it and gives a signal when it is done. That is called DMA. That way a film can play while all sorts of things are copied in the background, without the picture stuttering."],
      bouwer: ["Zo kan de processor intussen iets anders doen. Schijven, netwerkkaarten en videokaarten kopiëren allemaal zelf naar en van het werkgeheugen.", "That way the processor can do something else in the meantime. Disks, network cards and graphics cards all copy to and from working memory themselves."],
      maker: ["Die kopieerhulp heet directe geheugentoegang. Omdat een apparaat dan zelf in het geheugen kan schrijven, kan een kwaadaardig apparaat dat ook. Daarom heeft een moderne pc een eigen vertaaltabel voor apparaten die elk apparaat alleen bij zijn eigen stukje geheugen laat.", "That copy helper is called direct memory access. Because a device can then write into memory itself, a malicious device can too. That is why a modern PC has its own translation table for devices which lets each device only reach its own piece of memory."]
    },
    {
      kop: ["Nieuw onderdeel erbij", "A new part added"],
      tekst: ["Sluit je een nieuw apparaat aan, dan vraagt het besturingssysteem: wie ben jij? Het apparaat noemt een merknummer en een typenummer. Daarmee zoekt het systeem het passende stuurprogramma op, of haalt het dat op internet. Een muis en een toetsenbord werken meteen, omdat ze allemaal dezelfde standaardtaal spreken. Pas voor de bijzondere knopjes heb je iets extra’s van de maker nodig.", "If you connect a new device, the operating system asks: who are you? The device gives a brand number and a type number. With those the system looks up the matching driver, or fetches it from the internet. A mouse and a keyboard work at once, because they all speak the same standard language. Only for the special buttons do you need something extra from the maker."],
      bouwer: ["Werkt een onderdeel raar na een update, dan is het stuurprogramma vaak de oorzaak. Een ouder stuurprogramma terugzetten lost het dan op.", "If a part behaves strangely after an update, the driver is often the cause. Putting back an older driver then solves it."],
      maker: ["Elk USB- en PCIe-apparaat heeft een fabrikantnummer en een productnummer van vier tekens, zoals 046d:c52b. Het besturingssysteem heeft een lijst die die nummers koppelt aan stuurprogramma’s. Onbekend? Dan valt het terug op een algemeen stuurprogramma voor die soort apparaten, als dat er is.", "Every USB and PCIe device has a vendor number and a product number of four characters, like 046d:c52b. The operating system has a list linking those numbers to drivers. Unknown? Then it falls back on a general driver for that kind of device, if there is one."]
    },
    {
      kop: ["Als een stuurprogramma vastloopt", "When a driver crashes"],
      tekst: ["Een stuurprogramma draait vaak in de beschermde stand van de processor, net als het besturingssysteem zelf. Er is dus geen muur omheen. Maakt het een fout, dan kan de hele computer vastlopen, niet alleen één app. In juli 2024 liep zo een fout in een stuurprogramma voor beveiliging op ongeveer 8,5 miljoen Windows-computers tegelijk vast. Vliegtuigen bleven toen aan de grond.", "A driver often runs in the processor’s protected mode, just like the operating system itself. So there is no wall around it. If it makes a mistake, the whole computer can freeze, not just one app. In July 2024 a fault in a security driver like this crashed about 8.5 million Windows computers at the same time. Planes stayed on the ground then."],
      bouwer: ["Een stuurprogramma in de kern van het besturingssysteem mag alles, dus een fout erin brengt het hele systeem neer: op Windows het blauwe scherm. Bij de storing van 19 juli 2024 las een beveiligingsprogramma een kapot bestand met regels in, en liep het stuurprogramma vast bij elke start. Daarom verplaatsen makers steeds meer stuurprogramma’s naar de gewone stand.", "A driver in the core of the operating system may do anything, so a fault in it brings down the whole system: on Windows the blue screen. In the outage of 19 July 2024 a security program read in a broken file of rules, and the driver crashed at every start. That is why makers are moving more and more drivers to normal mode."],
      maker: ["Kernelmodusdrivers delen de adresruimte van de kernel; een ongeldige geheugentoegang leidt tot een bugcheck. De CrowdStrike-storing kwam door een kanaalbestand dat een out-of-bounds-leesactie in de Falcon-sensor veroorzaakte. Windows en macOS stimuleren nu user-mode drivers en systeemextensies buiten de kernel; Linux kent eBPF met een verifier.", "Kernel-mode drivers share the kernel’s address space; an invalid memory access leads to a bug check. The CrowdStrike outage came from a channel file that caused an out-of-bounds read in the Falcon sensor. Windows and macOS now encourage user-mode drivers and system extensions outside the kernel; Linux has eBPF with a verifier."]
    }
  ],
  proef: {
    w: "osHulp",
    kop: ["Hoe gaat het?", "How does it go?"],
    tekst: ["Kies bij elke situatie hoe het besturingssysteem het aanpakt.", "For each situation, choose how the operating system handles it."],
    opdracht: ["Koppel alle vijf goed.", "Match all five correctly."]
  },
  vragen: [
    {
      q: ["Wat doet een stuurprogramma?", "What does a device driver do?"],
      opts: [
        ["Het vertaalt tussen het systeem en één soort onderdeel", "It translates between the system and one kind of part"],
        ["Het bestuurt de ventilator zodat de computer koel blijft", "It controls the fan so the computer stays cool"],
        ["Het kiest welk programma als volgende de processor krijgt", "It chooses which program gets the processor next"],
        ["Het maakt een kopie van al je bestanden op een stick", "It makes a copy of all your files on a stick"]
      ],
      a: 0,
      why: ["Zo hoeft het besturingssysteem niet elk onderdeel te kennen.", "That way the operating system does not have to know every part."]
    },
    {
      q: ["Waarom geeft een toetsenbord een seintje, in plaats van dat het systeem steeds kijkt?", "Why does a keyboard give a signal, instead of the system keeping looking?"],
      opts: [
        ["Dan kost het niets zolang je niet typt", "Then it costs nothing as long as you do not type"],
        ["Een toetsenbord kan niet bekeken worden zonder seintje", "A keyboard cannot be looked at without a signal"],
        ["Steeds kijken maakt de toetsen sneller kapot", "Constant looking wears the keys out faster"],
        ["Het seintje zorgt dat de letters goed gespeld worden", "The signal makes sure the letters are spelled correctly"]
      ],
      a: 0,
      why: ["Een onderbreking komt alleen als er iets gebeurt.", "An interrupt only comes when something happens."]
    },
    {
      q: ["Wat doet een kopieerhulp? Kies er twee.", "What does a copy helper do? Choose two."],
      opts: [
        ["Gegevens kopiëren zonder de processor", "Copying data without the processor"],
        ["Een seintje geven als de kopie klaar is", "Giving a signal when the copy is done"],
        ["Bestanden kleiner maken voordat ze gekopieerd worden", "Making files smaller before they are copied"],
        ["Kiezen welk programma een bestand mag lezen", "Choosing which program may read a file"]
      ],
      a: [0, 1],
      why: ["De processor geeft de opdracht en doet intussen iets anders.", "The processor gives the order and does something else meanwhile."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een stuurprogramma vertaalt tussen het besturingssysteem en één soort onderdeel.", "A device driver translates between the operating system and one kind of part."],
    ["Een onderbreking meldt dat er iets is, zodat niemand steeds hoeft te kijken.", "An interrupt reports that something happened, so nobody has to keep looking."],
    ["Een kopieerhulp verplaatst grote hoeveelheden gegevens zonder de processor.", "A copy helper moves large amounts of data without the processor."]
  ]
});
