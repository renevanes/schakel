import { les } from '../../les';

export default les({
  slug: "ai-dichtstbijzijnde-buur",
  titel: ["De dichtstbijzijnde buur", "The nearest neighbour"],
  doel: ["Ontdek de eenvoudigste manier om van voorbeelden te leren: kijk wie er het meest op lijkt.", "Discover the simplest way to learn from examples: look at what is most alike."],
  leer: ["Een nieuw ding krijgt het antwoord van de voorbeelden die er het dichtst bij liggen.", "A new thing gets the answer of the examples that lie closest to it."],
  kaarten: [
    {
      kop: ["Voorbeelden op een kaart", "Examples on a map"],
      tekst: ["Je hebt appels en peren gewogen en gemeten. Elk stuk fruit wordt een stip op een kaart: hoe zwaar naar rechts, hoe langwerpig naar boven. Appels komen linksonder, peren rechtsboven. Zo worden voorbeelden getallen, en getallen een plek.", "You weighed and measured apples and pears. Each piece of fruit becomes a dot on a map: how heavy to the right, how long upward. Apples end up bottom left, pears top right. That is how examples become numbers, and numbers a place."],
      bouwer: ["Elk stuk fruit krijgt kenmerken: hoe zwaar en hoe langwerpig. Die twee getallen zijn een punt op een kaart. Appels liggen linksonder, peren rechtsboven. Zo wordt elk voorbeeld een plek.", "Every piece of fruit gets features: how heavy and how long. Those two numbers are a point on a map. Apples lie bottom left, pears top right. That way every example becomes a place."],
      maker: ["Elk voorbeeld is een vector met kenmerken (features), hier (gewicht, lengte). De kaart is de kenmerkruimte. Echte voorbeelden hebben vaak honderden kenmerken; de rekenregels blijven hetzelfde.", "Each example is a vector of features, here (weight, length). The map is the feature space. Real examples often have hundreds of features; the rules of calculation stay the same."]
    },
    {
      kop: ["Kijk naar je buren", "Look at your neighbours"],
      tekst: ["Er komt een nieuw stuk fruit. Je meet het en zet het op de kaart. Welke stip ligt het dichtst bij? Is dat een appel, dan zeg je: appel. Er is niets uitgerekend en niets geoefend: de computer onthoudt alleen alle voorbeelden.", "A new piece of fruit arrives. You measure it and put it on the map. Which dot lies closest? If that is an apple, you say: apple. Nothing was calculated and nothing practised: the computer only remembers all the examples."],
      bouwer: ["Bij een nieuw stuk fruit zoek je het voorbeeld met de kleinste afstand op de kaart: de dichtstbijzijnde buur. Het label van die buur is de voorspelling. Er wordt niets getraind; het model bewaart alleen alle voorbeelden.", "For a new piece of fruit you look for the example with the smallest distance on the map: the nearest neighbour. The label of that neighbour is the prediction. Nothing is trained; the model only keeps all the examples."],
      maker: ["Dit heet k-naaste-buren (k-nearest neighbours). Afstand meet je met Pythagoras: d = √((x₁ − x₂)² + (y₁ − y₂)²). Er zijn geen gewichten om te leren; al het werk gebeurt bij het voorspellen, dus het wordt traag als je miljoenen voorbeelden hebt.", "This is called k-nearest neighbours. You measure distance with Pythagoras: d = √((x₁ − x₂)² + (y₁ − y₂)²). There are no weights to learn; all the work happens when predicting, so it gets slow with millions of examples."]
    },
    {
      kop: ["Eén buur of vijf?", "One neighbour or five?"],
      tekst: ["Soms ligt er een vreemd voorbeeld tussen: een appel die er net als een peer uitziet. Kijk je naar één buur, dan laat je je door die ene vergissen. Laat je vijf buren stemmen, dan wint de meerderheid. Daarom heet dit k-naaste-buren: k is het aantal buren dat meestemt. Te veel buren is ook niet goed: dan stemt de halve kaart mee.", "Sometimes there is an odd example in between: an apple that looks just like a pear. If you look at one neighbour, that single one can fool you. If you let five neighbours vote, the majority wins. That is why this is called k-nearest neighbours: k is the number of neighbours that vote. Too many neighbours is not good either: then half the map votes along."],
      bouwer: ["Met één buur laat je je door één vreemd voorbeeld (een uitschieter) vergissen. Laat je k buren stemmen, bijvoorbeeld vijf, dan wint de meerderheid. Maak je k te groot, dan stemt de halve kaart mee en wordt de grens te grof.", "With one neighbour, one odd example (an outlier) can fool you. If you let k neighbours vote, for example five, the majority wins. Make k too large and half the map votes along, so the border becomes too rough."],
      maker: ["k is een hyperparameter: je kiest hem zelf en controleert hem met een toetsset. Kleine k volgt elk uitschietertje (overleren), grote k maakt de grens te grof. Neem een oneven k, dan kan de stemming bij twee soorten niet gelijk eindigen.", "k is a hyperparameter: you choose it yourself and check it with a test set. A small k follows every outlier (overfitting), a big k makes the border too coarse. Take an odd k, so with two kinds the vote cannot end in a tie."]
    },
    {
      kop: ["Reken de afstand uit", "Work out the distance"],
      tekst: ["Een nieuw stuk fruit weegt 5 en is 6 langwerpig. Een appel op de kaart weegt 4 en is 3 langwerpig. Het verschil is 1 in gewicht en 3 in vorm. Teken je dat als een driehoek, dan is de schuine kant de afstand: de wortel van 1 × 1 + 3 × 3 = 10, dus ongeveer 3,2. Zo rekent de computer de afstand tot elk voorbeeld uit, en kiest hij de kleinste.", "A new piece of fruit weighs 5 and has length 6. An apple on the map weighs 4 and has length 3. The difference is 1 in weight and 3 in length. If you draw that as a triangle, the slanted side is the distance: the square root of 1 × 1 + 3 × 3 = 10, so about 3.2. That is how the computer works out the distance to every example, and picks the smallest."],
      bouwer: ["De afstand tussen twee punten is de rechte lijn tussen hen, uit te rekenen met de stelling van Pythagoras: √(Δx² + Δy²). Met meer kenmerken tel je meer kwadraten op onder de wortel.", "The distance between two points is the straight line between them, worked out with the theorem of Pythagoras: √(Δx² + Δy²). With more features you add more squares under the root."],
      maker: ["Euclidische afstand: ‖a − b‖. Let op de schaal: meet je gewicht in grammen en vorm van 0 tot 9, dan bepaalt het gewicht bijna alles. Daarom maakt men kenmerken eerst even groot (standaardiseren).", "Euclidean distance: ‖a − b‖. Watch the scale: if you measure weight in grams and shape from 0 to 9, weight decides almost everything. That is why features are first brought to the same size (standardising)."]
    },
    {
      kop: ["Waar je het tegenkomt", "Where you meet it"],
      tekst: ["Een webwinkel die zegt: wie dit kocht, kocht ook dat, werkt vaak zo. Jij bent een punt op een kaart van alles wat je kocht. De winkel zoekt klanten die dicht bij jou liggen, en laat zien wat zij nog meer kochten. Ook een app die een liedje herkent, zoekt in een grote verzameling het geluid dat het dichtst bij jouw opname ligt.", "A web shop that says: people who bought this also bought that, often works like this. You are a point on a map of everything you bought. The shop looks for customers close to you, and shows what else they bought. An app that recognises a song also searches a large collection for the sound closest to your recording."],
      bouwer: ["Zoeken naar dichtstbijzijnde buren wordt veel gebruikt in aanbevelingen en zoeken op gelijkenis. Bij miljoenen voorbeelden vergelijk je niet alles: slimme indexen vinden snel de buren die bijna het dichtst bij liggen.", "Searching for nearest neighbours is used a lot in recommendations and similarity search. With millions of examples you do not compare everything: smart indexes quickly find neighbours that are almost the closest."],
      maker: ["Vectordatabases slaan embeddings op en vinden benaderde buren (approximate nearest neighbour) met structuren als HNSW-grafen. Zo zoekt een chatbot ook in eigen documenten: de vraag wordt een vector, en de dichtstbijzijnde stukken tekst gaan mee in de prompt.", "Vector databases store embeddings and find approximate nearest neighbours with structures such as HNSW graphs. That is also how a chatbot searches your own documents: the question becomes a vector, and the closest pieces of text go along in the prompt."]
    }
  ],
  proef: {
    w: "buur",
    kop: ["Proefje: wie zijn je buren?", "Try it: who are your neighbours?"],
    tekst: ["Schuif het nieuwe fruit over de kaart. De streepjes wijzen naar de buren die meetellen. Kies 1, 3 of 5 buren.", "Move the new fruit across the map. The dashes point to the neighbours that count. Choose 1, 3 or 5 neighbours."],
    opdracht: ["Zoek een plek waar 1 buur iets anders zegt dan 5 buren.", "Find a spot where 1 neighbour says something different from 5 neighbours."]
  },
  vragen: [
    {
      q: ["Wat doet de computer met de voorbeelden bij deze manier?", "What does the computer do with the examples in this method?"],
      opts: [
        ["Hij onthoudt ze allemaal", "It remembers them all"],
        ["Hij gooit ze weg na het oefenen", "It throws them away after practising"],
        ["Hij telt alleen de appels", "It only counts the apples"],
        ["Hij bewaart alleen het gemiddelde, niet de voorbeelden", "It stores only the average, not the examples"]
      ],
      a: 0,
      why: ["Bij elke vraag zoekt hij opnieuw de dichtstbijzijnde voorbeelden.", "For every question it searches the closest examples again."]
    },
    {
      q: ["Waarom laat je liever vijf buren stemmen dan één?", "Why would you rather let five neighbours vote than one?"],
      opts: [
        ["Eén vreemd voorbeeld kan je dan niet zo makkelijk vergissen", "One odd example cannot fool you so easily then"],
        ["Het rekent sneller", "It calculates faster"],
        ["Het hoeft dan niet te meten", "Then it does not need to measure"],
        ["Vijf buren zorgen dat allemaal hetzelfde antwoord moeten geven", "Five neighbours means they must all give the same answer"]
      ],
      a: 0,
      why: ["De meerderheid wint van een uitschieter.", "The majority beats an outlier."]
    },
    {
      q: ["Wat is de kaart waar de stippen op staan?", "What is the map the dots are on?"],
      opts: [
        ["Getallen die je van elk ding meet", "Numbers you measure from each thing"],
        ["Een foto van de fruitschaal", "A photo of the fruit bowl"],
        ["Een plattegrond van de winkel", "A floor plan of the shop"],
        ["Een tijdlijn van de volgorde waarin je de voorbeelden invoerde", "A timeline of the order you entered the examples"]
      ],
      a: 0,
      why: ["Gewicht en lengte worden een plek op de kaart.", "Weight and length become a place on the map."]
    }
  ],
  kern: [
    ["Elk voorbeeld is een punt op een kaart, op grond van zijn kenmerken.", "Each example is a point on a map, based on its features."],
    ["Een nieuw ding krijgt het antwoord van de voorbeelden die er het dichtst bij liggen.", "A new thing gets the answer of the examples closest to it."],
    ["Naar meer buren kijken maakt het model minder gevoelig voor één vreemd voorbeeld.", "Looking at more neighbours makes the model less sensitive to one odd example."]
  ]
});
