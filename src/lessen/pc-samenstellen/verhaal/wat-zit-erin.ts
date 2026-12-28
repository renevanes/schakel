import { les } from '../../les.ts';

export default les({
  slug: "verhaal-samenstellen-wat-zit-erin",
  titel: ["Wat zit er in een pc?", "What is inside a PC?"],
  doel: ["Ontdek welke onderdelen een pc heeft en wat elk onderdeel doet.", "Discover which parts a PC has and what each part does."],
  leer: ["Een pc heeft een processor die rekent, werkgeheugen dat even onthoudt, een SSD die bewaart, een moederbord dat alles verbindt en een voeding die stroom geeft.", "A PC has a processor that calculates, working memory that remembers for a while, an SSD that keeps things, a motherboard that connects everything and a power supply that gives power."],
  kaarten: [
    {
      kop: ["Een keuken als voorbeeld", "A kitchen as an example"],
      tekst: ["Denk aan een keuken. De processor is de kok: hij doet het werk. Het werkgeheugen is het aanrecht: daar ligt wat je nu gebruikt. De SSD is de voorraadkast: daar blijft alles liggen, ook als de kok naar huis gaat. Is het aanrecht te klein, dan moet de kok steeds heen en weer naar de kast, hoe snel hij ook snijdt. Zo merk je dat een pc pas prettig werkt als de onderdelen bij elkaar passen.", "Think of a kitchen. The processor is the cook: it does the work. The working memory is the counter: that is where what you use right now lies. The SSD is the pantry: everything stays there, even when the cook goes home. If the worktop is too small, the cook keeps having to walk to the cupboard, however fast they chop. This shows that a PC only works well when the parts suit each other."],
      bouwer: ["De processor voert opdrachten uit. Het werkgeheugen (RAM) houdt vast waar de processor nu mee bezig is, maar vergeet alles als de stroom uitgaat. De SSD bewaart programma’s en bestanden ook zonder stroom, maar is trager dan het werkgeheugen.", "The processor carries out instructions. The working memory (RAM) holds what the processor is busy with right now, but forgets everything when the power goes off. The SSD keeps programs and files even without power, but is slower than the working memory."],
      maker: ["Het geheugen in een pc is een rij van snel en klein naar traag en groot: registers en tussengeheugen in de processor, dan DRAM als werkgeheugen (tientallen GB/s), dan flash in de SSD (een paar GB/s). Bij het opstarten laadt de processor programma’s van de SSD naar het werkgeheugen.", "Memory in a PC is a ladder from fast and small to slow and large: registers and cache in the processor, then DRAM as working memory (tens of GB/s), then flash in the SSD (a few GB/s). At start-up the processor loads programs from the SSD into the working memory."]
    },
    {
      kop: ["Het moederbord verbindt alles", "The motherboard connects everything"],
      tekst: ["Alle onderdelen zitten vast op één grote printplaat: het moederbord. Daar lopen dunne koperen sporen tussen de processor, het geheugen en de SSD. Het moederbord heeft ook de aansluitingen voor je scherm, toetsenbord en USB. Je kunt het zien als een stad met wegen: de onderdelen zijn de gebouwen, en het bord zorgt dat ze elkaar kunnen bereiken. Zelf rekent het bijna niets uit, maar zonder het bord kan geen enkel onderdeel iets doen.", "All the parts sit on one big circuit board: the motherboard. Thin copper tracks run there between the processor, the memory and the SSD. The motherboard also has the connections for your screen, keyboard and USB. You can see it as a town with roads: the parts are the buildings, and the board makes sure they can reach each other. It hardly calculates anything itself, but without the board no part can do a thing."],
      bouwer: ["Het moederbord heeft een voetje voor de processor, sleuven voor het werkgeheugen, een sleuf voor de SSD en lange sleuven voor een videokaart. De koperen sporen ertussen heten bussen: veel draadjes naast elkaar die samen een getal tegelijk doorgeven.", "The motherboard has a socket for the processor, slots for the working memory, a slot for the SSD and long slots for a graphics card. The copper tracks between them are called buses: many wires side by side that pass on a number together."],
      maker: ["De processor praat rechtstreeks met het geheugen en via PCIe-banen met de videokaart en de NVMe-SSD; de chipset op het moederbord regelt USB, geluid en netwerk. Het aantal banen en sleuven bepaalt wat je kunt aansluiten.", "The processor talks directly to the memory and through PCIe lanes to the graphics card and the NVMe SSD; the chipset on the motherboard handles USB, sound and networking. The number of lanes and slots determines what you can connect."]
    },
    {
      kop: ["Stroom en beeld", "Power and picture"],
      tekst: ["De voeding maakt van de 230 volt uit het stopcontact de lage spanningen die de onderdelen nodig hebben. De videokaart rekent alle puntjes voor je scherm uit. Zonder voeding werkt er niets. Een scherm heeft al gauw twee miljoen puntjes, die zestig keer per seconde een nieuwe kleur krijgen. Daarom laat een pc dat werk liever over aan een apart onderdeel dat niets anders doet.", "The power supply turns the 230 volts from the wall socket into the low voltages the parts need. The graphics card calculates all the dots for your screen. Without a power supply nothing works. A screen easily has two million dots, which get a new colour sixty times per second. That is why a PC prefers to leave that work to a separate part that does nothing else."],
      bouwer: ["De voeding zet 230 volt wisselspanning om in gelijkspanning van 12, 5 en 3,3 volt. De videokaart heeft een eigen processor met duizenden kleine rekenkernen, die tegelijk het beeld uitrekenen. Sommige processors hebben zelf een kleine videokaart ingebouwd.", "The power supply converts 230 volts alternating current into direct current of 12, 5 and 3.3 volts. The graphics card has its own processor with thousands of small calculating cores, which calculate the image at the same time. Some processors have a small graphics part built in."],
      maker: ["Een moderne voeding levert vooral 12 volt; het moederbord maakt daar zelf de lage kernspanning (rond 1 volt) voor de processor van. Een GPU heeft duizenden eenvoudige kernen voor parallel rekenwerk, wat hem ook geschikt maakt voor AI.", "A modern power supply delivers mostly 12 volts; the motherboard itself makes the low core voltage (around 1 volt) for the processor from it. A GPU has thousands of simple cores for parallel work, which also makes it suitable for AI."]
    },
    {
      kop: ["Een voorbeeld: een foto openen", "An example: opening a photo"],
      tekst: ["Open je een foto, dan staat die eerst op de SSD. De processor laat hem naar het werkgeheugen halen, want daar kan hij er snel bij. Daarna rekent de videokaart uit hoe het plaatje op je scherm komt. Zet je de pc uit, dan is het werkgeheugen leeg, maar de foto staat nog veilig op de SSD. Hetzelfde gebeurt bij een spel of een brief: van de kast naar het aanrecht, en pas dan aan het werk.", "When you open a photo, it is on the SSD first. The processor has it fetched into the working memory, because it can get at it quickly there. Then the graphics card works out how the picture gets onto your screen. Switch the PC off and the working memory is empty, but the photo is still safe on the SSD. The same happens with a game or a letter: from the cupboard to the worktop, and only then to work."],
      bouwer: ["Werkgeheugen (RAM) is snel, maar vergeet alles zonder stroom. Opslag (SSD) is trager, maar onthoudt. Heeft een pc te weinig werkgeheugen, dan moet hij steeds dingen terugzetten op de SSD, en wordt hij traag.", "Working memory (RAM) is fast, but forgets everything without power. Storage (SSD) is slower, but remembers. If a PC has too little working memory, it has to keep putting things back on the SSD, and it gets slow."],
      maker: ["Werkgeheugen geeft een antwoord in zo’n 80 miljardste seconde, een snelle SSD in ongeveer 80 miljoenste seconde: duizend keer trager. Daarom houdt het besturingssysteem bestanden die je net gebruikte vast in vrij werkgeheugen, zodat ze de tweede keer meteen klaarstaan.", "Working memory answers in about 80 billionths of a second, a fast SSD in about 80 millionths of a second: a thousand times slower. That is why the operating system holds on to files you just used in free working memory, so they are ready at once the second time."]
    },
    {
      kop: ["Een laptop is hetzelfde, maar kleiner", "A laptop is the same, but smaller"],
      tekst: ["Een laptop heeft dezelfde onderdelen als een grote pc: een processor, werkgeheugen, opslag, iets voor beeld en een voeding. Alleen zitten ze dicht op elkaar, en vaak vastgesoldeerd. Een accu vervangt het stopcontact. Bij een pc vervang je onderdelen los; bij een laptop meestal alleen de opslag, soms het geheugen. Daarom kies je bij een laptop meteen goed, want later aanpassen is lastig.", "A laptop has the same parts as a big PC: a processor, working memory, storage, something for the picture and a power supply. Only they sit close together, and are often soldered in. A battery replaces the wall socket. In a PC you replace parts separately; in a laptop usually only the storage, sometimes the memory. That is why you choose well straight away with a laptop, because changing it later is hard."],
      bouwer: ["In een laptop zit het rekenwerk voor beeld vaak in de processor zelf. Een losse videokaart is in een laptop een extra chip op hetzelfde moederbord, met minder ruimte voor koeling dan in een pc.", "In a laptop the calculations for the picture are often done inside the processor itself. A separate graphics card in a laptop is an extra chip on the same motherboard, with less room for cooling than in a PC."],
      maker: ["Laptopprocessors gebruiken zo’n 15 tot 45 watt, tegen 65 tot 250 watt in een pc. Het geheugen wordt vaak vlak naast de processor gesoldeerd, omdat dat zuiniger en sneller is. Daardoor is er minder ruimte om later uit te breiden.", "Laptop processors use about 15 to 45 watts, against 65 to 250 watts in a PC. The memory is often soldered right next to the processor, because that is more frugal and faster. That leaves less room to expand later."]
    }
  ],
  proef: {
    w: "pv-pc-delen",
    kop: ["Wie doet wat?", "Who does what?"],
    tekst: ["Hier zie je de onderdelen van een pc. Kies bij elk onderdeel wat het doet.", "Here you see the parts of a PC. For each part, choose what it does."],
    opdracht: ["Zet alle zes de onderdelen op de goede plek.", "Put all six parts in the right place."]
  },
  vragen: [
    {
      q: ["Wat gebeurt er met het werkgeheugen als je de pc uitzet?", "What happens to the working memory when you switch the PC off?"],
      opts: [
        ["Het vergeet alles", "It forgets everything"],
        ["Het bewaart alles voor altijd", "It keeps everything forever"],
        ["Het schuift alles naar de voeding", "It moves everything to the power supply"],
        ["Het wordt sneller", "It gets faster"]
      ],
      a: 0,
      why: ["Werkgeheugen heeft stroom nodig om te onthouden. Wat blijft, staat op de SSD.", "Working memory needs power to remember. What stays is on the SSD."]
    },
    {
      q: ["Welk onderdeel verbindt de processor, het geheugen en de SSD?", "Which part connects the processor, the memory and the SSD?"],
      opts: [
        ["Het moederbord", "The motherboard"],
        ["De voeding", "The power supply"],
        ["De kast", "The case"],
        ["Het toetsenbord", "The keyboard"]
      ],
      a: 0,
      why: ["Op het moederbord lopen de koperen sporen tussen alle onderdelen.", "The copper tracks between all the parts run on the motherboard."]
    },
    {
      q: ["Wat doet de voeding?", "What does the power supply do?"],
      opts: [
        ["Hij maakt van 230 volt de lage spanningen voor de onderdelen", "It turns 230 volts into the low voltages for the parts"],
        ["Hij rekent het beeld uit voordat het naar het scherm gaat", "It works out the picture before it goes to the screen"],
        ["Hij bewaart je bestanden als de pc uit staat", "It keeps your files while the PC is switched off"],
        ["Hij koelt de processor met een grote ventilator", "It cools the processor with a big fan"]
      ],
      a: 0,
      why: ["De onderdelen werken op 12 volt en minder. De voeding zet de spanning uit het stopcontact om.", "The parts run on 12 volts and less. The power supply converts the voltage from the wall socket."]
    }
  ],
  kern: [
    ["De processor rekent en het werkgeheugen onthoudt even.", "The processor calculates and working memory remembers for a while."],
    ["De SSD bewaart alles, ook zonder stroom.", "The SSD stores everything, even without power."],
    ["Het moederbord verbindt alles en de voeding geeft stroom.", "The motherboard connects everything and the power supply gives power."]
  ]
});
