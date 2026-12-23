import { les } from '../../les';

export default les({
  slug: "ai-vak-rekenen-met-rijen-en-tabellen",
  titel: ["Rekenen met rijen en tabellen", "Calculating with rows and tables"],
  doel: ["Reken een hele laag van een netwerk in één keer uit, met een rij getallen en een tabel met gewichten.", "Calculate a whole layer of a network in one go, with a row of numbers and a table of weights."],
  leer: ["Een laag van een netwerk is een tabel keer een rij: elke rij van de tabel is één neuron.", "A layer of a network is a table times a row: every row of the table is one neuron."],
  kaarten: [
    {
      kop: ["Alles wordt een rij getallen", "Everything becomes a row of numbers"],
      tekst: ["Een netwerk rekent niet met woorden of plaatjes, maar met rijen getallen. Een dag is bijvoorbeeld (18, 3, 0): 18 graden, windkracht 3 en geen regen. Een plaatje van 28 bij 28 puntjes is een rij van 784 getallen. Hoeveel getallen er in de rij staan, heet de lengte. De volgorde ligt vast: het eerste getal is altijd de temperatuur. Draai je ze om, dan rekent het netwerk rustig door met een dag van 3 graden en windkracht 18.", "A network does not calculate with words or pictures, but with rows of numbers. A day is for example (18, 3, 0): 18 degrees, wind force 3 and no rain. A picture of 28 by 28 dots is a row of 784 numbers. How many numbers are in the row is called the length. The order is fixed: the first number is always the temperature. If you swap them, the network calmly carries on with a day of 3 degrees and wind force 18."],
      bouwer: ["Zo’n rij heet een vector. De dag (18, 3, 0) is een vector met drie getallen; je kunt hem zien als een punt in een ruimte met drie richtingen. Woorden worden in een taalmodel vectoren van honderden of duizenden getallen.", "Such a row is called a vector. The day (18, 3, 0) is a vector with three numbers; you can see it as a point in a space with three directions. In a language model words become vectors of hundreds or thousands of numbers."],
      maker: ["Een vector x ∈ ℝⁿ heeft n componenten x₁ … xₙ; n is de dimensie. Afbeeldingen, geluid en tekst worden eerst omgezet naar vectoren: pixelwaarden, geluidssterkte per frequentie of een embedding per token. Alles daarna is lineaire algebra.", "A vector x ∈ ℝⁿ has n components x₁ … xₙ; n is the dimension. Images, sound and text are first converted into vectors: pixel values, loudness per frequency or an embedding per token. Everything after that is linear algebra."]
    },
    {
      kop: ["Keer en optellen in één woord", "Times and add in one word"],
      tekst: ["Een neuron vermenigvuldigt elke ingang met zijn gewicht en telt alles op. Met ingangen (2, 0, 1) en gewichten (1, 3, 2) is dat 2 × 1 + 0 × 3 + 1 × 2 = 4. Die som komt zo vaak voor dat hij een eigen naam heeft. Hij heet het inwendig product. Je doet het zelf ook bij de kassa: aantal keer prijs, en dan alles bij elkaar. Twee broden, nul kazen en één appel is precies zo’n som. Hoe hoger de uitkomst, hoe beter de ingang bij de gewichten past.", "A neuron multiplies every input by its weight and adds everything up. With inputs (2, 0, 1) and weights (1, 3, 2) that is 2 × 1 + 0 × 3 + 1 × 2 = 4. That sum comes up so often that it has its own name. It is called the dot product. You do it yourself at the checkout: number times price, and then everything together. Two loaves, no cheese and one apple is exactly such a sum. The higher the result, the better the input fits the weights."],
      bouwer: ["Dit heet het inwendig product (dot product): x · w = x₁w₁ + x₂w₂ + x₃w₃. Een neuron rekent x · w + b uit, met b de drempel (bias), en stuurt dat door een activatiefunctie.", "This is called the dot product: x · w = x₁w₁ + x₂w₂ + x₃w₃. A neuron calculates x · w + b, with b the bias, and passes that through an activation function."],
      maker: ["x · w = Σ xᵢwᵢ = |x||w| cos θ. Het inwendig product is groot als twee vectoren dezelfde kant op wijzen; zo meet het hoe goed een invoer bij het patroon van het neuron past. Dezelfde maat zit in aandacht: query · key.", "x · w = Σ xᵢwᵢ = |x||w| cos θ. The dot product is large when two vectors point the same way; that is how it measures how well an input fits the neuron’s pattern. The same measure is inside attention: query · key."]
    },
    {
      kop: ["Een tabel met gewichten", "A table of weights"],
      tekst: ["Een laag heeft meerdere neuronen. Zet de gewichten van elk neuron op een eigen rij, dan krijg je een tabel. Tabel met rijen (1, 0, 2) en (0, 1, −1), ingang (3, 1, 2). Rij één: 3 + 0 + 4 = 7. Rij twee: 0 + 1 − 2 = −1. De laag geeft dus (7, −1). Dit heet een tabel keer een rij, en het is de som waar bijna alle rekentijd van een AI in gaat zitten. De lengte van de ingang moet wel gelijk zijn aan die van elke rij in de tabel.", "A layer has several neurons. Put the weights of each neuron on its own row and you get a table. Table with rows (1, 0, 2) and (0, 1, −1), input (3, 1, 2). Row one: 3 + 0 + 4 = 7. Row two: 0 + 1 − 2 = −1. So the layer gives (7, −1). This is called a table times a row, and it is the sum that takes up almost all of an AI’s computing time. The length of the input does have to equal that of each row in the table."],
      heel: ['bouwer'], bouwer: ["Zo’n tabel heet een matrix W. Matrix keer vector, W·x, geeft voor elke rij een inwendig product: één getal per neuron. Een matrix met 2 rijen en 3 kolommen maakt van 3 ingangen 2 uitgangen.", "Such a table is called a matrix W. Matrix times vector, W·x, gives a dot product for every row: one number per neuron. A matrix with 2 rows and 3 columns turns 3 inputs into 2 outputs."],
      maker: ["Een laag is y = W·x + b met W ∈ ℝ^(m×n), x ∈ ℝⁿ en y ∈ ℝᵐ. Het aantal kolommen van W moet gelijk zijn aan de lengte van x, anders bestaat het product niet; zo’n vormfout is een van de meest voorkomende fouten in AI-code.", "A layer is y = W·x + b with W ∈ ℝ^(m×n), x ∈ ℝⁿ and y ∈ ℝᵐ. The number of columns of W must equal the length of x, otherwise the product does not exist; such a shape error is one of the most common bugs in AI code."]
    },
    {
      kop: ["Daarna de knik", "Then the bend"],
      tekst: ["Na de tabel komt bij elk getal dezelfde knik: negatief wordt 0, positief blijft staan. Van (7, −1) wordt (7, 0). Zonder die knik zou een stapel lagen samen niet meer kunnen dan één laag. Met de knik kan het netwerk bochten en hoeken leren. Met alleen keer en plus krijg je altijd een rechte lijn, hoeveel lagen je ook stapelt. De knik is dus een heel klein dingetje dat het verschil maakt tussen een liniaal en een passer.", "After the table every number gets the same bend: negative becomes 0, positive stays. So (7, −1) becomes (7, 0). Without that bend a stack of layers together could do no more than one layer. With the bend the network can learn curves and corners. With only times and plus you always get a straight line, however many layers you stack. So the bend is a tiny thing that makes the difference between a ruler and a pair of compasses."],
      heel: ['bouwer'], bouwer: ["Die knik is de activatiefunctie ReLU: max(0, x). Twee lagen zonder activatie, W₂·(W₁·x), zijn samen gewoon één matrix W₂W₁. De activatie maakt het netwerk niet-lineair.", "That bend is the activation function ReLU: max(0, x). Two layers without activation, W₂·(W₁·x), together are simply one matrix W₂W₁. The activation makes the network non-linear."],
      maker: ["Een volledig netwerk is een keten f(x) = W₃·σ(W₂·σ(W₁·x + b₁) + b₂) + b₃. Met genoeg neuronen kan zo’n keten elke nette functie benaderen (universele benaderingsstelling). ReLU is populair omdat de helling 0 of 1 is: goedkoop en het signaal dooft niet uit.", "A full network is a chain f(x) = W₃·σ(W₂·σ(W₁·x + b₁) + b₂) + b₃. With enough neurons such a chain can approximate any well-behaved function (universal approximation theorem). ReLU is popular because the slope is 0 or 1: cheap, and the signal does not fade."]
    },
    {
      kop: ["Hoeveel getallen zit er in een laag?", "How many numbers are in a layer?"],
      tekst: ["Tel de vakjes van de tabel en tel er één drempel per neuron bij. Een laag van 784 puntjes naar 100 neuronen heeft 784 × 100 = 78 400 gewichten en 100 drempels: 78 500 getallen. Zo groeit een model snel naar miljoenen getallen. Zo’n drempel is een getal dat er los bij opgeteld wordt en bepaalt hoe snel een neuron reageert. Lees je ergens dat een model 7 miljard parameters heeft, dan is dat gewoon deze telling voor alle lagen samen.", "Count the cells of the table and add one bias per neuron. A layer from 784 dots to 100 neurons has 784 × 100 = 78,400 weights and 100 biases: 78,500 numbers. That is how a model quickly grows to millions of numbers. Such a threshold is a number added separately that decides how easily a neuron reacts. If you read somewhere that a model has 7 billion parameters, that is simply this count for all layers together."],
      bouwer: ["Een laag van n naar m heeft m × n + m parameters. Elke parameter is meestal een getal van 2 of 4 bytes. Een model met 7 miljard parameters in 2 bytes is dus 14 GB groot.", "A layer from n to m has m × n + m parameters. Each parameter is usually a number of 2 or 4 bytes. So a model with 7 billion parameters at 2 bytes is 14 GB in size."],
      maker: ["Bij een transformer zit het meeste in de matrices: per blok ongeveer 12 × d² parameters (aandacht 4d², voedingslaag 8d²). Met d = 4096 en 32 blokken is dat ruim 6 miljard. Kwantiseren naar 8 of 4 bits per getal maakt het model twee tot vier keer kleiner.", "In a transformer most of it is in the matrices: about 12 × d² parameters per block (attention 4d², feed-forward 8d²). With d = 4096 and 32 blocks that is over 6 billion. Quantising to 8 or 4 bits per number makes the model two to four times smaller."]
    },
    {
      kop: ["Waarom een videokaart helpt", "Why a graphics card helps"],
      tekst: ["Elke rij van de tabel kun je los uitrekenen: geen enkele rij wacht op een andere. Een videokaart heeft duizenden kleine rekenkernen die tegelijk elk een stuk doen. Stop je 64 voorbeelden tegelijk in de laag, dan wordt het een tabel keer een tabel, en is de kaart nog beter benut. Het lijkt op een oven: één koekje bakken duurt bijna net zo lang als een hele plaat vol.", "You can calculate every row of the table separately: no row waits for another. A graphics card has thousands of small cores that each do a piece at the same time. Put 64 examples into the layer at once and it becomes a table times a table, and the card is used even better. It is like an oven: baking one biscuit takes almost as long as a whole tray full."],
      bouwer: ["Een groepje voorbeelden heet een batch. Matrix keer matrix kost voor een laag van n naar m met batch B ongeveer m × n × B vermenigvuldigingen. Videokaarten hebben speciale rekenkernen die kleine matrixblokjes in één stap vermenigvuldigen.", "A group of examples is called a batch. Matrix times matrix for a layer from n to m with batch B costs about m × n × B multiplications. Graphics cards have special cores that multiply small matrix blocks in one step."],
      maker: ["Een matrixproduct (m×n)·(n×B) kost 2mnB bewerkingen (FLOP) en leest maar mn + nB + mB getallen. De verhouding rekenwerk per geheugentoegang groeit met B; daarom is een grotere batch efficiënter, tot het geheugen vol is. Rekenen in 16 bits (bfloat16) verdubbelt de snelheid nog eens.", "A matrix product (m×n)·(n×B) costs 2mnB operations (FLOP) and reads only mn + nB + mB numbers. The ratio of work per memory access grows with B; that is why a bigger batch is more efficient, until memory is full. Calculating in 16 bits (bfloat16) doubles the speed again."]
    },
    {
      kop: ["Reken het na: een tweede laag", "Work it out: a second layer"],
      tekst: ["De eerste laag gaf (7, 0). Die rij gaat de volgende laag in. Neem een tabel met de rijen (1, 1) en (2, −1). Rij één: 7 × 1 + 0 × 1 = 7. Rij twee: 7 × 2 + 0 × −1 = 14. Na de knik blijft (7, 14) over. Zo gaat de uitkomst van de ene laag steeds de volgende in, tot de laatste laag het antwoord geeft. Tien lagen of honderd: het blijft steeds dit ene rondje.", "The first layer gave (7, 0). That row goes into the next layer. Take a table with the rows (1, 1) and (2, −1). Row one: 7 × 1 + 0 × 1 = 7. Row two: 7 × 2 + 0 × −1 = 14. After the kink (7, 14) remains. That way the output of one layer keeps going into the next, until the last layer gives the answer. Ten layers or a hundred: it is always this same loop."],
      heel: ['bouwer'], bouwer: ["Laag twee is weer tabel keer rij: (1, 1) · (7, 0) = 7 en (2, −1) · (7, 0) = 14. De tabel van laag twee heeft zoveel kolommen als laag één neuronen had. Zo passen de maten van de lagen in elkaar, als schakels van een ketting.", "Layer two is again table times row: (1, 1) · (7, 0) = 7 and (2, −1) · (7, 0) = 14. The table of layer two has as many columns as layer one had neurons. That way the sizes of the layers fit together, like links of a chain."],
      maker: ["Een netwerk van twee lagen is y = ReLU(W₂ · ReLU(W₁x + b₁) + b₂), met W₁ ∈ ℝ^(2×3) en W₂ ∈ ℝ^(2×2). De vormen moeten passen: het aantal kolommen van W₂ is het aantal rijen van W₁. Zonder ReLU zou W₂W₁ samen één matrix zijn.", "A two-layer network is y = ReLU(W₂ · ReLU(W₁x + b₁) + b₂), with W₁ ∈ ℝ^(2×3) and W₂ ∈ ℝ^(2×2). The shapes must fit: the number of columns of W₂ is the number of rows of W₁. Without ReLU, W₂W₁ together would be a single matrix."]
    }
  ],
  proef: {
    w: "laagtabel",
    kop: ["Proefje: reken een laag uit", "Try it: calculate a layer"],
    tekst: ["De tabel met gewichten ligt vast: rij één is (1, 0, 2), rij twee is (0, 1, −1). Schuif de drie ingangen en kijk hoe elke rij een inwendig product uitrekent, en wat de knik ervan maakt.", "The table of weights is fixed: row one is (1, 0, 2), row two is (0, 1, −1). Slide the three inputs and see how every row calculates a dot product, and what the bend makes of it."],
    opdracht: ["Zorg dat de laag na de knik precies (5, 0) geeft.", "Make the layer give exactly (5, 0) after the bend."]
  },
  vragen: [
    {
      q: ["Wat is het inwendig product van (1, 2) en (3, 1)?", "What is the dot product of (1, 2) and (3, 1)?"],
      opts: [
        ["5", "5"],
        ["7", "7"],
        ["(3, 2)", "(3, 2)"],
        ["4", "4"]
      ],
      a: 0,
      why: ["1 × 3 + 2 × 1 = 3 + 2 = 5.", "1 × 3 + 2 × 1 = 3 + 2 = 5."]
    },
    {
      q: ["Een tabel met gewichten heeft 3 rijen en 5 kolommen. Hoeveel getallen komen er uit de laag?", "A table of weights has 3 rows and 5 columns. How many numbers come out of the layer?"],
      opts: [
        ["3", "3"],
        ["5", "5"],
        ["15", "15"],
        ["8", "8"]
      ],
      a: 0,
      why: ["Elke rij is één neuron en geeft één getal: 3 uitgangen.", "Every row is one neuron and gives one number: 3 outputs."]
    },
    {
      q: ["Hoeveel getallen heeft een laag van 10 ingangen naar 5 neuronen, met drempels?", "How many numbers does a layer from 10 inputs to 5 neurons have, with biases?"],
      opts: [
        ["55", "55"],
        ["50", "50"],
        ["15", "15"],
        ["60", "60"]
      ],
      a: 0,
      why: ["10 × 5 = 50 gewichten, plus 5 drempels: 55.", "10 × 5 = 50 weights, plus 5 biases: 55."]
    },
    {
      q: ["Waarom kan een videokaart een laag zo snel uitrekenen?", "Why can a graphics card calculate a layer so fast?"],
      opts: [
        ["Alle rijen kunnen tegelijk, want geen rij wacht op een andere", "All rows can go at once, because no row waits for another"],
        ["Hij slaat de kleine getallen over, want die tellen nauwelijks", "It skips the small numbers, because they hardly count"],
        ["Hij rekent alleen met nullen en enen, en dat gaat sneller", "It only calculates with zeros and ones, which is quicker"],
        ["Hij onthoudt de antwoorden van gisteren en zoekt ze op", "It remembers yesterday’s answers and looks them up"]
      ],
      a: 0,
      why: ["Elke rij is een los inwendig product; duizenden kernen doen er elk één.", "Every row is a separate dot product; thousands of cores each do one."]
    }
  ],
  kern: [
    ["Een netwerk rekent met rijen getallen (vectoren).", "A network calculates with rows of numbers (vectors)."],
    ["Een laag is een tabel keer een rij: elke rij van de tabel is één neuron.", "A layer is a table times a row: each row of the table is one neuron."],
    ["Na de tabel komt een knik: negatief wordt 0, positief blijft staan.", "After the table comes a kink: negative becomes 0, positive stays."]
  ]
});
