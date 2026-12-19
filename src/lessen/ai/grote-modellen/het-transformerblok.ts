import { les } from '../../les';

export default les({
  slug: "ai-het-transformerblok",
  titel: ["Het transformerblok", "The transformer block"],
  doel: ["Volg een zin door de blokken van een taalmodel en zie de kansen op het volgende woord scherper worden.", "Follow a sentence through the blocks of a language model and see the chances for the next word get sharper."],
  leer: ["Een taalmodel is aandacht plus een gewone laag, tientallen keren gestapeld: elk blok begrijpt de zin iets beter.", "A language model is attention plus an ordinary layer, stacked dozens of times: each block understands the sentence a little better."],
  kaarten: [
    {
      kop: ["Eén blok", "One block"],
      tekst: ["Een blok heeft twee delen. Eerst aandacht: elk woord haalt informatie op bij de woorden ervoor. Dan een gewone laag neuronen, voor elk woord apart: die verwerkt wat er opgehaald is. De rij getallen van elk woord komt er rijker uit dan hij erin ging.", "A block has two parts. First attention: every word fetches information from the words before it. Then an ordinary layer of neurons, for each word separately: it processes what was fetched. Each word’s row of numbers comes out richer than it went in."],
      bouwer: ["Een transformerblok heeft twee delen. Eerst aandacht: elk token haalt informatie op bij de tokens ervoor. Dan een gewone laag neuronen per token, die verwerkt wat er opgehaald is. De embedding van elk token komt er rijker uit.", "A transformer block has two parts. First attention: every token collects information from the tokens before it. Then an ordinary layer of neurons per token, which processes what was collected. The embedding of every token comes out richer."],
      maker: ["Een transformerblok: x ← x + Attention(norm(x)), dan x ← x + MLP(norm(x)). Het optellen bij x (residual connection) laat informatie ongehinderd door; de normalisatie houdt de getallen in de hand.", "A transformer block: x ← x + Attention(norm(x)), then x ← x + MLP(norm(x)). Adding to x (residual connection) lets information pass unhindered; the normalisation keeps the numbers in check."]
    },
    {
      kop: ["Blokken op elkaar", "Blocks stacked"],
      tekst: ["Grote taalmodellen stapelen tientallen tot meer dan honderd van zulke blokken. De eerste blokken zien vooral losse woorden en hun buren. Hogere blokken zien grotere verbanden: wie wat doet, wat er bedoeld wordt, welke kant de zin op gaat.", "Large language models stack dozens to more than a hundred such blocks. The first blocks mostly see single words and their neighbours. Higher blocks see bigger connections: who does what, what is meant, which way the sentence is going."],
      bouwer: ["Grote taalmodellen stapelen tientallen tot meer dan honderd transformerblokken. Lage blokken zien vooral losse woorden en hun buren. Hogere blokken zien grotere verbanden: wie wat doet en wat er bedoeld wordt.", "Large language models stack dozens to more than a hundred transformer blocks. Low blocks mostly see single words and their neighbours. Higher blocks see bigger connections: who does what and what is meant."],
      maker: ["Het aantal lagen, de breedte van de vectoren en het aantal aandachtskoppen bepalen samen het aantal parameters. Het meeste rekenwerk en de meeste parameters zitten in de gewone lagen (MLP), niet in de aandacht.", "The number of layers, the width of the vectors and the number of heads together set the number of parameters. Most of the computation and parameters are in the ordinary layers (MLP), not in attention."]
    },
    {
      kop: ["Aan het eind: kansen", "At the end: chances"],
      tekst: ["Na het laatste blok rekent het model voor elk woord dat het kent een score uit. Die scores worden kansen die samen 100% zijn. Het woord “mat” krijgt een grote kans, “maan” een heel kleine. Dan kiest het model, en begint het opnieuw met één woord meer.", "After the last block the model calculates a score for every word it knows. Those scores become chances that add up to 100%. The word “mat” gets a big chance, “moon” a very small one. Then the model picks, and starts again with one more word."],
      bouwer: ["Na het laatste blok krijgt elk token uit de woordenschat een score. Softmax maakt daar kansen van die samen 100% zijn. Het model kiest een token en draait dan opnieuw, met één token meer in de invoer.", "After the last block every token in the vocabulary gets a score. Softmax turns those into probabilities that add up to 100%. The model picks a token and then runs again, with one more token in the input."],
      maker: ["De laatste vector gaat door een matrix met één rij per token (vaak de embeddings zelf), wat logits geeft. Softmax maakt er een kansverdeling van. Het hele netwerk draait opnieuw voor elk nieuw token; slim bewaren van eerdere berekeningen (KV-cache) scheelt veel werk.", "The last vector goes through a matrix with one row per token (often the embeddings themselves), giving logits. Softmax turns them into a probability distribution. The whole network runs again for every new token; smartly storing earlier computations (KV cache) saves a lot of work."]
    },
    {
      kop: ["Een omweg eromheen", "A path around it"],
      tekst: ["Bij elk deel van een blok loopt er een omweg langs: wat erin ging, wordt opgeteld bij wat eruit komt. Het blok voegt dus iets toe aan de rij getallen van een woord, in plaats van alles te vervangen. Daardoor kun je honderd blokken op elkaar stapelen, zonder dat de oorspronkelijke informatie verloren gaat.", "Alongside every part of a block runs a bypass: what went in is added to what comes out. So the block adds something to a word’s row of numbers, instead of replacing everything. That lets you stack a hundred blocks without losing the original information."],
      bouwer: ["Zo’n omweg heet een restverbinding. Tijdens het leren kan de helling via de omweg ongehinderd terug naar de eerste blokken, ook bij heel diepe netwerken.", "Such a bypass is called a residual connection. During learning the slope can travel back to the first blocks unhindered through the bypass, even in very deep networks."],
      maker: ["In een blok staat x ← x + aandacht(norm(x)), en daarna x ← x + laag(norm(x)). De normalisatie houdt de getallen op een vaste schaal. De rij getallen die zo door alle blokken heen loopt, noemen onderzoekers de stroom van het model.", "In a block x ← x + attention(norm(x)), and then x ← x + layer(norm(x)). The normalisation keeps the numbers on a fixed scale. The row of numbers that runs through all the blocks like this is what researchers call the model’s stream."]
    },
    {
      kop: ["Waar zit wat het model weet?", "Where does the model keep what it knows?"],
      tekst: ["Weet een taalmodel dat Parijs de hoofdstad van Frankrijk is, dan staat dat niet ergens als zin opgeschreven. Het zit verspreid in de gewichten, vooral in de gewone lagen neuronen van de blokken. Onderzoekers kunnen soms aanwijzen welke neuronen bij zo’n feit horen, maar meestal is het een mengsel.", "If a language model knows that Paris is the capital of France, that is not written down anywhere as a sentence. It is spread through the weights, mostly in the ordinary layers of neurons in the blocks. Researchers can sometimes point to which neurons belong to such a fact, but usually it is a mixture."],
      bouwer: ["De gewone laag in een blok is vaak vier keer zo breed als de rij getallen van een woord. Daar zitten de meeste gewichten van het model. Onderzoek wijst erop dat feiten vooral daar opgeslagen zitten.", "The ordinary layer in a block is often four times as wide as a word’s row of numbers. That is where most of the model’s weights are. Research suggests that facts are mainly stored there."],
      maker: ["Met een verborgen laag van 4 × d breed heeft dat deel 8d² gewichten per blok, tegen 4d² voor de aandacht. Onderzoek vindt in die lagen feiten als paren van sleutel en inhoud, maar de meeste neuronen doen meerdere dingen tegelijk. Daarom is één neuron zelden één begrip.", "With a hidden layer 4 × d wide that part has 8d² weights per block, against 4d² for attention. Research finds facts in those layers as pairs of key and content, but most neurons do several things at once. That is why one neuron is rarely one concept."]
    }
  ],
  proef: {
    w: "blokken",
    kop: ["Proefje: door de blokken", "Try it: through the blocks"],
    tekst: ["De zin is “De kat zat op de …”. Volg hem door drie blokken. Bij elk blok zie je wat het model erbij ziet, en hoe de kansen op het volgende woord veranderen.", "The sentence is “The cat sat on the …”. Follow it through three blocks. At each block you see what the model takes into account, and how the chances for the next word change."],
    opdracht: ["Volg de zin tot na het laatste blok.", "Follow the sentence until after the last block."]
  },
  vragen: [
    {
      q: ["Uit welke twee delen bestaat een transformerblok?", "Which two parts make up a transformer block?"],
      opts: [
        ["Aandacht en een gewone laag neuronen", "Attention and an ordinary layer of neurons"],
        ["Twee lagen neuronen, zonder aandacht ertussen", "Two layers of neurons, with no attention in between"],
        ["Een toetsenbord en een scherm", "A keyboard and a screen"],
        ["Een tabel met woorden en een lijst met kansen", "A table of words and a list of probabilities"]
      ],
      a: 0,
      why: ["Eerst informatie ophalen, dan verwerken.", "First fetch information, then process it."]
    },
    {
      q: ["Zet op volgorde wat er in een taalmodel gebeurt, van de woorden tot het volgende woord.", "Put in order what happens in a language model, from the words to the next word."],
      opts: [
        ["Aandacht: elk woord haalt informatie op bij de woorden ervoor", "Attention: each word gathers information from the words before it"],
        ["Een gewone laag neuronen verwerkt elk woord apart", "An ordinary layer of neurons processes each word separately"],
        ["Na het laatste blok krijgt elk woord dat het model kent een score", "After the last block every word the model knows gets a score"],
        ["De scores worden kansen en het model kiest een woord", "The scores become chances and the model picks a word"]
      ],
      why: ["In elk blok komt eerst aandacht en dan een gewone laag; dat herhaalt zich tientallen keren. Pas na het laatste blok rekent het model kansen uit en kiest het.", "In each block attention comes first and then an ordinary layer; that repeats dozens of times. Only after the last block does the model work out chances and pick."],
      kind: "order"
    },
    {
      q: ["Waarom stapelen makers zoveel blokken?", "Why do makers stack so many blocks?"],
      opts: [
        ["Hogere blokken zien grotere verbanden in de zin", "Higher blocks see bigger connections in the sentence"],
        ["Zo wordt het model kleiner", "That makes the model smaller"],
        ["Elk blok kent andere woorden", "Each block knows different words"],
        ["Elk blok herhaalt precies dezelfde bewerking zonder nieuwe relaties te vinden", "Every block repeats exactly the same operation without finding new relationships"]
      ],
      a: 0,
      why: ["Elk blok bouwt voort op wat het vorige begreep.", "Each block builds on what the previous one understood."]
    }
  ],
  kern: [
    ["Een transformerblok is aandacht plus een gewone laag.", "A transformer block is attention plus an ordinary layer."],
    ["Grote taalmodellen stapelen tientallen tot meer dan honderd van zulke blokken.", "Large language models stack dozens to more than a hundred of these blocks."],
    ["Na het laatste blok worden de scores kansen voor het volgende woord.", "After the last block the scores become probabilities for the next word."]
  ]
});
