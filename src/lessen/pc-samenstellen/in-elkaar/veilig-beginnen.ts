import { les } from '../../les.ts';

export default les({
  slug: "pcb-veilig-beginnen",
  titel: ["Veilig beginnen", "Starting safely"],
  doel: ["Zet je werkplek klaar en leer hoe je onderdelen aanpakt zonder ze te beschadigen.", "Set up your workspace and learn how to handle parts without damaging them."],
  leer: ["Stroom eraf, eerst metaal aanraken, onderdelen aan de randen vastpakken.", "Power off, touch metal first, hold parts by their edges."],
  kaarten: [
    {
      kop: ["Wat je nodig hebt", "What you need"],
      tekst: ["Een kruiskopschroevendraaier (maat 2), een grote tafel, een bakje voor schroefjes, goed licht en de handleiding van je moederbord. Meer gereedschap is meestal niet nodig. Neem ook de tijd: een eerste pc bouwen duurt al gauw een middag. Zorg dat je tafel leeg kan blijven, ook als je pas morgen verdergaat. Haast is de belangrijkste reden dat er iets misgaat, niet gebrek aan kennis.", "A Phillips screwdriver (size 2), a big table, a small tray for screws, good light and the manual of your motherboard. Usually you need no more tools. Take your time too: building a first PC easily takes an afternoon. Make sure your table can stay clear, even if you only continue tomorrow. Haste is the main reason things go wrong, not lack of knowledge."],
      bouwer: ["Een schroevendraaier met een magneetje in de punt is handig: dan valt een schroefje niet tussen de onderdelen. Leg ook een paar kabelbindertjes klaar om de kabels straks netjes weg te werken.", "A screwdriver with a magnet in the tip is handy: then a screw does not drop between the parts. Also have a few cable ties ready to tidy the cables away later."],
      maker: ["Lees vooraf de handleiding van het moederbord. Daarin staat welke sleuven je gebruikt, waar de kleine draadjes komen en welke processors het bord kent. Kijk ook of de koeler in de kast past: bij allebei staat de hoogte in millimeters.", "Read the motherboard manual beforehand. It says which slots to use, where the small wires go and which processors the board knows. Also check whether the cooler fits in the case: both list their height in millimetres."]
    },
    {
      kop: ["Statische elektriciteit", "Static electricity"],
      tekst: ["Een vonkje dat je niet eens voelt, kan een chip kapotmaken. Raak daarom eerst een kaal metalen deel van de kast aan, en werk niet op vloerbedekking. Een polsbandje tegen statische lading (ESD) is nog veiliger. Je kent het van een trui die knettert als je hem uittrekt. Die lading moet ergens heen. Raak je metaal aan, dan loopt hij veilig weg. Doe dat steeds opnieuw als je even hebt gelopen.", "A spark you do not even feel can break a chip. So first touch a bare metal part of the case, and do not work on carpet. A wrist strap against static (ESD) is even safer. You know it from a sweater that crackles when you take it off. That charge has to go somewhere. If you touch metal, it drains away safely. Do that again every time you have been walking around."],
      bouwer: ["Als je over vloerbedekking loopt, laad je jezelf op tot duizenden volt. Een vonk voel je pas vanaf ongeveer 3000 volt, maar een chip kan al bij een paar honderd volt kapotgaan.", "When you walk across carpet, you charge yourself up to thousands of volts. You only feel a spark from about 3000 volts, but a chip can already break at a few hundred volts."],
      maker: ["De lading is klein, maar de spanning hoog. In een chip zijn de laagjes die stroom tegenhouden maar een paar atomen dik, en een vonk slaat er een gaatje in. Soms gaat de chip niet meteen kapot, maar doet hij later raar. Een polsbandje heeft een weerstand van ongeveer een miljoen ohm, zodat de lading langzaam wegloopt.", "The charge is small, but the voltage is high. In a chip the layers that block current are only a few atoms thick, and a spark punches a hole in them. Sometimes the chip does not break at once, but behaves strangely later. A wrist strap has a resistance of about a million ohms, so the charge drains away slowly."]
    },
    {
      kop: ["Randen, niet contacten", "Edges, not contacts"],
      tekst: ["Pak een geheugenlatje of videokaart aan de randen vast. De goudkleurige contacten en de pootjes van de processor raak je niet aan. De voeding maak je nooit open: daarin blijft gevaarlijke spanning staan. Zie het als een foto: die pak je ook aan de rand vast, om geen vingers op het beeld te krijgen. Leg een onderdeel daarna neer op zijn eigen zakje of doos, met de contacten naar boven.", "Hold a memory stick or graphics card by its edges. Do not touch the gold contacts or the pins of the processor. Never open the power supply: dangerous voltage stays inside. Think of it like a photo: you hold that by the edge too, to keep fingers off the picture. Then put a part down on its own bag or box, with the contacts facing up."],
      bouwer: ["Onderdelen in de voeding houden spanning vast, ook als de stekker eruit is. Daarbinnen gaat het om meer dan 300 volt. Op een moederbord en een videokaart is de spanning laag: aanraken is daar niet gevaarlijk voor jou, alleen voor de chips.", "Parts inside the power supply hold on to voltage, even when it is unplugged. Inside it is more than 300 volts. On a motherboard and a graphics card the voltage is low: touching them there is not dangerous for you, only for the chips."],
      maker: ["De contacten van een latje zijn verguld, zodat ze niet roesten. Vet van je vingers maakt het contact slechter. De pootjes in een processorvoet zijn heel dun: buig je er één, dan werkt soms een deel van het geheugen of een sleuf niet meer.", "The contacts of a memory stick are gold-plated, so they do not rust. Grease from your fingers makes the contact worse. The pins in a processor socket are very thin: bend one, and sometimes part of the memory or a slot stops working."]
    },
    {
      kop: ["Een voorbeeld: je werkplek klaar", "An example: your workspace ready"],
      tekst: ["Je zet de kast op een houten tafel, met de stekker van de voeding eruit. Het moederbord blijft op zijn doos liggen en de schroefjes gaan per soort in een bakje. Voordat je een onderdeel uit zijn zakje haalt, raak je de kast aan. Daarna leg je het op de doos, niet op een trui of een kleed. Alles wat je straks nodig hebt, ligt nu binnen handbereik. Dat scheelt lopen, en dus ook nieuwe lading.", "You put the case on a wooden table, with the power supply unplugged. The motherboard stays on its box and the screws go into a tray, sorted by kind. Before you take a part out of its bag, you touch the case. Then you put it on the box, not on a jumper or a rug. Everything you will need is now within reach. That saves walking, and so also new charge."],
      bouwer: ["Het glimmende zakje waar een onderdeel in zit, houdt lading van buiten tegen. Laat een onderdeel daarom in zijn zakje tot je het nodig hebt. Wol en kunststof laden je het makkelijkst op, katoen het minst.", "The shiny bag a part comes in keeps charge from outside away. So leave a part in its bag until you need it. Wool and plastic charge you up most easily, cotton the least."],
      maker: ["Droge lucht laadt je sneller op. In de winter, met de verwarming aan, is de kans op vonkjes het grootst: raak de kast dan extra vaak even aan. Het veiligst werk je met een polsbandje dat vastzit aan een kaal stuk metaal van de kast.", "Dry air charges you up faster. In winter, with the heating on, sparks are most likely: then touch the case extra often. You work most safely with a wrist strap clipped to a bare piece of metal of the case."]
    },
    {
      kop: ["Een valkuil: de stekker erin laten", "A pitfall: leaving it plugged in"],
      tekst: ["Sommige mensen laten de stekker erin, zodat de kast geaard blijft. Dat is niet nodig en niet veilig: de stekker gaat eruit. Druk daarna nog even op de aan-knop. Dan loopt de laatste stroom uit de voeding weg. Dat laatste drukje is een goede gewoonte. Soms zie je een lampje nog heel even oplichten of een ventilator een tikje draaien: dat is het restje stroom. Daarna is het bord echt leeg en kun je beginnen.", "Some people leave the plug in, so the case stays earthed. That is not needed and not safe: the plug comes out. Then press the power button once more. That drains the last current from the power supply. That last press is a good habit. Sometimes you see a light flash briefly or a fan twitch: that is the last bit of power. After that the board is really empty and you can begin."],
      bouwer: ["Ook met de stekker eruit is de kast een goede plek om je lading kwijt te raken. De kast is groot, en je lading verspreidt zich over al dat metaal. Het gaat erom dat jij en de kast gelijk staan, niet om de aarde.", "Even unplugged, the case is a good place to get rid of your charge. The case is big, and your charge spreads out over all that metal. What matters is that you and the case are level, not the earth."],
      maker: ["Een voeding geeft ook als de pc uit staat nog 5 volt aan het moederbord: de stand-by voor de aan-knop en voor opladen via USB. Een lampje op het moederbord laat dat vaak zien. Pas als dat lampje uit is, werk je aan het bord.", "A power supply still gives the motherboard 5 volts when the PC is off: the standby for the power button and for charging over USB. A light on the motherboard often shows it. Only when that light is off do you work on the board."]
    },
    {
      kop: ["Niet elk schroefje past", "Not every screw fits"],
      tekst: ["In de doos van de kast zit een zakje met schroefjes die op elkaar lijken. Toch zijn ze verschillend. Grove schroeven zijn voor de voeding en grote harde schijven, fijne voor kleine schijven. Welke bij het moederbord horen, verschilt per kast. Een piepklein schroefje hoort bij de SSD. Draai je een verkeerd schroefje in, dan beschadig je de schroefdraad.", "In the box of the case there is a little bag of screws that look alike. Yet they are different. Coarse screws are for the power supply and big hard disks, fine ones for small disks. Which ones belong to the motherboard differs per case. A tiny screw belongs to the SSD. If you screw in the wrong one, you damage the thread."],
      bouwer: ["Probeer daarom eerst met de hand: een goed schroefje draait de eerste slagen soepel. Gaat het stroef, dan heb je het verkeerde. Draai ook niet te hard aan: stevig met twee vingers is genoeg. Een moederbord is een dunne plaat met piepkleine koperen baantjes, en die kunnen breken als je te hard drukt.", "So try by hand first: a good screw turns smoothly for the first few turns. If it is stiff, you have the wrong one. Do not tighten too hard either: firm with two fingers is enough. A motherboard is a thin board with tiny copper tracks, and those can break if you press too hard."],
      maker: ["De gangbare maten zijn de inchschroef 6-32 UNC (voeding, 3,5-inch schijven, vaak ook kastpanelen), M3 (2,5-inch schijven) en M2 voor de M.2-SSD. Afstandhouders voor het moederbord hebben meestal 6-32-draad, maar bij sommige kasten M3; gebruik dus de schroeven die bij de kast zitten. Een aanhaalmoment van ongeveer 0,5 Nm volstaat.", "The common sizes are the inch screw 6-32 UNC (power supply, 3.5-inch disks, often case panels too), M3 (2.5-inch disks) and M2 for the M.2 SSD. Standoffs for the motherboard usually have a 6-32 thread, but in some cases M3; so use the screws that come with the case. A tightening torque of about 0.5 Nm is enough."]
    },
    {
      kop: ["De handleiding is je kaart", "The manual is your map"],
      tekst: ["Leg de handleiding van het moederbord open naast je. Daarin staat een tekening van het hele bord, met de naam van elke stekker en sleuf. Dat scheelt zoeken, vooral bij de kleine pinnetjes voor de knoppen van de kast, waar het verschil tussen plus en min er niet op staat. Kwijt? Op de site van de maker staat hij ook, met jouw typenummer. Daar kun je hem ook groter maken.", "Keep the motherboard manual open next to you. It has a drawing of the whole board, with the name of every connector and slot. That saves searching, especially for the small pins for the case buttons, where the difference between plus and minus is not printed on. Lost it? It is also on the maker’s website, under your model number. There you can also zoom in."],
      bouwer: ["In de handleiding staan ook dingen die je niet kunt zien. Sommige SSD-sleuven delen hun verbinding met andere aansluitingen: zet je daar een SSD in, dan werken twee schijfaansluitingen niet meer. En er staat in welke twee geheugensleuven je eerst moet vullen. Wie dat overslaat, zoekt later lang naar een fout die er niet is.", "The manual also contains things you cannot see. Some SSD slots share their connection with other ports: put an SSD there, and two disk ports stop working. And it says which two memory slots to fill first. Whoever skips that later searches long for a fault that is not there."],
      maker: ["Moederborden verdelen een beperkt aantal PCIe-lanes (verbindingskanalen) van processor en chipset. Een M.2-sleuf kan lanes delen met SATA-poorten of een tweede PCIe-slot, wat de handleiding in een tabel toont. Vaak heet de aanbevolen geheugenbezetting A2 en B2. De handleiding staat ook als PDF op de site van de maker.", "Motherboards divide a limited number of PCIe lanes (connection channels) from the processor and chipset. An M.2 slot can share lanes with SATA ports or a second PCIe slot, which the manual shows in a table. Often the recommended memory population is called A2 and B2. The manual is also available as a PDF on the maker’s site."]
    }
  ],
  proef: {
    w: "veilig",
    kop: ["Proefje: goed of niet doen?", "Try it: do or don’t?"],
    tekst: ["Kies bij elke handeling of je het wel of juist niet doet.", "For each action, choose whether you do it or not."],
    opdracht: ["Zet alle zes goed.", "Get all six right."]
  },
  vragen: [
    {
      q: ["Wat doe je als eerste voordat je in een pc werkt?", "What do you do first before working inside a PC?"],
      opts: [
        ["De stekker eruit halen", "Unplug the power cord"],
        ["De ventilatoren schoonblazen", "Blow the fans clean"],
        ["De processor eruit halen", "Take out the processor"],
        ["Alleen de pc via het scherm afsluiten", "Only shut down the PC on the screen"]
      ],
      a: 0,
      why: ["Zonder stroom kun je niets kortsluiten.", "Without power you cannot short anything."]
    },
    {
      q: ["Waarom raak je eerst metaal van de kast aan?", "Why do you first touch metal of the case?"],
      opts: [
        ["Om statische lading kwijt te raken", "To get rid of static charge"],
        ["Om te kijken of hij warm is", "To check whether it is warm"],
        ["Dat hoeft niet", "You do not need to"],
        ["Om de voedingskabel aan de kast te aarden", "To ground the power cable to the case"]
      ],
      a: 0,
      why: ["Een onzichtbaar vonkje kan een chip beschadigen.", "An invisible spark can damage a chip."]
    },
    {
      q: ["Mag je de voeding openschroeven?", "May you unscrew the power supply?"],
      opts: [
        ["Nee, daarin blijft gevaarlijke spanning staan", "No, dangerous voltage stays inside"],
        ["Ja, als de stekker eruit is", "Yes, if it is unplugged"],
        ["Ja, om hem schoon te maken", "Yes, to clean it"],
        ["Ja, nadat je de kast hebt aangeraakt", "Yes, after touching the case"]
      ],
      a: 0,
      why: ["De grote condensatoren in een voeding houden hun lading lang vast.", "The big capacitors in a power supply hold their charge for a long time."]
    }
  ],
  kern: [
    ["Haal altijd eerst de stroom eraf.", "Always disconnect the power first."],
    ["Raak eerst een kaal metalen deel aan: een onzichtbaar vonkje kan een chip kapotmaken.", "First touch a bare metal part: an invisible spark can destroy a chip."],
    ["Pak onderdelen aan de randen vast, niet aan de contacten.", "Hold parts by the edges, not by the contacts."]
  ]
});
