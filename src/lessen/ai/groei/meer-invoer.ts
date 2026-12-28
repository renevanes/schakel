import { les } from '../../les.ts';

export default les({
  slug: "ai-groei-meer-invoer",
  titel: ["Meer invoer, of te veel", "More input, or too much"],
  doel: ["Geef een model naast de afstand ook de wind, en ontdek waarom nog meer invoer het soms slechter maakt.", "Give a model the wind as well as the distance, and discover why even more input sometimes makes it worse."],
  leer: ["Een model wordt beter van invoer die echt iets met het antwoord te maken heeft. Invoer die er niets mee te maken heeft, maakt de fout bij het oefenen kleiner maar op de toets groter. Daarom kies je invoer op de toets, niet op het oefenen.", "A model gets better with input that really has something to do with the answer. Input that has nothing to do with it makes the error during practice smaller but larger in the test. That is why you choose input by the test, not by the practice."],
  kaarten: [
    {
      kop: ["Eén getal is niet genoeg", "One number is not enough"],
      tekst: ["Een model dat je fietstijd voorspelt uit alleen de afstand, gaat de mist in als het hard waait. Hier zijn acht ritten, waarvan drie met harde wind tegen. Een rit van 5 kilometer duurde een keer 22 minuten en een keer 33. Met alleen de afstand moet het model voor allebei hetzelfde zeggen. Dan zit het altijd bij minstens een van de twee flink mis.", "A model that predicts your cycling time from the distance alone goes wrong when the wind is strong. Here are eight rides, three of them with a strong headwind. One ride of 5 kilometres took 22 minutes and another 33. With only the distance, the model must say the same for both. Then it is always well off for at least one of the two."],
      bouwer: ["Met alleen afstand wordt het beste model 4,5 minuten per kilometer plus 3. De fout bij het oefenen is 18,25, dus ongeveer 4 minuten mis per rit. Dat ligt niet aan te kort trainen: het model mist gewoon informatie.", "With only distance the best model becomes 4.5 minutes per kilometre plus 3. The error during practice is 18.25, so about 4 minutes off per ride. That is not due to training too briefly: the model simply lacks information."],
      maker: ["Twee voorbeelden met dezelfde x en verschillende y leggen een ondergrens onder de fout. Voor x = 5 met y = 22 en y = 33 is het beste antwoord 27,5, met een kwadratische fout van 5,5² = 30,25 per rit. Alleen een extra kenmerk dat de twee onderscheidt, haalt die fout weg.", "Two examples with the same x and different y put a lower limit on the error. For x = 5 with y = 22 and y = 33 the best answer is 27.5, with a squared error of 5.5² = 30.25 per ride. Only an extra feature that tells the two apart removes that error."]
    },
    {
      kop: ["Wind krijgt een eigen getal", "Wind gets its own number"],
      tekst: ["Geef het model een tweede invoer: hoeveel kilometer je tegen de wind in fietste. Er komt dan een getal bij dat het model zelf moet leren. Na het trainen staat er: 3,83 minuten per kilometer, 2,27 extra per kilometer tegenwind en 2,23 vaste minuten. De fout zakt van 18,25 naar 0,22. Eén goede invoer erbij doet meer dan eindeloos oefenen. Kiezen is dus ook werk.", "Give the model a second input: how many kilometres you cycled against the wind. That adds a number the model has to learn by itself. After training it reads: 3.83 minutes per kilometre, 2.27 extra per kilometre of headwind and 2.23 fixed minutes. The error drops from 18.25 to 0.22. One good extra input does more than endless practice. So choosing is work too."],
      bouwer: ["Reken een rit na van 4 kilometer met wind tegen: 3,83 × 4 + 2,27 × 4 + 2,23 = 26,6 minuten. Gemeten was 26. Bij windstil weer telt het tweede getal niet mee, want dan is het aantal kilometers tegenwind 0.", "Work out a ride of 4 kilometres with a headwind: 3.83 × 4 + 2.27 × 4 + 2.23 = 26.6 minutes. Measured was 26. In calm weather the second number does not count, because then the kilometres of headwind are 0."],
      maker: ["ŷ = w₁·x₁ + w₂·x₂ + b, met x₂ = x₁ · wind. Dat product is een zelfgemaakt kenmerk: het zegt dat wind per kilometer kost en niet één keer per rit. Wind als los ja of nee zou een vaste toeslag geven, en die past slechter bij korte en lange ritten samen.", "ŷ = w₁·x₁ + w₂·x₂ + b, with x₂ = x₁ · wind. That product is a hand-made feature: it says that wind costs per kilometre and not once per ride. Wind as a plain yes or no would give a fixed surcharge, and that fits short and long rides together less well."]
    },
    {
      kop: ["De rode jas", "The red jacket"],
      tekst: ["Er staat nog iets bij de ritten: droeg je een rode jas of niet? Natuurlijk fiets je daar niet langzamer van. Toch gebruikt het model die invoer als het hem krijgt. De fout bij het oefenen zakt zelfs verder, van 0,22 naar 0,05. Toevallig duurden de ritten met rode jas een tikje langer, en dat toeval leert het model mee. Het kan niet weten dat het onzin is.", "The rides have something else noted down: were you wearing a red jacket or not? Of course that does not make you cycle slower. Still the model uses that input if it gets it. The error during practice even drops further, from 0.22 to 0.05. By chance the rides with a red jacket took a tiny bit longer, and the model learns that chance too. It cannot know that this is nonsense."],
      bouwer: ["Het model gaf de jas 0,83 minuut. Een extra invoer kan de fout bij het oefenen nooit groter maken: het model kan het nieuwe getal altijd op 0 laten. Een kleinere fout bij het oefenen bewijst dus niet dat een invoer nuttig is.", "The model gave the jacket 0.83 minutes. An extra input can never make the error during practice bigger: the model can always leave the new number at 0. So a smaller error during practice does not prove that an input is useful."],
      maker: ["Met acht voorbeelden en vier parameters blijft er weinig over om toeval van verband te scheiden. Met evenveel parameters als voorbeelden kan een lineair model bijna altijd een fout van nul halen, ook op pure ruis.", "With eight examples and four parameters little is left to separate chance from a real link. With as many parameters as examples a linear model can almost always reach an error of zero, even on pure noise."]
    },
    {
      kop: ["De toets verraadt het", "The test gives it away"],
      tekst: ["Vier ritten hield je apart. Op die ritten heeft het model met alleen afstand en wind een fout van 0,30. Met de jas erbij is dat 0,80, dus bijna drie keer zo veel. Bij het oefenen leek de jas te helpen, op nieuwe ritten zit hij in de weg. Kies je invoer daarom altijd op wat de toets zegt. Dat geldt ook voor jezelf: een gelukssok werkt, tot je gaat bijhouden hoe vaak je er echt mee won.", "You kept four rides aside. On those rides the model with only distance and wind has an error of 0.30. With the jacket added it is 0.80, so almost three times as much. During practice the jacket seemed to help, on new rides it gets in the way. So always choose your input by what the test says. That goes for you too: a lucky sock works, until you start keeping track of how often you really won with it."],
      bouwer: ["Zet beide fouten naast elkaar. Zakken ze allebei, dan is de nieuwe invoer nuttig. Zakt alleen de fout bij het oefenen, dan leert het model toeval uit het hoofd. Zo let je bij elk model op, ook bij heel grote.", "Put both errors side by side. If both drop, the new input is useful. If only the error during practice drops, the model is learning chance by heart. You watch out for this with every model, even very big ones."],
      maker: ["Kies je vaak opnieuw op dezelfde toets, dan ga je ook daarop overleren. Makers splitsen de data daarom in drieën: een deel om te trainen, een deel om keuzes mee te maken en een deel dat je pas helemaal aan het eind één keer gebruikt.", "If you often choose again by the same test, you will start overfitting to that as well. That is why makers split the data in three: a part to train on, a part to make choices with and a part you use only once, at the very end."]
    },
    {
      kop: ["Wat mag een model zien?", "What may a model see?"],
      tekst: ["Bij fietsritten is een nutteloze jas onschuldig. Bij een model dat beslist over een lening of een baan niet. Krijgt het de postcode of de achternaam te zien, dan leert het misschien een toevallig of oneerlijk verband. Invoer kiezen is dus ook een keuze over wat je eerlijk vindt, en die maakt een mens. Vraag bij elke invoer: zou ik dit durven uitleggen aan de persoon om wie het gaat?", "With bike rides a useless jacket is harmless. With a model that decides about a loan or a job it is not. If it gets to see the postcode or the surname, it may learn a chance link or an unfair one. So choosing input is also a choice about what you think is fair, and a person makes that choice. With every input, ask: would I dare to explain this to the person it is about?"],
      bouwer: ["Weglaten is niet altijd genoeg. Andere invoer kan hetzelfde verraden: een postcode zegt vaak iets over inkomen of afkomst. Controleer daarom ook de uitkomsten per groep, en niet alleen de lijst met invoer.", "Leaving something out is not always enough. Other input can give away the same thing: a postcode often says something about income or origin. So also check the results per group, and not only the list of inputs."],
      maker: ["Zo’n invoer die iets anders verraadt, heet een plaatsvervanger (proxy). Je vindt hem door te kijken of je het weggelaten gegeven uit de rest kunt voorspellen. Lukt dat goed, dan zit het er feitelijk nog in.", "An input that gives away something else is called a proxy. You find it by checking whether you can predict the omitted piece of information from the rest. If that works well, it is in effect still in there."]
    }
  ],
  proef: {
    w: "groeiwind",
    kop: ["Proefje: kies de invoer", "Try it: choose the input"],
    tekst: ["Zet de wind en de rode jas aan of uit en train het model. In de tabel zie je de fout bij het oefenen en de fout op vier ritten die het nooit zag.", "Switch the wind and the red jacket on or off and train the model. In the table you see the error during practice and the error on four rides it has never seen."],
    opdracht: ["Train met alleen wind erbij, en daarna met wind én jas. Welk model wint op de toets?", "Train with only wind added, and then with wind and jacket. Which model wins in the test?"]
  },
  vragen: [
    {
      q: ["Een nieuwe invoer maakt de fout bij het oefenen kleiner en op de toets groter. Wat doe je?", "A new input makes the error smaller during practice and bigger in the test. What do you do?"],
      opts: [
        ["Die invoer weglaten", "Leave that input out"],
        ["Hem houden, want het oefenen gaat beter", "Keep it, because practice goes better"],
        ["De toets weglaten en verder trainen", "Drop the test and train on"],
        ["De toetsritten ook laten oefenen", "Let it practise on the test rides too"]
      ],
      a: 0,
      why: ["Het model leerde toeval. Voor nieuwe ritten heb je daar last van.", "The model learned chance. For new rides that gets in your way."]
    },
    {
      q: ["Waarom kan het model met alleen afstand de wind niet leren?", "Why can the model with only distance not learn the wind?"],
      opts: [
        ["Het ziet twee gelijke afstanden met een andere tijd", "It sees two equal distances with a different time"],
        ["Het heeft te weinig stappen geoefend om dat te merken", "It has practised too few steps to notice that"],
        ["Wind is te zwaar om mee te rekenen", "Wind is too heavy to calculate with"],
        ["Een model kan maar één rit onthouden", "A model can remember only one ride"]
      ],
      a: 0,
      why: ["Wat niet in de invoer staat, kan het model niet uit elkaar houden.", "What is not in the input, the model cannot tell apart."]
    },
    {
      q: ["Welke twee dingen kloppen over invoer kiezen?", "Which two things are true about choosing input?"],
      opts: [
        ["Je kijkt naar de fout op voorbeelden die het nooit zag", "You look at the error on examples it has never seen"],
        ["Een invoer kan een oneerlijk verband verraden", "An input can give away an unfair link"],
        ["Meer invoer is altijd beter voor een model", "More input is always better for a model"],
        ["Een model gooit nutteloze invoer zelf weg", "A model throws away useless input by itself"]
      ],
      a: [0, 1],
      why: ["Een model gebruikt alles wat bij het oefenen toevallig helpt.", "A model uses everything that happens to help during practice."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Goede invoer helpt meer dan langer trainen.", "Good input helps more than training longer."],
    ["Nutteloze invoer maakt het oefenen mooier en de toets slechter.", "Useless input makes practice look better and the test worse."],
    ["Welke invoer eerlijk is, beslist een mens.", "A person decides which input is fair."]
  ]
});
