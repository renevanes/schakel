import { les } from '../../les.ts';

export default les({
  slug: "ai-wat-is-een-gewicht",
  titel: ["Wat is een gewicht?", "What is a weight?"],
  doel: ["Begrijp wat de getallen in een neuron betekenen: hoe zwaar elke ingang meetelt, en waarom daar alle kennis van een AI in zit.", "Understand what the numbers in a neuron mean: how heavily each input counts, and why all the knowledge of an AI sits in them."],
  leer: ["Een gewicht zegt hoe zwaar een ingang meetelt: groot, klein, nul of negatief. Samen met de drempel bepalen de gewichten wat een neuron doet, en leren is gewichten bijstellen.", "A weight says how heavily an input counts: big, small, zero or negative. Together with the threshold the weights decide what a neuron does, and learning means adjusting weights."],
  kaarten: [
    {
      kop: ["Een woord van de weegschaal", "A word from the scales"],
      tekst: ["Je kent het van school: een proefwerk telt vaak zwaarder dan een overhoring. Haal je een 6 voor de overhoring en een 8 voor het proefwerk, dat drie keer telt, dan is je gemiddelde (6 + 3 × 8) ÷ 4 = 7,5. Dat 3 keer is een gewicht: het zegt hoe zwaar iets meetelt. In een neuron heeft elke ingang zo’n gewicht. Zonder gewicht was het gewoon een 7 geweest.", "You know it from school: a test often counts more than a quiz. If you get a 6 for the quiz and an 8 for the test, which counts three times, your average is (6 + 3 × 8) ÷ 4 = 7.5. That 3 times is a weight: it says how heavily something counts. In a neuron every input has such a weight. Without the weight it would simply have been a 7."],
      bouwer: ["Dit heet een gewogen gemiddelde. Een neuron maakt een gewogen som: elke ingang keer zijn gewicht, opgeteld. Het deelt niet door het totaal van de gewichten; in plaats daarvan vergelijkt het de som met een drempel.", "This is called a weighted average. A neuron makes a weighted sum: every input times its weight, added up. It does not divide by the total of the weights; instead it compares the sum with a threshold."],
      maker: ["De gewogen som w·x = Σ wᵢxᵢ is het inwendig product van de gewichtsvector en de invoervector. Meetkundig is het de lengte van x langs de richting van w, keer de lengte van w. Het neuron meet dus hoe ver de invoer de kant van w op wijst.", "The weighted sum w·x = Σ wᵢxᵢ is the dot product of the weight vector and the input vector. Geometrically it is the length of x along the direction of w, times the length of w. So the neuron measures how far the input points in the direction of w."]
    },
    {
      kop: ["Zwaar, licht of helemaal niet", "Heavy, light or not at all"],
      tekst: ["Een gewicht van 3 betekent: deze ingang telt drie keer zo zwaar als een ingang met gewicht 1. Een gewicht van 0,5 telt maar half. En een gewicht van 0 betekent: deze ingang doet er niet toe, het neuron negeert hem helemaal. Zo kiest een neuron waar het op let, net zoals jij bij een kat op de oren let en niet op de achtergrond. Die keuze zit helemaal in de getallen.", "A weight of 3 means: this input counts three times as much as an input with weight 1. A weight of 0.5 counts only half. And a weight of 0 means: this input does not matter, the neuron ignores it completely. That is how a neuron chooses what it pays attention to, just like you look at the ears of a cat and not at the background. That choice is entirely in the numbers."],
      bouwer: ["Hoe groter het gewicht, hoe meer invloed die ingang heeft op de uitgang. Gewichten zijn meestal geen hele getallen maar kommagetallen zoals 0,37. In een getraind netwerk zijn veel gewichten bijna 0.", "The bigger the weight, the more influence that input has on the output. Weights are usually not whole numbers but decimals like 0.37. In a trained network many weights are almost 0."],
      maker: ["De invloed van ingang i op de som is precies ∂(w·x)/∂xᵢ = wᵢ. Let op: dat geldt alleen als de ingangen op dezelfde schaal liggen. Een ingang in millimeters krijgt een veel kleiner gewicht dan dezelfde ingang in meters. Daarom normaliseert men ingangen vóór het trainen.", "The influence of input i on the sum is exactly ∂(w·x)/∂xᵢ = wᵢ. Note: that only holds if the inputs are on the same scale. An input in millimetres gets a much smaller weight than the same input in metres. That is why inputs are normalised before training."]
    },
    {
      kop: ["Gewichten die afremmen", "Weights that hold back"],
      tekst: ["Een gewicht kan ook negatief zijn. Dan trekt de ingang iets af van de som. In het fietsmodel telt regen −3. Schijnt de zon (2) en is het warm (1), maar regent het ook? Dan is de som 2 + 1 − 3 = 0, en zegt het model nee. Eén negatieve ingang kan dus een hoop positieve ingangen tegenhouden. Net als bij een picknick: lekker eten en leuke mensen, maar één onweersbui en je blijft thuis.", "A weight can also be negative. Then the input subtracts something from the sum. In the cycling model rain counts −3. Is the sun shining (2) and is it warm (1), but is it also raining? Then the sum is 2 + 1 − 3 = 0, and the model says no. So one negative input can hold back a lot of positive inputs. Just like a picnic: good food and nice people, but one thunderstorm and you stay at home."],
      bouwer: ["Een positief gewicht heet ook wel stimulerend, een negatief gewicht remmend, net als bij zenuwcellen. Het teken zegt of de som omhoog of omlaag gaat, de grootte zegt hoeveel.", "A positive weight is also called excitatory, a negative weight inhibitory, just like with nerve cells. The sign says whether the sum goes up or down, the size says by how much."],
      maker: ["Met alleen positieve gewichten kan een drempelneuron alleen monotone functies maken: meer ingangen aan maakt het antwoord nooit van ja naar nee. Negatieve gewichten zijn nodig voor NIET (NOT) en, in lagen, voor ANDERS (XOR).", "With only positive weights a threshold neuron can only make monotone functions: more inputs on never changes the answer from yes to no. Negative weights are needed for NOT and, in layers, for XOR."]
    },
    {
      kop: ["De drempel: hoe streng is het neuron?", "The threshold: how strict is the neuron?"],
      tekst: ["Naast de gewichten heeft een neuron een drempel: vanaf welke som het ja zegt. Met dezelfde gewichten maakt de drempel een groot verschil. Drie ingangen die elk 1 tellen: met drempel 1 is één ingang aan al genoeg, met drempel 3 moeten ze alle drie aan. Een lage drempel maakt het neuron makkelijk, een hoge drempel streng. Het is de lat bij hoogspringen: dezelfde sprong, een andere uitslag.", "Besides the weights a neuron has a threshold: from which sum it says yes. With the same weights the threshold makes a big difference. Three inputs that each count 1: with threshold 1 one input on is already enough, with threshold 3 all three must be on. A low threshold makes the neuron easy-going, a high threshold strict. It is the bar in a high jump: the same jump, a different result."],
      bouwer: ["In de meeste AI schrijft men de drempel als een extra getal dat bij de som wordt opgeteld: de bias. Een drempel van 2 is hetzelfde als een bias van −2 en dan vergelijken met 0. Ook de bias wordt geleerd, net als de gewichten.", "In most AI the threshold is written as an extra number added to the sum: the bias. A threshold of 2 is the same as a bias of −2 and then comparing with 0. The bias is learned too, just like the weights."],
      maker: ["Met de bias als gewicht w₀ op een vaste ingang x₀ = 1 wordt het neuron y = φ(w·x) met één vector. Meetkundig schuift de bias de grens w·x + b = 0 evenwijdig op, terwijl de gewichten de richting van die grens bepalen.", "With the bias as a weight w₀ on a fixed input x₀ = 1 the neuron becomes y = φ(w·x) with one vector. Geometrically the bias shifts the boundary w·x + b = 0 in parallel, while the weights decide the direction of that boundary."]
    },
    {
      kop: ["In de gewichten zit de kennis", "The knowledge is in the weights"],
      tekst: ["Na het trainen zit alles wat een model weet in zijn gewichten. Bij het fietsmodel kun je het nog lezen: regen −3 zegt dat regen de doorslag geeft, zon 2 zegt dat zon belangrijker is dan warmte. Bij een groot model zijn het miljarden getallen. Die kun je niet meer één voor één lezen, maar het idee is hetzelfde. Net zoals je een druppel begrijpt en de zee ook gewoon water is.", "After training everything a model knows sits in its weights. With the cycling model you can still read it: rain −3 says rain is decisive, sun 2 says sun matters more than warmth. With a big model it is billions of numbers. You can no longer read them one by one, but the idea is the same. Just as you understand a drop, and the sea is simply water too."],
      bouwer: ["De gewichten en drempels samen heten de parameters van het model. Een model downloaden is die getallen ophalen. Uitzoeken wat de gewichten van een groot model betekenen, is een eigen onderzoeksgebied: uitlegbare AI.", "The weights and thresholds together are called the parameters of the model. Downloading a model means fetching those numbers. Working out what the weights of a big model mean is a research field of its own: explainable AI."],
      maker: ["Kennis zit verspreid: één begrip gebruikt veel gewichten en één gewicht draagt bij aan veel begrippen (superpositie). Onderzoek naar mechanistische interpreteerbaarheid probeert met methoden als sparse autoencoders de richtingen te vinden die met herkenbare begrippen overeenkomen.", "Knowledge is spread out: one concept uses many weights and one weight contributes to many concepts (superposition). Research into mechanistic interpretability tries to find, with methods like sparse autoencoders, the directions that correspond to recognisable concepts."]
    },
    {
      kop: ["Hoe gewichten ontstaan", "How weights come about"],
      tekst: ["Aan het begin staan alle gewichten op een toevallig klein getal of op 0. Het neuron geeft dan maar wat antwoorden. Bij elke fout schuift het de gewichten een klein stapje. Zei het nee op een fietsdag met zon? Dan gaat het gewicht van zon een stapje omhoog, bijvoorbeeld van 0 naar 1. Na honderden kleine stapjes kloppen de antwoorden. Niemand koos ze; ze zijn zo gegroeid.", "At the start all weights are set to a small random number or to 0. The neuron then just gives any answers. At every mistake it moves the weights a small step. Did it say no on a cycling day with sun? Then the weight of sun goes up a step, for example from 0 to 1. After hundreds of small steps the answers are right. Nobody chose them; they grew that way."],
      bouwer: ["Dit heet trainen. Hoe groot elk stapje is, heet de leersnelheid. Willekeurig beginnen is nodig in netwerken met lagen: als alle gewichten gelijk beginnen, leren alle neuronen in een laag precies hetzelfde.", "This is called training. How big each step is, is called the learning rate. Starting randomly is needed in networks with layers: if all weights start equal, all neurons in a layer learn exactly the same thing."],
      maker: ["De perceptronregel is w ← w + η·(doel − y)·x. Moderne netwerken gebruiken w ← w − η·∂L/∂w met een gladde verliesfunctie L. Startwaarden worden zo gekozen dat signalen niet uitdoven of ontploffen door de lagen heen, bijvoorbeeld met variantie 2 ÷ n bij ReLU (He-initialisatie).", "The perceptron rule is w ← w + η·(target − y)·x. Modern networks use w ← w − η·∂L/∂w with a smooth loss function L. Starting values are chosen so that signals do not die out or explode through the layers, for example with variance 2 ÷ n for ReLU (He initialisation)."]
    },
    {
      kop: ["Hoeveel gewichten zijn er?", "How many weights are there?"],
      tekst: ["Het fietsmodel heeft 3 gewichten en een drempel. Een netwerk dat cijfers van 25 vakjes leest, met 10 neuronen in een laag, heeft al 25 × 10 = 250 gewichten. Een chatbot heeft er miljarden. Elk gewicht is een getal van een paar bytes, dus samen vullen ze een bestand van vele gigabytes. Dat verklaart waarom je het fietsmodel in je hoofd kunt narekenen, en een chatbot een gebouw vol computers nodig heeft.", "The cycling model has 3 weights and a threshold. A network that reads digits of 25 squares, with 10 neurons in a layer, already has 25 × 10 = 250 weights. A chatbot has billions. Every weight is a number of a few bytes, so together they fill a file of many gigabytes. That explains why you can check the cycling model in your head, while a chatbot needs a building full of computers."],
      bouwer: ["Tussen twee lagen is elk neuron met elk neuron verbonden, dus het aantal gewichten is het product van de twee laaggroottes. Daarom groeien netwerken zo snel: twee lagen van 1000 neuronen hebben samen al een miljoen gewichten.", "Between two layers every neuron is connected to every neuron, so the number of weights is the product of the two layer sizes. That is why networks grow so fast: two layers of 1000 neurons already have a million weights together."],
      maker: ["Een volledig verbonden laag van n naar m heeft n·m gewichten plus m biases. Bij een taalmodel zitten de meeste gewichten in de voedingslagen (ongeveer 8d² per blok) en de aandachtstabellen (4d² per blok), met d de breedte van het model.", "A fully connected layer from n to m has n·m weights plus m biases. In a language model most weights sit in the feed-forward layers (about 8d² per block) and the attention tables (4d² per block), with d the width of the model."]
    },
    {
      kop: ["Gewichten als plaatje", "Weights as a picture"],
      tekst: ["Stel, één neuron moet een 1 herkennen in een tekening van 25 vakjes. Het heeft dan 25 gewichten, één per vakje. Zet die gewichten weer in een vierkant van 5 bij 5, en kleur grote gewichten donker. Je ziet dan een streep in het midden: daar let het neuron op. Vakjes aan de zijkant hebben een negatief gewicht. Een inktvlek daar maakt een 1 dus minder waarschijnlijk.", "Suppose one neuron has to recognise a 1 in a drawing of 25 squares. It then has 25 weights, one per square. Put those weights back into a square of 5 by 5, and colour big weights dark. You then see a stripe in the middle: that is what the neuron looks at. Squares at the side have a negative weight. So an ink stain there makes a 1 less likely."],
      bouwer: ["Zo’n kleurenkaart van gewichten laat zien waar een neuron op let. Bij één neuron op pixels lijkt hij op een gemiddelde 1, min een gemiddelde 0.", "Such a colour map of weights shows what a neuron looks at. With one neuron on pixels it looks like an average 1, minus an average 0."],
      maker: ["Voor een lineaire classificator op pixels is de gewichtsvector zelf een sjabloon: het inproduct meet hoeveel de invoer op dat sjabloon lijkt. In diepere lagen werkt dat niet meer zo, omdat die lagen op kenmerken van kenmerken rekenen.", "For a linear classifier on pixels the weight vector itself is a template: the dot product measures how much the input resembles that template. In deeper layers this no longer works like that, because those layers calculate on features of features."]
    },
    {
      kop: ["Te grote gewichten", "Weights that are too big"],
      tekst: ["Een neuron dat zijn oefenvoorbeelden uit zijn hoofd leert, krijgt vaak heel grote gewichten. Dan maakt een piepklein verschil in de invoer meteen een groot verschil in het antwoord. Dat is onrustig. Daarom straffen makers grote gewichten een beetje af tijdens het trainen. Het neuron zoekt dan een oplossing met kleine, rustige gewichten. Rustig raadt beter dan fanatiek.", "A neuron that learns its practice examples by heart often gets very big weights. Then a tiny difference in the input immediately makes a big difference in the answer. That is unsteady. That is why makers punish big weights a little during training. The neuron then looks for a solution with small, calm weights. Calm guesses better than fierce."],
      bouwer: ["Dat afstraffen heet regularisatie. Bij elke stap krimpt elk gewicht een heel klein beetje, behalve als de voorbeelden het echt groot nodig hebben. Alleen belangrijke gewichten blijven groot.", "That punishing is called regularisation. At every step every weight shrinks a tiny bit, unless the examples really need it to be big. Only important weights stay big."],
      maker: ["Bij L2-regularisatie tel je λ·Σw² op bij de fout. Bij gradiëntafdaling komt dat neer op w ← w − η·(∂L/∂w + 2λw): elk gewicht krimpt met een vaste factor per stap (weight decay).", "With L2 regularisation you add λ·Σw² to the error. With gradient descent that comes down to w ← w − η·(∂L/∂w + 2λw): every weight shrinks by a fixed factor per step (weight decay)."]
    }
  ],
  proef: {
    w: "weegschaal",
    kop: ["Proefje: vind de gewichten", "Try it: find the weights"],
    tekst: ["Noor fietst als het niet regent en de zon schijnt of het warm is. Het neuron zegt ja vanaf een som van 1. Schuif de drie gewichten en kijk op hoeveel van de acht soorten dagen het neuron hetzelfde zegt als Noor.", "Noor cycles when it is not raining and the sun is shining or it is warm. The neuron says yes from a sum of 1. Slide the three weights and see on how many of the eight kinds of days the neuron says the same as Noor."],
    opdracht: ["Laat het neuron alle acht dagen goed voorspellen.", "Make the neuron predict all eight days correctly."]
  },
  vragen: [
    {
      q: ["Een overhoring telt 1 keer, een proefwerk 3 keer. Je haalt een 6 en een 8. Wat is je gemiddelde?", "A quiz counts once, a test three times. You get a 6 and an 8. What is your average?"],
      opts: [
        ["7,5", "7.5"],
        ["6,5", "6.5"],
        ["7", "7"],
        ["30", "30"]
      ],
      a: 0,
      why: ["(6 + 3 × 8) ÷ 4 = 30 ÷ 4 = 7,5.", "(6 + 3 × 8) ÷ 4 = 30 ÷ 4 = 7.5."]
    },
    {
      q: ["Een ingang heeft gewicht 0. Wat doet het neuron met die ingang?", "An input has weight 0. What does the neuron do with that input?"],
      opts: [
        ["Het negeert hem", "It ignores it"],
        ["Het telt hem dubbel", "It counts it double"],
        ["Het zegt altijd nee", "It always says no"],
        ["Het zegt altijd ja", "It always says yes"]
      ],
      a: 0,
      why: ["Elke waarde keer 0 is 0, dus de ingang verandert de som niet.", "Any value times 0 is 0, so the input does not change the sum."]
    },
    {
      q: ["Gewichten 1, 1 en 1. Bij welke drempel zegt het neuron alleen ja als alle drie de ingangen aan staan?", "Weights 1, 1 and 1. At which threshold does the neuron only say yes when all three inputs are on?"],
      opts: [
        ["3", "3"],
        ["1", "1"],
        ["2", "2"],
        ["0", "0"]
      ],
      a: 0,
      why: ["Alleen met alle drie aan wordt de som 3.", "Only with all three on does the sum become 3."]
    },
    {
      q: ["Waar zit na het trainen de kennis van een model?", "Where does the knowledge of a model sit after training?"],
      opts: [
        ["In de gewichten", "In the weights"],
        ["In de voorbeelden, die het model steeds opnieuw leest", "In the examples, which the model reads over and over"],
        ["In een lijst met regels die mensen schreven", "In a list of rules people wrote"],
        ["Nergens, het raadt", "Nowhere, it guesses"]
      ],
      a: 0,
      why: ["Het trainen heeft de gewichten zo ingesteld dat de antwoorden kloppen. Daarna heeft het model de voorbeelden niet meer nodig.", "Training set the weights so that the answers are right. After that the model no longer needs the examples."]
    }
  ],
  kern: [
    ["Een gewicht zegt hoe zwaar een ingang meetelt: groot, klein, nul of negatief.", "A weight says how heavily an input counts: large, small, zero or negative."],
    ["De drempel bepaalt vanaf welke som het neuron ja zegt.", "The threshold decides from which sum the neuron says yes."],
    ["Na het trainen zit alles wat een model weet in zijn gewichten.", "After training, everything a model knows is in its weights."]
  ]
});
