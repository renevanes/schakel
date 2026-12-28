import { les } from '../../les.ts';

export default les({
  slug: "ai-een-beslisboom",
  titel: ["Een beslisboom", "A decision tree"],
  doel: ["Ontdek hoe een computer zelf de beste vragen kan kiezen, zoals bij het spelletje Wie is het.", "Discover how a computer can choose the best questions itself, like in a guessing game."],
  leer: ["Een beslisboom stelt ja-of-nee-vragen na elkaar; de beste vraag splitst de voorbeelden het netst.", "A decision tree asks yes-or-no questions one after another; the best question splits the examples most neatly."],
  kaarten: [
    {
      kop: ["Vragen na elkaar", "Questions one after another"],
      tekst: ["Is het een vogel, een vis of een zoogdier? Je kunt het raden met vragen: heeft het veren? Ja: vogel. Nee: heeft het vacht? Zo groeit een boom van vragen. Elk eindje van de boom (een blad) geeft een antwoord. Het is het spelletje ‘wie ben ik’ met een vaste volgorde. Hoe slimmer je eerste vraag, hoe sneller je er bent: met tien goede ja-of-nee-vragen kun je al duizend dingen uit elkaar houden. De computer zoekt die vragen zelf, uit voorbeelden.", "Is it a bird, a fish or a mammal? You can guess it with questions: does it have feathers? Yes: bird. No: does it have fur? That is how a tree of questions grows. Each end of the tree (a leaf) gives an answer. It is the game ‘who am I’ in a fixed order. The cleverer your first question, the sooner you are there: with ten good yes-or-no questions you can already tell a thousand things apart. The computer finds those questions itself, from examples."],
      bouwer: ["Een beslisboom stelt vragen na elkaar over één kenmerk tegelijk: heeft het veren? Elke vraag is een knoop met twee takken. Aan het eind van een tak zit een blad met het antwoord.", "A decision tree asks questions one after another about one feature at a time: does it have feathers? Each question is a node with two branches. At the end of a branch is a leaf with the answer."],
      maker: ["Een beslisboom (decision tree) heeft knopen met een test op één kenmerk en bladeren met een voorspelling. Het blad zegt wat de meeste oefenvoorbeelden in dat blad zijn.", "A decision tree has nodes with a test on one feature and leaves with a prediction. The leaf says what most of the training examples in that leaf are."]
    },
    {
      kop: ["De beste vraag eerst", "The best question first"],
      tekst: ["Niet elke vraag is even goed. Kan het vliegen? Dan zit de vleermuis bij de vogels en de pinguïn niet. Heeft het veren? Dan zijn alle vogels in één keer apart. De computer probeert elke vraag en kiest de vraag die de groepjes het zuiverst maakt. Zuiver betekent: aan elke kant zitten zoveel mogelijk dezelfde soort dieren. Daarna doet hij met elk groepje precies hetzelfde, tot er niets meer te splitsen valt.", "Not every question is equally good. Can it fly? Then the bat ends up with the birds and the penguin does not. Does it have feathers? Then all birds are apart in one go. The computer tries every question and picks the one that makes the groups the purest. Pure means: each side holds as many animals of the same kind as possible. Then it does exactly the same with each group, until there is nothing left to split."],
      bouwer: ["Hoe gemengd een groepje is, druk je uit in een getal: de onzuiverheid. Eén soort dieren geeft 0, half om half is het hoogst. De computer kiest de vraag waarna dat getal het meest gedaald is. Elke vraag heet een knoop, en een groepje aan het eind een blad.", "How mixed a group is can be put into a number: the impurity. One kind of animal gives 0, half and half is the highest. The computer picks the question after which that number has dropped the most. Each question is called a node, and a group at the end a leaf."],
      maker: ["Zuiverheid meet je bijvoorbeeld met de Gini-onzuiverheid G = 1 − Σ pₖ², met pₖ het deel van soort k in een groep. De boom kiest de splitsing met de laagste gewogen G, en herhaalt dat in elke tak (gulzig, stap voor stap).", "You measure purity for example with the Gini impurity G = 1 − Σ pₖ², with pₖ the share of kind k in a group. The tree picks the split with the lowest weighted G, and repeats that in each branch (greedily, step by step)."]
    },
    {
      kop: ["Je kunt hem lezen", "You can read it"],
      tekst: ["Het mooie van een boom: een mens kan precies zien waarom hij iets zegt. Bij een netwerk met duizenden gewichten kan dat niet. Maar een boom die te diep groeit onthoudt elk voorbeeld apart, en raadt dan slecht bij nieuwe dieren. Hij leert dan ‘weegt 4,1 kilo, dus het is Minoes’, en daar heb je bij de volgende kat niets aan. Daarom stop je op tijd, of snoei je achteraf de dunste takken weer weg.", "The nice thing about a tree: a person can see exactly why it says something. With a network of thousands of weights you cannot. But a tree that grows too deep remembers every example separately, and then guesses badly for new animals. It then learns ‘weighs 4.1 kilos, so it is Minoes’, and that is no use with the next cat. So you stop in time, or prune the thinnest branches again afterwards."],
      bouwer: ["Een beslisboom is uitlegbaar: je ziet precies welke vragen tot het antwoord leidden. Groeit hij te diep, dan krijgt elk voorbeeld zijn eigen blad en leert hij uit zijn hoofd (overleren).", "A decision tree can be explained: you see exactly which questions led to the answer. If it grows too deep, every example gets its own leaf and it learns by heart (overfitting)."],
      maker: ["Tegen overleren beperk je de diepte of snoei je de boom. Veel bomen samen, elk op een ander deel van de data, heet een random forest: dat stemt beter dan één boom en wordt veel gebruikt voor tabellen met gegevens.", "Against overfitting you limit the depth or prune the tree. Many trees together, each on a different part of the data, is called a random forest: it votes better than one tree and is widely used for tables of data."]
    },
    {
      kop: ["Een voorbeeld: hoe zuiver is een vraag?", "An example: how pure is a question?"],
      tekst: ["Je hebt 4 vogels, 3 vissen en 3 zoogdieren. De vraag Heeft het veren? geeft twee groepjes: 4 vogels aan de ene kant, en 3 vissen en 3 zoogdieren aan de andere. Het eerste groepje is helemaal zuiver. De vraag Kan het zwemmen? geeft groepjes waarin alles door elkaar zit. Dus begin je met Heeft het veren?, en stel je daarna in het gemengde groepje een nieuwe vraag.", "You have 4 birds, 3 fish and 3 mammals. The question Does it have feathers? gives two groups: 4 birds on one side, and 3 fish and 3 mammals on the other. The first group is completely pure. The question Can it swim? gives groups where everything is mixed up. So you start with Does it have feathers?, and then ask a new question in the mixed group."],
      bouwer: ["De computer meet per vraag hoe gemengd de groepjes erna zijn, met een getal voor onzuiverheid. Een groepje met één soort heeft onzuiverheid 0. De vraag die de onzuiverheid het meest laat zakken, komt bovenaan.", "The computer measures per question how mixed the groups afterwards are, with a number for impurity. A group with one kind has impurity 0. The question that lowers the impurity the most goes at the top."],
      maker: ["Gini-onzuiverheid: 1 − Σ pₖ². Voor (4, 3, 3) is dat 1 − 0,16 − 0,09 − 0,09 = 0,66. Na veren: links 0, rechts 1 − 0,25 − 0,25 = 0,5, gewogen (4 × 0 + 6 × 0,5) / 10 = 0,3. De winst is 0,36.", "Gini impurity: 1 − Σ pₖ². For (4, 3, 3) that is 1 − 0.16 − 0.09 − 0.09 = 0.66. After feathers: left 0, right 1 − 0.25 − 0.25 = 0.5, weighted (4 × 0 + 6 × 0.5) / 10 = 0.3. The information gain is 0.36."]
    },
    {
      kop: ["Veel bomen samen", "Many trees together"],
      tekst: ["Eén boom kan zich vergissen door een paar rare voorbeelden. Daarom maken makers vaak honderd bomen, elk met een ander stukje van de voorbeelden en andere vragen om uit te kiezen. Bij een nieuw dier stemmen alle bomen. Zo’n groep bomen vergist zich veel minder dan één boom. Banken gebruiken zulke bomen bijvoorbeeld om nepbetalingen te herkennen.", "One tree can be fooled by a few odd examples. That is why makers often build a hundred trees, each with a different part of the examples and different questions to choose from. For a new animal all trees vote. Such a group of trees makes far fewer mistakes than one tree. Banks use such trees for example to spot fake payments."],
      bouwer: ["Een verzameling bomen die samen stemmen heet een random forest. Elke boom ziet een willekeurige greep uit de voorbeelden en de kenmerken. Bij tabellen met getallen, zoals betalingen, werken bomen vaak beter dan neurale netwerken.", "A collection of trees that vote together is called a random forest. Each tree sees a random selection of the examples and the features. With tables of numbers, such as payments, trees often work better than neural networks."],
      maker: ["Naast random forests (bagging) bestaat gradient boosting: elke nieuwe boom leert de fouten van de vorige bomen te herstellen. Bibliotheken als XGBoost winnen daarmee veel wedstrijden op tabeldata.", "Besides random forests (bagging) there is gradient boosting: each new tree learns to fix the mistakes of the previous trees. Libraries such as XGBoost win many competitions on tabular data with it."]
    },
    {
      kop: ["Een voorbeeld: mag ik een lening?", "An example: may I have a loan?"],
      tekst: ["Een bank wil weten of iemand een lening kan terugbetalen. Een boom vraagt: verdient iemand meer dan 2500 euro per maand? Zo ja: heeft hij al een andere lening? Zo nee: heeft hij een vaste baan? Wordt de lening geweigerd, dan kan de bank precies zeggen waarom. Dat is eerlijk tegenover de klant. Eerlijk uitleggen is nog iets anders dan eerlijk kiezen: ook een leesbare vraag kan een groep benadelen.", "A bank wants to know whether someone can pay back a loan. A tree asks: does this person earn more than 2500 euros a month? If yes: do they already have another loan? If no: do they have a permanent job? If the loan is refused, the bank can say exactly why. That is fair to the customer. Explaining fairly is still different from choosing fairly: a readable question can put a group at a disadvantage too."],
      bouwer: ["Juist bij beslissingen over mensen is een boom handig: elke stap is te volgen en na te kijken. Wel moet je opletten dat de vragen geen groep benadelen, ook niet via een omweg zoals de postcode.", "Especially with decisions about people a tree is useful: every step can be followed and checked. You do have to make sure the questions do not disadvantage any group, not even by a detour such as the postcode."],
      maker: ["Volgens de Europese privacywet (AVG) heb je bij een geautomatiseerd besluit recht op zinvolle uitleg over de logica erachter. Een ondiepe boom geeft die vanzelf; bij een netwerk zijn er aparte uitlegmethoden nodig.", "Under the European privacy law (GDPR) you have a right to meaningful information about the logic behind an automated decision. A shallow tree gives that by itself; with a network separate explanation methods are needed."]
    },
    {
      kop: ["Vragen met getallen", "Questions with numbers"],
      tekst: ["Niet elke vraag is ja of nee. Bij appels en peren kan de boom vragen: weegt het meer dan 170 gram? Maar waarom 170 en niet 160? De computer probeert het gewoon: hij zet alle gewichten op een rij en test een grens tussen elke twee buren. De grens die de groepjes het zuiverst maakt, wint. Bij het volgende kenmerk, zoals kleur, begint dat proberen gewoon opnieuw.", "Not every question is yes or no. With apples and pears the tree can ask: does it weigh more than 170 grams? But why 170 and not 160? The computer simply tries: it puts all the weights in a row and tests a limit between every two neighbours. The limit that makes the groups purest wins. With the next feature, such as colour, that trying simply starts again."],
      bouwer: ["Met 100 voorbeelden zijn er per kenmerk hooguit 99 grenzen om te proberen, telkens precies tussen twee waarden in. Bij vijf kenmerken test de boom dus zo’n 500 vragen voor de eerste splitsing.", "With 100 examples there are at most 99 limits per feature to try, each exactly between two values. With five features the tree therefore tests about 500 questions for the first split."],
      maker: ["Na sorteren kost het testen van alle grenzen op één kenmerk n log n stappen, omdat je de telling per soort kunt bijhouden terwijl je de grens opschuift. Bibliotheken voor grote data delen de waarden eerst in een paar honderd bakjes in.", "After sorting, testing all limits on one feature costs n log n steps, because you can keep the count per class while shifting the limit. Libraries for big data first divide the values into a few hundred bins."]
    }
  ],
  proef: {
    w: "boom",
    kop: ["Proefje: bouw je eigen boom", "Try it: build your own tree"],
    tekst: ["Kies een eerste vraag, en daarna per tak nog een vraag. Groen zijn de dieren die je boom goed heeft, doorgestreept de dieren die hij fout heeft.", "Choose a first question, and then one more question per branch. Green are the animals your tree gets right, crossed out the ones it gets wrong."],
    opdracht: ["Maak een boom die alle acht dieren goed heeft.", "Make a tree that gets all eight animals right."]
  },
  vragen: [
    {
      q: ["Wat zegt een blad van de boom?", "What does a leaf of the tree say?"],
      opts: [
        ["Wat de meeste voorbeelden in dat blad zijn", "What most of the examples in that leaf are"],
        ["Altijd vogel", "Always bird"],
        ["Hoeveel vragen er waren", "How many questions there were"],
        ["Welke vraag je bij de wortel had moeten stellen", "Which question you should have asked at the root"]
      ],
      a: 0,
      why: ["Het blad kiest wat er het meest in zit.", "The leaf picks what is in it the most."]
    },
    {
      q: ["Waarom is Heeft het veren een goede eerste vraag?", "Why is Does it have feathers a good first question?"],
      opts: [
        ["Alle vogels zijn dan in één keer apart", "All birds are apart in one go"],
        ["Het is de kortste vraag", "It is the shortest question"],
        ["Vissen hebben veren", "Fish have feathers"],
        ["De boom hoeft daarna nooit meer naar voorbeelden te kijken", "The tree never needs to look at any examples after that"]
      ],
      a: 0,
      why: ["Een goede vraag maakt zuivere groepjes.", "A good question makes pure groups."]
    },
    {
      q: ["Wat is een voordeel van een boom boven een groot netwerk?", "What is an advantage of a tree over a big network?"],
      opts: [
        ["Je kunt lezen waarom hij iets zegt", "You can read why it says something"],
        ["Hij kan nooit fout zijn", "It can never be wrong"],
        ["Hij heeft geen voorbeelden nodig", "It needs no examples"],
        ["Hij verbergt de volgorde van de beslissingen", "It hides the order of its decisions"]
      ],
      a: 0,
      why: ["De vragen staan er gewoon, één voor één.", "The questions are simply there, one by one."]
    }
  ],
  kern: [
    ["Een beslisboom stelt ja-of-neevragen na elkaar.", "A decision tree asks yes-or-no questions one after another."],
    ["De beste vraag eerst is de vraag die de voorbeelden het netst splitst.", "The best question first is the one that splits the examples most cleanly."],
    ["Een mens kan een boom lezen en precies zien waarom hij iets zegt.", "A person can read a tree and see exactly why it says something."]
  ]
});
