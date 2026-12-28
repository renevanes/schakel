import { les } from '../../les.ts';

export default les({
  slug: "ai-een-taalmodel",
  titel: ["Een taalmodel", "A language model"],
  doel: ["Bouw een mini-chatbot die raadt welk woord er komt, en zie waarom dat soms klopt en soms niet.", "Build a mini chatbot that guesses which word comes next, and see why that is sometimes right and sometimes not."],
  leer: ["Een taalmodel kiest steeds het volgende woord, op basis van wat het gelezen heeft.", "A language model keeps choosing the next word, based on what it has read."],
  kaarten: [
    {
      kop: ["Raad het volgende woord", "Guess the next word"],
      tekst: ["Een chatbot schrijft één woord tegelijk. Bij elk woord rekent hij uit welk woord waarschijnlijk volgt. Dan kiest hij er een, en begint opnieuw. Zo schrijft hij een hele zin, woord voor woord. Hij weet vooraf niet hoe de zin afloopt: elk nieuw woord hangt af van alle woorden ervoor. Je telefoon doet iets dergelijks boven het toetsenbord, met drie woorden om uit te kiezen. Een chatbot kiest zelf, en doet het veel beter.", "A chatbot writes one word at a time. For each word it calculates which word probably follows. Then it picks one, and starts again. That is how it writes a whole sentence, word by word. It does not know in advance how the sentence will end: every new word depends on all the words before it. Your phone does something similar above the keyboard, with three words to choose from. A chatbot chooses itself, and does it much better."],
      bouwer: ["De stukjes waarmee het model werkt heten tokens: een woord, of een stuk ervan. Het kent er een vaste lijst van, vaak meer dan honderdduizend. Bij elke stap krijgt elk token op die lijst een kans, en al die kansen samen zijn 100 procent. Het gekozen token komt achter de tekst, en alles begint opnieuw.", "The pieces the model works with are called tokens: a word, or part of one. It knows a fixed list of them, often more than a hundred thousand. At every step each token on that list gets a chance, and all those chances add up to 100 per cent. The chosen token is added to the text, and it all starts again."],
      maker: ["Een taalmodel schat P(volgend token | alle tokens ervoor). Tekst maken is herhaald bemonsteren uit die kansverdeling; elk gekozen token wordt deel van de invoer voor de volgende stap (autoregressief).", "A language model estimates P(next token | all tokens before it). Generating text is repeated sampling from that probability distribution; each chosen token becomes part of the input for the next step (autoregressive)."]
    },
    {
      kop: ["Geleerd uit tekst", "Learned from text"],
      tekst: ["Hoe weet hij wat waarschijnlijk is? Hij heeft heel veel tekst gelezen en geteld wat vaak na elkaar komt. Een echt taalmodel kijkt niet naar één woord terug, maar naar duizenden, met miljarden gewichten. Zo’n groot taalmodel heet ook een LLM (large language model). Echt tellen in een lijst kan niet meer bij zoveel woorden: de meeste zinnen komen maar één keer voor. Daarom leert het patronen, en kan het ook iets zinnigs zeggen na een zin die nog niemand ooit schreef.", "How does it know what is likely? It has read a huge amount of text and counted what often comes after what. A real language model looks back not at one word, but at thousands, with billions of weights. Such a large language model is also called an LLM. Really counting in a list is no longer possible with so many words: most sentences occur only once. So it learns patterns, and can also say something sensible after a sentence nobody has ever written."],
      bouwer: ["Het mini-model in het proefje gebruikt wel zo’n teltabel. Kwam na ‘de’ drie keer ‘kat’ en één keer ‘mat’, dan is de kans op kat 3 van de 4, dus 75 procent. Bij 10 000 woorden heeft een tabel voor paren al honderd miljoen vakjes, en voor drietallen een biljoen. Zo snel loopt het tellen vast.", "The mini model in the experiment does use such a counting table. If ‘the’ was followed three times by ‘cat’ and once by ‘mat’, the chance of cat is 3 out of 4, so 75 per cent. With 10,000 words, a table for pairs already has a hundred million boxes, and one for triples a trillion. That is how fast counting gets stuck."],
      maker: ["Het proefje is een woordparenmodel (bigram): P(w₂ | w₁) = telling(w₁ w₂) / telling(w₁). Een transformer leert dezelfde soort kansen, maar met een context van duizenden tokens en geleerde embeddings in plaats van tellingen.", "The experiment is a word pair model (bigram): P(w₂ | w₁) = count(w₁ w₂) / count(w₁). A transformer learns the same kind of probabilities, but with a context of thousands of tokens and learned embeddings instead of counts."]
    },
    {
      kop: ["Klinkt goed is nog niet waar", "Sounding right is not yet true"],
      tekst: ["Een taalmodel kiest wat waarschijnlijk klinkt, niet wat waar is. Daarom kan een chatbot iets zeggen dat heel zeker klinkt en toch fout is. Controleren blijft jouw werk. Vraag het naar een boek over een heel klein onderwerp, en je krijgt misschien een titel, een schrijver en een jaartal die prachtig bij elkaar passen, terwijl het boek niet bestaat. Voor het model is dat gewoon een geslaagde zin. Zoek feiten, namen en getallen dus altijd ergens anders op.", "A language model picks what sounds likely, not what is true. That is why a chatbot can say something that sounds very sure and is still wrong. Checking stays your job. Ask it for a book on a very small subject, and you may get a title, an author and a year that go together beautifully, while the book does not exist. To the model that is simply a successful sentence. So always look up facts, names and numbers elsewhere."],
      bouwer: ["Dat heet hallucineren: iets verzinnen dat klinkt alsof het klopt. Het model rekent met kansen op woorden, en een hoge kans betekent alleen dat dit woord hier vaak past. Een chatbot die eerst bronnen opzoekt en daaruit citeert maakt minder van zulke fouten, maar niet nul.", "That is called hallucinating: making something up that sounds as if it is right. The model calculates with chances of words, and a high chance only means that this word often fits here. A chatbot that first looks up sources and quotes from them makes fewer of these mistakes, but not zero."],
      maker: ["Het trainingsdoel beloont tekst die lijkt op de trainingsdata, niet feitelijke juistheid. Hoge kans en waarheid vallen vaak samen, maar niet altijd. Hoe zeker een antwoord klinkt, zegt weinig over hoe zeker het model werkelijk is.", "The training goal rewards text that resembles the training data, not factual correctness. High probability and truth often coincide, but not always. How certain an answer sounds says little about how certain the model really is."]
    },
    {
      kop: ["Een voorbeeld: tellen wat volgt", "An example: counting what follows"],
      tekst: ["Stel dat het model maar drie zinnen las: ik eet een appel, ik eet een peer en ik eet een appel. Na eet een kwam twee keer appel en één keer peer. Het model zegt dus: na eet een volgt appel met een kans van 2 op 3, en peer met 1 op 3. Zo telt het model, maar dan in miljarden zinnen en met veel meer woorden terug. Met drie zinnen is het nog dom, met miljarden niet meer.", "Say the model read only three sentences: I eat an apple, I eat a pear and I eat an apple. After eat a(n) came apple twice and pear once. So the model says: after eat a(n) comes apple with a chance of 2 in 3, and pear with 1 in 3. That is how the model counts, but in billions of sentences and looking back over many more words. With three sentences it is still silly, with billions no longer."],
      bouwer: ["Een model dat alleen naar het vorige woord kijkt, heet een bigrammodel: het telt welk woord na welk woord komt. Kans = aantal keer dat dit paar voorkwam / aantal keer dat het eerste woord voorkwam. Ons proefje is zo’n bigrammodel.", "A model that only looks at the previous word is called a bigram model: it counts which word comes after which. Chance = number of times this pair occurred / number of times the first word occurred. Our experiment is such a bigram model."],
      maker: ["Een n-grammodel schat P(wₜ | de vorige n − 1 woorden) met tellingen. Bij grote n wordt bijna elke reeks uniek en is er niets meer te tellen. Een neuraal taalmodel lost dat op door woorden als vectoren te zien: een reeks die op een bekende reeks lijkt, krijgt vergelijkbare kansen.", "An n-gram model estimates P(wₜ | the previous n − 1 words) with counts. With large n almost every sequence is unique and there is nothing left to count. A neural language model solves that by treating words as vectors: a sequence that resembles a known one gets similar chances."]
    },
    {
      kop: ["Waarom terugkijken zo belangrijk is", "Why looking back matters so much"],
      tekst: ["Neem de zin: De sleutels die ik gisteren op de tafel bij de deur legde, zijn … Kijk je alleen naar het vorige woord, deur, dan weet je niet of er is of zijn moet komen. Pas als je terugkijkt naar sleutels, weet je: zijn. Daarom kijkt een echt taalmodel naar alle woorden die al geschreven zijn, en zoekt het uit welke ertoe doen. Jij doet dat zonder erbij na te denken.", "Take the sentence: The keys that I put on the table by the door yesterday are … If you only look at the previous word, yesterday, you do not know whether is or are should come. Only when you look back at keys do you know: are. That is why a real language model looks at all the words already written, and works out which ones matter. You do that without thinking."],
      bouwer: ["Het deel van een taalmodel dat bepaalt welke eerdere woorden ertoe doen, heet aandacht (attention). Elk woord kijkt terug en geeft elk eerder woord een gewicht. Zo kan het model verbanden over lange afstand leggen.", "The part of a language model that decides which earlier words matter is called attention. Every word looks back and gives every earlier word a weight. That way the model can make connections over long distances."],
      maker: ["Afhankelijkheden over lange afstand waren het grote probleem van oudere netwerken die woord voor woord lazen (RNN’s). De transformer (2017) laat elk token in één stap naar alle eerdere tokens kijken. Het hoofdstuk Onder de motorkap van AI rekent aandacht uit.", "Long-distance dependencies were the big problem of older networks that read word by word (RNNs). The transformer (2017) lets every token look at all earlier tokens in one step. The chapter Under the hood of AI works out attention."]
    },
    {
      kop: ["Hoeveel woorden terug?", "How many words back?"],
      tekst: ["Het telmodel keek twee woorden terug: na eet een. Kijk je drie of vier woorden terug, dan wordt het slimmer, maar ook lastiger. Veel combinaties van vier woorden kwamen in de teksten nooit voor. Wat moet het model dan zeggen? Tellen loopt vast. Daarom gebruiken echte taalmodellen geen tellingen, maar een netwerk dat ook nooit geziene zinnen aankan.", "The counting model looked two words back: after eat a. If you look three or four words back, it gets smarter, but also harder. Many combinations of four words never occurred in the texts. What should the model say then? Counting gets stuck. That is why real language models do not use counts, but a network that can also handle sentences never seen."],
      bouwer: ["Een telmodel dat n woorden terugkijkt heet een n-gram-model. Met 50.000 woorden zijn er 50.000⁴ mogelijke rijtjes van vier: veel meer dan er ooit geschreven zijn.", "A counting model that looks n words back is called an n-gram model. With 50,000 words there are 50,000⁴ possible rows of four: far more than have ever been written."],
      maker: ["Neurale taalmodellen lossen die schaarste op doordat woorden met een vergelijkbare betekenis vergelijkbare vectoren krijgen. Wat het model leerde over de kat zat op, geldt dan deels ook voor de poes zat op, zonder die zin te hebben gezien.", "Neural language models solve this sparsity because words with a similar meaning get similar vectors. What the model learned about the cat sat on then partly also applies to the kitten sat on, without having seen that sentence."]
    },
    {
      kop: ["Meer dan zinnen afmaken", "More than finishing sentences"],
      tekst: ["Hoe kan iets dat alleen het volgende woord raadt, ook vertalen en vragen beantwoorden? Op internet staan ontelbare vragen met antwoorden, en teksten met hun vertaling. Wie goed wil raden wat er na een vraag komt, moet dus leren antwoorden. En wie goed wil raden wat er na In het Engels: komt, moet leren vertalen. Raden is hier dus een heel goede leermeester.", "How can something that only guesses the next word also translate and answer questions? The internet contains countless questions with answers, and texts with their translation. Whoever wants to guess well what comes after a question must therefore learn to answer. And whoever wants to guess well what comes after In French: must learn to translate. So guessing is a very good teacher here."],
      bouwer: ["Je kunt een taalmodel ook een taak laten zien met een paar voorbeelden in je vraag: drie zinnen met hun vertaling, en dan een vierde zonder. Het model maakt het patroon af.", "You can also show a language model a task with a few examples in your question: three sentences with their translation, and then a fourth without. The model completes the pattern."],
      maker: ["Dat heet leren in de context (few-shot): de gewichten veranderen niet, maar de voorbeelden in de invoer sturen de voorspelling. Dit vermogen verscheen vooral bij grote modellen en is een gevolg van gewoon volgende-token-voorspellen op heel veel tekst.", "That is called in-context learning (few-shot): the weights do not change, but the examples in the input steer the prediction. This ability appeared mainly in big models and is a result of plain next-token prediction on a lot of text."]
    }
  ],
  proef: {
    w: "words",
    kop: ["Proefje: een mini-taalmodel", "Try it: a mini language model"],
    tekst: ["Dit model las twaalf zinnen over Schakel en telde welk woord na welk woord komt. Kies een eerste woord en laat het verder schrijven.", "This model read twelve sentences about Schakel and counted which word comes after which. Choose a first word and let it write on."],
    opdracht: ["Laat het model een zin van minstens zes woorden schrijven.", "Let the model write a sentence of at least six words."]
  },
  vragen: [
    {
      q: ["Hoe schrijft een taalmodel een antwoord?", "How does a language model write an answer?"],
      opts: [
        ["Steeds één woord, het meest passende na wat er al staat", "One word at a time, the best fit after what is already there"],
        ["Het zoekt het antwoord op in een boek", "It looks the answer up in a book"],
        ["Het bedenkt de hele zin in één keer", "It thinks up the whole sentence at once"],
        ["Het schrijft eerst alle woorden door elkaar en sorteert ze daarna", "It writes all the words in a jumble and then sorts them"]
      ],
      a: 0,
      why: ["Woord voor woord, telkens op basis van alles wat ervoor staat.", "Word by word, each time based on everything before it."]
    },
    {
      q: ["Waarom kan een chatbot iets fouts zeker laten klinken?", "Why can a chatbot make something wrong sound sure?"],
      opts: [
        ["Hij kiest wat waarschijnlijk klinkt, niet wat waar is", "It picks what sounds likely, not what is true"],
        ["Hij liegt expres", "It lies on purpose"],
        ["Hij is kapot", "It is broken"],
        ["Hij kan woorden alleen kiezen als ze feiten beschrijven", "It can only choose words if they describe facts"]
      ],
      a: 0,
      why: ["Waarschijnlijk en waar zijn twee verschillende dingen.", "Likely and true are two different things."]
    },
    {
      q: ["Wat heeft een taalmodel nodig om te leren?", "What does a language model need to learn?"],
      opts: [
        ["Heel veel tekst", "A huge amount of text"],
        ["Een toetsenbord", "A keyboard"],
        ["Een EEPROM", "An EEPROM"],
        ["Alleen een lijst met antwoorden zonder voorbeeldzinnen", "Just a list of answers without example sentences"]
      ],
      a: 0,
      why: ["Uit die tekst telt en leert hij welke woorden bij elkaar passen.", "From that text it counts and learns which words go together."]
    }
  ],
  kern: [
    ["Een taalmodel kiest steeds het volgende woord.", "A language model keeps choosing the next word."],
    ["Wat waarschijnlijk is, heeft het geleerd uit heel veel tekst.", "What is likely, it learned from lots of text."],
    ["Klinkt goed is nog niet waar: een chatbot kan zeker klinken en toch fout zijn.", "Sounding right is not the same as being true: a chatbot can sound sure and still be wrong."]
  ]
});
