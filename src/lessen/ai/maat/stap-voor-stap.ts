import { les } from '../../les.ts';

export default les({
  slug: "ai-maat-stap-voor-stap",
  titel: ["De goede grootte zoeken", "Finding the right size"],
  doel: ["Volg de stappen waarmee makers het aantal lagen en neuronen vinden, zonder zichzelf voor de gek te houden.", "Follow the steps makers use to find the number of layers and neurons, without fooling themselves."],
  leer: ["Begin met een simpel netwerk, verander één ding tegelijk en vergelijk op voorbeelden die je apart hield. Herhaal een paar keer met andere begingetallen. Gebruik de echte toets maar één keer, helemaal aan het eind.", "Start with a simple network, change one thing at a time and compare on examples you kept apart. Repeat a few times with different starting numbers. Use the real test only once, at the very end."],
  kaarten: [
    {
      kop: ["Verdeel eerst je voorbeelden", "First divide your examples"],
      tekst: ["Je gaat straks veel netwerken vergelijken. Daarvoor heb je drie stapels nodig. Met de eerste oefent het netwerk. Met de tweede kies jij: welke bouw deed het het best? De derde is de toets, en die leg je weg tot het eind. Zou je kiezen met de toets, dan zoek je net zo lang tot er een toevallig hoog getal uit rolt. Dan klopt je toets niet meer.", "You are about to compare many networks. For that you need three piles. With the first the network practises. With the second you choose: which build did best? The third is the test, and you put it away until the end. If you chose with the test, you would keep searching until a high number happens to roll out. Then your test is no longer right."],
      bouwer: ["Een gewone verdeling is zeventig, vijftien en vijftien van de honderd. De tweede stapel heet de validatieset. Bij heel weinig voorbeelden wissel je de stapels om de beurt, zodat elk voorbeeld een keer meetelt bij het kiezen.", "A common split is seventy, fifteen and fifteen out of a hundred. The second pile is called the validation set. With very few examples you take turns with the piles, so that every example counts once for choosing."],
      maker: ["Kies je uit k bouwplannen met dezelfde validatieset, dan is de beste score vertekend: het maximum van k ruizige metingen ligt boven de echte waarde. Daarom rapporteer je de toets, niet de validatie. Bij weinig data: kruisvalidatie met 5 of 10 delen.", "If you choose from k builds with the same validation set, the best score is biased: the maximum of k noisy measurements lies above the true value. That is why you report the test, not the validation. With little data: cross-validation with 5 or 10 folds."]
    },
    {
      kop: ["Begin met iets simpels", "Start with something simple"],
      tekst: ["Begin zo klein als je durft, zelfs zonder verborgen laag. Het geeft je een getal om te verslaan. Haalt de simpelste al 88 van de 100, dan weet je dat een groot netwerk hooguit nog 12 kan winnen. En doet je mooie netwerk het slechter dan het simpele, dan zit er ergens een fout. Veel makers slaan deze stap over en hebben er later spijt van.", "Start as small as you dare, even without a hidden layer. It gives you a number to beat. If the simplest already gets 88 out of 100, you know a big network can gain at most 12 more. And if your beautiful network does worse than the simple one, there is a mistake somewhere. Many makers skip this step and regret it later."],
      bouwer: ["Kijk ook wat je haalt zonder te leren. Is 90 van de 100 berichten geen spam, dan heeft een model dat altijd geen spam zegt er al 90 goed. Pas daarboven begint het echte werk.", "Also look at what you get without learning. If 90 out of 100 messages are not spam, a model that always says not spam already gets 90 right. Only above that does the real work begin."],
      maker: ["Dit getal heet de basislijn (baseline). Handig als eerste reeks: altijd de meest voorkomende klasse, daarna een lineair of logistisch model, daarna één verborgen laag.", "This number is called the baseline. A handy first series: always the most common class, then a linear or logistic model, then one hidden layer."]
    },
    {
      kop: ["Verander één ding tegelijk", "Change one thing at a time"],
      tekst: ["Je zet er een laag bij, maakt de stappen kleiner en traint langer. Het gaat beter! Maar waardoor? Dat weet je niet, want je veranderde drie dingen. Verander er daarom één. Laat de rest precies gelijk. Schrijf elke poging op: de bouw, het aantal parameters en de uitslag. Het logboek in het Modellenlab doet dat vanzelf voor je. Later weet je nog precies waarom je iets koos.", "You add a layer, make the steps smaller and train longer. It goes better! But why? You do not know, because you changed three things. So change one. Keep the rest exactly the same. Write down every attempt: the build, the number of parameters and the result. The logbook in the Model lab does that for you. Later you still know exactly why you chose something."],
      bouwer: ["Spring bij de grootte met grote stappen: 2, 4, 8, 16, 32. Het verschil tussen 16 en 17 neuronen zie je toch niet boven het toeval uit. Heb je gevonden tussen welke twee het omslaat, dan kun je daar fijner zoeken.", "With the size, take big leaps: 2, 4, 8, 16, 32. You will not see the difference between 16 and 17 neurons above the chance anyway. Once you have found between which two it tips, you can search more finely there."],
      maker: ["Eén valkuil: het beste leertempo hangt af van de bouw. Houd je het leertempo vast, dan benadeel je sommige bouwplannen. Bij een serieuze vergelijking zoek je daarom per bouwplan opnieuw het leertempo.", "One pitfall: the best learning rate depends on the build. If you keep the learning rate fixed, you put some builds at a disadvantage. So in a serious comparison you search for the learning rate again for each build."]
    },
    {
      kop: ["Reken op toeval", "Expect chance"],
      tekst: ["Train hetzelfde netwerk twee keer en je krijgt twee uitslagen. De begingetallen zijn immers anders. In de les over breder en dieper liep één bouw van 62 tot 74 van de 100, alleen door toeval. Vind je een verschil van twee punten, wees dan niet te snel blij. Train elke bouw een paar keer en vergelijk de gemiddelden. Vijf keer is een mooi begin.", "Train the same network twice and you get two results. After all, the starting numbers differ. In the lesson about wider and deeper one build ran from 62 to 74 out of 100, purely by chance. If you find a difference of two points, do not cheer too soon. Train each build a few times and compare the averages. Five times is a good start."],
      bouwer: ["Drie keer is weinig, vijf keer is al veel beter. Kijk ook naar het verschil tussen de beste en de slechtste poging. Een bouw die altijd 85 haalt, is vaak prettiger dan een die de ene keer 92 en de andere keer 70 haalt.", "Three times is little, five times is already much better. Also look at the difference between the best and the worst attempt. A build that always gets 85 is often nicer than one that gets 92 one time and 70 the next."],
      maker: ["Met n starts en spreiding s is de standaardfout s/√n. Bij s = 4 punten en n = 5 is dat 1,8. Een verschil tussen twee gemiddelden van minder dan ongeveer 5 punten is dan nog goed te verklaren door toeval.", "With n starts and spread s the standard error is s/√n. With s = 4 points and n = 5 that is 1.8. A difference between two averages of less than about 5 points can then still be explained by chance."]
    },
    {
      kop: ["Wanneer stop je?", "When do you stop?"],
      tekst: ["Je kunt eeuwig blijven zoeken. Spreek daarom van tevoren af wanneer het goed genoeg is. Bijvoorbeeld: beter dan nu, en snel genoeg voor een telefoon. Wordt een groter netwerk twee keer achter elkaar niet beter, dan houd je op. Dan haal je de derde stapel tevoorschijn en doe je de toets, één keer. Dat getal vertel je aan anderen. Daarna kijk je er niet meer naar.", "You could keep searching forever. So agree beforehand when it is good enough. For example: better than now, and fast enough for a phone. If a bigger network does not get better twice in a row, you stop. Then you take out the third pile and do the test, once. That is the number you tell others. After that you do not look at it again."],
      bouwer: ["Zit je vast terwijl de uitslag nog niet goed genoeg is? Kijk dan naar de voorbeelden die fout gaan. Vaak ligt het niet aan de grootte, maar aan rommelige gegevens of aan een meting die ontbreekt.", "Are you stuck while the result is not good enough yet? Then look at the examples that go wrong. Often it is not the size, but messy data or a measurement that is missing."],
      maker: ["Automatisch zoeken kan ook: willekeurig proberen, of slechte pogingen vroeg afbreken en de tijd aan de beste geven. Het principe blijft hetzelfde, en ook dan telt de toets maar één keer.", "Automatic search is possible too: trying at random, or breaking off bad attempts early and giving the time to the best ones. The principle stays the same, and even then the test counts only once."]
    }
  ],
  proef: {
    w: "ai-maat-stap-voor-stap-p",
    kop: ["Proefje: zet de zoektocht op volgorde", "Try it: put the search in order"],
    tekst: ["Tik de stappen aan in de volgorde waarin een zorgvuldige maker ze doet.", "Tap the steps in the order in which a careful maker does them."],
    opdracht: ["Waar hoort de toets, en waarom daar?", "Where does the test belong, and why there?"]
  },
  vragen: [
    {
      q: ["Waarom kies je de bouw niet met de echte toets?", "Why don’t you choose the build with the real test?"],
      opts: [
        ["Dan kies je op toeval en klopt de toets niet meer", "Then you choose by chance and the test is no longer right"],
        ["De toets heeft altijd veel te weinig voorbeelden om iets mee te doen", "The test always has far too few examples to do anything with"],
        ["Een netwerk mag nieuwe voorbeelden nooit zien", "A network may never see new examples"],
        ["De toets werkt alleen bij netwerken zonder lagen", "The test only works for networks without layers"]
      ],
      a: 0,
      why: ["Van veel pogingen is er altijd een die toevallig goed uitvalt. Houd de toets daarom apart tot het eind.", "Out of many attempts there is always one that happens to turn out well. So keep the test apart until the end."]
    },
    {
      q: ["Je zet er een laag bij en maakt ook de leerstap kleiner. De uitslag wordt beter. Wat weet je nu?", "You add a layer and also make the learning step smaller. The result gets better. What do you know now?"],
      opts: [
        ["Niet welke van de twee hielp", "Not which of the two helped"],
        ["Dat de extra laag het verschil maakte", "That the extra layer made the difference"],
        ["Dat de kleinere stap het verschil maakte", "That the smaller step made the difference"],
        ["Dat je nog een laag erbij moet zetten", "That you should add another layer"]
      ],
      a: 0,
      why: ["Verander één ding tegelijk, dan weet je waar het door komt.", "Change one thing at a time, then you know what causes it."]
    },
    {
      q: ["Waarom train je eerst een heel simpel netwerk?", "Why do you train a very simple network first?"],
      opts: [
        ["Het geeft een getal om te verslaan", "It gives a number to beat"],
        ["Het groeit daarna vanzelf tot het groot genoeg is", "It then grows by itself until it is big enough"],
        ["Een groot netwerk begint altijd met een klein", "A big network always starts with a small one"],
        ["Zo hoef je later geen toets meer te doen", "That way you need no test later on"]
      ],
      a: 0,
      why: ["Zonder zo’n lat weet je niet of een groter netwerk zijn moeite waard is.", "Without such a bar you do not know whether a bigger network is worth the effort."]
    }
  ],
  kern: [
    ["Drie stapels: oefenen, kiezen en toetsen.", "Three piles: practise, choose and test."],
    ["Verander één ding tegelijk en schrijf het op.", "Change one thing at a time and write it down."],
    ["Een klein verschil kan toeval zijn: herhaal.", "A small difference can be chance: repeat."]
  ]
});
