import { les } from '../../les.ts';

export default les({
  slug: "ai-rijen-getallen-en-videokaarten",
  titel: ["Rijen getallen en videokaarten", "Rows of numbers and graphics cards"],
  doel: ["Zie dat een laag van een netwerk één grote vermenigvuldiging van rijen getallen is, en waarom videokaarten daar zo goed in zijn.", "See that a layer of a network is one big multiplication of rows of numbers, and why graphics cards are so good at that."],
  leer: ["Een laag is rij keer rij, opgeteld, voor elk neuron: allemaal losse sommen die tegelijk kunnen.", "A layer is row times row, added up, for every neuron: lots of separate sums that can run at once."],
  kaarten: [
    {
      kop: ["Een laag is een tabel", "A layer is a table"],
      tekst: ["Zet de gewichten van een laag in een tabel: elke rij hoort bij één neuron. De ingangen zijn één rij getallen. Elk neuron doet zijn rij keer de ingangen, en telt op. Dat is alles wat een laag doet, plus de bocht. Ook de uitkomst is weer één rij getallen, en die gaat zo de volgende laag in. Een heel netwerk is dus een stapel tabellen, en wat er in die tabellen staat is alles wat het ooit geleerd heeft.", "Put the weights of a layer in a table: each row belongs to one neuron. The inputs are one row of numbers. Each neuron does its row times the inputs, and adds up. That is all a layer does, plus the bend. The result is again one row of numbers, and it goes straight into the next layer. So a whole network is a stack of tables, and what is in those tables is everything it has ever learned."],
      bouwer: ["Zo’n tabel heet een matrix en een rij getallen een vector. Een laag met 4 neuronen en 3 ingangen heeft een matrix van 4 bij 3: twaalf gewichten. Neuron één met rij (2, 0, 1) en ingangen (1, 5, 3) geeft 2 + 0 + 3 = 5. Daarna komt de activatiefunctie.", "Such a table is called a matrix and a row of numbers a vector. A layer with 4 neurons and 3 inputs has a matrix of 4 by 3: twelve weights. Neuron one with row (2, 0, 1) and inputs (1, 5, 3) gives 2 + 0 + 3 = 5. After that comes the activation function."],
      maker: ["De gewichten vormen een matrix W, de ingangen een vector x. De laag rekent W·x + b en daarna de activatie. Een batch van voorbeelden tegelijk maakt er een matrix maal matrix van.", "The weights form a matrix W, the inputs a vector x. The layer computes W·x + b and then the activation. A batch of examples at once turns it into a matrix times matrix."]
    },
    {
      kop: ["Heel veel sommetjes tegelijk", "Lots of little sums at once"],
      tekst: ["Elke rij kun je los uitrekenen, dus alle neuronen tegelijk. Een gewone processor heeft een handvol kernen. Een videokaart heeft er duizenden kleine, gemaakt om voor elke pixel tegelijk te rekenen. Precies wat een netwerk nodig heeft. Denk aan een klas die elk één sommetje van een groot blad krijgt: na een halve minuut is alles af. Daarom duurt trainen op een gewone laptop dagen waar een videokaart er een uur over doet.", "You can calculate each row separately, so all neurons at once. An ordinary processor has a handful of cores. A graphics card has thousands of small ones, made to calculate for every pixel at once. Exactly what a network needs. Think of a room of people who each get one sum from a big sheet: half a minute later everything is done. That is why training on an ordinary laptop takes days where a graphics card needs an hour."],
      bouwer: ["Veel sommen tegelijk doen heet parallel rekenen. Een gewone processor (CPU) heeft misschien 8 kernen, een videokaart (GPU) enkele duizenden kleine. Nieuwe videokaarten hebben ook aparte rekenblokken die een klein stukje van een matrix in één keer doen, speciaal voor netwerken.", "Doing many sums at once is called parallel computing. An ordinary processor (CPU) may have 8 cores, a graphics card (GPU) several thousand small ones. New graphics cards also have separate blocks that do a small piece of a matrix in one go, made especially for networks."],
      maker: ["Matrixvermenigvuldiging is ‘embarrassingly parallel’. GPU’s en speciale AI-chips (TPU’s, NPU’s) hebben rekeneenheden die een heel blok vermenigvuldigen-en-optellen per tik doen, vaak met getallen van 16 of 8 bits in plaats van 32.", "Matrix multiplication is embarrassingly parallel. GPUs and special AI chips (TPUs, NPUs) have units that do a whole block of multiply-and-add per tick, often with 16- or 8-bit numbers instead of 32."]
    },
    {
      kop: ["Hoeveel sommen?", "How many sums?"],
      tekst: ["Een tabel met twee rijen van drie gewichten keer drie ingangen kost 2 × 3 = 6 keersommen: één per gewicht. Een groot taalmodel met honderd miljard gewichten doet voor elk woord dat het schrijft ook per gewicht een keersom en een optelsom. Dat zijn er samen tweehonderd miljard. Daarom staan er hallen vol videokaarten. Voor een antwoord van honderd woorden zijn het er twintig biljoen. Reken je elke seconde één som uit, dag en nacht, dan ben je daar ruim zeshonderdduizend jaar mee bezig.", "A table with two rows of three weights times three inputs takes 2 × 3 = 6 multiplications: one per weight. A big language model with a hundred billion weights also does one multiplication and one addition per weight for every word it writes. Together that is two hundred billion. That is why there are halls full of graphics cards. For an answer of a hundred words it is twenty trillion. If you did one sum every second, day and night, it would take you over six hundred thousand years."],
      bouwer: ["Rekenkracht meet je in FLOPS: kommagetalsommen per seconde. Een snelle kaart haalt er zo’n duizend biljoen per seconde. Tweehonderd miljard sommen zijn dan in een fractie van een milliseconde klaar. Toch duurt een woord langer, want alle gewichten moeten ook nog uit het geheugen komen.", "Computing power is measured in FLOPS: sums with decimals per second. A fast card does about a thousand trillion per second. Two hundred billion sums are then done in a fraction of a millisecond. Still a word takes longer, because all the weights must also come out of memory."],
      maker: ["Vuistregel: vooruit rekenen kost ongeveer 2 · N bewerkingen per token bij N parameters; trainen ongeveer 6 · N per token. Een model van 10¹¹ parameters getraind op 10¹³ tokens kost zo rond 6 · 10²⁴ bewerkingen.", "Rule of thumb: a forward pass costs about 2 · N operations per token for N parameters; training about 6 · N per token. A model with 10¹¹ parameters trained on 10¹³ tokens costs around 6 · 10²⁴ operations."]
    },
    {
      kop: ["Reken het na: een laag van twee neuronen", "Work it out: a layer of two neurons"],
      tekst: ["De ingangen zijn 1, 2 en 3. Neuron A heeft gewichten 1, 0 en 1: dat geeft 1 + 0 + 3 = 4. Neuron B heeft gewichten 0, 1 en −1: dat geeft 0 + 2 − 3 = −1. De laag geeft dus 4 en −1. Na de bocht blijft 4 en 0 over. Dat zijn precies de zes keersommen van het proefje. Voer je een andere rij ingangen in, dan blijven de gewichten staan en verandert alleen de uitkomst. Leren doet het precies andersom.", "The inputs are 1, 2 and 3. Neuron A has weights 1, 0 and 1: that gives 1 + 0 + 3 = 4. Neuron B has weights 0, 1 and −1: that gives 0 + 2 − 3 = −1. So the layer gives 4 and −1. After the bend, 4 and 0 remain. Those are exactly the six multiplications of the experiment. If you feed in another row of inputs, the weights stay and only the result changes. Learning does it exactly the other way round."],
      bouwer: ["Een tabel van gewichten heet een matrix, een rij ingangen een vector. De laag rekent matrix keer vector: elke rij van de matrix keer de vector, opgeteld. Met 2 rijen en 3 kolommen geeft dat 2 uitkomsten.", "A table of weights is called a matrix, a row of inputs a vector. The layer calculates matrix times vector: every row of the matrix times the vector, added up. With 2 rows and 3 columns that gives 2 results."],
      maker: ["Voor een hele groep voorbeelden tegelijk wordt het matrix keer matrix. Videokaarten hebben daar aparte rekenblokken voor, die per klokslag een klein blok van bijvoorbeeld 4 bij 4 vermenigvuldigen en optellen, met getallen van 16 of 8 bits.", "For a whole group of examples at once it becomes matrix times matrix. Graphics cards have separate calculation blocks for that, which multiply and add a small block of, for example, 4 by 4 every clock tick, with numbers of 16 or 8 bits."]
    },
    {
      kop: ["Wachten op het geheugen", "Waiting for memory"],
      tekst: ["Een videokaart kan razendsnel rekenen, maar de gewichten moeten wel steeds uit het geheugen komen. Voor elk woord dat een model schrijft, moet het al zijn gewichten een keer langs de rekenblokken halen. Vaak wacht de kaart dus op het geheugen, en niet op het rekenen. Daarom zit er op zulke kaarten heel duur en snel geheugen, vlak naast de chip.", "A graphics card can calculate lightning fast, but the weights have to keep coming from memory. For every word a model writes, it has to bring all its weights past the calculation blocks once. So the card is often waiting for memory, not for calculating. That is why such cards have very expensive, fast memory right next to the chip."],
      bouwer: ["Daarom hebben videokaarten voor AI heel snel geheugen vlak naast de chip, dat terabytes per seconde levert. Door veel vragen tegelijk te verwerken, gebruik je elk opgehaald gewicht voor meer sommen.", "That is why graphics cards for AI have very fast memory right next to the chip, delivering terabytes per second. By handling many questions at once, you use every fetched weight for more sums."],
      maker: ["Het aantal sommen per opgehaalde byte heet de rekenintensiteit. Bij één vraag tegelijk is die ongeveer 1 som per byte, terwijl een moderne kaart honderden sommen per byte aankan. Veel vragen samen nemen, en de tussenresultaten van eerdere woorden bewaren, verhoogt de benutting.", "The number of sums per fetched byte is called the arithmetic intensity. With one question at a time it is about 1 sum per byte, while a modern card can handle hundreds of sums per byte. Taking many questions together, and keeping the intermediate results of earlier words, raises the use."]
    },
    {
      kop: ["Veel voorbeelden tegelijk", "Many examples at once"],
      tekst: ["Bij het trainen rekent een netwerk niet één voorbeeld tegelijk uit. Het zet bijvoorbeeld 256 voorbeelden onder elkaar in een tabel. Dan doet het in één keer de tabel met voorbeelden keer de tabel met gewichten. De gewichten komen één keer uit het geheugen en worden 256 keer gebruikt. Dat houdt de rekenblokken van de videokaart bezig in plaats van wachtend.", "During training a network does not calculate one example at a time. It puts, for example, 256 examples below each other in a table. Then it does the table of examples times the table of weights in one go. The weights come out of memory once and are used 256 times. That keeps the graphics card’s calculating blocks busy instead of waiting."],
      bouwer: ["Een stapel voorbeelden is een tabel, en tabel keer tabel is één grote vermenigvuldiging. Per opgehaald gewicht doet de kaart dan 256 keer zoveel sommen. Daarom trainen netwerken met stapels, en daarom passen videokaarten er zo goed bij.", "A stack of examples is a table, and table times table is one big multiplication. Per fetched weight the card then does 256 times as many sums. That is why networks train in batches, and why graphics cards suit them so well."],
      maker: ["Met een batch wordt een matrix-vectorproduct een matrix-matrixproduct (GEMM). De rekenintensiteit, het aantal bewerkingen per gelezen byte, groeit met de batchgrootte. Boven een bepaalde batch is de kaart door zijn rekenkracht begrensd in plaats van door zijn geheugenbandbreedte.", "With a batch a matrix-vector product becomes a matrix-matrix product (GEMM). The arithmetic intensity, the number of operations per byte read, grows with the batch size. Above a certain batch the card is limited by its compute instead of by its memory bandwidth."]
    },
    {
      kop: ["Kortere getallen, sneller rekenen", "Shorter numbers, faster calculating"],
      tekst: ["Een getal in een computer neemt een vast aantal bits in. Gewone rekenprogramma’s gebruiken vaak 32 bits per getal. Netwerken kunnen ook met 16 bits, en bij het gebruiken zelfs met 8 of minder. Dan passen er twee of vier keer zoveel getallen in het geheugen, en kan de videokaart er per seconde veel meer verwerken. Het netwerk wordt er bijna niet slechter van.", "A number in a computer takes up a fixed number of bits. Ordinary calculating programs often use 32 bits per number. Networks can also work with 16 bits, and when being used even with 8 or fewer. Then two or four times as many numbers fit in memory, and the graphics card can process many more per second. The network hardly gets any worse from it."],
      bouwer: ["Een 16-bits getal is half zo groot als een 32-bits getal, dus het geheugen en de verbinding met de rekenblokken gaan twee keer zo ver. Speciale rekenblokken doen kleinere getallen ook sneller. Bij het trainen houdt men de gewichten vaak nog wel in 32 bits bij.", "A 16-bit number is half the size of a 32-bit number, so memory and the link to the calculating blocks go twice as far. Special calculating blocks also handle smaller numbers faster. During training the weights are often still kept in 32 bits."],
      maker: ["Mixed precision: rekenen in bf16 of fp16, een hoofdkopie van de gewichten in fp32. bf16 heeft hetzelfde exponentbereik als fp32 en is daardoor stabieler dan fp16. Tensorkernen halen in fp8 nog eens ongeveer twee keer de doorvoer van bf16.", "Mixed precision: calculating in bf16 or fp16, a master copy of the weights in fp32. bf16 has the same exponent range as fp32 and is therefore more stable than fp16. Tensor cores reach about twice the throughput of bf16 again in fp8."]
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
