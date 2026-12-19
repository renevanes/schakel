import { les } from '../../les';

export default les({
  slug: "ai-oefenen-en-toetsen",
  titel: ["Oefenen en toetsen", "Practice and testing"],
  doel: ["Ontdek waarom je een AI toetst met voorbeelden die hij nog nooit zag.", "Discover why you test an AI with examples it has never seen."],
  leer: ["Een AI moet leren, niet uit zijn hoofd leren: daarom houd je toetsvoorbeelden apart.", "An AI must learn, not learn by heart: that is why you keep test examples apart."],
  kaarten: [
    {
      kop: ["Oefenen en toetsen apart", "Practice and test apart"],
      tekst: ["Makers van AI verdelen hun voorbeelden in twee stapels. Met de grootste stapel oefent het netwerk: de oefenvoorbeelden (trainingsdata). Een kleine stapel houden ze apart om te toetsen (testdata). Net als op school: de toets heeft andere sommen dan het oefenboek.", "Makers of AI split their examples into two piles. The network practises with the biggest pile: the training data. A small pile is kept apart for testing: the test data. Just like at school: the test has different sums than the practice book."],
      bouwer: ["Makers verdelen hun dataset in twee stapels. Met de grootste stapel traint het model: de trainingsdata. Een kleinere stapel houden ze apart als testdata. Zo toets je met voorbeelden die het model nooit zag.", "Makers split their dataset into two piles. The model trains on the biggest pile: the training data. They keep a smaller pile apart as test data. That way you test with examples the model never saw."],
      maker: ["Een gebruikelijke verdeling is 80 procent trainingsset en 20 procent testset, vaak met nog een validatieset om instellingen te kiezen. De testscore schat hoe goed het model het doet op nieuwe gegevens uit dezelfde verdeling.", "A common split is 80 percent training set and 20 percent test set, often with a validation set as well to choose settings. The test score estimates how well the model does on new data from the same distribution."]
    },
    {
      kop: ["Uit je hoofd leren", "Learning by heart"],
      tekst: ["Oefent een netwerk te lang met dezelfde voorbeelden, dan leert het ze uit zijn hoofd, met alle toevalligheden erbij. Stonden alle hondjes toevallig op gras, dan denkt het: gras is hond. Op de oefenvoorbeelden scoort het perfect, op nieuwe foto’s slechter. Dat heet overleren (overfitting).", "If a network practises too long with the same examples, it learns them by heart, with every coincidence included. If all the dogs happened to stand on grass, it thinks: grass means dog. On the practice examples it scores perfectly, on new photos worse. That is called overfitting."],
      bouwer: ["Traint een model te lang op dezelfde voorbeelden, dan leert het ze uit zijn hoofd, met toevalligheden erbij: alle honden stonden op gras, dus gras is hond. Op de trainingsdata scoort het perfect, op de testdata slechter. Dat heet overleren (overfitting).", "If a model trains too long on the same examples, it learns them by heart, accidents included: all dogs stood on grass, so grass means dog. It scores perfectly on the training data and worse on the test data. That is called overfitting."],
      maker: ["Bij overfitting daalt de trainingsfout verder terwijl de testfout weer stijgt. Het model is te flexibel voor de hoeveelheid data. Het tegenovergestelde, een model dat ook op de trainingsdata slecht scoort, heet onderfitting.", "With overfitting the training error keeps falling while the test error rises again. The model is too flexible for the amount of data. The opposite, a model that also scores badly on the training data, is called underfitting."]
    },
    {
      kop: ["Wat helpt", "What helps"],
      tekst: ["Meer voorbeelden, en voorbeelden die meer van elkaar verschillen: hondjes op gras, in de sneeuw en op de bank. Op tijd stoppen met oefenen, als de toetsscore niet meer stijgt. En altijd eerlijk toetsen, met voorbeelden die het netwerk nog nooit zag. Doet het het daar ook goed, dan zeg je: het generaliseert.", "More examples, and examples that differ more: dogs on grass, in the snow and on the sofa. Stop practising in time, when the test score stops going up. And always test fairly, with examples the network has never seen. If it does well on those too, you say: it generalises."],
      bouwer: ["Meer en gevarieerdere trainingsdata helpt: honden op gras, in de sneeuw en op de bank. Stop met trainen als de testscore niet meer stijgt. En toets altijd eerlijk, met voorbeelden die het model nooit zag.", "More and more varied training data helps: dogs on grass, in the snow and on the sofa. Stop training when the test score no longer rises. And always test fairly, with examples the model never saw."],
      maker: ["Hulpmiddelen tegen overfitting: meer data, data-augmentatie (foto’s draaien, spiegelen, bijsnijden), regularisatie zoals weight decay of dropout, en vroeg stoppen op basis van de validatieset. De testset gebruik je pas helemaal aan het eind.", "Tools against overfitting: more data, data augmentation (rotating, flipping, cropping photos), regularisation such as weight decay or dropout, and early stopping based on the validation set. The test set is used only at the very end."]
    },
    {
      kop: ["Een voorbeeld met getallen", "An example with numbers"],
      tekst: ["Een netwerk oefent op 1000 foto’s van honden en katten. Na 10 rondes heeft het 900 oefenfoto’s goed en 850 van 1000 toetsfoto’s. Na 50 rondes heeft het 995 oefenfoto’s goed, maar nog maar 780 toetsfoto’s. Het werd beter op wat het al kende, en slechter op wat nieuw is. De beste ronde om te stoppen lag dus eerder.", "A network practises on 1000 photos of dogs and cats. After 10 rounds it gets 900 practice photos right and 850 of 1000 test photos. After 50 rounds it gets 995 practice photos right, but only 780 test photos. It got better at what it already knew, and worse at what is new. So the best round to stop was earlier."],
      bouwer: ["Trainingsnauwkeurigheid 90 procent en testnauwkeurigheid 85 procent na 10 epochs; 99,5 procent en 78 procent na 50 epochs. Het groeiende gat tussen de twee is het teken van overleren.", "Training accuracy 90 percent and test accuracy 85 percent after 10 epochs; 99.5 percent and 78 percent after 50 epochs. The growing gap between the two is the sign of overfitting."],
      maker: ["Men houdt een aparte validatieset bij om het stopmoment te kiezen (early stopping). De testset gebruik je pas helemaal aan het eind, één keer. Anders kies je ongemerkt instellingen die toevallig goed passen bij de testset.", "People keep a separate validation set to choose the moment to stop (early stopping). You use the test set only at the very end, once. Otherwise you unknowingly choose settings that happen to fit the test set."]
    },
    {
      kop: ["Een eerlijke toets", "A fair test"],
      tekst: ["Een toets is alleen eerlijk als hij lijkt op wat het model later echt tegenkomt. Oefent een netwerk alleen met foto’s van overdag, en toets je ook met foto’s van overdag, dan lijkt alles goed. Maar ’s avonds gaat het mis. Kies daarom toetsvoorbeelden die net zo gevarieerd zijn als de echte wereld: dag en nacht, binnen en buiten, groot en klein.", "A test is only fair if it resembles what the model will really meet later. If a network only practises with daytime photos, and you also test with daytime photos, everything looks fine. But in the evening it goes wrong. So choose test examples that are as varied as the real world: day and night, inside and outside, big and small."],
      bouwer: ["De testdata moet uit dezelfde soort situaties komen als het echte gebruik. Verschilt het echte gebruik van de trainingsdata, dan heet dat een verschuiving in de data. Een hoge toetsscore zegt dan weinig.", "The test data must come from the same kind of situations as real use. If real use differs from the training data, that is called a shift in the data. A high test score then says little."],
      maker: ["Distributieverschuiving (distribution shift) is een van de belangrijkste oorzaken van falende AI in de praktijk. Makers toetsen daarom ook op aparte, lastige sets en blijven het model meten nadat het in gebruik is.", "Distribution shift is one of the main causes of failing AI in practice. Makers therefore also test on separate, difficult sets and keep measuring the model after it is in use."]
    }
  ],
  proef: {
    w: "toetsen",
    kop: ["Proefje: wanneer stop je?", "Try it: when do you stop?"],
    tekst: ["Een netwerk leert hondjes en katten uit elkaar houden. Schuif door de oefenrondes en kijk naar twee scores: op de oefenfoto’s en op nieuwe toetsfoto’s.", "A network learns to tell dogs and cats apart. Slide through the practice rounds and watch two scores: on the practice photos and on new test photos."],
    opdracht: ["Kies de oefenronde waarbij het netwerk het best is op nieuwe foto’s.", "Choose the practice round where the network is best on new photos."]
  },
  vragen: [
    {
      q: ["Waarom toets je een AI met voorbeelden die hij nog nooit zag?", "Why do you test an AI with examples it has never seen?"],
      opts: [
        ["Anders weet je niet of hij het snapt of uit zijn hoofd kent", "Otherwise you don’t know if it understands or knows it by heart"],
        ["Dat gaat sneller", "That is faster"],
        ["Oude voorbeelden gaan kapot", "Old examples wear out"],
        ["Dan kan het model tijdens de toets de antwoorden meteen opslaan als oefenmateriaal", "Then the model can immediately store the test answers as training examples"]
      ],
      a: 0,
      why: ["Alleen nieuwe voorbeelden laten zien of hij het ook buiten het oefenboek kan.", "Only new examples show whether it can do it outside the practice book too."]
    },
    {
      q: ["Oefenscore 100%, toetsscore 60%. Wat is er aan de hand?", "Practice score 100%, test score 60%. What is going on?"],
      opts: [
        ["Het netwerk heeft de oefenvoorbeelden uit zijn hoofd geleerd", "The network has learned the practice examples by heart"],
        ["Het netwerk is perfect", "The network is perfect"],
        ["De toets is te makkelijk", "The test is too easy"],
        ["De oefenscore bewijst dat alle nieuwe voorbeelden ook goed zijn", "The training score proves that all new examples are also right"]
      ],
      a: 0,
      why: ["Dat is overleren: goed op wat het kent, slecht op wat nieuw is.", "That is overfitting: good at what it knows, bad at what is new."]
    },
    {
      q: ["Welke twee dingen helpen tegen overleren?", "Which two things help against overfitting?"],
      opts: [
        ["Met meer voorbeelden oefenen", "Practising with more examples"],
        ["Voorbeelden die meer van elkaar verschillen", "Examples that differ more from each other"],
        ["Langer oefenen met dezelfde voorbeelden", "Practising longer with the same examples"],
        ["Dezelfde voorbeelden in een andere volgorde", "The same examples in a different order"]
      ],
      a: [0, 1],
      why: ["Met meer en verschillende voorbeelden leert het netwerk wat echt telt, niet de toevalligheden. Langer of in een andere volgorde oefenen met dezelfde voorbeelden maakt het uit je hoofd leren juist erger.", "With more and more varied examples the network learns what really counts, not the coincidences. Practising longer or in a different order with the same examples makes learning by heart worse."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Voorbeelden gaan in twee stapels: oefenvoorbeelden en toetsvoorbeelden.", "Examples go into two piles: training examples and test examples."],
    ["Oefent een model te lang op dezelfde voorbeelden, dan leert het ze uit zijn hoofd.", "If a model trains too long on the same examples, it learns them by heart."],
    ["Een toets is alleen eerlijk als hij lijkt op wat het model later echt tegenkomt.", "A test is only fair if it resembles what the model will really meet later."]
  ]
});
