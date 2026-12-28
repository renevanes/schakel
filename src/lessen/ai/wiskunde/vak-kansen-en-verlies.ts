import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-kansen-en-verlies",
  titel: ["Kansen en verlies", "Probabilities and loss"],
  doel: ["Reken uit hoe een netwerk scores omzet in kansen, en hoe het meet hoe fout een antwoord is.", "Work out how a network turns scores into probabilities, and how it measures how wrong an answer is."],
  leer: ["Softmax maakt van scores kansen; het verlies straft vooral een zeker maar fout antwoord.", "Softmax turns scores into probabilities; the loss punishes above all a confident but wrong answer."],
  kaarten: [
    {
      kop: ["Eerst scores", "Scores first"],
      tekst: ["Een herkenner voor kat, hond en vogel geeft eerst drie losse scores, bijvoorbeeld kat 2, hond 1 en vogel 0. Hoger is waarschijnlijker. Maar het zijn geen kansen: ze kunnen negatief zijn en tellen niet op tot 1. Daarom kun je twee modellen nog niet vergelijken: een score van 2 kan bij het ene veel zijn en bij het andere weinig. Alleen het verschil tussen de scores binnen één antwoord zegt iets. In de volgende stap maak je er echte kansen van.", "A recogniser for cat, dog and bird first gives three separate scores, for example cat 2, dog 1 and bird 0. Higher is more likely. But they are not probabilities: they can be negative and do not add up to 1. That is why you cannot compare two models yet: a score of 2 can be a lot for one and little for another. Only the difference between the scores within one answer says something. In the next step you turn them into real chances."],
      bouwer: ["Die ruwe scores heten logits. Ze komen uit de laatste laag, zonder activatie. Een taalmodel geeft zo één logit per woord in zijn woordenlijst: tienduizenden scores per stap.", "Those raw scores are called logits. They come from the last layer, without activation. A language model gives one logit like this for every word in its vocabulary: tens of thousands of scores per step."],
      maker: ["Logits zijn alleen relatief betekenisvol: tel je overal dezelfde c bij op, dan verandert er niets aan de kansen. Daarom trek je in code eerst het maximum af voordat je e-machten neemt; zo voorkom je dat e^1000 overloopt.", "Logits are only meaningful relative to each other: add the same c to all of them and the probabilities do not change. That is why code first subtracts the maximum before taking exponentials; that way e^1000 does not overflow."]
    },
    {
      kop: ["Van scores naar kansen", "From scores to probabilities"],
      tekst: ["Een score kan onder nul liggen, een kans niet. Daarom maak je van elke score eerst een getal boven nul. Dat doe je met e, een vast getal van ongeveer 2,72. Score 2 wordt e keer e: 7,39. Score 1 wordt 2,72 en score 0 wordt 1. Elk punt extra maakt het getal dus 2,72 keer zo groot. Samen is dat 11,11. Deel elk getal door dat totaal: kat 0,67, hond 0,24 en vogel 0,09. Nu tellen ze op tot 1, en de hoogste score heeft de grootste kans. Dit heet softmax.", "A score can be below zero, a chance cannot. So first you turn every score into a number above zero. You do that with e, a fixed number of about 2.72. Score 2 becomes e times e: 7.39. Score 1 becomes 2.72 and score 0 becomes 1. So every extra point makes the number 2.72 times as big. Together that is 11.11. Divide each number by that total: cat 0.67, dog 0.24 and bird 0.09. Now they add up to 1, and the highest score has the biggest chance. This is called softmax."],
      bouwer: ["Dit heet softmax: pᵢ = e^(zᵢ) ÷ Σ e^(zⱼ). Een score die 1 hoger is, geeft een kans die e ≈ 2,7 keer zo groot is (voor het delen). Daardoor wint de hoogste score duidelijk, maar krijgen de anderen ook nog iets.", "This is called softmax: pᵢ = e^(zᵢ) ÷ Σ e^(zⱼ). A score that is 1 higher gives a probability e ≈ 2.7 times as big (before dividing). That way the highest score clearly wins, but the others still get something."],
      maker: ["Deel je de logits eerst door een temperatuur T, dan wordt de verdeling scherper (T < 1) of vlakker (T > 1). Bij T → 0 wordt softmax argmax. Softmax is ook wat aandacht gebruikt om de gewichten over de woorden te verdelen.", "If you first divide the logits by a temperature T, the distribution becomes sharper (T < 1) or flatter (T > 1). As T → 0 softmax becomes argmax. Softmax is also what attention uses to divide the weights over the words."]
    },
    {
      kop: ["Hoe fout is een kans?", "How wrong is a probability?"],
      tekst: ["Het plaatje was een kat, en het model gaf de kat kans 0,67. Hoe fout is dat? Begin bij 1 en tel hoe vaak je door e (2,72) moet delen om bij de kans te komen. Eén keer delen geeft 0,37, dus daar hoort verlies 1 bij. Bij 0,67 ben je er al na 0,4 keer: dat is het verlies. Dit tellen heet de natuurlijke logaritme, ln. Bij kans 0,99 is het verlies 0,01, bijna niets. Bij kans 0,01 moet je 4,6 keer delen: heel groot. Eerlijk twijfelen kost dus weinig, met grote stelligheid iets fout zeggen veel.", "The picture was a cat, and the model gave the cat chance 0.67. How wrong is that? Start at 1 and count how many times you must divide by e (2.72) to reach the chance. Dividing once gives 0.37, so that goes with loss 1. At 0.67 you are there after 0.4 times: that is the loss. This counting is called the natural logarithm, ln. At chance 0.99 the loss is 0.01, almost nothing. At chance 0.01 you must divide 4.6 times: very large. So honest doubt costs little, saying something wrong with great certainty costs a lot."],
      bouwer: ["Dit heet kruisentropie (cross-entropy). Het kijkt alleen naar de kans op het goede antwoord. Bij kans 1 is het verlies 0; als de kans naar 0 gaat, wordt het verlies oneindig groot. Een taalmodel wordt getraind met precies dit verlies, voor elk volgend woord.", "This is called cross-entropy. It only looks at the probability of the right answer. At probability 1 the loss is 0; as the probability goes to 0, the loss becomes infinitely large. A language model is trained with exactly this loss, for every next word."],
      maker: ["L = −Σ yᵢ ln pᵢ met y het goede antwoord als one-hot-vector. Het gemiddelde verlies per woord heet bij taalmodellen ook in de vorm e^L: de perplexiteit. Een perplexiteit van 10 betekent dat het model gemiddeld twijfelt alsof het uit 10 woorden moet kiezen.", "L = −Σ yᵢ ln pᵢ with y the right answer as a one-hot vector. For language models the average loss per word is also given in the form e^L: the perplexity. A perplexity of 10 means the model on average hesitates as if it has to choose from 10 words."]
    },
    {
      kop: ["Welke kant op met de scores?", "Which way with the scores?"],
      tekst: ["Geef de kat-score een duwtje, van 2 naar 2,1. Reken je alles opnieuw uit, dan stijgt de kans op kat van 0,67 naar 0,69 en zakt het verlies van 0,41 naar 0,38. Dat is ongeveer 0,33 per heel punt. En kijk: 0,67 − 1 is precies −0,33. Dat is geen toeval. Bij het goede antwoord is de helling altijd de kans min 1, en bij de andere gewoon hun kans: hond 0,24 en vogel 0,09. De kat-score moet dus omhoog, de andere twee iets omlaag. Is het model al bijna zeker van de kat, dan is de helling bijna 0 en verandert er weinig.", "Nudge the cat score, from 2 to 2.1. If you calculate everything again, the chance of cat rises from 0.67 to 0.69 and the loss drops from 0.41 to 0.38. That is about 0.33 per whole point. And look: 0.67 − 1 is exactly −0.33. That is no accident. For the right answer the slope is always the chance minus 1, and for the others simply their chance: dog 0.24 and bird 0.09. So the cat score must go up, the other two down a little. If the model is already almost sure of the cat, the slope is almost 0 and little changes."],
      bouwer: ["De helling van kruisentropie na softmax naar de logits is p − y. Dat signaal gaat met terugrekenen het netwerk in. Hoe zekerder het model van het goede antwoord, hoe kleiner de helling: een goed geleerd voorbeeld verandert bijna niets meer.", "The slope of cross-entropy after softmax with respect to the logits is p − y. That signal goes into the network with backpropagation. The more certain the model is of the right answer, the smaller the slope: a well-learned example hardly changes anything any more."],
      maker: ["∂L/∂zᵢ = pᵢ − yᵢ. Daarom combineren bibliotheken softmax en kruisentropie in één functie: numeriek stabiel (log-sum-exp) en met deze eenvoudige gradiënt. Labelsmoothing vervangt y = (1, 0, 0) door bijvoorbeeld (0,9; 0,05; 0,05), zodat het model niet eindeloos zekerder wil worden.", "∂L/∂zᵢ = pᵢ − yᵢ. That is why libraries combine softmax and cross-entropy in one function: numerically stable (log-sum-exp) and with this simple gradient. Label smoothing replaces y = (1, 0, 0) with for example (0.9, 0.05, 0.05), so the model does not want to become endlessly more certain."]
    },
    {
      kop: ["Getallen voorspellen", "Predicting numbers"],
      tekst: ["Voorspelt een model een getal, zoals morgen 18 graden terwijl het 20 wordt, dan meet je de fout anders: het verschil in het kwadraat. (20 − 18)² = 4. Twee graden ernaast kost 4, vier graden ernaast al 16. Grote missers tellen dus extra zwaar. Dat is niet altijd wat je wilt. Zit er één rare meting tussen, dan trekt die het hele model scheef. Dan neem je liever het gewone verschil, zonder kwadraat, waarin elke graad even zwaar telt.", "If a model predicts a number, such as 18 degrees tomorrow when it will be 20, you measure the error differently: the difference squared. (20 − 18)² = 4. Two degrees off costs 4, four degrees off already 16. So big misses count extra heavily. That is not always what you want. If there is one odd measurement, it pulls the whole model askew. Then you prefer the plain difference, without the square, in which every degree counts equally."],
      bouwer: ["Dit is de gemiddelde kwadratische fout (MSE): het gemiddelde van (voorspelling − echt)² over alle voorbeelden. Door het kwadraat telt één uitschieter heel zwaar. Wil je dat niet, dan neem je het verschil zonder kwadraat, of de Huber-fout die beide mengt.", "This is the mean squared error (MSE): the average of (prediction − truth)² over all examples. Because of the square, one outlier counts very heavily. If you do not want that, take the difference without squaring, or the Huber loss that mixes both."],
      maker: ["MSE minimaliseren geeft het gemiddelde als beste schatting, de absolute fout de mediaan. Statistisch hoort MSE bij ruis met een normale verdeling, kruisentropie bij een categorische verdeling: elk verlies is −ln van een kansmodel (maximum likelihood).", "Minimising MSE gives the mean as the best estimate, the absolute error gives the median. Statistically MSE belongs to noise with a normal distribution, cross-entropy to a categorical distribution: every loss is −ln of a probability model (maximum likelihood)."]
    },
    {
      kop: ["Klopt de zekerheid?", "Is the confidence right?"],
      tekst: ["Als een model zegt dat het 80 procent zeker is, zou het in 80 van de 100 van die gevallen gelijk moeten hebben. Veel grote netwerken zijn te zeker: ze zeggen 99 procent en hebben maar in 85 procent gelijk. Voor een dokter of een auto is dat gevaarlijk, dus je meet het apart. Je kunt het achteraf bijstellen, door alle scores eerst door hetzelfde getal te delen.", "If a model says it is 80 percent sure, it should be right in 80 of 100 of those cases. Many large networks are too sure: they say 99 percent and are only right 85 percent of the time. For a doctor or a car that is dangerous, so you measure it separately. You can correct it afterwards, by first dividing all scores by the same number."],
      bouwer: ["Dit heet kalibratie. Je groepeert de antwoorden naar zekerheid en vergelijkt in elke groep de gemiddelde zekerheid met hoe vaak het klopte. Een eenvoudige oplossing is na het trainen één temperatuur kiezen die de zekerheid bijstelt.", "This is called calibration. You group the answers by confidence and compare, in each group, the average confidence with how often it was right. A simple fix is to choose one temperature after training that adjusts the confidence."],
      maker: ["De verwachte kalibratiefout (ECE) is het gewogen gemiddelde van |nauwkeurigheid − zekerheid| over de groepen. Temperature scaling kiest T op aparte controledata door de kruisentropie te minimaliseren; de nauwkeurigheid blijft gelijk, alleen de kansen worden eerlijker.", "The expected calibration error (ECE) is the weighted average of |accuracy − confidence| over the groups. Temperature scaling picks T on separate validation data by minimising the cross-entropy; accuracy stays the same, only the probabilities become more honest."]
    },
    {
      kop: ["Een iets zachter doel", "A slightly softer target"],
      tekst: ["Normaal zegt het doel: kat is 1, hond en vogel zijn 0. Het model wil dan steeds zekerder worden, en duwt de kat-score eindeloos omhoog. Daarom geven makers soms een iets zachter doel: kat 0,9, hond 0,05 en vogel 0,05. Het model leert dan dat kat het goede antwoord is, maar wordt niet overdreven zeker. Dat helpt bij nieuwe plaatjes. Een beetje twijfel is dus gezond.", "Normally the target says: cat is 1, dog and bird are 0. The model then keeps wanting to be surer, and pushes the cat score up endlessly. That is why makers sometimes give a slightly softer target: cat 0.9, dog 0.05 and bird 0.05. The model then learns that cat is the right answer, but does not become overly sure. That helps with new pictures. So a little doubt is healthy."],
      bouwer: ["Met doel (1, 0, 0) is het verlies pas nul bij kans 1, en die haal je alleen met oneindig grote scores. Met doel (0,9, 0,05, 0,05) ligt het beste punt bij eindige scores. De voorspelde kansen sluiten dan beter aan bij hoe vaak het model echt gelijk heeft.", "With target (1, 0, 0) the loss is only zero at chance 1, which you only reach with infinitely large scores. With target (0.9, 0.05, 0.05) the best point lies at finite scores. The predicted chances then match better with how often the model is really right."],
      maker: ["Label smoothing met ε = 0,1 over K = 3 klassen: y = (1 − ε)·one-hot + ε/(K − 1) op de andere klassen, hier 0,9 en 0,05. Het voorkomt dat logits wegdrijven, verbetert vaak de kalibratie en werkt als regularisatie.", "Label smoothing with ε = 0.1 over K = 3 classes: y = (1 − ε)·one-hot + ε/(K − 1) on the other classes, here 0.9 and 0.05. It stops the logits from drifting away, often improves calibration and acts as regularisation."]
    }
  ],
  proef: {
    w: "verlies",
    kop: ["Proefje: maak het verlies klein", "Try it: make the loss small"],
    tekst: ["Het plaatje is een kat. Schuif de scores voor kat, hond en vogel en kijk hoe softmax er kansen van maakt en hoe groot het verlies is.", "The picture is a cat. Slide the scores for cat, dog and bird and see how softmax turns them into probabilities and how big the loss is."],
    opdracht: ["Krijg het verlies onder 0,1.", "Get the loss below 0.1."]
  },
  vragen: [
    {
      q: ["Wat klopt er over kansen die een model geeft?", "What is true about the probabilities a model gives?"],
      opts: [
        ["Samen tellen ze op tot 1", "Together they add up to 1"],
        ["Een zeker fout antwoord kost veel verlies", "A confidently wrong answer costs a lot of loss"],
        ["Leren duwt de kans op het goede antwoord omhoog", "Learning pushes the chance of the right answer up"],
        ["Elke kans is altijd precies de helft", "Every probability is always exactly half"],
        ["Het verlies is het hoogst bij het goede antwoord", "The loss is highest at the right answer"]
      ],
      a: [0, 1, 2],
      why: ["De kansen over alle antwoorden samen zijn 1. Het verlies kijkt naar de kans op het goede antwoord: hoe lager die kans, hoe groter het verlies, en leren maakt die kans groter.", "The probabilities over all answers add up to 1. The loss looks at the chance of the right answer: the lower that chance, the bigger the loss, and learning makes that chance bigger."],
      kind: "multiple"
    },
    {
      q: ["Drie dieren krijgen alle drie score 5. Welke kans geeft softmax aan elk?", "Three animals all get score 5. What probability does softmax give each?"],
      opts: [
        ["1/3", "1/3"],
        ["5", "5"],
        ["1", "1"],
        ["5/15 per score, maar niet samen 1", "5/15 per score, but not 1 together"]
      ],
      a: 0,
      why: ["Gelijke scores geven gelijke kansen, en samen is het 1: elk een derde.", "Equal scores give equal probabilities, and together it is 1: a third each."]
    },
    {
      q: ["Het model geeft het goede antwoord kans 1. Hoe groot is het verlies?", "The model gives the right answer probability 1. How big is the loss?"],
      opts: [
        ["0", "0"],
        ["1", "1"],
        ["Oneindig", "Infinite"],
        ["0,5", "0.5"]
      ],
      a: 0,
      why: ["−ln 1 = 0: helemaal zeker en goed kost niets.", "−ln 1 = 0: completely sure and right costs nothing."]
    },
    {
      q: ["Het model voorspelt 7, het echte getal is 10. Wat is de kwadratische fout?", "The model predicts 7, the real number is 10. What is the squared error?"],
      opts: [
        ["9", "9"],
        ["3", "3"],
        ["17", "17"],
        ["−3", "−3"]
      ],
      a: 0,
      why: ["(10 − 7)² = 3² = 9.", "(10 − 7)² = 3² = 9."]
    },
    {
      q: ["Waarom train je niet gewoon op het aantal goede antwoorden?", "Why not simply train on the number of right answers?"],
      opts: [
        ["Een klein stapje verandert dat getal niet, dus er is geen helling", "A tiny step does not change that number, so there is no slope"],
        ["Dat is te moeilijk om te tellen bij miljoenen voorbeelden", "That is too hard to count across millions of examples"],
        ["Dan wordt het model te zeker en durft het niet meer te raden", "Then the model becomes too sure and stops daring to guess"],
        ["Goede antwoorden tellen kost veel meer stroom dan kansen uitrekenen", "Counting right answers costs far more power than calculating probabilities"]
      ],
      a: 0,
      why: ["Een klein stapje in een gewicht maakt zelden een antwoord goed of fout; de kans verandert wel een beetje.", "A tiny step in a weight rarely makes an answer right or wrong; the probability does change a little."]
    }
  ],
  kern: [
    ["Softmax maakt van scores kansen met e tot de macht, gedeeld door het totaal.", "Softmax turns scores into probabilities with e to the power, divided by the total."],
    ["Het verlies straft vooral een zeker maar fout antwoord.", "The loss punishes a confident but wrong answer most."],
    ["Bij het voorspellen van een getal meet je de fout als het verschil in het kwadraat.", "When predicting a number you measure the error as the squared difference."]
  ]
});
