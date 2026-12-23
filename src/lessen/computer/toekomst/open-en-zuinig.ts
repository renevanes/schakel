import { les } from '../../les';

export default les({
  slug: "toekomst-open-en-zuinig",
  titel: ["Open en zuinig", "Open and thrifty"],
  doel: ["Ontdek waarom een open opdrachtentaal voor processors belangrijk wordt, en hoe computers zuiniger en langer bruikbaar kunnen worden.", "Discover why an open instruction language for processors is becoming important, and how computers can become more thrifty and usable for longer."],
  leer: ["De opdrachten die een processor verstaat, zijn meestal van één bedrijf. RISC-V is een opdrachtentaal die iedereen gratis mag gebruiken, in blokken die je zelf kiest. En de grote vraag voor de toekomst is hoeveel stroom en grondstoffen al die computers kosten.", "The instructions a processor understands usually belong to one company. RISC-V is an instruction language that anyone may use for free, in blocks you choose yourself. And the big question for the future is how much electricity and raw materials all those computers cost."],
  kaarten: [
    {
      kop: ["De taal van een processor", "The language of a processor"],
      tekst: ["Elke processor verstaat een vaste lijst opdrachten, elk met een eigen getal. Programma’s voor de ene lijst werken niet op een processor met een andere lijst. De lijst in de meeste laptops is van Intel en AMD, die in telefoons van ARM. Wil je een chip maken die zo’n taal spreekt, dan heb je toestemming nodig en betaal je ervoor. Vergelijk het met een alfabet: wie een ander alfabet leert, kan het oude boek niet lezen.", "Every processor understands a fixed list of instructions, each with its own number. Programs for one list do not work on a processor with another list. The list in most laptops belongs to Intel and AMD, the one in phones to ARM. If you want to make a chip that speaks such a language, you need permission and you pay for it. Compare it with an alphabet: anyone who learns another one cannot read the old book."],
      bouwer: ["Zo’n lijst heet een instructieset. Hij legt vast welke opdrachten er zijn, hoe ze als bits worden geschreven en welke geheugenvakjes de processor heeft. Hoe de chip het van binnen doet, mag elke maker zelf bedenken.", "Such a list is called an instruction set. It fixes which instructions there are, how they are written as bits and which memory boxes the processor has. How the chip does it inside, every maker may work out for themselves."],
      maker: ["De instructieset van Intel groeit al sinds 1978 en heeft meer dan duizend opdrachten van verschillende lengtes. Die van ARM heeft vaste lengtes en is eenvoudiger te vertalen. Beide zijn het werk van tientallen jaren, en de rechten zijn veel geld waard.", "Intel’s instruction set has been growing since 1978 and has more than a thousand instructions of different lengths. ARM’s has fixed lengths and is easier to translate. Both are the work of decades, and the rights are worth a lot of money."]
    },
    {
      kop: ["Een open opdrachtentaal", "An open instruction language"],
      tekst: ["In 2010 begonnen onderzoekers in Berkeley in Amerika met RISC-V: een eenvoudige opdrachtentaal die iedereen gratis mag gebruiken. Studenten, bedrijven en landen kunnen er zonder toestemming een eigen processor mee maken. Je vindt hem nu al in sommige ESP32-chips, in de Raspberry Pi Pico 2 en in de besturing van harde schijven. Bij programma’s heet zoiets open source: iedereen mag lezen hoe het programma gemaakt is, en het gebruiken en verbeteren, zoals Linux. Wat je precies mag, staat in de licentie: de afspraak van de maker.", "In 2010 researchers in Berkeley in America started RISC-V: a simple instruction language that anyone may use for free. Students, companies and countries can make their own processor with it without permission. You can already find it in some ESP32 chips, in the Raspberry Pi Pico 2 and in the controllers of hard disks. For programs this is called open source: anyone may read how the program is made, and use and improve it, like Linux. What exactly you may do is in the licence: the maker’s agreement."],
      bouwer: ["Open betekent dat de beschrijving van de taal openbaar en gratis is. De chips zelf zijn niet vanzelf gratis: het ontwerp van een snelle processor blijft veel werk, en daar mag een bedrijf geld voor vragen.", "Open means that the description of the language is public and free. The chips themselves are not free by default: designing a fast processor is still a lot of work, and a company may charge money for that."],
      maker: ["De taal wordt beheerd door een stichting in Zwitserland, waar bedrijven en universiteiten samen nieuwe blokken afspreken. Omdat iedereen hetzelfde kan gebruiken, werken programma’s en vertaalprogramma’s voor alle RISC-V-chips.", "The language is looked after by a foundation in Switzerland, where companies and universities agree on new blocks together. Because everyone can use the same thing, programs and translator programs work for all RISC-V chips."]
    },
    {
      kop: ["Kies je blokken", "Choose your blocks"],
      tekst: ["RISC-V bestaat uit blokken. Het basisblok I kan rekenen met hele getallen, vergelijken, springen en het geheugen gebruiken. Daar kun je blokken bij zetten: M voor keer en gedeeld door, F voor kommagetallen en V voor veel getallen tegelijk. Een maker zet er alleen in wat het apparaat nodig heeft. Zo blijft een chipje voor een tandenborstel klein en goedkoop, terwijl een grote server alles krijgt. Omdat iedereen de lijst mag gebruiken, kunnen ook studenten er zelf een maken.", "RISC-V consists of blocks. The base block I can calculate with whole numbers, compare, jump and use memory. You can add blocks to it: M for times and divided by, F for decimal numbers and V for many numbers at once. A maker puts in only what the device needs. That way a chip for a toothbrush stays small and cheap, while a big server gets everything. Because everyone may use the list, students can make one themselves too."],
      bouwer: ["Het basisblok heeft maar ongeveer veertig opdrachten. Een klein chipje voor een thermostaat heeft genoeg aan dat blok en is daardoor klein en zuinig. Een chip voor een laptop zet er alle blokken bij.", "The base block has only about forty instructions. A small chip for a thermostat needs nothing more than that block and is small and thrifty because of it. A chip for a laptop adds all the blocks."],
      maker: ["Zonder blok M kan een processor nog steeds vermenigvuldigen, met een programmaatje dat herhaald optelt en schuift. Dat is alleen trager. Een blok toevoegen ruilt ruimte op de chip voor snelheid.", "Without block M a processor can still multiply, with a small program that adds and shifts repeatedly. It is just slower. Adding a block trades space on the chip for speed."]
    },
    {
      kop: ["Hoeveel stroom kost rekenen", "How much electricity computing costs"],
      tekst: ["Alle datacenters samen gebruikten in 2024 ongeveer anderhalf procent van alle elektriciteit op de wereld. Het Internationaal Energieagentschap verwacht dat dat tot 2030 ongeveer verdubbelt, vooral door AI. Daar komt de stroom van alle laptops, telefoons en netwerken nog bij. Eén vraag aan een chatbot is maar weinig, maar het gaat om miljarden vragen per dag. Zo wordt iets kleins samen toch groot.", "All data centres together used about one and a half percent of all electricity in the world in 2024. The International Energy Agency expects that to roughly double by 2030, mostly because of AI. The electricity of all laptops, phones and networks comes on top of that. One question to a chatbot is only a little, but there are billions of questions a day. That way something small still becomes large together."],
      bouwer: ["Een datacenter gebruikt stroom voor de computers en voor het koelen. Hoe zuinig een datacenter is, meet je door alle stroom te delen door de stroom van alleen de computers. Moderne datacenters zitten daarbij dicht bij 1, dus weinig verspilling aan koeling.", "A data centre uses electricity for the computers and for cooling. How thrifty a data centre is, you measure by dividing all the electricity by the electricity of the computers alone. Modern data centres come close to 1, so little waste on cooling."],
      maker: ["Het verbruik groeit omdat er steeds meer wordt gerekend, ook al wordt elke rekenstap zuiniger. Per rekenstap is een chip van nu honderden keren zuiniger dan een van twintig jaar geleden, maar we doen er ook veel meer.", "Consumption grows because more and more is calculated, even though every calculating step becomes more thrifty. Per step a chip today is hundreds of times more thrifty than one from twenty years ago, but we also do far more of them."]
    },
    {
      kop: ["Zuiniger rekenen", "Computing more thriftily"],
      tekst: ["Computers kunnen op veel manieren zuiniger. Delen van een chip gaan uit als ze niet nodig zijn, en een chip voor één taak doet die taak met veel minder stroom. Sommige datacenters koelen met buitenlucht, en in een paar steden verwarmt hun restwarmte huizen. Ook de software telt mee: een slim geschreven programma doet hetzelfde met de helft van het rekenwerk. Thuis merk je dat aan een telefoon die langer meegaat op één lading.", "Computers can become more thrifty in many ways. Parts of a chip switch off when they are not needed, and a chip for one task does that task with far less electricity. Some data centres cool with outside air, and in a few cities their leftover heat warms homes. Software matters too: a cleverly written program does the same with half the calculating. At home you notice it in a phone that lasts longer on one charge."],
      bouwer: ["Ook de programma’s tellen mee. Een slim programma doet hetzelfde werk met minder stappen, en een kleiner AI-model geeft vaak een even goed antwoord met een fractie van het rekenwerk.", "The programs count too. A clever program does the same work with fewer steps, and a smaller AI model often gives an equally good answer with a fraction of the calculating."],
      maker: ["Datacenters kunnen ook rekenen op momenten dat er veel zon- en windstroom is, en werk dat kan wachten uitstellen. Zo gebruiken ze stroom als die schoon en goedkoop is.", "Data centres can also calculate at moments when there is a lot of solar and wind power, and postpone work that can wait. That way they use electricity when it is clean and cheap."]
    },
    {
      kop: ["Langer mee en terug in de kringloop", "Lasting longer and back into the cycle"],
      tekst: ["In 2022 gooide de wereld zo’n 62 miljard kilo elektronica weg, en maar ongeveer een vijfde werd goed ingezameld en gerecycled. Een apparaat dat langer meegaat, scheelt dus veel. In de Europese Unie hebben nieuwe telefoons sinds eind 2024 dezelfde USB-C-lader, en komen er regels die repareren makkelijker maken. In oude telefoons zit bovendien goud en koper dat je opnieuw kunt gebruiken.", "In 2022 the world threw away about 62 billion kilos of electronics, and only about a fifth was properly collected and recycled. A device that lasts longer therefore makes a big difference. In the European Union new phones have had the same USB-C charger since the end of 2024, and rules are coming that make repairing easier. Old phones also contain gold and copper that can be used again."],
      bouwer: ["In een telefoon zitten tientallen stoffen, zoals goud, koper, kobalt en zeldzame metalen. Die worden gedolven, vaak onder zware omstandigheden. Terugwinnen uit oude apparaten is lastig, omdat alles zo klein en aan elkaar vast zit.", "A phone contains dozens of substances, such as gold, copper, cobalt and rare metals. They are mined, often in harsh conditions. Recovering them from old devices is hard, because everything is so small and stuck together."],
      maker: ["Het grootste deel van de milieulast van een telefoon zit in het maken, niet in het gebruiken. Een jaar langer met dezelfde telefoon doen scheelt daarom meer dan een zuinigere lader. Updates die jaren doorgaan, maken dat mogelijk.", "Most of the environmental burden of a phone is in making it, not in using it. Using the same phone for one more year therefore saves more than a more thrifty charger. Updates that continue for years make that possible."]
    },
    {
      kop: ["Een voorbeeld: langer met je telefoon", "An example: keeping your phone longer"],
      tekst: ["Het meeste van de vervuiling van een telefoon ontstaat bij het maken, niet bij het gebruiken. Een telefoon een paar jaar langer houden scheelt dus veel. Daar komen regels voor. Sinds eind 2024 moeten nieuwe telefoons in Europa laden via USB-C. Vanaf 2027 moet je de accu van een telefoon zelf kunnen vervangen. En makers moeten langer updates geven.", "Most of a phone’s pollution comes from making it, not from using it. Keeping a phone a few years longer therefore makes a big difference. There are rules for that. Since the end of 2024 new phones in Europe must charge via USB-C. From 2027 you must be able to replace a phone’s battery yourself. And makers must provide updates for longer."],
      heel: ['bouwer'], bouwer: ["Van de uitstoot van een telefoon over zijn hele leven komt zo’n 80 procent uit het maken. Twee jaar langer gebruiken verlaagt de uitstoot per jaar daardoor flink. Volgens de batterijverordening moet een gebruiker de accu vanaf 2027 zelf kunnen vervangen. Ook moeten er jarenlang onderdelen en updates zijn.", "Of a phone’s emissions over its whole life about 80 percent comes from manufacturing. Using it two years longer therefore lowers the emissions per year considerably. Under the battery regulation users must be able to replace the battery themselves from 2027. There must also be parts and updates for years."],
      maker: ["Levenscyclusanalyses van smartphones schrijven 70 tot 85 procent van de CO₂-voetafdruk toe aan productie, vooral chips en schermen. Richtlijn (EU) 2022/2380 maakt USB-C verplicht sinds 28-12-2024. Verordening (EU) 2023/1542 eist vervangbare draagbare batterijen vanaf februari 2027. De ecodesignregels voor telefoons eisen sinds juni 2025 vijf jaar updates.", "Life-cycle assessments of smartphones attribute 70 to 85 percent of the CO₂ footprint to production, mainly chips and screens. Directive (EU) 2022/2380 has made USB-C mandatory since 28-12-2024. Regulation (EU) 2023/1542 requires replaceable portable batteries from February 2027. The ecodesign rules for phones have required five years of updates since June 2025."]
    }
  ],
  proef: {
    w: "blokken",
    kop: ["Kies de blokken voor een chip", "Choose the blocks for a chip"],
    tekst: ["Je maakt voor drie apparaten een eigen RISC-V-processor. Zet bij elk apparaat precies de blokken aan die het nodig heeft: niet te weinig, want dan kan het zijn werk niet, en niet te veel, want dan wordt de chip groter en minder zuinig.", "You make your own RISC-V processor for three devices. For each device switch on exactly the blocks it needs: not too few, or it cannot do its job, and not too many, or the chip gets bigger and less thrifty."],
    opdracht: ["Kies voor alle drie de apparaten precies de goede blokken.", "Choose exactly the right blocks for all three devices."]
  },
  vragen: [
    {
      q: ["Wat is er bijzonder aan de opdrachtentaal RISC-V?", "What is special about the RISC-V instruction language?"],
      opts: [
        ["Iedereen mag hem gratis gebruiken om een eigen processor te maken", "Anyone may use it for free to make their own processor"],
        ["Hij is de snelste processor ter wereld, sneller dan elke andere", "It is the fastest processor in the world, faster than any other"],
        ["Hij werkt zonder stroom, dus apparaten gaan veel langer mee", "It works without electricity, so devices last much longer"],
        ["Alleen Intel mag hem gebruiken, want Intel heeft hem bedacht", "Only Intel may use it, because Intel came up with it"]
      ],
      a: 0,
      why: ["De meeste opdrachtentalen zijn van één bedrijf. RISC-V is open: zonder toestemming en zonder te betalen mag je er een processor voor maken.", "Most instruction languages belong to one company. RISC-V is open: you may make a processor for it without permission and without paying."]
    },
    {
      q: ["Waarom zet een maker niet altijd alle blokken van RISC-V in een chip?", "Why does a maker not always put all RISC-V blocks in a chip?"],
      opts: [
        ["Elk blok kost ruimte en stroom, en een eenvoudig apparaat heeft ze niet nodig", "Every block costs space and current, and a simple device does not need them"],
        ["Omdat de blokken niet samen kunnen werken en elkaar dan in de weg zitten", "Because the blocks cannot work together and would get in each other’s way"],
        ["Omdat het verboden is om meer dan een paar blokken tegelijk te gebruiken", "Because it is forbidden to use more than a few blocks at the same time"],
        ["Omdat de chip met alle blokken te koud wordt om goed te werken", "Because with all the blocks the chip gets too cold to work properly"]
      ],
      a: 0,
      why: ["Een thermostaat heeft geen kommagetallen of veel getallen tegelijk nodig. Zonder die blokken is de chip kleiner, goedkoper en zuiniger.", "A thermostat needs no decimal numbers or many numbers at once. Without those blocks the chip is smaller, cheaper and more thrifty."]
    },
    {
      q: ["Waarom scheelt het veel als je een telefoon een jaar langer gebruikt?", "Why does using a phone for one more year make a big difference?"],
      opts: [
        ["De meeste milieulast zit in het maken van de telefoon, niet in het gebruik", "Most of the environmental cost is in making the phone, not in using it"],
        ["Omdat een oude telefoon minder stroom gebruikt dan een nieuwe", "Because an old phone uses less electricity than a new one"],
        ["Omdat oude telefoons sneller worden", "Because old phones get faster"],
        ["Omdat je dan geen lader meer nodig hebt", "Because you then no longer need a charger"]
      ],
      a: 0,
      why: ["Delven, chips maken en in elkaar zetten kost veel meer dan de stroom van een paar jaar opladen. Langer doen met hetzelfde apparaat voorkomt dat werk.", "Mining, making chips and assembling cost much more than the electricity of a few years of charging. Making the same device last longer avoids that work."]
    }
  ],
  kern: [
    ["De opdrachtentaal RISC-V mag iedereen gratis gebruiken, in blokken die je zelf kiest.", "Anyone may use the RISC-V instruction language for free, in blocks you choose yourself."],
    ["Datacenters gebruiken steeds meer stroom, vooral door AI.", "Data centres use more and more electricity, mostly because of AI."],
    ["Een apparaat langer gebruiken scheelt veel, omdat het meeste milieuwerk in het maken zit.", "Using a device for longer makes a big difference, because most of the environmental cost is in making it."]
  ],
  gebouwd: {
    slug: "de-vertaler",
    wat: ["Bij De vertaler bouwde je het deel dat van een opdrachtgetal stuursignalen maakt. Welk getal welke opdracht is, is de opdrachtentaal van jouw computer. RISC-V is zo’n taal, maar dan open voor iedereen.", "In The translator you built the part that turns an instruction number into control signals. Which number is which instruction is the instruction language of your computer. RISC-V is such a language, but open to everyone."]
  }
});
