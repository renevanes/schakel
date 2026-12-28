import { les } from '../../les.ts';

export default les({
  slug: "ai-het-transformerblok",
  titel: ["Het transformerblok", "The transformer block"],
  doel: ["Volg een zin door de blokken van een taalmodel en zie de kansen op het volgende woord scherper worden.", "Follow a sentence through the blocks of a language model and see the chances for the next word get sharper."],
  leer: ["Een taalmodel is aandacht plus een gewone laag, tientallen keren gestapeld: elk blok begrijpt de zin iets beter.", "A language model is attention plus an ordinary layer, stacked dozens of times: each block understands the sentence a little better."],
  kaarten: [
    {
      kop: ["Eén blok", "One block"],
      tekst: ["Een blok heeft twee delen. Eerst aandacht: elk woord haalt informatie op bij de woorden ervoor. Dan een gewone laag neuronen, voor elk woord apart: die verwerkt wat er opgehaald is. De rij getallen van elk woord komt er rijker uit dan hij erin ging. Het is als een vergadering en daarna werken aan je bureau: eerst hoor je wat de anderen weten, daarna verwerk je dat zelf. Die twee stappen samen vormen de hele truc.", "A block has two parts. First attention: every word fetches information from the words before it. Then an ordinary layer of neurons, for each word separately: it processes what was fetched. Each word’s row of numbers comes out richer than it went in. It is like a meeting followed by work at your desk: first you hear what the others know, then you process it yourself. Those two steps together are the whole trick."],
      bouwer: ["De gewone laag heet ook wel het voedingsblok (feed-forward). Om beide delen heen loopt een omweg: wat erin ging wordt bij de uitkomst opgeteld. Dat heet een restverbinding (residual connection). Zo raakt er niets kwijt, en kan een blok zich beperken tot wat er aan het token moet veranderen.", "The ordinary layer is also called the feed-forward block. Around both parts runs a bypass: what went in is added to the result. That is called a residual connection. Nothing gets lost that way, and a block can limit itself to what has to change about the token."],
      maker: ["Een transformerblok: x ← x + Attention(norm(x)), dan x ← x + MLP(norm(x)). Het optellen bij x (residual connection) laat informatie ongehinderd door; de normalisatie houdt de getallen in de hand.", "A transformer block: x ← x + Attention(norm(x)), then x ← x + MLP(norm(x)). Adding to x (residual connection) lets information pass unhindered; the normalisation keeps the numbers in check."]
    },
    {
      kop: ["Blokken op elkaar", "Blocks stacked"],
      tekst: ["Grote taalmodellen stapelen tientallen tot meer dan honderd van zulke blokken. De eerste blokken zien vooral losse woorden en hun buren. Hogere blokken zien grotere verbanden: wie wat doet, wat er bedoeld wordt, welke kant de zin op gaat. Elk blok krijgt dus tekst die door het blok ervoor al een beetje begrepen is. Alle blokken zijn gelijk gebouwd; alleen hun gewichten verschillen, en die bepalen waar elk blok goed in werd.", "Large language models stack dozens to more than a hundred such blocks. The first blocks mostly see single words and their neighbours. Higher blocks see bigger connections: who does what, what is meant, which way the sentence is going. So each block gets text that the block before it already understood a little. All blocks are built the same; only their weights differ, and those decide what each block became good at."],
      bouwer: ["GPT-3 uit 2020 had 96 van deze blokken. De rij getallen van een token houdt door alle blokken heen dezelfde lengte. Dat moet ook, want elk blok telt zijn uitkomst erbij op. Onderzoekers kunnen halverwege meekijken door die rij alvast als eindantwoord te lezen: je ziet het woord dan langzaam duidelijk worden.", "GPT-3 from 2020 had 96 of these blocks. A token’s row of numbers keeps the same length through all the blocks. It has to, because each block adds its result to it. Researchers can look in halfway by reading that row as if it were the final answer: you then see the word slowly become clear."],
      maker: ["Het aantal lagen, de breedte van de vectoren en het aantal aandachtskoppen bepalen samen het aantal parameters. Het meeste rekenwerk en de meeste parameters zitten in de gewone lagen (MLP), niet in de aandacht.", "The number of layers, the width of the vectors and the number of heads together set the number of parameters. Most of the computation and parameters are in the ordinary layers (MLP), not in attention."]
    },
    {
      kop: ["Aan het eind: kansen", "At the end: chances"],
      tekst: ["Na het laatste blok rekent het model voor elk woord dat het kent een score uit. Zo’n score is nog geen kans. Daarom maakt het van elke score een gewicht, waarbij elk punt extra ongeveer 2,7 keer zo zwaar telt. Dan deelt het elk gewicht door het totaal, net als bij het verdelen van een taart. Zo ontstaan kansen die samen 100% zijn. Het woord “mat” krijgt een grote kans, “maan” een heel kleine. Het model kiest er een, en begint opnieuw met één woord meer. Daarom zie je een antwoord ook woord voor woord verschijnen.", "After the last block the model calculates a score for every word it knows. Such a score is not a chance yet. So it turns every score into a weight, where each extra point counts about 2.7 times as heavily. Then it divides every weight by the total, just like sharing out a cake. That gives chances that add up to 100%. The word “mat” gets a big chance, “moon” a very small one. The model picks one, and starts again with one more word. That is also why you see an answer appear word by word."],
      bouwer: ["Van scores naar kansen gaat met softmax: neem e tot de macht van elke score en deel door het totaal. De lijst met alle tokens die het model kent heet de woordenschat (vocabulary), vaak 50 000 tot 200 000 tokens. Het gekozen token komt achter de invoer, en dat heet autoregressief schrijven.", "Going from scores to chances is done with softmax: take e to the power of each score and divide by the total. The list of all tokens the model knows is called the vocabulary, often 50,000 to 200,000 tokens. The chosen token is added to the input, and that is called autoregressive writing."],
      maker: ["De laatste vector gaat door een matrix met één rij per token (vaak de embeddings zelf), wat logits geeft. Softmax maakt er een kansverdeling van. Het hele netwerk draait opnieuw voor elk nieuw token; slim bewaren van eerdere berekeningen (KV-cache) scheelt veel werk.", "The last vector goes through a matrix with one row per token (often the embeddings themselves), giving logits. Softmax turns them into a probability distribution. The whole network runs again for every new token; smartly storing earlier computations (KV cache) saves a lot of work."]
    },
    {
      kop: ["Een omweg eromheen", "A path around it"],
      tekst: ["Bij elk deel van een blok loopt er een omweg langs: wat erin ging, wordt opgeteld bij wat eruit komt. Het blok voegt dus iets toe aan de rij getallen van een woord, in plaats van alles te vervangen. Daardoor kun je honderd blokken op elkaar stapelen, zonder dat de oorspronkelijke informatie verloren gaat. Zo schrijf je ook aantekeningen in de kantlijn, in plaats van het boek over te schrijven.", "Alongside every part of a block runs a bypass: what went in is added to what comes out. So the block adds something to a word’s row of numbers, instead of replacing everything. That lets you stack a hundred blocks without losing the original information. That is also how you write notes in the margin, instead of copying out the book."],
      bouwer: ["Zo’n omweg heet een restverbinding. Tijdens het leren kan de helling via de omweg ongehinderd terug naar de eerste blokken, ook bij heel diepe netwerken.", "Such a bypass is called a residual connection. During learning the slope can travel back to the first blocks unhindered through the bypass, even in very deep networks."],
      maker: ["In een blok staat x ← x + aandacht(norm(x)), en daarna x ← x + laag(norm(x)). De normalisatie houdt de getallen op een vaste schaal. De rij getallen die zo door alle blokken heen loopt, noemen onderzoekers de stroom van het model.", "In a block x ← x + attention(norm(x)), and then x ← x + layer(norm(x)). The normalisation keeps the numbers on a fixed scale. The row of numbers that runs through all the blocks like this is what researchers call the model’s stream."]
    },
    {
      kop: ["Waar zit wat het model weet?", "Where does the model keep what it knows?"],
      tekst: ["Weet een taalmodel dat Parijs de hoofdstad van Frankrijk is, dan staat dat niet ergens als zin opgeschreven. Het zit verspreid in de gewichten, vooral in de gewone lagen neuronen van de blokken. Onderzoekers kunnen soms aanwijzen welke neuronen bij zo’n feit horen, maar meestal is het een mengsel. Daarom kun je een fout feit ook niet zomaar even opzoeken en verbeteren.", "If a language model knows that Paris is the capital of France, that is not written down anywhere as a sentence. It is spread through the weights, mostly in the ordinary layers of neurons in the blocks. Researchers can sometimes point to which neurons belong to such a fact, but usually it is a mixture. That is also why you cannot simply look up a wrong fact and correct it."],
      bouwer: ["De gewone laag in een blok is vaak vier keer zo breed als de rij getallen van een woord. Daar zitten de meeste gewichten van het model. Onderzoek wijst erop dat feiten vooral daar opgeslagen zitten.", "The ordinary layer in a block is often four times as wide as a word’s row of numbers. That is where most of the model’s weights are. Research suggests that facts are mainly stored there."],
      maker: ["Met een verborgen laag van 4 × d breed heeft dat deel 8d² gewichten per blok, tegen 4d² voor de aandacht. Onderzoek vindt in die lagen feiten als paren van sleutel en inhoud, maar de meeste neuronen doen meerdere dingen tegelijk. Daarom is één neuron zelden één begrip.", "With a hidden layer 4 × d wide that part has 8d² weights per block, against 4d² for attention. Research finds facts in those layers as pairs of key and content, but most neurons do several things at once. That is why one neuron is rarely one concept."]
    },
    {
      kop: ["Reken mee: waar zitten de gewichten?", "Work it out: where are the weights?"],
      tekst: ["Neem een model waarin elk woord een rij van 4096 getallen is. Het aandachtsdeel van een blok heeft vier tabellen: één voor de vraag, één voor het etiket, één voor de inhoud en één om alles weer samen te voegen. Elke tabel is 4096 bij 4096, dus samen 67 miljoen gewichten. De gewone laag maakt de rij eerst vier keer zo breed en daarna weer smal: twee grote tabellen, samen 134 miljoen. Eén blok is dus 201 miljoen gewichten. Met 32 blokken is dat ruim 6 miljard. Aandacht krijgt de eer, maar de gewone laag is twee keer zo groot.", "Take a model in which each word is a row of 4096 numbers. The attention part of a block has four tables: one for the question, one for the label, one for the content and one to join everything again. Each table is 4096 by 4096, so 67 million weights together. The ordinary layer first makes the row four times as wide and then narrow again: two big tables, 134 million together. So one block is 201 million weights. With 32 blocks that is over 6 billion. Attention gets the credit, but the ordinary layer is twice as large."],
      bouwer: ["Aandacht: 4 × 4096² ≈ 67 miljoen. Gewone laag: 2 × 4096 × 16.384 ≈ 134 miljoen. Twee derde van de gewichten zit dus in de gewone lagen, en daar zit ook veel van wat het model weet. 32 blokken geven samen ruim 6 miljard gewichten.", "Attention: 4 × 4096² ≈ 67 million. Ordinary layer: 2 × 4096 × 16,384 ≈ 134 million. So two thirds of the weights are in the ordinary layers, which is also where much of what the model knows sits. 32 blocks give over 6 billion weights together."],
      maker: ["Per blok ≈ 4d² (Q, K, V, O) + 8d² (MLP met factor 4) = 12d². Met d = 4096 en 32 lagen is dat 12 × 4096² × 32 ≈ 6,4 miljard, plus de embedding. SwiGLU-varianten gebruiken drie matrices met factor 8/3 en komen op hetzelfde uit.", "Per block ≈ 4d² (Q, K, V, O) + 8d² (MLP with factor 4) = 12d². With d = 4096 and 32 layers that is 12 × 4096² × 32 ≈ 6.4 billion, plus the embedding. SwiGLU variants use three matrices with factor 8/3 and come to the same."]
    },
    {
      kop: ["Getallen op maat houden", "Keeping numbers in size"],
      tekst: ["Door de omwegen wordt bij elk blok iets opgeteld bij de rij getallen van een woord. Na honderd blokken kunnen die getallen heel groot worden, of juist piepklein. Daarom wordt de rij vóór elk deel van een blok eerst op maat gebracht: alle getallen samen krijgen weer een vaste grootte. Zonder dat stapje loopt het trainen van een diep model vaak uit de hand.", "Because of the detours, something is added to a word’s row of numbers at every block. After a hundred blocks those numbers can become very large, or tiny. That is why, before each part of a block, the row is first brought to size: all the numbers together get a fixed size again. Without that little step, training a deep model often gets out of hand."],
      bouwer: ["Vóór de aandacht en vóór de gewone laag wordt de rij gedeeld door zijn eigen gemiddelde grootte. Daarna krijgt elk getal nog een geleerd gewicht. Zo blijft de invoer van elk deel binnen hetzelfde bereik, hoe diep het blok ook zit.", "Before the attention and before the ordinary layer, the row is divided by its own average size. Then each number gets a learned weight. That keeps the input of every part within the same range, however deep the block sits."],
      maker: ["Pre-norm transformers passen LayerNorm of RMSNorm toe aan het begin van elke subblok: x + f(norm(x)). RMSNorm deelt door √(gemiddelde van x²) en vermenigvuldigt met een geleerde schaal. Pre-norm traint stabieler dan de oorspronkelijke post-norm.", "Pre-norm transformers apply LayerNorm or RMSNorm at the start of each sub-block: x + f(norm(x)). RMSNorm divides by √(mean of x²) and multiplies by a learned scale. Pre-norm trains more stably than the original post-norm."]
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
