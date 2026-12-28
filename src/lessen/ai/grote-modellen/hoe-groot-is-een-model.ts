import { les } from '../../les.ts';

export default les({
  slug: "ai-hoe-groot-is-een-model",
  titel: ["Hoe groot is een model?", "How big is a model?"],
  doel: ["Ontdek hoeveel getallen en sommen er in een groot taalmodel zitten.", "Discover how many numbers and sums there are in a big language model."],
  leer: ["Een groot model is hetzelfde idee als jouw neuron, alleen miljarden keren groter.", "A big model is the same idea as your neuron, only billions of times bigger."],
  kaarten: [
    {
      kop: ["Van drie naar miljarden", "From three to billions"],
      tekst: ["Jouw neuron op het prikbord heeft drie gewichten. Een kleine cijferherkenner heeft er 442. Een groot taalmodel heeft er honderden miljarden. Alle gewichten en drempels samen heten de parameters van een model. Het idee is hetzelfde: getal keer gewicht, optellen, een bocht, en dat heel vaak achter elkaar. Alleen de hoeveelheid maakt het verschil.", "Your neuron on the board has three weights. A small digit recogniser has 442. A big language model has hundreds of billions. All weights and biases together are called the parameters of a model. The idea is the same: number times weight, add up, a bend, and that very many times in a row. Only the amount makes the difference."],
      bouwer: ["De drempels heten in vaktaal biases, en die telt men mee als parameters. Reken de cijferherkenner na: 25 pixels naar 12 neuronen is 300 gewichten, 12 naar 10 is 120, plus 22 drempels. Samen 442. Bij grote taalmodellen laat men die losse drempels vaak zelfs weg.", "The technical name for the thresholds is biases, and they count as parameters. Check the digit recogniser: 25 pixels to 12 neurons is 300 weights, 12 to 10 is 120, plus 22 thresholds. Together 442. Large language models often leave out those separate thresholds altogether."],
      maker: ["Het aantal parameters telt alle gewichten en drempels samen. Een transformer met d getallen per woord heeft per blok ongeveer 12 · d · d parameters; met d = 16.384 en 126 blokken kom je rond 405 miljard.", "The number of parameters counts all weights and biases together. A transformer with d numbers per word has about 12 · d · d parameters per block; with d = 16,384 and 126 blocks you end up around 405 billion."]
    },
    {
      kop: ["Elk woord kost sommen", "Every word costs sums"],
      tekst: ["Voor elk woord dat een model maakt, rekent het met elk gewicht ongeveer één keer: één keer keer, één keer plus. Bij honderden miljarden gewichten zijn dat dus honderden miljarden sommen per woord. Met de hand zou je daar duizenden jaren over doen. Een snelle videokaart doet ze in een fractie van een seconde, omdat hij er duizenden tegelijk uitrekent. Vraag je om een lang antwoord, dan begint dat hele rekenwerk bij elk woord opnieuw.", "For every word a model makes, it calculates with every weight about once: one times, one plus. With hundreds of billions of weights that is hundreds of billions of sums per word. By hand it would take you thousands of years. A fast graphics card does them in a fraction of a second, because it works out thousands at once. If you ask for a long answer, all that calculating starts again with every word."],
      bouwer: ["Eén keer vermenigvuldigen en optellen heet een MAC (multiply-accumulate). Een model met 100 miljard parameters doet er per token dus ongeveer 100 miljard, en in losse sommen zijn dat er 200 miljard. Een antwoord van 500 tokens kost zo ongeveer 100 biljoen sommen.", "One multiplication and one addition together are called a MAC (multiply-accumulate). A model with 100 billion parameters does about 100 billion per token, and in separate sums that is 200 billion. An answer of 500 tokens then costs about 100 trillion sums."],
      maker: ["Vuistregel: vooruit rekenen kost ongeveer 2 · N bewerkingen (FLOP) per token, met N het aantal parameters. Trainen kost ongeveer 6 · N · D, met D het aantal oefentokens. Daarom zijn videokaarten met duizenden rekenkernen nodig.", "Rule of thumb: a forward pass costs about 2 · N operations (FLOP) per token, with N the number of parameters. Training costs about 6 · N · D, with D the number of training tokens. That is why graphics cards with thousands of compute cores are needed."]
    },
    {
      kop: ["Waar laat je al die getallen?", "Where do you keep all those numbers?"],
      tekst: ["Elk gewicht is een getal dat ruimte in het geheugen kost. Bij twee bytes per gewicht past de cijferherkenner in minder dan een kilobyte. Een model van 405 miljard gewichten heeft ruim 800 gigabyte nodig: meer dan tien gewone laptops bij elkaar. Daarom draaien grote modellen in grote rekencentra. Jouw telefoon stuurt de vraag dan alleen door.", "Every weight is a number that takes space in memory. At two bytes per weight the digit recogniser fits in less than a kilobyte. A model of 405 billion weights needs over 800 gigabytes: more than ten ordinary laptops together. That is why big models run in big data centres. Your phone then only passes on the question."],
      bouwer: ["De regel is: aantal parameters × bytes per parameter. Twee bytes heet 16-bits. De cijferherkenner is dan 442 × 2 = 884 bytes, het grote model 405 miljard × 2 = 810 gigabyte. Een videokaart heeft vaak 80 gigabyte, dus alleen al om het model te laden heb je er meer dan tien nodig.", "The rule is: number of parameters × bytes per parameter. Two bytes is called 16-bit. The digit recogniser is then 442 × 2 = 884 bytes, the large model 405 billion × 2 = 810 gigabytes. A graphics card often has 80 gigabytes, so you need more than ten just to load the model."],
      maker: ["Gewichten staan vaak als 16-bits kommagetal (2 bytes). Met kwantiseren naar 8 of 4 bits wordt een model twee tot vier keer kleiner, met een beetje verlies aan kwaliteit. Zo passen kleinere modellen op een telefoon.", "Weights are often stored as a 16-bit floating point number (2 bytes). By quantising to 8 or 4 bits a model becomes two to four times smaller, with a little loss of quality. That is how smaller models fit on a phone."]
    },
    {
      kop: ["Reken het na: past het op je computer?", "Work it out: does it fit on your computer?"],
      tekst: ["Een model van 8 miljard gewichten, met 2 bytes per gewicht, kost 16 gigabyte. Dat past op een snelle videokaart voor thuis. Met 1 byte per gewicht is het 8 gigabyte, met een halve byte 4 gigabyte: dan past het zelfs op een goede telefoon. Het model wordt daarbij wel een beetje minder precies. Het is als een foto in een kleiner bestand: je ziet het verschil pas als je heel goed kijkt.", "A model of 8 billion weights, at 2 bytes per weight, takes 16 gigabytes. That fits on a fast graphics card at home. At 1 byte per weight it is 8 gigabytes, at half a byte 4 gigabytes: then it even fits on a good phone. The model does become a little less precise. It is like a photo in a smaller file: you only see the difference if you look very closely."],
      bouwer: ["Minder bytes per gewicht heet kwantiseren: je rondt elk gewicht af naar een getal met minder bits. Van 16 naar 8 bits kost meestal bijna geen kwaliteit, naar 4 bits een beetje.", "Fewer bytes per weight is called quantising: you round every weight to a number with fewer bits. From 16 to 8 bits usually costs almost no quality, to 4 bits a little."],
      maker: ["Bij 4 bits deelt men de gewichten in groepjes van bijvoorbeeld 64, met een eigen schaalgetal per groepje, zodat één uitschieter de rest niet bederft. Daarbovenop kost het bewaren van eerdere woorden geheugen, en dat groeit met de lengte van het gesprek.", "At 4 bits the weights are split into groups of, for example, 64, with a scale number per group, so one outlier does not spoil the rest. On top of that, keeping earlier words takes memory, and that grows with the length of the conversation."]
    },
    {
      kop: ["Hoeveel rekenwerk trainen kost", "How much calculation training takes"],
      tekst: ["Bij het trainen rekent een model elk stukje van de trainingstekst vooruit en terug. Een model van 70 miljard gewichten dat leert van 15 biljoen stukjes tekst, doet ongeveer 6 × 70 miljard × 15 biljoen sommen. Dat is een getal met 25 cijfers. Duizenden videokaarten zijn daar weken tot maanden mee bezig. Daarna is het rekenwerk per antwoord maar een piepklein beetje daarvan.", "During training a model calculates every piece of the training text forwards and backwards. A model of 70 billion weights learning from 15 trillion pieces of text does about 6 × 70 billion × 15 trillion sums. That is a number with 25 digits. Thousands of graphics cards are busy with it for weeks to months. After that the work per answer is only a tiny fraction of it."],
      bouwer: ["Per stukje tekst kost vooruit rekenen ongeveer 2 sommen per gewicht en terugrekenen ongeveer 4. Daarom: 6 × gewichten × aantal stukjes tekst. Het model gewoon gebruiken kost maar 2 sommen per gewicht per stukje.", "Per piece of text, the forward pass costs about 2 sums per weight and backpropagation about 4. Hence: 6 × weights × number of pieces of text. Simply using the model costs only 2 sums per weight per piece."],
      maker: ["Volgens schaalregels uit 2022 haal je met een vast rekenbudget het meeste uit ongeveer 20 stukjes tekst per gewicht. Nu traint men kleinere modellen vaak veel langer dan dat, omdat ze daarna goedkoper zijn in gebruik.", "According to scaling rules from 2022, with a fixed compute budget you get the most out of about 20 pieces of text per weight. Now smaller models are often trained much longer than that, because they are cheaper to use afterwards."]
    },
    {
      kop: ["Hoe snel modellen groeiden", "How fast models grew"],
      tekst: ["In 2019 vonden mensen een taalmodel van 1,5 miljard gewichten al enorm. Een jaar later kwam er een met 175 miljard, meer dan honderd keer zo groot. In 2024 verscheen een open model met 405 miljard gewichten, dat iedereen kon downloaden. Tegelijk worden kleine modellen steeds beter: een model van 8 miljard doet nu wat vroeger honderd miljard vroeg.", "In 2019 people thought a language model of 1.5 billion weights was huge. A year later one appeared with 175 billion, more than a hundred times as large. In 2024 an open model with 405 billion weights appeared, which anyone could download. At the same time small models keep getting better: a model of 8 billion now does what used to take a hundred billion."],
      bouwer: ["In 2019 had GPT-2 1,5 miljard parameters, in 2020 had GPT-3 er 175 miljard en in 2024 had het open model Llama er 405 miljard. Kleine modellen halen hun achterstand in doordat ze van veel meer en betere tekst leren, en van grotere modellen.", "GPT-2 had 1.5 billion parameters in 2019, GPT-3 175 billion in 2020, the open model Llama 405 billion in 2024. Small models catch up because they learn from much more and better text, and from larger models."],
      maker: ["Van 1,5 × 10⁹ (GPT-2) naar 1,75 × 10¹¹ (GPT-3) naar 4,05 × 10¹¹ (Llama 3.1 405B). Van veel gesloten modellen is het aantal niet bekend. Overtraining op meer tokens en distillatie maken modellen van 7 tot 8 miljard concurrerend met oudere modellen van 70 miljard of meer.", "From 1.5 × 10⁹ (GPT-2) to 1.75 × 10¹¹ (GPT-3) to 4.05 × 10¹¹ (Llama 3.1 405B). For many closed models the number is not known. Overtraining on more tokens and distillation make models of 7 to 8 billion competitive with older models of 70 billion or more."]
    },
    {
      kop: ["Niet alle gewichten tegelijk", "Not all weights at once"],
      tekst: ["Sommige grote modellen gebruiken voor elk woord maar een deel van hun gewichten. Ze hebben bijvoorbeeld acht gewone lagen naast elkaar, de experts. Een klein stukje van het netwerk kiest per woord de twee experts die het best passen. Zo’n model heeft veel kennis aan boord, maar rekent per woord veel minder. Het geheugen moet wel alle experts kunnen bevatten.", "Some large models use only part of their weights for each word. They have, for example, eight ordinary layers side by side, the experts. A small piece of the network picks the two experts that fit best for each word. Such a model carries a lot of knowledge, but calculates much less per word. The memory does have to hold all the experts."],
      bouwer: ["Een mengsel van experts heeft per blok meerdere gewone lagen en een kiezer die per woord de beste twee aanwijst. Een bekend model heeft zo 47 miljard gewichten in totaal, maar gebruikt er per woord ongeveer 13 miljard. Het is dus zo snel als een veel kleiner model.", "A mixture of experts has several ordinary layers per block and a chooser that points out the best two for each word. A well-known model has 47 billion weights in total this way, but uses about 13 billion per word. So it is as fast as a much smaller model."],
      maker: ["Mixture of Experts (MoE): een router berekent per token een softmax over E experts en activeert de top-k. Mixtral heeft 46,7 miljard parameters, waarvan 12,9 miljard actief per token. Een extra verliesterm houdt de belasting van de experts in evenwicht.", "Mixture of Experts (MoE): a router computes a softmax over E experts per token and activates the top k. Mixtral has 46.7 billion parameters, of which 12.9 billion are active per token. An extra loss term keeps the load on the experts balanced."]
    }
  ],
  proef: {
    w: "grootte",
    kop: ["Proefje: vergelijk de modellen", "Try it: compare the models"],
    tekst: ["Kies een model en bekijk hoeveel gewichten, hoeveel geheugen en hoeveel sommen per woord het heeft.", "Choose a model and see how many weights, how much memory and how many sums per word it has."],
    opdracht: ["Bekijk alle vier de modellen.", "Look at all four models."]
  },
  vragen: [
    {
      q: ["Wat is het verschil tussen jouw neuron en een groot taalmodel?", "What is the difference between your neuron and a big language model?"],
      opts: [
        ["Vooral de grootte: hetzelfde idee, veel meer gewichten", "Mostly the size: the same idea, many more weights"],
        ["Het taalmodel heeft geen gewichten", "The language model has no weights"],
        ["Het taalmodel denkt als een mens", "The language model thinks like a person"],
        ["Een groot model gebruikt één gewicht voor alle berekeningen", "A large model uses one weight for all its calculations"]
      ],
      a: 0,
      why: ["Getal keer gewicht en optellen, alleen miljarden keren.", "Number times weight and adding up, only billions of times."]
    },
    {
      q: ["Hoeveel sommen kost één woord ongeveer?", "About how many sums does one word cost?"],
      opts: [
        ["Twee per gewicht", "Two per weight"],
        ["Eén voor het hele model", "One for the whole model"],
        ["Precies tien", "Exactly ten"],
        ["Eén per woord in het woordenboek", "One per word in the dictionary"]
      ],
      a: 0,
      why: ["Eén keer keer en één keer plus voor elk gewicht.", "One times and one plus for every weight."]
    },
    {
      q: ["Waarom draaien grote modellen meestal niet op je laptop?", "Why do big models usually not run on your laptop?"],
      opts: [
        ["Ze hebben veel meer geheugen nodig dan een laptop heeft", "They need much more memory than a laptop has"],
        ["Laptops kunnen niet rekenen", "Laptops cannot calculate"],
        ["Het is verboden", "It is forbidden"],
        ["Een groot model gebruikt geen geheugen maar alleen de accu", "A large model uses the battery but no memory"]
      ],
      a: 0,
      why: ["Honderden gigabytes aan gewichten passen er niet in.", "Hundreds of gigabytes of weights do not fit."]
    }
  ],
  kern: [
    ["Een groot model is hetzelfde idee als één neuron, alleen miljarden keren groter.", "A big model is the same idea as one neuron, only billions of times bigger."],
    ["Voor elk woord rekent het met elk gewicht ongeveer één keer.", "For every word it calculates with each weight about once."],
    ["Al die gewichten kosten geheugen: twee bytes per gewicht is al snel honderden gigabytes.", "All those weights take memory: two bytes per weight quickly adds up to hundreds of gigabytes."]
  ]
});
