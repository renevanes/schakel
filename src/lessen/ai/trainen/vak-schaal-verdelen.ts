import { les } from '../../les';

export default les({
  slug: "ai-vak-schaal-verdelen",
  titel: ["Werk verdelen over duizenden kaarten", "Sharing work over thousands of cards"],
  doel: ["Ontdek hoe een training over duizenden videokaarten verdeeld wordt, en waarom een groot model niet op één kaart past.", "Discover how a training run is shared over thousands of graphics cards, and why a big model does not fit on one card."],
  leer: ["Bij het trainen kost elk gewicht zo’n 16 bytes geheugen. Past het model niet op één kaart, dan knip je het in stukken; past het wel, dan krijgt elke kaart een kopie en een eigen stapel voorbeelden.", "During training every weight costs about 16 bytes of memory. If the model does not fit on one card, you cut it into pieces; if it does fit, every card gets a copy and its own pile of examples."],
  kaarten: [
    {
      kop: ["Een kopie per kaart", "A copy per card"],
      tekst: ["De eenvoudigste manier: elke kaart krijgt een volledige kopie van het model en een eigen stapel voorbeelden. Elke kaart rekent uit hoe de gewichten moeten veranderen. Daarna middelen alle kaarten hun antwoorden en zetten ze dezelfde stap. Zo blijven alle kopieën precies gelijk. Het is als een stapel toetsen nakijken met z’n tienen: ieder een deel, en aan het eind één gemiddelde. Bij tien keer zoveel kaarten lees je dus tien keer zoveel tekst per stap.", "The simplest way: every card gets a full copy of the model and its own pile of examples. Every card works out how the weights should change. Then all cards average their answers and take the same step. That way all copies stay exactly the same. It is like marking a pile of tests with ten people: each takes a part, and at the end there is one average. So with ten times as many cards you read ten times as much text per step."],
      bouwer: ["Dit heet dataparallel trainen. Het middelen van de hellingen over alle kaarten heet een all-reduce: na afloop heeft elke kaart het gemiddelde van iedereen. Met 1000 kaarten verwerk je zo 1000 keer zoveel voorbeelden per stap.", "This is called data-parallel training. Averaging the gradients over all cards is called an all-reduce: afterwards every card has the average of everyone. With 1000 cards you process 1000 times as many examples per step."],
      maker: ["Een slimme all-reduce stuurt de hellingen in een ring rond: elke kaart stuurt en ontvangt dan ongeveer 2 × de grootte van het model, hoeveel kaarten er ook zijn. Een grotere stapel per stap vraagt wel om een aangepaste leersnelheid, anders leert het model slechter.", "A clever all-reduce sends the gradients around in a ring: every card then sends and receives about 2 × the size of the model, however many cards there are. A bigger pile per step does need an adjusted learning rate, otherwise the model learns worse."]
    },
    {
      kop: ["Zestien bytes per gewicht", "Sixteen bytes per weight"],
      tekst: ["Een kaart heeft bijvoorbeeld 80 gigabyte geheugen. Bij het trainen kost elk gewicht meer dan het getal zelf: ook de helling en wat de leerregel onthoudt moeten erin. Samen zo’n 16 bytes per gewicht. Een model van 7 miljard gewichten vraagt dan 112 gigabyte: te veel voor één kaart. Om het daarna alleen te gebruiken zijn 2 bytes per gewicht genoeg, dus 14 gigabyte. Daarom kun je een model vaak wel draaien op een computer waarop je het nooit had kunnen trainen.", "A card has, for example, 80 gigabytes of memory. During training every weight costs more than the number itself: the gradient and what the learning rule remembers have to fit too. Together about 16 bytes per weight. A model of 7 billion weights then needs 112 gigabytes: too much for one card. To only use it afterwards 2 bytes per weight are enough, so 14 gigabytes. That is why you can often run a model on a computer on which you could never have trained it."],
      bouwer: ["De 16 bytes: het gewicht in 16 bits (2 bytes), de helling (2), een precieze kopie van het gewicht in 32 bits (4), en twee getallen die de leerregel Adam per gewicht bijhoudt (4 + 4). Bij het gebruiken is alleen het gewicht nodig: 2 bytes.", "The 16 bytes: the weight in 16 bits (2 bytes), the gradient (2), a precise copy of the weight in 32 bits (4), and two numbers the learning rule Adam keeps per weight (4 + 4). For using the model only the weight is needed: 2 bytes."],
      maker: ["Daarbovenop komen de tussenuitkomsten van elke laag (activaties), die je voor het terugrekenen bewaart. Die groeien met de stapelgrootte en de contextlengte. Om ruimte te sparen reken je ze soms opnieuw uit in plaats van ze te bewaren (activation checkpointing): ongeveer een derde meer rekenwerk voor veel minder geheugen.", "On top of that come the intermediate results of every layer (activations), which you keep for backpropagation. They grow with the batch size and the context length. To save space you sometimes recompute them instead of storing them (activation checkpointing): about a third more computing for much less memory."]
    },
    {
      kop: ["Het model in stukken", "The model in pieces"],
      tekst: ["Past het model niet op één kaart, dan knip je het. Je kunt de lagen verdelen: kaart 1 doet de eerste lagen, kaart 2 de volgende, als een lopende band. Of je knipt elke tabel met gewichten in stukken, zodat meerdere kaarten samen één laag uitrekenen. Grote trainingen doen allebei tegelijk. Bij zo’n band moet er wel steeds genoeg werk in de rij staan, anders staat de laatste kaart te wachten op de eerste.", "If the model does not fit on one card, you cut it up. You can divide the layers: card 1 does the first layers, card 2 the next, like an assembly line. Or you cut every table of weights into pieces, so several cards together work out one layer. Big training runs do both at once. With such a belt there must always be enough work in the queue, or the last card stands waiting for the first."],
      bouwer: ["De lopende band heet pipeline-parallel, het knippen van de tabellen tensor-parallel. Daarnaast kun je de 16 bytes per gewicht verdelen over de kopieën van dataparallel trainen, zodat elke kaart maar een deel van de leerregel bewaart (sharding).", "The assembly line is called pipeline parallel, cutting the tables tensor parallel. On top of that you can spread the 16 bytes per weight over the copies of data-parallel training, so every card only keeps part of the learning rule (sharding)."],
      maker: ["Een lopende band heeft lege plekken aan het begin en eind (de bubble); door de stapel in kleine stukjes te knippen blijven de kaarten beter bezig. Tensor-parallel vraagt na bijna elke laag overleg, dus dat doe je alleen tussen kaarten in dezelfde server, die een snelle verbinding hebben.", "An assembly line has empty spots at the start and end (the bubble); cutting the batch into small pieces keeps the cards busier. Tensor parallel needs consultation after almost every layer, so you only do that between cards in the same server, which have a fast connection."]
    },
    {
      kop: ["Praten kost tijd", "Talking takes time"],
      tekst: ["Kaarten moeten steeds getallen uitwisselen. Binnen één server gaat dat heel snel, via een eigen verbinding van honderden gigabytes per seconde. Tussen servers gaat het via een netwerk dat een stuk langzamer is. Een goede verdeling houdt het meeste praten binnen de server, en laat de kaarten rekenen terwijl ze praten. Van een kapotte kaart mag het geheel ook niet omvallen, dus bewaar je vaak een tussenstand.", "Cards have to keep exchanging numbers. Inside one server that goes very fast, via a dedicated connection of hundreds of gigabytes per second. Between servers it goes over a network that is quite a bit slower. A good division keeps most of the talking inside the server, and lets the cards calculate while they talk. One broken card must not bring everything down either, so you often save the state so far."],
      heel: ['bouwer'], bouwer: ["Binnen een server met acht kaarten gaat het via NVLink, zo’n 900 gigabyte per seconde per kaart. Tussen servers gebruiken AI-datacenters netwerkkabels van 400 gigabit per seconde per kaart, zo’n 50 gigabyte per seconde.", "Inside a server with eight cards it goes via NVLink, about 900 gigabytes per second per card. Between servers AI data centres use network cables of 400 gigabits per second per card, about 50 gigabytes per second."],
      maker: ["Omdat de hellingen van de laatste laag als eerste klaar zijn, kan het middelen al beginnen terwijl de eerdere lagen nog terugrekenen. Zo valt het praten grotendeels weg achter het rekenen. Een paar trage kaarten houden wel de hele groep op, want iedereen wacht op de laatste.", "Because the gradients of the last layer are ready first, averaging can already start while the earlier layers are still backpropagating. That way the talking is largely hidden behind the computing. A few slow cards do hold up the whole group, because everyone waits for the last one."]
    },
    {
      kop: ["Als er een kaart uitvalt", "When a card fails"],
      tekst: ["Met tienduizenden kaarten gaat er bijna elke dag iets stuk: een kaart, een kabel of een voeding. Omdat alle kaarten samenwerken, staat dan de hele training stil. Daarom bewaart de training om de zoveel tijd alle gewichten. Gaat er iets mis, dan wissel je het onderdeel en ga je verder vanaf de laatste bewaarde stand. Zo’n bewaarde stand heet een checkpoint.", "With tens of thousands of cards something breaks almost every day: a card, a cable or a power supply. Because all cards work together, the whole training then stops. That is why the training saves all weights every so often. If something goes wrong, you swap the part and continue from the last saved state. Such a saved state is called a checkpoint."],
      bouwer: ["Bij een groot taalmodel uit 2024 werd de training in 54 dagen 466 keer onderbroken, meestal door kapotte kaarten of geheugen.", "With a big language model from 2024 the training was interrupted 466 times in 54 days, mostly by broken cards or memory."],
      maker: ["Hoe vaak je bewaart is een afweging: bewaren kost tijd, maar alles na het laatste checkpoint ben je kwijt. Snelle opslag en bewaren op de achtergrond helpen. Ook lastig: een kaart die stil verkeerd rekent in plaats van uit te vallen. Daarom houden makers de fout per stap in de gaten; een plotselinge piek kan zo’n fout verraden.", "How often you save is a trade-off: saving takes time, but everything after the last checkpoint is lost. Fast storage and saving in the background help. Also tricky: a card that silently calculates wrongly instead of failing. That is why makers watch the loss per step; a sudden spike can give away such a fault."]
    },
    {
      kop: ["Reken het na: hoeveel kaarten?", "Work it out: how many cards?"],
      tekst: ["Een model van 70 miljard gewichten vraagt bij het trainen 70 miljard × 16 bytes: 1120 gigabyte. Een kaart heeft 80 gigabyte. Dan heb je dus minstens 14 kaarten nodig om alleen de gewichten en wat erbij hoort kwijt te kunnen. De tussenuitkomsten van het vooruit rekenen komen er nog bij. In de praktijk knip je zo’n model daarom over tientallen kaarten.", "A model of 70 billion weights needs 70 billion × 16 bytes during training: 1120 gigabytes. A card has 80 gigabytes. So you need at least 14 cards just to hold the weights and what belongs with them. The intermediate results of the forward calculation come on top of that. In practice you therefore split such a model across dozens of cards."],
      heel: ['bouwer'], bouwer: ["1120 ÷ 80 = 14 kaarten, alleen voor gewichten, hellingen en de geheugens van de leerregel. Die toestand kun je ook over alle kaarten verdelen in plaats van op elke kaart een kopie te houden. Dan heeft elke kaart maar een stukje, en worden de stukjes opgehaald als ze nodig zijn.", "1120 ÷ 80 = 14 cards, just for weights, slopes and the learning rule’s memories. You can also spread that state across all cards instead of keeping a copy on each card. Then each card has only a piece, and the pieces are fetched when they are needed."],
      maker: ["ZeRO-3 en FSDP sharden die toestand over N kaarten en halen de lagen op met all-gather vlak voor gebruik. Activaties komen er nog bij, tenzij je ze opnieuw berekent.", "ZeRO-3 and FSDP shard that state across N cards and fetch the layers with all-gather just before use. Activations come on top, unless you recompute them."]
    }
  ],
  proef: {
    w: "schaalGeheugen",
    kop: ["Proefje: past het op de kaart?", "Try it: does it fit on the card?"],
    tekst: ["Bij het trainen kost elk gewicht 16 bytes en heeft een kaart 80 gigabyte. Reken het geheugen uit en hoeveel kaarten je minstens nodig hebt. Gewichten staan in miljarden.", "During training every weight costs 16 bytes and a card has 80 gigabytes. Work out the memory and how many cards you need at least. Weights are in billions."],
    opdracht: ["Reken alle vier de vragen goed uit.", "Work out all four questions correctly."]
  },
  vragen: [
    {
      q: ["Wat doen de kaarten na elke stap bij dataparallel trainen?", "What do the cards do after every step in data-parallel training?"],
      opts: [
        ["Ze middelen hun hellingen", "They average their gradients"],
        ["Ze wisselen hun stapels voorbeelden om", "They swap their piles of examples"],
        ["Ze gooien hun kopie weg en beginnen opnieuw", "They throw away their copy and start again"],
        ["Ze kiezen de kaart met de kleinste fout", "They pick the card with the smallest error"]
      ],
      a: 0,
      why: ["Zo zetten alle kopieën dezelfde stap en blijven ze gelijk.", "That way all copies take the same step and stay the same."]
    },
    {
      q: ["Hoeveel geheugen vraagt een model van 3 miljard gewichten bij het trainen, met 16 bytes per gewicht?", "How much memory does a model of 3 billion weights need during training, at 16 bytes per weight?"],
      opts: [
        ["48 gigabyte", "48 gigabytes"],
        ["3 gigabyte", "3 gigabytes"],
        ["16 gigabyte", "16 gigabytes"],
        ["6 gigabyte", "6 gigabytes"]
      ],
      a: 0,
      why: ["3 miljard × 16 bytes = 48 miljard bytes, 48 gigabyte.", "3 billion × 16 bytes = 48 billion bytes, 48 gigabytes."]
    },
    {
      q: ["Waarom knip je de tabellen van één laag alleen over kaarten in dezelfde server?", "Why do you only cut the tables of one layer over cards in the same server?"],
      opts: [
        ["Ze moeten na bijna elke laag overleggen", "They have to consult after almost every layer"],
        ["Andere servers mogen het model niet zien", "Other servers may not see the model"],
        ["Een server heeft altijd precies één laag", "A server always has exactly one layer"],
        ["Tussen servers kan geen stroom", "No power can go between servers"]
      ],
      a: 0,
      why: ["Binnen de server is de verbinding veel sneller dan tussen servers.", "Inside the server the connection is much faster than between servers."]
    },
    {
      q: ["Waarom bewaart een training om de zoveel tijd alle gewichten?", "Why does a training run save all weights every so often?"],
      opts: [
        ["Zodat hij na een storing verder kan", "So it can continue after a fault"],
        ["Om de kaarten af te laten koelen", "To let the cards cool down"],
        ["Omdat het model anders vergeet wat het leerde", "Because otherwise the model forgets what it learned"],
        ["Om de gebruikers te laten meekijken", "To let users watch along"]
      ],
      a: 0,
      why: ["Met tienduizenden kaarten valt er bijna elke dag iets uit.", "With tens of thousands of cards something fails almost every day."]
    }
  ],
  kern: [
    ["Bij het trainen kost elk gewicht zo’n 16 bytes geheugen.", "During training every weight costs about 16 bytes of memory."],
    ["Een groot model verdeel je over kaarten: kopieën, lagen of stukken van tabellen.", "You spread a large model over cards: copies, layers or pieces of tables."],
    ["Door de stand vaak te bewaren, overleeft een training een kapotte kaart.", "By saving the state often, a training run survives a broken card."]
  ]
});
