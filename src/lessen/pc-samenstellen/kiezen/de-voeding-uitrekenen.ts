import { les } from '../../les.ts';

export default les({
  slug: "pcb-de-voeding-uitrekenen",
  titel: ["De voeding uitrekenen", "Working out the power supply"],
  doel: ["Reken uit hoe sterk de voeding van een pc moet zijn, en waarom je er ruimte bij neemt.", "Work out how strong the power supply of a PC must be, and why you add room on top."],
  leer: ["Elk onderdeel gebruikt stroom, gemeten in watt. Tel op wat de processor, de videokaart en de rest gebruiken. Neem er dan de helft bij: een videokaart vraagt soms even veel meer, en een voeding werkt het zuinigst en stilst als hij niet op zijn maximum draait. Kies dan de eerstvolgende gangbare maat.", "Every part uses power, measured in watts. Add up what the processor, the graphics card and the rest use. Then add half: a graphics card sometimes briefly asks for much more, and a power supply works most efficiently and quietly when it is not at its maximum. Then choose the next common size."],
  kaarten: [
    {
      kop: ["Watt optellen", "Adding up watts"],
      tekst: ["Op de doos of de site van elk onderdeel staat hoeveel watt het ongeveer gebruikt. Een processor 65 tot 125 watt, een videokaart 100 tot 450 watt, en de rest samen (moederbord, geheugen, SSD, ventilatoren) zo’n 50 watt. Tel alles op. Bij een processor heet dat getal vaak de TDP. Reken met het hoogste getal dat je kunt vinden, want juist op het drukste moment mag het niet misgaan.", "On the box or the site of every part it says roughly how many watts it uses. A processor 65 to 125 watts, a graphics card 100 to 450 watts, and the rest together (motherboard, memory, SSD, fans) some 50 watts. Add it all up. For a processor that number is often called the TDP. Use the highest number you can find, because it must not go wrong at the busiest moment."],
      bouwer: ["Een computer zonder losse videokaart, met de beelden uit de processor, gebruikt vaak niet meer dan 100 watt. De videokaart is bij een spelcomputer meestal de grootste gebruiker.", "A computer without a separate graphics card, with the pictures from the processor, often uses no more than 100 watts. In a gaming computer the graphics card is usually the biggest user."],
      maker: ["De TDP is eigenlijk de warmte die de koeler moet afvoeren. Onder boost gebruikt een processor soms meer dan zijn TDP. Bij een videokaart staat het als TGP of TBP, en de fabrikant noemt er vaak een aanbevolen voeding bij.", "For a processor the number is often given as TDP, the heat the cooler must remove. Under boost a processor sometimes uses more than its TDP. For a graphics card it is given as TGP or TBP, and the maker often names a recommended power supply too."]
    },
    {
      kop: ["De helft erbij", "Add half"],
      tekst: ["Een videokaart vraagt soms een fractie van een seconde veel meer stroom dan normaal. Een te krappe voeding schakelt dan uit, en je computer valt zomaar uit. Daarom neem je de helft van het totaal erbij. Dat is vervelend om uit te zoeken, want op de meeste momenten werkt alles prima. Wat ruimte vooraf kost een paar tientjes, en scheelt je later een zoektocht. Bovendien kun je dan nog eens een zwaardere kaart plaatsen.", "A graphics card sometimes asks for much more power than normal for a fraction of a second. A power supply that is too tight then switches off, and your computer suddenly shuts down. That is why you add half of the total. That is a nuisance to track down, because most of the time everything works fine. A bit of room beforehand costs little, and saves you a search later. It also lets you fit a heavier card one day."],
      bouwer: ["Een videokaart vraagt soms ineens veel meer stroom: een piekbelasting. Zulke pieken duren maar milliseconden, maar zijn soms twee keer zo hoog als wat er op de doos staat. Een goede voeding vangt dat op.", "A graphics card sometimes suddenly asks for much more power: a peak load. Such peaks last only milliseconds, but are sometimes twice as high as what the box says. A good power supply absorbs that."],
      maker: ["De korte stroompieken van een videokaart heten transient spikes. De standaard ATX 3.0 en nieuwer eist dat een voeding korte pieken tot twee keer zijn vermogen aankan. Met zo’n voeding kun je met minder marge toe; de helft erbij blijft een veilige vuistregel.", "The short power peaks of a graphics card are called transient spikes. The ATX 3.0 standard and newer require a power supply to handle short peaks up to twice its power. With such a supply you can manage with less margin; adding half remains a safe rule of thumb."]
    },
    {
      kop: ["Zuinig en stil in het midden", "Efficient and quiet in the middle"],
      tekst: ["Een voeding verliest een deel van de stroom als warmte. Hij is het zuinigst als hij ongeveer half belast is. Draait hij op zijn maximum, dan wordt hij warm en gaat zijn ventilator harder blazen. Vergelijk het met een auto: rustig rijden op een halve gaspedaal is prettiger dan steeds op het randje. Ook gaat een voeding die niet zo heet wordt langer mee, want warmte laat de onderdelen binnenin sneller verouderen.", "A power supply loses part of the power as heat. It is most efficient when it is about half loaded. If it runs at its maximum, it gets warm and its fan blows harder. Compare it with a car: cruising at half throttle is nicer than always being on the limit. A power supply that does not get so hot also lasts longer, because heat ages the parts inside faster."],
      bouwer: ["Op een voeding staat een keurmerk zoals 80 Plus Gold. Dat zegt hoeveel procent van de stroom echt bij de onderdelen aankomt: bij Gold minstens 87 tot 90 procent. De rest wordt warmte.", "A power supply carries a label such as 80 Plus Gold. That says what percentage of the power really reaches the parts: with Gold at least 87 to 90 percent. The rest becomes heat."],
      maker: ["Rendement = afgegeven vermogen / opgenomen vermogen. Bij 400 W voor de onderdelen en 90 procent rendement neemt de voeding 444 W uit het stopcontact en wordt 44 W warmte. Het rendement is het hoogst rond 50 procent belasting; bij 10 procent zakt het flink.", "Efficiency = power delivered / power taken in. With 400 W for the parts and 90 percent efficiency the power supply draws 444 W from the socket and 44 W becomes heat. Efficiency is highest around 50 percent load; at 10 percent it drops a lot."]
    },
    {
      kop: ["Niet te groot", "Not too big"],
      tekst: ["Een veel te grote voeding is niet gevaarlijk, maar wel zonde: hij is duurder en werkt bij een lage belasting minder zuinig. Voor een computer van 100 watt is een voeding van 1000 watt dus geen goed idee. Een voeding van 1000 watt gebruikt trouwens niet steeds 1000 watt. Dat getal zegt alleen wat hij hooguit kan geven. Vragen je onderdelen er 100, dan levert hij er 100, plus een beetje voor zijn eigen verlies.", "A power supply that is far too big is not dangerous, but it is a waste: it costs more and works less efficiently at a low load. For a 100-watt computer a 1000-watt power supply is therefore not a good idea. By the way, a 1000 watt power supply does not always use 1000 watts. That number only says what it can give at most. If your parts ask for 100, it delivers 100, plus a little for its own loss."],
      bouwer: ["De gangbare maten zijn 450, 550, 650, 750 en 850 watt. Kies de eerstvolgende maat boven je uitkomst, en een merk dat bekendstaat om goede voedingen.", "The common sizes are 450, 550, 650, 750 and 850 watts. Choose the next size above your result, and a brand known for good power supplies."],
      maker: ["Kijk ook naar de stekkers: een moderne videokaart wil vaak een 12V-2x6-stekker. Een voeding met de juiste stekker is veiliger dan een verloopstuk. En zorg dat de 12-volt-lijn het grootste deel van het vermogen kan leveren, want daar hangen processor en videokaart aan.", "Also look at the plugs: a modern graphics card often wants a 12V-2x6 plug. A power supply with the right plug is safer than an adapter. And make sure the 12-volt rail can deliver most of the power, because the processor and graphics card hang off it."]
    },
    {
      kop: ["Een voorbeeld: de spelcomputer van Noor", "An example: Noor’s gaming computer"],
      tekst: ["Noor heeft een processor van 105 watt, een videokaart van 200 watt en de rest samen 55 watt. Samen is dat 360 watt. De helft erbij is 540 watt, dus ze kiest een voeding van 550 watt. Probeer het zelf met jouw onderdelen. Zet ze onder elkaar op papier, tel op, neem de helft erbij en rond af naar boven. Vier regels zijn genoeg, en je weet precies waarom je deze voeding kiest.", "Noor has a 105-watt processor, a 200-watt graphics card and the rest together 55 watts. Together that is 360 watts. Adding half gives 540 watts, so she chooses a 550-watt power supply. Try it yourself with your own parts. Write them below each other on paper, add them up, add half and round up. Four lines are enough, and you know exactly why you choose this power supply."],
      bouwer: ["De fabrikant van haar videokaart raadt 550 watt aan: dat klopt mooi met haar eigen som. Wil ze later een zwaardere kaart, dan is 650 watt een ruime keuze.", "The maker of her graphics card recommends 550 watts: that matches her own sum nicely. If she wants a heavier card later, 650 watts is a roomy choice."],
      maker: ["Tijdens een spel trekt haar pc ongeveer 360 W voor de onderdelen; met 90 procent rendement is dat 400 W uit het stopcontact. Bij 3 uur per dag is dat 1,2 kWh per dag, ongeveer 440 kWh per jaar.", "During a game her PC draws about 360 W for the parts; at 90 percent efficiency that is 400 W from the socket. At 3 hours a day that is 1.2 kWh a day, about 440 kWh a year."]
    },
    {
      kop: ["Een sticker voor zuinig", "A sticker for efficiency"],
      tekst: ["Op veel voedingen staat een sticker die zegt hoe zuinig de voeding is, in niveaus van laag tot hoog, met namen als goud, platina en titanium. Een voeding op een laag niveau maakt van elke honderd watt uit het stopcontact ongeveer vijfentachtig watt voor je pc. Met titanium is dat ongeveer zesennegentig. Het verschil voel je letterlijk: die andere watt wordt warmte in je kamer.", "Many power supplies carry a sticker that says how efficient the supply is, in levels from low to high, with names such as gold, platinum and titanium. A supply at a low level turns every hundred watts from the socket into about eighty-five watts for your PC. With titanium that is about ninety-six. You literally feel the difference: the other watts become heat in your room."],
      bouwer: ["De sticker op een voeding zegt hoe zuinig hij is. Wat er verloren gaat, wordt warmte. Een zuinigere voeding is dus koeler en vaak stiller, en spaart stroom. Voor een pc die een paar uur per dag aanstaat, is goud meestal een goede keus. De sticker zegt trouwens niets over hoe veilig of degelijk de voeding is. Daarvoor kun je beter tests lezen.", "The sticker on a power supply says how efficient it is. What gets lost becomes heat. A more efficient supply is therefore cooler and often quieter, and saves electricity. For a PC that is on a few hours a day, gold is usually a good choice. By the way, the sticker says nothing about how safe or solid the supply is. For that you had better read tests."],
      maker: ["De sticker is de 80 PLUS-certificering, gemeten bij 20, 50 en 100 procent belasting op 115 volt: het laagste niveau 80/80/80, Gold 87/90/87, Titanium 90/92/94/90 (ook bij 10 procent). Op 230 volt liggen de eisen iets hoger. Cybenetics meet ook geluid en gebruikt een breder bereik aan belastingen.", "The sticker is the 80 PLUS certification, measured at 20, 50 and 100 percent load at 115 volts: the lowest level 80/80/80, Gold 87/90/87, Titanium 90/92/94/90 (also at 10 percent). At 230 volts the requirements are slightly higher. Cybenetics also measures noise and uses a wider range of loads."]
    },
    {
      kop: ["De dikke stekker van de videokaart", "The thick connector of the graphics card"],
      tekst: ["Nieuwe, zware videokaarten krijgen hun stroom via één brede stekker in plaats van twee of drie oude. Door die ene stekker kan bijna zeshonderd watt. Dat is veel stroom door kleine pinnetjes, en dus moet hij precies goed zitten. Zit hij een millimeter scheef of half, dan kan hij heet worden en smelten. Even goed kijken na het aandrukken kost vijf tellen.", "New, heavy graphics cards get their power through one wide connector instead of two or three old ones. Almost six hundred watts can go through that one connector. That is a lot of current through small pins, so it has to sit exactly right. If it is a millimetre crooked or half in, it can get hot and melt. A good look after pressing it in takes five seconds."],
      bouwer: ["Druk de stekker dus helemaal aan tot hij klikt, en kijk van opzij of er geen kiertje zit. Buig de kabel niet vlak achter de stekker. Gebruik liefst de kabel die bij de voeding hoort, niet een verloopstuk. Ruik je ooit een brandlucht bij de videokaart, zet de pc dan meteen uit.", "So push the connector in fully until it clicks, and check from the side that there is no gap. Do not bend the cable right behind the connector. Preferably use the cable that comes with the power supply, not an adapter. If you ever smell burning near the graphics card, switch the PC off at once."],
      maker: ["De aansluiting heet 12VHPWR, in de herziene vorm 12V-2x6, onderdeel van ATX 3.x: twaalf stroompinnen en vier signaalpinnen, tot 600 watt. Bij de herziening zijn de signaalpinnen korter gemaakt, zodat de kaart bij een half ingestoken stekker geen vol vermogen vraagt. Per pin loopt bij volle last ruim 8 ampère.", "The connector is called 12VHPWR, in its revised form 12V-2x6, part of ATX 3.x: twelve power pins and four signal pins, up to 600 watts. In the revision the signal pins were made shorter, so the card does not draw full power with a half-inserted plug. At full load over 8 amperes flows per pin."]
    }
  ],
  proef: {
    w: "watt",
    kop: ["Proefje: welke voeding?", "Try it: which power supply?"],
    tekst: ["Tel de watts op, neem de helft erbij en kies de eerstvolgende maat.", "Add up the watts, add half and choose the next size."],
    opdracht: ["Kies bij alle vier de goede voeding.", "Choose the right power supply for all four."]
  },
  vragen: [
    {
      q: ["Waarom neem je bij de voeding de helft van het totaal erbij?", "Why do you add half of the total for the power supply?"],
      opts: [
        ["Voor korte pieken en om zuinig in het midden te werken", "For short peaks and to work efficiently in the middle"],
        ["Omdat de onderdelen elk jaar meer stroom gaan gebruiken", "Because the parts use more power every year"],
        ["Omdat een grote voeding altijd stiller is dan een kleine", "Because a big power supply is always quieter than a small one"],
        ["Omdat het stopcontact maar de helft levert", "Because the socket only delivers half"]
      ],
      a: 0,
      why: ["Een videokaart vraagt soms even veel meer, en half belast is een voeding het zuinigst.", "A graphics card sometimes briefly asks for much more, and half loaded a power supply is most efficient."]
    },
    {
      q: ["Wat zegt een keurmerk als 80 Plus Gold?", "What does a label such as 80 Plus Gold say?"],
      opts: [
        ["Hoeveel van de stroom echt bij de onderdelen aankomt", "How much of the power really reaches the parts"],
        ["Hoeveel watt de voeding hoogstens kan leveren", "How many watts the power supply can deliver at most"],
        ["Dat de stekkers van goud gemaakt zijn", "That the plugs are made of gold"],
        ["Hoe lang de garantie op de voeding is", "How long the warranty on the power supply is"]
      ],
      a: 0,
      why: ["Het keurmerk gaat over rendement, niet over het maximum.", "The label is about efficiency, not about the maximum."]
    },
    {
      q: ["Zet de stappen om een voeding te kiezen in volgorde.", "Put the steps for choosing a power supply in order."],
      opts: [
        ["De watts van alle onderdelen opzoeken", "Look up the watts of all parts"],
        ["Alles optellen", "Add it all up"],
        ["De helft erbij nemen", "Add half"],
        ["De eerstvolgende gangbare maat kiezen", "Choose the next common size"]
      ],
      why: ["Eerst weten wat je gebruikt, dan marge, dan pas een maat.", "First know what you use, then margin, only then a size."],
      kind: "order"
    }
  ],
  kern: [
    ["Tel de watts van processor, videokaart en de rest op.", "Add up the watts of the processor, graphics card and the rest."],
    ["Neem de helft erbij voor korte pieken en om de voeding zuinig in het midden te laten werken.", "Add half for short peaks and so the power supply works efficiently in the middle."],
    ["Een keurmerk als 80 Plus Gold zegt hoeveel stroom echt bij de onderdelen aankomt.", "A label such as 80 Plus Gold says how much power really reaches the parts."]
  ]
});
