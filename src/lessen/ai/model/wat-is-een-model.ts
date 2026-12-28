import { les } from '../../les.ts';

export default les({
  slug: "ai-wat-is-een-model",
  titel: ["Wat is een model?", "What is a model?"],
  doel: ["Ontdek wat er echt in een AI-model zit: een rekenregel met getallen, die je zelf kunt narekenen.", "Find out what is really inside an AI model: a rule for calculating with numbers in it, which you can work out yourself."],
  leer: ["Een model is een rekenregel met getallen erin. Trainen kiest de getallen, gebruiken rekent ermee.", "A model is a rule for calculating with numbers in it. Training picks the numbers, using it calculates with them."],
  kaarten: [
    {
      kop: ["Een woord dat je vaak hoort", "A word you hear a lot"],
      tekst: ["Bij AI hoor je steeds het woord model: een nieuw taalmodel, het model is getraind, download het model. Een model is geen robot en geen poppetje in de computer. Het is een rekenregel met getallen erin. Er gaat iets in, de regel rekent met de getallen, en er komt een antwoord uit. Een weerbericht komt ook uit een model: metingen van nu erin, de verwachting voor morgen eruit.", "With AI you keep hearing the word model: a new language model, the model has been trained, download the model. A model is not a robot or a little person inside the computer. It is a rule for calculating, with numbers in it. Something goes in, the rule calculates with the numbers, and an answer comes out. A weather forecast comes from a model too: today’s measurements go in, the outlook for tomorrow comes out."],
      bouwer: ["Een model is een rekenregel met getallen. De getallen heten parameters. Wat erin gaat heet de invoer, wat eruit komt de uitvoer. Het model zelf denkt niet na: het rekent alleen.", "A model is a rule for calculating with numbers. The numbers are called parameters. What goes in is the input, what comes out is the output. The model itself does not think: it only calculates."],
      maker: ["Een model is een functie f(x; θ): invoer x, parameters θ, uitvoer y. De vorm van f (de architectuur) kiezen mensen. De waarden van θ worden geleerd uit data. Een model gebruiken heet inferentie.", "A model is a function f(x; θ): input x, parameters θ, output y. People choose the shape of f (the architecture). The values of θ are learned from data. Using a model is called inference."]
    },
    {
      kop: ["Een voorbeeld: gaan we fietsen?", "An example: shall we cycle?"],
      tekst: ["Stel, je wilt voorspellen of je vandaag gaat fietsen. Je let op drie dingen: schijnt de zon, is het warm en regent het? Een eenvoudig model geeft elk ding punten. Zon telt 2 punten, warm telt 1 punt en regen telt min 3 punten. Komt het totaal op 2 of hoger, dan zegt het model: ja, fietsen. Jij doet zoiets in je hoofd, als je uit het raam kijkt en je jas pakt of niet.", "Say you want to predict whether you will cycle today. You look at three things: is the sun shining, is it warm and is it raining? A simple model gives each thing points. Sun counts 2 points, warm counts 1 point and rain counts minus 3 points. If the total is 2 or more, the model says: yes, cycle. You do something like this in your head, when you look out of the window and take your coat or not."],
      bouwer: ["Het fietsmodel heeft drie ingangen: zon, warm en regen, elk 1 (ja) of 0 (nee). Elke ingang heeft een gewicht: 2, 1 en −3. De grens heet de drempel en is 2. Dit model heeft dus vier parameters.", "The cycling model has three inputs: sun, warm and rain, each 1 (yes) or 0 (no). Each input has a weight: 2, 1 and −3. The limit is called the threshold and is 2. So this model has four parameters."],
      maker: ["Het fietsmodel is y = [2·zon + 1·warm − 3·regen ≥ 2]. Dit is een lineair model met een drempel, ook wel een perceptron. De invoer is een vector van drie bits; de parameters zijn het gewicht per bit en de drempel.", "The cycling model is y = [2·sun + 1·warm − 3·rain ≥ 2]. This is a linear model with a threshold, also called a perceptron. The input is a vector of three bits; the parameters are a weight per bit and the threshold."]
    },
    {
      kop: ["Reken het na", "Work it out"],
      tekst: ["Vandaag schijnt de zon, het is warm en het regent niet. Dat geeft 2 + 1 + 0 = 3 punten. Dat is meer dan 2, dus het model zegt ja. Morgen is het warm, maar het regent. Dat geeft 0 + 1 − 3 = −2 punten. Dat is minder dan 2, dus het model zegt nee. Meer zit er niet in: vier getallen en de regel optellen en vergelijken. Je kunt het op je vingers narekenen.", "Today the sun is shining, it is warm and it is not raining. That gives 2 + 1 + 0 = 3 points. That is more than 2, so the model says yes. Tomorrow it is warm, but it is raining. That gives 0 + 1 − 3 = −2 points. That is less than 2, so the model says no. That is all there is: four numbers and the rule add up and compare. You can check it on your fingers."],
      bouwer: ["Invoer vandaag: 1, 1, 0. Som: 1 × 2 + 1 × 1 + 0 × −3 = 3. Dat is minstens de drempel 2, dus de uitvoer is ja. Invoer morgen: 0, 1, 1. Som: 0 + 1 − 3 = −2, onder de drempel, dus nee.", "Input today: 1, 1, 0. Sum: 1 × 2 + 1 × 1 + 0 × −3 = 3. That is at least the threshold 2, so the output is yes. Input tomorrow: 0, 1, 1. Sum: 0 + 1 − 3 = −2, below the threshold, so no."],
      maker: ["Voor x = (1, 1, 0) is w·x = 3 ≥ 2, dus y = 1. Voor x = (0, 1, 1) is w·x = −2 < 2, dus y = 0. Bij acht mogelijke invoeren kun je de hele tabel uitschrijven; bij een foto van een miljoen pixels kan dat niet meer.", "For x = (1, 1, 0), w·x = 3 ≥ 2, so y = 1. For x = (0, 1, 1), w·x = −2 < 2, so y = 0. With eight possible inputs you can write out the whole table; with a photo of a million pixels that is no longer possible."]
    },
    {
      kop: ["Trainen kiest de getallen", "Training picks the numbers"],
      tekst: ["Wie bedenkt die getallen 2, 1, −3 en 2? Bij AI doet niemand dat met de hand. Je geeft het model voorbeelden: dagen waarop je wel fietste en dagen waarop je niet fietste. Bij het trainen past het model zijn getallen steeds een klein beetje aan, tot zijn antwoorden bij de voorbeelden passen. Na het trainen liggen de getallen vast. Vanaf dan gebruik je het.", "Who thinks up the numbers 2, 1, −3 and 2? With AI nobody does that by hand. You give the model examples: days when you did cycle and days when you did not. During training the model changes its numbers a tiny bit at a time, until its answers fit the examples. After training the numbers are fixed. From then on you use it."],
      bouwer: ["Trainen betekent: de parameters zoeken die bij de voorbeelden passen. Elk voorbeeld heeft een invoer en het goede antwoord (het label). Na het trainen gebruik je het model met vaste parameters. Een vraag stellen verandert ze niet.", "Training means: finding the parameters that fit the examples. Each example has an input and the right answer (the label). After training you use the model with fixed parameters. Asking it something does not change them."],
      maker: ["Training zoekt θ die de fout over de trainingsset klein maakt. Daarna worden de gewichten bevroren en gebruikt voor inferentie. Wil je het model iets nieuws leren, dan train je opnieuw of verder (fine-tuning) en krijg je nieuwe gewichten.", "Training searches for θ that makes the error over the training set small. Then the weights are frozen and used for inference. If you want to teach the model something new, you train again or further (fine-tuning) and get new weights."]
    },
    {
      kop: ["Een groot model is hetzelfde, maar groter", "A big model is the same, only bigger"],
      tekst: ["Een chatbot werkt met hetzelfde idee. Alleen heeft hij geen vier getallen, maar miljarden, en een rekenregel met veel meer stappen. Al die getallen staan samen in een groot bestand. Een model downloaden betekent dat bestand ophalen. Een nieuwe versie van een model is een nieuwe verzameling getallen, vaak met een verbeterde rekenregel. De moeite zit in de grootte.", "A chatbot works with the same idea. Only it has not four numbers but billions, and a rule with many more steps. All those numbers sit together in one big file. Downloading a model means fetching that file. A new version of a model is a new set of numbers, often with an improved rule. The difficulty is in the size."],
      bouwer: ["Een groot taalmodel heeft miljarden parameters. Elke parameter is een getal van 1 tot 4 bytes. Een model met 7 miljard parameters is dus een bestand van ongeveer 7 tot 28 gigabyte. De rekenregel is de opbouw van het netwerk: hoeveel lagen en hoe ze verbonden zijn.", "A large language model has billions of parameters. Each parameter is a number of 1 to 4 bytes. So a model with 7 billion parameters is a file of about 7 to 28 gigabytes. The rule is the build of the network: how many layers and how they are connected."],
      maker: ["Een modelbestand bevat de gewichten als tensoren, meestal in 16 bits (2 bytes) of kleiner gemaakt tot 4 of 8 bits (kwantisatie). Daarnaast hoort er een beschrijving van de architectuur bij. Dezelfde gewichten met een andere architectuur geven onzin.", "A model file holds the weights as tensors, usually in 16 bits (2 bytes) or squeezed down to 4 or 8 bits (quantisation). It also comes with a description of the architecture. The same weights with a different architecture give nonsense."]
    },
    {
      kop: ["Het model ziet alleen wat je erin stopt", "The model only sees what you put in"],
      tekst: ["Ons fietsmodel kijkt naar zon, warmte en regen. Maar wat als het hard waait? Daar weet het model niets van, want wind is geen ingang. Het zegt dan gewoon ja, fietsen. Een model kan alleen rekenen met de dingen die je het geeft. Wat ontbreekt, bestaat voor het model niet. Wil je dat wel, dan moet je wind als vierde ding toevoegen en het model opnieuw laten oefenen, met dagen waarop het waaide.", "Our cycling model looks at sun, warmth and rain. But what if it is very windy? The model knows nothing about that, because wind is not an input. It just says yes, cycling. A model can only calculate with the things you give it. What is missing does not exist for the model. If you do want that, you have to add wind as a fourth thing and let the model practise again, with days on which it was windy."],
      bouwer: ["De ingangen van een model heten kenmerken. Bij het fietsmodel kies jij ze. Een vergeten kenmerk, zoals wind of een lekke band, levert fouten op die je met trainen niet oplost.", "The inputs of a model are called features. With the cycling model you choose them. A forgotten feature, such as wind or a flat tyre, gives mistakes that training cannot fix."],
      maker: ["Bij deep learning geef je vaak de ruwe invoer, zoals alle pixels, en leert het netwerk zelf welke kenmerken nuttig zijn. Maar ook dan geldt: wat niet in de data zit, kan het niet leren.", "With deep learning you often give the raw input, such as all pixels, and the network learns by itself which features are useful. But even then: what is not in the data, it cannot learn."]
    },
    {
      kop: ["Hoe groot is groot?", "How big is big?"],
      tekst: ["Het fietsmodel heeft vier getallen. Een model dat cijfers leest heeft er al gauw honderdduizend. Een model dat op je telefoon foto’s sorteert, een paar miljoen. Een groot taalmodel honderden miljarden. Wie al die getallen op papier zou zetten, een per regel, vult een stapel boeken hoger dan een berg. Toch doet elk van die getallen precies hetzelfde simpele werk: ergens mee vermenigvuldigen.", "The cycling model has four numbers. A model that reads digits soon has a hundred thousand. A model that sorts photos on your phone, a few million. A big language model hundreds of billions. If you wrote all those numbers on paper, one per line, you would fill a pile of books higher than a mountain. Yet each of those numbers does exactly the same simple job: multiplying something."],
      bouwer: ["Een gewicht in 16 bits is 2 bytes. Een model van 70 miljard gewichten is dus 140 gigabyte. Dat past niet in het werkgeheugen van een gewone laptop, en daarom draaien zulke modellen in een datacenter.", "A weight in 16 bits is 2 bytes. A model of 70 billion weights is therefore 140 gigabytes. That does not fit in the working memory of an ordinary laptop, and that is why such models run in a data centre."],
      maker: ["Met 4 bits per gewicht wordt datzelfde model 35 gigabyte, klein genoeg voor een flinke werkcomputer. De prijs is een iets lagere kwaliteit. Naast de gewichten kost ook het bijhouden van een lang gesprek geheugen.", "With 4 bits per weight the same model becomes 35 gigabytes, small enough for a powerful workstation. The price is slightly lower quality. Besides the weights, keeping track of a long conversation also costs memory."]
    },
    {
      kop: ["Hetzelfde antwoord, of niet?", "The same answer, or not?"],
      tekst: ["Geef het fietsmodel twee keer dezelfde dag, en het zegt twee keer hetzelfde. Een rekenregel met vaste getallen doet dat altijd. Een chatbot geeft op dezelfde vraag toch soms een ander antwoord. Dat komt niet doordat het model verandert, maar doordat er bij het kiezen van elk woord een beetje toeval meedoet. Zet je dat toeval uit, dan krijg je steeds dezelfde tekst.", "Give the cycling model the same day twice, and it says the same thing twice. A calculation rule with fixed numbers always does that. A chatbot still sometimes gives a different answer to the same question. That is not because the model changes, but because a bit of chance plays a part in choosing each word. Switch that chance off, and you get the same text every time."],
      bouwer: ["Een taalmodel rekent voor elk mogelijk volgend woord een kans uit. Daarna trekt het er een, zoals bij een dobbelsteen met ongelijke kanten. Hoe dat werkt, zie je in het hoofdstuk over taalmodellen.", "A language model calculates a probability for every possible next word. Then it draws one, like a die with unequal sides. How that works, you see in the chapter about language models."],
      maker: ["De uitvoer van het netwerk zelf ligt vast voor dezelfde invoer, op kleine afrondingsverschillen tussen chips na. Het toeval zit in het trekken daarna. Zet je dat uit, dan krijg je steeds het woord met de hoogste kans.", "The output of the network itself is fixed for the same input, apart from small rounding differences between chips. The chance is in the sampling afterwards. Switch that off, and you always get the word with the highest probability."]
    }
  ],
  proef: {
    w: "model",
    kop: ["Proefje: reken met het fietsmodel", "Try it: calculate with the cycling model"],
    tekst: ["De getallen van het model liggen vast: zon 2, warm 1, regen −3, grens 2. Zet zon, warm en regen aan of uit en kijk hoe het model rekent.", "The numbers of the model are fixed: sun 2, warm 1, rain −3, limit 2. Switch sun, warm and rain on or off and watch how the model calculates."],
    opdracht: ["Zoek een dag waarop de zon schijnt, maar het model toch nee zegt.", "Find a day when the sun shines, but the model still says no."]
  },
  vragen: [
    {
      q: ["Wat is een AI-model?", "What is an AI model?"],
      opts: [
        ["Een rekenregel met getallen erin", "A rule for calculating with numbers in it"],
        ["Een robot die zelf nadenkt", "A robot that thinks for itself"],
        ["Een lijst met alle goede antwoorden", "A list of all the right answers"],
        ["Een mens die de computer op afstand bestuurt", "A person who controls the computer from afar"]
      ],
      a: 0,
      why: ["Een model rekent met getallen. Er zit geen lijst met antwoorden in en niemand die meedenkt.", "A model calculates with numbers. There is no list of answers inside and nobody thinking along."]
    },
    {
      q: ["Zon 2, warm 1, regen −3, grens 2. Het is warm en het regent. Wat zegt het model?", "Sun 2, warm 1, rain −3, limit 2. It is warm and raining. What does the model say?"],
      opts: [
        ["Nee, want 1 − 3 = −2", "No, because 1 − 3 = −2"],
        ["Ja, want 1 + 3 = 4", "Yes, because 1 + 3 = 4"],
        ["Ja, want warm is genoeg", "Yes, because warm is enough"],
        ["Nee, want zonder zon zegt het altijd nee", "No, because without sun it always says no"]
      ],
      a: 0,
      why: ["Regen telt min 3. Samen met warm wordt het −2, en dat is onder de grens.", "Rain counts minus 3. Together with warm that makes −2, which is below the limit."]
    },
    {
      q: ["Wat verandert er bij het trainen?", "What changes during training?"],
      opts: [
        ["De getallen in het model", "The numbers in the model"],
        ["Het weer van vandaag", "Today’s weather"],
        ["De vraag die je stelt", "The question you ask"],
        ["Het aantal ingangen van het model", "The number of inputs of the model"]
      ],
      a: 0,
      why: ["Trainen zoekt getallen die bij de voorbeelden passen. De rekenregel blijft gelijk.", "Training looks for numbers that fit the examples. The rule stays the same."]
    },
    {
      q: ["Wat haal je op als je een model downloadt?", "What do you fetch when you download a model?"],
      opts: [
        ["Een bestand met heel veel getallen", "A file with very many numbers"],
        ["Alle teksten waarmee het leerde", "All the texts it learned from"],
        ["Een kleine computer om aan te sluiten", "A small computer to plug in"],
        ["Een lijst met vragen en hun antwoorden", "A list of questions and their answers"]
      ],
      a: 0,
      why: ["Een model is zijn getallen. De voorbeelden van het trainen zitten er niet als tekst in.", "A model is its numbers. The training examples are not stored in it as text."]
    }
  ],
  kern: [
    ["Een model is een rekenregel met getallen erin.", "A model is a calculation rule with numbers in it."],
    ["Trainen kiest de getallen; gebruiken rekent ermee.", "Training picks the numbers; using it calculates with them."],
    ["Een groot model werkt hetzelfde, maar met miljarden getallen.", "A big model works the same way, but with billions of numbers."]
  ]
});
