import { les } from '../../les.ts';

export default les({
  slug: "ai-fiets-toetsen",
  titel: ["Toets je model eerlijk", "Test your model fairly"],
  doel: ["Probeer je model op ritten die het nooit zag, en ontdek waar je het wel en niet kunt vertrouwen.", "Try your model on rides it has never seen, and discover where you can and cannot trust it."],
  leer: ["Een model is pas goed als het klopt voor nieuwe ritten. Het fietsmodel werkt goed voor gewone ritten van een paar kilometer. Bij heel lange tochten, harde wind of pech zit het ernaast, want daar heeft het nooit van geleerd.", "A model is only good if it is right for new rides. The cycling model works well for ordinary rides of a few kilometres. With very long trips, strong wind or bad luck it is off, because it never learned from those."],
  kaarten: [
    {
      kop: ["De achtergehouden ritten", "The rides you kept back"],
      tekst: ["Nu komen de twee ritten tevoorschijn die je apart legde. De rit van 4 kilometer duurde 18 minuten. Het model zegt 3,87 × 4 + 2,03 = 17,5 minuten. De rit van 8 kilometer duurde 33 minuten, en het model zegt ook 33. Het klopt dus voor ritten die het nog nooit zag. Zo hoort het. Had het hier wel ver naast gezeten, dan had het de vijf ritten uit het hoofd geleerd in plaats van de regel erachter.", "Now the two rides you set aside appear. The ride of 4 kilometres took 18 minutes. The model says 3.87 × 4 + 2.03 = 17.5 minutes. The ride of 8 kilometres took 33 minutes, and the model says 33 too. So it is right for rides it has never seen. That is how it should be. If it had been far off here, it would have memorised the five rides instead of the rule behind them."],
      bouwer: ["Vergelijk de fout bij het oefenen met de fout bij de toets. Bij ons zijn ze allebei klein: hooguit een halve minuut mis. Zou het model bij het oefenen bijna perfect zijn en bij de toets slecht, dan heeft het de voorbeelden uit het hoofd geleerd.", "Compare the error during practice with the error in the test. Ours are both small: at most half a minute off. If the model were almost perfect during practice and bad in the test, it would have learned the examples by heart."],
      maker: ["Toetsfout: ((17,5 − 18)² + (33,0 − 33)²)/2 = 0,13, tegen 0,18 bij het oefenen. Dat de toets beter uitvalt, is hier toeval: twee ritten zijn erg weinig. Met twee parameters kan dit model ook nauwelijks te veel uit het hoofd leren.", "Test error: ((17.5 − 18)² + (33.0 − 33)²)/2 = 0.13, against 0.18 during practice. That the test comes out better is chance here: two rides are very few. With two parameters this model can also hardly learn too much by heart."]
    },
    {
      kop: ["Te ver weg", "Too far away"],
      tekst: ["Vraag het model naar een tocht van 100 kilometer. Het zegt zonder aarzelen: 389 minuten, dus ruim zes uur. In het echt word je moe, eet je wat en neem je pauze. Dan is acht uur of meer gewoner. Het model weet dat niet, want het zag nooit een rit van meer dan 6 kilometer. Het trekt de lijn gewoon door. Vraag je bij een model dus altijd af: zag het zoiets ooit eerder?", "Ask the model about a trip of 100 kilometres. It says without hesitation: 389 minutes, so well over six hours. In reality you get tired, eat something and take breaks. Then eight hours or more is more usual. The model does not know that, because it never saw a ride of more than 6 kilometres. It simply extends the line. So always ask yourself about a model: has it ever seen something like this before?"],
      bouwer: ["Voorspellen buiten het gebied van je voorbeelden heet extrapoleren. Vlak buiten het gebied gaat dat vaak nog goed, zoals bij 8 kilometer. Hoe verder weg, hoe minder je het antwoord kunt vertrouwen. Het model waarschuwt je niet: het klinkt altijd even zeker.", "Predicting outside the range of your examples is called extrapolating. Just outside the range that often still works, as with 8 kilometres. The further away, the less you can trust the answer. The model does not warn you: it always sounds equally sure."],
      maker: ["Tussen x = 1 en x = 6 wordt de lijn door metingen vastgehouden. Daarbuiten groeit de onzekerheid met de afstand tot het gemiddelde van x. Zit a er 0,1 naast, dan scheelt dat bij 4 kilometer 0,4 minuut, maar bij 100 kilometer 10 minuten, nog los van pauzes.", "Between x = 1 and x = 6 the line is held in place by measurements. Outside it the uncertainty grows with the distance from the average of x. If a is off by 0.1, that makes 0.4 minutes at 4 kilometres, but 10 minutes at 100 kilometres, leaving breaks aside."]
    },
    {
      kop: ["Wat er niet in zit", "What is not in it"],
      tekst: ["Op een dag met harde wind tegen duurt de rit van 4 kilometer geen 18 maar 27 minuten. Het model zegt nog steeds 17,5. Wind is geen invoer, dus voor het model bestaat wind niet. Langer oefenen helpt hier niets. Je moet het model iets nieuws geven om op te letten, en daar ook ritten bij meten. Dat maakt het model niet dom, maar wel beperkt: het weet alleen wat jij gemeten hebt.", "On a day with a strong headwind the ride of 4 kilometres takes not 18 but 27 minutes. The model still says 17.5. Wind is not an input, so for the model wind does not exist. Practising longer does not help here. You have to give the model something new to look at, and measure rides for that too. That does not make the model stupid, but it does limit it: it only knows what you measured."],
      bouwer: ["Zo’n extra invoer heet een kenmerk. Met wind erbij krijgt het model een derde getal: extra minuten per kilometer als het hard waait. Om dat getal te leren, heb je ritten met én zonder wind nodig. Zonder ritten in de wind blijft het nieuwe getal een gok.", "Such an extra input is called a feature. With wind added, the model gets a third number: extra minutes per kilometre when the wind is strong. To learn that number you need rides with and without wind. Without windy rides the new number stays a guess."],
      maker: ["Het model wordt dan ŷ = a·x + c·w·x + b, met w = 1 bij harde wind en anders 0. De regel voor leren blijft gelijk: voor elk getal een afgeleide en een stap. Meer kenmerken vragen ook meer voorbeelden, anders past het model op toeval.", "The model then becomes ŷ = a·x + c·w·x + b, with w = 1 in strong wind and 0 otherwise. The rule for learning stays the same: a derivative and a step for each number. More features also need more examples, otherwise the model fits to chance."]
    },
    {
      kop: ["Zeg erbij waar het voor is", "Say what it is for"],
      tekst: ["Wil je je model aan iemand geven, vertel er dan bij waarvoor het bedoeld is: gewone ritten tot ongeveer 8 kilometer, op jouw fiets, zonder harde wind. Een ander fietst misschien veel sneller of langzamer. Voor die persoon klopt jouw model niet, ook al is er niets mis met het rekenwerk. Een model zonder zo’n briefje erbij is als een medicijn zonder bijsluiter. Bij grote AI-modellen hoort daarom ook zo’n beschrijving.", "If you want to give your model to someone, tell them what it is meant for: ordinary rides up to about 8 kilometres, on your bike, without strong wind. Someone else may cycle much faster or slower. For that person your model is wrong, even though there is nothing wrong with the calculations. A model without such a note is like a medicine without a leaflet. That is why big AI models come with such a description too."],
      bouwer: ["Dit geldt voor elk model. Een model dat foto’s van huidvlekken beoordeelt maar vooral lichte huid zag, doet het slechter bij donkere huid. Vraag daarom altijd: van welke voorbeelden heeft dit geleerd, en lijkt mijn geval daarop?", "This is true of every model. A model that judges photos of skin spots but mostly saw light skin does worse on dark skin. So always ask: what examples did this learn from, and does my case look like them?"],
      maker: ["Makers leggen dit vast in een modelkaart: bedoeld gebruik, trainingsdata, toetsresultaten per groep en bekende zwakke plekken. Een gemiddelde toetsscore verbergt namelijk dat een model voor één groep slecht werkt. Meet daarom ook per groep apart.", "Makers record this in a model card: intended use, training data, test results per group and known weak spots. After all, an average test score hides that a model works badly for one group. So also measure per group."]
    },
    {
      kop: ["Hetzelfde, maar dan groot", "The same, only big"],
      tekst: ["Je hebt nu alle stappen zelf gedaan: een vraag kiezen, meten, een vorm kiezen, trainen en toetsen. Een model dat plaatjes herkent of tekst schrijft, wordt met dezelfde stappen gemaakt. Het heeft geen twee getallen maar miljarden, en geen vijf ritten maar een berg tekst of foto’s. Ook daar zit het ernaast bij wat het nooit zag. Die regel onthoud je hier vanzelf.", "You have now done all the steps yourself: choosing a question, measuring, choosing a shape, training and testing. A model that recognises pictures or writes text is made with the same steps. It has not two numbers but billions, and not five rides but a mountain of text or photos. There too it is off with things it has never seen. You will remember that rule from here."],
      bouwer: ["Het verschil zit in de vorm. Een rechte lijn kan geen kat herkennen, dus daar gebruik je lagen van neuronen. Het trainen blijft hetzelfde: voorspellen, de fout meten, elk getal een stapje bijstellen. In de volgende hoofdstukken maak je kennis met die neuronen.", "The difference is in the shape. A straight line cannot recognise a cat, so there you use layers of neurons. Training stays the same: predicting, measuring the error, adjusting each number a step. In the next chapters you get to know those neurons."],
      maker: ["Ons model kostte 2 parameters, 5 voorbeelden en een paar honderd stappen: samen enkele duizenden sommetjes, in minder dan een milliseconde klaar. Een groot taalmodel heeft honderden miljarden parameters, en trainen kost weken op duizenden videokaarten.", "Our model took 2 parameters, 5 examples and a few hundred steps: a few thousand sums altogether, done in less than a millisecond. A big language model has hundreds of billions of parameters, and training takes weeks on thousands of graphics cards."]
    }
  ],
  proef: {
    w: "fietstoetsen",
    kop: ["Proefje: waar gaat het mis?", "Try it: where does it go wrong?"],
    tekst: ["Je krijgt vijf ritten die het model nooit zag. Bedenk eerst of de voorspelling ongeveer klopt. Daarna zie je de echte tijd. Onderaan kun je zelf een rit laten voorspellen.", "You get five rides the model has never seen. First decide whether the prediction is about right. Then you see the real time. At the bottom you can have a ride predicted yourself."],
    opdracht: ["Beoordeel alle vijf de ritten.", "Judge all five rides."]
  },
  vragen: [
    {
      q: ["Waarom toets je met ritten die het model nog niet zag?", "Why do you test with rides the model has not seen yet?"],
      opts: [
        ["Zo zie je of het ook voor nieuwe ritten klopt", "That way you see whether it is right for new rides too"],
        ["Omdat het model oude ritten meteen weer vergeet", "Because the model forgets old rides straight away"],
        ["Zo kan het model van de toets nog wat bijleren", "That way the model can learn some more from the test"],
        ["Omdat de oefenritten altijd fout gemeten zijn", "Because the practice rides are always measured wrongly"]
      ],
      a: 0,
      why: ["Je wilt het model gebruiken voor ritten die nog moeten komen.", "You want to use the model for rides that are still to come."]
    },
    {
      q: ["Bij harde wind zit het model ver mis. Wat helpt?", "In strong wind the model is far off. What helps?"],
      opts: [
        ["Wind als invoer erbij, met ritten in de wind", "Adding wind as an input, with rides in the wind"],
        ["Veel langer trainen op dezelfde vijf ritten", "Training much longer on the same five rides"],
        ["De stappen bij het trainen veel groter maken", "Making the training steps much bigger"],
        ["Alle ritten in de wind uit de lijst halen", "Removing all windy rides from the list"]
      ],
      a: 0,
      why: ["Wat niet in de invoer zit, kan een model niet leren, hoe lang het ook oefent.", "What is not in the input a model cannot learn, however long it practises."]
    },
    {
      q: ["Voor welke twee ritten kun je dit model goed vertrouwen?", "For which two rides can you trust this model well?"],
      opts: [
        ["4 kilometer op een gewone dag", "4 kilometres on an ordinary day"],
        ["7 kilometer op een gewone dag", "7 kilometres on an ordinary day"],
        ["100 kilometer op een gewone dag", "100 kilometres on an ordinary day"],
        ["4 kilometer op de fiets van iemand anders", "4 kilometres on someone else’s bike"]
      ],
      a: [0, 1],
      why: ["Die lijken op de ritten waarmee het oefende. De andere twee niet.", "Those are like the rides it practised with. The other two are not."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Toets een model altijd met voorbeelden die het nog nooit zag.", "Always test a model with examples it has never seen."],
    ["Ver buiten zijn voorbeelden klinkt een model even zeker, maar klopt het vaak niet.", "Far outside its examples a model sounds just as sure, but is often wrong."],
    ["Wat niet in de invoer zit, bestaat voor het model niet.", "What is not in the input does not exist for the model."]
  ]
});
