import { les } from '../../les.ts';

export default les({
  slug: "verhaal-ai-binnen-een-berg-getallen",
  titel: ["Een model is een berg getallen", "A model is a mountain of numbers"],
  doel: ["Ontdek wat er echt in een AI-model zit: geen regels en geen zinnen, maar heel veel getallen die samen rekenen.", "Discover what is really inside an AI model: no rules and no sentences, but a great many numbers that calculate together."],
  leer: ["Een model is een bestand vol getallen. Bij het leren schuiven die getallen net zo lang tot de uitkomsten kloppen; wat het model weet, zit verspreid over al die getallen.", "A model is a file full of numbers. During learning those numbers shift until the results are right; what the model knows is spread over all those numbers."],
  kaarten: [
    {
      kop: ["Open het bestand", "Open the file"],
      tekst: ["Download je een AI-model, dan krijg je één groot bestand. Open je het, dan zie je geen zinnen, geen regels en geen woordenboek. Je ziet alleen getallen, miljoenen of zelfs miljarden achter elkaar, zoals 0,013 en -1,27. Toch kan dat bestand een vraag beantwoorden of een foto herkennen. Een klein programma leest die getallen en doet er steeds dezelfde sommen mee. Zonder dat programma is het bestand net zo stil als een piano zonder iemand erachter.", "If you download an AI model, you get one big file. If you open it, you see no sentences, no rules and no dictionary. You only see numbers, millions or even billions in a row, like 0.013 and -1.27. Yet that file can answer a question or recognise a photo. A small program reads those numbers and keeps doing the same sums with them. Without that program the file is as silent as a piano with nobody at it."],
      bouwer: ["De getallen in een model heten gewichten of parameters. Ze staan in grote tabellen, één tabel per laag van het netwerk. Een programma leest het bestand in en rekent met die tabellen.", "The numbers in a model are called weights or parameters. They sit in large tables, one table per layer of the network. A program reads the file and calculates with those tables."],
      maker: ["Een modelbestand bevat tensoren: tabellen met getallen in een vaste vorm, met namen per laag. Vaak is elk getal 16 bits, of minder als het model kleiner is gemaakt. Een model met 8 miljard parameters is zo ruim 16 gigabyte.", "A model file contains tensors: tables of numbers in a fixed shape, with names per layer. Each number is often 16 bits, or smaller if the model has been shrunk. A model with 8 billion parameters is then just over 16 gigabytes."]
    },
    {
      kop: ["Wat één getal doet", "What one number does"],
      tekst: ["Elk getal zegt hoe zwaar iets meetelt. Stel dat een model punten telt om te bepalen of er een kat op een foto staat. Snorharen hebben het getal 2: ziet het model die, dan komen er 2 punten bij. De kleur van de muur heeft het getal 0 en verandert niets. Een slurf heeft een negatief getal, −3: dan gaan er 3 punten af, want een dier met een slurf is geen kat. Hoe meer punten er overblijven, hoe waarschijnlijker het een kat is. Een echt model telt zo heel veel kleine aanwijzingen op, laag na laag.", "Each number says how heavily something counts. Suppose a model counts points to decide whether there is a cat in a photo. Whiskers have the number 2: if the model sees them, 2 points are added. The colour of the wall has the number 0 and changes nothing. A trunk has a negative number, −3: then 3 points are taken off, because an animal with a trunk is not a cat. The more points are left, the more likely it is a cat. A real model adds up a great many small clues this way, layer after layer."],
      bouwer: ["Een neuron vermenigvuldigt elke invoer met zijn gewicht en telt alles op. Een laag doet dat voor veel neuronen tegelijk. De uitkomst van de ene laag is de invoer van de volgende.", "A neuron multiplies each input by its weight and adds everything up. A layer does that for many neurons at once. The output of one layer is the input of the next."],
      maker: ["Wiskundig is een laag een matrixvermenigvuldiging met daarna een niet-lineaire functie. Een model met tientallen lagen doet dat tientallen keren achter elkaar, voor elk stukje tekst of elk stukje beeld.", "Mathematically a layer is a matrix multiplication followed by a non-linear function. A model with dozens of layers does that dozens of times in a row, for every piece of text or every piece of image."]
    },
    {
      kop: ["Hoe de getallen erin komen", "How the numbers get in"],
      tekst: ["Niemand typt die getallen in. Ze beginnen als toeval. Dan krijgt het model voorbeelden: een plaatje met het goede antwoord, of een zin waarvan het het volgende woord moet raden. Zit het ernaast, dan schuiven alle getallen een heel klein beetje de goede kant op. Dat gebeurt miljarden keren. Wat overblijft, zijn getallen die meestal kloppen.", "Nobody types those numbers in. They start out random. Then the model gets examples: a picture with the right answer, or a sentence where it has to guess the next word. If it is wrong, all the numbers shift a tiny bit in the right direction. That happens billions of times. What remains are numbers that are usually right."],
      bouwer: ["Dat schuiven heet trainen. Een verliesfunctie meet hoe ver het model ernaast zat, en terugrekenen bepaalt per gewicht welke kant het op moet. Na de training liggen de gewichten vast.", "That shifting is called training. A loss function measures how far off the model was, and backpropagation works out for each weight which way it should move. After training the weights are fixed."],
      maker: ["Bij elke stap past het model elk gewicht een klein beetje aan, in de richting die het verlies het snelst laat dalen. De grootste taalmodellen zien zo tientallen biljoenen stukjes tekst, op duizenden videokaarten tegelijk.", "With every step the model adjusts each weight a little, in the direction that lowers the loss fastest. The largest language models see tens of trillions of pieces of text this way, on thousands of graphics cards at once."]
    },
    {
      kop: ["Waarom je het niet kunt lezen", "Why you cannot read it"],
      tekst: ["Weet een model dat Parijs in Frankrijk ligt, dan staat dat nergens als zin. Het zit verspreid over heel veel getallen, die tegelijk ook bij duizend andere dingen helpen. Daarom kun je een model niet openslaan om te zien wat het weet. Onderzoekers bouwen speciale gereedschappen om toch een beetje naar binnen te kijken. Bij jou zit ‘fietsen’ ook niet op één plekje dat je kunt aanwijzen.", "If a model knows that Paris is in France, that is not written anywhere as a sentence. It is spread over a great many numbers, which at the same time help with a thousand other things. That is why you cannot open a model to see what it knows. Researchers build special tools to look inside a little anyway. In you ‘cycling’ is not in one spot you can point to either."],
      bouwer: ["Kennis in een netwerk is verdeeld: één neuron doet mee aan veel begrippen, en één begrip gebruikt veel neuronen. Uitzoeken wat er binnen gebeurt heet interpreteerbaarheid.", "Knowledge in a network is distributed: one neuron takes part in many concepts, and one concept uses many neurons. Working out what happens inside is called interpretability."],
      maker: ["Met methoden als sparse autoencoders zoeken onderzoekers richtingen in de activaties die bij één begrip horen, zoals de Golden Gate Bridge of een fout in code. Zo kun je soms een begrip aanwijzen en zelfs harder of zachter zetten.", "With methods such as sparse autoencoders, researchers look for directions in the activations that belong to one concept, like the Golden Gate Bridge or a programming bug. That way you can sometimes point to a concept and even turn it up or down."]
    },
    {
      kop: ["Hoe groot is groot?", "How big is big?"],
      tekst: ["De cijferherkenner uit Hoe AI werkt heeft een paar honderd getallen. Een taalmodel uit 2019 had er al anderhalf miljard, een uit 2020 zo’n 175 miljard. De grootste modellen van nu hebben er honderden miljarden of meer. Om die allemaal één keer te gebruiken voor één woord, rekent een computer miljarden sommen. Dat dat in een oogwenk kan, is het echte wonder.", "The digit recogniser from How AI works has a few hundred numbers. A language model from 2019 already had one and a half billion, one from 2020 about 175 billion. The largest models today have hundreds of billions or more. To use all of them once for a single word, a computer does billions of sums. That this is possible in the blink of an eye is the real wonder."],
      bouwer: ["Het aantal getallen heet de grootte van een model, in parameters. GPT-2 (2019) had 1,5 miljard parameters, GPT-3 (2020) 175 miljard. Hoe groter, hoe meer patronen het kan vasthouden, maar ook hoe meer geheugen en stroom het kost.", "The number of numbers is called the size of a model, in parameters. GPT-2 (2019) had 1.5 billion parameters, GPT-3 (2020) 175 billion. The bigger it is, the more patterns it can hold, but also the more memory and electricity it costs."],
      maker: ["Voor elk token kost een model ongeveer twee rekenstappen per parameter: één vermenigvuldiging en één optelling. Een model met 70 miljard parameters doet dus zo’n 140 miljard bewerkingen per woord. Modellen met experts gebruiken per token maar een deel van hun parameters.", "For every token a model costs about two operations per parameter: one multiplication and one addition. A model with 70 billion parameters therefore does about 140 billion operations per word. Models with experts use only part of their parameters per token."]
    }
  ],
  proef: {
    w: "pv-ai-binnen-model",
    kop: ["In het model of eromheen?", "In the model or around it?"],
    tekst: ["Een chatbot is meer dan het model. Zet bij elk stukje of het in het bestand met getallen zit, of in het programma en het gesprek eromheen.", "A chatbot is more than the model. For each piece, choose whether it is in the file of numbers, or in the program and the conversation around it."],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Wat zie je als je een AI-model opent?", "What do you see when you open an AI model?"],
      opts: [
        ["Heel veel getallen achter elkaar", "A great many numbers in a row"],
        ["Een lange lijst met regels", "A long list of rules"],
        ["Alle teksten waarvan het leerde", "All the texts it learned from"],
        ["Een woordenboek met uitleg", "A dictionary with explanations"]
      ],
      a: 0,
      why: ["Een model is een bestand met getallen, de gewichten. Regels en teksten staan er niet als zinnen in.", "A model is a file of numbers, the weights. Rules and texts are not in it as sentences."]
    },
    {
      q: ["Hoe komen de goede getallen in een model?", "How do the right numbers get into a model?"],
      opts: [
        ["Ze schuiven bij elk voorbeeld een beetje bij", "They shift a little with every example"],
        ["Een programmeur typt ze een voor een in", "A programmer types them in one by one"],
        ["Ze worden van internet gekopieerd", "They are copied from the internet"],
        ["Het model krijgt ze van een ander model", "The model gets them from another model"]
      ],
      a: 0,
      why: ["Bij het trainen beginnen de getallen als toeval en schuiven ze na elk foutje de goede kant op.", "During training the numbers start out random and shift the right way after every mistake."]
    },
    {
      q: ["Welke zinnen over de getallen in een model kloppen?", "Which sentences about the numbers in a model are true?"],
      opts: [
        ["Ze schuiven bij het trainen de goede kant op", "They shift the right way during training"],
        ["Eén feit zit verspreid over heel veel getallen", "One fact is spread over a great many numbers"],
        ["Elk getal staat voor precies één woord", "Every number stands for exactly one word"],
        ["Je kunt ze lezen als een lijst met regels", "You can read them as a list of rules"]
      ],
      a: [0, 1],
      why: ["Bij het trainen schuiven de getallen tot de uitkomsten kloppen. Kennis zit daarna verspreid over heel veel getallen, dus je kunt hem niet als regels aflezen.", "During training the numbers shift until the results are right. Knowledge is then spread over a great many numbers, so you cannot read it off as rules."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een AI-model is een bestand vol getallen, de gewichten.", "An AI model is a file full of numbers, the weights."],
    ["Bij het trainen schuiven die getallen na elk voorbeeld een beetje de goede kant op.", "During training those numbers shift a little the right way after every example."],
    ["Wat een model weet, zit verspreid over heel veel getallen; daarom kun je het niet zomaar lezen.", "What a model knows is spread over a great many numbers; that is why you cannot simply read it."]
  ]
});
