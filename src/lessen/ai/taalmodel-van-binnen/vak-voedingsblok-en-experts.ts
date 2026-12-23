import { les } from '../../les';

export default les({
  slug: "ai-vak-voedingsblok-en-experts",
  titel: ["Het voedingsblok en experts", "The feed-forward block and experts"],
  doel: ["Zie wat het andere deel van een transformerblok doet, waar de meeste getallen zitten, en hoe experts een model groot maar zuinig maken.", "See what the other part of a transformer block does, where most of the numbers are, and how experts make a model big but frugal."],
  leer: ["Na de aandacht rekent elk woord apart door een breed netwerk. Met experts rekent per woord maar een klein deel daarvan mee.", "After attention every word is calculated separately through a wide network. With experts only a small part of it takes part per word."],
  kaarten: [
    {
      kop: ["Na het kijken: nadenken per woord", "After looking: thinking per word"],
      tekst: ["Een transformerblok heeft twee delen. Eerst de aandacht: elk woord haalt informatie op bij andere woorden. Dan het voedingsblok: elk woord rekent apart, zonder naar de rest te kijken. Het maakt zijn rij getallen eerst vier keer zo breed, zet er de knik op, en maakt hem weer smal. Vergelijk het met een vergadering: eerst luistert iedereen naar elkaar, daarna gaat ieder terug naar het eigen bureau om het te verwerken.", "A transformer block has two parts. First attention: every word fetches information from other words. Then the feed-forward block: every word calculates separately, without looking at the rest. It first makes its row of numbers four times as wide, applies the bend, and makes it narrow again. Compare it with a meeting: first everyone listens to each other, then each goes back to their own desk to work it out."],
      bouwer: ["Het voedingsblok (feed-forward network, MLP) is: uit = W₂ · knik(W₁ · x). Met breedte d = 4096 is de tussenlaag 16 384 breed. Rond beide delen zit een restverbinding en een normalisatie.", "The feed-forward block (feed-forward network, MLP) is: out = W₂ · bend(W₁ · x). With width d = 4096 the middle layer is 16,384 wide. Around both parts there is a residual connection and a normalisation."],
      maker: ["Moderne modellen gebruiken een poortvariant: SwiGLU(x) = (Swish(W₁x) ⊙ W₃x) W₂, met een tussenbreedte van ongeveer 8d ÷ 3 zodat het aantal parameters gelijk blijft. Swish is x × sigmoïde(x), een zachte versie van de knik.", "Modern models use a gated variant: SwiGLU(x) = (Swish(W₁x) ⊙ W₃x) W₂, with a middle width of about 8d ÷ 3 so the number of parameters stays the same. Swish is x × sigmoid(x), a soft version of the bend."]
    },
    {
      kop: ["Hier zitten de meeste getallen", "This is where most numbers are"],
      tekst: ["Tel de gewichten in één blok. De aandacht heeft vier tabellen van d bij d: 4 × d². Het voedingsblok heeft twee tabellen van d bij 4d: 8 × d². Twee derde van alle getallen zit dus in het voedingsblok. Bij d = 4096 is dat per blok ruim 134 miljoen. Reken maar na: 4096 × 4096 is bijna 16,8 miljoen, en dat acht keer. Met tientallen van zulke blokken op elkaar zit je al snel aan miljarden, nog voor je de woordenlijst meetelt.", "Count the weights in one block. Attention has four tables of d by d: 4 × d². The feed-forward block has two tables of d by 4d: 8 × d². So two thirds of all numbers are in the feed-forward block. At d = 4096 that is over 134 million per block. Just check: 4096 × 4096 is almost 16.8 million, and that eight times. With dozens of such blocks stacked you soon reach billions, before you even count the vocabulary."],
      heel: ['bouwer'], bouwer: ["8 × 4096² = 8 × 16 777 216 ≈ 134 miljoen. Met 32 blokken is dat ruim 4 miljard getallen alleen in de voedingsblokken. Het rekenwerk per woord volgt dezelfde verhouding.", "8 × 4096² = 8 × 16,777,216 ≈ 134 million. With 32 blocks that is over 4 billion numbers in the feed-forward blocks alone. The computation per word follows the same ratio."],
      maker: ["Per token kost een vooruitstap ongeveer 2 rekenstappen per parameter (een vermenigvuldiging en een optelling). Daarom zegt het aantal actieve parameters meer over snelheid en kosten dan het totaal aantal.", "Per token a forward pass costs about 2 operations per parameter (a multiplication and an addition). That is why the number of active parameters says more about speed and cost than the total number."]
    },
    {
      kop: ["Een geheugen van feiten", "A memory of facts"],
      tekst: ["Je kunt het voedingsblok zien als een groot opzoekboek. Elke rij van de eerste tabel is een vraag: ‘gaat dit over Parijs?’ Past het woord daarbij, dan gaat dat neuron aan. De bijbehorende kolom van de tweede tabel voegt dan iets toe: ‘hoofdstad van Frankrijk’. Veel feitenkennis van een taalmodel zit zo opgeslagen. Zo netjes per feit gescheiden is het in het echt niet: één neuron helpt meestal bij heel veel dingen tegelijk.", "You can see the feed-forward block as a big reference book. Every row of the first table is a question: ‘is this about Paris?’ If the word fits, that neuron switches on. The matching column of the second table then adds something: ‘capital of France’. Much of a language model’s factual knowledge is stored this way. In reality it is not separated so neatly per fact: one neuron usually helps with a great many things at once."],
      bouwer: ["Onderzoekers noemen dit een sleutel-waardegeheugen: W₁ bevat sleutels, W₂ waarden. Door een paar getallen in één voedingsblok te veranderen, kun je soms één feit aanpassen zonder de rest te raken.", "Researchers call this a key-value memory: W₁ contains keys, W₂ values. By changing a few numbers in one feed-forward block you can sometimes adjust a single fact without touching the rest."],
      maker: ["Methoden als ROME zoeken eerst met causale tracing in welke laag een feit beslist wordt, en passen daar W₂ aan met een kleine wijziging van de vorm u × vᵀ. Het werkt voor losse feiten, maar gevolgen voor verwante feiten zijn lastig te overzien.", "Methods like ROME first use causal tracing to find in which layer a fact is decided, and adjust W₂ there with a small change of the form u × vᵀ. It works for single facts, but consequences for related facts are hard to oversee."]
    },
    {
      kop: ["Experts: niet iedereen hoeft mee te rekenen", "Experts: not everyone has to calculate"],
      tekst: ["Een groter voedingsblok weet meer, maar kost meer rekenwerk. Een slimme oplossing: maak er bijvoorbeeld 32 kleinere voedingsblokken van, experts. Een klein netwerkje, de verdeler, kiest per woord de 2 experts die het best passen. Alleen die rekenen. Het model heeft veel kennis, maar per woord weinig werk. Alle 32 moeten wel in het geheugen klaarstaan, dus zuinig met ruimte is het niet.", "A bigger feed-forward block knows more, but costs more computation. A clever solution: make it into for example 32 smaller feed-forward blocks, experts. A small network, the router, chooses per word the 2 experts that fit best. Only those calculate. The model has a lot of knowledge, but little work per word. All 32 do have to stand ready in memory, so it is not thrifty with space."],
      heel: ['bouwer'], bouwer: ["Dit heet een mengsel van experts (mixture of experts, MoE). Met een gedeeld deel van 6 miljard en 32 experts van 2 miljard heeft het model 70 miljard getallen, maar rekenen er per woord 6 + 2 × 2 = 10 miljard mee.", "This is called a mixture of experts (MoE). With a shared part of 6 billion and 32 experts of 2 billion the model has 70 billion numbers, but per word 6 + 2 × 2 = 10 billion take part."],
      maker: ["De verdeler berekent een score per expert, kiest de top-k en weegt hun uitkomsten met een softmax over die k. Alle experts moeten wel in het geheugen staan: een MoE-model is goedkoop in rekenwerk, maar niet in geheugen.", "The router computes a score per expert, picks the top-k and weights their outputs with a softmax over those k. All experts do have to be in memory: an MoE model is cheap in computation, but not in memory."]
    },
    {
      kop: ["Werk eerlijk verdelen", "Sharing work fairly"],
      tekst: ["Een probleem: de verdeler kiest al snel steeds dezelfde paar experts. Die worden dan beter, en dus nog vaker gekozen, terwijl de rest niets leert. Daarom krijgt het model bij het oefenen een strafje als het werk scheef verdeeld is. Zo krijgt elke expert ongeveer evenveel woorden. Het lijkt op een nieuwe collega: krijgt die nooit een klus, dan wordt die er ook nooit goed in, en geef je de klus de volgende keer weer aan een ander.", "A problem: the router soon chooses the same few experts every time. Those then get better, and so are chosen even more often, while the rest learn nothing. That is why the model gets a penalty during practice if the work is unevenly divided. That way every expert gets about the same number of words. It is like a new colleague: if they never get a job, they never become good at it, and next time you give the job to someone else again."],
      bouwer: ["Dit heet load balancing. Bij verdeeld rekenen staan experts op verschillende videokaarten; als één expert te veel woorden krijgt, wacht de rest op die kaart. Elke expert heeft daarom een maximale capaciteit per batch.", "This is called load balancing. In distributed computing, experts are on different graphics cards; if one expert gets too many words, the rest wait for that card. Every expert therefore has a maximum capacity per batch."],
      maker: ["De hulpverlies-term is meestal α × E × Σᵢ fᵢ × Pᵢ, met fᵢ het deel van de tokens naar expert i en Pᵢ de gemiddelde kans van de verdeler. Nieuwere methoden sturen zonder hulpverlies, met een bias per expert die wordt bijgesteld.", "The auxiliary loss term is usually α × E × Σᵢ fᵢ × Pᵢ, with fᵢ the share of tokens going to expert i and Pᵢ the router’s average probability. Newer methods steer without an auxiliary loss, using a bias per expert that is adjusted."]
    },
    {
      kop: ["Wat experts echt leren", "What experts really learn"],
      tekst: ["Je zou denken dat er een expert voor wiskunde is en een voor koken. Zo werkt het meestal niet. Experts letten vaker op kleine dingen: leestekens, getallen, een bepaalde taal of soort woord. Per woord wisselt de keuze, ook midden in een zin. De naam expert is dus een beetje misleidend. Een sorteerbak zou beter passen: de verdeler legt gelijke dingen bij elkaar, zonder te weten hoe wij die zouden noemen.", "You might think there is an expert for maths and one for cooking. That is usually not how it works. Experts more often pay attention to small things: punctuation, numbers, a particular language or kind of word. The choice changes per word, even in the middle of a sentence. So the name expert is a little misleading. A sorting tray would fit better: the router puts similar things together, without knowing what we would call them."],
      bouwer: ["De verdeling is per token en per laag. Een woord kan in laag 1 naar expert 3 en 17 gaan, en in laag 2 naar 8 en 30. Een ‘expert’ is dus geen vakspecialist, maar een stukje van het netwerk dat vaak voor een bepaald soort invoer wordt gekozen.", "The routing is per token and per layer. A word can go to experts 3 and 17 in layer 1, and to 8 and 30 in layer 2. So an ‘expert’ is not a subject specialist, but a piece of the network that is often chosen for a certain kind of input."],
      maker: ["Fijnmazige MoE gebruikt veel kleine experts (64 tot 256) en kiest er meer per token, plus een of twee gedeelde experts die altijd meerekenen. Dat geeft meer combinaties en betere specialisatie per rekenstap.", "Fine-grained MoE uses many small experts (64 to 256) and picks more of them per token, plus one or two shared experts that always take part. That gives more combinations and better specialisation per compute step."]
    },
    {
      kop: ["Een poortje in het voedingsblok", "A little gate in the feed-forward block"],
      tekst: ["In nieuwere modellen heeft het voedingsblok drie tabellen in plaats van twee. Twee tabellen maken van de rij van een woord elk een brede rij. De ene gaat door een zachte knik en werkt als een poortje: hij bepaalt per getal hoeveel er van de andere rij door mag. Die twee worden getal voor getal vermenigvuldigd, en de derde tabel maakt de rij weer smal.", "In newer models the feed-forward block has three tables instead of two. Two tables each turn a word’s row into a wide row. One goes through a soft kink and acts as a little gate: for each number it decides how much of the other row may pass. Those two are multiplied number by number, and the third table makes the row narrow again."],
      bouwer: ["Een poort is een rij getallen tussen ongeveer 0 en meer, die een andere rij getal voor getal vermenigvuldigt. Zo kan het blok per woord kiezen welke delen van zijn kennis meedoen. Om even veel gewichten te houden, is de brede rij wat smaller dan bij twee tabellen.", "A gate is a row of numbers from about 0 upwards, which multiplies another row number by number. That lets the block choose per word which parts of its knowledge take part. To keep the same number of weights, the wide row is a bit narrower than with two tables."],
      maker: ["SwiGLU: FFN(x) = W₂(SiLU(W₁x) ⊙ W₃x). Met een verborgen breedte van 8d/3 in plaats van 4d blijft het aantal parameters gelijk aan de klassieke MLP. Gated varianten (GLU-familie) geven bij gelijk rekenwerk een lager verlies en zijn standaard in Llama-achtige modellen.", "SwiGLU: FFN(x) = W₂(SiLU(W₁x) ⊙ W₃x). With a hidden width of 8d/3 instead of 4d the number of parameters stays equal to the classic MLP. Gated variants (GLU family) give a lower loss at equal computation and are standard in Llama-like models."]
    }
  ],
  proef: {
    w: "diepExperts",
    kop: ["Proefje: bouw een model met experts", "Try it: build a model with experts"],
    tekst: ["Het gedeelde deel heeft 6 miljard getallen, elke expert 2 miljard. Kies hoeveel experts er zijn en hoeveel er per woord meerekenen.", "The shared part has 6 billion numbers, each expert 2 billion. Choose how many experts there are and how many take part per word."],
    opdracht: ["Maak een model met minstens 40 miljard getallen, waarvan er per woord hooguit 12 miljard meerekenen.", "Make a model with at least 40 billion numbers, of which at most 12 billion take part per word."]
  },
  vragen: [
    {
      q: ["Welk deel van de getallen in een gewoon transformerblok zit in het voedingsblok?", "What share of the numbers in an ordinary transformer block is in the feed-forward block?"],
      opts: [
        ["Ongeveer twee derde", "About two thirds"],
        ["Ongeveer een tiende", "About a tenth"],
        ["Precies de helft", "Exactly half"],
        ["Bijna niets", "Almost nothing"]
      ],
      a: 0,
      why: ["8d² van de 12d² zit in het voedingsblok: twee derde.", "8d² of the 12d² is in the feed-forward block: two thirds."]
    },
    {
      q: ["6 miljard gedeeld, 16 experts van 2 miljard, 2 per woord. Hoeveel rekenen er per woord mee?", "6 billion shared, 16 experts of 2 billion, 2 per word. How many take part per word?"],
      opts: [
        ["10 miljard", "10 billion"],
        ["38 miljard", "38 billion"],
        ["32 miljard", "32 billion"],
        ["4 miljard", "4 billion"]
      ],
      a: 0,
      why: ["6 + 2 × 2 = 10 miljard; het totaal is 6 + 16 × 2 = 38 miljard.", "6 + 2 × 2 = 10 billion; the total is 6 + 16 × 2 = 38 billion."]
    },
    {
      q: ["Waarom krijgt een model met experts een strafje als het werk scheef verdeeld is?", "Why does a model with experts get a penalty when the work is unevenly divided?"],
      opts: [
        ["Anders leren maar een paar experts en doen de rest niets", "Otherwise only a few experts learn and the rest do nothing"],
        ["Anders wordt het model te klein voor het geheugen", "Otherwise the model becomes too small for memory"],
        ["Anders mogen experts niet meer samen rekenen", "Otherwise experts may no longer calculate together"],
        ["Anders kiest de verdeler steeds een andere expert", "Otherwise the router keeps picking a different expert"]
      ],
      a: 0,
      why: ["Gekozen experts worden beter en dus vaker gekozen; het strafje breekt die kringloop.", "Chosen experts get better and so are chosen more often; the penalty breaks that loop."]
    },
    {
      q: ["Wat klopt er over een mengsel van experts?", "What is true about a mixture of experts?"],
      opts: [
        ["Alle experts moeten in het geheugen staan", "All experts have to be in memory"],
        ["Per woord rekent maar een klein deel van het model mee", "Per word only a small part of the model takes part"],
        ["De keuze van experts kan per woord en per laag verschillen", "The choice of experts can differ per word and per layer"],
        ["Elke expert is een specialist in één schoolvak", "Each expert is a specialist in one school subject"],
        ["Het model wordt kleiner in geheugen dan zonder experts", "The model becomes smaller in memory than without experts"]
      ],
      a: [0, 1, 2],
      why: ["Experts sparen rekenwerk, niet geheugen, en letten meestal op kleine dingen als leestekens en getallen, niet op hele vakken.", "Experts save computation, not memory, and usually pay attention to small things like punctuation and numbers, not whole subjects."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Twee derde van de getallen in een blok zit in het voedingsblok.", "Two thirds of the numbers in a block are in the feed-forward block."],
    ["Het voedingsblok werkt als een geheugen van feiten.", "The feed-forward block works as a memory of facts."],
    ["Met experts rekent per woord maar een klein deel mee; geheugen kost het wel.", "With experts only a small part calculates per word; it does cost memory."]
  ]
});
