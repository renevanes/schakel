import { les } from '../../les';

export default les({
  slug: "ai-vak-schaal-inzetten",
  titel: ["Een model inzetten voor veel mensen", "Serving a model to many people"],
  doel: ["Ontdek wat er gebeurt als miljoenen mensen tegelijk een vraag stellen, en reken uit wat een antwoord kost.", "Discover what happens when millions of people ask a question at the same time, and work out what an answer costs."],
  leer: ["Een model leest je vraag in één keer en schrijft het antwoord woordstukje voor woordstukje. Door veel gebruikers samen te bedienen haal je veel meer uit dezelfde kaart, en dat bepaalt wat een miljoen woordstukjes kost.", "A model reads your question in one go and writes the answer token by token. By serving many users together you get much more out of the same card, and that decides what a million tokens cost."],
  kaarten: [
    {
      kop: ["Eerst lezen, dan woord voor woord", "First reading, then word by word"],
      tekst: ["Als je een vraag stelt, leest het model eerst je hele vraag. Dat gaat in één keer, want alle woordstukjes zijn al bekend. Daarna schrijft het het antwoord, één woordstukje per keer, want elk nieuw stukje hangt af van het vorige. Daarom komt het antwoord in een stroompje op je scherm. De wachttijd tot het eerste woord hangt dus af van hoe lang je vraag is, en de rest van hoe lang het antwoord wordt. Plak je er een heel rapport bij, dan merk je dat.", "When you ask a question, the model first reads your whole question. That happens in one go, because all the tokens are already known. Then it writes the answer, one token at a time, because every new piece depends on the previous one. That is why the answer arrives on your screen as a little stream. So the wait for the first word depends on how long your question is, and the rest on how long the answer gets. If you paste in a whole report, you notice."],
      bouwer: ["Het lezen heet de prefill, het schrijven de decode. Twee getallen tellen voor de gebruiker: hoe lang het duurt tot het eerste woordstukje (time to first token) en hoeveel woordstukjes per seconde daarna komen. Een antwoord van 500 stukjes bij 50 per seconde duurt 10 seconden.", "The reading is called the prefill, the writing the decode. Two numbers count for the user: how long it takes until the first token (time to first token) and how many tokens per second come after that. An answer of 500 tokens at 50 per second takes 10 seconds."],
      maker: ["De prefill is een grote tabel keer tabel en houdt de kaart druk aan het rekenen. De decode rekent per stap met slechts één rij per gebruiker, maar moet wel alle gewichten uit het geheugen lezen. Daardoor bepaalt de geheugensnelheid hoe snel één gebruiker een antwoord krijgt, niet de rekenkracht.", "The prefill is a big table times table and keeps the card busy calculating. The decode computes only one row per user per step, but still has to read all the weights from memory. That is why the memory speed decides how fast one user gets an answer, not the computing power."]
    },
    {
      kop: ["Het geheugen van het gesprek", "The memory of the conversation"],
      tekst: ["Bij elk nieuw woordstukje kijkt het model terug naar alles wat er al staat. Om dat niet steeds opnieuw uit te rekenen, bewaart het per woordstukje wat het daarvan al wist. Dat kost geheugen, en hoe langer het gesprek, hoe meer. Daarom heeft een model een grens aan hoe lang een gesprek mag zijn. Dit heet de KV-cache. Het is als een kladblok naast je boek: je hoeft het hoofdstuk niet opnieuw te lezen, maar het kladblok raakt wel een keer vol.", "With every new token the model looks back at everything already there. To avoid working that out again and again, it keeps what it already knew about each token. That costs memory, and the longer the conversation, the more. That is why a model has a limit on how long a conversation may be. This is called the KV cache. It is like a notepad beside your book: you do not have to reread the chapter, but the notepad does fill up at some point."],
      bouwer: ["Dit bewaarde geheugen heet de KV-cache: per laag de sleutels en waarden van elk woordstukje uit de aandacht. Bij een model van 7 miljard gewichten is dat zo’n 0,5 megabyte per woordstukje. Een gesprek van 4000 woordstukjes kost dan 2 gigabyte.", "This kept memory is called the KV cache: per layer the keys and values of every token from the attention. With a model of 7 billion weights that is about 0.5 megabytes per token. A conversation of 4000 tokens then costs 2 gigabytes."],
      maker: ["Per token: 2 (sleutel en waarde) × aantal lagen × breedte × bytes per getal. Voor 32 lagen, breedte 4096 en 2 bytes is dat 2 × 32 × 4096 × 2 = 524 288 bytes. Nieuwere modellen delen sleutels en waarden over meerdere aandachtskoppen, waardoor de KV-cache vier tot acht keer kleiner wordt.", "Per token: 2 (key and value) × number of layers × width × bytes per number. For 32 layers, width 4096 and 2 bytes that is 2 × 32 × 4096 × 2 = 524,288 bytes. Newer models share keys and values over several attention heads, which makes the KV cache four to eight times smaller."]
    },
    {
      kop: ["Veel mensen tegelijk", "Many people at once"],
      tekst: ["Omdat de kaart voor elk woordstukje alle gewichten moet lezen, is het zonde om dat voor één persoon te doen. Daarom bedient een server veel gebruikers tegelijk: hij leest de gewichten één keer en rekent er voor iedereen een volgend stukje mee uit. Elke gebruiker gaat iets trager, maar samen gaat het veel sneller. Een bus is per persoon ook goedkoper dan een taxi, al stopt hij vaker.", "Because the card has to read all the weights for every token, it is a waste to do that for one person. That is why a server serves many users at once: it reads the weights once and uses them to work out a next piece for everyone. Every user goes a bit slower, but together it goes much faster. A bus is also cheaper per person than a taxi, even though it stops more often."],
      bouwer: ["Dit heet batchen. 32 gebruikers die elk 40 woordstukjes per seconde krijgen, zijn samen 1280 per seconde, terwijl één gebruiker alleen misschien 60 haalde. Nieuwe vragen schuiven meteen aan zodra er een plekje vrij is (continuous batching).", "This is called batching. 32 users who each get 40 tokens per second are 1280 per second together, while one user alone might have got 60. New questions join straight away as soon as a spot is free (continuous batching)."],
      maker: ["Batchen werkt tot de kaart echt vol zit met rekenen, of tot de KV-caches van alle gesprekken het geheugen vullen. Daarom deelt de server het gespreksgeheugen op in kleine blokjes, zoals een besturingssysteem met pagina’s doet (paged attention), en houdt hij vragen met hetzelfde begin maar één keer bij.", "Batching works until the card is really full with computing, or until the KV caches of all conversations fill the memory. That is why the server divides the conversation memory into small blocks, like an operating system does with pages (paged attention), and keeps questions with the same beginning only once."]
    },
    {
      kop: ["Wat een antwoord kost", "What an answer costs"],
      tekst: ["Een AI-kaart huren kost een paar euro per uur. Hoeveel een antwoord kost, hangt af van hoeveel woordstukjes die kaart per uur maakt. Kost een kaart € 3,60 per uur en maakt hij samen 1000 woordstukjes per seconde, dan maakt hij 3,6 miljoen per uur. Een miljoen woordstukjes kost dan € 1. Staat de kaart de helft van de tijd stil, dan wordt het dubbel zo duur. Vandaar dat aanbieders zo hun best doen om hem steeds vol te houden.", "Renting an AI card costs a few euros per hour. What an answer costs depends on how many tokens that card makes per hour. If a card costs €3.60 per hour and makes 1000 tokens per second together, it makes 3.6 million per hour. A million tokens then costs €1. If the card is idle half the time, it becomes twice as expensive. That is why providers try so hard to keep it full all the time."],
      bouwer: ["Aanbieders rekenen daarom per miljoen woordstukjes, vaak apart voor wat je stuurt (invoer) en wat het model schrijft (uitvoer). Uitvoer is meestal een paar keer duurder, omdat schrijven woordstukje voor woordstukje gaat en lezen in één keer.", "That is why providers charge per million tokens, often separately for what you send (input) and what the model writes (output). Output is usually several times more expensive, because writing goes token by token and reading in one go."],
      maker: ["Kosten per miljoen = kosten per uur ÷ (woordstukjes per seconde × 3600 ÷ 10⁶). Een model dat lang nadenkt voordat het antwoordt, schrijft eerst duizenden woordstukjes die je niet ziet; die tellen ook mee. Een kleiner of zuiniger model kan de prijs zo tien keer lager maken.", "Cost per million = cost per hour ÷ (tokens per second × 3600 ÷ 10⁶). A model that thinks for a long time before answering first writes thousands of tokens you do not see; those count too. A smaller or more frugal model can make the price ten times lower that way."]
    },
    {
      kop: ["Meegroeien met de drukte", "Growing with the rush"],
      tekst: ["Overdag stellen veel meer mensen vragen dan ’s nachts. Een aanbieder zet daarom servers bij als het druk wordt en zet ze uit als het rustig is. Een eenvoudige vraag gaat soms naar een klein, snel model, en alleen een moeilijke naar het grote. Zo blijft het snel én betaalbaar. Dat kiezen zie je zelden, maar soms voel je het: een antwoord dat ineens veel sneller en wat korter is. Rustig werk, zoals een grote stapel samenvatten, kan ook ’s nachts en is dan vaak goedkoper.", "During the day many more people ask questions than at night. That is why a provider adds servers when it gets busy and switches them off when it is quiet. A simple question sometimes goes to a small, fast model, and only a hard one to the big one. That way it stays fast and affordable. You rarely see that choice, but sometimes you feel it: an answer that is suddenly much faster and a bit shorter. Work that can wait, such as summarising a large pile, can also run at night and is then often cheaper."],
      bouwer: ["Bijschakelen heet autoscaling. Een groot model laden duurt minuten, dus een aanbieder houdt altijd wat reserve warm. Een verdeler (load balancer) stuurt elke vraag naar een server met ruimte.", "Adding capacity is called autoscaling. Loading a big model takes minutes, so a provider always keeps some spare capacity warm. A distributor (load balancer) sends every question to a server with room."],
      maker: ["Een verdeler kijkt ook naar wat er al in het geheugen staat: een vraag die met dezelfde lange systeeminstructie begint, gaat liefst naar de server die dat begin al gelezen heeft. Zo wordt de prefill overgeslagen en komt het eerste woordstukje veel sneller.", "A distributor also looks at what is already in memory: a question that starts with the same long system instruction preferably goes to the server that has already read that beginning. That way the prefill is skipped and the first token comes much faster."]
    },
    {
      kop: ["Reken het na: het geheugen van een gesprek", "Work it out: the memory of a conversation"],
      tekst: ["Een model met 32 lagen en rijen van 4096 getallen bewaart per woordstukje in elke laag twee rijen. In 2 bytes per getal is dat 2 × 32 × 4096 × 2 bytes: een halve megabyte per woordstukje. Een gesprek van 8000 woordstukjes kost dan 4 gigabyte, naast het model zelf. Daarom delen nieuwere modellen die rijen tussen aandachtskoppen, en wordt het veel minder.", "A model with 32 layers and rows of 4096 numbers keeps two rows per token in every layer. At 2 bytes per number that is 2 × 32 × 4096 × 2 bytes: half a megabyte per token. A conversation of 8000 tokens then costs 4 gigabytes, on top of the model itself. That is why newer models share those rows between attention heads, and it becomes much less."],
      heel: ['bouwer'], bouwer: ["Per woordstukje en per laag bewaart het model een sleutel en een waarde. 2 × 32 × 4096 × 2 is 524.288 bytes. Keer 8000 is ruim 4 gigabyte. Deel je die over groepjes van 8 aandachtskoppen, dan is het nog maar een achtste.", "Per token and per layer the model keeps a key and a value. 2 × 32 × 4096 × 2 is 524,288 bytes. Times 8000 is over 4 gigabytes. If you share them across groups of 8 attention heads, it is only an eighth."],
      maker: ["KV-cache = 2 · L · d_model · bytes · tokens; met grouped-query attention vervang je d_model door n_kv · d_head. Bij 32 query- en 4 KV-koppen wordt de cache acht keer kleiner. PagedAttention verdeelt de cache in blokken zodat er weinig geheugen verloren gaat.", "KV cache = 2 · L · d_model · bytes · tokens; with grouped-query attention you replace d_model by n_kv · d_head. With 32 query heads and 4 KV heads the cache becomes eight times smaller. PagedAttention splits the cache into blocks so that little memory is wasted."]
    }
  ],
  proef: {
    w: "schaalInzetten",
    kop: ["Proefje: tijd, drukte en geld", "Try it: time, rush and money"],
    tekst: ["Reken uit hoe lang een antwoord duurt, hoeveel woordstukjes een server samen maakt, wat een miljoen kost en hoeveel gespreksgeheugen er nodig is.", "Work out how long an answer takes, how many tokens a server makes together, what a million costs and how much conversation memory is needed."],
    opdracht: ["Reken alle vier de vragen goed uit.", "Work out all four questions correctly."]
  },
  vragen: [
    {
      q: ["Waarom schrijft een taalmodel het antwoord woordstukje voor woordstukje?", "Why does a language model write the answer token by token?"],
      opts: [
        ["Elk stukje hangt af van het vorige", "Every piece depends on the previous one"],
        ["Het scherm kan niet sneller tekenen", "The screen cannot draw any faster"],
        ["De gebruiker leest anders niet mee", "Otherwise the user does not read along"],
        ["Het internet laat maar één stukje door", "The internet only lets one piece through"]
      ],
      a: 0,
      why: ["Je vraag is al bekend en wordt in één keer gelezen; het antwoord ontstaat stap voor stap.", "Your question is already known and is read in one go; the answer comes about step by step."]
    },
    {
      q: ["Een antwoord van 300 woordstukjes, 60 per seconde. Hoe lang duurt het?", "An answer of 300 tokens, 60 per second. How long does it take?"],
      opts: [
        ["5 seconden", "5 seconds"],
        ["18 seconden", "18 seconds"],
        ["0,2 seconde", "0.2 seconds"],
        ["360 seconden", "360 seconds"]
      ],
      a: 0,
      why: ["300 ÷ 60 = 5.", "300 ÷ 60 = 5."]
    },
    {
      q: ["Waarom bedient een server veel gebruikers tegelijk?", "Why does a server serve many users at once?"],
      opts: [
        ["Hij leest de gewichten één keer voor iedereen", "It reads the weights once for everyone"],
        ["Gebruikers moeten op elkaar wachten", "Users have to wait for each other"],
        ["Het model wordt er slimmer van", "It makes the model smarter"],
        ["Anders verliest hij het gesprek", "Otherwise it loses the conversation"]
      ],
      a: 0,
      why: ["Het lezen van de gewichten is het dure deel; samen delen maakt het goedkoper.", "Reading the weights is the expensive part; sharing it makes it cheaper."]
    },
    {
      q: ["Wat maakt het gespreksgeheugen (KV-cache) groter?", "What makes the conversation memory (KV cache) bigger?"],
      opts: [
        ["Een langer gesprek", "A longer conversation"],
        ["Meer lagen in het model", "More layers in the model"],
        ["Meer gebruikers tegelijk op de server", "More users at once on the server"],
        ["Een kortere vraag", "A shorter question"]
      ],
      a: [0, 1, 2],
      why: ["Het geheugen groeit per woordstukje, per laag en per gesprek.", "The memory grows per token, per layer and per conversation."],
      kind: "multiple"
    }
  ],
  kern: [
    ["De vraag wordt in één keer gelezen, het antwoord komt woordstukje voor woordstukje.", "The question is read in one go, the answer comes token by token."],
    ["Een server rekent voor veel gebruikers tegelijk, zodat de gewichten maar één keer gelezen worden.", "A server works for many users at once, so the weights are read only once."],
    ["De prijs per miljoen woordstukjes volgt uit de huur per uur en de snelheid.", "The price per million tokens follows from the hourly rent and the speed."]
  ]
});
