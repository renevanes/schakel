import { les } from '../../les.ts';

export default les({
  slug: "verhaal-ai-binnen-van-neuron-tot-transformer",
  titel: ["Van één neuron tot een taalmodel", "From one neuron to a language model"],
  doel: ["Ontdek in zes stappen hoe de binnenkant van AI in zeventig jaar groeide: van één rekenend neuron tot een taalmodel met miljarden getallen.", "Discover in six steps how the inside of AI grew in seventy years: from one calculating neuron to a language model with billions of numbers."],
  leer: ["De binnenkant van AI groeide in sprongen: één neuron, een manier om lagen te laten leren, snelle videokaarten, een slimme bouw voor tekst en heel veel voorbeelden. Elk nieuw model bouwt op die stappen voort.", "The inside of AI grew in leaps: one neuron, a way to let layers learn, fast graphics cards, a clever design for text and a great many examples. Every new model builds on those steps."],
  kaarten: [
    {
      kop: ["1958: één neuron", "1958: one neuron"],
      tekst: ["In 1958 bouwde de Amerikaan Frank Rosenblatt een machine die zelf leerde: de perceptron. Hij had één rij rekenende knopen, losjes nagemaakt naar zenuwcellen in je hersenen, en kon simpele vormen leren herkennen. Kranten schreven dat machines snel zouden denken. Maar één laag bleek veel te beperkt, en het werd een tijd stil. Het idee was goed, alleen was het vijftig jaar te vroeg.", "In 1958 the American Frank Rosenblatt built a machine that learned by itself: the perceptron. It had one row of calculating nodes, loosely modelled on nerve cells in your brain, and could learn to recognise simple shapes. Newspapers wrote that machines would soon think. But one layer turned out to be far too limited, and things went quiet for a while. The idea was good, only fifty years too early."],
      bouwer: ["De perceptron is een neuron met gewichten en een drempel. Hij kan alleen dingen leren die je met één rechte lijn kunt scheiden. Een ANDERS-poort (XOR) leert hij nooit, en dat liet een bekend boek in 1969 zien.", "The perceptron is a neuron with weights and a threshold. It can only learn things you can separate with one straight line. It never learns an XOR gate, and a well-known book showed that in 1969."],
      maker: ["Minsky en Papert lieten in een boek uit 1969 zien welke functies een enkele laag niet kan voorstellen. Met meer lagen kan het wel, maar niemand wist toen hoe je de verborgen lagen moest trainen.", "Minsky and Papert showed in a 1969 book which functions a single layer cannot represent. With more layers it is possible, but nobody knew back then how to train the hidden layers."]
    },
    {
      kop: ["1986: lagen leren", "1986: layers learn"],
      tekst: ["In 1986 lieten onderzoekers zien hoe een netwerk met meerdere lagen kan leren. Het idee: reken eerst uit hoe fout het antwoord is, en reken die fout dan laag voor laag terug naar het begin. Zo weet elk getal welke kant het op moet. Daarmee konden netwerken bijvoorbeeld handgeschreven cijfers op enveloppen lezen. Banken gebruikten het ook om bedragen op cheques te lezen.", "In 1986 researchers showed how a network with several layers can learn. The idea: first work out how wrong the answer is, then pass that error back layer by layer to the start. That way every number knows which way to move. With that, networks could for example read handwritten digits on envelopes. Banks also used it to read amounts on cheques."],
      bouwer: ["Dat terugrekenen heet backpropagation. Rumelhart, Hinton en Williams maakten het bekend. Yann LeCun gebruikte het rond 1989 voor een netwerk dat postcodes las.", "That passing back is called backpropagation. Rumelhart, Hinton and Williams made it well known. Yann LeCun used it around 1989 for a network that read postcodes."],
      maker: ["Backpropagation past de kettingregel uit de wiskunde toe: de afgeleide van het verlies naar elk gewicht volgt uit de afgeleiden van de lagen erna. Zo kost het uitrekenen van alle afgeleiden ongeveer evenveel werk als één keer vooruit rekenen.", "Backpropagation applies the chain rule from maths: the derivative of the loss with respect to each weight follows from the derivatives of the layers after it. That way computing all the derivatives costs about as much work as one forward pass."]
    },
    {
      kop: ["2012: snelle videokaarten", "2012: fast graphics cards"],
      tekst: ["Lang waren computers te traag voor grote netwerken. Toen bleek dat de chip in een videokaart, gemaakt om spellen te tekenen, ook heel snel kan rekenen voor een netwerk. In 2012 won een netwerk op twee videokaarten een grote wedstrijd in het herkennen van foto’s, met veel minder fouten dan de rest. Daarna ging het hard. Eén student had ze gewoon thuis op de slaapkamer staan.", "For a long time computers were too slow for big networks. Then it turned out that the chip in a graphics card, made to draw games, can also calculate very quickly for a network. In 2012 a network on two graphics cards won a big contest in recognising photos, with far fewer mistakes than the rest. After that, things moved fast. One student simply had them at home in a bedroom."],
      bouwer: ["Dat netwerk heette AlexNet en won de ImageNet-wedstrijd. Een videokaart (gpu) doet duizenden vermenigvuldigingen tegelijk, en precies dat heeft een neuraal netwerk nodig.", "That network was called AlexNet and won the ImageNet contest. A graphics card (gpu) does thousands of multiplications at once, and that is exactly what a neural network needs."],
      maker: ["AlexNet had acht lagen en ongeveer 60 miljoen parameters, met convolutielagen en ReLU als activatie. De foutmarge in de top 5 zakte van ongeveer 26 naar 15 procent.", "AlexNet had eight layers and about 60 million parameters, with convolution layers and ReLU as activation. The top-5 error dropped from about 26 to 15 percent."]
    },
    {
      kop: ["2017: aandacht", "2017: attention"],
      tekst: ["In 2017 bedachten onderzoekers van Google een nieuwe bouw voor netwerken die tekst lezen. Eerdere netwerken lazen een zin woord voor woord, en vergaten het begin als de zin lang was. In de nieuwe bouw kijkt elk woord tegelijk naar alle andere woorden en kiest het waar het op let. Dat werkt ook nog eens goed op heel veel videokaarten tegelijk.", "In 2017 researchers at Google came up with a new design for networks that read text. Earlier networks read a sentence word by word, and forgot the beginning when the sentence was long. In the new design every word looks at all the other words at once and chooses what to pay attention to. On top of that, it works well on very many graphics cards at once."],
      bouwer: ["Die bouw heet de transformer, uit het artikel Attention Is All You Need. Het mechanisme heet aandacht (attention). Omdat alle woorden tegelijk worden verwerkt, kun je het werk goed verdelen over veel chips.", "That design is called the transformer, from the paper Attention Is All You Need. The mechanism is called attention. Because all words are processed at once, the work can be spread well over many chips."],
      maker: ["Eerdere taalnetwerken werkten stap voor stap: ze gaven een geheugen door van woord naar woord, wat traag en slecht te verdelen is. Aandacht berekent voor alle paren van woorden tegelijk hoe sterk ze bij elkaar horen, met matrixvermenigvuldigingen.", "Earlier language networks worked step by step: they passed a memory from word to word, which is slow and hard to spread out. Attention computes for all pairs of words at once how strongly they belong together, with matrix multiplications."]
    },
    {
      kop: ["Daarna: groter en eerst nadenken", "After that: bigger and thinking first"],
      tekst: ["Daarna werden modellen steeds groter en kregen ze steeds meer tekst. Met elke stap konden ze meer: eerst zinnen afmaken, toen verhalen schrijven, vertalen en vragen beantwoorden. Eind 2022 kwam ChatGPT en ging iedereen chatten. Sinds 2024 zijn er modellen die eerst een tijd nadenken voor ze antwoorden, en daardoor beter rekenen en puzzelen.", "After that, models grew bigger and got more and more text. With every step they could do more: first finish sentences, then write stories, translate and answer questions. At the end of 2022 ChatGPT arrived and everybody started chatting. Since 2024 there are models that think for a while before answering, and so calculate and solve puzzles better."],
      bouwer: ["GPT-3 had in 2020 al 175 miljard parameters. Een chatbot is zo’n groot taalmodel dat daarna is bijgeschaafd om behulpzaam te antwoorden. Een denkmodel schrijft eerst een gedachtegang op een soort kladblok.", "GPT-3 already had 175 billion parameters in 2020. A chatbot is such a large language model that was then polished to give helpful answers. A reasoning model first writes a chain of thought on a kind of scratchpad."],
      maker: ["Schaalwetten lieten zien dat het verlies voorspelbaar daalt met meer parameters, meer data en meer rekenwerk. Denkmodellen voegen daar rekenwerk tijdens het antwoorden aan toe, getraind met versterkend leren op opgaven die je kunt nakijken.", "Scaling laws showed that the loss drops predictably with more parameters, more data and more compute. Reasoning models add compute while answering, trained with reinforcement learning on problems that can be checked."]
    }
  ],
  proef: {
    w: "pv-ai-binnen-tijd",
    kop: ["Zet de stappen op volgorde", "Put the steps in order"],
    tekst: ["Zes stappen uit de geschiedenis van de binnenkant van AI. Zet ze van oud naar nieuw.", "Six steps from the history of the inside of AI. Put them from old to new."],
    opdracht: ["Zet alle zes op de goede plek.", "Put all six in the right place."]
  },
  vragen: [
    {
      q: ["Wat kon de perceptron uit 1958 niet?", "What could the 1958 perceptron not do?"],
      opts: [
        ["Groepen scheiden die niet met één lijn kunnen", "Separate groups that one line cannot split"],
        ["Leren van voorbeelden met een goed antwoord", "Learn from examples with a right answer"],
        ["Na een fout zijn eigen getallen bijstellen", "Adjust its own numbers after a mistake"],
        ["Rekenen met getallen uit een plaatje", "Calculate with numbers from a picture"]
      ],
      a: 0,
      why: ["Met één laag kun je alleen een rechte scheidslijn leren. Voor lastiger patronen zijn meer lagen nodig.", "With one layer you can only learn a straight dividing line. Harder patterns need more layers."]
    },
    {
      q: ["Waarom hielpen videokaarten zo veel?", "Why did graphics cards help so much?"],
      opts: [
        ["Ze doen heel veel vermenigvuldigingen tegelijk", "They do very many multiplications at once"],
        ["Ze hebben meer opslag dan een harde schijf", "They have more storage than a hard disk"],
        ["Ze kunnen zelf foto’s maken", "They can take photos themselves"],
        ["Ze zijn verbonden met internet", "They are connected to the internet"]
      ],
      a: 0,
      why: ["Een netwerk is vooral heel veel vermenigvuldigen en optellen. Een videokaart doet duizenden van die sommen tegelijk.", "A network is mostly a great deal of multiplying and adding. A graphics card does thousands of those sums at once."]
    },
    {
      q: ["Wat was nieuw aan de bouw uit 2017?", "What was new about the 2017 design?"],
      opts: [
        ["Elk woord kijkt naar alle andere woorden", "Every word looks at all the other words"],
        ["Het netwerk had maar één laag", "The network had only one layer"],
        ["Het las alleen handgeschreven cijfers", "It only read handwritten digits"],
        ["Het werkte zonder getallen", "It worked without numbers"]
      ],
      a: 0,
      why: ["Met aandacht kiest elk woord op welke andere woorden het let. Dat is de kern van de transformer.", "With attention each word chooses which other words to pay attention to. That is the heart of the transformer."]
    }
  ],
  kern: [
    ["De perceptron uit 1958 had één laag en kon daardoor maar weinig leren.", "The 1958 perceptron had one layer and so could learn only a little."],
    ["Met terugrekenen leerden netwerken met meer lagen, en videokaarten maakten ze snel genoeg.", "With backpropagation networks with more layers learned, and graphics cards made them fast enough."],
    ["Sinds 2017 laat aandacht elk woord naar alle andere kijken; daarop bouwen alle grote taalmodellen.", "Since 2017 attention lets every word look at all the others; all large language models build on that."]
  ]
});
