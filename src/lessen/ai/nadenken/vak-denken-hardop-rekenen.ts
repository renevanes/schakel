import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-denken-hardop-rekenen",
  titel: ["Hardop rekenen", "Thinking out loud"],
  doel: ["Ontdek waarom een taalmodel beter antwoordt als het eerst tussenstappen opschrijft.", "Discover why a language model answers better when it first writes down intermediate steps."],
  leer: ["Een taalmodel rekent voor elk woordstukje ongeveer even lang. Een moeilijke vraag krijgt dus niet vanzelf meer denkwerk. Schrijft het eerst tussenstappen op, dan krijgt het meer rekenwerk én een kladblok om terug te lezen. Dat heet een gedachtegang.", "A language model computes about equally long for every token. So a hard question does not automatically get more thinking. If it first writes down intermediate steps, it gets more computation and a scratchpad to read back. That is called a chain of thought."],
  kaarten: [
    {
      kop: ["Elk woordstukje kost evenveel", "Every token costs the same"],
      tekst: ["Een taalmodel rekent voor elk woordstukje dat het maakt ongeveer even lang. Een moeilijke vraag krijgt dus niet vanzelf meer rekenwerk dan een makkelijke. Moet het antwoord meteen komen, dan moet al het denkwerk in die ene beurt passen. Dat is alsof je voor ‘hoeveel is 2 + 2’ en voor een lange staartdeling precies één tel krijgt. Het eerste lukt, het tweede wordt een gok.", "A language model computes about equally long for every token it makes. So a hard question does not automatically get more computation than an easy one. If the answer has to come at once, all the thinking has to fit in that one turn. That is as if you got exactly one second for ‘what is 2 + 2’ and also for a long division. The first works out, the second becomes a guess."],
      bouwer: ["Bij elk nieuw woordstukje gaat de tekst één keer door alle lagen van het model. Het aantal lagen ligt vast. Wie meer rekenwerk wil, moet het model dus meer woordstukjes laten maken.", "For every new token the text goes once through all layers of the model. The number of layers is fixed. Whoever wants more computation has to let the model make more tokens."],
      maker: ["Per token kost één keer door het model ongeveer twee keer het aantal gewichten aan bewerkingen. Een model met 70 miljard gewichten doet dus zo’n 140 miljard bewerkingen per token, voor hallo net zoveel als voor een lastige som. Het aantal lagen begrenst hoeveel stappen na elkaar het binnen één token kan zetten.", "Per token one pass through the model costs about twice the number of weights in operations. A model with 70 billion weights so does some 140 billion operations per token, as many for hello as for a hard sum. The number of layers limits how many steps in a row it can take within one token."]
    },
    {
      kop: ["Tussenstappen opschrijven", "Writing down intermediate steps"],
      tekst: ["Vraag je een model om eerst stap voor stap op te schrijven hoe het tot een antwoord komt, dan gaat het vaak beter. Het schrijft tussenuitkomsten op en kan die bij de volgende stap teruglezen, net als jij op een kladblaadje. Elk opgeschreven stukje is ook extra rekentijd. Een vraag die in twintig stapjes gaat, krijgt zo vanzelf twintig keer zoveel denkwerk als een vraag met één woord als antwoord.", "If you ask a model to first write down step by step how it reaches an answer, it often goes better. It writes down intermediate results and can read them back at the next step, just like you on a piece of scrap paper. Every piece written down is also extra calculating time. A question that takes twenty steps gets twenty times as much thinking as a question with a single word for an answer."],
      bouwer: ["Dat heet een gedachtegang (chain of thought). Elke tussenstap is tekst die in het contextvenster komt. Zo knipt het model een lange som in kleine stukjes die elk wel in één beurt passen.", "That is called a chain of thought. Every intermediate step is text that goes into the context window. That way the model cuts a long sum into small pieces that each do fit in one turn."],
      maker: ["Onderzoek uit 2022 liet zien dat alleen al de zin laten we stap voor stap denken de score op rekenopgaven sterk verhoogde. Theoretisch werk laat zien waarom: met tussenstappen kan een transformer opgaven oplossen die hij zonder tussenstappen niet binnen één keer door zijn lagen kan uitrekenen.", "Research from 2022 showed that just the sentence let us think step by step strongly raised the score on arithmetic problems. Theoretical work shows why: with intermediate steps a transformer can solve problems that it cannot work out within one pass through its layers without them."]
    },
    {
      kop: ["Een kladblok in het venster", "A scratchpad in the window"],
      tekst: ["Het opgeschreven denkwerk werkt als kladblok. Het model kan een eerdere stap nalezen, ontdekken dat er een fout in zit en het opnieuw proberen. Zonder kladblok moet alles in één keer, en kan het eerder gekozen woorden niet meer terugnemen. Vergelijk het met een brief schrijven met een pen die je niet kunt uitgummen. Met een kladversie ernaast maakt dat niets uit: je vergist je op het klad, en schrijft het daarna netjes over.", "The written-down thinking works as a scratchpad. The model can read back an earlier step, discover that there is a mistake in it and try again. Without a scratchpad everything has to happen in one go, and it cannot take back words it chose earlier. Compare it with writing a letter with a pen you cannot rub out. With a rough draft next to it that hardly matters: you make your mistakes in the draft, and then copy it out neatly."],
      bouwer: ["Een model kiest woordstukje voor woordstukje en kan niets terugnemen. Met een kladblok vooraf maakt dat minder uit: fouten in het kladblok mogen, zolang het eindantwoord erachter klopt.", "A model chooses token by token and cannot take anything back. With a scratchpad first that matters less: mistakes in the scratchpad are allowed, as long as the final answer after it is right."],
      maker: ["Het kladblok is gewone uitvoer tussen een speciaal begin- en eindteken. De app laat het niet of alleen samengevat zien; het eindantwoord staat erachter. Bij een volgende vraag laten veel apps het oude kladblok weg uit het gesprek, om ruimte in het venster te sparen.", "The scratchpad is ordinary output between a special start and end token. The app shows it not at all or only summarised; the final answer comes after it. At a next question many apps leave the old scratchpad out of the conversation, to save room in the window."]
    },
    {
      kop: ["Voordoen hoe je denkt", "Showing how you think"],
      tekst: ["Je kunt een model ook voordoen hoe je denkt. Geef twee voorbeelden van een som met de tussenstappen erbij, en het model doet bij een nieuwe som hetzelfde. Het leert er niets bij, maar volgt het patroon dat in het bericht staat. Zo leer je iemand ook een kaartspel: niet met alle regels, maar door één potje open te spelen. De volgende keer dat je een gesprek begint, moet je de voorbeelden dus weer meegeven.", "You can also show a model how you think. Give two examples of a sum with the intermediate steps included, and the model does the same with a new sum. It learns nothing new, but follows the pattern that is in the message. That is also how you teach someone a card game: not with all the rules, but by playing one round with open cards. So the next time you start a conversation, you have to give the examples again."],
      bouwer: ["Dat heet leren uit voorbeelden in de vraag (few-shot). De gewichten veranderen niet: het patroon zit alleen in het bericht. Bij grote modellen werkt dat veel beter dan bij kleine.", "That is called learning from examples in the question (few-shot). The weights do not change: the pattern is only in the message. With large models that works much better than with small ones."],
      maker: ["Voorbeelden met een gedachtegang waren de eerste manier om dit gedrag op te roepen. Bij modellen die getraind zijn om zelf na te denken, helpen ze minder en kunnen ze zelfs hinderen, want die hebben een eigen manier van denken geleerd. Daar werkt een duidelijke opdracht met het doel vaak beter.", "Examples with a chain of thought were the first way to call up this behaviour. With models trained to think by themselves they help less and can even get in the way, because those have learned their own way of thinking. There a clear instruction with the goal often works better."]
    },
    {
      kop: ["Niet altijd nodig", "Not always needed"],
      tekst: ["Bij de vraag wat de hoofdstad van Frankrijk is, helpt nadenken niets: het antwoord zit al in het model. Tussenstappen helpen vooral bij sommen, puzzels, code en vragen die uit meerdere stappen bestaan. Voor de rest kosten ze alleen tijd. Vraag jezelf dus af of jij er een blaadje bij zou pakken. Zou je dat doen, dan heeft het model er ook iets aan; anders is een kort antwoord prima.", "For the question what the capital of France is, thinking does not help at all: the answer is already in the model. Intermediate steps help mostly with sums, puzzles, code and questions that consist of several steps. For the rest they only cost time. So ask yourself whether you would reach for a piece of paper. If you would, the model benefits too; if not, a short answer is fine."],
      bouwer: ["Uit metingen blijkt dat de winst het grootst is bij wiskunde en logica, en klein bij feitenvragen. Tussenstappen kosten wel altijd extra woordstukjes, dus tijd en geld.", "Measurements show that the gain is largest with maths and logic, and small with factual questions. Intermediate steps do always cost extra tokens, so time and money."],
      maker: ["Een gedachtegang kan ook schaden. Bij taken waar mensen op gevoel beter scoren dan na lang nadenken, zakt de score van modellen soms ook. Meet het dus voor jouw toepassing met een testset, in plaats van het overal aan te zetten.", "A chain of thought can also do harm. With tasks where people score better on instinct than after long thinking, the score of models sometimes drops too. So measure it for your application with a test set, instead of switching it on everywhere."]
    },
    {
      kop: ["Een voorbeeld: een verhaaltjessom", "An example: a word problem"],
      tekst: ["Vraag: Sam koopt 3 dozen met elk 12 eieren en laat er onderweg 5 vallen. Hoeveel heeft Sam er nog? Zonder tussenstappen moet het model het getal meteen raden, en zegt het misschien 36. Met tussenstappen schrijft het eerst: 3 keer 12 is 36. Daarna: 36 min 5 is 31. Dan pas: Sam heeft er nog 31. Elk stapje is klein genoeg om goed te gaan. Zo reken je zelf ook.", "Question: Sam buys 3 boxes of 12 eggs each and drops 5 on the way. How many does Sam have left? Without intermediate steps the model has to guess the number straight away, and may say 36. With intermediate steps it first writes: 3 times 12 is 36. Then: 36 minus 5 is 31. Only then: Sam has 31 left. Each little step is small enough to go right. You do sums that way too."],
      bouwer: ["Zonder tussenstappen moet het model twee bewerkingen in één keer doen. Met tussenstappen staat 36 al in de tekst, en hoeft de volgende stap alleen 36 − 5 uit te rekenen. Het tussenresultaat is voor het model even goed leesbaar als je vraag zelf.", "Without intermediate steps the model has to do two operations in one go. With intermediate steps, 36 is already in the text, and the next step only has to calculate 36 − 5. The intermediate result is just as readable for the model as your question itself."],
      maker: ["Meerstapsproblemen vragen een compositie van bewerkingen die in één forward pass moeilijk te doen is. Chain of thought zet tussenresultaten in de context, zodat latere tokens ze met aandacht kunnen ophalen. Op benchmarks als GSM8K gaf dit bij grote modellen grote winst.", "Multi-step problems require a composition of operations that is hard to do in one forward pass. Chain of thought puts intermediate results in the context, so later tokens can fetch them with attention. On benchmarks such as GSM8K this gave large gains for large models."]
    }
  ],
  proef: {
    w: "denkenHardop",
    kop: ["Een som in stappen", "A sum in steps"],
    tekst: ["Zet de gedachtegang voor 23 × 17 in de goede volgorde.", "Put the chain of thought for 23 × 17 in the right order."],
    opdracht: ["Zet alle vijf op hun plek.", "Put all five in place."]
  },
  vragen: [
    {
      q: ["Waarom helpt het als een model eerst tussenstappen opschrijft?", "Why does it help when a model first writes down intermediate steps?"],
      opts: [
        ["Het krijgt meer rekenwerk en kan terugkijken naar wat het opschreef", "It gets more computation and can look back at what it wrote"],
        ["Het model schrijft de som voorgoed in zijn gewichten erbij", "The model writes the sum into its weights for good"],
        ["Het model rekent daarna veel sneller per woordstukje", "The model then computes much faster per token"],
        ["Tussenstappen maken het eindantwoord vanzelf korter", "Intermediate steps make the final answer shorter by themselves"]
      ],
      a: 0,
      why: ["Elk woordstukje is een beurt rekenwerk, en het kladblok blijft leesbaar.", "Every token is a round of computation, and the scratchpad stays readable."]
    },
    {
      q: ["Bij welke vraag helpt nadenken het minst?", "With which question does thinking help least?"],
      opts: [
        ["Een feit dat het model al kent, zoals een hoofdstad", "A fact the model already knows, like a capital"],
        ["Een som die uit drie of vier stappen bestaat", "A sum that consists of three or four steps"],
        ["Een logische puzzel over vier mensen en hun huizen", "A logic puzzle about four people and their houses"],
        ["Een fout zoeken in een lang stuk code", "Finding a bug in a long piece of code"]
      ],
      a: 0,
      why: ["Een bekend feit vraagt geen tussenstappen.", "A known fact needs no intermediate steps."]
    },
    {
      q: ["Hoeveel rekenwerk doet een model per woordstukje?", "How much computation does a model do per token?"],
      opts: [
        ["Ongeveer evenveel, of de vraag nu makkelijk of moeilijk is", "About the same, whether the question is easy or hard"],
        ["Vanzelf veel meer zodra de vraag moeilijk wordt", "Automatically much more as soon as the question gets hard"],
        ["Bijna niets, want het zoekt het antwoord gewoon op", "Almost none, because it simply looks the answer up"],
        ["Alleen rekenwerk bij het allereerste woordstukje", "Only computation for the very first token"]
      ],
      a: 0,
      why: ["De tekst gaat steeds één keer door alle lagen.", "The text goes through all layers once each time."]
    }
  ],
  kern: [
    ["Een taalmodel rekent voor elk woordstukje ongeveer even lang.", "A language model computes about equally long for every token."],
    ["Tussenstappen geven meer rekenwerk en een kladblok om terug te lezen.", "Intermediate steps give more computation and a scratchpad to read back."],
    ["Nadenken helpt bij sommen, code en puzzels, nauwelijks bij bekende feiten.", "Thinking helps with sums, code and puzzles, hardly with known facts."]
  ]
});
