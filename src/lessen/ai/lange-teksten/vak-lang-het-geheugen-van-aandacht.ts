import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-lang-het-geheugen-van-aandacht",
  titel: ["Het geheugen van aandacht", "The memory of attention"],
  doel: ["Ontdek waarom een taalmodel voor elk woordstukje in het gesprek iets bewaart, en waarom dat geheugen bij lange teksten zo groot wordt.", "Discover why a language model stores something for every token in the conversation, and why that memory gets so big with long texts."],
  leer: ["Bij elk nieuw woordstukje kijkt aandacht terug naar alle eerdere. Om niet alles opnieuw uit te rekenen, bewaart het model per eerder woordstukje een sleutel en een waarde in elke laag. Dat geheugen groeit met de lengte van de tekst en wordt bij lange teksten vele gigabytes.", "With every new token attention looks back at all earlier ones. To avoid recalculating everything, the model stores a key and a value per earlier token in every layer. That memory grows with the length of the text and becomes many gigabytes with long texts."],
  kaarten: [
    {
      kop: ["Terugkijken bij elk woordstukje", "Looking back at every token"],
      tekst: ["Een taalmodel schrijft woordstukje voor woordstukje. Bij elk nieuw stukje kijkt aandacht terug naar alles wat er al staat: de vraag, eerdere antwoorden, een geplakt document. Zonder slim trucje zou het model daarvoor bij elk stukje de hele tekst opnieuw door al zijn lagen moeten halen. Bij een lang gesprek zou dat onbetaalbaar zijn. Er moet dus iets bewaard worden.", "A language model writes token by token. With every new piece attention looks back at everything that is already there: the question, earlier answers, a pasted document. Without a clever trick the model would have to run the whole text through all its layers again for every piece. In a long conversation that would be unaffordable. So something has to be kept."],
      bouwer: ["Het trucje: wat al is uitgerekend voor eerdere stukjes, verandert niet meer. Dat kun je dus bewaren en hergebruiken.", "The trick: what has already been calculated for earlier pieces does not change any more. So you can store it and reuse it."],
      maker: ["In een decoder kijkt elk woordstukje alleen naar eerdere stukjes (het masker). Daardoor hangen de sleutels en waarden van een eerder stukje niet af van wat erna komt, en mogen ze bewaard blijven.", "In a decoder every token only looks at earlier tokens (the mask). That is why the keys and values of an earlier token do not depend on what comes after, and they may be kept."]
    },
    {
      kop: ["Sleutels en waarden bewaren", "Storing keys and values"],
      tekst: ["Aandacht werkt met drie dingen per woordstukje: een vraag (waar zoek ik naar?), een sleutel (waar gaat dit stukje over?) en een waarde (wat geef ik door?). Een nieuw stukje vergelijkt zijn vraag met de sleutels van alle eerdere stukjes en mengt hun waarden. Die sleutels en waarden bewaart het model in een geheugen, voor elke laag apart. Zo hoeft niets twee keer.", "Attention works with three things per token: a query (what am I looking for?), a key (what is this piece about?) and a value (what do I pass on?). A new piece compares its query with the keys of all earlier pieces and mixes their values. The model stores those keys and values in a memory, separately for every layer. Nothing is done twice."],
      bouwer: ["Bij elk nieuw woordstukje komt er een rij sleutels en waarden bij. Het geheugen groeit dus netjes mee met de tekst. Dit geheugen heet de KV-cache, naar de Engelse woorden key (sleutel) en value (waarde).", "With every new token a row of keys and values is added. So the memory grows neatly with the text. This memory is called the KV cache, after the words key and value."],
      maker: ["Dit geheugen heet de KV-cache (key-value cache). Per woordstukje en per laag bewaart het model voor elke aandachtskop een sleutelvector en een waardevector. Een nieuw woordstukje hoeft alleen zijn eigen vraag, sleutel en waarde uit te rekenen.", "This memory is called the KV cache (key-value cache). Per token and per layer the model stores a key vector and a value vector for every attention head. A new token only has to compute its own query, key and value."]
    },
    {
      kop: ["Hoe groot het wordt", "How big it gets"],
      tekst: ["Neem een middelgroot open model met 32 lagen. Per woordstukje bewaart het in elke laag ongeveer tweeduizend getallen, elk twee bytes groot. Dat is zo’n 128 kilobyte per woordstukje. Klinkt weinig, maar plak een boek van 128.000 woordstukjes in het gesprek en het geheugen is 16 gigabyte, ongeveer evenveel als het model zelf. Per gesprek, welteverstaan.", "Take a medium-sized open model with 32 layers. Per token it stores about two thousand numbers in every layer, each two bytes in size. That is some 128 kilobytes per token. Sounds little, but paste a book of 128,000 tokens into the conversation and the memory is 16 gigabytes, about as much as the model itself. And that is per conversation."],
      bouwer: ["Daarom heeft een lange tekst veel geheugen op de rekenkaart nodig, en kunnen er minder gebruikers tegelijk op één kaart. Er zijn trucs om het kleiner te maken: getallen grover bewaren, of vragen die een groepje sleutels en waarden delen.", "That is why a long text needs a lot of memory on the computing card, and fewer users can share one card at once. There are tricks to make it smaller: storing numbers more coarsely, or questions that share a group of keys and values."],
      maker: ["Per woordstukje: 2 (sleutel en waarde) × 32 lagen × 8 koppen × 128 getallen per kop × 2 bytes = 131.072 bytes, 128 kilobyte. Keer 128.000 woordstukjes geeft 16 gibibyte. Bij een model met meer lagen en koppen is het nog veel meer.", "Per token: 2 (key and value) × 32 layers × 8 heads × 128 numbers per head × 2 bytes = 131,072 bytes, 128 kilobytes. Times 128,000 tokens gives 16 gibibytes. With a model with more layers and heads it is much more."]
    },
    {
      kop: ["Koppen die delen", "Heads that share"],
      tekst: ["Om dat geheugen kleiner te maken, laten makers aandachtskoppen hun sleutels en waarden delen. Een model heeft bijvoorbeeld 32 koppen die elk hun eigen vraag stellen, maar maar 8 sets sleutels en waarden die ze onderling delen. Dat scheelt een factor vier in geheugen, terwijl het model bijna even goed blijft. Zo passen er vier keer zoveel gesprekken op dezelfde kaart.", "To make that memory smaller, makers let attention heads share their keys and values. A model has, for example, 32 heads that each ask their own query, but only 8 sets of keys and values that they share among themselves. That saves a factor of four in memory, while the model stays almost as good. That way four times as many conversations fit on the same card."],
      bouwer: ["Andere trucs: de getallen in het geheugen minder precies opslaan, of oude woordstukjes die weinig aandacht krijgen weggooien.", "Other tricks: storing the numbers in the memory less precisely, or throwing away old tokens that get little attention."],
      maker: ["Dit heet gegroepeerde vraag-aandacht (grouped-query attention). Een verdere stap is de sleutels en waarden samen te persen tot een kleine verborgen vector per woordstukje, die pas bij gebruik wordt uitgepakt; dat verkleint het geheugen nog eens flink.", "This is called grouped-query attention. A further step is to compress the keys and values together into a small hidden vector per token, which is only unpacked when used; that shrinks the memory considerably again."]
    },
    {
      kop: ["Wat je ervan merkt", "What you notice"],
      tekst: ["Je merkt dit geheugen in de prijs en de snelheid. Een heel lang gesprek wordt trager, omdat het model bij elk nieuw woordstukje door een steeds groter geheugen moet lezen. Diensten rekenen daarom per woordstukje dat je erin stopt, en sommige beperken hoe lang een gesprek mag worden. Een nieuw gesprek beginnen voor een nieuw onderwerp is dus ook zuiniger.", "You notice this memory in price and speed. A very long conversation becomes slower, because with every new token the model has to read through an ever larger memory. That is why services charge per token you put in, and some limit how long a conversation may become. Starting a new conversation for a new topic is therefore also more economical."],
      bouwer: ["Het model zelf onthoudt niets tussen gesprekken: het geheugen hoort bij één gesprek en verdwijnt daarna. Lijkt een app je toch te kennen, dan heeft hij eerder iets opgeschreven en stuurt hij dat briefje opnieuw mee.", "The model itself remembers nothing between conversations: the memory belongs to one conversation and disappears afterwards. If an app still seems to know you, it wrote something down earlier and sends that note along again."],
      maker: ["Bij het schrijven is niet het rekenen maar het lezen uit het geheugen de rem. Elke stap moet alle gewichten én het hele cachegeheugen van de kaart lezen. Hoe langer de tekst, hoe meer bytes per woordstukje, en hoe minder woordstukjes per seconde.", "When writing, it is not the computing but the reading from memory that is the brake. Every step has to read all the weights and the whole cache memory from the card. The longer the text, the more bytes per token, and the fewer tokens per second."]
    }
  ],
  proef: {
    w: "ai-binnen-p-geheugen",
    kop: ["Wat bewaart het model?", "What does the model store?"],
    tekst: ["Welke dingen bewaart een taalmodel tijdens een gesprek in zijn aandachtsgeheugen, en welke niet?", "Which things does a language model store in its attention memory during a conversation, and which not?"],
    opdracht: ["Zet alle zes goed.", "Get all six right."]
  },
  vragen: [
    {
      q: ["Waarom mag het model de sleutels en waarden van eerdere woordstukjes bewaren?", "Why may the model keep the keys and values of earlier tokens?"],
      opts: [
        ["Ze veranderen niet meer door wat erna komt", "They no longer change because of what comes after"],
        ["Het model heeft altijd geheugen over", "The model always has memory to spare"],
        ["Ze zijn nodig voor het volgende gesprek", "They are needed for the next conversation"],
        ["Ze worden door de gebruiker gecontroleerd", "They are checked by the user"]
      ],
      a: 0,
      why: ["Door het masker kijkt een woordstukje alleen terug, dus zijn uitkomst blijft gelijk.", "Because of the mask a token only looks back, so its result stays the same."]
    },
    {
      q: ["Waarom laten makers aandachtskoppen sleutels en waarden delen?", "Why do makers let attention heads share keys and values?"],
      opts: [
        ["Dat maakt het geheugen kleiner", "That makes the memory smaller"],
        ["Dan stellen de koppen dezelfde vraag", "Then the heads ask the same query"],
        ["Dan is het model slimmer", "Then the model is smarter"],
        ["Anders werkt het masker niet meer goed", "Otherwise the mask no longer works properly"]
      ],
      a: 0,
      why: ["Vier keer minder sets betekent ongeveer vier keer minder geheugen.", "Four times fewer sets means about four times less memory."]
    },
    {
      q: ["Zet in de goede volgorde wat er gebeurt als het model één nieuw woordstukje schrijft.", "Put in the right order what happens when the model writes one new token."],
      opts: [
        ["Het rekent vraag, sleutel en waarde van het nieuwe stukje uit", "It computes query, key and value of the new piece"],
        ["Het vergelijkt de vraag met alle bewaarde sleutels", "It compares the query with all stored keys"],
        ["Het mengt de bewaarde waarden", "It mixes the stored values"],
        ["Het voegt de nieuwe sleutel en waarde toe aan het geheugen", "It adds the new key and value to the memory"]
      ],
      why: ["Eerst het nieuwe stukje, dan terugkijken, dan het geheugen bijwerken.", "First the new piece, then look back, then update the memory."],
      kind: "order"
    }
  ],
  kern: [
    ["Een model bewaart per eerder woordstukje sleutels en waarden in elke laag.", "A model stores keys and values per earlier token in every layer."],
    ["Dat geheugen groeit met de tekst en kan groter worden dan het model.", "That memory grows with the text and can become bigger than the model."],
    ["Delen van sleutels en waarden maakt het geheugen kleiner.", "Sharing keys and values makes the memory smaller."]
  ]
});
