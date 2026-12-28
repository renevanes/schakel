import { les } from '../../les.ts';

export default les({
  slug: "ai-maat-te-klein-te-groot",
  titel: ["Te klein, te groot of precies goed", "Too small, too big or just right"],
  doel: ["Train netwerken van verschillende grootte op gegevens met foutjes erin en zie wat er misgaat.", "Train networks of different sizes on data with mistakes in it and see what goes wrong."],
  leer: ["Een te klein netwerk doet het al bij het oefenen slecht. Een groot netwerk met weinig voorbeelden doet het bij het oefenen perfect en op nieuwe voorbeelden veel minder. Kies de kleinste die op nieuwe voorbeelden goed genoeg is.", "A network that is too small already does badly on the practice examples. A big network with few examples does perfectly on them and much worse on new examples. Choose the smallest one that is good enough on new examples."],
  kaarten: [
    {
      kop: ["Een kring met foutjes erin", "A circle with mistakes in it"],
      tekst: ["We hebben een vlak met punten. Binnen een kring is het antwoord ja, daarbuiten nee. Het netwerk ziet alleen losse punten en moet de kring zelf ontdekken. Er is één gemene streep door de rekening: bij ongeveer één op de acht oefenpunten staat het verkeerde antwoord. Zo gaat het in het echt ook. Mensen vergissen zich en metingen zitten er soms naast.", "We have a plane with points. Inside a circle the answer is yes, outside it no. The network only sees separate points and has to discover the circle itself. There is one nasty catch: at about one in eight practice points the wrong answer is written down. That is how it goes in real life too. People make mistakes and measurements are sometimes off."],
      bouwer: ["Een goed netwerk moet hier dus iets lastigs doen. Het moet de kring leren, maar de foutjes juist niet. Op de toets staan 300 nieuwe punten met het goede antwoord. Daar zie je of het de kring echt vond.", "So a good network has to do something tricky here. It must learn the circle, but not the mistakes. The test has 300 new points with the right answer. There you see whether it really found the circle."],
      maker: ["Kans op een omgedraaid antwoord: 0,12. Met zulke ruis zou een model dat de kring perfect kent bij het oefenen op ongeveer 88 procent uitkomen. Haalt een netwerk 100 procent bij het oefenen, dan leerde het de ruis mee.", "Chance of a flipped answer: 0.12. With such noise a model that knows the circle perfectly would reach about 88 percent on the practice points. If a network gets 100 percent there, it learned the noise as well."]
    },
    {
      kop: ["Te klein", "Too small"],
      tekst: ["Eén neuron trekt één rechte grens. Daar maak je geen kring van. Met negentig oefenpunten haalt zo’n netwerk 70 van de 100 bij het oefenen en 61 op de toets. Twee neuronen halen 82 en 73. Aan het oefenen zie je het al: het netwerk kan de voorbeelden die het steeds terugziet niet eens goed krijgen. Langer trainen helpt dan niet. Het heeft te weinig bochten.", "One neuron draws one straight border. You cannot make a circle out of that. With ninety practice points such a network gets 70 out of 100 while practising and 61 on the test. Two neurons get 82 and 73. You can already see it during practice: the network cannot even get right the examples it sees again and again. Training longer does not help then. It has too few bends."],
      bouwer: ["Dit heet onderpassen (underfitting). Het kenmerk is dat oefenen en toets allebei slecht zijn. Komt dat door de bouw of door te kort trainen? Kijk naar de foutlijn: is die al vlak, dan is de bouw het probleem.", "This is called underfitting. The sign is that practice and test are both bad. Is that because of the build or because of training too briefly? Look at the error line: if it is already flat, the build is the problem."],
      maker: ["In termen van fout: veel vertekening (bias), weinig spreiding (variance). Vijf keer opnieuw trainen gaf voor één neuron op de toets 59 tot 64 procent: steeds hetzelfde soort fout.", "In terms of error: high bias, low variance. Training five times over gave 59 to 64 percent on the test for one neuron: the same kind of error every time."]
    },
    {
      kop: ["Precies genoeg", "Just enough"],
      tekst: ["Vanaf drie neuronen kan het netwerk een gebied omsluiten. Met drie haalt het gemiddeld 84 op de toets, met vijf 92. Bij het oefenen haalt het er 90. Dat is lager dan op de toets, en dat hoort zo: in de oefenpunten zitten foutjes, en die leerde het netwerk gelukkig niet. Met vijf neuronen heeft het 21 parameters. Kleiner kan niet, groter hoeft niet.", "From three neurons on the network can enclose an area. With three it gets 84 on the test on average, with five 92. On the practice points it gets 90. That is lower than on the test, and that is how it should be: there are mistakes in the practice points, and luckily the network did not learn those. With five neurons it has 21 parameters. Smaller is not possible, larger is not needed."],
      bouwer: ["Drie neuronen is net genoeg om een gebied te sluiten, maar dan moet alles meezitten. Van de vijf pogingen haalde er één maar 69. Een paar neuronen extra maken het trainen makkelijker, omdat er meer manieren zijn om goed uit te komen.", "Three neurons is just enough to close an area, but then everything has to go right. Of the five attempts one got only 69. A few extra neurons make training easier, because there are more ways to end up well."],
      maker: ["Wat een netwerk kan uitdrukken en wat het trainen vindt zijn twee verschillende dingen. Een ruimer netwerk heeft meer goede oplossingen, dus een willekeurig begin komt vaker bij een ervan uit.", "What a network can express and what training finds are two different things. A roomier network has more good solutions, so a random start ends up at one of them more often."]
    },
    {
      kop: ["Te groot voor te weinig voorbeelden", "Too big for too few examples"],
      tekst: ["Nu geven we maar dertig oefenpunten in plaats van negentig. Een netwerk met twaalf neuronen heeft 49 parameters, meer dan er punten zijn. Het haalt bij het oefenen 100 van de 100. Klinkt geweldig, maar op de toets zijn het er 81. Het heeft ook de verkeerde antwoorden uit het hoofd geleerd, met een grillige grens om elk foutje heen. Meer punten hadden dat voorkomen.", "Now we give only thirty practice points instead of ninety. A network with twelve neurons has 49 parameters, more than there are points. On the practice points it gets 100 out of 100. Sounds great, but on the test it is 81. It has also learned the wrong answers by heart, with a jagged border around every mistake. More points would have prevented that."],
      bouwer: ["Dit heet overleren (overfitting). Het kenmerk is het gat: oefenen veel beter dan de toets. Het beste middel is hier niet een kleiner netwerk, maar meer voorbeelden. Met negentig punten haalt hetzelfde netwerk 90 op de toets.", "This is called overfitting. The sign is the gap: practice much better than the test. The best cure here is not a smaller network, but more examples. With ninety points the same network gets 90 on the test."],
      maker: ["Weinig vertekening, veel spreiding: over vijf pogingen liep de toets van 75 tot 90 procent. Andere middelen: gewichten klein houden (L2), neuronen tijdelijk uitzetten (dropout) of op tijd stoppen.", "Low bias, high variance: over five attempts the test ran from 75 to 90 percent. Other cures: keeping weights small (L2), switching neurons off for a while (dropout) or stopping in time."]
    },
    {
      kop: ["Groot is niet altijd fout", "Big is not always wrong"],
      tekst: ["Je zou denken: hoe groter, hoe slechter. Zo simpel is het niet. Met negentig punten doen vijf en twaalf neuronen het bijna even goed. Bij heel grote modellen zien onderzoekers zelfs dat veel groter dan nodig soms weer beter wordt. Waarom kies je dan toch klein? Omdat klein sneller rekent, minder stroom kost en minder geheugen vraagt. Is de uitslag gelijk, dan wint de kleinste.", "You would think: the bigger, the worse. It is not that simple. With ninety points five and twelve neurons do almost equally well. With very big models researchers even see that much bigger than needed sometimes gets better again. So why choose small anyway? Because small calculates faster, uses less power and needs less memory. If the result is equal, the smallest wins."],
      bouwer: ["Zet daarom de grootte naast de toets in een tabel en zoek waar de lijn vlak wordt. Hier is dat bij vijf neuronen. Alles daarna kost meer en levert niets op.", "So put the size next to the test in a table and look for where the line becomes flat. Here that is at five neurons. Everything after that costs more and brings nothing."],
      maker: ["Het verschijnsel heet dubbele daling (double descent): rond het punt waarop een model alle oefenvoorbeelden net kan onthouden piekt de toetsfout, en daarna daalt hij weer. Daarom is parameters per voorbeeld alleen geen goede maat voor overleren.", "The phenomenon is called double descent: around the point where a model can just remember all practice examples the test error peaks, and after that it drops again. That is why parameters per example alone is not a good measure of overfitting."]
    }
  ],
  proef: {
    w: "maatkring",
    kop: ["Proefje: zoek de goede grootte", "Try it: find the right size"],
    tekst: ["Kies hoeveel neuronen en hoeveel oefenpunten. Train, en vergelijk in de tabel het oefenen met de toets.", "Choose how many neurons and how many practice points. Train, and compare practice with the test in the table."],
    opdracht: ["Zoek één netwerk dat te klein is en één dat de foutjes uit het hoofd leert.", "Find one network that is too small and one that learns the mistakes by heart."]
  },
  vragen: [
    {
      q: ["Een netwerk haalt 71 van de 100 bij het oefenen en 69 op de toets. De foutlijn is al lang vlak. Wat is er aan de hand?", "A network gets 71 out of 100 on the practice points and 69 on the test. The error line has been flat for a long time. What is going on?"],
      opts: [
        ["Het netwerk is te klein", "The network is too small"],
        ["Het leerde de voorbeelden uit het hoofd", "It learned the examples by heart"],
        ["Er zijn te veel neuronen voor deze vraag", "There are too many neurons for this question"],
        ["De toets is veel makkelijker dan het oefenen", "The test is much easier than the practice"]
      ],
      a: 0,
      why: ["Oefenen en toets zijn allebei slecht, en langer trainen helpt niet meer. Dan mist het netwerk bochten.", "Practice and test are both bad, and longer training no longer helps. Then the network lacks bends."]
    },
    {
      q: ["Een netwerk haalt 100 bij het oefenen en 78 op de toets. Wat helpt het meest?", "A network gets 100 on the practice points and 78 on the test. What helps the most?"],
      opts: [
        ["Meer voorbeelden", "More examples"],
        ["Een laag erbij zetten", "Adding a layer"],
        ["Nog langer trainen", "Training even longer"],
        ["De toets makkelijker maken", "Making the test easier"]
      ],
      a: 0,
      why: ["Een groot gat tussen oefenen en toets wijst op uit het hoofd leren. Meer voorbeelden maken dat lastiger.", "A big gap between practice and test points to learning by heart. More examples make that harder."]
    },
    {
      q: ["Twee netwerken doen het op de toets even goed. Welke kies je?", "Two networks do equally well on the test. Which do you choose?"],
      opts: [
        ["De kleinste", "The smallest"],
        ["De grootste", "The biggest"],
        ["De diepste", "The deepest"],
        ["Die het langst trainde", "The one that trained longest"]
      ],
      a: 0,
      why: ["De kleinste rekent sneller en kost minder stroom en geheugen, met dezelfde uitslag.", "The smallest calculates faster and uses less power and memory, with the same result."]
    }
  ],
  kern: [
    ["Oefenen én toets slecht: het netwerk is te klein.", "Practice and test both bad: the network is too small."],
    ["Oefenen perfect, toets slecht: het leerde uit het hoofd.", "Practice perfect, test bad: it learned by heart."],
    ["Bij een gelijke uitslag wint de kleinste.", "With an equal result the smallest wins."]
  ]
});
