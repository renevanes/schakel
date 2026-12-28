import { les } from '../../les.ts';

export default les({
  slug: "wis-ai-verrassing-als-getal",
  titel: ["Verrassing als getal", "Surprise as a number"],
  doel: ["Ontdek hoe je uitrekent hoe verrassend iets is, en waarom een taalmodel leert door minder verrast te zijn.", "Discover how to work out how surprising something is, and why a language model learns by being less surprised."],
  leer: ["Iets wat je zag aankomen, verrast niet. Iets zeldzaams wel. Dat kun je meten door te tellen hoe vaak je een kans moet halveren: 1 op 2 is één stap, 1 op 8 is drie stappen. Een taalmodel krijgt bij elk woord zo’n getal, en leren is dat getal gemiddeld kleiner maken.", "Something you saw coming does not surprise you. Something rare does. You can measure that by counting how often a chance has to be halved: 1 in 2 is one step, 1 in 8 is three steps. A language model gets such a number for every word, and learning is making that number smaller on average."],
  kaarten: [
    {
      kop: ["Niets nieuws of groot nieuws", "No news or big news"],
      tekst: ["De zon kwam vanmorgen op. Dat is geen nieuws, want je wist het al. Sneeuw in juli is wel nieuws, en het haalt meteen de krant. Hoe kleiner de kans vooraf, hoe groter de verrassing achteraf. Dat gevoel kun je in een getal vangen. Een kans van 1, dus helemaal zeker, geeft verrassing 0. Wordt de kans kleiner, dan loopt het getal op. Zo kun je verrassingen optellen, vergelijken en het gemiddelde ervan nemen.", "The sun rose this morning. That is no news, because you already knew. Snow in July is news, and it gets into the paper straight away. The smaller the chance beforehand, the bigger the surprise afterwards. You can catch that feeling in a number. A chance of 1, so completely certain, gives surprise 0. If the chance gets smaller, the number goes up. That way you can add surprises, compare them and take their average."],
      bouwer: ["De wiskundige Claude Shannon bedacht deze maat in 1948, toen hij wilde weten hoeveel er door een telefoonlijn past. Zijn idee: informatie is niet hoe lang een bericht is, maar hoeveel je er nog niet van wist.", "The mathematician Claude Shannon came up with this measure in 1948, when he wanted to know how much fits through a telephone line. His idea: information is not how long a message is, but how much of it you did not know yet."],
      maker: ["De maat moet aan een paar eisen voldoen. Zeker geeft 0, een kleinere kans geeft meer, en twee losse gebeurtenissen moeten optellen. Omdat hun kansen vermenigvuldigen, blijft er maar één soort functie over: de logaritme.", "The measure has to meet a few demands. Certain gives 0, a smaller chance gives more, and two separate events must add up. Because their chances multiply, only one kind of function is left: the logarithm."]
    },
    {
      kop: ["Tel hoe vaak je halveert", "Count how often you halve"],
      tekst: ["Begin bij 1 en halveer tot je bij de kans bent. Voor kop bij een munt is dat één keer: 1 op 2. Voor een kans van 1 op 8 halveer je drie keer: een half, een kwart, een achtste. De verrassing is dus 3. Elke halvering heet één bit, want het is precies één vraag met ja of nee. Raad een vakje uit acht: zit het in de linkerhelft, ja of nee? Na drie van zulke vragen weet je het altijd.", "Start at 1 and halve until you reach the chance. For heads with a coin that is once: 1 in 2. For a chance of 1 in 8 you halve three times: a half, a quarter, an eighth. So the surprise is 3. Every halving is called one bit, because it is exactly one question with yes or no. Guess a box out of eight: is it in the left half, yes or no? After three such questions you always know."],
      bouwer: ["Daarom horen bits en kansen bij elkaar. Drie bits geven acht mogelijkheden, en één daarvan aanwijzen kost dus drie bits. Twee munten die allebei kop geven: kans 1 op 4, verrassing 1 + 1 = 2. Kansen vermenigvuldigen, verrassingen tellen op.", "That is why bits and chances belong together. Three bits give eight possibilities, so pointing out one of them takes three bits. Two coins that both give heads: chance 1 in 4, surprise 1 + 1 = 2. Chances multiply, surprises add up."],
      maker: ["In formule: verrassing = −log₂(p). Voor p = 1/6 is dat 2,58 bit, dus het hoeft geen heel getal te zijn. AI-programma’s nemen meestal de natuurlijke logaritme ln. Eén stap daarvan is 1,44 bit: een andere eenheid voor hetzelfde.", "As a formula: surprise = −log₂(p). For p = 1/6 that is 2.58 bits, so it does not have to be a whole number. AI programs usually take the natural logarithm ln. One step of that is 1.44 bits: another unit for the same thing."]
    },
    {
      kop: ["Gemiddeld verrast", "Surprised on average"],
      tekst: ["In een land is het de helft van de dagen zon, een kwart wolken, een achtste regen en een achtste sneeuw. Hoe verrassend is het weer daar gemiddeld? Zon telt voor 1 bit, wolken voor 2, regen en sneeuw elk voor 3. Weeg dat met hoe vaak het voorkomt: 0,5 + 0,5 + 0,375 + 0,375 = 1,75 bit per dag. In een land met elke dag zon is het gemiddelde 0. Dan kun je het weerbericht net zo goed overslaan.", "In one country half the days are sunny, a quarter cloudy, an eighth rainy and an eighth snowy. How surprising is the weather there on average? Sun counts for 1 bit, clouds for 2, rain and snow for 3 each. Weigh that by how often it happens: 0.5 + 0.5 + 0.375 + 0.375 = 1.75 bits per day. In a country with sun every day the average is 0. Then you might as well skip the weather forecast."],
      bouwer: ["Dat gemiddelde heet de entropie. Het is meteen de grens voor inpakken: korter dan 1,75 bit per dag kun je dit weer niet opslaan zonder iets kwijt te raken. Een zipbestand komt in de buurt door vaak voorkomende dingen een korte code te geven.", "That average is called the entropy. It is also the limit for packing: you cannot store this weather in fewer than 1.75 bits per day without losing something. A zip file comes close by giving things that happen often a short code."],
      maker: ["In formule: H = −Σ pᵢ log₂ pᵢ. De entropie is het hoogst als alles even waarschijnlijk is: bij vier soorten weer 2 bit. De code zon 0, wolken 10, regen 110 en sneeuw 111 haalt hier precies 1,75, omdat alle kansen machten van een half zijn.", "As a formula: H = −Σ pᵢ log₂ pᵢ. The entropy is highest if everything is equally likely: 2 bits with four kinds of weather. The code sun 0, clouds 10, rain 110 and snow 111 reaches exactly 1.75 here, because all chances are powers of a half."]
    },
    {
      kop: ["Zo krijgt een taalmodel zijn cijfer", "How a language model gets its mark"],
      tekst: ["Een taalmodel voorspelt het volgende woord. Bij ‘de kat zit op de’ geeft het mat misschien een kans van 1 op 4. Dan kijkt het wat er echt stond. Was het mat, dan is de verrassing 2 bits. Had het mat een kans van 1 op 32 gegeven, dan was die 5 bits geweest. Dat getal is de fout. Trainen is de gewichten zo schuiven dat de echte tekst steeds minder verrassend wordt. Meer opdracht krijgt het model in die fase niet.", "A language model predicts the next word. For ‘the cat sat on the’ it may give mat a chance of 1 in 4. Then it looks at what was really there. If it was mat, the surprise is 2 bits. If it had given mat a chance of 1 in 32, it would have been 5 bits. That number is the error. Training is shifting the weights so that the real text becomes less and less surprising. In that phase the model gets no other task."],
      bouwer: ["Alleen de kans op het echte woord telt mee. Een model dat heel zeker is en toch fout zit, krijgt een enorme straf. Voorzichtig verdelen is dan slimmer. Zo leert het model vanzelf om eerlijk te zeggen hoe zeker het is.", "Only the chance of the real word counts. A model that is very sure and still wrong gets an enormous penalty. Spreading carefully is then smarter. That is how the model learns by itself to say honestly how sure it is."],
      maker: ["Dit heet de kruisentropie (cross-entropy): −log q(echte woord), gemiddeld over alle woorden. Hij is nooit lager dan de entropie van de taal zelf. Het verschil tussen die twee heet de KL-divergentie, en dat is het deel dat trainen nog kan wegwerken.", "This is called the cross-entropy: −log q(real word), averaged over all words. It is never lower than the entropy of the language itself. The difference between the two is called the KL divergence, and that is the part training can still remove."]
    },
    {
      kop: ["Terug naar iets wat je snapt", "Back to something you can grasp"],
      tekst: ["Een gemiddelde verrassing van 2 bits zegt je misschien weinig. Draai het om. Twee keer verdubbelen is 4: het model twijfelt dus alsof het elke keer uit 4 even goede woorden kiest. Bij 5 bits zijn dat er 32. Zo kun je twee modellen vergelijken: het model dat uit minder woorden hoeft te kiezen, voorspelt beter. Let wel op dat je ze dezelfde tekst geeft, want een kookboek is makkelijker te raden dan een gedicht.", "An average surprise of 2 bits may not tell you much. Turn it round. Doubling twice is 4: so the model hesitates as if it chooses from 4 equally good words every time. With 5 bits that is 32. That way you can compare two models: the model that has to choose from fewer words predicts better. Do make sure you give them the same text, because a cookbook is easier to guess than a poem."],
      bouwer: ["Dat aantal heet de perplexiteit. Een lage perplexiteit betekent goed voorspellen, niet dat alles klopt. Een model kan een onware zin heel gewoon vinden, omdat hij vaak op internet staat.", "That number is called the perplexity. A low perplexity means predicting well, not that everything is true. A model can find an untrue sentence quite normal, because it is often on the internet."],
      maker: ["Perplexiteit = 2 tot de macht de gemiddelde verrassing in bits, of e tot de macht de fout als je met ln rekent. Vergelijk alleen modellen met dezelfde woordstukjes: wie tekst in kleinere stukjes knipt, heeft per stukje minder te raden en lijkt zo beter.", "Perplexity = 2 to the power of the average surprise in bits, or e to the power of the error if you calculate with ln. Only compare models with the same word pieces: a model that cuts text into smaller pieces has less to guess per piece and so seems better."]
    }
  ],
  proef: {
    w: "wis-ai-verrassing-als-getal-p",
    kop: ["Proefje: hoeveel bits?", "Try it: how many bits?"],
    tekst: ["Tel hoe vaak je moet halveren om bij de kans te komen.", "Count how often you must halve to reach the chance."],
    opdracht: ["Leg elke gebeurtenis bij de goede verrassing.", "Put every event with the right surprise."]
  },
  vragen: [
    {
      q: ["Een model gaf het echte woord een kans van 1 op 16. Hoe groot is de verrassing?", "A model gave the real word a chance of 1 in 16. How big is the surprise?"],
      opts: [
        ["4 bits", "4 bits"],
        ["16 bits", "16 bits"],
        ["8 bits", "8 bits"],
        ["2 bits", "2 bits"]
      ],
      a: 0,
      why: ["Van 1 naar een half, een kwart, een achtste en een zestiende is vier keer halveren.", "A half, a quarter, an eighth, a sixteenth: that is halving four times."]
    },
    {
      q: ["Wanneer is de fout van een taalmodel het grootst?", "When is the error of a language model largest?"],
      opts: [
        ["Als het heel zeker was van een ander woord", "If it was very sure of a different word"],
        ["Als het alle woorden dezelfde kans had gegeven", "If it had given all words the same chance"],
        ["Als het echte woord erg kort was", "If the real word was very short"],
        ["Als het echte woord al vaker voorkwam", "If the real word had appeared before"]
      ],
      a: 0,
      why: ["Dan bleef er voor het echte woord bijna geen kans over, en is de verrassing enorm.", "Then almost no chance was left for the real word, and the surprise is enormous."]
    },
    {
      q: ["Wat zegt een lage perplexiteit?", "What does a low perplexity say?"],
      opts: [
        ["Het model voorspelt de tekst goed", "The model predicts the text well"],
        ["Alles wat het model zegt is waar", "Everything the model says is true"],
        ["Het model heeft weinig gewichten", "The model has few weights"],
        ["De tekst had weinig woorden", "The text had few words"]
      ],
      a: 0,
      why: ["Goed voorspellen is iets anders dan de waarheid kennen.", "Predicting well is something other than knowing the truth."]
    }
  ],
  kern: [
    ["Hoe kleiner de kans, hoe groter de verrassing.", "The smaller the chance, the bigger the surprise."],
    ["Eén bit verrassing is één keer halveren.", "One bit of surprise is halving once."],
    ["Een taalmodel leert door de echte tekst minder verrassend te vinden.", "A language model learns by finding the real text less surprising."]
  ]
});
