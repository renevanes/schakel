import { les } from '../../les.ts';

export default les({
  slug: "ai-lagen-van-neuronen",
  titel: ["Lagen van neuronen", "Layers of neurons"],
  doel: ["Ontdek waarom één neuron geen ANDERS (XOR) kan zijn, en drie neuronen in twee lagen wel.", "Discover why one neuron cannot be an XOR, and three neurons in two layers can."],
  leer: ["Neuronen in lagen achter elkaar kunnen veel meer dan één neuron alleen.", "Neurons in layers one after another can do much more than one neuron alone."],
  kaarten: [
    {
      kop: ["Wat één neuron niet kan", "What one neuron cannot do"],
      tekst: ["Een ANDERS-poort (XOR) zegt ja als precies één van de twee ingangen aan staat. Probeer dat met één neuron: welke gewichten en drempel je ook kiest, het lukt nooit. Eén neuron kan alleen zeggen: hoe meer van deze ingangen, hoe eerder ja. Bij ANDERS moet het juist weer nee worden als beide aan staan. Het lijkt op suiker in de thee: één schepje lekker, twee schepjes bah.", "An XOR gate says yes when exactly one of the two inputs is on. Try that with one neuron: whatever weights and threshold you choose, it never works. One neuron can only say: the more of these inputs, the sooner yes. With XOR it has to turn back to no when both are on. It is like sugar in tea: one spoonful is nice, two is horrible."],
      bouwer: ["Teken de vier gevallen als punten in een vierkant. De twee ja-gevallen, (0, 1) en (1, 0), liggen schuin tegenover elkaar. Eén neuron trekt één rechte lijn, en geen enkele rechte lijn zet die twee samen aan één kant. Zo’n probleem heet niet lineair scheidbaar.", "Draw the four cases as points in a square. The two yes cases, (0, 1) and (1, 0), lie diagonally opposite each other. One neuron draws one straight line, and no straight line puts those two together on one side. Such a problem is called not linearly separable."],
      maker: ["Eén neuron scheidt de ingangen met een rechte lijn w₁x₁ + w₂x₂ + b = 0. De punten (0,1) en (1,0) moeten aan de ene kant, (0,0) en (1,1) aan de andere: geen enkele lijn doet dat. XOR is niet lineair scheidbaar (Minsky en Papert, 1969).", "One neuron separates the inputs with a straight line w₁x₁ + w₂x₂ + b = 0. The points (0,1) and (1,0) must be on one side, (0,0) and (1,1) on the other: no line does that. XOR is not linearly separable (Minsky and Papert, 1969)."]
    },
    {
      kop: ["Een tweede laag", "A second layer"],
      tekst: ["Zet twee neuronen naast elkaar. Het ene is een OF (OR): minstens één aan. Het andere is een NEN (NAND): niet allebei aan. Een derde neuron erachter is een EN (AND) en kijkt naar die twee. Samen zeggen ze: minstens één, maar niet allebei. Dat is precies ANDERS. Eén laag kijkt naar de ingangen, de volgende kijkt naar wat de eerste vond. Zo wordt een lastige vraag geknipt in twee makkelijke.", "Put two neurons side by side. One is an OR: at least one on. The other is a NAND: not both on. A third neuron behind them is an AND and looks at those two. Together they say: at least one, but not both. That is exactly XOR. One layer looks at the inputs, the next looks at what the first found. So a hard question is cut into two easy ones."],
      bouwer: ["Reken het na met beide ingangen aan. OF (OR) zegt 1, NEN (NAND) zegt 0. EN (AND) krijgt dus 1 en 0, en zegt 0: goed. Met alleen de eerste aan zeggen ze allebei 1, en dan zegt EN ook 1. Meer dan drie neuronen heb je voor ANDERS (XOR) dus niet nodig.", "Check it with both inputs on. OR says 1, NAND says 0. So AND gets 1 and 0, and says 0: correct. With only the first on they both say 1, and then AND says 1 too. So you need no more than three neurons for XOR."],
      maker: ["h₁ = OF(x₁, x₂) met gewichten (1, 1) en drempel 1; h₂ = NEN(x₁, x₂) met gewichten (−1, −1) en drempel −1; y = EN(h₁, h₂) met gewichten (1, 1) en drempel 2. De verborgen laag zet de punten om zodat de laatste laag ze wel met één lijn scheidt.", "h₁ = OR(x₁, x₂) with weights (1, 1) and threshold 1; h₂ = NAND(x₁, x₂) with weights (−1, −1) and threshold −1; y = AND(h₁, h₂) with weights (1, 1) and threshold 2. The hidden layer transforms the points so the last layer can separate them with one line."]
    },
    {
      kop: ["Een netwerk met verborgen lagen", "A network with hidden layers"],
      tekst: ["Zo’n opstelling heet een neuraal netwerk. Vooraan zitten de ingangen, achteraan de uitgang, en daartussen verborgen lagen. Elke laag maakt iets nieuws van wat de laag ervoor zag. Een netwerk met veel lagen heet diep, en leren met zo’n netwerk heet diep leren (deep learning). Verborgen klinkt geheimzinnig, maar het betekent alleen dat je er van buiten niets van ziet: je geeft iets in en krijgt een antwoord.", "An arrangement like this is called a neural network. At the front are the inputs, at the back the output, and in between hidden layers. Each layer makes something new from what the layer before saw. A network with many layers is called deep, and learning with such a network is called deep learning. Hidden sounds mysterious, but it only means that you see nothing of it from outside: you put something in and get an answer."],
      bouwer: ["De lagen heten invoerlaag, verborgen lagen (hidden layers) en uitvoerlaag. Zit elk neuron vast aan alle neuronen in de laag ervoor, dan heet dat volledig verbonden. Een netwerk met 25 ingangen, 12 verborgen neuronen en 10 uitgangen heeft zo 25 × 12 + 12 × 10 = 420 gewichten.", "The layers are called the input layer, hidden layers and output layer. If each neuron is connected to all neurons in the layer before, that is called fully connected. A network with 25 inputs, 12 hidden neurons and 10 outputs then has 25 × 12 + 12 × 10 = 420 weights."],
      maker: ["Een volledig verbonden netwerk rekent laag na laag h = σ(W·x + b). Met één verborgen laag en genoeg neuronen kan het elke redelijke functie benaderen; diepere netwerken doen dat met veel minder neuronen.", "A fully connected network calculates layer after layer h = σ(W·x + b). With one hidden layer and enough neurons it can approximate any reasonable function; deeper networks do that with far fewer neurons."]
    },
    {
      kop: ["Terugrekenen", "Working backwards"],
      tekst: ["Ook in een netwerk stelt niemand de gewichten met de hand in. Bij een fout rekent het netwerk terug, van de uitgang naar voren: welk gewicht had hoeveel schuld? Elk gewicht schuift een klein stapje de goede kant op. Dat heet terugrekenen (backpropagation), en het gebeurt miljoenen keren. Na al die stapjes staat er een netwerk dat niemand heeft geprogrammeerd, maar dat wel klopt.", "In a network nobody sets the weights by hand either. At a mistake the network works backwards, from the output to the front: which weight was how much to blame? Every weight moves a small step the right way. That is called backpropagation, and it happens millions of times. After all those little steps there is a network that nobody programmed, but that does work."],
      bouwer: ["Hoe fout het netwerk zit, is één getal: het verlies (loss). Terugrekenen geeft voor elk gewicht de helling: stijgt of daalt het verlies als dit gewicht iets groter wordt? Het gewicht schuift dan de kant op waar het verlies daalt. Dat heet gradiëntafdaling (gradient descent).", "How wrong the network is, is one number: the loss. Backpropagation gives the slope for each weight: does the loss rise or fall if this weight gets slightly larger? The weight then shifts in the direction where the loss falls. That is called gradient descent."],
      maker: ["Terugrekenen past de kettingregel laag voor laag toe en geeft ∂L/∂w voor elk gewicht in één ronde terug. Met gradiëntafdaling wordt dan w ← w − η · ∂L/∂w. Hoe dat precies gaat, staat in het hoofdstuk Onder de motorkap van AI.", "Backpropagation applies the chain rule layer by layer and gives ∂L/∂w for every weight in one backward round. With gradient descent this becomes w ← w − η · ∂L/∂w. How that works exactly is in the chapter Under the hood of AI."]
    },
    {
      kop: ["Hoe groot is een netwerk?", "How big is a network?"],
      tekst: ["Tel de gewichten in een netwerk. Heb je 25 ingangen, een verborgen laag van 12 neuronen en 10 uitgangen, dan heeft elk verborgen neuron 25 gewichten, samen 300. Elk uitgangsneuron heeft er 12, samen 120. Met een drempel per neuron erbij kom je op 442 getallen. Een groot taalmodel heeft er miljarden, maar je telt ze op dezelfde manier. Met pen en papier kan het ook.", "Count the weights in a network. If you have 25 inputs, a hidden layer of 12 neurons and 10 outputs, then each hidden neuron has 25 weights, together 300. Each output neuron has 12, together 120. Add a threshold per neuron and you get 442 numbers. A large language model has billions, but you count them the same way. Pen and paper will do."],
      bouwer: ["Aantal parameters van een volledig verbonden laag: ingangen × neuronen + neuronen (de extraatjes). 25 × 12 + 12 = 312, en 12 × 10 + 10 = 130. Samen 442. Dit is ook de cijferherkenner uit Herkennen.", "Number of parameters of a fully connected layer: inputs × neurons + neurons (the extras). 25 × 12 + 12 = 312, and 12 × 10 + 10 = 130. Together 442. This is also the digit recogniser from Recognising."],
      maker: ["Voor een laag van n naar m is dat n·m + m parameters, en kost één voorwaartse stap ongeveer 2·n·m rekenstappen. Dat is waarom de rekenkracht van AI vooral in matrixvermenigvuldigingen gaat zitten.", "For a layer from n to m that is n·m + m parameters, and one forward pass costs about 2·n·m operations. That is why AI computing power goes mostly into matrix multiplications."]
    },
    {
      kop: ["Zachte drempels", "Soft thresholds"],
      tekst: ["Om te kunnen terugrekenen, moet een netwerk weten hoeveel een klein beetje meer of minder uitmaakt. Bij een harde drempel is dat lastig: het antwoord springt in één keer van nee naar ja. Daarom gebruiken echte netwerken een zachte drempel. Die gaat geleidelijk van 0 naar 1, of laat alles onder 0 weg en de rest door. Zo merkt het netwerk ook kleine verbeteringen.", "To be able to calculate backwards, a network has to know how much a little more or less matters. With a hard threshold that is tricky: the answer jumps from no to yes in one go. That is why real networks use a soft threshold. It goes gradually from 0 to 1, or drops everything below 0 and lets the rest through. That way the network notices small improvements too."],
      bouwer: ["De zachte drempel heet een activatiefunctie. De sigmoïde gaat vloeiend van 0 naar 1. ReLU laat negatieve getallen 0 worden en positieve gewoon door. Allebei hebben ze een helling, en die helling gebruikt terugrekenen.", "The soft threshold is called an activation function. The sigmoid goes smoothly from 0 to 1. ReLU turns negative numbers into 0 and lets positive ones through. Both have a slope, and backpropagation uses that slope."],
      maker: ["Een trapfunctie heeft overal helling 0 (behalve op de sprong), dus gradiëntafdaling krijgt geen signaal. σ(z) = 1/(1 + e^−z) heeft helling σ(1 − σ); ReLU heeft helling 0 of 1. Zonder zo’n niet-lineaire functie zijn twee lagen samen weer gewoon één lineaire laag.", "A step function has slope 0 everywhere (except at the jump), so gradient descent gets no signal. σ(z) = 1/(1 + e^−z) has slope σ(1 − σ); ReLU has slope 0 or 1. Without such a non-linear function two layers together are just one linear layer again."]
    },
    {
      kop: ["Wat een verborgen neuron ziet", "What a hidden neuron sees"],
      tekst: ["In een netwerk dat cijfers leest, kun je kijken wanneer een verborgen neuron hard aan gaat. Het ene neuron reageert op een liggend streepje bovenaan: dat zit in een 7 en een 5. Een ander reageert op een rondje onderin: dat zit in een 6, een 8 en een 0. De laatste laag combineert die stukjes tot een cijfer. Niemand heeft gezegd dat het op streepjes moest letten; dat bleek gewoon handig.", "In a network that reads digits, you can look at when a hidden neuron switches on strongly. One neuron reacts to a horizontal stroke at the top: that is in a 7 and a 5. Another reacts to a circle at the bottom: that is in a 6, an 8 and a 0. The last layer combines those pieces into a digit. Nobody told it to watch for strokes; that simply turned out to be handy."],
      bouwer: ["Niemand heeft die neuronen verteld waar ze op moeten letten. Door het trainen worden de verborgen neuronen vanzelf stukjesherkenners die de laatste laag goed kan gebruiken.", "Nobody told those neurons what to look for. Through training the hidden neurons become piece recognisers by themselves, which the last layer can use well."],
      maker: ["Je vindt dit door per verborgen neuron de invoer te zoeken die hem het sterkst activeert. Vaak is een neuron niet zo netjes en reageert het op een mengsel van stukjes; dan zit een kenmerk verdeeld over meerdere neuronen.", "You find this by searching per hidden neuron for the input that activates it most strongly. Often a neuron is not so tidy and reacts to a mix of pieces; then a feature is spread over several neurons."]
    },
    {
      kop: ["Te diep wordt lastig", "Too deep gets difficult"],
      tekst: ["Meer lagen klinkt altijd beter. Maar bij het terugrekenen moet de fout door elke laag heen terug. Bij twintig lagen of meer werd dat signaal vroeger zo zwak dat de eerste lagen bijna niets meer leerden. In 2015 kwam een oplossing: laat elke laag ook zijn eigen invoer ongewijzigd doorgeven, als een binnendoorweg. Sindsdien zijn netwerken van honderd lagen heel gewoon.", "More layers always sounds better. But when backpropagating the error has to travel back through every layer. With twenty layers or more that signal used to become so weak that the first layers learned almost nothing. In 2015 a solution came: let every layer also pass on its own input unchanged, like a shortcut. Since then networks of a hundred layers have been quite normal."],
      bouwer: ["Met zulke binnendoorwegen won een netwerk van 152 lagen in 2015 de grote fotowedstrijd. Sindsdien hebben bijna alle diepe netwerken ze, ook taalmodellen.", "With such shortcuts a network of 152 layers won the big photo competition in 2015. Since then almost all deep networks have them, language models included."],
      maker: ["Een restblok rekent h = x + f(x). De helling naar x is dan 1 + ∂f/∂x, dus er stroomt altijd een deel van het signaal ongehinderd terug. Samen met normalisatie per laag maakt dat honderden lagen trainbaar.", "A residual block computes h = x + f(x). The slope towards x is then 1 + ∂f/∂x, so part of the signal always flows back unhindered. Together with normalisation per layer that makes hundreds of layers trainable."]
    }
  ],
  proef: {
    w: "lagen",
    kop: ["Proefje: maak een ANDERS uit neuronen", "Try it: make an XOR from neurons"],
    tekst: ["Neuron 1 telt de ingangen op, neuron 2 trekt ze eraf. Het uitgangsneuron telt neuron 1 en 2 op. Jij kiest de drie drempels. Kijk in de tabel wat elk neuron zegt.", "Neuron 1 adds up the inputs, neuron 2 subtracts them. The output neuron adds up neuron 1 and 2. You choose the three thresholds. Look in the table at what each neuron says."],
    opdracht: ["Kies de drempels zo dat de uitgang een ANDERS (XOR) is.", "Choose the thresholds so the output is an XOR."]
  },
  vragen: [
    {
      q: ["Waarom kan één neuron geen ANDERS (XOR) zijn?", "Why can one neuron not be an XOR?"],
      opts: [
        ["Hij kan niet eerst ja en bij meer ingangen weer nee zeggen", "It cannot say yes first and then no again with more inputs"],
        ["Hij heeft maar twee ingangen, en daar zijn er drie voor nodig", "It has only two inputs, and that needs three"],
        ["Gewichten mogen nooit onder nul, en dat is daarvoor nodig", "Weights may never go below zero, and that is needed for it"],
        ["Een neuron kan maar twee waarden onthouden, en ANDERS heeft er vier", "A neuron can remember only two values, and XOR needs four"]
      ],
      a: 0,
      why: ["Eén neuron telt op en vergelijkt met één drempel. Meer aan geeft nooit minder ja.", "One neuron adds up and compares with one threshold. More on never gives less yes."]
    },
    {
      q: ["Wat is een verborgen laag?", "What is a hidden layer?"],
      opts: [
        ["Neuronen tussen de ingangen en de uitgang", "Neurons between the inputs and the output"],
        ["Een laag die uit staat", "A layer that is switched off"],
        ["Het geheugen waar de AI zijn antwoorden bewaart", "The memory where the AI stores its answers"],
        ["Een kopie van het plaatje die naast het netwerk ligt", "A copy of the image kept next to the network"]
      ],
      a: 0,
      why: ["Je ziet ze niet aan de buitenkant, maar ze doen het tussenwerk.", "You don’t see them from the outside, but they do the work in between."]
    },
    {
      q: ["Wat betekent diep bij diep leren?", "What does deep mean in deep learning?"],
      opts: [
        ["Het netwerk heeft veel lagen", "The network has many layers"],
        ["De AI denkt heel diep na", "The AI thinks very deeply"],
        ["De computers staan onder de grond", "The computers are underground"],
        ["Het netwerk werkt met heel grote voorbeelden in plaats van lagen", "The network uses very large examples instead of layers"]
      ],
      a: 0,
      why: ["Diep gaat over het aantal lagen achter elkaar.", "Deep is about the number of layers one after another."]
    }
  ],
  kern: [
    ["Eén neuron kan niet alles, zoals ANDERS (XOR).", "One neuron cannot do everything, such as XOR."],
    ["Neuronen in lagen achter elkaar vormen een neuraal netwerk met verborgen lagen.", "Neurons in layers one after another form a neural network with hidden layers."],
    ["Bij een fout rekent het netwerk terug welk gewicht hoeveel schuld had.", "At a mistake the network works backwards to find how much blame each weight had."]
  ]
});
