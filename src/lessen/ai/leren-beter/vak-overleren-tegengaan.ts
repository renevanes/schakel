import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-overleren-tegengaan",
  titel: ["Overleren tegengaan", "Preventing overfitting"],
  doel: ["Zie hoe een strafje op grote gewichten, weglaten, meer variatie en op tijd stoppen een netwerk minder laten uit het hoofd leren.", "See how a penalty on large weights, dropping out, more variety and stopping in time make a network learn less by heart."],
  leer: ["Een netwerk dat te veel ruimte heeft, leert ook de toevallige ruis. Een strafje, weglaten, extra variatie en op tijd stoppen houden het bij het patroon.", "A network with too much room also learns the random noise. A penalty, dropping out, extra variety and stopping in time keep it to the pattern."],
  kaarten: [
    {
      kop: ["Te veel vrijheid", "Too much freedom"],
      tekst: ["Je hebt acht meetpunten die op een golf liggen, met een beetje meetfout. Een kromme met acht gewichten kan precies door alle acht punten. De fout op de oefenpunten is dan 0. Maar tussen de punten maakt de kromme wilde bochten, en op nieuwe punten zit hij er ver naast. Vraag je hem de temperatuur van morgen, dan zegt hij rustig zestig graden, terwijl hij alle dagen van vorige week precies goed had.", "You have eight measurement points that lie on a wave, with a bit of measurement error. A curve with eight weights can pass exactly through all eight points. The error on the practice points is then 0. But between the points the curve makes wild bends, and on new points it is far off. Ask it for tomorrow’s temperature, and it calmly says sixty degrees, while it had every day of last week exactly right."],
      bouwer: ["Dit is overfitting: het model leert de ruis in de trainingsset mee. Je ziet het aan de validatiefout: die is veel groter dan de trainingsfout. Hier: trainingsfout 0, validatiefout bijna 3.", "This is overfitting: the model learns the noise in the training set too. You see it in the validation error: it is much larger than the training error. Here: training error 0, validation error almost 3."],
      maker: ["Een veelterm van graad 7 heeft 8 vrije parameters en interpoleert 8 punten exact. De gewichten worden dan enorm (hier tot 47), omdat ze elkaar tussen de punten moeten opheffen. Grote gewichten zijn vaak een teken van een te gevoelige functie.", "A polynomial of degree 7 has 8 free parameters and interpolates 8 points exactly. The weights then become huge (here up to 47), because they have to cancel each other out between the points. Large weights are often a sign of an overly sensitive function."]
    },
    {
      kop: ["Een strafje op grote gewichten", "A penalty on large weights"],
      tekst: ["Tel bij de fout een klein strafje op voor elk gewicht: het gewicht in het kwadraat keer een getal λ, uit te spreken als lambda. Het netwerk moet nu kiezen: de punten precies raken, of kleine gewichten houden. Met λ = 0,01 kiest het een rustige kromme die de punten net mist, maar nieuwe punten veel beter raakt. Een grote bocht moet zichzelf nu terugverdienen.", "Add a small penalty to the error for every weight: the weight squared times a number λ, pronounced lambda. The network now has to choose: hit the points exactly, or keep small weights. With λ = 0.01 it chooses a calm curve that just misses the points, but hits new points much better. A big bend now has to pay for itself."],
      bouwer: ["Dit heet gewichtsverval (weight decay) of L2-regularisatie. De nieuwe fout is fout + λ × Σw². Met λ = 0,01 is de trainingsfout 0,012 en de validatiefout 0,015: allebei laag. Met λ = 1 wordt alles te vlak en zijn ze allebei hoger.", "This is called weight decay or L2 regularisation. The new error is error + λ × Σw². With λ = 0.01 the training error is 0.012 and the validation error 0.015: both low. With λ = 1 everything becomes too flat and both are higher."],
      maker: ["De helling van λw² is 2λw, dus elke stap krimpt elk gewicht een beetje richting 0. Bij Adam werkt dat strafje via de fout slecht, omdat Adam per gewicht schaalt. AdamW trekt het verval daarom los van de helling af: w ← w − η(update + λw).", "The slope of λw² is 2λw, so every step shrinks every weight a little towards 0. With Adam that penalty via the error works badly, because Adam scales per weight. AdamW therefore subtracts the decay separately from the slope: w ← w − η(update + λw)."]
    },
    {
      kop: ["Neuronen even weglaten", "Leaving neurons out for a moment"],
      tekst: ["Een andere truc: zet bij elke oefenstap een willekeurig deel van de neuronen even uit, bijvoorbeeld 1 op de 5. Het netwerk kan dan niet op één neuron vertrouwen en moet hetzelfde patroon op meerdere plekken leren. Bij het echte gebruik doen weer alle neuronen mee. Het lijkt op een voetbalteam waarin bij elke training iemand anders langs de kant staat. Zo leert iedereen het spel, en valt het niet stil als de spits ziek is.", "Another trick: at every practice step switch off a random part of the neurons for a moment, for example 1 in 5. The network then cannot rely on one neuron and has to learn the same pattern in several places. In real use all neurons take part again. It is like a football team where someone else sits out at every practice. That way everyone learns the game, and it does not collapse when the striker is ill."],
      bouwer: ["Dit heet dropout. Met een kans van 0,2 wordt elk neuron per stap op 0 gezet. De overgebleven neuronen worden dan met 1 ÷ 0,8 = 1,25 vermenigvuldigd, zodat de som gemiddeld gelijk blijft.", "This is called dropout. With a probability of 0.2 every neuron is set to 0 for that step. The remaining neurons are then multiplied by 1 ÷ 0.8 = 1.25, so the sum stays the same on average."],
      maker: ["Dropout traint in feite een groot aantal kleinere netwerken die gewichten delen, en middelt die bij gebruik. Bij grote taalmodellen die elke tekst maar één keer zien, is overfitting zeldzaam; daar staat dropout vaak uit of heel laag.", "Dropout in effect trains a large number of smaller networks that share weights, and averages them at use time. In large language models that see every text only once, overfitting is rare; there dropout is often off or very low."]
    },
    {
      kop: ["Meer variatie maken", "Making more variety"],
      tekst: ["Meer voorbeelden helpen het meest tegen uit het hoofd leren. Heb je die niet, dan kun je ze soms maken: draai een foto een beetje, spiegel hem, maak hem lichter of knip een stukje weg. Een kat blijft een kat. Bij geluid voeg je wat ruis toe of verander je de snelheid een beetje. Pas wel op: een 6 op zijn kop is ineens een 9, dus niet elke draai mag.", "More examples help most against learning by heart. If you do not have them, you can sometimes make them: rotate a photo a little, mirror it, make it lighter or crop a piece. A cat stays a cat. With sound you add some noise or change the speed a little. Do be careful: a 6 upside down is suddenly a 9, so not every turn is allowed."],
      bouwer: ["Dit heet data-augmentatie. Je kiest alleen veranderingen die het antwoord niet veranderen. Een 6 op zijn kop wordt een 9, dus bij cijfers mag je niet helemaal omdraaien.", "This is called data augmentation. You only choose changes that do not change the answer. A 6 upside down becomes a 9, so with digits you may not turn them fully around."],
      maker: ["Sterke varianten mengen twee voorbeelden en hun labels (mixup), of plakken een stuk van het ene plaatje in het andere (cutmix). Bij tekst wordt soms door een ander model herschreven of vertaald en terugvertaald. Augmentatie is een manier om voorkennis over wat gelijk blijft in het model te stoppen.", "Strong variants mix two examples and their labels (mixup), or paste a piece of one picture into another (cutmix). With text, rewriting by another model or translating and translating back is sometimes used. Augmentation is a way to put prior knowledge about what stays the same into the model."]
    },
    {
      kop: ["Op tijd stoppen", "Stopping in time"],
      tekst: ["Houd tijdens het leren een stapel voorbeelden apart en meet daar na elke ronde de fout. Eerst daalt die mee met de oefenfout. Op een gegeven moment stijgt hij weer: vanaf daar leert het netwerk alleen nog de oefenvoorbeelden uit zijn hoofd. Je bewaart steeds het beste netwerk tot nu toe, en stopt als het een tijdje niet beter wordt. Zo stop je precies op het beste moment.", "Keep a pile of examples apart during learning and measure the error there after every round. At first it drops along with the practice error. At some point it rises again: from there the network is only learning the practice examples by heart. You always keep the best network so far, and stop when it has not improved for a while. That way you stop at just the right moment."],
      bouwer: ["Dit heet early stopping, met de validatieset als scheidsrechter. Het geduld (patience) is hoeveel rondes je wacht zonder verbetering, bijvoorbeeld 5. Daarna pak je het opgeslagen beste netwerk.", "This is called early stopping, with the validation set as referee. The patience is how many rounds you wait without improvement, for example 5. Then you take the saved best network."],
      maker: ["Voor gradiëntafdaling op een kwadratische fout werkt vroeg stoppen ongeveer als een L2-strafje: na t stappen met leertempo η lijkt het op λ ≈ 1 ÷ (η × t). Let op: als je veel instellingen op dezelfde validatieset kiest, overfit je ook op die set. Houd daarom een aparte testset over.", "For gradient descent on a squared error early stopping works roughly like an L2 penalty: after t steps with learning rate η it resembles λ ≈ 1 ÷ (η × t). Note: if you choose many settings on the same validation set, you overfit on that set too. So keep a separate test set."]
    },
    {
      kop: ["Te veel remmen kan ook", "Too much braking is possible too"],
      tekst: ["Remmen werkt maar tot een grens. Met een heel groot strafje wordt de kromme bijna een rechte lijn, en mist hij de golf helemaal. Dan zijn de oefenfout en de toetsfout allebei hoog. Je zoekt het midden: genoeg vrijheid voor het patroon, te weinig voor de ruis. Voor de sterkte van de rem bestaat geen vaste waarde; je probeert er een paar en kijkt welke op de aparte stapel het best uitkomt.", "Braking only works up to a limit. With a very big penalty the curve becomes almost a straight line, and misses the wave completely. Then the practice error and the test error are both high. You look for the middle: enough freedom for the pattern, too little for the noise. There is no fixed value for how strongly to brake; you try a few and see which does best on the separate pile."],
      bouwer: ["Te weinig vrijheid heet underfitting. Hoe sterk je remt, is een hyperparameter: je kiest hem op de validatieset, nooit op de testset. Bij λ = 1 is de validatiefout hier 0,14, bijna tien keer zo veel als bij 0,01.", "Too little freedom is called underfitting. How hard you brake is a hyperparameter: you choose it on the validation set, never on the test set. At λ = 1 the validation error here is 0.14, almost ten times as much as at 0.01."],
      maker: ["Dit is de afweging tussen zuiverheid en spreiding (bias-variance). Bij heel grote netwerken zie je soms dubbele daling (double descent): voorbij het punt waar het model de data precies past, daalt de testfout weer, omdat het dan uit alle passende oplossingen een gladde kiest.", "This is the trade-off between bias and variance. In very large networks you sometimes see double descent: beyond the point where the model fits the data exactly, the test error drops again, because it then picks a smooth one out of all fitting solutions."]
    },
    {
      kop: ["Heel groot kan weer beter", "Very large can be better again"],
      tekst: ["Lang dachten onderzoekers: een te groot model leert alles uit het hoofd en wordt slechter. Maar bij heel grote netwerken gebeurt iets vreemds. De toetsfout stijgt eerst, precies als het model alle oefenvoorbeelden net kan onthouden. Maak je het model nog veel groter, dan daalt de toetsfout weer, soms tot onder het vorige dal. Dat verklaart deels waarom enorme modellen toch goed werken.", "For a long time researchers thought: a model that is too large learns everything by heart and gets worse. But with very large networks something strange happens. The test error first rises, exactly when the model can just about memorise all practice examples. If you make the model much larger still, the test error falls again, sometimes below the previous dip. That partly explains why enormous models still work well."],
      bouwer: ["De toetsfout heeft dan twee dalen. De piek zit waar het aantal gewichten ongeveer gelijk is aan het aantal voorbeelden. Daarna zijn er veel manieren om de voorbeelden precies te raken, en het leren kiest vaak een gladde, eenvoudige manier.", "The test error then has two dips. The peak sits where the number of weights is about equal to the number of examples. After that there are many ways to hit the examples exactly, and learning often picks a smooth, simple way."],
      maker: ["Dit heet double descent (Belkin e.a., 2019). Rond de interpolatiedrempel is de oplossing slecht geconditioneerd; voorbij die drempel kiest gradiëntafdaling impliciet een oplossing met kleine norm. Het effect treedt op bij modelgrootte, trainingsduur en hoeveelheid data.", "This is called double descent (Belkin and others, 2019). Around the interpolation threshold the solution is poorly conditioned; beyond that threshold gradient descent implicitly picks a solution with a small norm. The effect appears with model size, training time and amount of data."]
    }
  ],
  proef: {
    w: "diepStrafje",
    kop: ["Proefje: hoe hard rem je?", "Try it: how hard do you brake?"],
    tekst: ["Een kromme met acht gewichten leert van acht oefenpunten. Kies hoe groot het strafje op grote gewichten is, en vergelijk de fout op de oefenpunten met die op nieuwe punten.", "A curve with eight weights learns from eight practice points. Choose how big the penalty on large weights is, and compare the error on the practice points with that on new points."],
    opdracht: ["Kies het strafje met de kleinste fout op de nieuwe punten.", "Choose the penalty with the smallest error on the new points."]
  },
  vragen: [
    {
      q: ["Oefenfout 0, fout op nieuwe punten 3. Wat is er aan de hand?", "Practice error 0, error on new points 3. What is going on?"],
      opts: [
        ["Het model heeft de ruis in de oefenpunten uit zijn hoofd geleerd", "The model learned the noise in the practice points by heart"],
        ["Het model heeft te weinig vrijheid om de golf te volgen", "The model has too little freedom to follow the wave"],
        ["Het model is nog niet begonnen met leren", "The model has not started learning yet"],
        ["De nieuwe punten liggen op een heel andere golf", "The new points lie on a completely different wave"]
      ],
      a: 0,
      why: ["Perfect op de oefenpunten en slecht daarbuiten is overleren.", "Perfect on the practice points and poor outside them is overfitting."]
    },
    {
      q: ["Bij dropout met kans 0,2: met welk getal vermenigvuldig je de neuronen die blijven?", "With dropout at probability 0.2: what number do you multiply the remaining neurons by?"],
      opts: [
        ["1,25", "1.25"],
        ["0,8", "0.8"],
        ["0,2", "0.2"],
        ["5", "5"]
      ],
      a: 0,
      why: ["1 ÷ (1 − 0,2) = 1,25, zodat de som gemiddeld gelijk blijft.", "1 ÷ (1 − 0.2) = 1.25, so the sum stays the same on average."]
    },
    {
      q: ["Welke verandering mag je niet gebruiken om extra voorbeelden van cijfers te maken?", "Which change may you not use to make extra examples of digits?"],
      opts: [
        ["Het cijfer op zijn kop zetten", "Turning the digit upside down"],
        ["Het cijfer een klein beetje draaien", "Rotating the digit a little"],
        ["Het cijfer iets dikker maken", "Making the digit a bit thicker"],
        ["Het cijfer een stukje verschuiven", "Shifting the digit a little"]
      ],
      a: 0,
      why: ["Een 6 op zijn kop is een 9: dan verandert het antwoord.", "A 6 upside down is a 9: then the answer changes."]
    },
    {
      q: ["Wat helpt tegen uit het hoofd leren?", "What helps against learning by heart?"],
      opts: [
        ["Een strafje op grote gewichten", "A penalty on large weights"],
        ["Stoppen als de fout op de aparte stapel weer stijgt", "Stopping when the error on the separate pile rises again"],
        ["Meer en gevarieerdere voorbeelden", "More and more varied examples"],
        ["Het strafje kiezen met de testset", "Choosing the penalty with the test set"],
        ["Langer doorleren nadat de aparte fout al stijgt", "Learning longer after the separate error is already rising"]
      ],
      a: [0, 1, 2],
      why: ["Een strafje, op tijd stoppen en meer variatie houden het netwerk bij het patroon. Instellingen kies je op de validatieset, niet op de testset, en doorleren terwijl de aparte fout stijgt maakt het erger.", "A penalty, stopping in time and more variety keep the network to the pattern. You choose settings on the validation set, not on the test set, and learning on while the separate error rises makes it worse."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Te veel vrijheid laat een netwerk de ruis uit zijn hoofd leren.", "Too much freedom lets a network learn the noise by heart."],
    ["Een strafje op grote gewichten, dropout en meer variatie houden het bij het patroon.", "A penalty on large weights, dropout and more variety keep it to the pattern."],
    ["Je stopt als de fout op de aparte stapel weer stijgt, en kiest het strafje op die stapel.", "You stop when the error on the separate pile rises again, and choose the penalty on that pile."]
  ]
});
