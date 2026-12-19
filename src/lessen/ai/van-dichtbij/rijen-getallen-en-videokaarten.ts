import { les } from '../../les';

export default les({
  slug: "ai-rijen-getallen-en-videokaarten",
  titel: ["Rijen getallen en videokaarten", "Rows of numbers and graphics cards"],
  doel: ["Zie dat een laag van een netwerk één grote vermenigvuldiging van rijen getallen is, en waarom videokaarten daar zo goed in zijn.", "See that a layer of a network is one big multiplication of rows of numbers, and why graphics cards are so good at that."],
  leer: ["Een laag is rij keer rij, opgeteld, voor elk neuron: allemaal losse sommen die tegelijk kunnen.", "A layer is row times row, added up, for every neuron: lots of separate sums that can run at once."],
  kaarten: [
    {
      kop: ["Een laag is een tabel", "A layer is a table"],
      tekst: ["Zet de gewichten van een laag in een tabel: elke rij hoort bij één neuron. De ingangen zijn één rij getallen. Elk neuron doet zijn rij keer de ingangen, en telt op. Dat is alles wat een laag doet, plus de bocht.", "Put the weights of a layer in a table: each row belongs to one neuron. The inputs are one row of numbers. Each neuron does its row times the inputs, and adds up. That is all a layer does, plus the bend."],
      bouwer: ["De gewichten van een laag passen in een tabel (matrix): één rij per neuron. De ingangen zijn één rij getallen (vector). Elk neuron vermenigvuldigt zijn rij met de ingangen en telt op. Daarna komt de activatiefunctie.", "The weights of a layer fit in a table (matrix): one row per neuron. The inputs are one row of numbers (vector). Each neuron multiplies its row by the inputs and adds up. Then comes the activation function."],
      maker: ["De gewichten vormen een matrix W, de ingangen een vector x. De laag rekent W·x + b en daarna de activatie. Een batch van voorbeelden tegelijk maakt er een matrix maal matrix van.", "The weights form a matrix W, the inputs a vector x. The layer computes W·x + b and then the activation. A batch of examples at once turns it into a matrix times matrix."]
    },
    {
      kop: ["Heel veel sommetjes tegelijk", "Lots of little sums at once"],
      tekst: ["Elke rij kun je los uitrekenen, dus alle neuronen tegelijk. Een gewone processor heeft een handvol kernen. Een videokaart heeft er duizenden kleine, gemaakt om voor elke pixel tegelijk te rekenen. Precies wat een netwerk nodig heeft.", "You can calculate each row separately, so all neurons at once. An ordinary processor has a handful of cores. A graphics card has thousands of small ones, made to calculate for every pixel at once. Exactly what a network needs."],
      bouwer: ["Elke rij kun je los uitrekenen, dus alle neuronen tegelijk. Een processor (CPU) heeft een paar kernen. Een videokaart (GPU) heeft er duizenden kleine, gemaakt om voor elke pixel tegelijk te rekenen. Dat past precies bij een netwerk.", "Every row can be calculated separately, so all neurons at once. A processor (CPU) has a few cores. A graphics card (GPU) has thousands of small ones, made to calculate for every pixel at once. That fits a network exactly."],
      maker: ["Matrixvermenigvuldiging is ‘embarrassingly parallel’. GPU’s en speciale AI-chips (TPU’s, NPU’s) hebben rekeneenheden die een heel blok vermenigvuldigen-en-optellen per tik doen, vaak met getallen van 16 of 8 bits in plaats van 32.", "Matrix multiplication is embarrassingly parallel. GPUs and special AI chips (TPUs, NPUs) have units that do a whole block of multiply-and-add per tick, often with 16- or 8-bit numbers instead of 32."]
    },
    {
      kop: ["Hoeveel sommen?", "How many sums?"],
      tekst: ["Jouw proefje doet 6 keersommen. Een groot taalmodel met honderd miljard gewichten doet er voor elk woord dat het schrijft ongeveer twee keer zoveel: tweehonderd miljard. Daarom staan er hallen vol videokaarten.", "Your experiment does 6 multiplications. A big language model with a hundred billion weights does about twice that for every word it writes: two hundred billion. That is why there are halls full of graphics cards."],
      bouwer: ["Jouw proefje doet 6 vermenigvuldigingen. Een taalmodel met honderd miljard gewichten doet er per token ongeveer tweehonderd miljard. Daarom staan er rekencentra vol videokaarten (GPU’s).", "Your experiment does 6 multiplications. A language model with a hundred billion weights does about two hundred billion per token. That is why there are data centres full of graphics cards (GPUs)."],
      maker: ["Vuistregel: vooruit rekenen kost ongeveer 2 · N bewerkingen per token bij N parameters; trainen ongeveer 6 · N per token. Een model van 10¹¹ parameters getraind op 10¹³ tokens kost zo rond 6 · 10²⁴ bewerkingen.", "Rule of thumb: a forward pass costs about 2 · N operations per token for N parameters; training about 6 · N per token. A model with 10¹¹ parameters trained on 10¹³ tokens costs around 6 · 10²⁴ operations."]
    },
    {
      kop: ["Reken het na: een laag van twee neuronen", "Work it out: a layer of two neurons"],
      tekst: ["De ingangen zijn 1, 2 en 3. Neuron A heeft gewichten 1, 0 en 1: dat geeft 1 + 0 + 3 = 4. Neuron B heeft gewichten 0, 1 en −1: dat geeft 0 + 2 − 3 = −1. De laag geeft dus 4 en −1. Na de bocht blijft 4 en 0 over. Dat zijn precies de zes keersommen van het proefje.", "The inputs are 1, 2 and 3. Neuron A has weights 1, 0 and 1: that gives 1 + 0 + 3 = 4. Neuron B has weights 0, 1 and −1: that gives 0 + 2 − 3 = −1. So the layer gives 4 and −1. After the bend, 4 and 0 remain. Those are exactly the six multiplications of the experiment."],
      bouwer: ["Een tabel van gewichten heet een matrix, een rij ingangen een vector. De laag rekent matrix keer vector: elke rij van de matrix keer de vector, opgeteld. Met 2 rijen en 3 kolommen geeft dat 2 uitkomsten.", "A table of weights is called a matrix, a row of inputs a vector. The layer calculates matrix times vector: every row of the matrix times the vector, added up. With 2 rows and 3 columns that gives 2 results."],
      maker: ["Voor een hele groep voorbeelden tegelijk wordt het matrix keer matrix. Videokaarten hebben daar aparte rekenblokken voor, die per klokslag een klein blok van bijvoorbeeld 4 bij 4 vermenigvuldigen en optellen, met getallen van 16 of 8 bits.", "For a whole group of examples at once it becomes matrix times matrix. Graphics cards have separate calculation blocks for that, which multiply and add a small block of, for example, 4 by 4 every clock tick, with numbers of 16 or 8 bits."]
    },
    {
      kop: ["Wachten op het geheugen", "Waiting for memory"],
      tekst: ["Een videokaart kan razendsnel rekenen, maar de gewichten moeten wel steeds uit het geheugen komen. Voor elk woord dat een model schrijft, moet het al zijn gewichten een keer langs de rekenblokken halen. Vaak wacht de kaart dus op het geheugen, en niet op het rekenen.", "A graphics card can calculate lightning fast, but the weights have to keep coming from memory. For every word a model writes, it has to bring all its weights past the calculation blocks once. So the card is often waiting for memory, not for calculating."],
      bouwer: ["Daarom hebben videokaarten voor AI heel snel geheugen vlak naast de chip, dat terabytes per seconde levert. Door veel vragen tegelijk te verwerken, gebruik je elk opgehaald gewicht voor meer sommen.", "That is why graphics cards for AI have very fast memory right next to the chip, delivering terabytes per second. By handling many questions at once, you use every fetched weight for more sums."],
      maker: ["Het aantal sommen per opgehaalde byte heet de rekenintensiteit. Bij één vraag tegelijk is die ongeveer 1 som per byte, terwijl een moderne kaart honderden sommen per byte aankan. Veel vragen samen nemen, en de tussenresultaten van eerdere woorden bewaren, verhoogt de benutting.", "The number of sums per fetched byte is called the arithmetic intensity. With one question at a time it is about 1 sum per byte, while a modern card can handle hundreds of sums per byte. Taking many questions together, and keeping the intermediate results of earlier words, raises the use."]
    }
  ],
  proef: {
    w: "matrix",
    kop: ["Proefje: een laag met de hand", "Try it: a layer by hand"],
    tekst: ["Twee neuronen, drie ingangen. Elke rij gewichten keer de ingangen, opgeteld, geeft één uitgang. Stel de ingangen in.", "Two neurons, three inputs. Each row of weights times the inputs, added up, gives one output. Set the inputs."],
    opdracht: ["Laat de laag 4 en 7 uitgeven.", "Make the layer output 4 and 7."]
  },
  vragen: [
    {
      q: ["Gewichten 1, 2, 0 en ingangen 3, 1, 5. Wat geeft het neuron (zonder bocht)?", "Weights 1, 2, 0 and inputs 3, 1, 5. What does the neuron give (without a bend)?"],
      opts: [
        ["5", "5"],
        ["9", "9"],
        ["6", "6"],
        ["10", "10"]
      ],
      a: 0,
      why: ["1 × 3 + 2 × 1 + 0 × 5 = 5.", "1 × 3 + 2 × 1 + 0 × 5 = 5."]
    },
    {
      q: ["Waarom is een videokaart goed in AI?", "Why is a graphics card good at AI?"],
      opts: [
        ["Hij doet duizenden kleine sommen tegelijk", "It does thousands of small sums at once"],
        ["Hij heeft een groter scherm", "It has a bigger screen"],
        ["Hij kan beter denken", "It can think better"],
        ["Hij hoeft de gewichten van het model niet te gebruiken", "It does not need to use the model’s weights"]
      ],
      a: 0,
      why: ["Elke rij is een losse som, dus alles kan tegelijk.", "Each row is a separate sum, so everything can run at once."]
    },
    {
      q: ["Een model heeft 10 miljard gewichten. Ongeveer hoeveel sommen per woord?", "A model has 10 billion weights. Roughly how many sums per word?"],
      opts: [
        ["20 miljard", "20 billion"],
        ["10", "10"],
        ["10 duizend", "10 thousand"],
        ["10 miljoen", "10 million"]
      ],
      a: 0,
      why: ["Ongeveer twee per gewicht: één keer, één plus.", "About two per weight: one times, one plus."]
    }
  ],
  kern: [
    ["Een laag is een tabel met gewichten: elke rij hoort bij één neuron.", "A layer is a table of weights: each row belongs to one neuron."],
    ["Elke rij kun je los uitrekenen, dus alle neuronen tegelijk.", "Each row can be calculated separately, so all neurons at once."],
    ["Een videokaart heeft duizenden kernen die dat tegelijk doen.", "A graphics card has thousands of cores that do that at the same time."]
  ]
});
