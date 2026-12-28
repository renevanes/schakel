import { les } from '../../les.ts';

export default les({
  slug: "ai-verhaal-overal",
  titel: ["AI is overal om je heen", "AI is all around you"],
  doel: ["Ontdek waar je AI elke dag tegenkomt, en wat al die apparaten gemeen hebben: ze raden.", "Discover where you meet AI every day, and what all those devices have in common: they guess."],
  leer: ["AI geeft bij iets nieuws het antwoord dat het meest waarschijnlijk is, op grond van heel veel voorbeelden. Daaronder zit gewoon rekenen.", "AI gives the most likely answer for something new, based on a great many examples. Underneath it is just calculation."],
  kaarten: [
    {
      kop: ["Je gebruikt het elke dag", "You use it every day"],
      tekst: ["Je telefoon gaat open als hij je gezicht ziet. Onder een filmpje staan vanzelf ondertitels. Na een filmpje staat het volgende al klaar. Een vertaalapp maakt van jouw zin een Engelse. En een chatbot schrijft een antwoord. In al die dingen zit AI. Tel het eens op een gewone dag: van de wekker die de files bekijkt tot de foto die ’s avonds vanzelf op naam gesorteerd staat. De meeste mensen komen aan meer dan tien keer.", "Your phone unlocks when it sees your face. Subtitles appear under a video by themselves. After a video, the next one is already waiting. A translation app turns your sentence into another language. And a chatbot writes an answer. All of those things contain AI. Count it on an ordinary day: from the alarm that checks the traffic to the photo that is sorted by name by itself in the evening. Most people get to more than ten times."],
      bouwer: ["Gezichtsherkenning op je telefoon, automatische ondertitels (spraakherkenning), aanbevelingen voor de volgende video, een vertaalapp en een chatbot (een taalmodel) gebruiken allemaal AI: kunstmatige intelligentie.", "Face recognition on your phone, automatic subtitles (speech recognition), recommendations for the next video, a translation app and a chatbot (a language model) all use AI: artificial intelligence."],
      maker: ["Al deze toepassingen gebruiken neurale netwerken: beeldherkenning voor gezichten, spraakherkenning die geluid omzet in tokens, aanbevelingssystemen die voorspellen waar je op klikt, en transformers voor vertalen en chatten.", "All these applications use neural networks: image recognition for faces, speech recognition that turns sound into tokens, recommender systems that predict what you will click, and transformers for translating and chatting."]
    },
    {
      kop: ["Ze raden allemaal", "They all guess"],
      tekst: ["Wat hebben ze gemeen? Ze krijgen iets nieuws: een gezicht, een geluid, een zin. En ze raden het antwoord dat het best past. Dat kunnen ze omdat ze eerst heel veel voorbeelden hebben gezien. Een gok is vaak goed, maar niet altijd. Jij doet het zelf ook: hoor je een halve zin aan de telefoon, dan vul je de rest in. Het verschil is dat jij weet dat je gokt, en het vaak ook zegt.", "What do they have in common? They get something new: a face, a sound, a sentence. And they guess the answer that fits best. They can do that because they first saw a great many examples. A guess is often right, but not always. You do it yourself too: if you hear half a sentence on the phone, you fill in the rest. The difference is that you know you are guessing, and often say so."],
      bouwer: ["Een AI-model krijgt nieuwe invoer en voorspelt het meest waarschijnlijke antwoord. Dat leerde het van trainingsdata: heel veel voorbeelden met het goede antwoord. Een voorspelling is een kans, geen zekerheid.", "An AI model gets new input and predicts the most likely answer. It learned that from training data: a great many examples with the right answer. A prediction is a probability, not a certainty."],
      maker: ["Elk van deze modellen schat een kansverdeling: P(antwoord | invoer). Het kiest het antwoord met de hoogste kans of trekt er een uit. De kansen komen uit training op voorbeelden, dus fouten zijn altijd mogelijk.", "Each of these models estimates a probability distribution: P(answer | input). It picks the answer with the highest probability or samples one. The probabilities come from training on examples, so mistakes are always possible."]
    },
    {
      kop: ["Geen tovenarij", "No magic"],
      tekst: ["Achter elke AI zit gewoon rekenen. Getallen keer gewichten, alles bij elkaar opgeteld, miljarden keren per seconde, op dezelfde soort chips als in elke computer. Dat rekenen kan raden, en daarom gaat het soms ook mis. Eén zo’n sommetje kun je op een servetje uitrekenen, en dat gaan we ook doen. Wie dat eenmaal gezien heeft, vindt AI niet minder bijzonder, maar wel een stuk minder geheimzinnig.", "Behind every AI is just calculation. Numbers times weights, all added up, billions of times per second, on the same kind of chips as in any computer. That calculation can guess, and that is why it sometimes goes wrong. One such sum you can work out on a napkin, and that is what we are going to do. Once you have seen it, AI is no less special, but a good deal less mysterious."],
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
      tekst: ["Omdat AI raadt, gaat het soms mis. De ondertitels schrijven een verkeerd woord, of de vertaalapp kiest een woord dat net niet past. Bij een filmpje maakt dat weinig uit. Bij een medicijn, een vonnis of een sollicitatie wel. Hoe groter de gevolgen van een fout, hoe belangrijker het is dat een mens het antwoord nakijkt. Een gok met een goede smoes blijft een gok.", "Because AI guesses, it sometimes goes wrong. The subtitles write a wrong word, or the translation app picks a word that does not quite fit. With a video that hardly matters. With a medicine, a court ruling or a job application it does. The bigger the consequences of a mistake, the more important it is that a person checks the answer. A guess with a good excuse is still a guess."],
      bouwer: ["Elke AI maakt fouten. Hoe vaak, meet je met een toets op voorbeelden die hij niet kende. Een score van 95 procent betekent: 1 op de 20 keer fout. Of dat genoeg is, hangt af van wat er gebeurt bij een fout.", "Every AI makes mistakes. How often, you measure with a test on examples it did not know. A score of 95 percent means: wrong 1 in 20 times. Whether that is enough depends on what happens after a mistake."],
      maker: ["Een foutpercentage zegt niet alles: het telt ook welke fouten. Bij een ziektetest is een gemiste zieke erger dan een vals alarm. Makers kiezen daarom een drempel per toepassing en meten fouten per groep mensen, omdat een gemiddelde verschillen kan verbergen.", "An error rate does not say everything: which mistakes also counts. In a disease test a missed patient is worse than a false alarm. Makers therefore choose a threshold per application and measure mistakes per group of people, because an average can hide differences."]
    },
    {
      kop: ["AI die je niet ziet", "AI you do not see"],
      tekst: ["Veel AI merk je niet eens. Je bank kijkt bij elke betaling of die past bij hoe jij normaal betaalt. Je navigatie schat hoe druk het straks op de weg is. Je mail haalt spam weg voordat je hem ziet. En je telefooncamera maakt van een donkere foto een heldere, door een paar foto’s slim samen te voegen. Pas als het een keer fout gaat, valt het op: een betaling die geweigerd wordt op vakantie.", "A lot of AI you do not even notice. Your bank checks with every payment whether it fits how you normally pay. Your navigation estimates how busy the road will be soon. Your email removes spam before you see it. And your phone camera turns a dark photo into a bright one, by cleverly combining a few photos. You only notice when it goes wrong: a payment refused on holiday."],
      bouwer: ["Een bank laat een model elke betaling een score geven: hoe verdacht is dit? Boven een grens krijg je een berichtje of wordt de betaling even tegengehouden. De navigatie leert van miljoenen ritten hoe lang een weg op dit uur duurt.", "A bank lets a model give every payment a score: how suspicious is this? Above a limit you get a message or the payment is held for a moment. The navigation learns from millions of trips how long a road takes at this hour."],
      maker: ["Een telefooncamera schiet bij één druk op de knop vaak een rij beelden. Een netwerk legt ze precies over elkaar, haalt ruis weg en kiest per stukje de beste belichting. Wat je ziet is dus al een berekening, geen enkele opname.", "A phone camera often shoots a series of images with one press of the button. A network lays them exactly on top of each other, removes noise and picks the best exposure for each part. So what you see is already a calculation, not a single shot."]
    },
    {
      kop: ["Een voorbeeld: ondertitels maken", "An example: making subtitles"],
      tekst: ["Hoe komen de ondertitels onder een filmpje? Het geluid wordt in heel korte stukjes geknipt. Een model kijkt welke klanken erin zitten en welke woorden daar het best bij passen. Het let ook op de woorden ervoor: na goede kom eerder morgen dan borgen. Daarna zet het er punten en hoofdletters in. Praten er twee mensen door elkaar, dan raakt het de draad kwijt, net als jij op een druk feest.", "How do the subtitles under a video appear? The sound is cut into very short pieces. A model looks at which sounds are in them and which words fit them best. It also looks at the words before: after good, morning is more likely than mourning. Then it adds full stops and capital letters. If two people talk at once, it loses the thread, just like you at a noisy party."],
      bouwer: ["Dit heet spraakherkenning. Het model heeft geleerd van enorm veel uren geluid met de tekst erbij. Bij een rustige stem gaat het bijna altijd goed; bij lawaai, een zwaar accent of vakwoorden gaat het vaker mis.", "This is called speech recognition. The model learned from an enormous number of hours of sound with the text included. With a calm voice it almost always goes well; with noise, a strong accent or technical words it goes wrong more often."],
      maker: ["Het geluid wordt eerst een plaatje van toonhoogtes in de tijd. Een bekend open model, Whisper, leest stukken van 30 seconden en is getraind op 680.000 uur geluid in tientallen talen. Het schrijft meteen tekst met leestekens.", "The sound first becomes a picture of pitches over time. A well-known open model, Whisper, reads pieces of 30 seconds and was trained on 680,000 hours of sound in dozens of languages. It writes text with punctuation straight away."]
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
