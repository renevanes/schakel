import { les } from '../../les';

export default les({
  slug: "ai-vak-klein-past-het-in-je-telefoon",
  titel: ["Past het in je telefoon?", "Does it fit in your phone?"],
  doel: ["Reken uit of een model in het geheugen van je telefoon past, en hoe snel het dan schrijft.", "Work out whether a model fits in your phone’s memory, and how fast it then writes."],
  leer: ["Een telefoon deelt zijn geheugen met alle apps, dus voor een model blijft maar een paar gigabyte over. Voor elk woordstukje leest het model alle gewichten één keer uit het geheugen; hoe snel dat gaat, bepaalt hoe snel de tekst verschijnt. Minder bits per gewicht helpt dus dubbel.", "A phone shares its memory with all apps, so only a few gigabytes are left for a model. For every token the model reads all weights from memory once; how fast that goes determines how fast the text appears. Fewer bits per weight therefore helps twice."],
  kaarten: [
    {
      kop: ["Gedeeld geheugen", "Shared memory"],
      tekst: ["Een telefoon met 8 gigabyte geheugen kan geen model van 8 gigabyte draaien. Dat geheugen wordt gedeeld met het besturingssysteem en je andere apps. Voor een model blijft er vaak maar een paar gigabyte over. Neemt een model te veel, dan sluit je telefoon andere apps af, en moet je muziekapp opnieuw beginnen als je ernaar terugkeert. Daarom worden modellen voor telefoons eerst flink kleiner gemaakt.", "A phone with 8 gigabytes of memory cannot run a model of 8 gigabytes. That memory is shared with the operating system and your other apps. Often only a few gigabytes are left for a model. If a model takes too much, your phone closes other apps, and your music app has to start again when you go back to it. That is why models for phones are first made a good deal smaller."],
      bouwer: ["Daarom gebruiken telefoonmodellen 4 bits per gewicht. Een model van 3 miljard gewichten past dan in ongeveer 1,5 gigabyte.", "That is why phone models use 4 bits per weight. A model of 3 billion weights then fits in about 1.5 gigabytes."],
      maker: ["Geheugen is gewichten × bits / 8, plus het geheugen voor het gesprek: de opslag van sleutels en waarden, die meegroeit met de lengte van de tekst. Op een telefoon is die opslag bij lange teksten vaak wat het eerst vol raakt.", "Memory is weights × bits / 8, plus the memory for the conversation: the storage of keys and values, which grows with the length of the text. On a phone that storage is often what fills up first with long texts."]
    },
    {
      kop: ["Het geheugen is de rem", "Memory is the brake"],
      tekst: ["Voor elk woordstukje moet het model al zijn gewichten één keer uit het geheugen lezen. Hoe snel dat lezen gaat, bepaalt hoe snel de tekst verschijnt. Rekenen gaat sneller dan lezen, dus het geheugen is de rem. Je kunt het zien als een kok die razendsnel snijdt, maar elke wortel uit de kelder moet halen. Een snellere kok helpt dan niet; kortere trappen of minder wortels wel.", "For every token the model has to read all its weights from memory once. How fast that reading goes determines how fast the text appears. Computing is faster than reading, so memory is the brake. You can see it as a cook who chops at lightning speed, but has to fetch every carrot from the cellar. A faster cook does not help then; shorter stairs or fewer carrots do."],
      bouwer: ["Die leessnelheid meet je in gigabyte per seconde. Deel je die door de grootte van het model in gigabyte, dan weet je ongeveer hoeveel woordstukjes per seconde eruit komen.", "That reading speed is measured in gigabytes per second. Divide it by the size of the model in gigabytes, and you know roughly how many tokens per second come out."],
      maker: ["Bij 60 gigabyte per seconde en een model van 2 gigabyte is het plafond zo’n 30 tokens per seconde. Minder bits per gewicht helpt daarom dubbel: het past beter én het is sneller. Bij het inlezen van je vraag, veel tokens tegelijk, is juist de rekenkracht de rem.", "At 60 gigabytes per second and a model of 2 gigabytes the ceiling is about 30 tokens per second. Fewer bits per weight therefore helps twice: it fits better and it is faster. When reading in your question, many tokens at once, computing power is the brake instead."]
    },
    {
      kop: ["Zestien waarden per gewicht", "Sixteen values per weight"],
      tekst: ["Een gewicht met 4 bits kan maar zestien verschillende waarden hebben. Toch werkt het goed, omdat elk klein groepje gewichten een eigen schaal krijgt. Zo vallen de zestien waarden precies over het bereik van dat groepje. Bij het ene groepje lopen ze van −0,1 tot 0,1, bij het andere van −2 tot 2. Zo wordt een klein verschil niet weggerond omdat er elders een groot getal staat.", "A weight with 4 bits can only have sixteen different values. Still it works well, because every small group of weights gets its own scale. That way the sixteen values fall exactly over the range of that group. In one group they run from −0.1 to 0.1, in another from −2 to 2. That way a small difference is not rounded away because there is a large number elsewhere."],
      bouwer: ["Zo’n groepje is bijvoorbeeld 32 gewichten. Per groepje bewaar je één extra getal: de schaal. Dat kost een klein beetje ruimte, maar maakt de afronding veel nauwkeuriger.", "Such a group is, for example, 32 weights. Per group you store one extra number: the scale. That costs a little space, but makes the rounding much more accurate."],
      maker: ["Na het trainen kwantiseren werkt goed tot ongeveer 4 bits; daaronder zakt de kwaliteit snel, tenzij het model tijdens het trainen al aan weinig bits gewend raakt. Enkele uitschieters met grote waarden bewaart men soms apart in hogere precisie.", "Quantising after training works well down to about 4 bits; below that quality drops fast, unless the model already gets used to few bits during training. A few outliers with large values are sometimes stored separately in higher precision."]
    },
    {
      kop: ["Een kleine leerling", "A small student"],
      tekst: ["Een klein model leert beter als een groot model les geeft. Het grote model maakt duizenden voorbeelden en antwoorden, en het kleine model leert die na te doen. Zo krijgt het kleine model een deel van de kennis van het grote mee. Alles past er niet in: een zeldzaam feit onthoudt het kleine model vaak niet. Voor schrijven en samenvatten maakt dat weinig uit, voor een quiz des te meer.", "A small model learns better when a large model teaches. The large model makes thousands of examples and answers, and the small model learns to imitate them. That way the small model gets part of the large one’s knowledge. Not everything fits: the small model often does not remember a rare fact. For writing and summarising that matters little, for a quiz all the more."],
      bouwer: ["Dat heet distillatie. De leerling leert niet alleen het goede antwoord, maar ook hoe zeker de leraar was over elk ander antwoord. Daar zit extra informatie in.", "That is called distillation. The student learns not only the right answer, but also how sure the teacher was about every other answer. There is extra information in that."],
      maker: ["Bij distillatie leert de leerling de kansverdeling van de leraar, in plaats van alleen het goede token. Veel telefoonmodellen zijn zo gemaakt, soms samen met het weghalen van overbodige delen uit een groter model.", "In distillation the student learns the teacher’s probability distribution, instead of only the right token. Many phone models are made this way, sometimes together with removing unnecessary parts from a larger model."]
    },
    {
      kop: ["Lange teksten op een telefoon", "Long texts on a phone"],
      tekst: ["Hoe langer het gesprek of de tekst, hoe meer geheugen het model nodig heeft om alles bij te houden. Op een telefoon raakt dat snel op. Daarom lezen modellen op je telefoon vaak minder lange teksten tegelijk dan grote modellen in de cloud. Geef je er een heel boek aan, dan valt het begin eraf voordat het bij het eind is. Knip het dus in hoofdstukken, en laat die één voor één samenvatten.", "The longer the conversation or the text, the more memory the model needs to keep track of everything. On a phone that runs out fast. That is why models on your phone often read shorter texts at once than large models in the cloud. If you give it a whole book, the beginning drops off before it reaches the end. So cut it into chapters, and have those summarised one by one."],
      bouwer: ["Het model bewaart voor elk woordstukje een paar rijen getallen, zodat het niet steeds alles opnieuw hoeft uit te rekenen. Die voorraad groeit met elk woord.", "The model keeps a few rows of numbers for every token, so it does not have to work everything out again each time. That supply grows with every word."],
      maker: ["De opslag is 2 × lagen × koppen × maat per kop × tokens × bytes per getal. Trucs als gedeelde sleutelkoppen, een schuivend venster en minder bits voor die opslag houden dat op een telefoon binnen de perken.", "The storage is 2 × layers × heads × size per head × tokens × bytes per number. Tricks like shared key heads, a sliding window and fewer bits for that storage keep it within limits on a phone."]
    },
    {
      kop: ["Reken het na: hoe snel op je telefoon?", "Work it out: how fast on your phone?"],
      tekst: ["Een model van 3 miljard gewichten met 4 bits per gewicht is 1,5 gigabyte. Het geheugen van een telefoon levert zo’n 60 gigabyte per seconde. Voor elk woordstukje moet het hele model één keer langs, dus hooguit 60 ÷ 1,5 = 40 stukjes per seconde. Dat is sneller dan je leest. Een model van 8 miljard haalt er op dezelfde manier maar 15. Dat is al bijna te traag.", "A model of 3 billion weights with 4 bits per weight is 1.5 gigabytes. A phone’s memory delivers about 60 gigabytes per second. For each token the whole model has to pass once, so at most 60 ÷ 1.5 = 40 pieces per second. That is faster than you read. A model of 8 billion manages only 15 in the same way. That is almost too slow."],
      heel: ['bouwer'], bouwer: ["3 miljard × 0,5 byte = 1,5 gigabyte; 60 ÷ 1,5 = 40 stukjes per seconde. 8 miljard × 0,5 = 4 gigabyte; 60 ÷ 4 = 15. Het rekenblok kan veel meer, maar wacht op het geheugen. Daarom maakt kleiner maken een model op een telefoon direct sneller.", "3 billion × 0.5 bytes = 1.5 gigabytes; 60 ÷ 1.5 = 40 pieces per second. 8 billion × 0.5 = 4 gigabytes; 60 ÷ 4 = 15. The calculating block can do much more, but waits for the memory. That is why making a model smaller makes it directly faster on a phone."],
      maker: ["Decode op mobiel is geheugenbandbreedte-gebonden: tokens/s ≤ bandbreedte / modelgrootte. LPDDR5X levert rond 60 tot 75 GB/s gedeeld met de rest van het systeem. Speculatieve decodering en kleinere KV-caches helpen; meer TOPS helpt nauwelijks.", "Decode on mobile is bound by memory bandwidth: tokens/s ≤ bandwidth / model size. LPDDR5X delivers around 60 to 75 GB/s shared with the rest of the system. Speculative decoding and smaller KV caches help; more TOPS hardly helps."]
    }
  ],
  proef: {
    w: "kleinSnel",
    kop: ["Hoe snel schrijft het?", "How fast does it write?"],
    tekst: ["Reken uit hoeveel woordstukjes per seconde een model ongeveer haalt.", "Work out roughly how many tokens per second a model reaches."],
    opdracht: ["Reken vier keer goed.", "Calculate right four times."]
  },
  vragen: [
    {
      q: ["Wat bepaalt vooral hoe snel een taalmodel op je telefoon tekst schrijft?", "What mainly determines how fast a language model on your phone writes text?"],
      opts: [
        ["Hoe snel het geheugen de gewichten kan aanleveren", "How fast the memory can deliver the weights"],
        ["Hoeveel apps er op je startscherm staan", "How many apps are on your home screen"],
        ["Hoe fel je scherm staat", "How bright your screen is"],
        ["Hoe lang je vraag op het scherm staat", "How long your question stays on the screen"]
      ],
      a: 0,
      why: ["Elk woordstukje leest alle gewichten één keer.", "Every token reads all weights once."]
    },
    {
      q: ["Hoeveel geheugen kosten 3 miljard gewichten met 4 bits per gewicht?", "How much memory do 3 billion weights with 4 bits per weight cost?"],
      opts: [
        ["Ongeveer 1,5 gigabyte", "About 1.5 gigabytes"],
        ["Ongeveer 12 gigabyte", "About 12 gigabytes"],
        ["Ongeveer 3 gigabyte", "About 3 gigabytes"],
        ["Ongeveer 6 gigabyte", "About 6 gigabytes"]
      ],
      a: 0,
      why: ["3 miljard × 4 / 8 = 1,5 miljard bytes.", "3 billion × 4 / 8 = 1.5 billion bytes."]
    },
    {
      q: ["Waarom helpen minder bits per gewicht op een telefoon dubbel? Kies er twee.", "Why do fewer bits per weight help twice on a phone? Choose two."],
      opts: [
        ["Het model past beter in het geheugen", "The model fits better in memory"],
        ["Er hoeft per woordstukje minder gelezen te worden", "Less has to be read per token"],
        ["Het model leert er nieuwe feiten door", "The model learns new facts from it"],
        ["Het scherm gebruikt dan minder stroom", "The screen then uses less power"]
      ],
      a: [0, 1],
      why: ["Kleiner is zowel passen als sneller lezen.", "Smaller means both fitting and reading faster."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een model deelt het geheugen met het systeem en je apps.", "A model shares the memory with the system and your apps."],
    ["De snelheid van het geheugen bepaalt hoe snel de tekst komt.", "The speed of the memory decides how fast the text comes."],
    ["Minder bits en een grote leraar maken een klein model goed.", "Fewer bits and a large teacher make a small model good."]
  ]
});
