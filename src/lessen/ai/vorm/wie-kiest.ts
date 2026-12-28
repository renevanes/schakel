import { les } from '../../les.ts';

export default les({
  slug: "ai-vorm-wie-kiest",
  titel: ["Wie kiest de lagen?", "Who chooses the layers?"],
  doel: ["Ontdek wat aan een netwerk vastligt, wat een mens kiest en wat het netwerk zelf leert.", "Discover what is fixed in a network, what a person chooses and what the network learns by itself."],
  leer: ["De vraag legt het begin en het eind van een netwerk vast. De maker kiest de lagen en neuronen daartussen. Pas daarna begint het trainen, en dat zoekt alleen de waarden van de gewichten en drempels.", "The question fixes the start and the end of a network. The maker chooses the layers and neurons in between. Only then does training begin, and it only looks for the values of the weights and thresholds."],
  kaarten: [
    {
      kop: ["Drie soorten beslissingen", "Three kinds of decisions"],
      tekst: ["Een netwerk bouwen lijkt op een huis bouwen. De straat bepaalt waar de voordeur komt. De bouwer kiest hoeveel kamers er komen. En wie er woont, zet de meubels neer. Bij een netwerk is het net zo: iets ligt vast, iets kiest de maker en iets leert het netwerk zelf. Wie die drie uit elkaar houdt, snapt hoe een netwerk aan zijn grootte komt. Hoeveel metingen je hebt ligt bijvoorbeeld vast, hoeveel lagen je neemt kies je.", "Building a network is like building a house. The street decides where the front door goes. The builder chooses how many rooms there will be. And whoever lives there places the furniture. With a network it is the same: something is fixed, something is chosen by the maker and something is learned by the network itself. If you keep those three apart, you understand how a network gets its size. How many measurements you have is fixed, for example; how many layers you use is your choice."],
      bouwer: ["De maker kiest de bouw: hoeveel lagen, hoeveel neuronen per laag en welke bocht erin zit. Zulke keuzes heten hyperparameters. De getallen die het trainen invult, de gewichten en drempels, heten parameters. De namen lijken op elkaar, maar het verschil is groot: de ene kiest een mens, de andere vindt de computer.", "The maker chooses the build: how many layers, how many neurons per layer and which bend is in it. Such choices are called hyperparameters. The numbers that training fills in, the weights and thresholds, are called parameters. The names look alike, but the difference is big: one is chosen by a person, the other is found by the computer."],
      maker: ["Trainen zoekt θ* = argmin L(θ; h, D). De parameters θ worden met de helling gevonden. De hyperparameters h (diepte, breedte, leertempo) staan stil tijdens die zoektocht, want naar het aantal lagen kun je geen afgeleide nemen: 2,5 laag bestaat niet.", "Training looks for θ* = argmin L(θ; h, D). The parameters θ are found with the slope. The hyperparameters h (depth, width, learning rate) stand still during that search, because you cannot take a derivative with respect to the number of layers: 2.5 layers does not exist."]
    },
    {
      kop: ["Wat vastligt: begin en eind", "What is fixed: start and end"],
      tekst: ["Stel dat je wilt voorspellen of een plant goed groeit. Je meet het water en het licht. Dan heeft het netwerk twee ingangen, want er zijn twee metingen. En het heeft één uitgang, want er is één antwoord: hoe groot is de kans dat het goed gaat? Daar valt niets te kiezen. Verandert de vraag, dan veranderen het begin en het eind mee. Die twee aantallen krijg je dus cadeau.", "Suppose you want to predict whether a plant grows well. You measure the water and the light. Then the network has two inputs, because there are two measurements. And it has one output, because there is one answer: how big is the chance that it goes well? There is nothing to choose there. If the question changes, the start and the end change with it. So you get those two numbers for free."],
      bouwer: ["De eerste rij rondjes in een tekening is de invoer zelf. Dat zijn geen neuronen: ze rekenen niets uit en hebben geen gewichten. Tel ze dus niet mee als je zegt hoeveel lagen een netwerk heeft. Een netwerk met één verborgen laag en één uitgangslaag heeft twee lagen die rekenen.", "The first row of circles in a drawing is the input itself. Those are not neurons: they calculate nothing and have no weights. So do not count them when you say how many layers a network has. A network with one hidden layer and one output layer has two layers that calculate."],
      maker: ["Het netwerk is een functie f: ℝᵐ → ℝᵏ. De maten m en k volgen uit de data. Alleen de tussenruimten kies je vrij: ℝᵐ → ℝʰ¹ → ℝʰ² → ℝᵏ. Je mag m wel zelf beïnvloeden door kenmerken te maken of weg te laten.", "The network is a function f: ℝᵐ → ℝᵏ. The sizes m and k follow from the data. Only the spaces in between are free to choose: ℝᵐ → ℝʰ¹ → ℝʰ² → ℝᵏ. You may influence m yourself by making or leaving out features."]
    },
    {
      kop: ["Wat de maker kiest", "What the maker chooses"],
      tekst: ["Tussen het begin en het eind zitten de verborgen lagen. Daar kiest een mens. Eén laag of drie? Vier neuronen per laag of vierhonderd? Dat gebeurt vóór het trainen begint. In het Modellenlab doe je dit zelf met de knoppen bij Instellingen. Daarna ligt de bouw stil en gaat het oefenen van start. Vind je de uitkomst niet goed, dan pas je de bouw aan en begin je weer bij nul. De maker leert zo dus ook, alleen langzamer dan het netwerk.", "Between the start and the end are the hidden layers. There a person chooses. One layer or three? Four neurons per layer or four hundred? That happens before training begins. In the Model lab you do this yourself with the buttons under Settings. After that the build stands still and practice starts. If you do not like the result, you change the build and start again from zero. So the maker learns too, only more slowly than the network."],
      bouwer: ["Meestal kiezen makers niet uit het niets. Ze pakken een bouw die bij een soortgelijke vraag al werkte en passen die aan. Er staat dan bijvoorbeeld in hun code: lagen = 2, neuronen = 32. Met die ene regel ligt het aantal parameters vast, nog voor er één voorbeeld is bekeken.", "Makers usually do not choose out of nothing. They take a build that already worked for a similar question and adapt it. Their code then says for example: layers = 2, neurons = 32. That one line fixes the number of parameters, before a single example has been looked at."],
      maker: ["Typische hyperparameters: diepte L, breedte h, activatiefunctie, leertempo η, batchgrootte, aantal stappen en de sterkte van de regularisatie. Alleen de eerste twee bepalen het aantal parameters. De rest bepaalt hoe goed je de waarden vindt.", "Typical hyperparameters: depth L, width h, activation function, learning rate η, batch size, number of steps and the strength of the regularisation. Only the first two decide the number of parameters. The rest decides how well you find the values."]
    },
    {
      kop: ["Wat het netwerk leert", "What the network learns"],
      tekst: ["Elk lijntje in de tekening heeft een gewicht en elk neuron heeft een drempel. Die beginnen als toevallige getallen. Dan komen de voorbeelden, en bij elke stap schuift elk getal een klein beetje. Niemand typt ze in. Maar let op: het trainen zet er nooit een lijntje bij en haalt er nooit een weg. Het vult alleen in wat er al is. Net als een kleurplaat.", "Every line in the drawing has a weight and every neuron has a threshold. They start as random numbers. Then the examples come, and with every step each number shifts a little. Nobody types them in. But note: training never adds a line and never removes one. It only fills in what is already there. Just like a colouring page."],
      bouwer: ["Vergelijk het met een formulier. De maker tekent het formulier met een vast aantal hokjes. Het trainen vult elk hokje in, gumt uit en vult opnieuw in. Hoe lang je ook doorgaat, het aantal hokjes blijft gelijk.", "Compare it to a form. The maker draws the form with a fixed number of boxes. Training fills in each box, rubs it out and fills it in again. However long you continue, the number of boxes stays the same."],
      maker: ["Bij elke stap is θ ← θ − η∇L(θ). De vector θ houdt dezelfde lengte. Er zijn methoden die ook de bouw zoeken, zoals groeiende netwerken en automatisch architectuur zoeken, maar dan zit er een tweede zoektocht om het trainen heen.", "At each step θ ← θ − η∇L(θ). The vector θ keeps the same length. There are methods that also search for the build, such as growing networks and automatic architecture search, but then a second search sits around the training."]
    },
    {
      kop: ["Er bestaat geen formule voor", "There is no formula for it"],
      tekst: ["Kun je uitrekenen hoeveel neuronen je nodig hebt? Nee. Er bestaat geen som die bij elke vraag het goede aantal geeft. Makers beginnen met een schatting, trainen het netwerk en kijken hoe goed het werkt op voorbeelden die het nog niet zag. Dan passen ze de bouw aan en trainen opnieuw. Kiezen is hier dus vooral proberen en meten. Dat kost vaak de meeste tijd.", "Can you calculate how many neurons you need? No. There is no sum that gives the right number for every question. Makers start with an estimate, train the network and look at how well it works on examples it has not seen yet. Then they adapt the build and train again. So choosing here is mostly trying and measuring. That often takes the most time."],
      bouwer: ["Op internet staan vuistregels, zoals neem een aantal tussen de invoer en de uitvoer. Ze geven je een begin, geen antwoord. Twee vragen met evenveel invoer kunnen heel verschillend zijn: de ene heeft genoeg aan één rechte grens, de andere heeft honderden bochten nodig.", "On the internet you find rules of thumb, such as take a number between the input and the output. They give you a start, not an answer. Two questions with the same amount of input can be very different: one needs just a single straight border, the other needs hundreds of bends."],
      maker: ["Er is een stelling die zegt dat één verborgen laag met genoeg neuronen elke continue functie op een begrensd gebied zo dicht als je wilt kan benaderen (Cybenko 1989, Hornik 1991). Ze zegt niet hoeveel neuronen genoeg is, en ook niet of het trainen de goede waarden vindt.", "There is a theorem that says one hidden layer with enough neurons can approximate any continuous function on a bounded region as closely as you like (Cybenko 1989, Hornik 1991). It does not say how many neurons is enough, nor whether training finds the right values."]
    }
  ],
  proef: {
    w: "ai-vorm-wie-kiest-p",
    kop: ["Proefje: wie beslist wat?", "Try it: who decides what?"],
    tekst: ["Zet elk ding in de goede bak: ligt het vast door de vraag, kiest de maker het, of vindt het netwerk het tijdens het trainen?", "Put each thing in the right bin: is it fixed by the question, chosen by the maker, or found by the network during training?"],
    opdracht: ["Sorteer alle acht. Waar komt het aantal parameters terecht, denk je?", "Sort all eight. Where do you think the number of parameters ends up?"]
  },
  vragen: [
    {
      q: ["Een netwerk traint een week langer. Wat gebeurt er met het aantal parameters?", "A network trains a week longer. What happens to the number of parameters?"],
      opts: [
        ["Dat blijft precies gelijk", "It stays exactly the same"],
        ["Het groeit een beetje bij elke stap", "It grows a little with every step"],
        ["Het verdubbelt als de fout te groot blijft", "It doubles if the error stays too large"],
        ["Het krimpt, want er valt van alles af", "It shrinks, because all sorts of things drop off"]
      ],
      a: 0,
      why: ["Trainen verandert de waarden van de gewichten en drempels. Hoeveel het er zijn, ligt vast in de bouw.", "Training changes the values of the weights and thresholds. How many there are is fixed in the build."]
    },
    {
      q: ["Je maakt een netwerk dat uit vijf metingen kiest tussen drie soorten bloemen. Wat ligt al vast?", "You make a network that chooses between three kinds of flowers from five measurements. What is already fixed?"],
      opts: [
        ["Vijf ingangen en drie uitgangen", "Five inputs and three outputs"],
        ["Vijf lagen met elk drie neuronen erin", "Five layers with three neurons in each"],
        ["Dat er vijftien neuronen in moeten", "That there must be fifteen neurons in it"],
        ["De waarde van alle gewichten samen", "The value of all weights together"]
      ],
      a: 0,
      why: ["De invoer en de uitvoer volgen uit de vraag. Wat ertussen komt, kiest de maker.", "The input and the output follow from the question. What goes in between is chosen by the maker."]
    },
    {
      q: ["Welke twee dingen kiest een mens vóór het trainen?", "Which two things does a person choose before training?"],
      opts: [
        ["Het aantal lagen", "The number of layers"],
        ["Het aantal neuronen per laag", "The number of neurons per layer"],
        ["De waarde van elk gewicht na afloop", "The value of every weight afterwards"],
        ["De fout op nieuwe voorbeelden", "The error on new examples"]
      ],
      a: [0, 1],
      why: ["Lagen en neuronen horen bij de bouw. De gewichten vindt het trainen, en de fout meet je achteraf.", "Layers and neurons belong to the build. Training finds the weights, and you measure the error afterwards."],
      kind: "multiple"
    }
  ],
  kern: [
    ["De vraag bepaalt het begin en het eind van het netwerk.", "The question decides the start and the end of the network."],
    ["De maker kiest de lagen en neuronen ertussen.", "The maker chooses the layers and neurons in between."],
    ["Trainen vult getallen in, maar zet er geen bij.", "Training fills in numbers, but adds none."]
  ]
});
