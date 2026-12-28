import { les } from '../../les.ts';

export default les({
  slug: "ai-leren-van-voorbeelden",
  titel: ["Leren van voorbeelden", "Learning from examples"],
  doel: ["Zie hoe een neuron zijn gewichten zelf bijstelt, tot hij alle voorbeelden goed heeft.", "See how a neuron adjusts its own weights, until it gets all examples right."],
  leer: ["Leren is: gewichten een stapje bijstellen bij elke fout.", "Learning is: nudging the weights a little at every mistake."],
  kaarten: [
    {
      kop: ["Niemand stelt het af", "Nobody tunes it"],
      tekst: ["In het vorige proefje stelde jij de gewichten in. Bij een AI met miljarden gewichten kan dat niet met de hand. Daarom laat je het neuron leren van voorbeelden. Dat heet trainen. Je laat bijvoorbeeld zeven dagen zien waarop je wel of niet ging fietsen, en zegt er telkens bij wat het goede antwoord was. Meer uitleg krijgt het neuron niet: de rest moet het zelf vinden.", "In the previous experiment you set the weights. For an AI with billions of weights that cannot be done by hand. That is why you let the neuron learn from examples. That is called training. You show it, for example, seven days on which you did or did not go cycling, and each time say what the right answer was. The neuron gets no more explanation than that: the rest it has to find itself."],
      bouwer: ["De voorbeelden met het goede antwoord erbij heten trainingsdata. Bij dit neuron is een voorbeeld een rijtje getallen: zon 1, warm 1, regen 0, en het antwoord 1. Zeven dagen zijn dus zeven rijtjes. Eén keer door alle voorbeelden heen heet een ronde (epoch), en meestal heb je er meer nodig.", "The examples with the right answer are called training data. For this neuron an example is a row of numbers: sunny 1, warm 1, rain 0, and the answer 1. So seven days are seven rows. Going through all the examples once is called an epoch, and you usually need more than one."],
      maker: ["Training betekent: de parameters automatisch zo kiezen dat het model zo weinig mogelijk fouten maakt op de trainingsdata. Voor één neuron met een drempel bestaat daar een eenvoudige regel voor, de perceptronregel.", "Training means: choosing the parameters automatically so the model makes as few mistakes as possible on the training data. For one neuron with a threshold there is a simple rule for that, the perceptron rule."]
    },
    {
      kop: ["Bij elke fout een stapje", "A small step at every mistake"],
      tekst: ["Het neuron doet een gok. Klopt die niet, dan schuift hij de gewichten een stapje: had hij ja moeten zeggen, dan komen de gewichten van de ingangen die aan stonden omhoog. Anders omlaag. De drempel schuift ook een stapje, de andere kant op. Ingangen die uit stonden, blijven gelijk, want die hadden geen schuld. Zo wordt het na elke fout een klein beetje minder fout, net als bij iemand die leert darten.", "The neuron makes a guess. If it is wrong, it nudges the weights: if it should have said yes, the weights of the inputs that were on go up. Otherwise down. The threshold also moves a step, the other way. Inputs that were off stay the same, because they were not to blame. So after each mistake it gets a little less wrong, just like someone learning to throw darts."],
      bouwer: ["In vaktaal heet dit de leerregel van het perceptron. De fout is het goede antwoord min de gok: 1, 0 of −1. Een gewicht verandert met fout keer ingang. Is de gok goed, dan is de fout 0 en verandert er niets. Is de ingang 0, dan verandert dat gewicht ook niet.", "The technical name is the perceptron learning rule. The error is the right answer minus the guess: 1, 0 or −1. A weight changes by error times input. If the guess is right, the error is 0 and nothing changes. If the input is 0, that weight does not change either."],
      maker: ["Perceptronregel: wᵢ ← wᵢ + η · (t − y) · xᵢ en b ← b + η · (t − y), met t het goede antwoord en y de voorspelling. Bij een probleem dat met één rechte lijn te scheiden is, vindt deze regel altijd goede gewichten.", "Perceptron rule: wᵢ ← wᵢ + η · (t − y) · xᵢ and b ← b + η · (t − y), with t the right answer and y the prediction. For a problem that one straight line can separate, this rule always finds good weights."]
    },
    {
      kop: ["Voorbeelden zijn alles", "Examples are everything"],
      tekst: ["Een AI is zo goed als zijn voorbeelden. Al die voorbeelden samen heten de dataset. Zijn ze eenzijdig, dan leert de AI dat ook. Daarom kijken makers van AI heel goed naar hun voorbeelden. Leert een model gezichten herkennen van foto’s van vooral volwassenen, dan heeft het moeite met een baby. Het helpt dan niet om langer te oefenen; er moeten andere foto’s bij.", "An AI is as good as its examples. All those examples together are called the dataset. If they are one-sided, the AI learns that too. That is why makers of AI look very carefully at their examples. If a model learns to recognise faces from photos of mostly adults, it has trouble with a baby. Practising longer then does not help; other photos have to be added."],
      bouwer: ["Zo’n scheefheid heet bias, of vooroordeel in de data. Je vindt hem door per groep te tellen. Een model dat 95 procent goed heeft, kan bij volwassenen 98 procent halen en bij baby’s 60 procent. In het gemiddelde valt dat niet op, want baby’s zijn maar een klein deel van de foto’s.", "Such a skew is called bias in the data. You find it by counting per group. A model that is 95 per cent right may score 98 per cent on adults and 60 per cent on babies. In the average that does not stand out, because babies are only a small part of the photos."],
      maker: ["Het model leert de verdeling van de trainingsdata, inclusief toevallige en scheve verbanden. Ontbreekt een groep in de data, dan is de fout voor die groep groter. Daarom meet men de prestatie per groep en niet alleen gemiddeld.", "The model learns the distribution of the training data, including accidental and skewed patterns. If a group is missing from the data, the error for that group is larger. That is why performance is measured per group and not only on average."]
    },
    {
      kop: ["Een ronde door alle voorbeelden", "A round through all examples"],
      tekst: ["Het neuron bekijkt de zeven fietsdagen één voor één. Bij elke fout schuift het de gewichten. Na de zevende dag begint het weer bij de eerste. Zo’n keer alle voorbeelden langs heet een ronde (epoch). Na een paar rondes heeft het alle dagen goed, en dan verandert er niets meer: elke fout is 0. Dan is het leren klaar. Vaak zijn drie rondes al genoeg.", "The neuron looks at the seven cycling days one by one. At every mistake it shifts the weights. After the seventh day it starts again at the first. Going through all examples once like that is called a round (an epoch). After a few rounds it gets all days right, and then nothing changes any more: every mistake is 0. Then learning is done. Three rounds are often enough."],
      bouwer: ["Eén ronde door alle trainingsvoorbeelden heet een epoch. Het leren stopt als een hele epoch geen fouten meer geeft. Bij voorbeelden die je niet met één neuron kunt scheiden, stopt het nooit vanzelf; dan stop je na een vast aantal epochs.", "One round through all training examples is called an epoch. Learning stops when a whole epoch gives no more mistakes. With examples you cannot separate with one neuron, it never stops by itself; then you stop after a fixed number of epochs."],
      maker: ["De perceptron-convergentiestelling zegt: zijn de voorbeelden lineair scheidbaar met marge γ en zitten alle invoeren binnen straal R, dan maakt de leerregel hooguit (R/γ)² fouten. De volgorde van de voorbeelden beïnvloedt welke oplossing hij vindt.", "The perceptron convergence theorem says: if the examples are linearly separable with margin γ and all inputs lie within radius R, the learning rule makes at most (R/γ)² mistakes. The order of the examples affects which solution it finds."]
    },
    {
      kop: ["Een voorbeeld van eenzijdige voorbeelden", "An example of one-sided examples"],
      tekst: ["Stel dat alle zeven voorbeelden in de zomer zijn opgeschreven. Dan was het altijd warm, en leert het neuron niets over kou. In de winter zegt het misschien ja, fietsen, bij zon en vriesweer, terwijl jij liever binnen blijft. Het neuron heeft niet verkeerd geleerd, het heeft goed geleerd van verkeerde voorbeelden. Een paar winterdagen erbij lost het op.", "Say all seven examples were written down in summer. Then it was always warm, and the neuron learns nothing about cold. In winter it may say yes, cycle, with sun and frost, while you would rather stay inside. The neuron did not learn wrongly; it learned well from the wrong examples. Adding a few winter days solves it."],
      bouwer: ["Als de trainingsdata een deel van de werkelijkheid mist, kan het model daar niets over leren. Dat heet een vertekening in de data (bias). Je merkt het pas als het model die situatie tegenkomt.", "If the training data misses part of reality, the model cannot learn anything about it. That is called a bias in the data. You only notice when the model meets that situation."],
      maker: ["Een kenmerk dat in de trainingsdata nooit varieert, krijgt geen zinnig gewicht. Makers controleren daarom de verdeling van elk kenmerk, en verzamelen gericht extra voorbeelden voor situaties die ontbreken.", "A feature that never varies in the training data gets no meaningful weight. Makers therefore check the distribution of every feature, and deliberately collect extra examples for situations that are missing."]
    },
    {
      kop: ["Hoe groot is een stapje?", "How big is a step?"],
      tekst: ["Bij elke fout schuift het neuron zijn gewichten. Maar hoe ver? Zijn de stappen groot, dan schiet het steeds voorbij: te hoog, te laag, te hoog. Zijn ze heel klein, dan klopt het wel, maar duurt het eindeloos. Makers zoeken een stapgrootte daartussenin, net als bij het afstellen van een douche. Vaak begint men met grote stappen en worden ze onderweg kleiner.", "With every mistake the neuron shifts its weights. But how far? If the steps are big, it keeps overshooting: too high, too low, too high. If they are very small, it does get there, but it takes forever. Makers look for a step size in between, just like adjusting a shower. People often start with big steps and make them smaller on the way."],
      bouwer: ["Die stapgrootte heet de leersnelheid. Een gewoon begin is 0,1 of 0,01. Vaak laat je hem tijdens het trainen kleiner worden: eerst grof zoeken, dan fijn afstellen.", "That step size is called the learning rate. A usual start is 0.1 or 0.01. Often you let it shrink during training: search roughly first, then fine-tune."],
      maker: ["Grote netwerken beginnen met een korte opwarmfase waarin η van bijna 0 oploopt, en laten η daarna langzaam dalen, bijvoorbeeld volgens een cosinus. Een te grote η laat de fout exploderen; dat zie je meteen in de grafiek van de fout.", "Big networks start with a short warm-up phase in which η rises from almost 0, and then let η decrease slowly, for example following a cosine. An η that is too big makes the error explode; you see that at once in the graph of the error."]
    },
    {
      kop: ["Als het nooit klopt", "When it never fits"],
      tekst: ["Stel, je fietste op een zonnige warme dag, en een week later op precies zo’n dag niet. Dan bestaan er geen gewichten die beide dagen goed hebben. Het neuron blijft dan eeuwig schuiven: deze dag goed, die fout, en weer terug. Daarom stop je na een vast aantal rondes, en houd je de gewichten met de minste fouten. Eén foutje is dan het best haalbare.", "Suppose you cycled on a sunny warm day, and a week later on exactly such a day you did not. Then there are no weights that get both days right. The neuron then keeps shifting forever: this day right, that one wrong, and back again. That is why you stop after a fixed number of rounds, and keep the weights with the fewest mistakes. One mistake is then the best you can get."],
      bouwer: ["Echte data zit vol met zulke tegenstrijdige voorbeelden, door meetfouten of dingen die je niet meet. Een model dat honderd procent goed haalt op de oefendata, is daarom eerder verdacht dan knap.", "Real data is full of such contradictory examples, because of measuring errors or things you do not measure. A model that gets one hundred per cent right on the practice data is therefore more suspicious than clever."],
      maker: ["Bij data die niet lineair scheidbaar is, convergeert de perceptronregel niet. Het pocket-algoritme bewaart de beste gewichten tot nu toe. Moderne modellen minimaliseren een gladde foutmaat, die ook zonder perfecte scheiding een duidelijk minimum heeft.", "With data that is not linearly separable, the perceptron rule does not converge. The pocket algorithm keeps the best weights so far. Modern models minimise a smooth error measure, which has a clear minimum even without perfect separation."]
    }
  ],
  proef: {
    w: "learn",
    kop: ["Proefje: laat het neuron leren", "Try it: let the neuron learn"],
    tekst: ["Gaan we fietsen? Zeven voorbeelden met zon, warm en regen. Druk op Leer en kijk hoe de gewichten veranderen.", "Shall we cycle? Seven examples with sun, warm and rain. Press Learn and watch the weights change."],
    opdracht: ["Laat het neuron leren tot alle zeven voorbeelden kloppen.", "Let the neuron learn until all seven examples are right."]
  },
  vragen: [
    {
      q: ["Het neuron zei nee, maar het antwoord was ja. Wat gebeurt er met de gewichten van de ingangen die aan stonden?", "The neuron said no, but the answer was yes. What happens to the weights of the inputs that were on?"],
      opts: [
        ["Ze gaan een stapje omhoog", "They go up a step"],
        ["Ze gaan omlaag", "They go down"],
        ["Er gebeurt niets", "Nothing happens"],
        ["Alleen de gewichten van de ingangen die uit stonden gaan omhoog", "Only the weights of the inputs that were off go up"]
      ],
      a: 0,
      why: ["Hoger gewicht maakt de som groter, dan zegt hij de volgende keer eerder ja.", "A higher weight makes the sum bigger, so next time it says yes sooner."]
    },
    {
      q: ["Wat gebeurt er als het neuron het goed had?", "What happens if the neuron got it right?"],
      opts: [
        ["Niets: de gewichten blijven zo", "Nothing: the weights stay as they are"],
        ["Alle gewichten worden 0", "All weights become 0"],
        ["De drempel gaat omhoog", "The threshold goes up"],
        ["Alle gewichten gaan nog een stapje omhoog", "All weights go up one more step"]
      ],
      a: 0,
      why: ["Alleen een fout is een reden om bij te stellen.", "Only a mistake is a reason to adjust."]
    },
    {
      q: ["Een AI leerde alleen van zomervoorbeelden. Wat gaat er mis?", "An AI learned only from summer examples. What goes wrong?"],
      opts: [
        ["In de winter gokt hij vaak fout", "In winter it often guesses wrong"],
        ["Niets, hij weet het al", "Nothing, it already knows"],
        ["Hij wordt langzamer", "It gets slower"],
        ["Hij ziet het verschil tussen zomer en winter zonder wintervoorbeelden", "It learns the difference between summer and winter without winter examples"]
      ],
      a: 0,
      why: ["Wat niet in de voorbeelden zat, heeft hij nooit geleerd.", "What was not in the examples, it never learned."]
    }
  ],
  kern: [
    ["Leren is bij elke fout de gewichten een stapje bijstellen.", "Learning is adjusting the weights a step at each mistake."],
    ["Alle voorbeelden samen heten de dataset.", "All examples together are called the dataset."],
    ["Een model is zo goed als zijn voorbeelden: eenzijdige voorbeelden geven een eenzijdig model.", "A model is as good as its examples: one-sided examples give a one-sided model."]
  ],
  bouw: "het-neuron-met-stroomremmen"
});
