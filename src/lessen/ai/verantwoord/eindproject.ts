import { les } from '../../les.ts';

export default les({
  slug: "ai-eindproject",
  titel: ["Eindproject: train je eigen netwerk", "Final project: train your own network"],
  doel: ["Verzamel voorbeelden, train een netwerk en leg uit wat het kan en wat niet.", "Collect examples, train a network and explain what it can and cannot do."],
  leer: ["Een AI maken is voorbeelden kiezen, eerlijk toetsen, instellen en de uitslag kunnen verklaren.", "Making an AI means choosing examples, testing fairly, setting it up and being able to explain the result."],
  kaarten: [
    {
      kop: ["Kies wat je netwerk leert", "Choose what your network learns"],
      tekst: ["Jij bepaalt het. Kies drie soorten tekeningen, bijvoorbeeld een kruis, een rondje en een streep, of drie letters. Teken van elke soort een paar voorbeelden, steeds een beetje anders: groter, kleiner, scheef. Hoe gevarieerder je voorbeelden, hoe beter het netwerk later nieuwe tekeningen snapt. Drie dingen die erg op elkaar lijken, zoals een 1, een 7 en een streep, maken het moeilijker. Begin dus met iets dat duidelijk verschilt.", "You decide. Choose three kinds of drawings, for example a cross, a circle and a line, or three letters. Draw a few examples of each kind, each a bit different: bigger, smaller, tilted. The more varied your examples, the better the network will understand new drawings later. Three things that look very alike, such as a 1, a 7 and a dash, make it harder. So start with something clearly different."],
      bouwer: ["Al je tekeningen samen heten de dataset, en elke soort is een klasse met een eigen label. Zorg voor evenveel voorbeelden per klasse. Teken je tien kruisen en maar twee rondjes, dan leert het netwerk dat kruis bijna altijd een goede gok is. Dat heet een dataset die uit balans is.", "All your drawings together are called the dataset, and each kind is a class with its own label. Make sure there are as many examples per class. If you draw ten crosses and only two circles, the network learns that cross is almost always a good guess. That is called an unbalanced dataset."],
      maker: ["Dit is je dataset met drie klassen. Elk voorbeeld is een vector van 25 pixels met een label. Variatie in de data is belangrijker dan veel bijna gelijke voorbeelden: het netwerk moet het patroon leren, niet de precieze puntjes.", "This is your dataset with three classes. Each example is a vector of 25 pixels with a label. Variation in the data matters more than many nearly identical examples: the network has to learn the pattern, not the exact dots."]
    },
    {
      kop: ["Oefenen en toetsen apart", "Practising and testing apart"],
      tekst: ["Houd van elke soort minstens één tekening apart voor de toets. Het netwerk ziet die nooit tijdens het oefenen. Alleen zo weet je of het echt iets geleerd heeft, en niet alleen jouw oefentekeningen uit zijn hoofd kent. Net als bij Oefenen en toetsen. Kies voor de toets niet je mooiste tekening, maar juist een gewone, of laat iemand anders er een maken. Dan zie je of het ook werkt met een hand die het nog nooit heeft gezien.", "Keep at least one drawing of each kind apart for the test. The network never sees it while practising. Only then do you know whether it really learned something, and does not just know your practice drawings by heart. Just like in Practice and testing. For the test do not choose your best drawing, but an ordinary one, or let someone else make it. Then you see whether it also works with a hand it has never seen."],
      bouwer: ["De apart gehouden tekeningen heten testdata. Met drie testtekeningen kan de score alleen 0, 33, 67 of 100 procent zijn. Met vijf per soort, dus vijftien samen, zie je al veel beter hoe goed het generaliseert. Verander je na elke toets iets, dan pas je je netwerk ongemerkt toch aan de toets aan.", "The drawings you set aside are called test data. With three test drawings the score can only be 0, 33, 67 or 100 per cent. With five per kind, so fifteen in all, you see much better how well it generalises. If you change something after every test, you slowly fit your network to the test after all."],
      maker: ["Dit is de splitsing in een trainingsset en een testset. Kies je instellingen nooit op basis van de testset, anders lekt de toets in het leren. Grote projecten gebruiken daarom nog een derde stapel om instellingen te kiezen (validatieset).", "This is the split into a training set and a test set. Never choose your settings based on the test set, or the test leaks into the learning. Big projects therefore use a third pile to choose settings (validation set)."]
    },
    {
      kop: ["Instellen, trainen en verklaren", "Set up, train and explain"],
      tekst: ["Kies hoeveel verborgen neuronen, hoe grote stapjes en hoeveel rondes. Train, en kijk naar twee getallen: hoeveel oefenvoorbeelden goed zijn, en hoeveel toetsvoorbeelden. Beide hoog? Mooi. Oefenen hoog maar toets laag? Dan leerde het uit zijn hoofd. Allebei laag? Dan leert het nog te weinig. Kun je dat uitleggen, dan snap je hoe AI werkt. Probeer het gerust opnieuw.", "Choose how many hidden neurons, how big the steps and how many rounds. Train, and look at two numbers: how many practice examples are right, and how many test examples. Both high? Nice. Practice high but test low? Then it learned by heart. Both low? Then it is still learning too little. If you can explain that, you understand how AI works. Feel free to try again."],
      bouwer: ["De vaktermen bij de knoppen: de stapgrootte heet leersnelheid (learning rate), en uit het hoofd leren heet overleren (overfitting). Is de oefenscore 100 procent en de toetsscore 60, kies dan minder verborgen neuronen of minder rondes. Verander steeds één ding tegelijk, dan weet je wat hielp.", "The technical terms for the controls: the step size is called the learning rate, and learning by heart is called overfitting. If the practice score is 100 per cent and the test score 60, choose fewer hidden neurons or fewer rounds. Change one thing at a time, so you know what helped."],
      maker: ["Het netwerk is 25 → h → 3 met sigmoïde neuronen, getraind met gradiëntafdaling op de kwadratische fout. Lage trainingsscore betekent onderfitting (te klein model, te weinig rondes of een slecht leertempo); hoge trainings- en lage testscore betekent overfitting.", "The network is 25 → h → 3 with sigmoid neurons, trained with gradient descent on the squared error. A low training score means underfitting (too small a model, too few rounds or a bad learning rate); a high training score with a low test score means overfitting."]
    },
    {
      kop: ["Een voorbeeld van een uitslag", "An example of a result"],
      tekst: ["Stel: je kiest kruis, rondje en streep, met vier oefentekeningen en één toetstekening per soort. Na het trainen heeft het netwerk 12 van de 12 oefentekeningen goed, en 2 van de 3 toetstekeningen. Het rondje werd voor een kruis aangezien. Kijk naar die tekening: was hij misschien kleiner dan al je oefenrondjes? Teken dan een paar kleinere rondjes bij en train opnieuw.", "Say you choose cross, circle and line, with four practice drawings and one test drawing per kind. After training the network gets 12 of 12 practice drawings right, and 2 of 3 test drawings. The circle was taken for a cross. Look at that drawing: was it perhaps smaller than all your practice circles? Then draw a few smaller circles and train again."],
      bouwer: ["Foutanalyse: bekijk welke toetsvoorbeelden fout gaan en zoek wat ze gemeen hebben. Vaak ontbreekt die variatie in de trainingsdata. Voeg gericht voorbeelden toe, maar voeg de toetstekening zelf niet toe aan het oefenen.", "Error analysis: look at which test examples go wrong and find what they have in common. Often that variation is missing from the training data. Add examples deliberately, but do not add the test drawing itself to the practice set."],
      maker: ["Met drie toetsvoorbeelden is elk getal erg onzeker. In echte projecten gebruikt men honderden toetsvoorbeelden per klasse, kruisvalidatie bij weinig data, en een verwarringsmatrix om te zien welke klassen door elkaar lopen.", "With three test examples every number is very uncertain. Real projects use hundreds of test examples per class, cross-validation when data is scarce, and a confusion matrix to see which classes get mixed up."]
    },
    {
      kop: ["Leg het uit aan iemand anders", "Explain it to someone else"],
      tekst: ["Je snapt iets pas echt als je het kunt uitleggen. Deel je project met een link en vertel iemand hoe het werkt: wat de voorbeelden zijn, waarom je tekeningen apart hield voor de toets, wat de gewichten doen en waarom het netwerk zich soms vergist. Kun je ook vertellen wat je zou veranderen om het beter te maken? Dan begrijp je hoe een netwerk leert.", "You only truly understand something when you can explain it. Share your project with a link and tell someone how it works: what the examples are, why you kept drawings apart for the test, what the weights do and why the network sometimes makes mistakes. Can you also say what you would change to make it better? Then you understand how a network learns."],
      bouwer: ["Een goede uitleg van een model noemt de data, het doel, de opbouw, hoe je hebt getoetst, de score en de bekende zwakke plekken. Makers schrijven dat op in een modelkaart.", "A good explanation of a model mentions the data, the goal, the build, how you tested, the score and the known weak spots. Makers write that down in a model card."],
      maker: ["Een modelkaart beschrijft het beoogde gebruik, de trainings- en evaluatiedata, de prestaties per groep, beperkingen en ethische overwegingen. Wil je verder: het hoofdstuk Onder de motorkap van AI rekent terugrekenen en aandacht helemaal uit.", "A model card describes the intended use, the training and evaluation data, performance per group, limitations and ethical considerations. Want to go further: the chapter Under the hood of AI works out backpropagation and attention completely."]
    }
  ],
  proef: {
    w: "eindproject",
    kop: ["Jouw project", "Your project"],
    tekst: ["Geef je drie soorten een naam, teken voorbeelden en bewaar ze om te oefenen of te toetsen. Train dan het netwerk. Je project blijft bewaard, en je kunt het delen met een link.", "Name your three kinds, draw examples and keep them for practising or testing. Then train the network. Your project is kept, and you can share it with a link."],
    opdracht: ["Train een netwerk op je eigen tekeningen en lees de uitslag van de toets.", "Train a network on your own drawings and read the result of the test."]
  },
  vragen: [
    {
      q: ["Waarom houd je tekeningen apart voor de toets?", "Why do you keep drawings apart for the test?"],
      opts: [
        ["Om te zien of het netwerk ook nieuwe tekeningen herkent", "To see whether the network recognises new drawings too"],
        ["Om sneller te trainen", "To train faster"],
        ["Omdat het netwerk ze anders vergeet", "Because otherwise the network forgets them"],
        ["Om de toets na een fout meteen als oefenset te gebruiken", "To use the test as training data immediately after a mistake"]
      ],
      a: 0,
      why: ["Wat het nooit zag, kan het niet uit zijn hoofd kennen.", "What it never saw, it cannot know by heart."]
    },
    {
      q: ["Oefenen 12/12 goed, toetsen 1/3. Wat is er aan de hand?", "Practice 12/12 right, test 1/3. What is going on?"],
      opts: [
        ["Het heeft de oefenvoorbeelden uit zijn hoofd geleerd", "It learned the practice examples by heart"],
        ["Het netwerk is kapot", "The network is broken"],
        ["Het heeft precies goed geleerd", "It learned exactly right"],
        ["De score op de toets is hoger dan die van oefenen", "The test score is higher than the training score"]
      ],
      a: 0,
      why: ["Dat heet overleren: meer en verschillendere voorbeelden helpen.", "That is called overfitting: more and more varied examples help."]
    },
    {
      q: ["Wat helpt het meest om nieuwe tekeningen goed te herkennen?", "What helps most to recognise new drawings well?"],
      opts: [
        ["Gevarieerde voorbeelden van elke soort", "Varied examples of each kind"],
        ["Tien keer dezelfde tekening", "The same drawing ten times"],
        ["Zo veel mogelijk rondes, wat er ook gebeurt", "As many rounds as possible, whatever happens"],
        ["De toetsvoorbeelden blijven oefenen tot de toetsscore goed is", "Keep practising on the test examples until the test score is good"]
      ],
      a: 0,
      why: ["Zo leert het het patroon, niet de puntjes.", "That way it learns the pattern, not the dots."]
    }
  ],
  kern: [
    ["Een AI maken begint met voorbeelden kiezen.", "Making an AI starts with choosing examples."],
    ["Houd toetsvoorbeelden apart, zodat je eerlijk ziet hoe goed het netwerk is.", "Keep test examples apart so you see fairly how good the network is."],
    ["Wie snapt hoe het werkt, kan de uitslag aan een ander uitleggen.", "If you understand how it works, you can explain the result to someone else."]
  ]
});
