import { les } from '../../les.ts';

export default les({
  slug: "ai-hoe-fout-is-fout",
  titel: ["Hoe fout is fout?", "How wrong is wrong?"],
  doel: ["Leer hoe een AI zijn fout meet als één getal, zodat hij weet of hij beter wordt.", "Learn how an AI measures its mistake as one number, so it knows whether it is getting better."],
  leer: ["De fout is alle verschillen in het kwadraat, opgeteld. Leren is die fout kleiner maken.", "The mistake is all the differences squared, added up. Learning is making that mistake smaller."],
  kaarten: [
    {
      kop: ["Leren is: minder fout", "Learning is: less wrong"],
      tekst: ["Bij Leren van voorbeelden telde het neuron alleen goed of fout. Een echt netwerk wil weten hóé fout het zit. Zegt het 7 en moest het 8 zijn, dan is dat bijna goed. Zegt het 2, dan zit het er ver naast. Dat verschil is de fout. Vergelijk het met het spelletje warm en koud: aan alleen ‘nee’ heb je weinig, maar ‘warmer’ vertelt je dat je de goede kant op gaat. Een netwerk heeft precies dat soort aanwijzing nodig om te weten welke kant het moet schuiven.", "In Learning from examples the neuron only counted right or wrong. A real network wants to know how wrong it is. If it says 7 and it should be 8, that is almost right. If it says 2, it is way off. That difference is the mistake. Compare it with the game hot and cold: just ‘no’ helps little, but ‘warmer’ tells you that you are going the right way. A network needs exactly that kind of hint to know which way to shift."],
      bouwer: ["In getallen: de fout is de voorspelling min het goede antwoord. Zegt het netwerk 7 en moest het 8 zijn, dan is dat 7 − 8 = −1. Bij 2 is het −6. Het minteken zegt dat het te laag zat. Het netwerk weet nu dus twee dingen: welke kant het op moet, en hoe ver.", "In numbers: the error is the prediction minus the right answer. If the network says 7 and it should have been 8, that is 7 − 8 = −1. For 2 it is −6. The minus sign says it was too low. So the network now knows two things: which way to go, and how far."],
      maker: ["Een netwerk geeft een voorspelling ŷ, het goede antwoord is y. Het verschil per voorbeeld is ŷ − y. Een getal dat zegt hoe fout het netwerk in totaal zit, heet de verliesfunctie (loss). Leren is de gewichten zo kiezen dat die zo klein mogelijk wordt.", "A network gives a prediction ŷ, the right answer is y. The difference per example is ŷ − y. A number that says how wrong the network is overall is called the loss function. Learning is choosing the weights so that it becomes as small as possible."]
    },
    {
      kop: ["In het kwadraat", "Squared"],
      tekst: ["Je telt de verschillen op, maar eerst keer zichzelf (in het kwadraat). Dan is te veel net zo fout als te weinig: −2 en +2 worden allebei 4. En een groot verschil telt extra zwaar: 1 wordt 1, maar 3 wordt 9. Zou je de verschillen gewoon optellen, dan vielen −2 en +2 tegen elkaar weg, en leek alles in orde. Door het kwadraat werkt het netwerk het eerst aan zijn grootste missers, en laat het de kleine foutjes nog even liggen.", "You add up the differences, but first you multiply each one by itself (squaring). Then too much is just as wrong as too little: −2 and +2 both become 4. And a big difference counts extra heavily: 1 becomes 1, but 3 becomes 9. If you simply added the differences, −2 and +2 would cancel out, and everything would seem fine. Because of the square, the network works on its biggest misses first, and leaves the small errors for later."],
      bouwer: ["Neem je daarna het gemiddelde over alle voorbeelden, dan heet dat de gemiddelde kwadratische fout (mean squared error, MSE). Met verschillen −2, 2 en 3 krijg je 4 + 4 + 9 = 17, gedeeld door 3 is ongeveer 5,7. De ene fout van 3 telt dus voor meer dan de helft mee.", "If you then take the average over all examples, that is called the mean squared error (MSE). With differences −2, 2 and 3 you get 4 + 4 + 9 = 17, divided by 3 is about 5.7. So the single error of 3 counts for more than half."],
      maker: ["De gebruikelijke fout bij getallen is de som (of het gemiddelde) van de kwadraten: L = Σ (ŷᵢ − yᵢ)². Het kwadraat maakt elk verschil positief en straft grote fouten zwaarder (mean squared error). Bij kiezen tussen klassen gebruik je meestal kruisentropie (cross-entropy).", "The usual loss for numbers is the sum (or mean) of the squares: L = Σ (ŷᵢ − yᵢ)². Squaring makes every difference positive and punishes big errors harder (mean squared error). For choosing between classes you usually use cross-entropy."]
    },
    {
      kop: ["Eén getal om te volgen", "One number to follow"],
      tekst: ["Zo krijgt het hele netwerk één getal: de fout. De rekenregel die dat getal maakt, heet de verliesfunctie. Bij een taalmodel met miljarden gewichten is dat nog steeds zo. Alles wat het leren doet, is dat ene getal steeds een beetje kleiner maken. Makers kijken er tijdens het trainen de hele dag naar in een grafiek. Zakt de lijn, dan leert het; blijft hij vlak, dan is er iets mis of is het klaar. Eén getal vertelt alleen niet waar het netwerk fout zit.", "That way the whole network gets one number: the mistake. The rule that makes that number is called the loss function. In a language model with billions of weights that is still the case. Everything learning does is make that one number a little smaller each time. Makers watch it in a graph all day during training. If the line falls, it is learning; if it stays flat, something is wrong or it is done. One number does not tell you where the network goes wrong, though."],
      bouwer: ["Dat getal heet het verlies (loss). Makers tekenen er twee lijnen van: één voor de trainingsdata en één voor voorbeelden die het netwerk niet oefent. Blijft de eerste dalen terwijl de tweede weer stijgt, dan leert het netwerk uit zijn hoofd. Dat is het moment om te stoppen.", "That number is called the loss. Makers draw two lines of it: one for the training data and one for examples the network does not practise on. If the first keeps falling while the second starts to rise again, the network is learning by heart. That is the moment to stop."],
      maker: ["Training is optimalisatie: zoek de parameters θ waarvoor L(θ) minimaal is. Omdat L één getal is, kun je de helling van L naar elke parameter uitrekenen. Daarover gaan de volgende lessen.", "Training is optimisation: find the parameters θ for which L(θ) is minimal. Because L is a single number, you can compute the slope of L with respect to every parameter. That is what the next lessons are about."]
    },
    {
      kop: ["Reken het na: drie voorbeelden", "Work it out: three examples"],
      tekst: ["Een netwerk voorspelt 7, 5 en 2. De goede antwoorden zijn 8, 5 en 4. De verschillen zijn −1, 0 en −2. In het kwadraat wordt dat 1, 0 en 4. Opgeteld is dat 5, en gedeeld door de drie voorbeelden 1,67. Na een leerstap zegt het netwerk 8, 5 en 3: de fout zakt naar 0,33. Het ene voorbeeld dat er 2 naast zat, bepaalde bijna de hele fout. Het tweede was al goed en trok er niets aan, dus daar hoefde niets te veranderen.", "A network predicts 7, 5 and 2. The right answers are 8, 5 and 4. The differences are −1, 0 and −2. Squared that becomes 1, 0 and 4. Added up that is 5, and divided by the three examples 1.67. After one learning step the network says 8, 5 and 3: the error drops to 0.33. The one example that was 2 off made up almost the whole error. The second was already right and added nothing, so nothing had to change there."],
      bouwer: ["Het gemiddelde van de kwadraten heet de gemiddelde kwadratische fout. Je deelt door het aantal voorbeelden, zodat de fout niet groter wordt alleen omdat je meer voorbeelden hebt.", "The average of the squares is called the mean squared error. You divide by the number of examples, so the error does not grow just because you have more examples."],
      maker: ["MSE = (1/n) × de som van (y − ŷ)². De afgeleide naar ŷ is 2(ŷ − y)/n: hoe verder ernaast, hoe harder de duw terug. Door het kwadraat telt één uitschieter zwaar mee; daarom gebruikt men soms de absolute fout of de Huber-fout.", "MSE = (1/n) × the sum of (y − ŷ)². The derivative with respect to ŷ is 2(ŷ − y)/n: the further off, the harder the push back. Because of the square one outlier counts heavily; that is why people sometimes use the absolute error or the Huber error."]
    },
    {
      kop: ["De fout bij kiezen", "The error when choosing"],
      tekst: ["Bij een vraag als ‘is dit een kat of een hond?’ zegt een netwerk geen getal, maar kansen: 70 procent kat, 30 procent hond. Was het een kat, dan is 70 procent best goed, maar 99 procent was beter. Bij zulke vragen meet je de fout aan de kans die het netwerk aan het goede antwoord gaf: hoe lager die kans, hoe groter de fout. Ook bij een goed antwoord valt er dus nog iets te leren.", "For a question like ‘is this a cat or a dog?’ a network does not give a number, but chances: 70 per cent cat, 30 per cent dog. If it was a cat, 70 per cent is quite good, but 99 per cent would have been better. For such questions you measure the error by the chance the network gave the right answer: the lower that chance, the bigger the error. So even with a right answer there is still something to learn."],
      bouwer: ["Deze fout heet de kruisentropie. Gaf het netwerk het goede antwoord 100 procent, dan is de fout 0. Bij 50 procent is hij 0,69, bij 1 procent al 4,6. Heel zeker zijn en toch fout zitten, wordt dus zwaar bestraft.", "This error is called cross-entropy. If the network gave the right answer 100 per cent, the error is 0. At 50 per cent it is 0.69, at 1 per cent already 4.6. Being very sure and still wrong is punished heavily."],
      maker: ["Kruisentropie = −ln(p), met p de kans voor het goede antwoord. Een taalmodel leert precies hiermee: bij elk stukje tekst is de fout −ln van de kans die het aan het echte volgende stukje gaf. e tot de macht het gemiddelde daarvan heet de perplexiteit.", "Cross-entropy = −ln(p), with p the chance for the right answer. A language model learns with exactly this: for every piece of text the error is −ln of the chance it gave the real next piece. e to the power of the average of that is called the perplexity."]
    },
    {
      kop: ["Reken het na: de fout bij kiezen", "Work it out: the error when choosing"],
      tekst: ["Bij kiezen kijk je hoeveel kans het netwerk aan het goede antwoord gaf. Die kans wordt een fout met deze vraag: hoe vaak moet je 1 door 2,7 delen om bij die kans te komen? Voor 37 procent is dat één keer, dus de fout is 1. Voor 14 procent is het twee keer, dus fout 2. Een kans van 99 procent is al bijna 1: de fout is 0,01. Bij 70 procent is het 0,36 en bij 10 procent 2,3. Hoe kleiner de kans op het goede antwoord, hoe groter de fout. Zeker zijn van iets verkeerds kost dus het meest.", "When choosing, you look at how much chance the network gave to the right answer. That chance becomes an error with this question: how many times must you divide 1 by 2.7 to reach that chance? For 37 per cent that is once, so the error is 1. For 14 per cent it is twice, so error 2. A chance of 99 per cent is almost 1 already: the error is 0.01. At 70 per cent it is 0.36 and at 10 per cent 2.3. The smaller the chance of the right answer, the bigger the error. So being sure of something wrong costs the most."],
      bouwer: ["Dat vaste getal van ongeveer 2,7 heet e. Tellen hoe vaak je erdoor deelt, heet de natuurlijke logaritme, ln. De fout heet kruisentropie: −ln(0,99) = 0,01, −ln(0,7) = 0,36, −ln(0,1) = 2,3. Gaat de kans naar 0, dan gaat de fout naar oneindig.", "That fixed number of about 2.7 is called e. Counting how many times you divide by it is called the natural logarithm, ln. The error is called cross-entropy: −ln(0.99) = 0.01, −ln(0.7) = 0.36, −ln(0.1) = 2.3. If the chance goes to 0, the error goes to infinity."],
      maker: ["Kruisentropie L = −log p(y) is de negatieve log-likelihood van het juiste label. In combinatie met softmax is de gradiënt naar de scores simpelweg p − y. Taalmodellen trainen op precies deze fout, gemiddeld over alle tokens.", "Cross-entropy L = −log p(y) is the negative log-likelihood of the correct label. Combined with softmax the gradient with respect to the scores is simply p − y. Language models train on exactly this error, averaged over all tokens."]
    },
    {
      kop: ["Eén grote misser telt zwaar", "One big miss counts heavily"],
      tekst: ["Door het kwadraat telt een grote misser veel zwaarder dan veel kleine. Negen voorbeelden die er 1 naast zitten, geven samen 9. Eén voorbeeld dat er 10 naast zit, geeft in zijn eentje 100. Het netwerk gaat dan vooral die ene misser oplossen. Is die misser een tikfout in de voorbeelden, dan leert het iets verkeerds. Daarom kijken makers ook naar hun data.", "Because of the square, one big miss counts much more heavily than many small ones. Nine examples that are 1 off give 9 together. One example that is 10 off gives 100 on its own. The network will then mostly try to fix that one miss. If that miss is a typo in the examples, it learns something wrong. That is why makers also look at their data."],
      bouwer: ["Een uitschieter van 10 geeft een kwadratische fout van 100, meer dan negen fouten van 1 samen. Als je de verschillen zonder kwadraat optelt, telt die uitschieter maar 10. Welke fout je kiest, bepaalt dus waar het netwerk zich op richt.", "An outlier of 10 gives a squared error of 100, more than nine errors of 1 together. If you add up the differences without squaring, that outlier only counts 10. The error you choose therefore decides what the network focuses on."],
      maker: ["MSE is gevoelig voor uitschieters; MAE (gemiddelde absolute fout) is robuuster maar heeft een knik in 0. De Huber-fout is kwadratisch dichtbij en lineair verder weg. Met MSE voorspelt een model het gemiddelde, met MAE de mediaan.", "MSE is sensitive to outliers; MAE (mean absolute error) is more robust but has a kink at 0. The Huber loss is quadratic close by and linear further away. With MSE a model predicts the mean, with MAE the median."]
    }
  ],
  proef: {
    w: "fout",
    kop: ["Proefje: leg de beste lijn", "Try it: draw the best line"],
    tekst: ["Vijf punten, en jij legt er een rechte lijn door met een helling en een begin. De rode streepjes zijn de verschillen. De fout is die verschillen in het kwadraat, opgeteld.", "Five points, and you draw a straight line through them with a slope and a start. The red dashes are the differences. The mistake is those differences squared, added up."],
    opdracht: ["Maak de fout zo klein als het kan: 1,25 of minder.", "Make the mistake as small as possible: 1.25 or less."]
  },
  vragen: [
    {
      q: ["Het netwerk zegt 6, het goede antwoord is 4. Hoe groot is de fout in het kwadraat?", "The network says 6, the right answer is 4. How big is the squared mistake?"],
      opts: [
        ["4", "4"],
        ["2", "2"],
        ["−2", "−2"],
        ["36", "36"]
      ],
      a: 0,
      why: ["Het verschil is 2, en 2 × 2 = 4.", "The difference is 2, and 2 × 2 = 4."]
    },
    {
      q: ["Waarom in het kwadraat?", "Why squared?"],
      opts: [
        ["Dan telt te veel net zo als te weinig, en grote fouten tellen zwaarder", "Then too much counts the same as too little, and big mistakes count more"],
        ["Dan wordt de fout kleiner", "Then the mistake gets smaller"],
        ["Dan rekent de computer sneller", "Then the computer calculates faster"],
        ["Dan vallen een even grote plus- en minfout tegen elkaar weg", "Then equally large positive and negative errors cancel out"]
      ],
      a: 0,
      why: ["−2 en +2 worden allebei 4, en 3 telt als 9.", "−2 and +2 both become 4, and 3 counts as 9."]
    },
    {
      q: ["Wat doet leren met de fout?", "What does learning do with the mistake?"],
      opts: [
        ["Het maakt hem stapje voor stapje kleiner", "It makes it smaller step by step"],
        ["Het maakt hem nul in één keer", "It makes it zero in one go"],
        ["Het negeert hem", "It ignores it"],
        ["Het verandert het goede antwoord zodat de voorspelling klopt", "It changes the correct answer to match the prediction"]
      ],
      a: 0,
      why: ["Alle leren draait om dat ene getal omlaag krijgen.", "All learning is about getting that one number down."]
    }
  ],
  kern: [
    ["Een netwerk wil weten hoe fout het zit, niet alleen of het fout is.", "A network wants to know how wrong it is, not just whether it is wrong."],
    ["De fout is alle verschillen in het kwadraat, opgeteld: te veel en te weinig tellen even zwaar.", "The error is all the differences squared and added: too much and too little count equally."],
    ["De rekenregel die dat ene getal maakt, heet de verliesfunctie.", "The rule that produces that one number is called the loss function."]
  ]
});
