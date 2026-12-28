import { les } from '../../les.ts';

export default les({
  slug: "vak-wanneer-een-eigen-chip",
  titel: ["Wanneer een eigen chip?", "When your own chip?"],
  doel: ["Ontdek wanneer een FPGA genoeg is en wanneer een chip die alleen voor jouw taak gemaakt wordt goedkoper is.", "Discover when an FPGA is enough and when a chip made only for your task is cheaper."],
  leer: ["Een chip die speciaal voor één taak gemaakt is (ASIC) is sneller en zuiniger dan een FPGA, maar je betaalt vooraf veel voor de maskers. Bij weinig stuks wint de FPGA, bij heel veel stuks de eigen chip. Het omslagpunt reken je zelf uit.", "A chip made specially for one task (ASIC) is faster and more economical than an FPGA, but you pay a lot in advance for the masks. With few units the FPGA wins, with very many units your own chip wins. You work out the break-even point yourself."],
  kaarten: [
    {
      kop: ["Drie soorten chips", "Three kinds of chips"],
      tekst: ["Een processor kan alles, stap voor stap. Een FPGA kun je zelf instellen en doet veel tegelijk. Een chip die speciaal voor één taak gemaakt is, een ASIC, is het snelst en zuinigst, maar je kunt hem nooit meer veranderen. Vergelijk het met kleding: een processor is een trui die iedereen past, een FPGA is er een die je zelf kunt vermaken, en een ASIC is een pak op maat. Dat zit het best, maar alleen als je maat niet meer verandert.", "A processor can do anything, step by step. An FPGA you can set up yourself and it does a lot at once. A chip made specially for one task, an ASIC, is the fastest and most economical, but you can never change it again. Compare it with clothes: a processor is a jumper that fits everyone, an FPGA is one you can alter yourself, and an ASIC is a tailored suit. That fits best, but only if your size no longer changes."],
      bouwer: ["ASIC staat voor application-specific integrated circuit: een chip voor één toepassing. Je telefoon zit er vol mee: voor video, voor de radio en voor AI-rekenwerk.", "ASIC stands for application-specific integrated circuit: a chip for one application. Your phone is full of them: for video, for the radio and for AI calculations."],
      maker: ["Onderzoek naar dezelfde ontwerpen op beide liet zien dat een ASIC zo’n 3 tot 4 keer sneller is, zo’n 10 keer minder stroom gebruikt en 20 tot 35 keer minder ruimte inneemt dan een FPGA. Daar staat tegenover dat elke fout in een ASIC een nieuwe ronde in de fabriek kost.", "Research on the same designs on both showed that an ASIC is about 3 to 4 times faster, uses about 10 times less power and takes 20 to 35 times less space than an FPGA. On the other hand every mistake in an ASIC costs a new round in the factory."]
    },
    {
      kop: ["Wat een eigen chip kost", "What your own chip costs"],
      tekst: ["Een fabriek maakt chips met maskers: platen met het patroon van elke laag. Een set maskers kost honderdduizenden tot vele miljoenen euro’s. Daarna kost elke chip nog maar een paar euro. Het is net als een boek drukken: de eerste bladzijde kost het meest, daarna komt elk exemplaar er bijna gratis uit. Zit er een fout in een masker, dan moet je dat deel opnieuw laten maken en wacht je weer maanden op nieuwe chips.", "A factory makes chips with masks: plates with the pattern of each layer. A set of masks costs hundreds of thousands to many millions of euros. After that each chip only costs a few euros. It is just like printing a book: the first page costs the most, after that each copy comes out almost for free. If there is a mistake in a mask, you have to have that part made again and wait months for new chips."],
      bouwer: ["Je hebt dus vaste kosten vooraf en kosten per stuk. Een FPGA heeft geen vaste kosten, maar is per stuk duurder. Bij weinig stuks wint de FPGA, bij heel veel stuks de eigen chip.", "So you have fixed costs in advance and costs per unit. An FPGA has no fixed costs, but is more expensive per unit. With few units the FPGA wins, with very many units your own chip wins."],
      maker: ["Hoe kleiner de transistors, hoe duurder de maskers: voor de nieuwste fabrieken kost alleen de maskerset al meer dan tien miljoen euro, en het hele ontwerp met controleren al snel honderd miljoen. Voor oudere, grotere techniek is het een paar honderdduizend euro.", "The smaller the transistors, the more expensive the masks: for the newest factories the mask set alone costs more than ten million euros, and the whole design with checking soon a hundred million. For older, larger technology it is a few hundred thousand euros."]
    },
    {
      kop: ["Het omslagpunt", "The break-even point"],
      tekst: ["Bij hoeveel stuks zijn beide even duur? Deel de vaste kosten door het verschil in prijs per stuk. Kost een eigen chip 960.000 euro vooraf en 2 euro per stuk, en een FPGA 50 euro per stuk, dan scheelt het 48 euro per stuk: het omslagpunt ligt bij 20.000 stuks. Maak je er 1.000, dan is een eigen chip dus onzin; maak je er een miljoen, dan verdien je het ruim terug. Voor een slimme deurbel ligt dat anders dan voor een telescoop.", "At how many units are both equally expensive? Divide the fixed costs by the difference in price per unit. If your own chip costs 960,000 euros in advance and 2 euros per unit, and an FPGA 50 euros per unit, the difference is 48 euros per unit: the break-even point is at 20,000 units. So if you make 1,000, a chip of your own makes no sense; if you make a million, you easily earn it back. For a smart doorbell that is different than for a telescope."],
      bouwer: ["Tijd telt ook. Een eigen chip laten maken duurt een tot twee jaar extra. Een FPGA kun je morgen gebruiken, en een fout herstel je met een nieuwe bitstroom.", "Time counts too. Having your own chip made takes one to two extra years. An FPGA you can use tomorrow, and you fix a mistake with a new bitstream."],
      maker: ["Totale kosten = vast + n × prijs per stuk. Omslagpunt n = vast / (prijs FPGA − prijs eigen chip). Reken ook de kans op een tweede fabrieksronde mee: als er een fout in zit, verdubbelen de vaste kosten en schuift het omslagpunt flink op.", "Total cost = fixed + n × price per unit. Break-even n = fixed / (price FPGA − price own chip). Also count the chance of a second factory round: if there is a mistake in it, the fixed costs double and the break-even point moves a lot."]
    },
    {
      kop: ["Eerst FPGA, dan eigen chip", "First FPGA, then your own chip"],
      tekst: ["Veel bedrijven beginnen met een FPGA. Verkoopt het product goed, dan maken ze er later een eigen chip van. De tekst in de hardwaretaal kunnen ze voor allebei gebruiken. Zo weten ze zeker dat het ontwerp klopt en dat mensen het willen hebben, voordat het grote geld uitgegeven wordt. Zit er na een maand toch een fout in, dan stuurt de maker een nieuwe instelling rond. Dat kan bij een eigen chip nooit meer.", "Many companies start with an FPGA. If the product sells well, they later turn it into their own chip. The text in the hardware description language can be used for both. That way they are sure that the design is right and that people want it, before the big money is spent. If a fault turns up after a month, the maker sends out a new configuration. With a chip of your own that is never possible."],
      bouwer: ["Bij een eigen chip komt er wel werk bij: de software moet zelf poorten uit een bibliotheek van de fabriek kiezen, de klok over de hele chip verdelen en nakijken of alles volgens de regels van de fabriek gemaakt kan worden.", "With your own chip extra work does come in: the software has to choose gates from a library of the factory itself, spread the clock over the whole chip and check that everything can be made according to the rules of the factory."],
      maker: ["Een FPGA heeft al vaste blokken voor geheugen, klokken en snelle verbindingen naar buiten; bij een eigen chip moet je die zelf inkopen of ontwerpen. Daardoor kost de stap van FPGA naar eigen chip vaak nog een jaar extra werk.", "An FPGA already has fixed blocks for memory, clocks and fast connections to the outside; with your own chip you have to buy or design those yourself. That is why the step from FPGA to your own chip often costs another year of work."]
    },
    {
      kop: ["Zelf een chip laten maken", "Having your own chip made"],
      tekst: ["Vroeger kon alleen een groot bedrijf een chip laten maken. Nu bestaan er gedeelde rondes: veel kleine ontwerpen samen op één plak silicium, zodat iedereen maar een stukje van de kosten betaalt. Zo maken studenten en makers hun eigen chip. Het lijkt op samen een busreis boeken: alleen is het onbetaalbaar, met honderd man valt het mee. Wel moet je geduld hebben, want zo’n ronde duurt al gauw een half jaar.", "In the past only a large company could have a chip made. Now there are shared rounds: many small designs together on one slice of silicon, so everyone only pays a piece of the costs. That way students and makers make their own chip. It is like booking a coach trip together: alone it is unaffordable, with a hundred people it is not so bad. You do need patience, because such a round easily takes half a year."],
      bouwer: ["Daarvoor bestaat gratis ontwerpsoftware, en sommige fabrieken hebben hun bouwregels openbaar gemaakt. Je schrijft je ontwerp in een hardwaretaal, de software maakt er een tekening van alle lagen van, en de fabriek bakt hem.", "For this there is free design software, and some factories have made their building rules public. You write your design in a hardware description language, the software turns it into a drawing of all the layers, and the factory bakes it."],
      maker: ["Bij zulke gedeelde rondes krijg je voor een paar honderd euro een klein stukje chip met een paar honderd poorten, samen met honderden andere ontwerpen op één chip. De oudere techniek van zo’n 130 nanometer is ruim genoeg voor een teller, een eenvoudige processor of een eigen geluidschip.", "In such shared rounds you get a small piece of chip with a few hundred gates for a few hundred euros, together with hundreds of other designs on one chip. The older technology of about 130 nanometres is plenty for a counter, a simple processor or your own sound chip."]
    },
    {
      kop: ["Een voorbeeld: chips voor bitcoin", "An example: chips for bitcoin"],
      tekst: ["Voor bitcoin moeten computers eindeloos dezelfde som uitrekenen. Eerst deden mensen dat met een gewone processor, toen met videokaarten, daarna met FPGA’s. Rond 2013 kwamen er chips die alleen die ene som kunnen. Die zijn duizenden keren zuiniger per som. Binnen een paar jaar kon niemand met iets anders nog meedoen. Het laat zien wanneer een eigen chip loont: één taak, heel vaak.", "For bitcoin computers have to calculate the same sum endlessly. At first people did that with an ordinary processor, then with graphics cards, then with FPGAs. Around 2013 chips appeared that can only do that one sum. They are thousands of times thriftier per sum. Within a few years nobody could take part with anything else. It shows when your own chip pays off: one task, very often."],
      bouwer: ["Bitcoin vraagt steeds dezelfde berekening, een hashfunctie. Een processor doet die stap voor stap, een videokaart veel tegelijk, een FPGA nog zuiniger. Een eigen chip (ASIC) heeft alleen de schakelingen voor die hashfunctie, duizenden keren naast elkaar. Omdat er miljoenen van werden verkocht, waren de hoge vaste kosten snel terugverdiend.", "Bitcoin keeps asking for the same calculation, a hash function. A processor does it step by step, a graphics card many at once, an FPGA even more thriftily. A custom chip (ASIC) has only the circuits for that hash function, thousands of times side by side. Because millions were sold, the high fixed costs were quickly earned back."],
      maker: ["Bitcoin-mining is dubbel SHA-256 over een blokheader. Efficiëntie in joule per terahash daalde van circa 10⁶ J/TH (CPU) via 10⁵ (GPU) naar onder 20 J/TH voor ASIC’s op 3 tot 5 nm. Het voorbeeld toont de afweging: een vaste, eenvoudige, extreem parallelle functie bij enorme volumes rechtvaardigt NRE-kosten van tientallen miljoenen.", "Bitcoin mining is double SHA-256 over a block header. Efficiency in joules per terahash fell from about 10⁶ J/TH (CPU) via 10⁵ (GPU) to below 20 J/TH for ASICs at 3 to 5 nm. The example shows the trade-off: a fixed, simple, extremely parallel function at huge volumes justifies NRE costs of tens of millions."]
    }
  ],
  proef: {
    w: "omslagpunt",
    kop: ["Bij hoeveel stuks?", "At how many units?"],
    tekst: ["Kies bij hoeveel stuks een eigen chip even duur is als een FPGA.", "Choose at how many units your own chip costs the same as an FPGA."],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Waarom wint een FPGA bij weinig stuks?", "Why does an FPGA win with few units?"],
      opts: [
        ["Je betaalt geen dure maskers vooraf", "You pay no expensive masks in advance"],
        ["Een FPGA is per stuk altijd goedkoper dan een eigen chip", "An FPGA is always cheaper per unit than your own chip"],
        ["Een FPGA is sneller en zuiniger dan een eigen chip", "An FPGA is faster and more economical than your own chip"],
        ["Een eigen chip mag je pas vanaf een miljoen stuks laten maken", "Your own chip may only be made from a million units"]
      ],
      a: 0,
      why: ["De vaste kosten van een eigen chip zijn hoog.", "The fixed costs of your own chip are high."]
    },
    {
      q: ["Eigen chip: 960.000 euro vooraf en 2 euro per stuk. FPGA: 50 euro per stuk. Waar ligt het omslagpunt?", "Own chip: 960,000 euros in advance and 2 euros per unit. FPGA: 50 euros per unit. Where is the break-even point?"],
      opts: [
        ["Bij 20.000 stuks", "At 20,000 units"],
        ["Bij 960.000 stuks", "At 960,000 units"],
        ["Bij 48 stuks", "At 48 units"],
        ["Bij 2.000 stuks", "At 2,000 units"]
      ],
      a: 0,
      why: ["960.000 / (50 − 2) = 20.000.", "960,000 / (50 − 2) = 20,000."]
    },
    {
      q: ["Wat zijn voordelen van een eigen chip boven een FPGA? Kies er twee.", "What are advantages of your own chip over an FPGA? Choose two."],
      opts: [
        ["Hij is sneller", "It is faster"],
        ["Hij gebruikt minder stroom", "It uses less power"],
        ["Je kunt hem later nog veranderen", "You can still change it later"],
        ["Hij is goedkoop bij weinig stuks", "It is cheap with few units"]
      ],
      a: [0, 1],
      why: ["Een eigen chip is snel en zuinig, maar vast en duur vooraf.", "Your own chip is fast and economical, but fixed and expensive in advance."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een ASIC is sneller en zuiniger dan een FPGA, maar vooraf duur en daarna vast.", "An ASIC is faster and more economical than an FPGA, but expensive in advance and fixed afterwards."],
    ["Het omslagpunt is de vaste kosten gedeeld door het verschil in prijs per stuk.", "The break-even point is the fixed costs divided by the difference in price per unit."],
    ["Veel bedrijven beginnen met een FPGA en maken later een eigen chip.", "Many companies start with an FPGA and later make their own chip."]
  ]
});
