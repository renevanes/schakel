import { les } from '../../les';

export default les({
  slug: "pcb-de-voeding-uitrekenen",
  titel: ["De voeding uitrekenen", "Working out the power supply"],
  doel: ["Reken uit hoe sterk de voeding van een pc moet zijn, en waarom je er ruimte bij neemt.", "Work out how strong the power supply of a PC must be, and why you add room on top."],
  leer: ["Elk onderdeel gebruikt stroom, gemeten in watt. Tel op wat de processor, de videokaart en de rest gebruiken. Neem er dan de helft bij: een videokaart vraagt soms even veel meer, en een voeding werkt het zuinigst en stilst als hij niet op zijn maximum draait. Kies dan de eerstvolgende gangbare maat.", "Every part uses power, measured in watts. Add up what the processor, the graphics card and the rest use. Then add half: a graphics card sometimes briefly asks for much more, and a power supply works most efficiently and quietly when it is not at its maximum. Then choose the next common size."],
  kaarten: [
    {
      kop: ["Watt optellen", "Adding up watts"],
      tekst: ["Op de doos of de site van elk onderdeel staat hoeveel watt het ongeveer gebruikt. Een processor 65 tot 125 watt, een videokaart 100 tot 450 watt, en de rest samen (moederbord, geheugen, SSD, ventilatoren) zo’n 50 watt. Tel alles op. Bij een processor heet dat getal vaak de TDP.", "On the box or the site of every part it says roughly how many watts it uses. A processor 65 to 125 watts, a graphics card 100 to 450 watts, and the rest together (motherboard, memory, SSD, fans) some 50 watts. Add it all up. For a processor that number is often called the TDP."],
      bouwer: ["Een computer zonder losse videokaart, met de beelden uit de processor, gebruikt vaak niet meer dan 100 watt. De videokaart is bij een spelcomputer meestal de grootste gebruiker.", "A computer without a separate graphics card, with the pictures from the processor, often uses no more than 100 watts. In a gaming computer the graphics card is usually the biggest user."],
      maker: ["De TDP is eigenlijk de warmte die de koeler moet afvoeren. Onder boost gebruikt een processor soms meer dan zijn TDP. Bij een videokaart staat het als TGP of TBP, en de fabrikant noemt er vaak een aanbevolen voeding bij.", "For a processor the number is often given as TDP, the heat the cooler must remove. Under boost a processor sometimes uses more than its TDP. For a graphics card it is given as TGP or TBP, and the maker often names a recommended power supply too."]
    },
    {
      kop: ["De helft erbij", "Add half"],
      tekst: ["Een videokaart vraagt soms een fractie van een seconde veel meer stroom dan normaal. Een te krappe voeding schakelt dan uit, en je computer valt zomaar uit. Daarom neem je de helft van het totaal erbij.", "A graphics card sometimes asks for much more power than normal for a fraction of a second. A power supply that is too tight then switches off, and your computer suddenly shuts down. That is why you add half of the total."],
      bouwer: ["Die pieken heten piekbelasting. Ze duren maar milliseconden, maar zijn soms twee keer zo hoog als wat er op de doos staat. Een goede voeding vangt dat op.", "Those spikes are called peak loads. They last only milliseconds, but are sometimes twice as high as what the box says. A good power supply absorbs that."],
      maker: ["Die pieken heten transient spikes. De standaard ATX 3.0 en nieuwer eist dat een voeding korte pieken tot twee keer zijn vermogen aankan. Met zo’n voeding kun je met minder marge toe; de helft erbij blijft een veilige vuistregel.", "Those peaks are called transient spikes. The ATX 3.0 standard and newer require a power supply to handle short peaks up to twice its power. With such a supply you can manage with less margin; adding half remains a safe rule of thumb."]
    },
    {
      kop: ["Zuinig en stil in het midden", "Efficient and quiet in the middle"],
      tekst: ["Een voeding verliest een deel van de stroom als warmte. Hij is het zuinigst als hij ongeveer half belast is. Draait hij op zijn maximum, dan wordt hij warm en gaat zijn ventilator harder blazen.", "A power supply loses part of the power as heat. It is most efficient when it is about half loaded. If it runs at its maximum, it gets warm and its fan blows harder."],
      bouwer: ["Op een voeding staat een keurmerk zoals 80 Plus Gold. Dat zegt hoeveel procent van de stroom echt bij de onderdelen aankomt: bij Gold minstens 87 tot 90 procent. De rest wordt warmte.", "A power supply carries a label such as 80 Plus Gold. That says what percentage of the power really reaches the parts: with Gold at least 87 to 90 percent. The rest becomes heat."],
      maker: ["Rendement = afgegeven vermogen / opgenomen vermogen. Bij 400 W voor de onderdelen en 90 procent rendement neemt de voeding 444 W uit het stopcontact en wordt 44 W warmte. Het rendement is het hoogst rond 50 procent belasting; bij 10 procent zakt het flink.", "Efficiency = power delivered / power taken in. With 400 W for the parts and 90 percent efficiency the power supply draws 444 W from the socket and 44 W becomes heat. Efficiency is highest around 50 percent load; at 10 percent it drops a lot."]
    },
    {
      kop: ["Niet te groot", "Not too big"],
      tekst: ["Een veel te grote voeding is niet gevaarlijk, maar wel zonde: hij is duurder en werkt bij een lage belasting minder zuinig. Voor een computer van 100 watt is een voeding van 1000 watt dus geen goed idee.", "A power supply that is far too big is not dangerous, but it is a waste: it costs more and works less efficiently at a low load. For a 100-watt computer a 1000-watt power supply is therefore not a good idea."],
      bouwer: ["De gangbare maten zijn 450, 550, 650, 750 en 850 watt. Kies de eerstvolgende maat boven je uitkomst, en een merk dat bekendstaat om goede voedingen.", "The common sizes are 450, 550, 650, 750 and 850 watts. Choose the next size above your result, and a brand known for good power supplies."],
      maker: ["Kijk ook naar de stekkers: een moderne videokaart wil vaak een 12V-2x6-stekker. Een voeding met de juiste stekker is veiliger dan een verloopstuk. En zorg dat de 12-volt-lijn het grootste deel van het vermogen kan leveren, want daar hangen processor en videokaart aan.", "Also look at the plugs: a modern graphics card often wants a 12V-2x6 plug. A power supply with the right plug is safer than an adapter. And make sure the 12-volt rail can deliver most of the power, because the processor and graphics card hang off it."]
    },
    {
      kop: ["Een voorbeeld: de spelcomputer van Noor", "An example: Noor’s gaming computer"],
      tekst: ["Noor heeft een processor van 105 watt, een videokaart van 200 watt en de rest samen 55 watt. Samen is dat 360 watt. De helft erbij is 540 watt, dus ze kiest een voeding van 550 watt.", "Noor has a 105-watt processor, a 200-watt graphics card and the rest together 55 watts. Together that is 360 watts. Adding half gives 540 watts, so she chooses a 550-watt power supply."],
      bouwer: ["De fabrikant van haar videokaart raadt 550 watt aan: dat klopt mooi met haar eigen som. Wil ze later een zwaardere kaart, dan is 650 watt een ruime keuze.", "The maker of her graphics card recommends 550 watts: that matches her own sum nicely. If she wants a heavier card later, 650 watts is a roomy choice."],
      maker: ["Tijdens een spel trekt haar pc ongeveer 360 W voor de onderdelen; met 90 procent rendement is dat 400 W uit het stopcontact. Bij 3 uur per dag is dat 1,2 kWh per dag, ongeveer 440 kWh per jaar.", "During a game her PC draws about 360 W for the parts; at 90 percent efficiency that is 400 W from the socket. At 3 hours a day that is 1.2 kWh a day, about 440 kWh a year."]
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
