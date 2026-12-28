import { les } from '../../les.ts';

export default les({
  slug: "ai-woorden-als-plekken",
  titel: ["Woorden als plekken", "Words as places"],
  doel: ["Ontdek hoe een taalmodel elk woord een plek geeft, zodat woorden die op elkaar lijken dicht bij elkaar liggen.", "Discover how a language model gives every word a place, so that words that are alike lie close together."],
  leer: ["Een taalmodel zet elk stukje tekst om in een rij getallen: een plek op een kaart. Dichtbij betekent: lijkt op elkaar.", "A language model turns each piece of text into a row of numbers: a place on a map. Close by means: alike."],
  kaarten: [
    {
      kop: ["Een nummer zegt niets", "A number says nothing"],
      tekst: ["Bij Tekst in stukjes kreeg elk stukje een nummer, zoals kat is 4120 en hond is 9810. Maar dat nummer is alleen een huisnummer. Het zegt niet dat kat en hond allebei dieren zijn. Om met betekenis te kunnen rekenen, geeft het model elk stukje daarom ook een plek op een kaart. Die plek is een rij getallen en heet de embedding van het stukje.", "In Text in pieces each piece got a number, like cat is 3797 and dog is 9703. But that number is only a house number. It does not say that cat and dog are both animals. To calculate with meaning, the model therefore also gives every piece a place on a map. That place is a row of numbers and is called the embedding of the piece."],
      bouwer: ["Een token-id is een label zonder betekenis. Het model zoekt bij elke id een rij getallen op in een tabel. Die rij heet de embedding van het token: zijn plek in een ruimte met veel richtingen.", "A token id is a label without meaning. The model looks up a row of numbers in a table for each id. That row is called the embedding of the token: its place in a space with many directions."],
      maker: ["De embeddingtabel E heeft één rij per token: |V| rijen van d getallen. Token-id i geeft rij Eᵢ. Wiskundig is dat hetzelfde als een vector met één 1 (one-hot) vermenigvuldigen met E. De tabel wordt meegeleerd met de rest van het netwerk.", "The embedding table E has one row per token: |V| rows of d numbers. Token id i gives row Eᵢ. Mathematically that is the same as multiplying a vector with a single 1 (one-hot) by E. The table is learned along with the rest of the network."]
    },
    {
      kop: ["Een kaart met twee getallen", "A map with two numbers"],
      tekst: ["Stel dat elk woord twee getallen krijgt: hoe levend iets is, van 0 tot 9, en hoe groot het is, van 0 tot 9. Een muis is dan 9 en 1. Een olifant is 9 en 9. Een fiets is 1 en 4, een bus is 1 en 8. Zet je die getallen op een kaart, dan liggen de dieren aan de ene kant en de voertuigen aan de andere. Een echt model gebruikt er honderden of duizenden per woord, en die hebben geen naam.", "Say every word gets two numbers: how alive something is, from 0 to 9, and how big it is, from 0 to 9. A mouse is then 9 and 1. An elephant is 9 and 9. A bike is 1 and 4, a bus is 1 and 8. Put those numbers on a map, and the animals lie on one side and the vehicles on the other. A real model uses hundreds or thousands per word, and those have no name."],
      bouwer: ["Elk getal is een richting op de kaart: een dimensie. De hele rij getallen heet een vector, en bij woorden een embedding. Hoe dicht twee woorden bij elkaar liggen, reken je uit. Muis (9, 1) en olifant (9, 9) verschillen 8, fiets (1, 4) en bus (1, 8) maar 4.", "Each number is a direction on the map: a dimension. The whole row of numbers is called a vector, and for words an embedding. You can calculate how close two words are. Mouse (9, 1) and elephant (9, 9) differ by 8, bicycle (1, 4) and bus (1, 8) by only 4."],
      maker: ["Hier zijn de dimensies met de hand gekozen en hebben ze een naam. In een echt model leert het netwerk ze zelf, en is één dimensie zelden één duidelijke eigenschap. Betekenis zit verspreid over veel dimensies tegelijk.", "Here the dimensions are chosen by hand and have a name. In a real model the network learns them itself, and one dimension is rarely one clear property. Meaning is spread over many dimensions at once."]
    },
    {
      kop: ["Afstand meten", "Measuring distance"],
      tekst: ["Hoe dicht liggen kat (9, 3) en hond (9, 4) bij elkaar? Tel het verschil per getal op. Levend: 9 en 9 scheelt 0. Groot: 3 en 4 scheelt 1. Samen is de afstand 0 + 1 = 1. Kat en bus (1, 8) schelen 8 en 5, samen 13. Kat lijkt dus veel meer op hond dan op bus. Zo kan een computer iets zeggen over betekenis, terwijl hij alleen aftrekt en optelt. Een zoekmachine gebruikt dit ook: zoek je op poes, dan vind je ook bladzijden waarop alleen kat staat.", "How close are cat (9, 3) and dog (9, 4)? Add up the difference per number. Alive: 9 and 9 differ by 0. Big: 3 and 4 differ by 1. Together the distance is 0 + 1 = 1. Cat and bus (1, 8) differ by 8 and 5, together 13. So cat is much more like dog than like bus. That way a computer can say something about meaning, while it only subtracts and adds. A search engine uses this too: search for pussycat, and you also find pages that only say cat."],
      bouwer: ["Wij tellen de verschillen per dimensie op: dat heet de stratenafstand, zoals lopen door rechte straten. Je kunt ook de rechte lijn meten, met de stelling van Pythagoras. Kleine afstand betekent: de woorden worden op dezelfde manier gebruikt.", "We add up the differences per dimension: that is called the city-block distance, like walking through straight streets. You can also measure the straight line, with the theorem of Pythagoras. A small distance means: the words are used in the same way."],
      maker: ["L1-afstand: Σ|aᵢ − bᵢ|. Taalmodellen gebruiken meestal de cosinusgelijkenis: de hoek tussen twee vectoren, los van hun lengte. In honderden dimensies liggen bijna alle willekeurige vectoren ongeveer haaks op elkaar, dus een kleine hoek is een sterk signaal.", "L1 distance: Σ|aᵢ − bᵢ|. Language models usually use cosine similarity: the angle between two vectors, regardless of their length. In hundreds of dimensions almost all random vectors are roughly perpendicular, so a small angle is a strong signal."]
    },
    {
      kop: ["Niemand tekent de kaart", "Nobody draws the map"],
      tekst: ["Onze kaart hebben we zelf getekend. Een echt taalmodel leert de plekken bij het trainen. Woorden die in dezelfde soort zinnen voorkomen, zoals ik aai de kat en ik aai de hond, schuiven langzaam naar elkaar toe. Zo komen woorden met een vergelijkbare betekenis vanzelf bij elkaar te liggen. In het begin staan ze gewoon willekeurig door elkaar. Je kunt het zien als mensen op een feestje: wie vaak hetzelfde gesprek voert, staat na een uur bij elkaar.", "We drew our map ourselves. A real language model learns the places during training. Words that appear in the same kind of sentences, like I stroke the cat and I stroke the dog, slowly move towards each other. That way words with a similar meaning end up next to each other by themselves. At first they are simply scattered at random. You can see it as people at a party: those who often have the same conversation stand together after an hour."],
      bouwer: ["De embeddings zijn gewone gewichten. Bij elke leerstap schuiven ze een klein beetje, net als de gewichten van het fietsneuron. Het idee erachter: je kent een woord aan het gezelschap waarin het staat.", "The embeddings are ordinary weights. At every learning step they shift a little, just like the weights of the cycling neuron. The idea behind it: you know a word by the company it keeps."],
      maker: ["Dit is de distributionele hypothese (Firth, 1957). Word2vec (2013) leerde embeddings los, door woorden uit hun buren te voorspellen. In een transformer krijgt elk token na de aandachtslagen bovendien een eigen rij per zin: bank in de bank van het park krijgt dan een andere vector dan bank in geld op de bank.", "This is the distributional hypothesis (Firth, 1957). Word2vec (2013) learned embeddings on their own, by predicting words from their neighbours. In a transformer every token also gets its own row per sentence after the attention layers: bank in river bank then gets a different vector than bank in money in the bank."]
    },
    {
      kop: ["Echte kaarten hebben duizenden richtingen", "Real maps have thousands of directions"],
      tekst: ["Met twee getallen kun je maar weinig zeggen. Een echt taalmodel geeft elk stukje honderden tot duizenden getallen. Elk getal is één richting op de kaart: een dimensie. Zo kan een woord tegelijk dicht bij dieren, bij huisdieren en bij zacht liggen. Die kaart kun je niet tekenen, maar rekenen kan de computer er wel mee. Dit is het begin van elk taalmodel.", "With two numbers you can say only a little. A real language model gives each piece hundreds to thousands of numbers. Each number is one direction on the map: a dimension. That way a word can be close to animals, to pets and to soft at the same time. You cannot draw that map, but the computer can calculate with it. This is the start of every language model."],
      bouwer: ["Grote modellen gebruiken embeddings van 1000 tot meer dan 10.000 dimensies. Met zoveel richtingen kunnen woorden op veel manieren tegelijk op elkaar lijken. Het hoofdstuk Onder de motorkap van AI laat zien hoe je met die rijen kunt rekenen.", "Large models use embeddings of 1,000 to more than 10,000 dimensions. With that many directions words can be alike in many ways at once. The chapter Under the hood of AI shows how you can calculate with those rows."],
      maker: ["De embeddingtabel van een groot model met 100.000 tokens en 4096 dimensies heeft ruim 400 miljoen parameters. Vaak deelt de laatste laag dezelfde tabel om van een vector terug naar een token te gaan (weight tying).", "The embedding table of a large model with 100,000 tokens and 4096 dimensions has over 400 million parameters. The last layer often shares the same table to go from a vector back to a token (weight tying)."]
    },
    {
      kop: ["Rekenen met betekenis", "Calculating with meaning"],
      tekst: ["Op een goede kaart kun je zelfs rekenen. Begin bij de plek van koning. Ga de stap die je van man naar vrouw zet. Waar kom je uit? Vlak bij koningin. Dezelfde stap brengt je van broer naar zus. De richting man-vrouw is op de kaart overal ongeveer hetzelfde. Het klopt niet altijd zo mooi, en soms zie je ook een vooroordeel terug: dan ligt bij man een ander beroep dan bij vrouw, omdat de teksten dat zo lieten zien.", "On a good map you can even calculate. Start at the place of king. Take the step that goes from man to woman. Where do you end up? Close to queen. The same step takes you from brother to sister. The direction man-woman is roughly the same everywhere on the map. It does not always work out so neatly, and sometimes you see a prejudice too: then a different job lies near man than near woman, because the texts showed it that way."],
      bouwer: ["Dit liet een woordkaart uit 2013 zien: koning − man + vrouw ligt het dichtst bij koningin. Zo’n richting kan ook gaan van land naar hoofdstad: Frankrijk naar Parijs is ongeveer Italië naar Rome.", "A word map from 2013 showed this: king − man + woman lies closest to queen. Such a direction can also go from country to capital: France to Paris is about Italy to Rome."],
      maker: ["Dat was word2vec, getraind om woorden uit hun buren te voorspellen. Zulke analogieën werken niet altijd, en de kaart neemt ook vooroordelen uit de tekst over, zoals beroepen die richting man of vrouw liggen.", "That was word2vec, trained to predict words from their neighbours. Such analogies do not always work, and the map also takes over prejudices from the text, such as jobs that lie towards man or woman."]
    },
    {
      kop: ["Hetzelfde woord, andere plek", "The same word, a different place"],
      tekst: ["Het woord bank kan een plek om te zitten zijn of een plek voor je geld. Op de kaart van het begin heeft bank maar één plek. Maar in het model schuift die plek, laag voor laag, door de woorden eromheen. In ik zit op de bank schuift hij richting stoel, in geld op de bank richting spaarrekening. Dat schuiven is het werk van aandacht: elk woord kijkt naar zijn buren om te snappen wat het hier betekent.", "The word bank can be a place to sit or a place for your money. On the map at the start bank has only one place. But inside the model that place shifts, layer by layer, because of the words around it. In I sit on the bench it shifts towards chair, in money in the bank towards savings account. That shifting is the work of attention: each word looks at its neighbours to understand what it means here."],
      bouwer: ["De eerste kaart is dus een begin. Elke laag van het model past de plek van elk woord aan met wat de andere woorden in de zin zeggen.", "The first map is therefore a start. Every layer of the model adjusts the place of each word with what the other words in the sentence say."],
      maker: ["De vaste kaart is de embeddingtabel. Na elke aandachtslaag krijgt elk token een contextuele vector die van de hele zin afhangt. Die vectoren zijn wat zoekmachines en vectordatabases opslaan om op betekenis te zoeken.", "The fixed map is the embedding table. After every attention layer each token gets a contextual vector that depends on the whole sentence. Those vectors are what search engines and vector databases store to search by meaning."]
    }
  ],
  proef: {
    w: "woordbuurt",
    kop: ["Proefje: zoek de buur", "Try it: find the neighbour"],
    tekst: ["Elk woord heeft twee getallen: hoe levend en hoe groot. Kies een woord en zie de afstand tot kat, stap voor stap uitgerekend.", "Every word has two numbers: how alive and how big. Pick a word and see the distance to cat, worked out step by step."],
    opdracht: ["Vind het woord dat het dichtst bij kat ligt.", "Find the word closest to cat."]
  },
  vragen: [
    {
      q: ["Kat is (9, 3) en muis is (9, 1). Wat is de afstand als je de verschillen optelt?", "Cat is (9, 3) and mouse is (9, 1). What is the distance if you add up the differences?"],
      opts: [
        ["2", "2"],
        ["0", "0"],
        ["12", "12"],
        ["18", "18"]
      ],
      a: 0,
      why: ["Levend scheelt 0, groot scheelt 2. Samen 2.", "Alive differs by 0, big by 2. Together 2."]
    },
    {
      q: ["Wat betekent het als twee woorden dicht bij elkaar liggen?", "What does it mean when two words lie close together?"],
      opts: [
        ["Ze worden op een vergelijkbare manier gebruikt", "They are used in a similar way"],
        ["Ze hebben bijna hetzelfde nummer", "They have almost the same number"],
        ["Ze beginnen met dezelfde letter", "They start with the same letter"],
        ["Ze staan naast elkaar in het woordenboek", "They sit next to each other in the dictionary"]
      ],
      a: 0,
      why: ["De plek komt uit hoe woorden in zinnen voorkomen, niet uit de spelling.", "The place comes from how words appear in sentences, not from the spelling."]
    },
    {
      q: ["Wie bepaalt de plekken in een echt taalmodel?", "Who decides the places in a real language model?"],
      opts: [
        ["Het model leert ze zelf bij het trainen", "The model learns them itself during training"],
        ["Een mens zet elk woord met de hand neer", "A person places every word by hand"],
        ["Het woordenboek", "The dictionary"],
        ["De plekken zijn willekeurig en blijven zo", "The places are random and stay that way"]
      ],
      a: 0,
      why: ["Het zijn gewichten. Ze schuiven bij elke leerstap een beetje.", "They are weights. They shift a little at every learning step."]
    },
    {
      q: ["Waarom gebruikt een echt model meer dan twee getallen per woord?", "Why does a real model use more than two numbers per word?"],
      opts: [
        ["Zo kan een woord op veel manieren tegelijk op andere lijken", "That way a word can be like others in many ways at once"],
        ["Omdat twee getallen niet in het geheugen van de computer passen", "Because two numbers do not fit in the computer’s memory"],
        ["Zodat de kaart met woorden mooier te tekenen is", "So that the map of words is nicer to draw"],
        ["Omdat elk woord in elke taal een eigen getal nodig heeft", "Because every word needs its own number in every language"]
      ],
      a: 0,
      why: ["Elk extra getal is een extra richting waarin woorden kunnen lijken of verschillen.", "Every extra number is an extra direction in which words can be alike or differ."]
    }
  ],
  kern: [
    ["Een taalmodel zet elk stukje tekst om in een rij getallen: een plek op een kaart.", "A language model turns each piece of text into a row of numbers: a place on a map."],
    ["Stukjes die dicht bij elkaar liggen, betekenen iets wat op elkaar lijkt.", "Pieces that lie close together mean similar things."],
    ["Niemand tekent die kaart: het model leert de plekken bij het trainen.", "Nobody draws that map: the model learns the places during training."]
  ]
});
