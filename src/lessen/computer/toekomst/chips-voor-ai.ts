import { les } from '../../les';

export default les({
  slug: "toekomst-chips-voor-ai",
  titel: ["Chips voor AI", "Chips for AI"],
  doel: ["Ontdek waarom AI eigen chips krijgt, en hoe duizenden eenvoudige rekenblokjes samen sneller zijn dan een paar snelle.", "Discover why AI gets its own chips, and how thousands of simple calculating blocks together are faster than a few fast ones."],
  leer: ["Het rekenwerk achter AI bestaat vooral uit heel veel vermenigvuldigingen die los van elkaar kunnen. Een gewone processor doet een paar dingen tegelijk. Een AI-chip heeft duizenden eenvoudige rekenblokjes die allemaal tegelijk werken. Het lastigste is niet het rekenen, maar de getallen snel genoeg aanvoeren.", "The calculating behind AI consists mostly of very many multiplications that can be done separately. An ordinary processor does a few things at once. An AI chip has thousands of simple calculating blocks that all work at the same time. The hardest part is not the calculating, but supplying the numbers fast enough."],
  kaarten: [
    {
      kop: ["Wat AI uitrekent", "What AI calculates"],
      tekst: ["Achter een AI zoals een chatbot zit een neuraal netwerk: een netwerk van rekenkundige neuronen met miljarden getallen erin. Voor elk woord dat de chatbot maakt, vermenigvuldigt hij zijn invoer met die getallen en telt alles op. Dat zijn miljarden vermenigvuldigingen per woord, en de meeste hangen niet van elkaar af. Een rekenmachine in je hand zou er jaren over doen; een goede chip doet het in minder dan een seconde.", "Behind an AI such as a chatbot sits a neural network: a network of calculating neurons with billions of numbers in it. For every word the chatbot makes, it multiplies its input by those numbers and adds everything up. That is billions of multiplications per word, and most of them do not depend on each other. A calculator in your hand would take years; a good chip does it in less than a second."],
      bouwer: ["De getallen in het netwerk heten gewichten. Een rij invoergetallen keer een tabel met gewichten heet een matrixvermenigvuldiging. Bijna al het rekenwerk van AI is dat ene soort som, heel vaak achter elkaar.", "The numbers in the network are called weights. A row of input numbers times a table of weights is called a matrix multiplication. Almost all the calculating of AI is that one kind of sum, very many times in a row."],
      maker: ["Een groot taalmodel met honderd miljard gewichten doet per gemaakt woord ongeveer twee keer zoveel rekenstappen als het gewichten heeft. Bij het trainen komen daar nog eens alle voorbeelden bij, keer drie voor het terugrekenen van de fouten.", "A large language model with a hundred billion weights does about twice as many calculating steps per word made as it has weights. Training adds all the examples on top of that, times three for working the errors back."]
    },
    {
      kop: ["Een paar snelle of duizend eenvoudige", "A few fast ones or a thousand simple ones"],
      tekst: ["Een gewone processor heeft een paar kernen. Elke kern is snel en slim: hij kan springen, kiezen en vooruitkijken. Een grafische chip heeft er duizenden, die elk eenvoudig zijn en allemaal dezelfde som doen met andere getallen. Voor AI wint die tweede manier. Het is het verschil tussen één professor en een zaal vol leerlingen die elk een klein sommetje krijgen. Moet er stap voor stap nagedacht worden, dan wint de professor juist weer.", "An ordinary processor has a few cores. Every core is fast and clever: it can jump, choose and look ahead. A graphics chip has thousands, each of them simple and all doing the same sum with different numbers. For AI that second way wins. It is the difference between one professor and a hall full of students who each get a small sum. If the thinking has to go step by step, the professor wins again."],
      bouwer: ["Een kern is een rekenblok met een eigen programmateller. Bij een grafische chip delen groepjes van tientallen kernen één programmateller: ze doen dezelfde opdracht tegelijk, elk op een eigen getal.", "A core is a calculating block with its own program counter. In a graphics chip groups of dozens of cores share one program counter: they do the same instruction at the same time, each on its own number."],
      maker: ["Dat heet één opdracht voor veel gegevens. Het werkt zolang alle kernen in een groepje hetzelfde pad volgen. Moet de helft een andere kant op springen, dan wachten de anderen, en gaat de winst verloren.", "That is called one instruction for many data. It works as long as all cores in a group follow the same path. If half of them have to jump another way, the others wait, and the head start is lost."]
    },
    {
      kop: ["Van spelletjes naar AI", "From games to AI"],
      tekst: ["Grafische chips werden gemaakt voor spelletjes: voor elk beeldpuntje dezelfde som, miljoenen keren per beeld. Rond 2012 ontdekten onderzoekers dat ze daarmee een neuraal netwerk vele keren sneller konden trainen. Sindsdien draait bijna alle AI op zulke chips. Dat was toeval: niemand had ze daarvoor bedoeld. Een beeldpunt kleuren en een neuron uitrekenen blijken onder de motorkap bijna dezelfde som te zijn.", "Graphics chips were made for games: the same sum for every dot of the picture, millions of times per picture. Around 2012 researchers discovered that they could train a neural network many times faster with them. Since then almost all AI has run on such chips. That was chance: nobody had meant them for it. Colouring a pixel and calculating a neuron turn out to be almost the same sum under the bonnet."],
      bouwer: ["In 2012 won een netwerk dat op twee grafische kaarten was getraind een grote wedstrijd in het herkennen van plaatjes, met veel minder fouten dan alle andere. Dat was het begin van de grote groei van AI.", "In 2012 a network trained on two graphics cards won a large contest in recognising pictures, with far fewer errors than all the others. That was the start of the big growth of AI."],
      maker: ["De fabrikant Nvidia had al in 2007 een manier gemaakt om grafische chips met gewone programma’s te laten rekenen. Daardoor konden onderzoekers ze gebruiken zonder te doen alsof hun sommen plaatjes waren.", "The manufacturer Nvidia had already made a way in 2007 to let graphics chips calculate with ordinary programs. Because of that researchers could use them without pretending their sums were pictures."]
    },
    {
      kop: ["Chips speciaal voor AI", "Chips made just for AI"],
      tekst: ["Nu zijn er ook chips die alleen voor AI gemaakt zijn. Google maakte vanaf 2016 eigen AI-chips, en in bijna elke nieuwe telefoon zit een AI-deel. Zo’n chip heeft een groot rooster van vermenigvuldigers, waar de getallen doorheen stromen als water door een net van buizen. Zo kan je telefoon zelf een foto verbeteren of spraak verstaan, zonder iets naar een datacenter te sturen. Voor ander werk zijn zulke chips juist weer onhandig.", "Now there are also chips made only for AI. Google made its own AI chips from 2016, and almost every new phone has an AI part. Such a chip has a large grid of multipliers, through which the numbers flow like water through a net of pipes. That way your phone can improve a photo or understand speech itself, without sending anything to a data centre. For other work such chips are awkward."],
      bouwer: ["AI heeft geen heel precieze getallen nodig. Een AI-chip rekent vaak met getallen van 8 bits of zelfs minder, waar een gewone processor 32 of 64 bits gebruikt. Kleinere getallen betekenen kleinere vermenigvuldigers, dus meer op één chip.", "AI does not need very precise numbers. An AI chip often calculates with numbers of 8 bits or even fewer, where an ordinary processor uses 32 or 64 bits. Smaller numbers mean smaller multipliers, so more on one chip."],
      maker: ["In zo’n rooster geeft elke vermenigvuldiger zijn invoer door aan zijn buurman en telt zijn uitkomst bij die van zijn andere buurman op. Een getal wordt één keer uit het geheugen gehaald en dan tientallen keren gebruikt.", "In such a grid every multiplier passes its input on to its neighbour and adds its result to that of its other neighbour. A number is fetched from memory once and then used dozens of times."]
    },
    {
      kop: ["Getallen aanvoeren", "Supplying the numbers"],
      tekst: ["Rekenen gaat snel, maar een getal uit het geheugen halen kost veel meer tijd en stroom. Een AI-chip zou dus vaak staan wachten. Daarom zetten fabrikanten het geheugen er vlak naast, in torentjes van gestapelde geheugenchips, met duizenden draadjes ertussen. Het is als koken met alles binnen handbereik in plaats van steeds naar de kelder lopen. Dat snelle geheugen is nu vaak lastiger te krijgen dan de rekenkant zelf.", "Calculating is fast, but fetching a number from memory costs much more time and current. So an AI chip would often stand waiting. That is why manufacturers put the memory right next to it, in little towers of stacked memory chips, with thousands of wires between them. It is like cooking with everything within reach instead of walking to the cellar each time. That fast memory is now often harder to get than the calculating part itself."],
      bouwer: ["Hoe verder een getal moet reizen, hoe meer stroom het kost. Een getal van een geheugenchip ernaast halen kost al vele keren meer dan er een vermenigvuldiging mee doen. Korte draadjes zijn dus het halve werk.", "The further a number has to travel, the more current it costs. Fetching a number from a memory chip next door already costs many times more than doing a multiplication with it. Short wires are half the job."],
      maker: ["Zulk gestapeld geheugen levert een paar terabyte per seconde. Toch is bij het maken van tekst het ophalen van alle gewichten vaak trager dan het rekenen, en daarom worden gewichten ook kleiner gemaakt, tot 4 bits per getal.", "Such stacked memory delivers a few terabytes per second. Even so, when making text, fetching all the weights is often slower than calculating, and that is why weights are made smaller too, down to 4 bits per number."]
    },
    {
      kop: ["Stroom en warmte", "Current and heat"],
      tekst: ["Eén grote AI-chip gebruikt ongeveer zoveel stroom als een magnetron die aanstaat. Een datacenter voor AI heeft er tienduizenden, en koelt ze vaak met water. AI zuiniger maken, met slimmere chips en kleinere netwerken, is daarom een van de grote klussen van nu. Een korter antwoord of een kleiner model scheelt dan al. Alles wat zo’n chip gebruikt, komt er als warmte weer uit, en die moet ergens heen.", "One large AI chip uses about as much current as a microwave that is switched on. A data centre for AI has tens of thousands of them, and often cools them with water. Making AI more thrifty, with smarter chips and smaller networks, is therefore one of the big jobs of today. A shorter answer or a smaller model already helps. Everything such a chip uses comes out again as heat, and that has to go somewhere."],
      bouwer: ["Bijna alle stroom die een chip gebruikt, wordt warmte. Een chip van een paar honderd watt op een plaatje van een paar centimeter wordt zonder koeling in een paar seconden te heet. Daarom zit er een koelplaat op met stromend water.", "Almost all the current a chip uses turns into heat. A chip of a few hundred watts on a slice of a few centimetres becomes too hot within a few seconds without cooling. That is why it has a cooling plate with flowing water on it."],
      maker: ["Een groot taalmodel trainen kan maanden duren op tienduizenden chips. Het gebruiken kost per vraag veel minder, maar gebeurt miljarden keren. Beide tellen mee als je wilt weten hoeveel stroom AI echt kost.", "Training a large language model can take months on tens of thousands of chips. Using it costs much less per question, but happens billions of times. Both count if you want to know how much current AI really costs."]
    },
    {
      kop: ["Rekenen waar de getallen staan", "Calculating where the numbers are"],
      tekst: ["Het meeste werk in een AI-chip is niet het rekenen, maar het slepen met getallen van het geheugen naar de rekenblokken. Daarom proberen onderzoekers het om te draaien: rekenen op de plek waar de getallen al staan. Een geheugenvakje stuurt dan een klein stroompje dat al vermenigvuldigd is, en die stroompjes tellen vanzelf op in de draad. Dat kost veel minder energie.", "Most of the work in an AI chip is not calculating, but hauling numbers from memory to the compute blocks. That is why researchers try to turn it around: calculate at the place where the numbers already are. A memory cell then sends a small current that is already multiplied, and those currents add up by themselves in the wire. That costs much less energy."],
      heel: ['bouwer'], bouwer: ["Dit heet rekenen in het geheugen. De gewichten van het netwerk staan als hoeveel een vakje geleidt. Zet je een spanning op een rij vakjes, dan loopt door elk vakje spanning keer geleiding: een vermenigvuldiging. Op de draad tellen alle stroompjes op: een optelling. Zo doet een rooster van vakjes in één stap duizenden vermenigvuldigingen. Het is nog minder precies dan digitaal rekenen.", "This is called computing in memory. The network’s weights are stored as how well a cell conducts. If you put a voltage on a row of cells, voltage times conductance flows through each cell: a multiplication. On the wire all the currents add up: an addition. That way a grid of cells does thousands of multiplications in one step. It is still less precise than digital computing."],
      maker: ["Analoge compute-in-memory gebruikt de wet van Ohm (I = G·U) voor vermenigvuldiging en de stroomwet van Kirchhoff voor optelling in een crossbar van resistieve cellen (PCM, RRAM of flash). Een matrix-vectorvermenigvuldiging kost zo één leesstap. Beperkingen: ADC-overhead, ruis en drift in geleiding, en een effectieve precisie van circa 4 tot 8 bits.", "Analogue compute-in-memory uses Ohm’s law (I = G·U) for multiplication and Kirchhoff’s current law for addition in a crossbar of resistive cells (PCM, RRAM or flash). A matrix-vector multiplication thus costs one read step. Limitations: ADC overhead, noise and drift in conductance, and an effective precision of about 4 to 8 bits."]
    }
  ],
  proef: {
    w: "kernen",
    kop: ["Laat de chips rekenen", "Let the chips calculate"],
    tekst: ["Een neuron moet 64 vermenigvuldigingen doen. De processor heeft 4 snelle kernen. De AI-chip heeft 64 eenvoudige kernen die elk half zo snel tikken. Laat ze allebei rekenen en vergelijk.", "A neuron has to do 64 multiplications. The processor has 4 fast cores. The AI chip has 64 simple cores that each tick half as fast. Let both calculate and compare."],
    opdracht: ["Laat de processor en de AI-chip allebei de 64 sommen doen en kijk welke eerder klaar is.", "Let the processor and the AI chip both do the 64 sums and see which one finishes first."]
  },
  vragen: [
    {
      q: ["Waarom is een chip met duizenden eenvoudige kernen goed voor AI?", "Why is a chip with thousands of simple cores good for AI?"],
      opts: [
        ["AI rekent heel veel vermenigvuldigingen die los van elkaar tegelijk kunnen", "AI calculates very many multiplications that can be done separately at the same time"],
        ["Eenvoudige kernen kunnen beter springen en kiezen, en AI kiest de hele tijd", "Simple cores are better at jumping and choosing, and AI chooses all the time"],
        ["AI heeft maar één grote som nodig, en die verdeel je over de kernen", "AI needs only one big sum, and you split it over the cores"],
        ["Omdat AI geen geheugen gebruikt en dus alleen kernen nodig heeft", "Because AI uses no memory and therefore only needs cores"]
      ],
      a: 0,
      why: ["De sommen van een neuraal netwerk hangen meestal niet van elkaar af. Dan helpt het om er duizenden tegelijk te doen, ook als elke kern eenvoudig is.", "The sums of a neural network mostly do not depend on each other. Then it helps to do thousands at once, even if every core is simple."]
    },
    {
      q: ["Wat maakt een chip goed voor AI?", "What makes a chip good for AI?"],
      opts: [
        ["Duizenden eenvoudige kernen die tegelijk rekenen", "Thousands of simple cores calculating at once"],
        ["Geheugen vlak naast de rekenkernen", "Memory right next to the cores"],
        ["Een groot rooster van vermenigvuldigers", "A big grid of multipliers"],
        ["Een paar slimme kernen die goed springen en kiezen", "A few clever cores that are good at jumping and choosing"],
        ["Een snelle klok, met het geheugen ver weg", "A fast clock, with the memory far away"]
      ],
      a: [0, 1, 2],
      why: ["AI is vooral heel veel keer vermenigvuldigen en optellen, steeds met andere getallen. Dat gaat het best met veel eenvoudige rekenkernen tegelijk, met het geheugen vlakbij, zodat de getallen snel aankomen.", "AI is mostly multiplying and adding very many times, with different numbers each time. That works best with many simple cores at once, with the memory close by, so the numbers arrive quickly."],
      kind: "multiple"
    },
    {
      q: ["Waarom rekent een AI-chip vaak met getallen van maar 8 bits?", "Why does an AI chip often calculate with numbers of only 8 bits?"],
      opts: [
        ["AI hoeft niet heel precies te zijn, en er passen meer kleine vermenigvuldigers op een chip", "AI does not need very precise numbers, and more smaller multipliers fit on a chip"],
        ["Omdat 8 bits altijd preciezer is dan 64 bits, want met minder bits kan er minder misgaan", "Because 8 bits is always more precise than 64, as fewer bits leave less room for mistakes"],
        ["Omdat een chip niet meer dan 8 draadjes heeft om getallen mee binnen te halen", "Because a chip has no more than 8 wires to bring numbers in with"],
        ["Omdat AI alleen tot 8 kan tellen en grotere getallen dus niet begrijpt", "Because AI can only count to 8 and so does not understand bigger numbers"]
      ],
      a: 0,
      why: ["Een neuraal netwerk werkt ook als de getallen een beetje afgerond zijn. Met kleinere getallen passen er meer rekenblokjes op dezelfde chip.", "A neural network still works when the numbers are rounded a bit. With smaller numbers more calculating blocks fit on the same chip."]
    }
  ],
  kern: [
    ["AI rekent vooral heel veel vermenigvuldigingen die tegelijk kunnen.", "AI mostly calculates very many multiplications that can happen at the same time."],
    ["Een AI-chip heeft duizenden eenvoudige rekenblokjes in plaats van een paar snelle kernen.", "An AI chip has thousands of simple calculating blocks instead of a few fast cores."],
    ["Getallen aanvoeren kost meer dan ermee rekenen, daarom zit het geheugen er vlak naast.", "Supplying numbers costs more than calculating with them, which is why the memory sits right next to it."]
  ],
  gebouwd: {
    slug: "het-neuron",
    wat: ["Bij Het neuron bouwde je één neuron: drie ingangen die meetellen en samen beslissen of het lampje aangaat. Een AI-chip rekent miljarden van zulke neuronen door, allemaal met vermenigvuldigen en optellen.", "In The neuron you built one neuron: three inputs that count and together decide whether the light goes on. An AI chip works through billions of such neurons, all with multiplying and adding."]
  }
});
