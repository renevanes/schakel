import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-beginwaarden-en-normaliseren",
  titel: ["Goed beginnen en in balans blijven", "Starting well and staying balanced"],
  doel: ["Reken uit waarom een signaal door twintig lagen uitdooft of ontploft, en hoe goede beginwaarden, normaliseren en een omweg dat voorkomen.", "Work out why a signal through twenty layers fades out or explodes, and how good starting values, normalising and a shortcut prevent that."],
  leer: ["Elke laag maakt het signaal groter of kleiner. Kies de beginwaarden zo dat dat precies 1 keer is, en zet het signaal na elke laag weer recht.", "Every layer makes the signal bigger or smaller. Choose the starting values so that this is exactly 1 time, and straighten the signal again after every layer."],
  kaarten: [
    {
      kop: ["Lagen vermenigvuldigen", "Layers multiply"],
      tekst: ["Stel dat elke laag het signaal 2 keer zo groot maakt. Na 20 lagen is het 2²⁰, ruim een miljoen keer zo groot. Maakt elke laag het half zo groot, dan is het na 20 lagen een miljoenste: bijna niets. Alleen bij precies 1 keer per laag blijft het signaal netjes even groot. Het is als een fluisterspel langs twintig mensen: praat iedereen iets harder, dan eindigt het in geschreeuw, en iets zachter, dan hoort de laatste niets.", "Suppose every layer makes the signal 2 times as big. After 20 layers it is 2²⁰, over a million times as big. If every layer halves it, then after 20 layers it is a millionth: almost nothing. Only at exactly 1 time per layer does the signal stay neatly the same size. It is like passing a whisper along twenty people: if everyone speaks a little louder, it ends in shouting, and if a little softer, the last one hears nothing."],
      bouwer: ["Hetzelfde geldt terug: bij terugrekenen wordt de helling ook per laag met zo’n factor vermenigvuldigd. Te klein heet uitdovende hellingen (vanishing gradients), te groot ontploffende hellingen (exploding gradients).", "The same goes backwards: during backpropagation the slope is also multiplied by such a factor per layer. Too small is called vanishing gradients, too big exploding gradients."],
      maker: ["Voor een lineaire keten is de helling naar laag 1 een product van 20 jacobianen. Als hun grootste singuliere waarden rond s liggen, schaalt het product met s²⁰. Diepe netwerken trainen alleen als die waarden dicht bij 1 blijven (dynamische isometrie).", "For a linear chain the slope to layer 1 is a product of 20 Jacobians. If their largest singular values are around s, the product scales with s²⁰. Deep networks only train if those values stay close to 1 (dynamical isometry)."]
    },
    {
      kop: ["Hoe groot moeten de beginwaarden zijn?", "How big should the starting values be?"],
      tekst: ["Een neuron telt 100 ingangen op, elk keer een willekeurig gewicht. Sommige gewichten zijn plus, andere min, dus ze heffen elkaar deels op. Vergelijk het met een munt: bij kop een stap vooruit, bij munt een stap terug. Na 100 worpen sta je niet 100 stappen verder, maar meestal ongeveer 10. Dat is de wortel van 100. Zijn de gewichten ongeveer 0,1 groot, dan wordt de som dus 10 × 0,1 = 1: precies goed. Met 0,2 verdubbelt het signaal bij elke laag, met 0,05 halveert het. Zo klein is het verschil tussen leren en vastlopen.", "A neuron adds up 100 inputs, each times a random weight. Some weights are plus, others minus, so they partly cancel out. Compare it with a coin: heads is a step forward, tails a step back. After 100 tosses you are not 100 steps further, but usually about 10. That is the square root of 100. If the weights are about 0.1 in size, the sum becomes 10 × 0.1 = 1: exactly right. With 0.2 the signal doubles at every layer, with 0.05 it halves. That is how small the difference is between learning and getting stuck."],
      bouwer: ["Dit heet initialisatie. De vuistregel is: kies de spreiding van de beginwaarden als 1 ÷ √n, met n het aantal ingangen. Voor n = 100 is dat 0,1. Dit heet Xavier- of Glorot-initialisatie.", "This is called initialisation. The rule of thumb is: choose the spread of the starting values as 1 ÷ √n, with n the number of inputs. For n = 100 that is 0.1. This is called Xavier or Glorot initialisation."],
      maker: ["Var(Σwᵢxᵢ) = n × Var(w) × Var(x) bij onafhankelijke, gecentreerde waarden. Dus Var(w) = 1 ÷ n houdt de variantie gelijk. Met ReLU valt de helft van de signalen weg; He-initialisatie gebruikt daarom Var(w) = 2 ÷ n, een spreiding van √(2 ÷ n).", "Var(Σwᵢxᵢ) = n × Var(w) × Var(x) for independent, centred values. So Var(w) = 1 ÷ n keeps the variance equal. With ReLU half of the signals drop away; He initialisation therefore uses Var(w) = 2 ÷ n, a spread of √(2 ÷ n)."]
    },
    {
      kop: ["Niet allemaal hetzelfde", "Not all the same"],
      tekst: ["Waarom willekeurig, en niet alle gewichten 0,1? Als alle neuronen in een laag precies hetzelfde beginnen, krijgen ze ook precies dezelfde helling. Ze blijven dan altijd gelijk, en honderd neuronen doen het werk van één. Een beetje toeval zorgt dat elk neuron een eigen kant op leert. Net als bij een team: zeg je iedereen precies hetzelfde te doen, dan heb je aan één persoon genoeg.", "Why random, and not all weights 0.1? If all neurons in a layer start exactly the same, they also get exactly the same slope. They then always stay equal, and a hundred neurons do the work of one. A little randomness makes sure every neuron learns in its own direction. Just like a team: if you tell everyone to do exactly the same, one person is enough."],
      bouwer: ["Dit heet het breken van de symmetrie. Je trekt de beginwaarden uit een klokvormige of gelijkmatige verdeling met de goede spreiding. De drempels (bias) mogen wel allemaal op 0 beginnen.", "This is called breaking the symmetry. You draw the starting values from a bell-shaped or uniform distribution with the right spread. The biases may all start at 0."],
      maker: ["Met een vast zaadje (seed) voor de toevalsgenerator kun je een training precies herhalen. Verschillende zaadjes geven netwerken die even goed zijn maar andere gewichten hebben; het verschil in score tussen zaadjes is een maat voor hoe betrouwbaar een kleine verbetering is.", "With a fixed seed for the random generator you can repeat a training run exactly. Different seeds give networks that are equally good but have different weights; the difference in score between seeds is a measure of how reliable a small improvement is."]
    },
    {
      kop: ["Na elke laag rechtzetten", "Straightening after every layer"],
      tekst: ["Goede beginwaarden helpen bij de start, maar tijdens het leren veranderen de gewichten. Daarom zet je het signaal na elke laag recht. Stel, er komt 2, 4 en 6 uit. Het gemiddelde is 4; trek dat eraf en je houdt −2, 0 en 2 over. Deel dan door de spreiding: hoe ver de getallen meestal van het gemiddelde liggen, hier ongeveer 1,6. Zo krijg je −1,2, 0 en 1,2: netjes rond 0. Twee eigen getallen per neuron mogen het daarna weer wat verschuiven en oprekken, als dat beter werkt. Zo begint elke laag met een schone lei.", "Good starting values help at the start, but during learning the weights change. That is why you straighten the signal after every layer. Say 2, 4 and 6 come out. The mean is 4; subtract that and you are left with −2, 0 and 2. Then divide by the spread: how far the numbers usually lie from the mean, here about 1.6. That gives −1.2, 0 and 1.2: neatly around 0. Two separate numbers per neuron may then shift and stretch it a little again, if that works better. That way each layer starts with a clean slate."],
      bouwer: ["Dit heet normaliseren. Batchnormalisatie rekent gemiddelde en spreiding over de voorbeelden in een batch; laagnormalisatie (layer norm) over de neuronen van één voorbeeld. Transformers gebruiken laagnormalisatie, omdat die niet afhangt van de batch.", "This is called normalisation. Batch normalisation calculates mean and spread over the examples in a batch; layer normalisation over the neurons of one example. Transformers use layer normalisation, because it does not depend on the batch."],
      maker: ["LayerNorm(x) = γ × (x − μ) ÷ √(σ² + ε) + β. RMSNorm laat het aftrekken van μ weg en deelt alleen door de wortel van het gemiddelde kwadraat; dat is goedkoper en werkt bij taalmodellen even goed. Normaliseren vóór de laag (pre-norm) traint stabieler dan erna.", "LayerNorm(x) = γ × (x − μ) ÷ √(σ² + ε) + β. RMSNorm drops the subtraction of μ and divides only by the root mean square; that is cheaper and works just as well for language models. Normalising before the layer (pre-norm) trains more stably than after."]
    },
    {
      kop: ["Een omweg om de laag heen", "A shortcut around the layer"],
      tekst: ["Nog een truc: tel bij de uitkomst van een laag de ingang van die laag gewoon op. De laag hoeft dan alleen te leren wat er moet veranderen. Doet hij niets, dan gaat het signaal ongestoord door. Terug werkt het net zo: de helling kan via de omweg in één keer naar de eerste lagen. Zonder die omweg kon je amper twintig lagen stapelen; met de omweg zijn honderd lagen geen probleem.", "Another trick: simply add the input of a layer to its output. The layer then only has to learn what needs to change. If it does nothing, the signal passes through undisturbed. Backwards it works the same: the slope can travel via the shortcut straight to the first layers. Without that way round you could hardly stack twenty layers; with it, a hundred layers are no problem."],
      bouwer: ["Dit heet een restverbinding (residual connection): uit = x + laag(x). Dankzij restverbindingen kun je netwerken van honderd lagen of meer trainen. Elk transformerblok heeft er twee: om de aandacht en om de voedingslaag.", "This is called a residual connection: out = x + layer(x). Thanks to residual connections you can train networks of a hundred layers or more. Every transformer block has two: around the attention and around the feed-forward layer."],
      maker: ["De afgeleide van x + f(x) is I + ∂f ÷ ∂x: er zit altijd een identiteit in, dus het product over lagen dooft niet uit. Men initialiseert de laatste matrix van elk blok vaak klein, of schaalt hem met 1 ÷ √(2L), zodat het netwerk begint als bijna de identiteit.", "The derivative of x + f(x) is I + ∂f ÷ ∂x: there is always an identity in it, so the product over layers does not fade out. The last matrix of every block is often initialised small, or scaled by 1 ÷ √(2L), so the network starts as almost the identity."]
    },
    {
      kop: ["Als het toch ontploft", "If it still explodes"],
      tekst: ["Soms komt er tijdens het leren toch één enorme helling langs, bijvoorbeeld door een raar voorbeeld. Eén zo’n stap kan weken leren verpesten. Daarom zet je een plafond: is de helling groter dan bijvoorbeeld 1, dan maak je hem kleiner tot 1, met dezelfde richting. Het is de begrenzer op een vrachtwagen: je merkt er niets van, tot het een keer hard bergaf gaat.", "Sometimes one enormous slope still comes along during learning, for example from a strange example. One such step can ruin weeks of learning. That is why you set a ceiling: if the slope is bigger than for example 1, you shrink it down to 1, in the same direction. It is the speed limiter on a lorry: you notice nothing of it, until things go steeply downhill for once."],
      bouwer: ["Dit heet gradient clipping. Je meet de lengte van de hele helling over alle gewichten samen. Is die 5 en het plafond 1, dan deel je alle hellingen door 5.", "This is called gradient clipping. You measure the length of the whole slope over all weights together. If it is 5 and the ceiling is 1, you divide all slopes by 5."],
      maker: ["Bij grote trainingen houdt men de lengte van de helling en de fout per stap in de gaten. Pieken in de fout (loss spikes) zijn een vroeg teken van instabiliteit; dan gaat men terug naar een eerder opgeslagen punt en slaat men de verdachte batches over, of verlaagt men het leertempo.", "In large training runs the length of the slope and the error per step are monitored. Spikes in the error (loss spikes) are an early sign of instability; then you go back to an earlier saved point and skip the suspicious batches, or lower the learning rate."]
    },
    {
      kop: ["Per stapel of per woord?", "Per batch or per word?"],
      tekst: ["Je kunt op twee manieren rechtzetten. Per stapel: je kijkt hoe groot een getal gemiddeld is over alle voorbeelden in de portie. Per woord: je kijkt naar alle getallen van één voorbeeld. Per stapel werkt goed bij plaatjes, maar bij het gebruiken heb je soms maar één voorbeeld. Taalmodellen zetten daarom per woord recht. Dan maakt het niet uit hoeveel woorden er tegelijk zijn.", "You can straighten things out in two ways. Per batch: you look at how large a number is on average across all examples in the batch. Per word: you look at all the numbers of one example. Per batch works well for pictures, but when using the model you sometimes have only one example. Language models therefore straighten out per word. Then it does not matter how many words there are at once."],
      bouwer: ["Normaliseren per stapel gebruikt het gemiddelde en de spreiding van elk kenmerk over de portie. Bij het gebruiken moet je dan bewaarde gemiddelden gebruiken, en dat kan afwijken. Normaliseren per woord gebruikt alleen de eigen rij, en werkt bij elke portiegrootte hetzelfde.", "Normalising per batch uses the mean and spread of each feature across the batch. When using the model you then have to use stored means, and that can differ. Normalising per word uses only its own row, and works the same for every batch size."],
      maker: ["BatchNorm normaliseert per kanaal over de batch en gebruikt bij inferentie lopende gemiddelden; dat geeft verschillen tussen training en gebruik en werkt slecht bij kleine batches. LayerNorm en RMSNorm normaliseren per token over de kenmerken en zijn daarom standaard in transformers.", "BatchNorm normalises per channel across the batch and uses running averages at inference; that causes differences between training and use and works badly with small batches. LayerNorm and RMSNorm normalise per token across the features and are therefore standard in transformers."]
    }
  ],
  proef: {
    w: "diepBegin",
    kop: ["Proefje: twintig lagen diep", "Try it: twenty layers deep"],
    tekst: ["Een signaal met spreiding 1 gaat door 20 lagen van 100 neuronen. Kies hoe groot de beginwaarden zijn, en of je na elke laag rechtzet. De balkjes tonen het signaal na elke laag.", "A signal with spread 1 goes through 20 layers of 100 neurons. Choose how big the starting values are, and whether you straighten after every layer. The bars show the signal after every layer."],
    opdracht: ["Laat het signaal na 20 lagen tussen 0,5 en 2 uitkomen.", "Make the signal end up between 0.5 and 2 after 20 layers."]
  },
  vragen: [
    {
      q: ["Een neuron heeft 400 ingangen. Hoe groot moeten de beginwaarden ongeveer zijn, zonder knik?", "A neuron has 400 inputs. About how big should the starting values be, without a bend?"],
      opts: [
        ["0,05", "0.05"],
        ["0,0025", "0.0025"],
        ["0,5", "0.5"],
        ["20", "20"]
      ],
      a: 0,
      why: ["1 ÷ √400 = 1 ÷ 20 = 0,05.", "1 ÷ √400 = 1 ÷ 20 = 0.05."]
    },
    {
      q: ["Elke laag maakt het signaal 0,5 keer zo groot. Hoe groot is het na 10 lagen?", "Every layer makes the signal 0.5 times as big. How big is it after 10 layers?"],
      opts: [
        ["Ongeveer een duizendste", "About a thousandth"],
        ["Ongeveer een miljoenste", "About a millionth"],
        ["Ongeveer een half", "About a half"],
        ["Vijf keer zo groot", "Five times as big"]
      ],
      a: 0,
      why: ["0,5¹⁰ = 1 ÷ 1024: ongeveer een duizendste.", "0.5¹⁰ = 1 ÷ 1024: about a thousandth."]
    },
    {
      q: ["Waarom begin je niet met alle gewichten precies gelijk?", "Why do you not start with all weights exactly equal?"],
      opts: [
        ["Dan leren alle neuronen precies hetzelfde", "Then all neurons learn exactly the same"],
        ["Dan wordt het signaal direct 0", "Then the signal becomes 0 straight away"],
        ["Dan kan het netwerk niet normaliseren", "Then the network cannot normalise"],
        ["Dan past het model niet in het geheugen", "Then the model does not fit in memory"]
      ],
      a: 0,
      why: ["Gelijke neuronen krijgen gelijke hellingen en blijven gelijk.", "Equal neurons get equal slopes and stay equal."]
    },
    {
      q: ["Wat helpt om een diep netwerk stabiel te laten leren?", "What helps a deep network learn stably?"],
      opts: [
        ["Een omweg die de ingang bij de uitkomst optelt", "A shortcut that adds the input to the output"],
        ["Na elke laag gemiddelde en spreiding rechtzetten", "Straightening mean and spread after every layer"],
        ["Een plafond op de lengte van de helling", "A ceiling on the length of the slope"],
        ["Grote beginwaarden, zodat het signaal groeit", "Large starting values, so the signal grows"],
        ["Alle gewichten met hetzelfde getal beginnen", "Starting all weights with the same number"]
      ],
      a: [0, 1, 2],
      why: ["Restverbindingen, normaliseren en een plafond op de helling houden het signaal en de helling in balans. Te grote of gelijke beginwaarden laten het ontploffen of alle neuronen hetzelfde leren.", "Residual connections, normalising and a ceiling on the slope keep the signal and the slope in balance. Starting values that are too big or all equal make it explode or make all neurons learn the same."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Elke laag vermenigvuldigt het signaal; alleen bij 1 keer blijft het in balans.", "Every layer multiplies the signal; only at 1 time does it stay balanced."],
    ["Beginwaarden van ongeveer 1 ÷ √n houden de spreiding gelijk.", "Starting values of about 1 ÷ √n keep the spread the same."],
    ["Normaliseren, een omweg om de laag en een plafond op de helling houden diepe netwerken stabiel.", "Normalising, a shortcut around the layer and a ceiling on the slope keep deep networks stable."]
  ]
});
