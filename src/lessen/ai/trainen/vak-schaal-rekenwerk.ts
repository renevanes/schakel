import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-schaal-rekenwerk",
  titel: ["Hoeveel rekenwerk een training kost", "How much computing a training run costs"],
  doel: ["Reken uit hoeveel berekeningen, videokaarten en dagen het trainen van een taalmodel kost.", "Work out how many calculations, graphics cards and days it takes to train a language model."],
  leer: ["Trainen kost ongeveer 6 berekeningen per gewicht per woordstukje. Een rekenzuinig model leert van zo’n 20 woordstukjes per gewicht, en een videokaart doet er ruwweg 10¹⁸ per uur.", "Training costs about 6 calculations per weight per token. A compute-efficient model learns from about 20 tokens per weight, and a graphics card does roughly 10¹⁸ an hour."],
  kaarten: [
    {
      kop: ["Zes sommen per gewicht", "Six sums per weight"],
      tekst: ["Bij elk woordstukje dat het model tijdens het trainen leest, rekent het met al zijn gewichten. Eerst vooruit, om te voorspellen: een keer en een plus per gewicht. Daarna terug, om te leren: dat kost ongeveer twee keer zoveel. Samen zijn dat zo’n 6 berekeningen per gewicht per woordstukje. Een model van een miljard gewichten doet dus 6 miljard berekeningen om van één stukje van een woord te leren. Bij gewoon gebruik zijn het er maar 2, want dan hoeft het niet terug.", "For every token the model reads during training, it calculates with all its weights. First forwards, to predict: one times and one plus per weight. Then backwards, to learn: that costs about twice as much. Together that is about 6 calculations per weight per token. So a model of a billion weights does 6 billion calculations to learn from one piece of a word. In ordinary use it is only 2 per weight, because then it need not go back."],
      bouwer: ["Het rekenwerk is dus ongeveer 6 × N × D, met N het aantal gewichten (parameters) en D het aantal woordstukjes (tokens). Een model met 1 miljard gewichten dat 20 miljard woordstukjes leest, kost 6 × 10⁹ × 2 × 10¹⁰ = 1,2 × 10²⁰ berekeningen.", "So the computing is about 6 × N × D, with N the number of weights (parameters) and D the number of tokens. A model with 1 billion weights that reads 20 billion tokens costs 6 × 10⁹ × 2 × 10¹⁰ = 1.2 × 10²⁰ calculations."],
      maker: ["Vooruit kost 2N per token (een vermenigvuldiging en een optelling per gewicht), terug 4N: de helling naar de ingangen en naar de gewichten, elk even duur als vooruit. Het rekenwerk van de aandacht zelf komt erbij, maar is bij een gewoon lang gesprek klein naast 6 × N × D.", "Forwards costs 2N per token (one multiplication and one addition per weight), backwards 4N: the gradient towards the inputs and towards the weights, each as expensive as forwards. The computing of attention itself comes on top, but at normal context lengths it is small next to 6 × N × D."]
    },
    {
      kop: ["Hoeveel tekst bij hoeveel gewichten", "How much text for how many weights"],
      tekst: ["Met een vaste hoeveelheid rekenwerk kun je kiezen: een groot model dat weinig leest, of een klein model dat veel leest. Onderzoekers vonden dat het beste resultaat ontstaat met ongeveer 20 woordstukjes per gewicht. Een model van 1 miljard gewichten leest dan 20 miljard woordstukjes. Toch wijken makers daar bewust van af: een kleiner model dat extra lang doorleest, kost meer om te trainen, maar is daarna jarenlang goedkoper in gebruik.", "With a fixed amount of computing you can choose: a big model that reads little, or a small model that reads a lot. Researchers found that the best result comes from about 20 tokens per weight. A model with 1 billion weights then reads 20 billion tokens. Yet makers deliberately depart from that: a smaller model that reads for extra long costs more to train, but is then cheaper to use for years."],
      bouwer: ["Dit heet rekenzuinig trainen (compute-optimal), naar een onderzoek uit 2022. Toch trainen makers kleine modellen nu vaak veel langer: een model van 8 miljard gewichten las 15 biljoen woordstukjes, bijna 2000 per gewicht. Trainen kost dan meer, maar het gebruik daarna is veel goedkoper.", "This is called compute-optimal training, after a study from 2022. Even so, makers now often train small models much longer: a model with 8 billion weights read 15 trillion tokens, almost 2000 per weight. Training then costs more, but using it afterwards is much cheaper."],
      maker: ["Het onderzoek schatte het verlies als L(N, D) = E + A/N^α + B/D^β, met α ≈ 0,34 en β ≈ 0,28. Bij een vast budget C = 6 × N × D groeien N en D dan ongeveer even snel mee met de wortel van C. Omdat een model daarna miljarden keren gebruikt wordt, telt de rekentijd bij het antwoorden vaak zwaarder dan die bij het trainen.", "The study estimated the loss as L(N, D) = E + A/N^α + B/D^β, with α ≈ 0.34 and β ≈ 0.28. With a fixed budget C = 6 × N × D, N and D then grow roughly equally fast with the square root of C. Because a model is used billions of times afterwards, the computing time for answering often counts for more than that for training."]
    },
    {
      kop: ["Hoeveel een videokaart doet", "How much a graphics card does"],
      tekst: ["Een moderne AI-videokaart haalt in de praktijk zo’n 300 biljoen berekeningen per seconde. In een uur is dat ongeveer 10¹⁸: een 1 met 18 nullen. Dan kun je uitrekenen hoeveel kaarturen een training kost: deel het rekenwerk door 10¹⁸. 1,2 × 10²⁰ is 120 kaarturen. Op papier kan zo’n kaart vaak twee keer zoveel. De rest gaat verloren aan wachten: op getallen uit het geheugen en op de andere kaarten waar hij mee samenwerkt.", "A modern AI graphics card manages about 300 trillion calculations per second in practice. In an hour that is roughly 10¹⁸: a 1 with 18 zeros. Then you can work out how many card-hours a training run costs: divide the computing by 10¹⁸. 1.2 × 10²⁰ is 120 card-hours. On paper such a card can often do twice as much. The rest is lost to waiting: for numbers from memory and for the other cards it works with."],
      bouwer: ["Op papier kan zo’n kaart bijna 1000 biljoen berekeningen per seconde met getallen van 16 bits. In de praktijk haal je daar 30 tot 50 procent van, omdat de kaart ook wacht op geheugen en op andere kaarten. Dat deel heet het rendement van de training.", "On paper such a card can do almost 1000 trillion calculations per second with 16-bit numbers. In practice you get 30 to 50 percent of that, because the card also waits for memory and for other cards. That share is called the efficiency of the training."],
      maker: ["Rendement = 6 × N × D ÷ (aantal kaarten × rekenkracht op papier × tijd). Met 1000 kaarten gaat een training van 3000 kaarturen in 3 uur, als het verdelen perfect gaat. Dat doet het nooit: hoe meer kaarten, hoe meer tijd er naar praten tussen de kaarten gaat.", "Efficiency = 6 × N × D ÷ (number of cards × computing power on paper × time). With 1000 cards a training run of 3000 card-hours takes 3 hours, if the sharing works perfectly. It never does: the more cards, the more time goes into talking between the cards."]
    },
    {
      kop: ["Wat het kost aan stroom", "What it costs in power"],
      tekst: ["Een AI-videokaart gebruikt zo’n 700 watt. Met de rest van de server en de koeling erbij is het ongeveer 1 kilowatt per kaart. 10 000 kaarten die een maand draaien, gebruiken dan 10 000 × 1 × 24 × 30 = 7,2 miljoen kilowattuur. Dat is zoveel als zo’n 2500 huishoudens in een jaar. Reken zelf ook eens met een prijs: bij 10 cent per kilowattuur is dat 720.000 euro, alleen aan stroom. De kaarten zelf zijn nog veel duurder.", "An AI graphics card uses about 700 watts. With the rest of the server and the cooling added it is roughly 1 kilowatt per card. 10,000 cards running for a month then use 10,000 × 1 × 24 × 30 = 7.2 million kilowatt-hours. That is as much as about 2500 households in a year. Work it out with a price too: at 10 cents per kilowatt-hour that is 720,000 euros, for power alone. The cards themselves are far more expensive still."],
      bouwer: ["Hoeveel energie er naast de kaarten naar koeling en stroomomzetting gaat, meet je met de PUE: alle energie gedeeld door de energie van de computers. Een goed datacenter zit rond 1,1 tot 1,2.", "How much energy goes to cooling and power conversion besides the cards you measure with the PUE: all energy divided by the energy of the computers. A good data centre is around 1.1 to 1.2."],
      maker: ["De grootste trainingen gebruikten in 2024 al tienduizenden kaarten tegelijk, tientallen megawatt. Bij het verdelen van het werk letten makers ook op de stroomaansluiting: als duizenden kaarten tegelijk van rekenen naar wachten gaan, schommelt het verbruik met megawatts per seconde.", "The largest training runs in 2024 already used tens of thousands of cards at once, tens of megawatts. When sharing out the work, makers also watch the power connection: when thousands of cards switch from computing to waiting at the same time, the consumption swings by megawatts per second."]
    },
    {
      kop: ["Groter wordt voorspelbaar beter", "Bigger gets predictably better"],
      tekst: ["Makers proberen een groot model niet blind. Ze trainen eerst een reeks kleine modellen en kijken hoe de fout zakt als het rekenwerk groeit. Die lijn loopt heel regelmatig door. Zo kunnen ze voorspellen hoe goed het grote model wordt, voordat ze er miljoenen aan uitgeven. Zo’n regelmatige lijn heet een schaalwet. Wat die lagere fout in de praktijk oplevert, blijft wel een verrassing.", "Makers do not try a big model blindly. They first train a series of small models and look at how the error drops as the computing grows. That line continues very regularly. That way they can predict how good the big model will be, before spending millions on it. Such a regular line is called a scaling law. What that lower error brings in practice does remain a surprise."],
      bouwer: ["Op een grafiek met logaritmische assen is het bijna een rechte lijn: tien keer zoveel rekenwerk geeft steeds ongeveer dezelfde stap minder fout.", "On a graph with logarithmic axes it is almost a straight line: ten times as much computing keeps giving about the same step less error."],
      maker: ["De fout zakt als een macht van het rekenwerk: L ≈ L₀ + a·C^(−γ). Wat de fout precies betekent voor nuttige vaardigheden is lastiger te voorspellen; sommige vaardigheden lijken ineens te verschijnen. Daarom meten makers naast de fout ook taken.", "The error drops as a power of the computing: L ≈ L₀ + a·C^(−γ). What the error means exactly for useful skills is harder to predict; some skills seem to appear suddenly. That is why makers measure tasks besides the error."]
    },
    {
      kop: ["Reken het na: een model van 70 miljard", "Work it out: a model of 70 billion"],
      tekst: ["Een model van 70 miljard gewichten leest met 20 woordstukjes per gewicht 1,4 biljoen woordstukjes. Het rekenwerk is 6 × 70 miljard × 1,4 biljoen: ongeveer 6 × 10²³ berekeningen. Gedeeld door 10¹⁸ per kaartuur is dat zo’n 600.000 kaarturen. Met 10.000 kaarten tegelijk is de training na ongeveer 60 uur klaar, als alles meezit. In het echt duurt het langer.", "A model of 70 billion weights reads 1.4 trillion tokens at 20 tokens per weight. The computation is 6 × 70 billion × 1.4 trillion: about 6 × 10²³ calculations. Divided by 10¹⁸ per card hour that is about 600,000 card hours. With 10,000 cards at once the training is done after about 60 hours, if everything goes well. In reality it takes longer."],
      bouwer: ["6 × 7 × 10¹⁰ × 1,4 × 10¹² = 5,9 × 10²³. Bij 10¹⁸ per kaartuur is dat 590.000 kaarturen, ongeveer 60 uur op 10.000 kaarten. In de praktijk duurt het langer, door wachten op het netwerk, uitval en opnieuw beginnen.", "6 × 7 × 10¹⁰ × 1.4 × 10¹² = 5.9 × 10²³. At 10¹⁸ per card hour that is 590,000 card hours, about 60 hours on 10,000 cards. In practice it takes longer, because of waiting for the network, failures and restarts."],
      maker: ["C ≈ 6 · N · D met N = 7 · 10¹⁰ en D = 1,4 · 10¹² geeft 5,9 · 10²³ FLOP. Bij een effectieve benutting van 30 tot 40 procent van de piek klopt 10¹⁸ per GPU-uur grofweg. Veel modellen trainen tegenwoordig ver voorbij 20 tokens per parameter, omdat een kleiner model goedkoper is om te gebruiken.", "C ≈ 6 · N · D with N = 7 · 10¹⁰ and D = 1.4 · 10¹² gives 5.9 · 10²³ FLOP. At an effective utilisation of 30 to 40 per cent of peak, 10¹⁸ per GPU hour is roughly right. Many models now train far beyond 20 tokens per parameter, because a smaller model is cheaper to use."]
    }
  ],
  proef: {
    w: "schaalRekenwerk",
    kop: ["Proefje: reken een training door", "Try it: work out a training run"],
    tekst: ["Reken met 20 woordstukjes per gewicht, 6 berekeningen per gewicht per woordstukje en 10¹⁸ berekeningen per kaartuur. Gewichten en woordstukjes staan in miljarden.", "Calculate with 20 tokens per weight, 6 calculations per weight per token and 10¹⁸ calculations per card-hour. Weights and tokens are in billions."],
    opdracht: ["Reken alle vier de vragen goed uit.", "Work out all four questions correctly."]
  },
  vragen: [
    {
      q: ["Waarom kost trainen ongeveer 6 berekeningen per gewicht per woordstukje?", "Why does training cost about 6 calculations per weight per token?"],
      opts: [
        ["2 vooruit en 4 terug", "2 forwards and 4 backwards"],
        ["Elk gewicht wordt zes keer opgeslagen op schijf", "Every weight is stored six times on disk"],
        ["Er zijn altijd zes lagen in een model", "There are always six layers in a model"],
        ["Elk woordstukje heeft zes letters", "Every token has six letters"]
      ],
      a: 0,
      why: ["Voorspellen kost een keer en een plus per gewicht; leren kost ongeveer twee keer zoveel.", "Predicting costs one times and one plus per weight; learning costs about twice as much."]
    },
    {
      q: ["Een model heeft 2 miljard gewichten. Hoeveel woordstukjes leest het rekenzuinig?", "A model has 2 billion weights. How many tokens does it read compute-optimally?"],
      opts: [
        ["40 miljard", "40 billion"],
        ["2 miljard", "2 billion"],
        ["20 miljard", "20 billion"],
        ["4 biljoen", "4 trillion"]
      ],
      a: 0,
      why: ["Ongeveer 20 per gewicht: 20 × 2 miljard = 40 miljard.", "About 20 per weight: 20 × 2 billion = 40 billion."]
    },
    {
      q: ["Waarom trainen makers kleine modellen vaak veel langer dan rekenzuinig?", "Why do makers often train small models much longer than compute-optimal?"],
      opts: [
        ["Daarna is het gebruik veel goedkoper", "Using it afterwards is much cheaper"],
        ["Lang trainen kost geen stroom", "Long training costs no power"],
        ["Kleine modellen kunnen niet kort leren", "Small models cannot learn briefly"],
        ["Omdat de wet het voorschrijft", "Because the law requires it"]
      ],
      a: 0,
      why: ["Een model wordt miljarden keren gebruikt; een klein model is bij elk antwoord goedkoper.", "A model is used billions of times; a small model is cheaper for every answer."]
    },
    {
      q: ["Wat helpt om te voorspellen hoe goed een groot model wordt?", "What helps to predict how good a big model will be?"],
      opts: [
        ["Eerst een reeks kleine modellen trainen", "First training a series of small models"],
        ["Kijken hoe de fout zakt als het rekenwerk groeit", "Looking at how the error drops as the computing grows"],
        ["De lijn van die kleine modellen doortrekken", "Extending the line of those small models"],
        ["Het grote model één dag laten draaien en dan stoppen", "Running the big model for one day and then stopping"]
      ],
      a: [0, 1, 2],
      why: ["Schaalwetten maken het mogelijk vooraf te rekenen, voordat je het grote budget uitgeeft.", "Scaling laws make it possible to calculate in advance, before spending the big budget."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Trainen kost ongeveer 6 berekeningen per gewicht per woordstukje.", "Training costs about 6 calculations per weight per token."],
    ["Bij elk gewicht hoort zo’n 20 woordstukjes tekst om van te leren.", "Each weight goes with about 20 tokens of text to learn from."],
    ["Met kleine proefmodellen voorspel je hoe goed een groot model wordt.", "With small trial models you predict how good a large model will be."]
  ]
});
