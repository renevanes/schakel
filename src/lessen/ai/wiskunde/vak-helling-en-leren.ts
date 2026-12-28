import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-helling-en-leren",
  titel: ["Helling en leren", "Slope and learning"],
  doel: ["Reken uit welke kant een gewicht op moet en hoe groot de stap is, precies zoals een netwerk leert.", "Work out which way a weight must go and how big the step is, exactly the way a network learns."],
  leer: ["De helling van de fout zegt welke kant je op moet; de leersnelheid zegt hoe ver.", "The slope of the error says which way to go; the learning rate says how far."],
  kaarten: [
    {
      kop: ["De fout als een dal", "The error as a valley"],
      tekst: ["Een model voorspelt hoelang een fietsrit duurt. Het doet de afstand keer één gewicht w. Een rit van 1 km duurde in het echt 3 minuten. Het model zegt 1 × w, dus het zit er w − 3 minuten naast. Dat verschil doe je keer zichzelf, en dat is de fout: (w − 3)². Bij w = 5 is de fout 2 × 2 = 4. Bij w = 1 is het verschil −2, en −2 × −2 is ook 4: te laag telt even zwaar als te hoog. Bij w = 3 is de fout 0. Teken je dat, met w onderaan en de fout omhoog, dan krijg je een gladde kom. Leren is: w verschuiven tot je onderin ligt.", "A model predicts how long a bike ride takes. It multiplies the distance by one weight w. A ride of 1 km really took 3 minutes. The model says 1 × w, so it is off by w − 3 minutes. You multiply that difference by itself, and that is the error: (w − 3)². At w = 5 the error is 2 × 2 = 4. At w = 1 the difference is −2, and −2 × −2 is also 4: too low counts as much as too high. At w = 3 the error is 0. If you draw that, with w along the bottom and the error upwards, you get a smooth bowl. Learning is: shifting w until you are at the bottom."],
      bouwer: ["De fout als functie van de gewichten heet de verliesfunctie L(w). Bij één gewicht is het een lijn met een dal; bij twee gewichten een landschap; bij miljarden een landschap dat je niet kunt tekenen, maar waar dezelfde regels gelden.", "The error as a function of the weights is called the loss function L(w). With one weight it is a curve with a valley; with two weights a landscape; with billions a landscape you cannot draw, but where the same rules apply."],
      maker: ["We zoeken w* = argmin L(w). Voor (w − 3)² kun je dat met de hand oplossen, maar voor een netwerk niet: L is niet-convex, met veel dalen en zadels. Daarom gebruik je een herhaalde methode die alleen lokale informatie nodig heeft: de helling.", "We look for w* = argmin L(w). For (w − 3)² you can solve it by hand, but not for a network: L is non-convex, with many valleys and saddles. That is why you use an iterative method that only needs local information: the slope."]
    },
    {
      kop: ["Hoe steil is het hier?", "How steep is it here?"],
      tekst: ["De helling zegt hoeveel de fout verandert bij een klein duwtje. Probeer het bij w = 5, waar de fout 4 is. Maak w 5,01. Het verschil met 3 is dan 2,01, en de fout 2,01 × 2,01 = 4,04. Een duwtje van 0,01 geeft dus 0,04 erbij: 4 keer zoveel. De helling is 4. Doe je dit op andere plekken, dan zie je steeds hetzelfde: de helling is 2 keer de afstand tot 3, dus 2 × (w − 3). Bij w = 1 is dat −4: de fout daalt naar rechts, dus daar moet w omhoog. Op de bodem is de helling 0.", "The slope says how much the error changes with a small nudge. Try it at w = 5, where the error is 4. Make w 5.01. The difference from 3 is then 2.01, and the error 2.01 × 2.01 = 4.04. So a nudge of 0.01 adds 0.04: 4 times as much. The slope is 4. If you do this in other places, you keep seeing the same thing: the slope is 2 times the distance to 3, so 2 × (w − 3). At w = 1 that is −4: the error falls to the right, so there w must go up. At the bottom the slope is 0."],
      bouwer: ["Die helling heet de afgeleide, dL/dw. Positief: naar links. Negatief: naar rechts. Nul: je staat op een bodem (of een top). Voor xⁿ is de afgeleide n·xⁿ⁻¹, dus (w − 3)² geeft 2(w − 3).", "That slope is called the derivative, dL/dw. Positive: go left. Negative: go right. Zero: you are at a bottom (or a top). For xⁿ the derivative is n·xⁿ⁻¹, so (w − 3)² gives 2(w − 3)."],
      maker: ["dL/dw = lim (L(w + h) − L(w)) ÷ h voor h → 0. Je kunt het numeriek controleren: (L(5,001) − L(5)) ÷ 0,001 ≈ 4,001. Die controle, gradient checking, gebruiken ontwikkelaars om fouten in zelfgeschreven afgeleiden te vinden.", "dL/dw = lim (L(w + h) − L(w)) ÷ h for h → 0. You can check it numerically: (L(5.001) − L(5)) ÷ 0.001 ≈ 4.001. Developers use that check, gradient checking, to find mistakes in derivatives they wrote themselves."]
    },
    {
      kop: ["Eén stap bergafwaarts", "One step downhill"],
      tekst: ["De nieuwe w is de oude w min een klein getal keer de helling. Met dat kleine getal 0,1: 5 − 0,1 × 4 = 4,6. De fout was 4 en is nu (4,6 − 3)² = 2,56. Elke stap herhaal je hetzelfde: helling uitrekenen, een stukje terug, opnieuw. Dat kleine getal heet de leersnelheid. Omdat de helling vlakker wordt vlak bij de bodem, worden de stappen vanzelf kleiner: na 4,6 volgt 4,28, en dan ongeveer 4,02.", "The new w is the old w minus a small number times the slope. With that small number 0.1: 5 − 0.1 × 4 = 4.6. The error was 4 and is now (4.6 − 3)² = 2.56. Every step you repeat the same thing: work out the slope, go back a little, again. That small number is called the learning rate. Because the slope gets flatter near the bottom, the steps become smaller by themselves: after 4.6 comes 4.28, and then about 4.02."],
      bouwer: ["Dit is gradient descent: w ← w − η · dL/dw. Het kleine getal η heet de leersnelheid. Na stap twee: helling 3,2, w = 4,28, fout 1,64. De afstand tot 3 wordt elke stap 0,8 keer zo groot.", "This is gradient descent: w ← w − η · dL/dw. The small number η is called the learning rate. After step two: slope 3.2, w = 4.28, error 1.64. The distance to 3 becomes 0.8 times as big every step."],
      maker: ["Voor deze parabool geldt w − 3 ← (1 − 2η)(w − 3): de fout krimpt meetkundig met factor (1 − 2η)². Bij η = 0,1 is dat 0,64 per stap, dus na 10 stappen is de fout 4 × 0,64¹⁰ ≈ 0,005. In het algemeen hangt de beste η af van de kromming van L.", "For this parabola w − 3 ← (1 − 2η)(w − 3): the error shrinks geometrically by a factor (1 − 2η)². At η = 0.1 that is 0.64 per step, so after 10 steps the error is 4 × 0.64¹⁰ ≈ 0.005. In general the best η depends on the curvature of L."]
    },
    {
      kop: ["Te grote stappen", "Steps that are too big"],
      tekst: ["Neem je stappen te groot, dan spring je over de bodem heen. Met 1,1 in plaats van 0,1: 5 − 1,1 × 4 = 0,6. Dat is verder van 3 dan eerst. De volgende stap springt nog verder terug. De fout wordt steeds groter in plaats van kleiner. Reken maar na: vanaf 0,6 is de helling −4,8, en kom je uit op 5,88. Een maker ziet dat in de grafiek van de fout: die schiet omhoog in plaats van te zakken, en dan stopt de training.", "If you take steps that are too big, you jump over the bottom. With 1.1 instead of 0.1: 5 − 1.1 × 4 = 0.6. That is further from 3 than before. The next step jumps back even further. The error keeps getting bigger instead of smaller. Just check: from 0.6 the slope is −4.8, and you end up at 5.88. A maker sees that in the graph of the error: it shoots up instead of falling, and then the training is stopped."],
      bouwer: ["Met η = 1,1 is de factor 1 − 2,2 = −1,2: de afstand wordt elke stap 1,2 keer zo groot en wisselt van kant. Dat heet divergeren. Te klein is ook slecht: met η = 0,001 duurt het duizenden stappen.", "With η = 1.1 the factor is 1 − 2.2 = −1.2: the distance becomes 1.2 times as big every step and switches sides. That is called diverging. Too small is also bad: with η = 0.001 it takes thousands of steps."],
      maker: ["Stabiel als |1 − ηk| < 1, met k de kromming (tweede afgeleide, hier 2): dus η < 2 ÷ k = 1. Bij een netwerk verschilt de kromming per richting; de steilste richting bepaalt de grens. Daarom start men met een opwarmfase en laat men η daarna langzaam dalen (schema met cosinus).", "Stable if |1 − ηk| < 1, with k the curvature (second derivative, here 2): so η < 2 ÷ k = 1. In a network the curvature differs per direction; the steepest direction sets the limit. That is why training starts with a warm-up phase and then slowly lowers η (cosine schedule)."]
    },
    {
      kop: ["Helling door een ketting heen", "Slope through a chain"],
      tekst: ["In een netwerk werkt een gewicht via tussenstappen. Neem een rit van 3 km die in het echt 6 minuten duurde. Het model zegt y = 3 × w. Bij w = 3 is dat 9 minuten: 3 te veel, dus de fout is 3 × 3 = 9. Hoe gevoelig is de fout voor y? Weer 2 keer het verschil: 2 × 3 = 6. Hoe gevoelig is y voor w? Maak je w 1 groter, dan wordt y 3 groter: dus 3. Samen: 6 × 3 = 18. Het is als tandwielen: draait het ene drie keer zo snel als het vorige, dan werkt elk duwtje drie keer zo hard door.", "In a network a weight works through intermediate steps. Take a ride of 3 km that really took 6 minutes. The model says y = 3 × w. At w = 3 that is 9 minutes: 3 too many, so the error is 3 × 3 = 9. How sensitive is the error to y? Again 2 times the difference: 2 × 3 = 6. How sensitive is y to w? If you make w 1 bigger, y becomes 3 bigger: so 3. Together: 6 × 3 = 18. It is like gears: if one turns three times as fast as the previous one, every nudge comes through three times as hard."],
      bouwer: ["Dit is de kettingregel: dL/dw = dL/dy × dy/dw. Terugrekenen (backpropagation) past hem laag voor laag toe, van de uitgang terug naar de ingang. Elke laag geeft de helling door aan de laag ervoor.", "This is the chain rule: dL/dw = dL/dy × dy/dw. Backpropagation applies it layer by layer, from the output back to the input. Every layer passes the slope on to the layer before it."],
      maker: ["Voor een laag y = W·x geldt ∂L/∂W = (∂L/∂y)·xᵀ en ∂L/∂x = Wᵀ·(∂L/∂y). Terugrekenen kost ongeveer twee keer zoveel rekenwerk als vooruit, en je moet alle tussenuitkomsten bewaren: daarom kost trainen veel meer geheugen dan gebruiken.", "For a layer y = W·x, ∂L/∂W = (∂L/∂y)·xᵀ and ∂L/∂x = Wᵀ·(∂L/∂y). Backpropagation costs about twice as much work as the forward pass, and you must keep all intermediate results: that is why training costs much more memory than using a model."]
    },
    {
      kop: ["Miljarden hellingen tegelijk", "Billions of slopes at once"],
      tekst: ["Een echt model heeft miljarden gewichten. Voor elk gewicht reken je een eigen helling uit en zet je een eigen stapje. De fout over alle voorbeelden uitrekenen duurt te lang, dus je neemt telkens een groepje van bijvoorbeeld 32 voorbeelden. Dat is iets minder precies, maar veel sneller. De route naar beneden wordt daardoor een beetje wiebelig, maar dat helpt soms zelfs om uit een klein kuiltje te komen.", "A real model has billions of weights. For every weight you work out its own slope and take its own small step. Working out the error over all examples takes too long, so each time you take a group of, say, 32 examples. That is a bit less precise, but much faster. The way down gets a little wobbly as a result, but that sometimes even helps to get out of a small dip."],
      bouwer: ["Alle hellingen samen heten de gradiënt: een vector zo lang als het aantal gewichten. Een groepje voorbeelden heet een minibatch; leren met minibatches heet stochastic gradient descent (SGD). Bijna alle modellen gebruiken een slimmere variant: Adam.", "All the slopes together are called the gradient: a vector as long as the number of weights. A group of examples is called a minibatch; learning with minibatches is called stochastic gradient descent (SGD). Almost all models use a smarter variant: Adam."],
      maker: ["Adam houdt per gewicht een lopend gemiddelde bij van de helling (m, momentum) en van de helling in het kwadraat (v), en stapt met η · m ÷ (√v + ε). Zo krijgt elk gewicht zijn eigen stapgrootte. Daardoor bewaar je per parameter drie getallen extra, wat het geheugen voor trainen nog eens verdubbelt.", "Adam keeps a running average per weight of the slope (m, momentum) and of the slope squared (v), and steps with η · m ÷ (√v + ε). That way every weight gets its own step size. Because of that you store three extra numbers per parameter, which doubles the memory for training again."]
    },
    {
      kop: ["Reken het na: twee gewichten tegelijk", "Work it out: two weights at once"],
      tekst: ["Stel dat de fout (a − 1)² + (b − 2)² is, en je begint bij a = 3 en b = 0. De fout is dan 4 + 4 = 8. De helling voor a is 2 × (3 − 1) = 4, voor b is het 2 × (0 − 2) = −4. Met stapgrootte 0,25 wordt a gelijk aan 3 − 1 = 2, en b gelijk aan 0 + 1 = 1. De fout is nu 1 + 1 = 2. Van 8 naar 2 in één stap: beide gewichten kwamen dichter bij hun eigen bodem, elk met zijn eigen helling.", "Suppose the error is (a − 1)² + (b − 2)², and you start at a = 3 and b = 0. The error is then 4 + 4 = 8. The slope for a is 2 × (3 − 1) = 4, for b it is 2 × (0 − 2) = −4. With step size 0.25, a becomes 3 − 1 = 2, and b becomes 0 + 1 = 1. The error is now 1 + 1 = 2. From 8 to 2 in one step: both weights came closer to their own bottom, each with its own slope."],
      bouwer: ["Elk gewicht krijgt zijn eigen helling: 4 voor a, −4 voor b. De stap is voor beide 0,25 keer de helling, in tegengestelde richting. a gaat omlaag, b omhoog, en de fout zakt van 8 naar 2. Zo werkt het ook met miljarden gewichten.", "Each weight gets its own slope: 4 for a, −4 for b. The step for both is 0.25 times the slope, in the opposite direction. a goes down, b goes up, and the error drops from 8 to 2. It works the same with billions of weights."],
      maker: ["∇f(a, b) = (2(a − 1), 2(b − 2)) = (4, −4) in (3, 0). Met η = 0,25 is de update (a, b) ← (3, 0) − 0,25 · (4, −4) = (2, 1), en f daalt van 8 naar 2. Omdat f een rond dal is, wijst −∇f precies naar het minimum.", "∇f(a, b) = (2(a − 1), 2(b − 2)) = (4, −4) at (3, 0). With η = 0.25 the update is (a, b) ← (3, 0) − 0.25 · (4, −4) = (2, 1), and f drops from 8 to 2. Because f is a round valley, −∇f points exactly at the minimum."]
    }
  ],
  proef: {
    w: "helling",
    kop: ["Proefje: loop het dal in", "Try it: walk into the valley"],
    tekst: ["Je begint bij w = 5 in het dal (w − 3)². Kies een leersnelheid en zet stappen. Kijk bij elke stap naar de helling, de nieuwe w en de fout.", "You start at w = 5 in the valley (w − 3)². Choose a learning rate and take steps. At every step look at the slope, the new w and the error."],
    opdracht: ["Kom binnen 0,1 van de bodem bij w = 3.", "Get within 0.1 of the bottom at w = 3."]
  },
  vragen: [
    {
      q: ["De fout is (w − 3)². Wat is de helling bij w = 4?", "The error is (w − 3)². What is the slope at w = 4?"],
      opts: [
        ["2", "2"],
        ["1", "1"],
        ["4", "4"],
        ["−2", "−2"]
      ],
      a: 0,
      why: ["De helling is 2 × (w − 3) = 2 × 1 = 2.", "The slope is 2 × (w − 3) = 2 × 1 = 2."]
    },
    {
      q: ["w = 5, helling 4, leersnelheid 0,25. Wat is de nieuwe w?", "w = 5, slope 4, learning rate 0.25. What is the new w?"],
      opts: [
        ["4", "4"],
        ["6", "6"],
        ["4,75", "4.75"],
        ["1", "1"]
      ],
      a: 0,
      why: ["5 − 0,25 × 4 = 5 − 1 = 4.", "5 − 0.25 × 4 = 5 − 1 = 4."]
    },
    {
      q: ["y = 2 × w en de fout is y². Wat is de helling van de fout naar w bij w = 1?", "y = 2 × w and the error is y². What is the slope of the error with respect to w at w = 1?"],
      opts: [
        ["8", "8"],
        ["4", "4"],
        ["2", "2"],
        ["16", "16"]
      ],
      a: 0,
      why: ["y = 2, dus de fout verandert met 2 × 2 = 4 per y, en y met 2 per w: 4 × 2 = 8.", "y = 2, so the error changes by 2 × 2 = 4 per y, and y by 2 per w: 4 × 2 = 8."]
    },
    {
      q: ["Waarom leert een model met groepjes van 32 voorbeelden in plaats van alle voorbeelden tegelijk?", "Why does a model learn with groups of 32 examples instead of all examples at once?"],
      opts: [
        ["Het is veel sneller, en de helling is toch bijna goed", "It is much faster, and the slope is still nearly right"],
        ["Anders vergeet het de eerste voorbeelden voor het klaar is", "Otherwise it forgets the first examples before it is done"],
        ["Grote groepen geven altijd een verkeerde helling", "Large groups always give a slope in the wrong direction"],
        ["Het model kan maar 32 getallen tegelijk onthouden", "The model can only remember 32 numbers at a time"]
      ],
      a: 0,
      why: ["Een groepje geeft een goede schatting van de helling voor veel minder rekenwerk per stap.", "A group gives a good estimate of the slope for much less work per step."]
    }
  ],
  kern: [
    ["De helling van de fout zegt welke kant je op moet.", "The slope of the error says which way to go."],
    ["Een stap: nieuwe w is oude w min leersnelheid keer helling.", "One step: new w is old w minus learning rate times slope."],
    ["Door een ketting van stappen vermenigvuldig je de hellingen: de kettingregel.", "Through a chain of steps you multiply the slopes: the chain rule."]
  ]
});
