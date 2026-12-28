import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-hoe-goed-voorspelt-het",
  titel: ["Hoe goed voorspelt een taalmodel?", "How well does a language model predict?"],
  doel: ["Reken uit hoe verrast een model is door een zin, en waarom één zekere fout zwaarder telt dan veel kleine twijfels.", "Work out how surprised a model is by a sentence, and why one confident mistake counts more heavily than many small doubts."],
  leer: ["Je meet een taalmodel met de gemiddelde verrassing per woord: min de logaritme van de kans op het echte woord.", "You measure a language model by the average surprise per word: minus the logarithm of the probability of the real word."],
  kaarten: [
    {
      kop: ["Raden en verrast worden", "Guessing and being surprised"],
      tekst: ["Een taalmodel geeft bij elke plek een kans aan elk mogelijk volgend woord. Gaf het het echte woord 0,9, dan is het nauwelijks verrast. Gaf het 0,02, dan is het heel verrast. Hoe maak je daar een getal van? Begin bij 1 en tel hoe vaak je door 2,7 moet delen om bij de kans te komen. Dat tellen heet de logaritme. Bij kans 0,37 is het precies 1 keer. Bij 0,9 is de verrassing 0,1 en bij 0,02 is hij 3,9. Bij een kans van 1 hoef je niet te delen: verrassing 0. Zo meet je hoeveel vertrouwen het model in het echte woord had.", "At every position a language model gives a chance to every possible next word. If it gave the real word 0.9, it is hardly surprised. If it gave 0.02, it is very surprised. How do you turn that into a number? Start at 1 and count how many times you must divide by 2.7 to reach the chance. That counting is called the logarithm. At chance 0.37 it is exactly 1 time. At 0.9 the surprise is 0.1 and at 0.02 it is 3.9. At a chance of 1 you do not need to divide: surprise 0. That way you measure how much confidence the model had in the real word."],
      bouwer: ["Dit is de kruisentropie per token, met de natuurlijke logaritme ln. Het is dezelfde verliesfunctie als bij het trainen: het model leert precies door deze verrassing zo klein mogelijk te maken.", "This is the cross-entropy per token, with the natural logarithm ln. It is the same loss function as in training: the model learns precisely by making this surprise as small as possible."],
      maker: ["Met log₂ in plaats van ln meet je de verrassing in bits: het aantal ja-neevragen dat je gemiddeld nodig hebt. Een goed taalmodel zit op Engelse tekst onder de 1 bit per letter; dat is ook een maat voor hoe goed het tekst kan inpakken.", "With log₂ instead of ln you measure the surprise in bits: the number of yes-no questions you need on average. A good language model is below 1 bit per character on English text; that is also a measure of how well it can compress text."]
    },
    {
      kop: ["Gemiddeld over een zin", "Averaged over a sentence"],
      tekst: ["Neem de zin ‘de kat zit op de mat’ en kijk naar de vijf woorden na ‘de’. Model A gaf de echte woorden kansen 0,4, 0,5, 0,6, 0,7 en 0,5. De verrassingen zijn 0,92, 0,69, 0,51, 0,36 en 0,69. Gemiddeld is dat 0,63. Hoe lager dat gemiddelde, hoe beter het model de tekst voorspelt. Wil je twee modellen eerlijk vergelijken, dan moet je ze precies dezelfde tekst geven. Een kookboek is nu eenmaal makkelijker te raden dan een gedicht.", "Take the sentence ‘the cat sits on the mat’ and look at the five words after ‘the’. Model A gave the real words probabilities 0.4, 0.5, 0.6, 0.7 and 0.5. The surprises are 0.92, 0.69, 0.51, 0.36 and 0.69. On average that is 0.63. The lower that average, the better the model predicts the text. To compare two models fairly, you have to give them exactly the same text. A cookbook is simply easier to guess than a poem."],
      bouwer: ["Het gemiddelde is het verlies (loss) van het model op die tekst. Grafieken van een training tonen precies dit getal, gemeten op tekst die het model nog niet zag.", "The average is the model’s loss on that text. Charts of a training run show exactly this number, measured on text the model has not seen yet."],
      maker: ["Het verlies daalt volgens schaalwetten ongeveer als een macht van het aantal parameters en het aantal trainingstokens, tot een ondergrens: de onvoorspelbaarheid van de tekst zelf. Die ondergrens kun je niet onder.", "According to scaling laws the loss falls roughly as a power of the number of parameters and the number of training tokens, down to a lower limit: the unpredictability of the text itself. You cannot go below that limit."]
    },
    {
      kop: ["Uit hoeveel woorden kiest het eigenlijk?", "How many words is it really choosing from?"],
      tekst: ["Een gemiddelde verrassing van 0,63 zegt weinig. Draai de rekening daarom om. De verrassing telde hoe vaak je door 2,7 deelt; nu ga je zo vaak keer 2,7. Bij verrassing 1 kom je op 2,7 en bij verrassing 2 op 7,4. Bij 0,63 is het 1,9. Dat betekent: het model twijfelt gemiddeld alsof het uit 1,9 even waarschijnlijke woorden moet kiezen. Een model dat volledig gokt uit 50 000 woorden, zou 50 000 scoren. Dit getal heet de perplexiteit. Lager is beter, en 1 zou betekenen dat het elk woord al zeker wist.", "An average surprise of 0.63 says little. So turn the sum around. The surprise counted how many times you divide by 2.7; now you multiply by 2.7 that many times. At surprise 1 you get 2.7 and at surprise 2 you get 7.4. At 0.63 it is 1.9. That means: on average the model hesitates as if it has to choose from 1.9 equally likely words. A model that guesses completely from 50,000 words would score 50,000. This number is called the perplexity. Lower is better, and 1 would mean that it was already sure of every word."],
      bouwer: ["Dit getal heet de perplexiteit: e^verlies. Lager is beter, en 1 is perfect. Voor gewone tekst halen grote modellen perplexiteiten tussen ongeveer 3 en 10, afhankelijk van de tekst en de tokenizer.", "This number is called the perplexity: e^loss. Lower is better, and 1 is perfect. On ordinary text large models reach perplexities between about 3 and 10, depending on the text and the tokenizer."],
      maker: ["Perplexiteiten van modellen met verschillende tokenizers kun je niet direct vergelijken: langere tokens maken elke voorspelling moeilijker. Eerlijker is bits per byte: het totale verlies gedeeld door het aantal bytes van de tekst.", "You cannot directly compare perplexities of models with different tokenizers: longer tokens make every prediction harder. Fairer is bits per byte: the total loss divided by the number of bytes of the text."]
    },
    {
      kop: ["Eén zekere fout kost veel", "One confident mistake costs a lot"],
      tekst: ["Model B gaf de eerste vier woorden een kans van 0,9, maar ‘mat’ maar 0,02. Vier keer bijna geen verrassing, en één keer 3,9. Gemiddeld is dat 0,87, slechter dan model A. Omdat de logaritme bij kleine kansen heel hard groeit, kost één zekere vergissing meer dan veel kleine twijfels. Voor het trainen is dat precies goed: het model leert zo om nooit een kans van bijna nul te geven aan iets wat best kan.", "Model B gave the first four words a probability of 0.9, but ‘mat’ only 0.02. Four times almost no surprise, and once 3.9. On average that is 0.87, worse than model A. Because the logarithm grows very fast at small probabilities, one confident mistake costs more than many small doubts. For training that is exactly right: the model learns never to give a chance of almost zero to something that may well happen."],
      bouwer: ["Daarom leert een model met deze verliesfunctie nooit een kans van precies 0 te geven: dat zou een oneindige verrassing kunnen opleveren. Het blijft altijd een beetje ruimte houden voor het onverwachte.", "That is why a model with this loss function never learns to give a probability of exactly 0: that could produce an infinite surprise. It always keeps a little room for the unexpected."],
      maker: ["Kruisentropie is een eigenlijke scoringsregel (proper scoring rule): je verwachte score is het best als je je echte overtuiging opgeeft. Zo leert het model goed gekalibreerde kansen, tenminste vóór het bijschaven met beloning, dat de kalibratie vaak verslechtert.", "Cross-entropy is a proper scoring rule: your expected score is best if you report your real belief. That way the model learns well-calibrated probabilities, at least before fine-tuning with reward, which often worsens calibration."]
    },
    {
      kop: ["Laag verlies is niet hetzelfde als slim", "Low loss is not the same as smart"],
      tekst: ["Een lage perplexiteit betekent dat het model tekst goed voorspelt. Dat zegt nog niet of het een vraag goed beantwoordt, eerlijk is of veilig. Daarom meet men een model ook op opgaven: rekensommen, vragen over feiten, programmeeropdrachten, of het een vraag weigert die het niet moet beantwoorden. Je kunt een goede lezer zijn en toch slecht rekenen; bij modellen is dat niet anders.", "A low perplexity means the model predicts text well. That does not yet say whether it answers a question well, is honest or is safe. That is why a model is also measured on tasks: sums, questions about facts, programming assignments, whether it refuses a question it should not answer. You can be a good reader and still be bad at sums; with models it is no different."],
      bouwer: ["Zulke vaste toetsen heten benchmarks. Een kleine daling in verlies kan soms een grote sprong op een benchmark geven, omdat een opgave pas goed is als alle stappen kloppen.", "Such fixed tests are called benchmarks. A small drop in loss can sometimes give a big jump on a benchmark, because a task is only right when all steps are correct."],
      maker: ["Dat geeft schijnbaar plotselinge vaardigheden (emergent abilities). Meet je met een vloeiende maat, zoals de kans op het juiste antwoord, dan groeit de vaardigheid vaak gewoon geleidelijk. De keuze van de maat bepaalt dus deels het verhaal.", "That gives seemingly sudden skills (emergent abilities). If you measure with a smooth measure, such as the probability of the right answer, the skill often just grows gradually. So the choice of measure partly determines the story."]
    },
    {
      kop: ["Pas op voor gelekte toetsen", "Watch out for leaked tests"],
      tekst: ["Taalmodellen leren van enorm veel tekst van internet. Staan de vragen van een toets ergens online, dan heeft het model die misschien al gelezen, met antwoord. Een hoge score betekent dan dat het onthield, niet dat het begreep. Daarom zoekt men naar zulke lekken en maakt men steeds nieuwe toetsen. Je kunt het vergelijken met een rijexamen op een route die je al twintig keer gereden hebt.", "Language models learn from an enormous amount of text from the internet. If the questions of a test are online somewhere, the model may already have read them, with the answer. A high score then means it remembered, not that it understood. That is why people look for such leaks and keep making new tests. You can compare it with a driving test on a route you have already driven twenty times."],
      bouwer: ["Dit heet besmetting (contamination). Men controleert of lange stukken van de toets letterlijk in de trainingsdata staan, en houdt soms een geheime set achter die nergens online komt.", "This is called contamination. People check whether long pieces of the test appear literally in the training data, and sometimes keep a secret set that never goes online."],
      maker: ["Een sterk teken van besmetting is als een model het verlies op de toetsvragen veel lager heeft dan op herschreven versies met dezelfde inhoud. Toetsen met een vaste datum (alleen vragen van na de kennisgrens) omzeilen het probleem.", "A strong sign of contamination is when a model has a much lower loss on the test questions than on rewritten versions with the same content. Tests with a fixed date (only questions from after the knowledge cutoff) avoid the problem."]
    },
    {
      kop: ["Verrassing in bits", "Surprise in bits"],
      tekst: ["Je kunt verrassing ook tellen in ja-nee-vragen. Gaf het model een woord kans 0,5, dan was dat één ja-nee-vraag: 1 bit. Kans 0,25 is 2 bits, kans 0,125 is 3 bits. Een goed taalmodel voor Engelse tekst zit gemiddeld rond een bit per letter. Zo kun je een taalmodel zelfs als inpakker gebruiken: hoe beter het voorspelt, hoe kleiner het bestand.", "You can also count surprise in yes-no questions. If the model gave a word a chance of 0.5, that was one yes-no question: 1 bit. A chance of 0.25 is 2 bits, a chance of 0.125 is 3 bits. A good language model for English text is around one bit per letter on average. That way you can even use a language model as a packer: the better it predicts, the smaller the file."],
      bouwer: ["Verrassing in bits is min de logaritme met grondtal 2 van de kans. Met de natuurlijke logaritme krijg je dezelfde maat, maar 0,69 keer zo groot. Een tekst inpakken met een voorspeller kost per teken ongeveer zoveel bits als de gemiddelde verrassing.", "Surprise in bits is minus the base-2 logarithm of the chance. With the natural logarithm you get the same measure, but 0.69 times as large. Packing a text with a predictor costs about as many bits per character as the average surprise."],
      maker: ["Informatie −log₂ p in bits; 1 nat = 1/ln 2 ≈ 1,44 bit. Kruisentropie in bits per teken is de ondergrens voor aritmetische codering met dat model. Daarom is voorspellen gelijk aan comprimeren, en worden taalmodellen ook in bits per byte vergeleken.", "Information −log₂ p in bits; 1 nat = 1/ln 2 ≈ 1.44 bits. Cross-entropy in bits per character is the lower bound for arithmetic coding with that model. That is why predicting equals compressing, and language models are also compared in bits per byte."]
    }
  ],
  proef: {
    w: "diepVerrassing",
    kop: ["Proefje: welk model voorspelt het best?", "Try it: which model predicts best?"],
    tekst: ["Drie modellen lazen ‘de kat zit op de mat’. Kies een model en zie per woord de kans, de verrassing en het gemiddelde.", "Three models read ‘the cat sits on the mat’. Choose a model and see the probability, the surprise and the average per word."],
    opdracht: ["Vind het model met de laagste perplexiteit.", "Find the model with the lowest perplexity."]
  },
  vragen: [
    {
      q: ["Een model gaf het echte woord een kans van 1. Hoe groot is de verrassing?", "A model gave the real word a probability of 1. How big is the surprise?"],
      opts: [
        ["0", "0"],
        ["1", "1"],
        ["Oneindig", "Infinite"],
        ["0,5", "0.5"]
      ],
      a: 0,
      why: ["ln 1 = 0: helemaal geen verrassing.", "ln 1 = 0: no surprise at all."]
    },
    {
      q: ["De gemiddelde verrassing is 0. Wat is de perplexiteit?", "The average surprise is 0. What is the perplexity?"],
      opts: [
        ["1", "1"],
        ["0", "0"],
        ["e", "e"],
        ["100", "100"]
      ],
      a: 0,
      why: ["e⁰ = 1: het model kiest alsof er maar één woord mogelijk is, en heeft altijd gelijk.", "e⁰ = 1: the model chooses as if only one word is possible, and is always right."]
    },
    {
      q: ["Waarom scoort model B slechter, terwijl het vier van de vijf woorden heel zeker goed had?", "Why does model B score worse, even though it was very sure and right on four of the five words?"],
      opts: [
        ["Eén kans van 0,02 geeft een heel grote verrassing", "One probability of 0.02 gives a very big surprise"],
        ["Zekere modellen krijgen altijd een strafje", "Confident models always get a penalty"],
        ["Het telt alleen het laatste woord van de zin", "It only counts the last word of the sentence"],
        ["Kansen boven 0,8 tellen niet mee", "Probabilities above 0.8 do not count"]
      ],
      a: 0,
      why: ["−ln 0,02 ≈ 3,9: die ene fout weegt zwaarder dan de vier kleine winsten.", "−ln 0.02 ≈ 3.9: that one mistake weighs more than the four small wins."]
    },
    {
      q: ["Zet de stappen om de perplexiteit uit te rekenen in de goede volgorde.", "Put the steps to calculate the perplexity in the right order."],
      opts: [
        ["Lees de kans op elk echt volgend woord af", "Read the probability of each real next word"],
        ["Neem van elke kans min de logaritme", "Take minus the logarithm of each probability"],
        ["Middel die verrassingen over de tekst", "Average those surprises over the text"],
        ["Neem e tot de macht van dat gemiddelde", "Take e to the power of that average"]
      ],
      why: ["Kansen, verrassingen, gemiddelde en dan e tot de macht.", "Probabilities, surprises, average and then e to the power."],
      kind: "order"
    }
  ],
  kern: [
    ["De verrassing van een woord is min de logaritme van zijn kans.", "The surprise of a word is minus the logarithm of its probability."],
    ["Perplexiteit is e tot de macht de gemiddelde verrassing: lager is beter.", "Perplexity is e to the power of the average surprise: lower is better."],
    ["Eén zekere fout kost meer dan veel kleine twijfels.", "One confident mistake costs more than many small doubts."]
  ]
});
