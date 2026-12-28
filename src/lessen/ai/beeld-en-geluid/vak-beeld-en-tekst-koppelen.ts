import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-beeld-en-tekst-koppelen",
  titel: ["Beeld en tekst koppelen", "Linking picture and text"],
  doel: ["Reken uit hoe goed een plaatje en een zin bij elkaar passen, en zie hoe een model dat leert van miljoenen paren.", "Calculate how well a picture and a sentence fit together, and see how a model learns that from millions of pairs."],
  leer: ["Twee netwerken zetten een plaatje en een zin op dezelfde soort rij getallen. Wat bij elkaar hoort, wijst dezelfde kant op; dat leren ze door echte paren te vergelijken met verkeerde.", "Two networks put a picture and a sentence on the same kind of row of numbers. What belongs together points in the same direction; they learn that by comparing real pairs with wrong ones."],
  kaarten: [
    {
      kop: ["Twee netwerken, één ruimte", "Two networks, one space"],
      tekst: ["Een beeldnetwerk maakt van een foto een rij van 512 getallen. Een tekstnetwerk maakt van een zin ook een rij van 512 getallen. Als het goed geleerd is, wijzen de foto van een hond en de zin ‘een hond in het gras’ ongeveer dezelfde kant op. Een foto van een fiets wijst een andere kant op. Zo kun je een foto met een zin vergelijken, alsof ze dezelfde taal spreken.", "An image network turns a photo into a row of 512 numbers. A text network turns a sentence into a row of 512 numbers too. If it has learned well, the photo of a dog and the sentence ‘a dog in the grass’ point roughly the same way. A photo of a bicycle points another way. That way you can compare a photo with a sentence, as if they spoke the same language."],
      bouwer: ["Zo’n gedeelde ruimte heet een gezamenlijke embeddingruimte. Het bekendste model is CLIP uit 2021. Plaatjes en zinnen zijn daarin dezelfde soort ding geworden: je kunt ze met elkaar vergelijken.", "Such a shared space is called a joint embedding space. The best-known model is CLIP from 2021. Pictures and sentences have become the same kind of thing in it: you can compare them with each other."],
      maker: ["Het beeldnetwerk is een ResNet of vision transformer, het tekstnetwerk een kleine transformer. Elk krijgt een laatste lineaire laag naar dezelfde maat, en de uitkomst wordt op lengte 1 gezet.", "The image network is a ResNet or vision transformer, the text network a small transformer. Each gets a final linear layer to the same size, and the result is normalised to length 1."]
    },
    {
      kop: ["Vergelijken met een hoek", "Comparing with an angle"],
      tekst: ["Hoe goed passen ze? Zie elke rij getallen als een pijl en kijk naar de hoek ertussen. Je rekent dat uit door getal met getal te vermenigvuldigen, op te tellen en te delen door de lengtes van de pijlen. Dezelfde kant op geeft 1, haaks geeft 0. Met kleine rijen van drie getallen: de hond-foto en ‘een hond in het gras’ scoren 0,99, de hond-foto en ‘een rode fiets’ maar 0,51. De lengte van de rijen telt door dat delen niet mee, alleen de richting. Zo is een langere zin niet vanzelf in het voordeel.", "How well do they fit? See each row of numbers as an arrow and look at the angle between them. You calculate that by multiplying number by number, adding up and dividing by the lengths of the arrows. The same direction gives 1, at right angles gives 0. With small rows of three numbers: the dog photo and ‘a dog in the grass’ score 0.99, the dog photo and ‘a red bicycle’ only 0.51. Because of that dividing the length of the rows does not count, only the direction. So a longer sentence has no built-in advantage."],
      bouwer: ["Dit is de cosinusgelijkenis: het inwendig product gedeeld door de lengtes. Omdat de rijen al lengte 1 hebben, is het gewoon het inwendig product. De lengte zegt dan niets meer, alleen de richting telt.", "This is cosine similarity: the dot product divided by the lengths. Because the rows already have length 1, it is just the dot product. The length then says nothing any more, only the direction counts."],
      maker: ["Bij miljoenen plaatjes zoek je snel met een index voor naaste buren in plaats van alles te vergelijken. Dezelfde rijen gebruikt men om dubbele plaatjes te vinden of een dataset te filteren op hoe goed tekst en beeld passen.", "With millions of pictures you search quickly with a nearest-neighbour index instead of comparing everything. The same rows are used to find duplicate pictures or to filter a dataset on how well text and picture fit."]
    },
    {
      kop: ["Leren van echte en verkeerde paren", "Learning from real and wrong pairs"],
      tekst: ["Neem een stapel van een paar duizend foto’s met hun onderschrift van het internet. Maak een tabel: elke foto tegen elke zin. Op de diagonaal staan de echte paren, daarbuiten de verkeerde. Het model leert de diagonaal hoog te maken en de rest laag. Zo leerde CLIP van 400 miljoen paren. Niemand hoefde er labels bij te zetten: de onderschriften stonden er al.", "Take a pile of a few thousand photos with their captions from the internet. Make a table: every photo against every sentence. On the diagonal are the real pairs, outside it the wrong ones. The model learns to make the diagonal high and the rest low. That is how CLIP learned from 400 million pairs. Nobody had to add labels: the captions were already there."],
      bouwer: ["Dit heet contrastief leren: je leert door te vergelijken met tegenvoorbeelden. Hoe groter de stapel, hoe meer verkeerde paren per echt paar, en hoe fijner de verschillen die het model leert. CLIP gebruikte stapels van 32 768.", "This is called contrastive learning: you learn by comparing with counterexamples. The bigger the pile, the more wrong pairs per real pair, and the finer the differences the model learns. CLIP used piles of 32,768."],
      maker: ["Het verlies is een kruisentropie per rij (welke zin hoort bij deze foto?) en per kolom (welke foto hoort bij deze zin?), gemiddeld. Een variant met een sigmoïde per vakje (SigLIP) heeft geen hele rij nodig en werkt met kleinere stapels.", "The loss is a cross-entropy per row (which sentence belongs to this photo?) and per column (which photo belongs to this sentence?), averaged. A variant with a sigmoid per cell (SigLIP) does not need a whole row and works with smaller piles."]
    },
    {
      kop: ["Scherper kiezen", "Choosing more sharply"],
      tekst: ["Scores als 0,99 en 0,51 liggen dicht bij elkaar: het verschil is maar 0,48. Daarom deelt het model ze eerst door een klein getal, de temperatuur, bijvoorbeeld 0,07. Dan worden het 14,1 en 7,3, en is het verschil bijna 7 punten. In softmax telt elk punt extra ongeveer 2,7 keer zo zwaar. Bijna 7 punten is dan ruim 900 keer zo zwaar. ‘Een hond in het gras’ krijgt daardoor 99,9 % en de fiets bijna niets. Een kleine voorsprong wordt zo een duidelijke keuze, en daar kan het model van leren.", "Scores like 0.99 and 0.51 are close together: the difference is only 0.48. That is why the model first divides them by a small number, the temperature, for example 0.07. Then they become 14.1 and 7.3, and the difference is almost 7 points. In softmax every extra point counts about 2.7 times as heavily. Almost 7 points is then over 900 times as heavy. So ‘a dog in the grass’ gets 99.9 % and the bicycle almost nothing. A small lead becomes a clear choice that way, and the model can learn from that."],
      bouwer: ["De temperatuur wordt meegeleerd. Te hoog en het model blijft vaag, te laag en het wordt overmoedig en leert slecht. Bij CLIP kwam hij uit op ongeveer 0,01.", "The temperature is learned too. Too high and the model stays vague, too low and it becomes overconfident and learns badly. In CLIP it ended up at about 0.01."],
      maker: ["Men leert log(1 ÷ τ) en begrenst die op log 100, om instabiliteit te voorkomen. Dezelfde rol speelt de temperatuur bij het kiezen van woorden in een taalmodel, alleen daar kiest de gebruiker hem.", "People learn log(1 ÷ τ) and cap it at log 100, to prevent instability. The temperature plays the same role when choosing words in a language model, only there the user chooses it."]
    },
    {
      kop: ["Herkennen zonder extra oefening", "Recognising without extra practice"],
      tekst: ["Wil je weten of een foto een hond, kat of paard is, dan maak je drie zinnen: ‘een foto van een hond’, ‘een foto van een kat’, ‘een foto van een paard’. Je kiest de zin met de hoogste score. Het model heeft nooit voor deze taak geoefend, maar doet het toch goed. Wil je er morgen een schaap bij, dan schrijf je gewoon een vierde zin. Er hoeft niets opnieuw getraind te worden.", "If you want to know whether a photo is a dog, cat or horse, you make three sentences: ‘a photo of a dog’, ‘a photo of a cat’, ‘a photo of a horse’. You choose the sentence with the highest score. The model never practised for this task, but still does it well. If you want to add a sheep tomorrow, you simply write a fourth sentence. Nothing has to be trained again."],
      bouwer: ["Dit heet zero-shot herkennen. CLIP haalde zo op een bekende test met 1000 soorten ongeveer evenveel goed als een netwerk dat er speciaal voor was getraind, zonder één voorbeeld van die test te zien.", "This is called zero-shot recognition. CLIP scored about as well this way on a well-known test with 1000 classes as a network trained specially for it, without seeing a single example of that test."],
      maker: ["De woordkeus telt: ‘een foto van een {klasse}’ werkt beter dan alleen ‘{klasse}’, en het gemiddelde over tientallen zinnen werkt nog beter. Dit heet prompt-ensembling.", "The wording matters: ‘a photo of a {class}’ works better than just ‘{class}’, and the average over dozens of sentences works even better. This is called prompt ensembling."]
    },
    {
      kop: ["Gebruik en grenzen", "Uses and limits"],
      tekst: ["Zulke modellen zoeken foto’s op een omschrijving, sturen beeldmakers, filteren plaatjes en geven taalmodellen ogen. Maar ze zien een plaatje als een zak begrippen: ‘een paard op een astronaut’ en ‘een astronaut op een paard’ lijken bijna hetzelfde. Tellen en links of rechts gaan vaak mis. Controleer dus altijd iets waarbij de volgorde of het aantal ertoe doet.", "Such models search photos by a description, steer image makers, filter pictures and give language models eyes. But they see a picture as a bag of concepts: ‘a horse on an astronaut’ and ‘an astronaut on a horse’ seem almost the same. Counting and left or right often go wrong. So always check anything where the order or the number matters."],
      bouwer: ["Ze erven ook de vooroordelen van internetonderschriften: wie op foto’s vaak bij een beroep staat, wordt daarmee verbonden. Wie zo’n model inzet om mensen te beoordelen, moet dat eerst meten.", "They also inherit the biases of internet captions: whoever is often shown with a profession in photos becomes linked to it. Whoever uses such a model to judge people must measure that first."],
      maker: ["Het contrastieve doel beloont alleen wat nodig is om de juiste zin uit de stapel te kiezen. Woordvolgorde is zelden nodig, dus leert het model die nauwelijks. Moeilijke tegenvoorbeelden, zoals dezelfde woorden in een andere volgorde, helpen.", "The contrastive objective only rewards what is needed to pick the right sentence from the pile. Word order is rarely needed, so the model hardly learns it. Hard counterexamples, such as the same words in a different order, help."]
    },
    {
      kop: ["Reken mee: hoeveel paren?", "Work it out: how many pairs?"],
      tekst: ["In een stapel van 4 foto’s met 4 onderschriften zijn er 4 × 4 = 16 paren. Er zijn 4 goede paren, en 12 verkeerde. Het model leert de goede paren dichter bij elkaar te zetten en de verkeerde verder uit elkaar. Bekende modellen oefenden met stapels van 32.768. Dan zijn er per stap ruim een miljard paren om te vergelijken, waarvan maar 32.768 goed.", "In a stack of 4 photos with 4 captions there are 4 × 4 = 16 pairs. There are 4 right pairs, and 12 wrong ones. The model learns to put the right pairs closer together and the wrong ones further apart. Well-known models practised with stacks of 32,768. Then there are over a billion pairs to compare per step, of which only 32,768 are right."],
      bouwer: ["Een stapel van n geeft een tabel van n × n scores; de goede paren staan op de diagonaal. Elke foto moet zijn eigen onderschrift kiezen uit n, en elk onderschrift zijn eigen foto. Hoe groter de stapel, hoe meer lastige verkeerde paren, en hoe beter het model leert.", "A stack of n gives a table of n × n scores; the right pairs are on the diagonal. Each photo has to choose its own caption out of n, and each caption its own photo. The larger the stack, the more tricky wrong pairs, and the better the model learns."],
      maker: ["Het contrastieve verlies is een symmetrische kruisentropie over de rijen en kolommen van de n × n similariteitsmatrix. CLIP gebruikte n = 32.768, dus ongeveer 1,07 × 10⁹ logits per stap. Grote batches leveren meer harde negatieven, maar vragen veel geheugen en communicatie.", "The contrastive loss is a symmetric cross-entropy over the rows and columns of the n × n similarity matrix. CLIP used n = 32,768, so about 1.07 × 10⁹ logits per step. Large batches provide more hard negatives, but need a lot of memory and communication."]
    }
  ],
  proef: {
    w: "diepKoppel",
    kop: ["Proefje: koppel beeld en zin", "Try it: link picture and sentence"],
    tekst: ["Drie plaatjes en drie zinnen, elk als rij getallen. Tik per plaatje de zin aan die erbij hoort en zie de score.", "Three pictures and three sentences, each as a row of numbers. Tap for each picture the sentence that belongs to it and see the score."],
    opdracht: ["Koppel elk plaatje aan de zin met de hoogste score.", "Link every picture to the sentence with the highest score."]
  },
  vragen: [
    {
      q: ["Twee rijen van lengte 1 wijzen precies dezelfde kant op. Wat is hun score?", "Two rows of length 1 point in exactly the same direction. What is their score?"],
      opts: [
        ["1", "1"],
        ["0", "0"],
        ["−1", "−1"],
        ["512", "512"]
      ],
      a: 0,
      why: ["Dezelfde richting geeft cosinus 1. Haaks geeft 0, tegengesteld −1.", "The same direction gives cosine 1. At right angles gives 0, opposite −1."]
    },
    {
      q: ["Wat staat er op de diagonaal van de tabel waarmee het model leert?", "What is on the diagonal of the table the model learns with?"],
      opts: [
        ["De echte paren van foto en onderschrift", "The real pairs of photo and caption"],
        ["De foto’s met de meeste pixels erin", "The photos with the most pixels in them"],
        ["De zinnen die geen plaatje hebben", "The sentences that have no picture"],
        ["De verkeerde paren uit de stapel", "The wrong pairs from the pile"]
      ],
      a: 0,
      why: ["Op de diagonaal staat elke foto tegenover zijn eigen onderschrift. Die moeten hoog scoren, de rest laag.", "On the diagonal every photo is opposite its own caption. They must score high, the rest low."]
    },
    {
      q: ["Waarom halen ‘een paard op een astronaut’ en ‘een astronaut op een paard’ bijna dezelfde score?", "Why do ‘a horse on an astronaut’ and ‘an astronaut on a horse’ get almost the same score?"],
      opts: [
        ["Het let op de begrippen, niet op de volgorde", "It looks at the concepts, not at the order"],
        ["Paarden en astronauten zijn even groot", "Horses and astronauts are the same size"],
        ["De temperatuur is te laag", "The temperature is too low"],
        ["Zinnen met ‘op’ worden overgeslagen", "Sentences with ‘on’ are skipped"]
      ],
      a: 0,
      why: ["Het leerdoel vraagt zelden om woordvolgorde, dus het model leert vooral een zak begrippen.", "The learning objective rarely asks for word order, so the model mainly learns a bag of concepts."]
    },
    {
      q: ["Zet zero-shot herkennen in de goede volgorde.", "Put zero-shot recognition in the right order."],
      opts: [
        ["Maak per soort een zin, zoals ‘een foto van een kat’", "Make a sentence per class, such as ‘a photo of a cat’"],
        ["Zet alle zinnen en de foto om in rijen getallen", "Turn all sentences and the photo into rows of numbers"],
        ["Reken de score van de foto met elke zin uit", "Calculate the score of the photo with every sentence"],
        ["Kies de soort met de hoogste score", "Choose the class with the highest score"]
      ],
      why: ["Eerst de zinnen maken, dan alles omzetten, dan vergelijken en de beste kiezen.", "First make the sentences, then convert everything, then compare and choose the best."],
      kind: "order"
    }
  ],
  kern: [
    ["Plaatjes en zinnen worden rijen getallen in één ruimte, vergeleken met een hoek.", "Pictures and sentences become rows of numbers in one space, compared with an angle."],
    ["Het model leert echte paren hoog en verkeerde paren laag te scoren.", "The model learns to score real pairs high and wrong pairs low."],
    ["Zo herkent het dingen zonder extra oefening, maar woordvolgorde mist het vaak.", "That way it recognises things without extra practice, but it often misses word order."]
  ]
});
