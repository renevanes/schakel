import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-koppen-en-masker",
  titel: ["Koppen en het masker", "Heads and the mask"],
  doel: ["Zie waarom een taalmodel met meerdere koppen tegelijk kijkt, en waarom een masker voorkomt dat het in de toekomst gluurt.", "See why a language model looks with several heads at once, and why a mask stops it from peeking into the future."],
  leer: ["Elke kop zoekt een eigen soort verband. Het masker laat elk woord alleen naar eerdere woorden kijken, zodat het model op elke plek tegelijk kan oefenen.", "Each head looks for its own kind of connection. The mask lets every word look only at earlier words, so the model can practise at every position at once."],
  kaarten: [
    {
      kop: ["Eén blik is te weinig", "One look is not enough"],
      tekst: ["In ‘De kat die de muis ving, sliep’ moet ‘sliep’ weten wie sliep: de kat. Maar het woord ‘ving’ moet weten wat er gevangen werd: de muis. Eén aandacht kiest per woord één mengsel. Daarom heeft een taalmodel meerdere koppen naast elkaar, die elk op een eigen soort verband letten. Hun uitkomsten worden daarna naast elkaar gelegd en samengevoegd. Vergelijk het met een paar mensen die dezelfde brief lezen: de een let op de namen, de ander op de data.", "In ‘The cat that caught the mouse slept’, ‘slept’ has to know who slept: the cat. But the word ‘caught’ has to know what was caught: the mouse. One attention chooses one mix per word. That is why a language model has several heads side by side, each paying attention to its own kind of connection. Their results are then laid side by side and combined. Compare it with a few people reading the same letter: one watches the names, another the dates."],
      bouwer: ["Dit heet multi-head attention. Elke kop heeft zijn eigen tabellen voor vraag, sleutel en waarde. Met een breedte van 512 en 8 koppen werkt elke kop met rijen van 64. Daarna worden de 8 uitkomsten naast elkaar gezet en met één tabel gemengd.", "This is called multi-head attention. Each head has its own tables for query, key and value. With a width of 512 and 8 heads, each head works with rows of 64. Then the 8 outputs are put side by side and mixed with one table."],
      maker: ["MHA(X) = concat(head₁ … head_h) W_O met headᵢ = softmax(QᵢKᵢᵀ ÷ √d_k) Vᵢ. Het aantal parameters is gelijk aan één grote kop, want d_k = d ÷ h. Grote modellen hebben 32 tot 128 koppen per laag.", "MHA(X) = concat(head₁ … head_h) W_O with headᵢ = softmax(QᵢKᵢᵀ ÷ √d_k) Vᵢ. The number of parameters equals one big head, because d_k = d ÷ h. Large models have 32 to 128 heads per layer."]
    },
    {
      kop: ["Wat koppen leren", "What heads learn"],
      tekst: ["Als onderzoekers kijken waar elke kop naar let, zien ze vaak iets herkenbaars. De ene kop kijkt naar het vorige woord. Een andere koppelt een voornaamwoord als ‘hij’ aan een naam. Weer een andere zoekt het onderwerp bij een werkwoord. Niemand programmeerde dat: het ontstond uit het oefenen. Bij lang niet elke kop is zo’n verhaal te vinden, en sommige kun je weghalen zonder dat je er iets van merkt.", "When researchers look at what each head pays attention to, they often see something recognisable. One head looks at the previous word. Another links a pronoun like ‘he’ to a name. Yet another finds the subject for a verb. Nobody programmed that: it emerged from practising. Far from every head has such a story, and some can be removed without your noticing anything."],
      bouwer: ["Een bekend voorbeeld is de inductiekop: zag het model eerder ‘Harry Potter’ en komt ‘Harry’ weer, dan kijkt deze kop naar wat er de vorige keer na ‘Harry’ kwam en stelt ‘Potter’ voor. Zo kan een model patronen uit de vraag zelf overnemen.", "A well-known example is the induction head: if the model saw ‘Harry Potter’ before and ‘Harry’ appears again, this head looks at what came after ‘Harry’ last time and suggests ‘Potter’. That is how a model can copy patterns from the prompt itself."],
      maker: ["Inductiekoppen zijn een samenwerking van twee koppen in verschillende lagen: een eerdere kop schuift informatie een plek op (previous-token head), een latere zoekt een match. Ze verschijnen vrij plotseling tijdens de training, samen met een sprong in leren uit voorbeelden in de vraag (in-context learning).", "Induction heads are a cooperation of two heads in different layers: an earlier head shifts information one position along (previous-token head), a later one looks for a match. They appear fairly suddenly during training, together with a jump in learning from examples in the prompt (in-context learning)."]
    },
    {
      kop: ["Niet in de toekomst kijken", "No looking into the future"],
      tekst: ["Een taalmodel leert het volgende woord te raden. Als het bij het oefenen al kon zien welk woord er komt, zou het gewoon spieken. Daarom krijgt de aandacht een masker: woord 3 mag naar woord 1, 2 en zichzelf kijken, maar niet naar 4 en 5. In een tabel van 5 bij 5 blijft zo alleen de linkeronderhelft open. Het verbieden gaat simpel: die scores worden vooraf op min oneindig gezet, zodat er na softmax een kans van 0 overblijft.", "A language model learns to guess the next word. If it could already see during practice which word comes next, it would simply cheat. That is why attention gets a mask: word 3 may look at words 1, 2 and itself, but not at 4 and 5. In a 5 by 5 table only the lower left half stays open. The forbidding is simple: those scores are set to minus infinity beforehand, so that after softmax a chance of 0 remains."],
      bouwer: ["Dit heet een causaal masker. Vóór de softmax zet je de scores van verboden vakjes op min oneindig; na de softmax zijn die kansen precies 0. Bij 5 woorden blijven 5 × 6 ÷ 2 = 15 van de 25 vakjes over.", "This is called a causal mask. Before the softmax you set the scores of forbidden cells to minus infinity; after the softmax those probabilities are exactly 0. With 5 words, 5 × 6 ÷ 2 = 15 of the 25 cells remain."],
      maker: ["Een model dat alleen naar links kijkt, heet een decoder-only of autoregressief model. Een encoder als BERT kijkt naar beide kanten en leert ontbrekende woorden in te vullen; dat is goed voor begrijpen, maar niet om woord voor woord te schrijven.", "A model that only looks to the left is called a decoder-only or autoregressive model. An encoder like BERT looks both ways and learns to fill in missing words; that is good for understanding, but not for writing word by word."]
    },
    {
      kop: ["Alles tegelijk oefenen", "Practising everything at once"],
      tekst: ["Dankzij het masker kan het model in één keer op elke plek oefenen. Een zin van 1000 woorden is 1000 raadopgaven tegelijk: raad woord 2 uit woord 1, woord 3 uit 1 en 2, enzovoort. Dat rekent de videokaart in één keer uit. Bij het schrijven gaat het daarna wel woord voor woord. Daardoor kan een model in een paar maanden meer lezen dan een mens in duizenden levens, terwijl het antwoord op jouw vraag toch in een stroompje binnenkomt.", "Thanks to the mask the model can practise at every position in one go. A sentence of 1000 words is 1000 guessing tasks at once: guess word 2 from word 1, word 3 from 1 and 2, and so on. The graphics card calculates that in one go. When writing, it then does go word by word. That is why a model can read more in a few months than a person in thousands of lives, while the answer to your question still arrives in a trickle."],
      bouwer: ["Bij het trainen heet dit teacher forcing: op elke plek krijgt het model de echte eerdere woorden, niet zijn eigen gok. Daardoor is trainen veel sneller dan genereren, waarbij elk nieuw woord moet wachten op het vorige.", "During training this is called teacher forcing: at every position the model gets the real earlier words, not its own guess. That makes training much faster than generating, where every new word has to wait for the previous one."],
      maker: ["Het verschil tussen oefenen met echte woorden en schrijven met eigen woorden heet exposure bias: een vroege fout kan zich opstapelen. In de praktijk is dat bij grote modellen klein; bijschaven met eigen gegenereerde tekst en beloning helpt daar ook tegen.", "The difference between practising with real words and writing with its own words is called exposure bias: an early mistake can pile up. In practice it is small for large models; fine-tuning with its own generated text and reward also helps against it."]
    },
    {
      kop: ["Sleutels en waarden delen", "Sharing keys and values"],
      tekst: ["Bij het schrijven bewaart het model de sleutels en waarden van alle eerdere woorden, voor elke kop. Met 64 koppen is dat veel geheugen. Daarom laten nieuwe modellen groepjes koppen één set sleutels en waarden delen. Met 8 groepen in plaats van 64 koppen is dat geheugen 8 keer zo klein, terwijl elke kop nog zijn eigen vraag stelt. Zo passen er langere gesprekken op een kaart.", "When writing, the model keeps the keys and values of all earlier words, for every head. With 64 heads that is a lot of memory. That is why new models let groups of heads share one set of keys and values. With 8 groups instead of 64 heads that memory is 8 times smaller, while each head still asks its own question. That way longer conversations fit on one card."],
      bouwer: ["Dit heet grouped-query attention (GQA). Het uiterste is multi-query attention: alle koppen delen één set. Het geheugen per woord is 2 × lagen × groepen × kopbreedte getallen.", "This is called grouped-query attention (GQA). The extreme is multi-query attention: all heads share one set. The memory per word is 2 × layers × groups × head width numbers."],
      maker: ["Multi-head latent attention (MLA) gaat verder: sleutels en waarden worden samengeperst tot een kleine gedeelde vector per woord en pas bij het rekenen weer uitgepakt. Dat bespaart nog meer geheugen, met een klein beetje extra rekenwerk.", "Multi-head latent attention (MLA) goes further: keys and values are compressed into a small shared vector per word and only unpacked again during calculation. That saves even more memory, with a little extra computation."]
    },
    {
      kop: ["Een speciaal beginstukje", "A special start piece"],
      tekst: ["Elk woord moet met zijn aandacht ergens heen, want de kansen tellen op tot 1. Als er niets interessants is, kijken veel koppen daarom naar het allereerste stukje van de tekst, als een soort parkeerplaats. Haal je dat stukje weg, dan raakt het model in de war. Daarom houden modellen het eerste stukje altijd vast. Dat merkten onderzoekers pas toen lange gesprekken ineens onzin werden.", "Every word has to send its attention somewhere, because the probabilities add up to 1. When there is nothing interesting, many heads therefore look at the very first piece of the text, as a kind of parking place. If you remove that piece, the model gets confused. That is why models always hold on to the first piece. Researchers only noticed when long conversations suddenly turned to nonsense."],
      bouwer: ["Dit heet een aandachtsput (attention sink). Bij een schuivend venster houdt men daarom het begintoken plus de laatste paar duizend woorden vast, in plaats van alleen de laatste woorden.", "This is called an attention sink. With a sliding window one therefore keeps the start token plus the last few thousand words, instead of only the last words."],
      maker: ["Het verschijnsel hangt samen met heel grote activaties op een paar vaste plekken (massive activations). Sommige ontwerpen geven de softmax een extra uitweg: een ‘nul’-optie zodat een kop ook nergens naar hoeft te kijken.", "The phenomenon is linked to very large activations at a few fixed positions (massive activations). Some designs give the softmax an extra way out: a ‘null’ option so a head does not have to look at anything."]
    },
    {
      kop: ["Alleen het laatste stuk bekijken", "Only looking at the last part"],
      tekst: ["Bij een heel lange tekst kost het veel om elk woord naar alle woorden ervoor te laten kijken. Sommige lagen laten elk woord daarom alleen naar de laatste paar duizend woorden kijken, een schuivend raam. Toch kan het model verder terug: de woorden in het raam hebben in de laag ervoor zelf ook weer teruggekeken. Laag op laag reikt het zo steeds verder.", "With a very long text it costs a lot to let every word look at all the words before it. Some layers therefore let each word look only at the last few thousand words, a sliding window. Still the model can reach further back: the words in the window looked back themselves in the layer before. Layer upon layer it reaches further and further."],
      bouwer: ["Met een raam van 4096 stukjes kost elke laag per woord hooguit 4096 vergelijkingen, hoe lang de tekst ook is. Na 32 lagen kan informatie in theorie 32 × 4096 stukjes ver komen. Veel modellen wisselen lagen met raam af met lagen die alles zien.", "With a window of 4096 pieces each layer costs at most 4096 comparisons per word, however long the text is. After 32 layers information can in theory travel 32 × 4096 pieces. Many models alternate windowed layers with layers that see everything."],
      maker: ["Sliding window attention beperkt het masker tot j ∈ [i − w, i]; de kosten worden O(n · w) in plaats van O(n²) en de KV-cache is begrensd tot w. Het receptieve veld groeit lineair met de diepte tot L · w. Mistral en Gemma gebruiken dit, deels afgewisseld met volledige aandacht.", "Sliding window attention restricts the mask to j ∈ [i − w, i]; the cost becomes O(n · w) instead of O(n²) and the KV cache is capped at w. The receptive field grows linearly with depth up to L · w. Mistral and Gemma use this, partly alternated with full attention."]
    }
  ],
  proef: {
    w: "diepMasker",
    kop: ["Proefje: maak het masker", "Try it: make the mask"],
    tekst: ["Elke rij is een woord dat kijkt, elke kolom een woord waar het naar kan kijken. Tik vakjes aan of uit.", "Each row is a word that looks, each column a word it can look at. Tap cells on or off."],
    opdracht: ["Laat elk woord alleen naar zichzelf en eerdere woorden kijken.", "Let every word look only at itself and earlier words."]
  },
  vragen: [
    {
      q: ["Bij 4 woorden en een causaal masker: hoeveel vakjes van de 16 blijven open?", "With 4 words and a causal mask: how many of the 16 cells stay open?"],
      opts: [
        ["10", "10"],
        ["8", "8"],
        ["16", "16"],
        ["4", "4"]
      ],
      a: 0,
      why: ["1 + 2 + 3 + 4 = 10, of 4 × 5 ÷ 2.", "1 + 2 + 3 + 4 = 10, or 4 × 5 ÷ 2."]
    },
    {
      q: ["Een breedte van 1024 met 16 koppen. Hoe breed is elke kop?", "A width of 1024 with 16 heads. How wide is each head?"],
      opts: [
        ["64", "64"],
        ["16", "16"],
        ["1024", "1024"],
        ["128", "128"]
      ],
      a: 0,
      why: ["1024 ÷ 16 = 64.", "1024 ÷ 16 = 64."]
    },
    {
      q: ["Waarom kan een taalmodel bij het oefenen alle plekken tegelijk doen?", "Why can a language model do all positions at once while practising?"],
      opts: [
        ["Het masker zorgt dat geen plek het antwoord kan zien", "The mask makes sure no position can see the answer"],
        ["Het oefent alleen op het laatste woord van elke zin", "It only practises on the last word of each sentence"],
        ["Elke kop oefent op een eigen plek in de zin", "Each head practises at its own position in the sentence"],
        ["Het leest de zin eerst van rechts naar links", "It first reads the sentence from right to left"]
      ],
      a: 0,
      why: ["Met het masker is elke plek een eerlijke raadopgave, en die kun je allemaal tegelijk uitrekenen.", "With the mask every position is a fair guessing task, and you can calculate them all at once."]
    },
    {
      q: ["Wat klopt er over koppen?", "What is true about heads?"],
      opts: [
        ["Elke kop kan op een ander soort verband letten", "Each head can pay attention to a different kind of connection"],
        ["Groepjes koppen kunnen sleutels en waarden delen om geheugen te sparen", "Groups of heads can share keys and values to save memory"],
        ["Een inductiekop kan een patroon uit de vraag overnemen", "An induction head can copy a pattern from the prompt"],
        ["Meer koppen betekent altijd meer gewichten in de laag", "More heads always means more weights in the layer"],
        ["Koppen mogen in de toekomst kijken als ze dat leren", "Heads may look into the future if they learn to"]
      ],
      a: [0, 1, 2],
      why: ["Koppen verdelen dezelfde breedte, dus meer koppen is niet meer gewichten. Het masker geldt voor elke kop.", "Heads share the same width, so more heads does not mean more weights. The mask applies to every head."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Meerdere koppen letten elk op een ander soort verband.", "Several heads each pay attention to a different kind of connection."],
    ["Het masker laat elk woord alleen naar eerdere woorden kijken.", "The mask lets every word look only at earlier words."],
    ["Dankzij het masker oefent het model op alle plekken tegelijk.", "Thanks to the mask the model practises at all positions at once."]
  ]
});
