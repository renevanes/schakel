import { les } from '../../les';

export default les({
  slug: "ai-leren-van-voorbeelden",
  titel: ["Leren van voorbeelden", "Learning from examples"],
  doel: ["Zie hoe een neuron zijn gewichten zelf bijstelt, tot hij alle voorbeelden goed heeft.", "See how a neuron adjusts its own weights, until it gets all examples right."],
  leer: ["Leren is: gewichten een stapje bijstellen bij elke fout.", "Learning is: nudging the weights a little at every mistake."],
  kaarten: [
    {
      kop: ["Niemand stelt het af", "Nobody tunes it"],
      tekst: ["In het vorige proefje stelde jij de gewichten in. Bij een AI met miljarden gewichten kan dat niet met de hand. Daarom laat je het neuron leren van voorbeelden. Dat heet trainen.", "In the previous experiment you set the weights. For an AI with billions of weights that cannot be done by hand. That is why you let the neuron learn from examples. That is called training."],
      bouwer: ["In het vorige proefje stelde jij de gewichten in. Bij miljarden gewichten kan dat niet met de hand. Daarom train je het neuron: het past zijn gewichten zelf aan met voorbeelden (trainingsdata).", "In the previous experiment you set the weights yourself. With billions of weights you cannot do that by hand. That is why you train the neuron: it adjusts its own weights using examples (training data)."],
      maker: ["Training betekent: de parameters automatisch zo kiezen dat het model zo weinig mogelijk fouten maakt op de trainingsdata. Voor één neuron met een drempel bestaat daar een eenvoudige regel voor, de perceptronregel.", "Training means: choosing the parameters automatically so the model makes as few mistakes as possible on the training data. For one neuron with a threshold there is a simple rule for that, the perceptron rule."]
    },
    {
      kop: ["Bij elke fout een stapje", "A small step at every mistake"],
      tekst: ["Het neuron doet een gok. Klopt die niet, dan schuift hij de gewichten een stapje: had hij ja moeten zeggen, dan komen de gewichten van de ingangen die aan stonden omhoog. Anders omlaag. De drempel schuift ook een stapje, de andere kant op.", "The neuron makes a guess. If it is wrong, it nudges the weights: if it should have said yes, the weights of the inputs that were on go up. Otherwise down. The threshold also moves a step, the other way."],
      bouwer: ["Het neuron voorspelt. Is het antwoord fout, dan schuift elk gewicht van een ingang die aan stond een stapje: omhoog als het 1 had moeten zeggen, omlaag als het 0 had moeten zijn. De drempel schuift de andere kant op.", "The neuron predicts. If the answer is wrong, each weight of an input that was on moves one step: up if it should have said 1, down if it should have been 0. The threshold moves the other way."],
      maker: ["Perceptronregel: wᵢ ← wᵢ + η · (t − y) · xᵢ en b ← b + η · (t − y), met t het goede antwoord en y de voorspelling. Bij een probleem dat met één rechte lijn te scheiden is, vindt deze regel altijd goede gewichten.", "Perceptron rule: wᵢ ← wᵢ + η · (t − y) · xᵢ and b ← b + η · (t − y), with t the right answer and y the prediction. For a problem that one straight line can separate, this rule always finds good weights."]
    },
    {
      kop: ["Voorbeelden zijn alles", "Examples are everything"],
      tekst: ["Een AI is zo goed als zijn voorbeelden. Al die voorbeelden samen heten de dataset. Zijn ze eenzijdig, dan leert de AI dat ook. Daarom kijken makers van AI heel goed naar hun voorbeelden.", "An AI is as good as its examples. All those examples together are called the dataset. If they are one-sided, the AI learns that too. That is why makers of AI look very carefully at their examples."],
      bouwer: ["Een model is zo goed als zijn trainingsdata. Zijn de voorbeelden eenzijdig, dan leert het model die eenzijdigheid ook (vooroordeel, bias). Makers controleren daarom hun data zorgvuldig.", "A model is as good as its training data. If the examples are one-sided, the model learns that one-sidedness too (bias). Makers therefore check their data carefully."],
      maker: ["Het model leert de verdeling van de trainingsdata, inclusief toevallige en scheve verbanden. Ontbreekt een groep in de data, dan is de fout voor die groep groter. Daarom meet men de prestatie per groep en niet alleen gemiddeld.", "The model learns the distribution of the training data, including accidental and skewed patterns. If a group is missing from the data, the error for that group is larger. That is why performance is measured per group and not only on average."]
    },
    {
      kop: ["Een ronde door alle voorbeelden", "A round through all examples"],
      tekst: ["Het neuron bekijkt de zeven fietsdagen één voor één. Bij elke fout schuift het de gewichten. Na de zevende dag begint het weer bij de eerste. Zo’n keer alle voorbeelden langs heet een ronde (epoch). Na een paar rondes heeft het alle dagen goed, en dan verandert er niets meer: elke fout is 0. Dan is het leren klaar.", "The neuron looks at the seven cycling days one by one. At every mistake it shifts the weights. After the seventh day it starts again at the first. Going through all examples once like that is called a round (an epoch). After a few rounds it gets all days right, and then nothing changes any more: every mistake is 0. Then learning is done."],
      bouwer: ["Eén ronde door alle trainingsvoorbeelden heet een epoch. Het leren stopt als een hele epoch geen fouten meer geeft. Bij voorbeelden die je niet met één neuron kunt scheiden, stopt het nooit vanzelf; dan stop je na een vast aantal epochs.", "One round through all training examples is called an epoch. Learning stops when a whole epoch gives no more mistakes. With examples you cannot separate with one neuron, it never stops by itself; then you stop after a fixed number of epochs."],
      maker: ["De perceptron-convergentiestelling zegt: zijn de voorbeelden lineair scheidbaar met marge γ en zitten alle invoeren binnen straal R, dan maakt de leerregel hooguit (R/γ)² fouten. De volgorde van de voorbeelden beïnvloedt welke oplossing hij vindt.", "The perceptron convergence theorem says: if the examples are linearly separable with margin γ and all inputs lie within radius R, the learning rule makes at most (R/γ)² mistakes. The order of the examples affects which solution it finds."]
    },
    {
      kop: ["Een voorbeeld van eenzijdige voorbeelden", "An example of one-sided examples"],
      tekst: ["Stel dat alle zeven voorbeelden in de zomer zijn opgeschreven. Dan was het altijd warm, en leert het neuron niets over kou. In de winter zegt het misschien ja, fietsen, bij zon en vriesweer, terwijl jij liever binnen blijft. Het neuron heeft niet verkeerd geleerd, het heeft goed geleerd van verkeerde voorbeelden.", "Say all seven examples were written down in summer. Then it was always warm, and the neuron learns nothing about cold. In winter it may say yes, cycle, with sun and frost, while you would rather stay inside. The neuron did not learn wrongly; it learned well from the wrong examples."],
      bouwer: ["Als de trainingsdata een deel van de werkelijkheid mist, kan het model daar niets over leren. Dat heet een vertekening in de data (bias). Je merkt het pas als het model die situatie tegenkomt.", "If the training data misses part of reality, the model cannot learn anything about it. That is called a bias in the data. You only notice when the model meets that situation."],
      maker: ["Een kenmerk dat in de trainingsdata nooit varieert, krijgt geen zinnig gewicht. Makers controleren daarom de verdeling van elk kenmerk, en verzamelen gericht extra voorbeelden voor situaties die ontbreken.", "A feature that never varies in the training data gets no meaningful weight. Makers therefore check the distribution of every feature, and deliberately collect extra examples for situations that are missing."]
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
