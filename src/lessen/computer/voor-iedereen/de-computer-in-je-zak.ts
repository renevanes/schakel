import { les } from '../../les.ts';

export default les({
  slug: "geschiedenis-de-computer-in-je-zak",
  titel: ["De computer in je zak", "The computer in your pocket"],
  doel: ["Ontdek hoe een computer in een telefoon past, waarom hij zuinig moet zijn en wat er allemaal op één chip zit.", "Discover how a computer fits in a phone, why it has to be thrifty and what sits on one chip."],
  leer: ["Een telefoon is een computer met een accu. Daarom draait hij op een zuinige processor en zit bijna alles op één chip. Hoe sneller de klok tikt, hoe meer werk hij doet, maar ook hoe sneller de accu leeg is.", "A phone is a computer with a battery. That is why it runs on a thrifty processor and almost everything sits on one chip. The faster the clock ticks, the more work it does, but also the faster the battery is empty."],
  kaarten: [
    {
      kop: ["Een computer in je broekzak", "A computer in your trouser pocket"],
      tekst: ["In 2007 kwam de eerste iPhone, met een scherm dat je met je vinger bediende. Andere merken volgden snel. Nu hebben miljarden mensen een smartphone, en elke telefoon rekent vele duizenden keren sneller dan de computer die in 1969 mensen naar de maan bracht. Het duurde maar een paar jaar voor bijna iedereen er een had. Zo snel was het met de tv en de gewone telefoon nooit gegaan.", "In 2007 the first iPhone came out, with a screen you operated with your finger. Other brands soon followed. Now billions of people have a smartphone, and every phone calculates many thousands of times faster than the computer that brought people to the moon in 1969. It took only a few years before almost everyone had one. It had never gone that fast with the TV or the ordinary telephone."],
      bouwer: ["Het aanraakscherm meet waar je vinger is. Onder het glas ligt een rooster van doorzichtige draadjes. Je vinger verandert een klein beetje hoe die draadjes lading vasthouden, en een chip rekent uit waar dat gebeurt.", "The touch screen measures where your finger is. Under the glass lies a grid of transparent wires. Your finger slightly changes how those wires hold charge, and a chip works out where that happens."],
      maker: ["Het scherm meet zo’n honderd keer per seconde alle kruisingen van het rooster af. Omdat het elke kruising apart meet, ziet het ook twee of meer vingers tegelijk. Zo werkt knijpen om in te zoomen.", "The screen measures all crossings of the grid about a hundred times per second. Because it measures every crossing separately, it also sees two or more fingers at once. That is how pinching to zoom works."]
    },
    {
      kop: ["Zuinig rekenen", "Thrifty calculating"],
      tekst: ["In 1985 ontwierp het Engelse bedrijf Acorn een processor met weinig en eenvoudige opdrachten: de ARM. Omdat hij zo eenvoudig was, had hij weinig transistors nodig en gebruikte hij weinig stroom. Precies wat je wilt in iets met een accu. Bijna elke telefoon heeft nu een ARM-processor. Bij de eerste test bleek hij zelfs te werken zonder dat de stroom was aangesloten: het beetje uit de andere draden was genoeg.", "In 1985 the English company Acorn designed a processor with few and simple instructions: the ARM. Because it was so simple, it needed few transistors and used little current. Exactly what you want in something with a battery. Almost every phone now has an ARM processor. In the first test it even turned out to work without its power being connected: the little that came from the other wires was enough."],
      bouwer: ["Een processor met weinig, eenvoudige opdrachten heet RISC. Elke opdracht doet één klein ding, zoals optellen of iets uit het geheugen halen, en is in één tik klaar. Voor een moeilijk ding gebruik je dan meer opdrachten na elkaar.", "A processor with few, simple instructions is called RISC. Every instruction does one small thing, such as adding or fetching something from memory, and finishes in one tick. For a hard task you then use more instructions in a row."],
      maker: ["ARM maakt zelf geen chips. Het bedrijf verkoopt het ontwerp, en andere bedrijven bouwen dat in hun eigen chips. Zo kwam dezelfde opbouw in telefoons, horloges, auto’s en ook in laptops.", "ARM does not make chips itself. The company sells the design, and other companies build it into their own chips. That is how the same design ended up in phones, watches, cars and laptops too."]
    },
    {
      kop: ["Alles op één chip", "Everything on one chip"],
      tekst: ["In een pc zitten de processor, het geheugen en de beeldkaart op aparte plekken. In een telefoon zit bijna alles op één chip: de processor, het deel voor beeld, het deel voor geluid, de radio voor bellen en wifi, en een deel voor AI. Zo’n chip heet een systeem op een chip. Zo passen er meer in en gaat er minder stroom verloren onderweg. Is er één deel stuk, dan is wel meteen alles stuk.", "In a PC the processor, the memory and the graphics card sit in separate places. In a phone almost everything is on one chip: the processor, the part for picture, the part for sound, the radio for calling and wifi, and a part for AI. Such a chip is called a system on a chip. That way more fits in and less power is lost on the way. If one part breaks, though, everything is broken at once."],
      bouwer: ["De Engelse afkorting is SoC. Omdat alle delen dicht bij elkaar liggen, zijn de draadjes ertussen kort. Korte draadjes zijn snel en kosten weinig stroom.", "The English abbreviation is SoC. Because all the parts are close together, the wires between them are short. Short wires are fast and use little current."],
      maker: ["Het werkgeheugen ligt vaak als een tweede laagje bovenop de chip, met honderden contactjes ertussen. Zo zit het geheugen zo dicht mogelijk bij de processor zonder dat het in hetzelfde plaatje silicium hoeft.", "The working memory often sits as a second layer on top of the chip, with hundreds of small contacts between them. That puts the memory as close as possible to the processor without it having to be in the same slice of silicon."]
    },
    {
      kop: ["Een telefoon die voelt", "A phone that senses"],
      tekst: ["Een telefoon meet de hele tijd de wereld om zich heen. Hij voelt of je hem kantelt, hoort je stem, ziet hoeveel licht er is en weet waar hij is. Elk van die metingen is een getal dat de processor gebruikt, net als het getal van een knopje. Vaak doet een klein hulpblokje dat werk, zodat de grote processor kan slapen. Zo telt hij je stappen de hele dag, voor bijna geen stroom.", "A phone measures the world around it all the time. It feels whether you tilt it, hears your voice, sees how much light there is and knows where it is. Each of those measurements is a number that the processor uses, just like the number of a button. Often a small helper block does that work, so that the big processor can sleep. That way it counts your steps all day, for almost no power."],
      bouwer: ["Kantelen meet een piepklein blokje met een beweegbaar stukje silicium erin: de versnellingsmeter. Waar je bent rekent de telefoon uit met de signalen van satellieten: GPS.", "Tilting is measured by a tiny block with a movable piece of silicon inside: the accelerometer. Where you are is worked out by the phone from the signals of satellites: GPS."],
      maker: ["GPS-satellieten sturen steeds hun precieze tijd uit. De telefoon vergelijkt wanneer die signalen aankomen, en uit dat verschil van een paar duizendste seconde rekent hij uit hoe ver elke satelliet weg is. Met vier satellieten weet hij waar hij is.", "GPS satellites keep sending out their precise time. The phone compares when those signals arrive, and from that difference of a few thousandths of a second it works out how far away each satellite is. With four satellites it knows where it is."]
    },
    {
      kop: ["Snel of lang mee", "Fast or long-lasting"],
      tekst: ["Elke tik van de klok laat miljarden stroomdeurtjes schakelen, en elke keer schakelen kost een beetje stroom. Hoe sneller de klok, hoe meer werk, maar ook hoe sneller de accu leeg is. Daarom tikt een telefoon langzaam als je niets doet, en snel als je een spel speelt. Daar zitten zelfs twee soorten kernen voor in: een paar grote voor het zware werk, en een paar kleine zuinige voor de rest.", "Every tick of the clock makes billions of valves switch, and every switch costs a little current. The faster the clock, the more work, but also the faster the battery is empty. That is why a phone ticks slowly when you do nothing, and fast when you play a game. It even has two kinds of cores for this: a few big ones for the heavy work, and a few small, thrifty ones for the rest."],
      bouwer: ["De snelheid van de klok tel je in gigahertz: een miljard tikken per seconde. Een telefoon wisselt honderden keren per seconde van snelheid, en zet delen van de chip helemaal uit als ze even niet nodig zijn.", "The speed of the clock is counted in gigahertz: a billion ticks per second. A phone changes speed hundreds of times per second, and switches parts of the chip off completely when they are not needed for a moment."],
      maker: ["Om sneller te tikken heeft de chip ook een hogere spanning nodig. Het stroomverbruik groeit met de snelheid keer de spanning in het kwadraat, dus het laatste beetje snelheid kost het meest. Veel telefoons hebben daarom grote snelle kernen en kleine zuinige kernen op dezelfde chip.", "To tick faster the chip also needs a higher voltage. Power use grows with the speed times the voltage squared, so the last bit of speed costs the most. That is why many phones have big fast cores and small thrifty cores on the same chip."]
    },
    {
      kop: ["Van kamer tot zak", "From room to pocket"],
      tekst: ["De ENIAC uit 1945 vulde een hele zaal en woog zo’n dertig ton. Een telefoon weegt tweehonderd gram en rekent miljoenen keren sneller. Toch werkt hij met dezelfde ideeën: bits, poorten, een programma in het geheugen en een teller die bijhoudt wat er aan de beurt is. Wie een kleine computer op een bord begrijpt, begrijpt dus ook in grote lijnen wat er in die telefoon gebeurt.", "The ENIAC of 1945 filled a whole hall and weighed about thirty tonnes. A phone weighs two hundred grams and calculates millions of times faster. Yet it works with the same ideas: bits, gates, a program in memory and a counter that keeps track of what is next. So anyone who understands a small computer on a board also roughly understands what happens inside that phone."],
      bouwer: ["De stroomdeurtjes in een telefoonchip zijn maar een paar tientallen atomen breed. Er zitten er tientallen miljarden op een plaatje zo groot als een vingernagel.", "The valves in a phone chip are only a few dozen atoms wide. There are tens of billions of them on a slice as big as a fingernail."],
      maker: ["Elk idee uit deze route zit er nog in: binair tellen van Leibniz, de logica van Boole, de opgeslagen programma’s van 1948, de geheugencellen en de processor op een chip. Alleen zijn ze miljoenen keren kleiner en zuiniger geworden.", "Every idea from this route is still inside: Leibniz’s binary counting, Boole’s logic, the stored programs of 1948, the memory cells and the processor on a chip. Only they have become millions of times smaller and more thrifty."]
    },
    {
      kop: ["Apps uit een winkel", "Apps from a shop"],
      tekst: ["De eerste iPhone had alleen de apps die Apple er zelf op zette. In juli 2008 kwam de App Store: een winkel waar iedereen apps voor de telefoon kon aanbieden. Een paar maanden later kwam er zo’n winkel voor Android. Daardoor werd de telefoon een computer voor alles: navigeren, bankieren, foto’s bewerken, spelletjes. Nu staan er miljoenen apps in die winkels.", "The first iPhone only had the apps Apple put on it itself. In July 2008 the App Store arrived: a shop where anyone could offer apps for the phone. A few months later such a shop came for Android. That turned the phone into a computer for everything: navigating, banking, editing photos, games. Now there are millions of apps in those shops."],
      bouwer: ["Met de App Store gaf Apple programmeurs gereedschap om apps te maken, en controleerde het elke app voordat hij in de winkel kwam. Android kreeg in oktober 2008 de Android Market, nu Google Play. Een app draait in een eigen hok en moet toestemming vragen voor je camera, je foto’s of je locatie.", "With the App Store Apple gave programmers tools to make apps, and checked every app before it went into the shop. Android got the Android Market in October 2008, now Google Play. An app runs in its own pen and has to ask permission for your camera, your photos or your location."],
      maker: ["De App Store opende op 10 juli 2008 met circa 500 apps; de iPhone SDK was in maart 2008 verschenen. Android Market startte op 22 oktober 2008. Apps draaien in een sandbox met een rechtenmodel; sinds iOS 6 en Android 6 vraagt het systeem toestemming tijdens gebruik. De Europese Digital Markets Act dwingt sinds 2024 alternatieve winkels op iPhones af.", "The App Store opened on 10 July 2008 with about 500 apps; the iPhone SDK had appeared in March 2008. Android Market launched on 22 October 2008. Apps run in a sandbox with a permission model; since iOS 6 and Android 6 the system asks for permission at use time. Since 2024 the European Digital Markets Act has forced alternative app stores on iPhones."]
    }
  ],
  proef: {
    w: "accu",
    kop: ["Snel of lang mee", "Fast or long-lasting"],
    tekst: ["Schuif de kloksnelheid van een telefoonchip. Je ziet hoeveel werk hij per seconde doet en hoe lang de accu meegaat.", "Slide the clock speed of a phone chip. You see how much work it does per second and how long the battery lasts."],
    opdracht: ["Zoek de hoogste snelheid waarbij de accu nog een hele dag van 16 uur meegaat.", "Find the highest speed at which the battery still lasts a whole day of 16 hours."]
  },
  vragen: [
    {
      q: ["Waarom zit er in bijna elke telefoon een ARM-processor?", "Why is there an ARM processor in almost every phone?"],
      opts: [
        ["Hij heeft eenvoudige opdrachten, weinig transistors en gebruikt weinig stroom", "It has simple instructions, few transistors and uses little current"],
        ["Hij is de snelste processor die er bestaat, sneller dan die in een pc", "It is the fastest processor there is, faster than the one in a PC"],
        ["Hij heeft geen klok nodig, dus hij hoeft nooit te tikken en is altijd klaar", "It needs no clock, so it never has to tick and is always ready"],
        ["Hij werkt zonder geheugen, want alles staat in de processor zelf", "It works without memory, because everything is inside the processor itself"]
      ],
      a: 0,
      why: ["Een telefoon draait op een accu. Een eenvoudige processor met weinig transistors doet veel werk voor weinig stroom.", "A phone runs on a battery. A simple processor with few transistors does a lot of work for little current."]
    },
    {
      q: ["Wat gebeurt er als de klok van een chip sneller tikt?", "What happens when the clock of a chip ticks faster?"],
      opts: [
        ["Hij doet meer werk per seconde, maar de accu raakt sneller leeg", "It does more work per second, but the battery runs out faster"],
        ["Hij doet meer werk en gebruikt minder stroom, want hij is eerder klaar", "It does more work and uses less current, because it finishes sooner"],
        ["Er verandert niets, want de chip rekent toch even snel", "Nothing changes, because the chip calculates just as fast anyway"],
        ["De chip onthoudt minder, want er is minder tijd per tik", "The chip remembers less, because there is less time per tick"]
      ],
      a: 0,
      why: ["Bij elke tik schakelen er stroomdeurtjes, en elke keer schakelen kost stroom. Meer tikken per seconde is dus meer werk en meer stroom.", "At every tick valves switch, and every switch costs current. More ticks per second is therefore more work and more current."]
    },
    {
      q: ["Wat is een systeem op een chip?", "What is a system on a chip?"],
      opts: [
        ["Eén chip met de processor, het beelddeel, de radio en meer erop", "One chip with the processor, the picture part, the radio and more on it"],
        ["Een chip met alleen geheugen, waarop het hele systeem staat", "A chip with only memory, on which the whole system is stored"],
        ["Een programma dat de chip bestuurt en alles laat samenwerken", "A program that controls the chip and makes everything work together"],
        ["Een losse kaart in een pc, met een paar chips erop", "A separate card in a PC, with a few chips on it"]
      ],
      a: 0,
      why: ["Door alles op één chip te zetten zijn de draadjes kort. Dat maakt een telefoon klein, snel en zuinig.", "By putting everything on one chip the wires are short. That makes a phone small, fast and thrifty."]
    }
  ],
  kern: [
    ["Een telefoon is een computer met een accu, dus hij moet zuinig rekenen.", "A phone is a computer with a battery, so it has to calculate thriftily."],
    ["Bijna alles zit op één chip: processor, beelddeel, radio en meer.", "Almost everything sits on one chip: processor, picture part, radio and more."],
    ["Een snellere klok doet meer werk, maar maakt de accu sneller leeg.", "A faster clock does more work, but empties the battery faster."]
  ],
  gebouwd: {
    slug: "de-tikker",
    wat: ["Bij De tikker bouwde je een klok die vanzelf blijft knipperen. Elke processor heeft zo’n klok. Bij elke tik schakelen er stroomdeurtjes, en elke keer schakelen kost een beetje stroom.", "In The ticker you built a clock that keeps blinking by itself. Every processor has such a clock. At every tick valves switch, and every switch costs a little current."]
  }
});
