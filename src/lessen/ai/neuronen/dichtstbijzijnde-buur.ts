import { les } from '../../les.ts';

export default les({
  slug: "ai-dichtstbijzijnde-buur",
  titel: ["De dichtstbijzijnde buur", "The nearest neighbour"],
  doel: ["Ontdek de eenvoudigste manier om van voorbeelden te leren: kijk wie er het meest op lijkt.", "Discover the simplest way to learn from examples: look at what is most alike."],
  leer: ["Een nieuw ding krijgt het antwoord van de voorbeelden die er het dichtst bij liggen.", "A new thing gets the answer of the examples that lie closest to it."],
  kaarten: [
    {
      kop: ["Voorbeelden op een kaart", "Examples on a map"],
      tekst: ["Je hebt appels en peren gewogen en gemeten. Elk stuk fruit wordt een stip op een kaart: hoe zwaar naar rechts, hoe langwerpig naar boven. Appels komen linksonder, peren rechtsboven. Zo worden voorbeelden getallen, en getallen een plek. Jij doet dat in je hoofd ook: een citroen en een limoen liggen in jouw geheugen vlak bij elkaar, een banaan een stuk verder. De kunst is om te kiezen wat je meet. Kleur had hier minder geholpen, want beide zijn vaak groen.", "You weighed and measured apples and pears. Each piece of fruit becomes a dot on a map: how heavy to the right, how long upward. Apples end up bottom left, pears top right. That is how examples become numbers, and numbers a place. You do that in your head too: a lemon and a lime lie close together in your memory, a banana a good deal further. The skill is choosing what to measure. Colour would have helped less here, because both are often green."],
      bouwer: ["Wat je meet heet een kenmerk (feature). Twee kenmerken geven een punt op een plat vlak, drie een punt in de ruimte. Met honderd kenmerken kun je het niet meer tekenen, maar de computer rekent er net zo mee. Weeg je in grammen en meet je in centimeters, schaal ze dan eerst, anders telt gewicht veel te zwaar.", "What you measure is called a feature. Two features give a point on a flat map, three a point in space. With a hundred features you can no longer draw it, but the computer calculates with it just the same. If you weigh in grams and measure in centimetres, scale them first, or weight counts far too much."],
      maker: ["Elk voorbeeld is een vector met kenmerken (features), hier (gewicht, lengte). De kaart is de kenmerkruimte. Echte voorbeelden hebben vaak honderden kenmerken; de rekenregels blijven hetzelfde.", "Each example is a vector of features, here (weight, length). The map is the feature space. Real examples often have hundreds of features; the rules of calculation stay the same."]
    },
    {
      kop: ["Kijk naar je buren", "Look at your neighbours"],
      tekst: ["Er komt een nieuw stuk fruit. Je meet het en zet het op de kaart. Welke stip ligt het dichtst bij? Is dat een appel, dan zeg je: appel. Er is niets uitgerekend en niets geoefend: de computer onthoudt alleen alle voorbeelden. Daarom is dit een van de makkelijkste manieren om mee te beginnen, en vaak werkt hij verrassend goed. Een nieuw voorbeeld toevoegen kan ook zo: je zet er gewoon een stip bij, en klaar.", "A new piece of fruit arrives. You measure it and put it on the map. Which dot lies closest? If that is an apple, you say: apple. Nothing was calculated and nothing practised: the computer only remembers all the examples. That is why this is one of the easiest ways to start with, and it often works surprisingly well. Adding a new example is easy too: you just put in another dot, and done."],
      bouwer: ["Dit heet de dichtstbijzijnde buur (nearest neighbour), en het label van die buur is de voorspelling. De afstand reken je uit met de stelling van Pythagoras: ligt een stip 3 naar rechts en 4 omhoog, dan is de afstand 5. Het nadeel: bij een miljoen voorbeelden moet je een miljoen afstanden uitrekenen.", "This is called the nearest neighbour, and that neighbour’s label is the prediction. You work out the distance with Pythagoras’ theorem: if a dot is 3 to the right and 4 up, the distance is 5. The drawback: with a million examples you have to work out a million distances."],
      maker: ["Dit heet k-naaste-buren (k-nearest neighbours). Afstand meet je met Pythagoras: d = √((x₁ − x₂)² + (y₁ − y₂)²). Er zijn geen gewichten om te leren; al het werk gebeurt bij het voorspellen, dus het wordt traag als je miljoenen voorbeelden hebt.", "This is called k-nearest neighbours. You measure distance with Pythagoras: d = √((x₁ − x₂)² + (y₁ − y₂)²). There are no weights to learn; all the work happens when predicting, so it gets slow with millions of examples."]
    },
    {
      kop: ["Eén buur of vijf?", "One neighbour or five?"],
      tekst: ["Soms ligt er een vreemd voorbeeld tussen: een appel die er net als een peer uitziet. Kijk je naar één buur, dan laat je je door die ene vergissen. Laat je vijf buren stemmen, dan wint de meerderheid. Daarom heet dit k-naaste-buren: k is het aantal buren dat meestemt. Te veel buren is ook niet goed: dan stemt de halve kaart mee. Bij twee soorten kies je graag een oneven aantal.", "Sometimes there is an odd example in between: an apple that looks just like a pear. If you look at one neighbour, that single one can fool you. If you let five neighbours vote, the majority wins. That is why this is called k-nearest neighbours: k is the number of neighbours that vote. Too many neighbours is not good either: then half the map votes along. With two kinds you prefer an odd number."],
      bouwer: ["Zo’n vreemd voorbeeld heet een uitschieter (outlier). Een goede k zoek je door te proberen: neem k = 1, 3, 5 en 7, en kijk welke het vaakst goed zit op voorbeelden die je apart hield. Je kunt een buur die dichterbij ligt ook zwaarder laten tellen dan een buur verderop.", "Such an odd example is called an outlier. You find a good k by trying: take k = 1, 3, 5 and 7, and see which is right most often on examples you set aside. You can also let a neighbour that is closer count more than one further away."],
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
      tekst: ["Een webwinkel die zegt: wie dit kocht, kocht ook dat, werkt vaak zo. Jij bent een punt op een kaart van alles wat je kocht. De winkel zoekt klanten die dicht bij jou liggen, en laat zien wat zij nog meer kochten. Ook een app die een liedje herkent, zoekt in een grote verzameling het geluid dat het dichtst bij jouw opname ligt. Het hoeft niet te weten waarom.", "A web shop that says: people who bought this also bought that, often works like this. You are a point on a map of everything you bought. The shop looks for customers close to you, and shows what else they bought. An app that recognises a song also searches a large collection for the sound closest to your recording. It does not need to know why."],
      bouwer: ["Zoeken naar dichtstbijzijnde buren wordt veel gebruikt in aanbevelingen en zoeken op gelijkenis. Bij miljoenen voorbeelden vergelijk je niet alles: slimme indexen vinden snel de buren die bijna het dichtst bij liggen.", "Searching for nearest neighbours is used a lot in recommendations and similarity search. With millions of examples you do not compare everything: smart indexes quickly find neighbours that are almost the closest."],
      maker: ["Vectordatabases slaan embeddings op en vinden benaderde buren (approximate nearest neighbour) met structuren als HNSW-grafen. Zo zoekt een chatbot ook in eigen documenten: de vraag wordt een vector, en de dichtstbijzijnde stukken tekst gaan mee in de prompt.", "Vector databases store embeddings and find approximate nearest neighbours with structures such as HNSW graphs. That is also how a chatbot searches your own documents: the question becomes a vector, and the closest pieces of text go along in the prompt."]
    },
    {
      kop: ["Grammen tegen centimeters", "Grams against centimetres"],
      tekst: ["Meet je het gewicht in grammen, dan liggen appels en peren tussen 100 en 250. De vorm meet je van 1 tot 9. Een verschil van 50 gram telt dan veel zwaarder dan het grootste verschil in vorm. De afstand gaat bijna alleen over gewicht. Daarom zet je eerst alle kenmerken op dezelfde schaal, bijvoorbeeld allemaal van 0 tot 1. Vergeet je dat, dan maakt meten in kilo’s ineens een ander model.", "If you measure weight in grams, apples and pears lie between 100 and 250. You measure shape from 1 to 9. A difference of 50 grams then counts much more heavily than the biggest difference in shape. The distance is almost only about weight. That is why you first put all features on the same scale, for example all from 0 to 1. If you forget that, measuring in kilos suddenly makes a different model."],
      bouwer: ["Op schaal zetten gaat zo: trek het kleinste getal af en deel door het verschil tussen grootste en kleinste. 175 gram tussen 100 en 250 wordt (175 − 100) ÷ 150 = 0,5.", "Putting on a scale works like this: subtract the smallest number and divide by the difference between biggest and smallest. 175 grams between 100 and 250 becomes (175 − 100) ÷ 150 = 0.5."],
      maker: ["Min-max-schalen gebruikt (x − min) ÷ (max − min). Standaardiseren gebruikt (x − gemiddelde) ÷ standaardafwijking en is minder gevoelig voor één uitschieter. Reken min, max en gemiddelde alleen op de trainingsset uit.", "Min-max scaling uses (x − min) ÷ (max − min). Standardising uses (x − mean) ÷ standard deviation and is less sensitive to a single outlier. Calculate min, max and mean on the training set only."]
    },
    {
      kop: ["Snel zoeken in miljoenen", "Searching fast in millions"],
      tekst: ["Met tien voorbeelden is afstanden uitrekenen geen probleem. Met tien miljoen wel: dan moet de computer bij elk nieuw ding tien miljoen keer rekenen. Een slimme truc is de kaart in vakken verdelen. Je zoekt eerst alleen in het vak waar het nieuwe ding valt, en in de vakken ernaast. Je zoekt ook geen supermarkt door het hele land af te lopen; je begint in je eigen straat. Heel soms mis je zo net de allerbeste, en dat neem je op de koop toe.", "With ten examples calculating distances is no problem. With ten million it is: then the computer has to calculate ten million times for every new thing. A clever trick is to divide the map into squares. You first search only in the square where the new thing falls, and in the squares next to it. You do not look for a supermarket by walking the whole country either; you start in your own street. Very occasionally you just miss the very best this way, and you accept that."],
      bouwer: ["Zo’n indeling heet een index, net als achter in een boek. Je vindt dan bijna altijd de echte buur, maar niet gegarandeerd. Voor een webwinkel of zoekfunctie is bijna goed en heel snel vaak beter dan perfect en traag.", "Such a division is called an index, just like at the back of a book. You then almost always find the real neighbour, but not guaranteed. For a web shop or search function, almost right and very fast is often better than perfect and slow."],
      maker: ["Een k-d-boom splitst de ruimte steeds langs één as en werkt goed tot een paar tientallen kenmerken. Bij honderden kenmerken gebruiken systemen benaderde methoden, die een kleine kans op een gemiste buur ruilen voor een veel kortere zoektijd.", "A k-d tree keeps splitting the space along one axis and works well up to a few dozen features. With hundreds of features systems use approximate methods, which trade a small chance of a missed neighbour for a much shorter search time."]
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
