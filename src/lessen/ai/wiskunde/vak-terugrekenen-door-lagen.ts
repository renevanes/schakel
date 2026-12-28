import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-terugrekenen-door-lagen",
  titel: ["Terugrekenen door lagen", "Backpropagation through layers"],
  doel: ["Reken met de hand één hele leerstap uit van een netwerk met twee lagen: vooruit, terug en bijstellen.", "Work out by hand one whole learning step of a network with two layers: forward, back and adjust."],
  leer: ["Terugrekenen geeft de fout laag voor laag door naar achteren; elk gewicht krijgt zo zijn eigen helling.", "Backpropagation passes the error back layer by layer; that way every weight gets its own slope."],
  kaarten: [
    {
      kop: ["Een heel klein netwerk", "A very small network"],
      tekst: ["Neem een netwerk met één ingang, één verborgen neuron en één uitgang. Ingang x = 1. Het eerste gewicht is 2, dus het verborgen neuron krijgt 2 × 1 = 2; de knik laat 2 staan. Het tweede gewicht is 3, dus de uitgang is 3 × 2 = 6. Het goede antwoord was 4. Hij zit er dus 2 te hoog. De vraag van deze les is: hoeveel schuld heeft elk van de twee gewichten daaraan? Dat vind je door van achteren naar voren te rekenen.", "Take a network with one input, one hidden neuron and one output. Input x = 1. The first weight is 2, so the hidden neuron gets 2 × 1 = 2; the bend leaves 2. The second weight is 3, so the output is 3 × 2 = 6. The right answer was 4. So it is 2 too high. The question of this lesson is: how much of the blame does each of the two weights carry? You find that by calculating from back to front."],
      bouwer: ["Dit is de voorwaartse stap (forward pass): z = w₁·x = 2, h = ReLU(z) = 2, y = w₂·h = 6. Het verlies is (y − 4)² = 4. Bij het vooruit rekenen bewaar je z en h: die heb je straks nodig.", "This is the forward pass: z = w₁·x = 2, h = ReLU(z) = 2, y = w₂·h = 6. The loss is (y − 4)² = 4. While computing forward you keep z and h: you will need them shortly."],
      maker: ["Elke bewerking wordt een knoop in een rekengraaf: vermenigvuldigen, ReLU, kwadraat. Bibliotheken als PyTorch bouwen die graaf tijdens het vooruit rekenen op en lopen hem daarna achterstevoren af. Dat heet automatisch differentiëren in omgekeerde richting.", "Every operation becomes a node in a computation graph: multiply, ReLU, square. Libraries such as PyTorch build that graph during the forward pass and then walk it backwards. That is called reverse-mode automatic differentiation."]
    },
    {
      kop: ["Begin bij de uitgang", "Start at the output"],
      tekst: ["De uitgang was 6 en moest 4 zijn, dus de fout is 2 × 2 = 4. Hoe gevoelig is de fout voor de uitgang? Geef de uitgang een duwtje naar 6,01. De fout wordt dan 2,01 × 2,01 = 4,04: 0,04 erbij, dus 4 keer het duwtje. Dat is altijd 2 keer het verschil: 2 × (6 − 4) = 4. Dit getal, het foutsignaal, geef je door naar achteren. Meer krijgen de vorige lagen over de fout niet te horen. Ze hoeven het goede antwoord niet te kennen, alleen of de uitgang omhoog of omlaag moet, en hoe dringend dat is.", "The output was 6 and should have been 4, so the error is 2 × 2 = 4. How sensitive is the error to the output? Nudge the output to 6.01. The error then becomes 2.01 × 2.01 = 4.04: up by 0.04, so 4 times the nudge. That is always 2 times the difference: 2 × (6 − 4) = 4. You pass this number, the error signal, backwards. The earlier layers hear nothing more about the error. They do not need to know the right answer, only whether the output must go up or down, and how urgent that is."],
      bouwer: ["dL/dy = 2(y − 4) = 4. Dit is het foutsignaal aan de uitgang. Bij softmax met kruisentropie zou het p − y zijn; het idee blijft hetzelfde.", "dL/dy = 2(y − 4) = 4. This is the error signal at the output. With softmax and cross-entropy it would be p − y; the idea stays the same."],
      maker: ["In code heet dit vaak de grad van y. Elke knoop krijgt de grad van zijn uitgang binnen en berekent daaruit de grad van zijn ingangen met zijn eigen lokale afgeleide. Zo hoeft geen knoop het hele netwerk te kennen.", "In code this is often called the grad of y. Every node receives the grad of its output and computes the grad of its inputs from it with its own local derivative. That way no node needs to know the whole network."]
    },
    {
      kop: ["Het laatste gewicht", "The last weight"],
      tekst: ["De uitgang is w₂ keer h. Maak je w₂ een beetje groter, dan stijgt de uitgang met h = 2 keer zoveel. De helling voor w₂ is dus het foutsignaal keer h: 4 × 2 = 8. Positief, dus w₂ moet omlaag. Dit geldt altijd: de helling van een gewicht is het signaal van achteren keer wat er van voren binnenkwam. Kwam er 0 binnen, dan had dat gewicht ook geen invloed, en verandert het dus niet. Dat klopt met je gevoel: wie niet meedeed, heeft geen schuld.", "The output is w₂ times h. Make w₂ a little bigger and the output rises by h = 2 times as much. So the slope for w₂ is the error signal times h: 4 × 2 = 8. Positive, so w₂ must go down. This always holds: the slope of a weight is the signal from behind times what came in from the front. If 0 came in, that weight had no influence, and so it does not change. That matches your feeling: whoever did not take part is not to blame."],
      bouwer: ["dL/dw₂ = dL/dy × dy/dw₂ = 4 × h = 8. Een gewicht krijgt dus een grote helling als zijn ingang groot is: een neuron dat niets doorgaf, verandert zijn uitgaande gewichten niet.", "dL/dw₂ = dL/dy × dy/dw₂ = 4 × h = 8. So a weight gets a large slope when its input is large: a neuron that passed on nothing does not change its outgoing weights."],
      maker: ["Voor een hele laag y = W·h is ∂L/∂W = δ·hᵀ, het buitenproduct van het foutsignaal en de ingang. Bij een batch tel je die buitenproducten over de voorbeelden op: dat is weer een matrixproduct, en dus snel op een videokaart.", "For a whole layer y = W·h, ∂L/∂W = δ·hᵀ, the outer product of the error signal and the input. With a batch you sum those outer products over the examples: that is again a matrix product, and so fast on a graphics card."]
    },
    {
      kop: ["Een laag verder terug", "One layer further back"],
      tekst: ["Nu het verborgen neuron. Als h een beetje stijgt, stijgt de uitgang w₂ = 3 keer zoveel, en de fout 4 × 3 = 12 keer zoveel. De knik liet het signaal door, want z was positief. Het eerste gewicht kreeg ingang x = 1, dus zijn helling is 12 × 1 = 12. Was z negatief geweest, dan gaf de knik 0 door en kreeg het eerste gewicht deze keer niets te leren. Je hoefde nergens opnieuw te beginnen: het getal 4 van net gebruikte je gewoon weer.", "Now the hidden neuron. If h rises a little, the output rises w₂ = 3 times as much, and the error 4 × 3 = 12 times as much. The bend let the signal through, because z was positive. The first weight got input x = 1, so its slope is 12 × 1 = 12. If z had been negative, the bend would have passed on 0 and the first weight would have learned nothing this time. You did not have to start again anywhere: you simply reused the 4 from before."],
      bouwer: ["dL/dh = dL/dy × w₂ = 12. Door ReLU: dL/dz = 12 als z > 0, anders 0. Dan dL/dw₁ = dL/dz × x = 12. Zo gaat het foutsignaal terug langs dezelfde gewichten die het vooruit gebruikte.", "dL/dh = dL/dy × w₂ = 12. Through ReLU: dL/dz = 12 if z > 0, otherwise 0. Then dL/dw₁ = dL/dz × x = 12. That way the error signal goes back along the same weights it used going forward."],
      maker: ["Voor een laag: δ_h = Wᵀ·δ_y ⊙ σ′(z), met ⊙ elementsgewijs vermenigvuldigen. Terugrekenen is dus ook een matrixproduct, met de getransponeerde matrix. Daarom kost een leerstap ongeveer drie keer het rekenwerk van alleen vooruit rekenen.", "For a layer: δ_h = Wᵀ·δ_y ⊙ σ′(z), with ⊙ element-wise multiplication. So backpropagation is also a matrix product, with the transposed matrix. That is why a learning step costs about three times the work of the forward pass alone."]
    },
    {
      kop: ["Alles tegelijk bijstellen", "Adjust everything at once"],
      tekst: ["Met een leersnelheid van 0,05: w₂ wordt 3 − 0,05 × 8 = 2,6 en w₁ wordt 2 − 0,05 × 12 = 1,4. Reken opnieuw vooruit: h = 1,4, de uitgang is 2,6 × 1,4 = 3,64. De fout is (3,64 − 4)² ≈ 0,13 in plaats van 4. Na nog één stap is hij bijna 0. Eén rondje vooruit, één rondje terug, en alle gewichten zijn beter geworden. Bij miljarden gewichten gaat het precies zo, alleen doet een videokaart het rekenwerk.", "With a learning rate of 0.05: w₂ becomes 3 − 0.05 × 8 = 2.6 and w₁ becomes 2 − 0.05 × 12 = 1.4. Compute forward again: h = 1.4, the output is 2.6 × 1.4 = 3.64. The error is (3.64 − 4)² ≈ 0.13 instead of 4. After one more step it is almost 0. One pass forward, one pass back, and all the weights have improved. With billions of weights it goes exactly the same, only a graphics card does the sums."],
      bouwer: ["Belangrijk: eerst alle hellingen uitrekenen met de oude gewichten, en dan pas alle gewichten tegelijk aanpassen. Pas je w₂ aan voordat je de helling voor w₁ hebt, dan reken je met een netwerk dat niet meer bestaat.", "Important: first compute all slopes with the old weights, and only then adjust all weights at once. If you adjust w₂ before you have the slope for w₁, you calculate with a network that no longer exists."],
      maker: ["In een trainingslus heet dat: zero_grad, forward, loss.backward(), optimizer.step(). Vergeet je de hellingen op nul te zetten, dan tellen ze over stappen heen op; dat is soms juist de bedoeling (gradient accumulation) om met weinig geheugen een grote batch na te bootsen.", "In a training loop that is: zero_grad, forward, loss.backward(), optimizer.step(). If you forget to reset the slopes to zero, they add up across steps; sometimes that is exactly the intent (gradient accumulation), to imitate a large batch with little memory."]
    },
    {
      kop: ["Wat er mis kan gaan in diepe netwerken", "What can go wrong in deep networks"],
      tekst: ["In een netwerk met honderd lagen wordt het foutsignaal honderd keer met een gewicht vermenigvuldigd. Zijn die gewichten vaak kleiner dan 1, dan wordt het signaal bijna nul en leren de eerste lagen niets. Zijn ze vaak groter dan 1, dan wordt het signaal gigantisch. Ook een knik die steeds 0 geeft, laat niets meer door. Een weggetje langs de lagen lost dat vaak op.", "In a network with a hundred layers, the error signal is multiplied by a weight a hundred times. If those weights are often smaller than 1, the signal becomes almost zero and the first layers learn nothing. If they are often bigger than 1, the signal becomes gigantic. A bend that always gives 0 also lets nothing through any more. A path past the layers often solves that."],
      bouwer: ["Dit heten verdwijnende en exploderende gradiënten. Een ReLU-neuron dat voor alle voorbeelden negatief is, heet dood: zijn helling is altijd 0. Oplossingen: gewichten slim kiezen bij de start, normalisatie per laag en verbindingen die een laag overslaan.", "These are called vanishing and exploding gradients. A ReLU neuron that is negative for all examples is called dead: its slope is always 0. Solutions: choose starting weights cleverly, normalisation per layer and connections that skip a layer."],
      maker: ["He-initialisatie kiest startgewichten met variantie 2/n, zodat het signaal per laag even groot blijft. Restverbindingen (residual connections) maken y = x + f(x): de helling heeft dan altijd een directe weg van 1 terug. Daarom kunnen transformers honderd blokken diep zijn. Gradient clipping knipt te grote hellingen af.", "He initialisation picks starting weights with variance 2/n, so the signal stays the same size per layer. Residual connections make y = x + f(x): the slope then always has a direct path of 1 back. That is why transformers can be a hundred blocks deep. Gradient clipping cuts off slopes that are too large."]
    },
    {
      kop: ["Nakijken met een duwtje", "Checking with a nudge"],
      tekst: ["Hoe weet je of je helling klopt? Duw het gewicht een heel klein beetje en kijk wat de fout doet. Maak w₂ van 3 naar 3,001. De uitgang wordt 2 × 3,001 = 6,002, en de fout (6,002 − 4)² = 4,008. De fout steeg 0,008, dat is 8 keer het duwtje van 0,001. Precies de helling 8 die je eerder uitrekende. Voor elk gewicht zo’n duwtje doen zou veel te lang duren. Als controle op een paar gewichten is het ideaal.", "How do you know your slope is right? Nudge the weight a tiny bit and see what the error does. Change w₂ from 3 to 3.001. The output becomes 2 × 3.001 = 6.002, and the error (6.002 − 4)² = 4.008. The error rose by 0.008, which is 8 times the nudge of 0.001. Exactly the slope 8 you calculated before. Giving every weight such a nudge would take far too long. As a check on a few weights it is ideal."],
      bouwer: ["De helling is ongeveer de verandering van de fout gedeeld door het duwtje: 0,008 ÷ 0,001 = 8. Makers gebruiken dit om hun terugrekenen te controleren. Voor het echte leren is het te traag: je zou elk gewicht apart moeten duwen.", "The slope is roughly the change in the error divided by the nudge: 0.008 ÷ 0.001 = 8. Makers use this to check their backpropagation. For real learning it is too slow: you would have to nudge every weight separately."],
      maker: ["Gradiëntcontrole met eindige differenties: (L(w + ε) − L(w − ε)) / 2ε benadert ∂L/∂w met fout O(ε²). Voor N parameters kost dat 2N voorwaartse berekeningen, tegenover ongeveer drie voor terugrekenen. Daarom alleen als test.", "Gradient checking with finite differences: (L(w + ε) − L(w − ε)) / 2ε approximates ∂L/∂w with error O(ε²). For N parameters that costs 2N forward passes, against about three for backpropagation. That is why it is only used as a test."]
    }
  ],
  proef: {
    w: "terugdiep",
    kop: ["Proefje: één leerstap, helemaal uitgerekend", "Try it: one learning step, fully worked out"],
    tekst: ["Ingang 1 en doel 4. Kies een start: w₁ = 2 of w₁ = −1, met w₂ = 3. Druk op Leerstap: je ziet de stap vooruit, de hellingen terug en de nieuwe gewichten.", "Input 1 and target 4. Choose a start: w₁ = 2 or w₁ = −1, with w₂ = 3. Press Learning step: you see the forward pass, the slopes back and the new weights."],
    opdracht: ["Probeer beide starts. Ontdek welke vastloopt, en krijg met de andere de fout onder 0,01.", "Try both starts. Find out which one gets stuck, and get the error below 0.01 with the other."]
  },
  vragen: [
    {
      q: ["h = 2 en het foutsignaal aan de uitgang is 4. Wat is de helling voor het gewicht tussen h en de uitgang?", "h = 2 and the error signal at the output is 4. What is the slope for the weight between h and the output?"],
      opts: [
        ["8", "8"],
        ["6", "6"],
        ["2", "2"],
        ["16", "16"]
      ],
      a: 0,
      why: ["Foutsignaal keer ingang van het gewicht: 4 × 2 = 8.", "Error signal times the weight’s input: 4 × 2 = 8."]
    },
    {
      q: ["Het verborgen neuron had z = −1, dus de knik gaf 0. Hoe groot is de helling voor het eerste gewicht?", "The hidden neuron had z = −1, so the bend gave 0. How large is the slope for the first weight?"],
      opts: [
        ["0", "0"],
        ["−1", "−1"],
        ["1", "1"],
        ["Net zo groot als bij de uitgang", "As large as at the output"]
      ],
      a: 0,
      why: ["Bij een negatieve z laat de knik geen helling door: het gewicht leert in deze stap niets.", "With a negative z the bend lets no slope through: the weight learns nothing in this step."]
    },
    {
      q: ["Waarom reken je eerst alle hellingen uit en pas daarna de nieuwe gewichten?", "Why do you compute all slopes first and only then the new weights?"],
      opts: [
        ["Elke helling hoort bij het netwerk zoals het vooruit rekende", "Every slope belongs to the network as it was going forward"],
        ["Omdat de computer anders te warm wordt van het wisselen", "Because otherwise the computer gets too hot from switching"],
        ["Omdat de laatste laag altijd goed is en niet hoeft te veranderen", "Because the last layer is always right and need not change"],
        ["Dat maakt niet uit, je mag ze ook om en om aanpassen", "It does not matter, you may also adjust them one by one"]
      ],
      a: 0,
      why: ["De hellingen gebruiken de oude gewichten; pas je er eerder één aan, dan klopt de rest niet meer.", "The slopes use the old weights; if you adjust one earlier, the rest no longer fits."]
    },
    {
      q: ["Wat helpt een netwerk van honderd lagen om toch te leren?", "What helps a network of a hundred layers still learn?"],
      opts: [
        ["Verbindingen die een laag overslaan", "Connections that skip a layer"],
        ["Een veel grotere leersnelheid", "A much bigger learning rate"],
        ["Alle startgewichten op 0", "All starting weights at 0"],
        ["Minder voorbeelden", "Fewer examples"]
      ],
      a: 0,
      why: ["Met y = x + f(x) heeft het foutsignaal altijd een directe weg terug.", "With y = x + f(x) the error signal always has a direct path back."]
    }
  ],
  kern: [
    ["Terugrekenen geeft de fout laag voor laag door naar achteren.", "Backpropagation passes the error backwards layer by layer."],
    ["Elk gewicht krijgt zo zijn eigen helling en zet daarmee een stapje.", "That way each weight gets its own slope and takes a step with it."],
    ["In heel diepe netwerken kan het foutsignaal bijna verdwijnen of juist ontploffen.", "In very deep networks the error signal can almost vanish or blow up."]
  ]
});
