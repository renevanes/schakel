import { les } from '../../les.ts';

export default les({
  slug: "ai-aandacht",
  titel: ["Aandacht", "Attention"],
  doel: ["Ontdek hoe een taalmodel bij elk woord terugkijkt naar de eerdere woorden die ertoe doen.", "Discover how a language model looks back at the earlier words that matter for each word."],
  leer: ["Aandacht (attention) geeft elk eerder woord een gewicht; samen tellen ze op tot 1.", "Attention gives every earlier word a weight; together they add up to 1."],
  kaarten: [
    {
      kop: ["Waar wijst hij naar?", "What does it point to?"],
      tekst: ["“De kat zat op de mat, want hij was moe.” Wie was moe: de kat of de mat? Jij weet het meteen. Het mini-taalmodel van eerder keek alleen naar het vorige woord, en kan dat dus niet weten. Een echt taalmodel kijkt bij elk woord terug naar alle woorden ervoor. Verander je ‘moe’ in ‘vies’, dan kan het ineens over de mat gaan. Eén woord aan het eind bepaalt dus wat een woord in het midden betekent.", "“The cat sat on the mat, because it was tired.” Who was tired: the cat or the mat? You know straight away. The mini language model from before only looked at the previous word, so it cannot know. A real language model looks back at all earlier words for every word. Change ‘tired’ into ‘dirty’, and it can suddenly be about the mat. So one word at the end decides what a word in the middle means."],
      bouwer: ["Dit terugkijken heet aandacht (attention), en een model dat daarop gebouwd is heet een transformer. Voor elk token rekent het uit hoeveel elk eerder token ertoe doet. Na die stap is de rij getallen van ‘hij’ veranderd: er zit nu iets van ‘kat’ in. Zo krijgt hetzelfde woord in elke zin een andere betekenis mee.", "This looking back is called attention, and a model built on it is called a transformer. For each token it works out how much every earlier token matters. After that step the row of numbers of ‘it’ has changed: there is now something of ‘cat’ in it. That way the same word gets a different meaning in every sentence."],
      maker: ["Een woordparenmodel (bigram) heeft een context van 1. Aandacht geeft elk token toegang tot alle eerdere tokens in het contextvenster, met gewichten die per zin anders zijn.", "A word-pair model (bigram) has a context of 1. Attention gives every token access to all earlier tokens in the context window, with weights that differ per sentence."]
    },
    {
      kop: ["Een vraag en een etiket", "A question and a label"],
      tekst: ["Elk woord stelt een vraag, zoals “over welk dier ga ik?”. Elk eerder woord heeft een etiket, zoals “ik ben een dier”. Het lijkt op zoeken in een bibliotheek, waar je vooral boeken pakt waarvan de titel past. In het model zijn vraag en etiket rijtjes getallen. Die maakt het met gewichten, en die gewichten leerde het bij het trainen. Of ze passen, reken je uit: getal keer getal, en optellen. Vraag (2, 0) met etiket (2, 0) geeft 2 × 2 + 0 × 0 = 4. Met etiket (0, 1) geeft hij 0: dat past niet.", "Every word asks a question, like “which animal am I about?”. Every earlier word has a label, like “I am an animal”. It is like searching in a library, where you mostly take books whose title fits. In the model, question and label are short rows of numbers. It makes them with weights, and it learned those weights during training. Whether they fit is something you calculate: number times number, and add up. Question (2, 0) with label (2, 0) gives 2 × 2 + 0 × 0 = 4. With label (0, 1) it gives 0: that does not fit."],
      bouwer: ["De vraag heet de query en het etiket de key. Er is nog een derde rij getallen: de value, de inhoud die een woord doorgeeft. Krijgt kat 0,8 aandacht en mat 0,2, dan is de uitkomst 0,8 keer de value van kat plus 0,2 keer die van mat.", "The question is called the query and the label the key. There is a third row of numbers too: the value, the content that a word passes on. If cat gets 0.8 attention and mat 0.2, the result is 0.8 times the value of cat plus 0.2 times that of mat."],
      maker: ["Elk token maakt drie vectoren: query q, key k en value v. Score = q·k / √d, daarna softmax over alle eerdere tokens. De uitvoer is de gewogen som van de values: Attention(Q, K, V) = softmax(QKᵀ/√d)·V (Vaswani en anderen, 2017).", "Every token makes three vectors: query q, key k and value v. Score = q·k / √d, then softmax over all earlier tokens. The output is the weighted sum of the values: Attention(Q, K, V) = softmax(QKᵀ/√d)·V (Vaswani and others, 2017)."]
    },
    {
      kop: ["Veel soorten aandacht tegelijk", "Many kinds of attention at once"],
      tekst: ["Een taalmodel heeft niet één maar tientallen aandachtskoppen naast elkaar. De een let op wie “hij” is, een ander op de tijd van het werkwoord, een derde op wat er tussen haakjes staat. Niemand vertelde welke: dat leerden ze zelf. Wat ze vinden wordt daarna bij elkaar gelegd. Het is als een groepje dat samen een detective leest: iedereen let op iets anders, en samen mis je bijna niets.", "A language model has not one but dozens of attention heads side by side. One watches who “it” is, another the tense of the verb, a third what is between brackets. Nobody told them which: they learned that themselves. What they find is then put together. It is like a group reading a detective story together: everyone watches for something else, and together you miss almost nothing."],
      bouwer: ["Zo’n kop heet een attention head. Elke kop werkt met kortere rijen: is de rij van een token 4096 getallen lang en zijn er 32 koppen, dan krijgt elke kop er 128. Samen kosten ze dus ongeveer evenveel rekenwerk als één grote kop. De uitkomsten plak je daarna weer achter elkaar.", "Each head works with shorter rows: if a token’s row is 4096 numbers long and there are 32 heads, each head gets 128. Together they cost about as much calculating as one large head. The results are then joined up again."],
      maker: ["Multi-head attention: h aandachtskoppen met elk eigen Q-, K- en V-gewichten, waarvan de uitvoer wordt samengevoegd. Onderzoek (interpretability) vindt aandachtskoppen die bijvoorbeeld kopiëren of naar het vorige token kijken.", "Multi-head attention: h heads each with their own Q, K and V weights, whose outputs are concatenated. Research (interpretability) finds heads that, for example, copy or look at the previous token."]
    },
    {
      kop: ["Reken het na: aandacht verdelen", "Work it out: dividing attention"],
      tekst: ["Het woord hij zoekt waar het over gaat. Stel, bij kat is de score 4, bij mat 2 en bij de andere vijf woorden 0. Nu verdeel je de aandacht. Maak elke score eerst een gewicht: elk punt extra telt ongeveer 2,7 keer zo zwaar. Een score van 0 telt voor 1, van 2 voor ongeveer 7 en van 4 voor ongeveer 55. Samen is dat 55 + 7 + 5 = 67. Deel alles daardoor: kat krijgt 55 ÷ 67, ruim 0,8. Mat krijgt 0,1 en de andere vijf samen bijna 0,1. Het model haalt dus vooral informatie op bij kat, het dier dat moe was.", "The word he looks for what it is about. Say the score is 4 with cat, 2 with mat and 0 with the other five words. Now you share out the attention. First turn each score into a weight: every extra point counts about 2.7 times as heavily. A score of 0 counts as 1, of 2 as about 7 and of 4 as about 55. Together that is 55 + 7 + 5 = 67. Divide everything by that: cat gets 55 ÷ 67, over 0.8. Mat gets 0.1 and the other five together almost 0.1. So the model mainly fetches information from cat, the animal that was tired."],
      bouwer: ["De score is het product van de vraag (query) van het ene woord en het etiket (key) van het andere. Softmax maakt van de scores getallen tussen 0 en 1 die samen 1 zijn. Daarmee meng je de inhoud (value) van de woorden.", "The score is the product of one word’s question (query) and the other’s label (key). Softmax turns the scores into numbers between 0 and 1 that add up to 1. With those you mix the content (value) of the words."],
      maker: ["Aandacht = softmax(Q × Kᵀ ÷ √d) × V. Delen door de wortel van de lengte d van de vectoren voorkomt dat de scores te groot worden, waardoor softmax bijna alles op één woord zou zetten. Een masker zet de scores voor latere woorden op min oneindig, zodat het model niet vooruit kan kijken.", "Attention = softmax(Q × Kᵀ ÷ √d) × V. Dividing by the square root of the length d of the vectors stops the scores getting too big, which would make softmax put almost everything on one word. A mask sets the scores for later words to minus infinity, so the model cannot look ahead."]
    },
    {
      kop: ["Waarom lange teksten duur zijn", "Why long texts are expensive"],
      tekst: ["Elk woord kijkt terug naar alle woorden ervoor. Bij 10 woorden zijn dat samen ongeveer 50 vergelijkingen. Bij 1000 woorden ongeveer een half miljoen. Een twee keer zo lange tekst kost dus ongeveer vier keer zoveel werk voor de aandacht. Daarom heeft een chatbot een grens aan hoeveel tekst hij tegelijk kan lezen. Drie keer zo lang is al negen keer zoveel.", "Every word looks back at all the words before it. With 10 words that is about 50 comparisons together. With 1000 words about half a million. A text twice as long therefore costs about four times as much work for attention. That is why a chatbot has a limit to how much text it can read at once. Three times as long is already nine times as much."],
      bouwer: ["Die grens heet het contextvenster: het aantal stukjes tekst dat het model tegelijk kan bekijken. Valt het begin van je gesprek daarbuiten, dan is dat voor het model verdwenen.", "That limit is called the context window: the number of pieces of text the model can look at at once. If the start of your conversation falls outside it, that part has disappeared for the model."],
      maker: ["Het werk voor aandacht groeit met het kwadraat van het aantal stukjes tekst. Tijdens het schrijven bewaart het model de keys en values van eerdere woorden, zodat elk nieuw woord alleen zelf nog terug hoeft te kijken. Slim rekenen in blokjes zorgt dat het minder geheugen kost.", "The work for attention grows with the square of the number of pieces of text. While writing, the model keeps the keys and values of earlier words, so every new word only has to look back itself. Clever calculation in small blocks makes it take less memory."]
    },
    {
      kop: ["Alleen terugkijken", "Only looking back"],
      tekst: ["Een taalmodel dat schrijft, mag bij elk woord alleen naar de woorden ervoor kijken. De woorden erna bestaan nog niet. Bij het oefenen zijn ze er wel, want de hele zin staat al klaar. Daarom wordt het kijken naar later in de zin afgeschermd. Zo leert het model op dezelfde manier als het later schrijft: alleen met wat er al staat. Spieken zou het leren bederven.", "A language model that writes may only look at the words before each word. The words after it do not exist yet. During practice they do exist, because the whole sentence is already there. That is why looking further ahead in the sentence is blocked. That way the model learns the same way it will write later: only with what is already there. Peeking would spoil the learning."],
      bouwer: ["Bij het trainen ziet het model de hele zin tegelijk, maar elk woord mag alleen aandacht geven aan zichzelf en de woorden ervoor. De scores voor latere woorden worden op min oneindig gezet, zodat ze na de softmax nul worden. Zo voorspelt elk woord het volgende zonder te spieken.", "During training the model sees the whole sentence at once, but each word may only pay attention to itself and the words before it. The scores for later words are set to minus infinity, so they become zero after the softmax. That way every word predicts the next one without peeking."],
      maker: ["Causale aandacht gebruikt een driehoekig masker: score_ij = −∞ voor j > i. Zo kan één voorwaartse berekening alle n voorspellingen tegelijk trainen (teacher forcing). Encodermodellen zoals BERT laten het masker weg en kijken beide kanten op.", "Causal attention uses a triangular mask: score_ij = −∞ for j > i. That way one forward pass can train all n predictions at once (teacher forcing). Encoder models such as BERT leave out the mask and look both ways."]
    },
    {
      kop: ["Reken mee: hoeveel blikken?", "Work it out: how many glances?"],
      tekst: ["Stel dat een model 32 lagen heeft met elk 32 aandachtskoppen. Dan kijkt elk woord op 1024 manieren terug naar de woorden ervoor. Elke kop leert zijn eigen soort kijken. Onderzoekers vonden koppen die steeds naar het vorige woord kijken, koppen die een herhaald stukje opzoeken en koppen die bij een vraag het antwoord zoeken. Samen vormen ze het begrip.", "Suppose a model has 32 layers with 32 attention heads each. Then every word looks back at the words before it in 1024 ways. Each head learns its own way of looking. Researchers found heads that always look at the previous word, heads that search for a repeated piece and heads that look for the answer to a question. Together they form the understanding."],
      bouwer: ["32 lagen × 32 koppen = 1024 aandachtspatronen per woord. Elke kop heeft zijn eigen tabellen voor vraag, sleutel en waarde. Sommige koppen zijn te herkennen, zoals een kop die een eerder stukje tekst vindt en kopieert wat erna kwam.", "32 layers × 32 heads = 1024 attention patterns per word. Each head has its own tables for query, key and value. Some heads can be recognised, such as a head that finds an earlier piece of text and copies what came after it."],
      maker: ["Mechanistische interpreteerbaarheid vond onder meer previous-token heads en induction heads: een paar koppen dat [A][B] … [A] aanvult met [B]. Induction heads ontstaan vrij plotseling tijdens de training, rond het moment dat in-context leren verschijnt.", "Mechanistic interpretability found, among others, previous-token heads and induction heads: a pair of heads that completes [A][B] … [A] with [B]. Induction heads appear fairly suddenly during training, around the moment in-context learning emerges."]
    }
  ],
  proef: {
    w: "aandacht",
    kop: ["Proefje: waar kijkt elk woord naar?", "Try it: what does each word look at?"],
    tekst: ["Tik op een woord. De balkjes laten zien hoeveel aandacht het geeft aan elk woord ervoor, en aan zichzelf. Samen is het 100%.", "Tap a word. The bars show how much attention it gives to every word before it, and to itself. Together it is 100%."],
    opdracht: ["Zoek uit naar welk woord hij de meeste aandacht geeft.", "Find out which word “it” gives the most attention to."]
  },
  vragen: [
    {
      q: ["Waarom heeft een taalmodel aandacht nodig?", "Why does a language model need attention?"],
      opts: [
        ["Om te weten welke eerdere woorden belangrijk zijn voor dit woord", "To know which earlier words matter for this word"],
        ["Om sneller te typen", "To type faster"],
        ["Om woorden te tellen", "To count words"],
        ["Om alle eerdere woorden precies even zwaar te laten meetellen", "To make every earlier word count exactly as much"]
      ],
      a: 0,
      why: ["Zo weet het bijvoorbeeld dat hij over de kat gaat.", "That is how it knows, for example, that it refers to the cat."]
    },
    {
      q: ["Een woord geeft 70% aandacht aan kat en 20% aan mat. Hoeveel aan de rest samen?", "A word gives 70% attention to cat and 20% to mat. How much to the rest together?"],
      opts: [
        ["10%", "10%"],
        ["0%", "0%"],
        ["90%", "90%"],
        ["30%", "30%"]
      ],
      a: 0,
      why: ["Alle aandacht samen is 100%.", "All attention together is 100%."]
    },
    {
      q: ["Wie bepaalt waar een aandachtskop op let?", "Who decides what an attention head watches?"],
      opts: [
        ["Het model leert het zelf", "The model learns it itself"],
        ["De makers schrijven het voor", "The makers prescribe it"],
        ["De gebruiker kiest het", "The user chooses it"],
        ["Elke kop kiest willekeurig een ander woord en verandert dat nooit", "Each head randomly chooses a different word and never changes it"]
      ],
      a: 0,
      why: ["De vraag- en etiketgewichten zijn gewone gewichten die leren.", "The question and label weights are ordinary weights that learn."]
    }
  ],
  kern: [
    ["Aandacht (attention) laat elk woord kijken naar de woorden ervoor.", "Attention lets each word look at the words before it."],
    ["Elk eerder woord krijgt een gewicht, en samen tellen die op tot 1.", "Each earlier word gets a weight, and together they add up to 1."],
    ["Een taalmodel heeft tientallen aandachtskoppen die elk op iets anders letten.", "A language model has dozens of attention heads that each look at something else."]
  ]
});
