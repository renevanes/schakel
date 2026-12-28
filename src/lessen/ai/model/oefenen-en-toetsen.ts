import { les } from '../../les.ts';

export default les({
  slug: "ai-oefenen-en-toetsen",
  titel: ["Oefenen en toetsen", "Practice and testing"],
  doel: ["Ontdek waarom je een AI toetst met voorbeelden die hij nog nooit zag.", "Discover why you test an AI with examples it has never seen."],
  leer: ["Een AI moet leren, niet uit zijn hoofd leren: daarom houd je toetsvoorbeelden apart.", "An AI must learn, not learn by heart: that is why you keep test examples apart."],
  kaarten: [
    {
      kop: ["Oefenen en toetsen apart", "Practice and test apart"],
      tekst: ["Makers van AI verdelen hun voorbeelden in twee stapels. Met de grootste stapel oefent het netwerk: de oefenvoorbeelden (trainingsdata). Een kleine stapel houden ze apart om te toetsen (testdata). Net als op school: de toets heeft andere sommen dan het oefenboek. Krijg je op de toets precies de sommen uit het boek, dan weet je alleen of iemand een goed geheugen heeft, niet of die kan rekenen.", "Makers of AI split their examples into two piles. The network practises with the biggest pile: the training data. A small pile is kept apart for testing: the test data. Just like at school: the test has different sums than the practice book. If the test has exactly the sums from the book, you only find out whether someone has a good memory, not whether they can do sums."],
      bouwer: ["Vaak is de verdeling ongeveer 80 procent trainingsdata en 20 procent testdata. Bij 1000 foto’s zijn dat er 800 om te oefenen en 200 om te toetsen. De verdeling moet toevallig zijn: staan alle katten vooraan in de lijst, dan oefent het model bijna alleen op katten.", "The split is often about 80 per cent training data and 20 per cent test data. With 1000 photos that is 800 to practise with and 200 to test with. The split must be random: if all the cats are at the front of the list, the model practises almost only on cats."],
      maker: ["Een gebruikelijke verdeling is 80 procent trainingsset en 20 procent testset, vaak met nog een validatieset om instellingen te kiezen. De testscore schat hoe goed het model het doet op nieuwe gegevens uit dezelfde verdeling.", "A common split is 80 percent training set and 20 percent test set, often with a validation set as well to choose settings. The test score estimates how well the model does on new data from the same distribution."]
    },
    {
      kop: ["Uit je hoofd leren", "Learning by heart"],
      tekst: ["Oefent een netwerk te lang met dezelfde voorbeelden, dan leert het ze uit zijn hoofd, met alle toevalligheden erbij. Stonden alle hondjes toevallig op gras, dan denkt het: gras is hond. Op de oefenvoorbeelden scoort het perfect, op nieuwe foto’s slechter. Dat heet overleren (overfitting). Het lijkt op iemand die de antwoorden van een oude toets leert, en dan vastloopt op de eerste nieuwe vraag.", "If a network practises too long with the same examples, it learns them by heart, with every coincidence included. If all the dogs happened to stand on grass, it thinks: grass means dog. On the practice examples it scores perfectly, on new photos worse. That is called overfitting. It is like someone who learns the answers to an old test, and then gets stuck on the first new question."],
      bouwer: ["Je herkent overleren aan twee getallen naast elkaar. Bijvoorbeeld: 99 procent goed op de trainingsdata en 71 procent op de testdata. Dat grote gat zegt dat het model de voorbeelden kent, maar het patroon niet. Zijn beide scores laag, dan heeft het juist te weinig geleerd.", "You recognise overfitting by two numbers side by side. For example: 99 per cent right on the training data and 71 per cent on the test data. That large gap says the model knows the examples but not the pattern. If both scores are low, it has learned too little instead."],
      maker: ["Bij overfitting daalt de trainingsfout verder terwijl de testfout weer stijgt. Het model is te flexibel voor de hoeveelheid data. Het tegenovergestelde, een model dat ook op de trainingsdata slecht scoort, heet onderfitting.", "With overfitting the training error keeps falling while the test error rises again. The model is too flexible for the amount of data. The opposite, a model that also scores badly on the training data, is called underfitting."]
    },
    {
      kop: ["Wat helpt", "What helps"],
      tekst: ["Meer voorbeelden, en voorbeelden die meer van elkaar verschillen: hondjes op gras, in de sneeuw en op de bank. Op tijd stoppen met oefenen, als de toetsscore niet meer stijgt. En altijd eerlijk toetsen, met voorbeelden die het netwerk nog nooit zag. Doet het het daar ook goed, dan zeg je: het generaliseert. Dat laatste is waar het om gaat, want nieuwe foto’s zijn er altijd.", "More examples, and examples that differ more: dogs on grass, in the snow and on the sofa. Stop practising in time, when the test score stops going up. And always test fairly, with examples the network has never seen. If it does well on those too, you say: it generalises. That last thing is what matters, because there are always new photos."],
      bouwer: ["Op tijd stoppen heet early stopping. Je kunt ook van één foto meer maken: spiegelen, een stukje draaien of iets donkerder. Dat heet data-augmentatie. Voor het model zijn dat andere getallen, maar een gespiegelde hond is nog steeds een hond, dus het label blijft gelijk.", "Stopping in time is called early stopping. You can also make more out of one photo: mirror it, turn it a little or make it slightly darker. That is called data augmentation. To the model those are different numbers, but a mirrored dog is still a dog, so the label stays the same."],
      maker: ["Hulpmiddelen tegen overfitting: meer data, data-augmentatie (foto’s draaien, spiegelen, bijsnijden), regularisatie zoals weight decay of dropout, en vroeg stoppen op basis van de validatieset. De testset gebruik je pas helemaal aan het eind.", "Tools against overfitting: more data, data augmentation (rotating, flipping, cropping photos), regularisation such as weight decay or dropout, and early stopping based on the validation set. The test set is used only at the very end."]
    },
    {
      kop: ["Een voorbeeld met getallen", "An example with numbers"],
      tekst: ["Een netwerk oefent op 1000 foto’s van honden en katten. Na 10 rondes heeft het 900 oefenfoto’s goed en 850 van 1000 toetsfoto’s. Na 50 rondes heeft het 995 oefenfoto’s goed, maar nog maar 780 toetsfoto’s. Het werd beter op wat het al kende, en slechter op wat nieuw is. De beste ronde om te stoppen lag dus eerder. Kijk dus naar de tweede score, niet naar de eerste.", "A network practises on 1000 photos of dogs and cats. After 10 rounds it gets 900 practice photos right and 850 of 1000 test photos. After 50 rounds it gets 995 practice photos right, but only 780 test photos. It got better at what it already knew, and worse at what is new. So the best round to stop was earlier. So look at the second score, not at the first."],
      bouwer: ["Trainingsnauwkeurigheid 90 procent en testnauwkeurigheid 85 procent na 10 epochs; 99,5 procent en 78 procent na 50 epochs. Het groeiende gat tussen de twee is het teken van overleren.", "Training accuracy 90 percent and test accuracy 85 percent after 10 epochs; 99.5 percent and 78 percent after 50 epochs. The growing gap between the two is the sign of overfitting."],
      maker: ["Men houdt een aparte validatieset bij om het stopmoment te kiezen (early stopping). De testset gebruik je pas helemaal aan het eind, één keer. Anders kies je ongemerkt instellingen die toevallig goed passen bij de testset.", "People keep a separate validation set to choose the moment to stop (early stopping). You use the test set only at the very end, once. Otherwise you unknowingly choose settings that happen to fit the test set."]
    },
    {
      kop: ["Een eerlijke toets", "A fair test"],
      tekst: ["Een toets is alleen eerlijk als hij lijkt op wat het model later echt tegenkomt. Oefent een netwerk alleen met foto’s van overdag, en toets je ook met foto’s van overdag, dan lijkt alles goed. Maar ’s avonds gaat het mis. Kies daarom toetsvoorbeelden die net zo gevarieerd zijn als de echte wereld: dag en nacht, binnen en buiten, groot en klein.", "A test is only fair if it resembles what the model will really meet later. If a network only practises with daytime photos, and you also test with daytime photos, everything looks fine. But in the evening it goes wrong. So choose test examples that are as varied as the real world: day and night, inside and outside, big and small."],
      bouwer: ["De testdata moet uit dezelfde soort situaties komen als het echte gebruik. Verschilt het echte gebruik van de trainingsdata, dan heet dat een verschuiving in de data. Een hoge toetsscore zegt dan weinig.", "The test data must come from the same kind of situations as real use. If real use differs from the training data, that is called a shift in the data. A high test score then says little."],
      maker: ["Distributieverschuiving (distribution shift) is een van de belangrijkste oorzaken van falende AI in de praktijk. Makers toetsen daarom ook op aparte, lastige sets en blijven het model meten nadat het in gebruik is.", "Distribution shift is one of the main causes of failing AI in practice. Makers therefore also test on separate, difficult sets and keep measuring the model after it is in use."]
    },
    {
      kop: ["Als de toets in het oefenboek staat", "When the test is in the practice book"],
      tekst: ["Soms staat een toetsvoorbeeld stiekem ook bij de oefenvoorbeelden, bijvoorbeeld twee keer dezelfde foto met een andere naam. Dan kent het model het antwoord al, en lijkt het beter dan het is. Dat heet lekken. Het is een van de meest gemaakte fouten bij het maken van AI. Je merkt het vaak pas als het model in het echt tegenvalt. Zoek daarom eerst op dubbele voorbeelden, voordat je de stapels verdeelt.", "Sometimes a test example secretly also appears among the practice examples, for example the same photo twice under a different name. Then the model already knows the answer, and seems better than it is. That is called leaking. It is one of the most common mistakes in making AI. You often only notice when the model disappoints in real life. So look for duplicate examples first, before you divide the piles."],
      bouwer: ["Een bekend voorbeeld: scans van dezelfde patiënt in de oefen- én de toetsstapel. Het model herkent dan de patiënt, niet de ziekte. Verdeel daarom per patiënt, niet per scan.", "A well-known example: scans of the same patient in both the practice and the test pile. The model then recognises the patient, not the disease. So split per patient, not per scan."],
      maker: ["Lekken kan ook ongemerkt: als je de gemiddelden voor het schalen van de invoer op alle data uitrekent, zit er al informatie uit de testset in. Bij taalmodellen staan toetsvragen soms op internet en dus in de trainingstekst.", "Leaking can also happen unnoticed: if you calculate the averages for scaling the input on all data, information from the test set is already in it. With language models test questions are sometimes on the internet and therefore in the training text."]
    },
    {
      kop: ["Hoeveel toetsvoorbeelden?", "How many test examples?"],
      tekst: ["Met 20 toetsvoorbeelden telt elke fout voor 5 procent. Of je model 85 of 90 procent haalt, kan dan net zo goed toeval zijn. Met 1000 voorbeelden telt één fout maar een tiende procent, en wordt de score veel betrouwbaarder. Meer toetsen kost wel meer voorbeelden die je niet kunt gebruiken om te oefenen. Een veelgebruikte verdeling is tachtig procent oefenen en twintig procent toetsen.", "With 20 test examples every mistake counts for 5 per cent. Whether your model gets 85 or 90 per cent may then just as well be chance. With 1000 examples one mistake counts for only a tenth of a per cent, and the score becomes much more reliable. More testing does cost more examples that you cannot use for practice. A common split is eighty per cent for practice and twenty per cent for testing."],
      bouwer: ["Een vuistregel: met 1000 toetsvoorbeelden en een score rond 90 procent ligt de echte score bijna zeker tussen 88 en 92 procent. Met 100 voorbeelden is dat al tussen 84 en 96.", "A rule of thumb: with 1000 test examples and a score around 90 per cent, the real score is almost certainly between 88 and 92 per cent. With 100 examples it is already between 84 and 96."],
      maker: ["De standaardfout van een score p op n voorbeelden is √(p(1 − p) / n). Voor p = 0,9 en n = 1000 is dat 0,0095; twee keer die marge geeft het betrouwbaarheidsinterval van ongeveer 95 procent.", "The standard error of a score p on n examples is √(p(1 − p) / n). For p = 0.9 and n = 1000 that is 0.0095; twice that margin gives the confidence interval of about 95 per cent."]
    },
    {
      kop: ["Om de beurt toetsen", "Testing in turns"],
      tekst: ["Heb je maar weinig voorbeelden, dan is een aparte toetsstapel duur. Een slimme truc: verdeel alles in vijf stapels. Oefen op vier, toets op de vijfde. Doe dat vijf keer, telkens met een andere toetsstapel. Zo is elk voorbeeld een keer toets geweest, en neem je het gemiddelde van de vijf scores. Het kost vijf keer zoveel rekenwerk, maar je gooit niets weg.", "If you have only a few examples, a separate test pile is costly. A clever trick: divide everything into five piles. Practise on four, test on the fifth. Do that five times, each time with a different test pile. That way every example has been a test once, and you take the average of the five scores. It takes five times as much calculating, but you waste nothing."],
      bouwer: ["Dat heet kruisvalidatie. Je ziet ook hoeveel de vijf scores verschillen: liggen ze ver uit elkaar, dan is je model of je data nog niet stabiel.", "That is called cross-validation. You also see how much the five scores differ: if they are far apart, your model or your data is not stable yet."],
      maker: ["Bij k-voudige kruisvalidatie train je k modellen. Voor grote netwerken is dat vaak te duur; daar gebruik je één vaste validatieset. Kies je met kruisvalidatie instellingen, houd dan toch een laatste testset apart.", "With k-fold cross-validation you train k models. For big networks that is often too costly; there you use one fixed validation set. If you choose settings with cross-validation, still keep a final test set apart."]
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
