import { les } from '../../les';

export default les({
  slug: "ai-verhaal-overal",
  titel: ["AI is overal om je heen", "AI is all around you"],
  doel: ["Ontdek waar je AI elke dag tegenkomt, en wat al die apparaten gemeen hebben: ze raden.", "Discover where you meet AI every day, and what all those devices have in common: they guess."],
  leer: ["AI geeft bij iets nieuws het antwoord dat het meest waarschijnlijk is, op grond van heel veel voorbeelden. Daaronder zit gewoon rekenen.", "AI gives the most likely answer for something new, based on a great many examples. Underneath it is just calculation."],
  kaarten: [
    {
      kop: ["Je gebruikt het elke dag", "You use it every day"],
      tekst: ["Je telefoon gaat open als hij je gezicht ziet. Onder een filmpje staan vanzelf ondertitels. Na een filmpje staat het volgende al klaar. Een vertaalapp maakt van jouw zin een Engelse. En een chatbot schrijft een antwoord. In al die dingen zit AI.", "Your phone unlocks when it sees your face. Subtitles appear under a video by themselves. After a video, the next one is already waiting. A translation app turns your sentence into another language. And a chatbot writes an answer. All of those things contain AI."],
      bouwer: ["Gezichtsherkenning op je telefoon, automatische ondertitels (spraakherkenning), aanbevelingen voor de volgende video, een vertaalapp en een chatbot (een taalmodel) gebruiken allemaal AI: kunstmatige intelligentie.", "Face recognition on your phone, automatic subtitles (speech recognition), recommendations for the next video, a translation app and a chatbot (a language model) all use AI: artificial intelligence."],
      maker: ["Al deze toepassingen gebruiken neurale netwerken: beeldherkenning voor gezichten, spraakherkenning die geluid omzet in tokens, aanbevelingssystemen die voorspellen waar je op klikt, en transformers voor vertalen en chatten.", "All these applications use neural networks: image recognition for faces, speech recognition that turns sound into tokens, recommender systems that predict what you will click, and transformers for translating and chatting."]
    },
    {
      kop: ["Ze raden allemaal", "They all guess"],
      tekst: ["Wat hebben ze gemeen? Ze krijgen iets nieuws: een gezicht, een geluid, een zin. En ze raden het antwoord dat het best past. Dat kunnen ze omdat ze eerst heel veel voorbeelden hebben gezien. Een gok is goed vaak, maar niet altijd.", "What do they have in common? They get something new: a face, a sound, a sentence. And they guess the answer that fits best. They can do that because they first saw a great many examples. A guess is often right, but not always."],
      bouwer: ["Een AI-model krijgt nieuwe invoer en voorspelt het meest waarschijnlijke antwoord. Dat leerde het van trainingsdata: heel veel voorbeelden met het goede antwoord. Een voorspelling is een kans, geen zekerheid.", "An AI model gets new input and predicts the most likely answer. It learned that from training data: a great many examples with the right answer. A prediction is a probability, not a certainty."],
      maker: ["Elk van deze modellen schat een kansverdeling: P(antwoord | invoer). Het kiest het antwoord met de hoogste kans of trekt er een uit. De kansen komen uit training op voorbeelden, dus fouten zijn altijd mogelijk.", "Each of these models estimates a probability distribution: P(answer | input). It picks the answer with the highest probability or samples one. The probabilities come from training on examples, so mistakes are always possible."]
    },
    {
      kop: ["Geen tovenarij", "No magic"],
      tekst: ["Achter elke AI zit gewoon rekenen. Getallen keer gewichten, alles bij elkaar opgeteld, miljarden keren per seconde, op dezelfde soort chips als in elke computer. Dat rekenen kan raden, en daarom gaat het soms ook mis.", "Behind every AI is just calculation. Numbers times weights, all added up, billions of times per second, on the same kind of chips as in any computer. That calculation can guess, and that is why it sometimes goes wrong."],
      bouwer: ["Een neuraal netwerk rekent met gewichten: invoer keer gewicht, opgeteld, en dan een drempel. Dat gebeurt miljarden keren per seconde op een processor of videokaart (GPU). Het netwerk zelf begrijpt niets: het rekent alleen.", "A neural network calculates with weights: input times weight, added up, then a threshold. That happens billions of times per second on a processor or graphics card (GPU). The network itself understands nothing: it only calculates."],
      maker: ["Een neuraal netwerk is een reeks matrixvermenigvuldigingen met een niet-lineaire functie ertussen. Een groot taalmodel doet per token honderden miljarden bewerkingen, verdeeld over duizenden rekenkernen.", "A neural network is a series of matrix multiplications with a non-linear function in between. A large language model does hundreds of billions of operations per token, spread over thousands of compute cores."]
    },
    {
      kop: ["Een voorbeeld: je telefoon ontgrendelen", "An example: unlocking your phone"],
      tekst: ["Als je je telefoon instelt, kijkt hij een paar keer naar je gezicht. Hij bewaart geen foto, maar een rij getallen die beschrijft hoe jouw gezicht eruitziet: de afstand tussen je ogen, de vorm van je kin en nog veel meer. Kijk je later naar je telefoon, dan maakt hij weer zo’n rij getallen en vergelijkt die. Lijken ze genoeg op elkaar, dan gaat hij open.", "When you set up your phone, it looks at your face a few times. It does not keep a photo, but a row of numbers that describes what your face looks like: the distance between your eyes, the shape of your chin and much more. When you look at your phone later, it makes such a row of numbers again and compares them. If they are alike enough, it unlocks."],
      bouwer: ["Gezichtsherkenning maakt van een foto een rij kenmerken: een embedding van een paar honderd getallen. Bij het ontgrendelen vergelijkt de telefoon de nieuwe rij met de bewaarde rij. Onder een drempelafstand gaat hij open. De berekening gebeurt op de telefoon zelf.", "Face recognition turns a photo into a row of features: an embedding of a few hundred numbers. When unlocking, the phone compares the new row with the stored row. Below a threshold distance it unlocks. The calculation happens on the phone itself."],
      maker: ["Een netwerk is getraind om foto’s van dezelfde persoon dicht bij elkaar te zetten en van verschillende personen ver uit elkaar. De drempel is een afweging tussen twee fouten: een vreemde die erin komt en jijzelf die er niet in komt. Telefoons meten ook diepte, zodat een foto van je gezicht niet werkt.", "A network is trained to place photos of the same person close together and of different people far apart. The threshold is a trade-off between two mistakes: a stranger getting in and you yourself not getting in. Phones also measure depth, so a photo of your face does not work."]
    },
    {
      kop: ["Raden is niet weten", "Guessing is not knowing"],
      tekst: ["Omdat AI raadt, gaat het soms mis. De ondertitels schrijven een verkeerd woord, of de vertaalapp kiest een woord dat net niet past. Bij een filmpje maakt dat weinig uit. Bij een medicijn, een vonnis of een sollicitatie wel. Hoe groter de gevolgen van een fout, hoe belangrijker het is dat een mens het antwoord nakijkt.", "Because AI guesses, it sometimes goes wrong. The subtitles write a wrong word, or the translation app picks a word that does not quite fit. With a video that hardly matters. With a medicine, a court ruling or a job application it does. The bigger the consequences of a mistake, the more important it is that a person checks the answer."],
      bouwer: ["Elke AI maakt fouten. Hoe vaak, meet je met een toets op voorbeelden die hij niet kende. Een score van 95 procent betekent: 1 op de 20 keer fout. Of dat genoeg is, hangt af van wat er gebeurt bij een fout.", "Every AI makes mistakes. How often, you measure with a test on examples it did not know. A score of 95 percent means: wrong 1 in 20 times. Whether that is enough depends on what happens after a mistake."],
      maker: ["Een foutpercentage zegt niet alles: het telt ook welke fouten. Bij een ziektetest is een gemiste zieke erger dan een vals alarm. Makers kiezen daarom een drempel per toepassing en meten fouten per groep mensen, omdat een gemiddelde verschillen kan verbergen.", "An error rate does not say everything: which mistakes also counts. In a disease test a missed patient is worse than a false alarm. Makers therefore choose a threshold per application and measure mistakes per group of people, because an average can hide differences."]
    }
  ],
  proef: {
    w: "raden",
    kop: ["Wat raadt het?", "What does it guess?"],
    tekst: ["Kies bij elk apparaat wat het steeds moet raden.", "For each device, choose what it keeps having to guess."],
    opdracht: ["Koppel alle vier de apparaten aan wat ze raden.", "Match all four devices to what they guess."]
  },
  vragen: [
    {
      q: ["Wat hebben gezichtsherkenning, ondertitels en een chatbot gemeen?", "What do face recognition, subtitles and a chatbot have in common?"],
      opts: [
        ["Ze raden het antwoord dat het best past", "They guess the answer that fits best"],
        ["Ze volgen een lijstje regels dat een mens schreef", "They follow a list of rules a person wrote"],
        ["Ze zijn nooit fout", "They are never wrong"],
        ["Ze werken zonder stroom", "They work without electricity"]
      ],
      a: 0,
      why: ["Ze kregen veel voorbeelden en raden nu bij iets nieuws.", "They got many examples and now guess for something new."]
    },
    {
      q: ["Waar komt de kennis van een AI vandaan?", "Where does the knowledge of an AI come from?"],
      opts: [
        ["Uit heel veel voorbeelden", "From a great many examples"],
        ["Uit een woordenboek in de chip", "From a dictionary inside the chip"],
        ["Het weet het vanzelf", "It knows it by itself"],
        ["Uit de vragen die jij net stelde", "From the questions you just asked"]
      ],
      a: 0,
      why: ["Een model leert patronen uit voorbeelden. Zonder voorbeelden kan het niets raden.", "A model learns patterns from examples. Without examples it cannot guess anything."]
    },
    {
      q: ["Wat zit er onder een AI?", "What is underneath an AI?"],
      opts: [
        ["Rekenen: getallen keer gewichten, opgeteld", "Calculation: numbers times weights, added up"],
        ["Een klein mensje dat meedenkt", "A tiny person thinking along"],
        ["Een slim brein dat echt snapt wat je zegt", "A clever brain that truly understands what you say"],
        ["Een grote lijst met alle vragen en antwoorden", "A big list of every question and its answer"]
      ],
      a: 0,
      why: ["Het is rekenen, heel veel en heel snel. Daarom kan het ook fouten maken.", "It is calculation, a lot of it and very fast. That is why it can also make mistakes."]
    }
  ],
  kern: [
    ["Je gebruikt AI elke dag: gezichtsherkenning, ondertitels, vertalen.", "You use AI every day: face recognition, subtitles, translation."],
    ["AI geeft bij iets nieuws het antwoord dat het meest waarschijnlijk is, op grond van heel veel voorbeelden.", "For something new, AI gives the most likely answer, based on lots of examples."],
    ["Daaronder zit gewoon rekenen, en omdat AI raadt, gaat het soms mis.", "Underneath is plain arithmetic, and because AI guesses, it sometimes goes wrong."]
  ]
});
