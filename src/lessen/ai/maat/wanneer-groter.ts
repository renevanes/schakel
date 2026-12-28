import { les } from '../../les.ts';

export default les({
  slug: "ai-maat-wanneer-groter",
  titel: ["Wanneer maak je het groter?", "When do you make it bigger?"],
  doel: ["Lees aan twee getallen af of een netwerk groter moet, meer voorbeelden nodig heeft of langer moet trainen.", "Read from two numbers whether a network should be bigger, needs more examples or should train longer."],
  leer: ["Kijk altijd naar het oefenen en naar nieuwe voorbeelden. Is het oefenen slecht en daalt de fout niet meer, dan maak je het netwerk groter. Is alleen de toets slecht, dan heb je meer voorbeelden nodig. Daalt de fout nog, dan train je gewoon door.", "Always look at practice and at new examples. If practice is bad and the error no longer drops, you make the network bigger. If only the test is bad, you need more examples. If the error is still dropping, you simply train on."],
  kaarten: [
    {
      kop: ["Twee getallen vertellen het", "Two numbers tell you"],
      tekst: ["Een dokter meet je temperatuur voor hij een pil geeft. Bij een netwerk meet je twee dingen. Hoe goed gaat het op de voorbeelden waarmee het oefent? En hoe goed op voorbeelden die het nog nooit zag? Met die twee getallen weet je bijna altijd wat er mis is. Zonder te meten er een laag bij zetten is een pil geven op de gok. Meten kost een minuut, trainen een middag.", "A doctor measures your temperature before giving a pill. With a network you measure two things. How well does it do on the examples it practises with? And how well on examples it has never seen? With those two numbers you almost always know what is wrong. Adding a layer without measuring is giving a pill at random. Measuring takes a minute, training an afternoon."],
      bouwer: ["Zet er een derde getal naast: hoe goed zou het kunnen? Als mensen het bij onduidelijke foto’s 95 van de 100 keer goed hebben, is 94 voor een netwerk uitstekend. Dan valt er met een laag erbij weinig te halen.", "Put a third number next to it: how good could it be? If people get unclear photos right 95 out of 100 times, 94 is excellent for a network. Then there is little to gain by adding a layer."],
      maker: ["Vermijdbare vertekening = oefenfout − best haalbare fout. Spreiding = validatiefout − oefenfout. Werk aan de grootste van de twee. De eerste vraagt om capaciteit, de tweede om data of regularisatie.", "Avoidable bias = training error − best achievable error. Variance = validation error − training error. Work on the larger of the two. The first asks for capacity, the second for data or regularisation."]
    },
    {
      kop: ["Wel groter maken", "Do make it bigger"],
      tekst: ["Het oefenen gaat slecht en de foutlijn is vlak. Het netwerk ziet de voorbeelden steeds weer en krijgt ze toch niet goed. Dan past het patroon er niet in. Zet er neuronen bij, of een laag. Begin met verdubbelen. Een netwerk dat voorspelt of een plant goed groeit, ging van één neuron naar drie: van 42 naar 60 van de 60 goed. Dat is groter maken op het juiste moment. Daarna meet je weer.", "Practice goes badly and the error line is flat. The network sees the examples again and again and still does not get them right. Then the pattern does not fit in it. Add neurons, or a layer. Start by doubling. A network that predicts whether a plant grows well went from one neuron to three: from 42 to 60 out of 60 right. That is making it bigger at the right moment. After that you measure again."],
      bouwer: ["Neuronen of een laag? Heb je nog maar één verborgen laag, dan is een tweede vaak een goede poging. Heb je er al een paar, dan levert breder meestal zekerder iets op, omdat het makkelijk blijft trainen.", "Neurons or a layer? If you have only one hidden layer, a second is often a good try. If you already have a few, wider usually pays off more surely, because it stays easy to train."],
      maker: ["Een snelle controle: probeer een heel klein stapeltje van tien voorbeelden helemaal goed te krijgen. Lukt zelfs dat niet, dan zit er een fout in de code of het leertempo, en niet in de grootte.", "A quick check: try to get a tiny pile of ten examples completely right. If even that fails, there is a bug in the code or the learning rate, not in the size."]
    },
    {
      kop: ["Niet groter, maar meer voorbeelden", "Not bigger, but more examples"],
      tekst: ["Het oefenen gaat prima en de toets niet. Dan is het netwerk al groot genoeg: het heeft zelfs ruimte over om dingen uit het hoofd te leren. Een laag erbij maakt het vaak erger. Zoek meer voorbeelden, vooral van de soort die misgaat. Lukt dat niet, stop dan eerder met trainen of kies een kleiner netwerk. Het is als een leerling die het boek al uit het hoofd kent: een dikker schrift helpt dan niet, een ander boek wel.", "Practice goes fine and the test does not. Then the network is already big enough: it even has room to spare to learn things by heart. Adding a layer often makes it worse. Look for more examples, especially of the kind that goes wrong. If that is not possible, stop training earlier or choose a smaller network. It is like a student who already knows the book by heart: a thicker notebook does not help then, another book does."],
      bouwer: ["Van bestaande voorbeelden kun je er ook meer maken. Draai een foto een beetje, maak hem lichter of knip er een randje af. Een kat blijft een kat. Dat heet gegevens vermeerderen (data augmentation).", "You can also make more out of existing examples. Rotate a photo a little, make it lighter or cut off an edge. A cat remains a cat. That is called data augmentation."],
      maker: ["Leercurve: train met een kwart, de helft en alle data. Daalt de validatiefout nog bij de laatste stap, dan loont meer data. Is hij vlak en ligt de oefenfout er vlak onder, dan moet je juist de capaciteit of de kenmerken veranderen.", "Learning curve: train with a quarter, half and all of the data. If the validation error still drops at the last step, more data pays off. If it is flat and the training error is just below it, you should change the capacity or the features instead."]
    },
    {
      kop: ["Niet groter, maar geduld", "Not bigger, but patience"],
      tekst: ["Soms is er niets mis. De foutlijn zakt nog, het netwerk is gewoon nog niet klaar. Dan train je door. Een groter netwerk zou je alleen op het verkeerde been zetten. Zakt de lijn heel traag, dan zijn de leerstappen misschien te klein. Springt hij wild op en neer, dan zijn ze te groot. Dat zijn knoppen van het trainen, niet van de bouw. Eerst afstellen, dan pas verbouwen.", "Sometimes nothing is wrong. The error line is still dropping, the network is simply not done yet. Then you train on. A bigger network would only mislead you. If the line drops very slowly, the learning steps may be too small. If it jumps wildly up and down, they are too large. Those are knobs of the training, not of the build. Adjust first, rebuild later."],
      bouwer: ["Pas op met een lijn die lang vlak lijkt en dan ineens zakt. Bij de planten gebeurde dat ook: eerst weinig, dan klapt een grens om en gaat het snel. Geef het dus een paar keer zoveel stappen voor je de bouw de schuld geeft.", "Beware of a line that looks flat for a long time and then suddenly drops. That happened with the plants too: little at first, then a border flips and it goes fast. So give it a few times as many steps before you blame the build."],
      maker: ["Zulke plateaus komen door zadelpunten en verzadigde neuronen. Een ander leertempo, Adam in plaats van gewone gradiëntafdaling, of een andere start helpt vaak meer dan extra capaciteit.", "Such plateaus come from saddle points and saturated neurons. A different learning rate, Adam instead of plain gradient descent, or another start often helps more than extra capacity."]
    },
    {
      kop: ["Wat groter kost", "What bigger costs"],
      tekst: ["Groter is nooit gratis. Het netwerk rekent langer, bij het trainen en bij elk antwoord daarna. Het bestand wordt groter en de accu gaat sneller leeg. Voor een lampje dat op je stem reageert, moet alles in een chip van een paar euro passen. Dan bepaalt niet de uitslag de grens, maar het geheugen. Schrijf daarom vooraf op hoe groot het hooguit mag zijn.", "Bigger is never free. The network calculates longer, in training and with every answer after that. The file gets bigger and the battery runs down faster. For a light that responds to your voice, everything has to fit in a chip of a few euros. Then it is not the result that sets the limit, but the memory. So write down beforehand how big it may be at most."],
      bouwer: ["Reken het uit: 20.000 parameters van 1 byte passen in 20 kilobyte. Heeft de chip 32 kilobyte werkgeheugen, dan is dat krap maar mogelijk. Met 4 bytes per getal past het al niet meer.", "Work it out: 20,000 parameters of 1 byte fit in 20 kilobytes. If the chip has 32 kilobytes of working memory, that is tight but possible. With 4 bytes per number it no longer fits."],
      maker: ["Zoek dus de beste uitslag onder een grens: min L(h) met P(h) ≤ P_max en rekentijd(h) ≤ T_max. Teken toetsfout tegen grootte: alleen punten op de linkeronderrand (het Paretofront) zijn het overwegen waard.", "So look for the best result under a limit: min L(h) with P(h) ≤ P_max and compute time(h) ≤ T_max. Plot test error against size: only points on the lower left edge (the Pareto front) are worth considering."]
    }
  ],
  proef: {
    w: "ai-maat-wanneer-groter-p",
    kop: ["Proefje: stel de diagnose", "Try it: make the diagnosis"],
    tekst: ["Je krijgt van elk netwerk de uitslag. Wat doe je als eerste?", "You get the result of each network. What do you do first?"],
    opdracht: ["Kijk eerst naar het oefenen, dan naar het gat met nieuwe voorbeelden.", "Look at practice first, then at the gap with new examples."]
  },
  vragen: [
    {
      q: ["Wanneer is een laag erbij een goed idee?", "When is adding a layer a good idea?"],
      opts: [
        ["Als ook het oefenen niet beter wordt", "When practice does not get better either"],
        ["Als het oefenen perfect is en de toets niet", "When practice is perfect and the test is not"],
        ["Zodra je nieuwe voorbeelden hebt verzameld", "As soon as you have collected new examples"],
        ["Als de foutlijn nog steeds hard aan het dalen is", "When the error line is still dropping fast"]
      ],
      a: 0,
      why: ["Het netwerk kan de voorbeelden die het kent niet goed krijgen. Dan mist het ruimte voor het patroon.", "The network cannot get right the examples it knows. Then it lacks room for the pattern."]
    },
    {
      q: ["Een netwerk herkent dagfoto’s goed, maar nachtfoto’s niet. Er zaten er maar vijf bij. Wat doe je?", "A network recognises daytime photos well, but not night photos. There were only five. What do you do?"],
      opts: [
        ["Meer nachtfoto’s verzamelen", "Collect more night photos"],
        ["Het aantal lagen verdubbelen", "Double the number of layers"],
        ["De nachtfoto’s uit de toets halen", "Remove the night photos from the test"],
        ["De drempels op nul zetten", "Set the thresholds to zero"]
      ],
      a: 0,
      why: ["Van vijf foto’s leer je weinig. Extra neuronen maken er geen nieuwe foto’s bij.", "You learn little from five photos. Extra neurons do not make new photos."]
    },
    {
      q: ["Welke twee nadelen heeft een groter netwerk?", "Which two drawbacks does a bigger network have?"],
      opts: [
        ["Elk antwoord kost meer rekenwerk", "Every answer costs more computing work"],
        ["Het vraagt meer geheugen", "It needs more memory"],
        ["Het kan geen rechte grens meer trekken", "It can no longer draw a straight border"],
        ["Het heeft minder voorbeelden nodig", "It needs fewer examples"]
      ],
      a: [0, 1],
      why: ["Meer gewichten betekent meer sommen en meer ruimte, elke keer dat je het gebruikt.", "More weights means more sums and more room, every time you use it."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Oefenen slecht en lijn vlak: groter maken.", "Practice bad and line flat: make it bigger."],
    ["Alleen de toets slecht: meer voorbeelden.", "Only the test bad: more examples."],
    ["Lijn zakt nog: verder trainen.", "Line still dropping: keep training."]
  ]
});
