import { les } from '../../les.ts';

export default les({
  slug: "ai-groei-namen",
  titel: ["Een taalmodel dat plaatsen verzint", "A language model that invents places"],
  doel: ["Train een mini-taalmodel op echte plaatsnamen en laat het letter voor letter nieuwe namen verzinnen.", "Train a mini language model on real place names and let it invent new names letter by letter."],
  leer: ["Een taalmodel leert één ding: welke letter of welk woordstukje komt hierna? Door steeds het volgende te kiezen, schrijft het iets nieuws. Verder terugkijken helpt, maar met weinig voorbeelden leert het model de lijst uit het hoofd. Je stopt als de fout op nieuwe namen weer stijgt.", "A language model learns one thing: which letter or token comes next? By choosing the next one again and again, it writes something new. Looking further back helps, but with few examples the model learns the list by heart. You stop when the error on new names rises again."],
  kaarten: [
    {
      kop: ["Van namen naar voorbeelden", "From names to examples"],
      tekst: ["We gebruiken 128 echte plaatsnamen, van Almelo tot Zwolle. Elke naam levert vanzelf voorbeelden op. Neem Ede: na het begin komt een e, na de e een d, na de d een e, en dan is het klaar. Niemand hoeft er een antwoord bij te schrijven, want het goede antwoord is steeds de volgende letter. Daarom kan een taalmodel leren van gewone tekst. De tekst is zijn eigen antwoordblad.", "We use 128 real Dutch place names, from Almelo to Zwolle. Each name provides examples by itself. Take Ede: after the start comes an e, after the e a d, after the d an e, and then it is finished. Nobody has to write an answer next to it, because the right answer is always the next letter. That is why a language model can learn from ordinary text. The text is its own answer sheet."],
      bouwer: ["103 namen zijn om te oefenen, 25 blijven achter voor de toets. De oefennamen geven samen 867 voorbeelden. Het model kent 27 tekens: 26 letters en één teken voor begin en eind. Zonder dat eindteken zou het nooit weten wanneer een naam af is.", "103 names are for practice, 25 are kept back for the test. Together the practice names give 867 examples. The model knows 27 symbols: 26 letters and one symbol for start and end. Without that end symbol it would never know when a name is finished."],
      maker: ["Dit heet leren met eigen labels (self-supervised learning): de invoer is de voorgeschiedenis, het label is het volgende teken. Grote taalmodellen doen hetzelfde met woordstukjes, met een woordenschat van tienduizenden of meer in plaats van 27.", "This is called self-supervised learning: the input is the history, the label is the next symbol. Big language models do the same with tokens, with a vocabulary of tens of thousands or more instead of 27."]
    },
    {
      kop: ["Een getal voor elk paar letters", "A number for each pair of letters"],
      tekst: ["Het model heeft voor elk paar letters een getal: hoe goed past deze letter na die? Dat zijn 27 × 27 = 729 getallen. In het begin staan ze allemaal op 0 en is elke letter even waarschijnlijk. Dan krijg je namen als Rtepbosl. Bij het trainen gaat het getal van paren die vaak voorkomen omhoog, zoals een n na een e. Zo ontstaat vanzelf een gevoel voor Nederlands.", "The model has a number for each pair of letters: how well does this letter fit after that one? That is 27 × 27 = 729 numbers. At first they are all 0 and every letter is equally likely. Then you get names like Rtepbosl. During training the number of pairs that occur often goes up, such as an n after an e. That way a feel for Dutch arises by itself."],
      bouwer: ["De getallen worden met softmax omgezet in kansen die samen 100 procent zijn. De fout is weer min de logaritme van de kans op de goede letter. Zonder training is dat 3,30: het model kiest blind uit 27 tekens.", "The numbers are turned with softmax into probabilities that add up to 100 percent. The error is again minus the logarithm of the probability of the right letter. Without training that is 3.30: the model picks blindly from 27 symbols."],
      maker: ["ln 27 = 3,296. De perplexiteit e^L zegt uit hoeveel even waarschijnlijke tekens het model als het ware kiest: 27 bij de start en ongeveer 9 bij een fout van 2,19. De gradiënt per getal is weer kans min goed antwoord, opgeteld over alle plekken waar dat paar voorkwam.", "ln 27 = 3.296. The perplexity e^L says from how many equally likely symbols the model effectively chooses: 27 at the start and about 9 at an error of 2.19. The gradient per number is again probability minus right answer, summed over all places where that pair occurred."]
    },
    {
      kop: ["Verder terugkijken", "Looking further back"],
      tekst: ["Met één letter terug weet het model bijna niets. Na een r kan van alles komen. Zie je ook de twee letters ervoor, zoals d, a en m, dan weet je dat de naam vaak klaar is. Laat je het model drie letters terugkijken, dan heeft het 2.187 getallen en klinken de namen beter. De fout op nieuwe namen zakt van 2,34 naar 2,19. Ook grote taalmodellen worden beter als ze verder kunnen terugkijken.", "With one letter back the model knows almost nothing. After an r anything can come. If you also see the two letters before, such as d, a and m, you know the name is often finished. If you let the model look three letters back, it has 2,187 numbers and the names sound better. The error on new names drops from 2.34 to 2.19. Big language models too get better when they can look further back."],
      bouwer: ["Ons model heeft voor elke plek terug een eigen tabel van 729 getallen en telt de punten op. Een groot taalmodel kijkt duizenden woorden terug. Een tabel per plek zou dan veel te groot worden. Daarom gebruikt het aandacht (attention), die zelf uitzoekt welke eerdere woorden ertoe doen.", "Our model has its own table of 729 numbers for each position back and adds up the points. A big language model looks thousands of words back. A table per position would then become far too big. That is why it uses attention, which works out for itself which earlier words matter."],
      maker: ["Het optellen is een vereenvoudiging: s = W₁[x₋₁] + W₂[x₋₂] + W₃[x₋₃]. Een volledige tabel over drie letters zou 27⁴ = 531.441 getallen hebben, voor 867 voorbeelden. Een verborgen laag of aandacht leert combinaties zonder zo’n tabel.", "The adding is a simplification: s = W₁[x₋₁] + W₂[x₋₂] + W₃[x₋₃]. A full table over three letters would have 27⁴ = 531,441 numbers, for 867 examples. A hidden layer or attention learns combinations without such a table."]
    },
    {
      kop: ["Uit het hoofd geleerd", "Learned by heart"],
      tekst: ["Train je steeds door, dan zakt de fout op de oefennamen alsmaar verder. Maar op de 25 namen die het nooit zag, gaat de fout na een tijdje weer omhoog: bij drie letters terug van 2,19 na honderd stappen naar 2,40 na zeshonderd. Het model leert dan de lijst uit het hoofd in plaats van hoe namen klinken. Het beste moment om te stoppen is net daarvoor.", "If you keep training, the error on the practice names keeps dropping. But on the 25 names it has never seen, the error goes up again after a while: with three letters back from 2.19 after a hundred steps to 2.40 after six hundred. The model then learns the list by heart instead of how names sound. The best moment to stop is just before that."],
      bouwer: ["Dit heet overleren. Je bewaakt het door na elke paar stappen ook de toets te meten en het model te bewaren dat daar het beste was. Dat heet op tijd stoppen (early stopping). Meer namen verzamelen helpt nog meer.", "This is called overfitting. You guard against it by also measuring the test every few steps and keeping the model that did best there. That is called early stopping. Collecting more names helps even more."],
      maker: ["Na 600 stappen is de fout bij het oefenen 1,40 en op nieuwe namen 2,40. Dat gat is het teken. Bij grote taalmodellen is uit het hoofd leren ook een privacyvraag: zinnen die vaak in de tekst staan, kunnen er letterlijk weer uitkomen.", "After 600 steps the error during practice is 1.40 and on new names 2.40. That gap is the sign. With big language models learning by heart is also a privacy question: sentences that occur often in the text can come out again word for word."]
    },
    {
      kop: ["Verzinnen is kiezen met toeval", "Inventing is choosing with chance"],
      tekst: ["Om een naam te maken, begint het model leeg en kiest het een eerste letter, met een dobbelsteen die vaker op waarschijnlijke letters valt. Die letter gaat er weer in, en zo verder tot het eindteken. Soms komt er een naam uit die echt bestaat, meestal niet. Het model weet dat verschil niet. Zo kan een chatbot ook een boek of een wet noemen die niet bestaat.", "To make a name, the model starts empty and chooses a first letter, with a die that falls more often on likely letters. That letter goes back in, and so on until the end symbol. Sometimes a name comes out that really exists, usually not. The model does not know the difference. In the same way a chatbot can name a book or a law that does not exist."],
      bouwer: ["Zou het model altijd de waarschijnlijkste letter kiezen, dan kwam er elke keer dezelfde naam uit. Het toeval zorgt voor afwisseling. De hoeveelheid toeval heet de temperatuur. In het proefje staat die op 0,7, iets lager dan normaal, en dan komen er minder rare namen uit.", "If the model always chose the most likely letter, the same name would come out every time. Chance provides variety. The amount of chance is called the temperature. In the experiment it is set to 0.7, a little lower than normal, so fewer strange names come out."],
      maker: ["Het model leert P(volgende | vorige) en trekt daar telkens uit. Waarheid komt in dat doel niet voor, alleen waarschijnlijkheid. Het verschil met een groot taalmodel zit in schaal, aandacht en bijschaven met menselijke voorbeelden, niet in deze kern.", "The model learns P(next | previous) and draws from it each time. Truth does not appear in that goal, only probability. The difference from a big language model lies in scale, attention and fine-tuning with human examples, not in this core."]
    }
  ],
  proef: {
    w: "groeinamen",
    kop: ["Proefje: verzin een dorp", "Try it: invent a village"],
    tekst: ["Het model oefent op 103 echte plaatsnamen. Na elke vijftig stappen verzint het vijf nieuwe. Let op de fout op nieuwe namen: dat is de toets.", "The model practises on 103 real Dutch place names. After every fifty steps it invents five new ones. Watch the error on new names: that is the test."],
    opdracht: ["Breng de fout op nieuwe namen onder 2,25. Lukt het niet, laat het model dan verder terugkijken.", "Get the error on new names below 2.25. If that fails, let the model look further back."]
  },
  vragen: [
    {
      q: ["Waarom hoeft niemand goede antwoorden bij de plaatsnamen te zetten?", "Why does nobody need to add right answers to the place names?"],
      opts: [
        ["De volgende letter is steeds het goede antwoord", "The next letter is always the right answer"],
        ["Het model weet al hoe Nederlandse namen klinken", "The model already knows how Dutch names sound"],
        ["Bij namen bestaan geen foute antwoorden", "With names there are no wrong answers"],
        ["Het model oefent alleen op de toetsnamen", "The model only practises on the test names"]
      ],
      a: 0,
      why: ["De tekst zelf is de opgave en het antwoord. Zo leren ook grote taalmodellen.", "The text itself is both the exercise and the answer. Big language models learn this way too."]
    },
    {
      q: ["De fout op oefennamen zakt, op nieuwe namen stijgt hij. Wat gebeurt er?", "The error on practice names drops, on new names it rises. What is happening?"],
      opts: [
        ["Het model leert de lijst uit het hoofd", "The model is learning the list by heart"],
        ["Het model is nog lang niet klaar met leren", "The model is far from finished learning"],
        ["De nieuwe namen zijn verkeerd gespeld", "The new names are spelled wrongly"],
        ["Het model kijkt niet ver genoeg terug", "The model does not look back far enough"]
      ],
      a: 0,
      why: ["Dat is het moment om te stoppen, of om meer namen te verzamelen.", "That is the moment to stop, or to collect more names."]
    },
    {
      q: ["Hoe schrijft het model een naam? Zet het op volgorde.", "How does the model write a name? Put it in order."],
      opts: [
        ["Kijken naar de laatste letters", "Look at the last letters"],
        ["Voor elke volgende letter een kans uitrekenen", "Work out a probability for each next letter"],
        ["Met toeval een letter kiezen", "Choose a letter with chance"],
        ["De letter achter de naam zetten", "Put the letter at the end of the name"],
        ["Stoppen als het eindteken gekozen is", "Stop when the end symbol is chosen"]
      ],
      why: ["De eerste vier stappen herhalen zich voor elke letter.", "The first four steps repeat for each letter."],
      kind: "order"
    }
  ],
  kern: [
    ["Een taalmodel leert voorspellen wat er hierna komt, uit gewone tekst.", "A language model learns to predict what comes next, from ordinary text."],
    ["Stop met trainen als de fout op nieuwe voorbeelden weer stijgt.", "Stop training when the error on new examples rises again."],
    ["Het model schrijft wat waarschijnlijk klinkt, niet wat waar is.", "The model writes what sounds likely, not what is true."]
  ]
});
