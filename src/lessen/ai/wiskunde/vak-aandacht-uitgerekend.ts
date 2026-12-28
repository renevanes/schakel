import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-aandacht-uitgerekend",
  titel: ["Aandacht uitgerekend", "Attention worked out"],
  doel: ["Reken met de hand uit hoe een taalmodel bij één woord bepaalt naar welke andere woorden het kijkt.", "Work out by hand how a language model decides, for one word, which other words it looks at."],
  leer: ["Aandacht vergelijkt een vraag met alle sleutels, maakt er met softmax gewichten van en mengt de waarden.", "Attention compares a query with all keys, turns them into weights with softmax and mixes the values."],
  kaarten: [
    {
      kop: ["Drie rijen per woord", "Three rows per word"],
      tekst: ["In de zin de kat sliep krijgt elk woord drie rijen getallen. De vraag zegt wat het woord zoekt. De sleutel zegt wat het woord te bieden heeft. De waarde is wat het woord doorgeeft als iemand ernaar kijkt. Alle drie worden uit de woordrij gemaakt met een eigen tabel gewichten. Denk aan een bibliotheek: de vraag is wat je zoekt, de sleutel is het etiket op de rug, en de waarde is wat er in het boek staat.", "In the sentence the cat slept every word gets three rows of numbers. The query says what the word is looking for. The key says what the word has to offer. The value is what the word passes on when someone looks at it. All three are made from the word’s row with their own table of weights. Think of a library: the query is what you are looking for, the key is the label on the spine, and the value is what is in the book."],
      bouwer: ["De drie rijen heten query, key en value, met q = W_Q·x, k = W_K·x en v = W_V·x. Ze worden alle drie geleerd. Een taalmodel heeft per laag zulke tabellen, en vaak 32 of meer aandachtskoppen naast elkaar, elk met hun eigen tabellen.", "The three rows are called query, key and value, with q = W_Q·x, k = W_K·x and v = W_V·x. All three are learned. A language model has such tables in every layer, and often 32 or more attention heads side by side, each with its own tables."],
      maker: ["Voor alle woorden tegelijk: Q = X·W_Q, K = X·W_K, V = X·W_V, met X de matrix van n woorden bij d getallen. Per kop is de dimensie d_k = d ÷ aantal koppen, bijvoorbeeld 4096 ÷ 32 = 128.", "For all words at once: Q = X·W_Q, K = X·W_K, V = X·W_V, with X the matrix of n words by d numbers. Per head the dimension is d_k = d ÷ number of heads, for example 4096 ÷ 32 = 128."]
    },
    {
      kop: ["Vergelijk de vraag met elke sleutel", "Compare the query with every key"],
      tekst: ["We kiezen hier kleine getallen om mee te rekenen; in een echt model komen ze uit de geleerde tabellen. Het woord sliep heeft vraag (1, 0). De sleutels: de (0, 1), kat (2, 0), sliep (1, 1). Doe steeds getal keer getal en tel op. Met de: 1 × 0 + 0 × 1 = 0. Met kat: 1 × 2 + 0 × 0 = 2. Met zichzelf: 1 × 1 + 0 × 1 = 1. Kat past het best bij wat sliep zoekt: wie sliep er? Het model kent het woord ‘onderwerp’ niet. Zijn tabellen kregen vanzelf zulke getallen, omdat dat hielp bij het voorspellen.", "We pick small numbers here to calculate with; in a real model they come from the learned tables. The word slept has query (1, 0). The keys: the (0, 1), cat (2, 0), slept (1, 1). Each time do number times number and add up. With the: 1 × 0 + 0 × 1 = 0. With cat: 1 × 2 + 0 × 0 = 2. With itself: 1 × 1 + 0 × 1 = 1. Cat fits best with what slept is looking for: who slept? The model does not know the word ‘subject’. Its tables ended up with such numbers because that helped with predicting."],
      bouwer: ["De scores zijn q · kᵢ. Een hoge score betekent dat de vraag en de sleutel dezelfde kant op wijzen. In een taalmodel betekent zo’n patroon bijvoorbeeld: een werkwoord zoekt zijn onderwerp.", "The scores are q · kᵢ. A high score means the query and the key point the same way. In a language model such a pattern means, for example: a verb looks for its subject."],
      maker: ["Voor alle woorden: S = Q·Kᵀ, een matrix van n × n scores. Bij een taalmodel dat alleen vooruit voorspelt, zet je de scores voor latere woorden op −∞ (een causaal masker), zodat een woord niet in de toekomst kan kijken.", "For all words: S = Q·Kᵀ, a matrix of n × n scores. In a language model that only predicts forward, you set the scores for later words to −∞ (a causal mask), so a word cannot look into the future."]
    },
    {
      kop: ["Delen en kansen maken", "Divide and make probabilities"],
      tekst: ["Lange rijen geven vanzelf hoge scores. Daarom deel je eerst door de wortel van het aantal getallen in de rij, hier √2 ≈ 1,41. De scores 0, 2 en 1 worden dan 0, 1,41 en 0,71. Daarna volgt softmax: elk punt extra telt ongeveer 2,7 keer zo zwaar. Dat geeft 1, 4,1 en 2,0, samen 7,1. Deel daardoor: de krijgt 0,14, kat 0,58 en sliep 0,28. Samen is dat 1. Sliep kijkt dus voor ruim de helft naar kat. Zonder het delen vooraf zou bij lange rijen bijna alles naar één woord gaan, en leert het model weinig van de rest.", "Long rows give high scores by themselves. So first you divide by the square root of the number of values in the row, here √2 ≈ 1.41. The scores 0, 2 and 1 then become 0, 1.41 and 0.71. Then comes softmax: every extra point counts about 2.7 times as heavily. That gives 1, 4.1 and 2.0, together 7.1. Divide by that: the gets 0.14, cat 0.58 and slept 0.28. Together that is 1. So slept looks at cat for over half. Without the dividing beforehand almost everything would go to one word in long rows, and the model learns little from the rest."],
      bouwer: ["De deling door √d_k houdt de scores klein. Bij lange rijen worden inwendige producten vanzelf groot, en dan geeft softmax bijna alles aan één woord: de helling wordt dan bijna 0 en het netwerk leert slecht.", "Dividing by √d_k keeps the scores small. With long rows dot products naturally get large, and then softmax gives almost everything to one word: the slope then becomes almost 0 and the network learns badly."],
      maker: ["Als q en k componenten hebben met gemiddelde 0 en variantie 1, heeft q · k variantie d_k. Delen door √d_k brengt de variantie terug naar 1. Dit geeft de bekende formule Attention(Q, K, V) = softmax(Q·Kᵀ ÷ √d_k)·V.", "If q and k have components with mean 0 and variance 1, q · k has variance d_k. Dividing by √d_k brings the variance back to 1. This gives the well-known formula Attention(Q, K, V) = softmax(Q·Kᵀ ÷ √d_k)·V."]
    },
    {
      kop: ["De waarden mengen", "Mixing the values"],
      tekst: ["Nu mengt sliep de waarden met die gewichten. De waarden zijn de (0, 1), kat (4, 0) en sliep (2, 2). Uitkomst: 0,14 × (0, 1) + 0,58 × (4, 0) + 0,28 × (2, 2) ≈ (2,87, 0,71). Het woord sliep draagt nu informatie van kat in zich: het weet wie er sliep. Reken het eerste getal zelf na: 0,14 × 0 + 0,58 × 4 + 0,28 × 2 = 2,88. Dat het net iets afwijkt, komt door het afronden van de gewichten.", "Now slept mixes the values with those weights. The values are the (0, 1), cat (4, 0) and slept (2, 2). Result: 0.14 × (0, 1) + 0.58 × (4, 0) + 0.28 × (2, 2) ≈ (2.87, 0.71). The word slept now carries information from cat: it knows who slept. Check the first number yourself: 0.14 × 0 + 0.58 × 4 + 0.28 × 2 = 2.88. That it differs a little comes from rounding the weights."],
      bouwer: ["De uitkomst is een gewogen gemiddelde van de waarden. Die nieuwe rij gaat naar de voedingslaag van het blok en wordt bij de oude rij opgeteld (restverbinding). Na vele lagen weet elk woord veel over zijn hele zin.", "The result is a weighted average of the values. That new row goes to the block’s feed-forward layer and is added to the old row (residual connection). After many layers every word knows a lot about its whole sentence."],
      maker: ["De uitgangen van alle koppen worden naast elkaar gezet en met nog een matrix W_O teruggebracht naar d getallen. Verschillende koppen leren verschillende patronen: de vorige woord-kop, onderwerp-werkwoord, het sluiten van haakjes. Dat onderzoek heet mechanistische interpreteerbaarheid.", "The outputs of all heads are put side by side and brought back to d numbers with one more matrix W_O. Different heads learn different patterns: the previous-word head, subject-verb, closing brackets. That research is called mechanistic interpretability."]
    },
    {
      kop: ["Waarom lange teksten duur zijn", "Why long texts are expensive"],
      tekst: ["Elk woord vergelijkt zijn vraag met de sleutel van elk ander woord. Bij 3 woorden zijn dat 9 scores. Bij 1000 woorden al een miljoen, en bij 100 000 woorden tien miljard per laag per kop. Twee keer zo veel tekst kost dus vier keer zoveel rekenwerk voor de aandacht. Daarom bedenken makers trucs waarbij een woord alleen naar een deel van de tekst kijkt, bijvoorbeeld de laatste paar duizend woorden.", "Every word compares its query with the key of every other word. With 3 words that is 9 scores. With 1000 words already a million, and with 100,000 words ten billion per layer per head. So twice as much text costs four times as much computation for attention. That is why makers think up tricks in which a word only looks at part of the text, for example the last few thousand words."],
      bouwer: ["Aandacht groeit kwadratisch met de lengte n: n² scores. Daarom hebben modellen een maximale lengte (contextvenster). Slimme rekenmethoden zoals FlashAttention rekenen in blokjes, zodat de n × n tabel nooit helemaal in het trage geheugen hoeft.", "Attention grows quadratically with the length n: n² scores. That is why models have a maximum length (context window). Clever methods such as FlashAttention compute in small blocks, so the n × n table never has to sit entirely in slow memory."],
      maker: ["Bij het genereren hoef je voor elk nieuw woord alleen zijn eigen q met alle bewaarde k en v te vergelijken: de KV-cache. Die kost per woord 2 × lagen × d getallen; bij 32 lagen en d = 4096 in 16 bits is dat 0,5 MB per woord, dus 50 GB voor 100 000 woorden. Daarom delen koppen vaak hun k en v (grouped-query attention).", "When generating you only need to compare each new word’s own q with all stored k and v: the KV cache. It costs 2 × layers × d numbers per word; with 32 layers and d = 4096 in 16 bits that is 0.5 MB per word, so 50 GB for 100,000 words. That is why heads often share their k and v (grouped-query attention)."]
    },
    {
      kop: ["Welke plek heeft een woord?", "Which position does a word have?"],
      tekst: ["Aandacht zelf weet niet in welke volgorde de woorden staan: de kat beet de hond zou hetzelfde mengen als de hond beet de kat. Daarom krijgt elk woord ook een stukje informatie over zijn plek in de zin. Zo kan het model zien wie het eerst kwam. Het lijkt op pagina’s nummeren voordat je ze laat vallen: je kunt ze daarna altijd weer op volgorde leggen. Zonder nummers heb je alleen een stapel losse bladen.", "Attention itself does not know in which order the words are: the cat bit the dog would mix the same as the dog bit the cat. That is why every word also gets a piece of information about its position in the sentence. That way the model can see who came first. It is like numbering pages before you drop them: afterwards you can always put them back in order. Without numbers you only have a pile of loose sheets."],
      bouwer: ["Dit heet positiecodering. Vroeger werd bij elke woordrij een vaste rij met golven van verschillende lengte opgeteld. Nu draaien veel modellen de q en k een stukje, afhankelijk van hun plek (rotary position embedding, RoPE).", "This is called positional encoding. Originally a fixed row of waves of different lengths was added to every word row. Now many models rotate q and k a little, depending on their position (rotary position embedding, RoPE)."],
      maker: ["Bij RoPE wordt elk paar componenten van q en k gedraaid over een hoek p·θᵢ. Dan hangt q·k alleen af van het verschil in plek, niet van de absolute plek. Door θ aan te passen kun je een model achteraf langere teksten laten aankunnen dan waarop het getraind is.", "With RoPE every pair of components of q and k is rotated by an angle p·θᵢ. Then q·k only depends on the difference in position, not the absolute position. By adjusting θ you can let a model handle longer texts afterwards than it was trained on."]
    },
    {
      kop: ["Meer koppen, kortere rijen", "More heads, shorter rows"],
      tekst: ["In een echt model is elke rij niet 2 maar bijvoorbeeld 4096 getallen lang. Die rij wordt in 32 stukken van 128 geknipt. Elk stuk krijgt een eigen vraag, sleutel en waarde, en rekent zijn eigen aandacht uit, net als in dit voorbeeld. Daarna worden de 32 uitkomsten weer achter elkaar gezet. Zo kijkt elk woord op 32 manieren tegelijk. De ene let op wie, de andere op wanneer.", "In a real model each row is not 2 but, for example, 4096 numbers long. That row is cut into 32 pieces of 128. Each piece gets its own query, key and value, and calculates its own attention, just as in this example. Then the 32 results are put back in a row. That way every word looks in 32 ways at once. One watches for who, another for when."],
      bouwer: ["4096 gedeeld door 32 koppen is 128 getallen per kop. Elke kop deelt zijn scores door √128 ≈ 11,3 in plaats van √2. De 32 uitkomsten worden aan elkaar geplakt en gaan door één laatste tabel, die ze weer mengt tot één rij van 4096.", "4096 divided by 32 heads is 128 numbers per head. Each head divides its scores by √128 ≈ 11.3 instead of √2. The 32 results are glued together and pass through one final table, which mixes them back into one row of 4096."],
      maker: ["Multi-head attention: Q, K, V ∈ ℝ^(n×d) worden opgesplitst in h koppen van d_k = d/h. Per kop softmax(QKᵀ/√d_k)V, daarna concat en een projectie W_O. Het totale rekenwerk is gelijk aan één kop van breedte d, maar met h verschillende patronen.", "Multi-head attention: Q, K, V ∈ ℝ^(n×d) are split into h heads of d_k = d/h. Per head softmax(QKᵀ/√d_k)V, then concat and a projection W_O. The total computation equals one head of width d, but with h different patterns."]
    }
  ],
  proef: {
    w: "qkv",
    kop: ["Proefje: stuur de aandacht", "Try it: steer the attention"],
    tekst: ["Je bent het woord sliep. De sleutels liggen vast: de (0, 1), kat (2, 0), sliep (1, 1). Schuif de twee getallen van je vraag en kijk hoe de scores, de gewichten en de gemengde uitkomst veranderen.", "You are the word slept. The keys are fixed: the (0, 1), cat (2, 0), slept (1, 1). Slide the two numbers of your query and see how the scores, the weights and the mixed result change."],
    opdracht: ["Laat sliep voor meer dan 0,8 naar kat kijken.", "Make slept look at cat for more than 0.8."]
  },
  vragen: [
    {
      q: ["De vraag is (1, 2) en een sleutel is (3, 1). Wat is de score vóór het delen?", "The query is (1, 2) and a key is (3, 1). What is the score before dividing?"],
      opts: [
        ["5", "5"],
        ["4", "4"],
        ["7", "7"],
        ["(3, 2)", "(3, 2)"]
      ],
      a: 0,
      why: ["1 × 3 + 2 × 1 = 5.", "1 × 3 + 2 × 1 = 5."]
    },
    {
      q: ["Twee woorden krijgen na softmax de gewichten 0,75 en 0,25. Hun waarden zijn 4 en 0. Wat is de uitkomst?", "Two words get weights 0.75 and 0.25 after softmax. Their values are 4 and 0. What is the result?"],
      opts: [
        ["3", "3"],
        ["4", "4"],
        ["2", "2"],
        ["1", "1"]
      ],
      a: 0,
      why: ["0,75 × 4 + 0,25 × 0 = 3.", "0.75 × 4 + 0.25 × 0 = 3."]
    },
    {
      q: ["Een tekst wordt twee keer zo lang. Hoeveel meer scores moet de aandacht uitrekenen?", "A text becomes twice as long. How many more scores must attention calculate?"],
      opts: [
        ["4 keer zoveel", "4 times as many"],
        ["2 keer zoveel", "2 times as many"],
        ["Evenveel", "The same"],
        ["8 keer zoveel", "8 times as many"]
      ],
      a: 0,
      why: ["Elk woord tegen elk woord: 2n × 2n = 4 × n².", "Every word against every word: 2n × 2n = 4 × n²."]
    },
    {
      q: ["Waarom krijgt elk woord informatie over zijn plek in de zin?", "Why does every word get information about its position in the sentence?"],
      opts: [
        ["Aandacht zelf ziet de volgorde van de woorden niet", "Attention itself does not see the order of the words"],
        ["Om de tekst korter te maken, zodat het sneller gaat", "To make the text shorter, so it goes faster"],
        ["Zodat de kansen van softmax samen precies 1 geven", "So that the softmax probabilities add up to exactly 1"],
        ["Omdat lange woorden meer tellen dan korte", "Because long words count more than short ones"]
      ],
      a: 0,
      why: ["Zonder plek mengt de kat beet de hond hetzelfde als de hond beet de kat.", "Without position, the cat bit the dog mixes the same as the dog bit the cat."]
    }
  ],
  kern: [
    ["Elk woord krijgt drie rijen getallen: een vraag, een sleutel en een waarde.", "Each word gets three rows of numbers: a query, a key and a value."],
    ["De vraag wordt met alle sleutels vergeleken, en softmax maakt er gewichten van.", "The query is compared with all keys, and softmax turns that into weights."],
    ["Met die gewichten worden de waarden gemengd; lange teksten kosten zo heel veel sommen.", "The values are mixed with those weights; that is why long texts take so many sums."]
  ]
});
