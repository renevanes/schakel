import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-in-het-model-kijken",
  titel: ["In het model kijken", "Looking inside the model"],
  doel: ["Zie hoe onderzoekers begrippen terugvinden als richtingen in een model, en hoe je het gedrag verandert door aan zo’n richting te draaien.", "See how researchers find concepts as directions in a model, and how you change behaviour by turning such a direction."],
  leer: ["Begrippen zitten in een model vaak als richtingen in de binnentoestand. Die kun je meten, uit elkaar trekken en zelfs bijsturen, maar een volledige uitleg is nog ver weg.", "Concepts often sit in a model as directions in the inner state. You can measure them, pull them apart and even steer them, but a complete explanation is still far away."],
  kaarten: [
    {
      kop: ["Waarom naar binnen kijken?", "Why look inside?"],
      tekst: ["Je kunt een model testen door vragen te stellen en de antwoorden te bekijken. Dan weet je wat het doet, maar niet waarom. Een model dat in tests netjes antwoordt, kan om de verkeerde reden goed scoren. Wie naar binnen kan kijken, ziet misschien of het een antwoord echt weet, raadt of iets verbergt. Een arts luistert ook niet alleen naar je klacht, maar maakt soms een foto.", "You can test a model by asking questions and looking at the answers. Then you know what it does, but not why. A model that answers neatly in tests can score well for the wrong reason. Whoever can look inside might see whether it really knows an answer, guesses or hides something. A doctor does not only listen to your complaint either, but sometimes takes an X-ray."],
      bouwer: ["Dit vakgebied heet interpreteerbaarheid. De variant die probeert de echte rekenstappen in het netwerk te begrijpen, zoals je een stuk code leest, heet mechanistische interpreteerbaarheid.", "This field is called interpretability. The variant that tries to understand the real calculation steps in the network, the way you read a piece of code, is called mechanistic interpretability."],
      maker: ["Het doel is een verklaring die oorzakelijk klopt: als je het gevonden onderdeel verandert, verandert het gedrag zoals voorspeld. Daarom combineert men kijken met ingrijpen, zoals activaties vervangen door die van een andere vraag (activation patching).", "The goal is an explanation that is causally right: if you change the component found, behaviour changes as predicted. That is why looking is combined with intervening, such as replacing activations with those of another question (activation patching)."]
    },
    {
      kop: ["Een meetlat in het model", "A measuring stick in the model"],
      tekst: ["Neem honderden zinnen die vrolijk of somber zijn, en bewaar voor elke zin de binnentoestand van een laag: een rij van duizenden getallen. Leer dan een eenvoudige rechte lijn die vrolijk van somber scheidt. Lukt dat goed, dan zit ‘vrolijk’ in het model als een richting. Zo’n lijn heet een probe. Let op: dat je iets kunt aflezen, bewijst nog niet dat het model het ook gebruikt voor zijn antwoord. Dat moet je apart testen.", "Take hundreds of sentences that are cheerful or gloomy, and keep for each sentence the inner state of one layer: a row of thousands of numbers. Then learn a simple straight line that separates cheerful from gloomy. If that works well, ‘cheerful’ is in the model as a direction. Such a line is called a probe. Watch out: that you can read something off does not yet prove that the model also uses it for its answer. You have to test that separately."],
      bouwer: ["Zo’n kleine meetlat heet een lineaire probe. Op deze manier vond men richtingen voor waar en onwaar, voor taal, voor tijd en plaats, en voor of het model denkt dat het getest wordt.", "Such a small measuring stick is called a linear probe. This way people found directions for true and false, for language, for time and place, and for whether the model thinks it is being tested."],
      maker: ["Een probe toont dat informatie te lezen is, niet dat het model haar gebruikt. Een sterke probe op een willekeurig netwerk is een waarschuwing. Daarom vergelijkt men met controletaken en test men oorzakelijk door langs de richting te schuiven.", "A probe shows that information can be read, not that the model uses it. A strong probe on a random network is a warning. That is why people compare with control tasks and test causally by shifting along the direction."]
    },
    {
      kop: ["Meer begrippen dan neuronen", "More concepts than neurons"],
      tekst: ["Je zou hopen dat elk neuron één begrip is. Dat valt tegen: één neuron reageert op Chinese tekst, op katten en op foutmeldingen tegelijk. Het model kent veel meer begrippen dan het neuronen heeft, en propt ze in schuine richtingen door elkaar. Zolang ze zelden tegelijk voorkomen, gaat dat goed. Vergelijk het met een kast met te weinig laden: sokken en sjaals kunnen best samen, als je ze maar nooit tegelijk zoekt.", "You would hope that every neuron is one concept. That turns out not to be so: one neuron responds to Chinese text, to cats and to error messages at the same time. The model knows many more concepts than it has neurons, and crams them together in slanting directions. As long as they rarely occur together, that works. Compare it with a cupboard with too few drawers: socks and scarves can share, as long as you never look for them at the same time."],
      bouwer: ["Dit heet superpositie, en zo’n neuron met meerdere betekenissen heet polysemantisch. In een ruimte van duizend getallen passen veel meer dan duizend richtingen die bijna haaks op elkaar staan.", "This is called superposition, and such a neuron with several meanings is called polysemantic. In a space of a thousand numbers far more than a thousand directions fit that are almost at right angles to each other."],
      maker: ["In speelgoedmodellen laat men zien dat superpositie ontstaat als begrippen schaars zijn en het aantal dimensies te klein. Het aantal bijna-haakse richtingen groeit exponentieel met de dimensie (Johnson-Lindenstrauss).", "In toy models it was shown that superposition arises when concepts are sparse and the number of dimensions is too small. The number of almost-orthogonal directions grows exponentially with the dimension (Johnson-Lindenstrauss)."]
    },
    {
      kop: ["Begrippen uit elkaar trekken", "Pulling concepts apart"],
      tekst: ["Om die begrippen te vinden, train je een tweede netwerk dat elke binnentoestand schrijft als een som van een paar richtingen uit een hele grote lijst, soms miljoenen. Elke keer mogen er maar een paar aan staan. Veel richtingen blijken dan één duidelijk begrip te zijn: een bekende brug, code met een fout, een vleiende toon. De naam erbij verzint een mens, na het lezen van voorbeelden.", "To find those concepts, you train a second network that writes every inner state as a sum of a few directions from a very large list, sometimes millions. Each time only a few may be on. Many directions then turn out to be one clear concept: a famous bridge, code with a bug, a flattering tone. A person thinks up the name for it, after reading examples."],
      bouwer: ["Dit heet een schaarse autoencoder (sparse autoencoder). De gevonden richtingen heten features. In 2024 vond men zo miljoenen features in een groot taalmodel, ook in meerdere talen en voor beeld en tekst samen.", "This is called a sparse autoencoder. The directions found are called features. In 2024 millions of features were found this way in a large language model, also across several languages and for image and text together."],
      maker: ["Verlies = ‖h − W_d × f‖² + λ × ‖f‖₁ met f = ReLU(W_e × h + b). Niet alles wordt uitgelegd: een deel van de toestand blijft over (de reconstructiefout), en sommige features zijn moeilijk te benoemen. Transcoders vervangen een heel voedingsblok door zulke features.", "Loss = ‖h − W_d × f‖² + λ × ‖f‖₁ with f = ReLU(W_e × h + b). Not everything is explained: part of the state remains (the reconstruction error), and some features are hard to name. Transcoders replace a whole feed-forward block with such features."]
    },
    {
      kop: ["Aan een richting draaien", "Turning a direction"],
      tekst: ["Als ‘vrolijk’ een richting is, kun je die er tijdens het schrijven bij optellen. Neem twee getallen: het eerste zegt hoe vrolijk, het tweede is iets anders. Een somber begin is (−1, 0,5). Tel er 4 keer de richting (1, 0) bij op, dan wordt het eerste getal −1 + 4 = 3, en het tweede blijft 0,5. Nu is het (3, 0,5): vrolijk. Tel je er 8 keer bij op, dan wordt het eerste getal zo groot dat het al het andere overstemt en de tekst onzin wordt. Een beetje sturen werkt dus, te veel breekt. Voor onderzoekers is dit een bewijs: de richting doet echt iets.", "If ‘cheerful’ is a direction, you can add it during writing. Take two numbers: the first says how cheerful, the second is something else. A gloomy start is (−1, 0.5). Add 4 times the direction (1, 0), and the first number becomes −1 + 4 = 3, while the second stays 0.5. Now it is (3, 0.5): cheerful. If you add it 8 times, the first number becomes so big that it drowns out everything else and the text turns into nonsense. So a bit of steering works, too much breaks. For researchers this is proof: the direction really does something."],
      bouwer: ["Dit heet sturen met activaties (activation steering). Een bekend voorbeeld: een model dat een brug-feature sterk aangezet kreeg, begon over elk onderwerp die brug te noemen, en noemde zichzelf zelfs de brug. Het laat zien dat de feature echt iets doet.", "This is called activation steering. A well-known example: a model that had a bridge feature switched on strongly started mentioning that bridge on every subject, and even called itself the bridge. It shows that the feature really does something."],
      maker: ["Een stuurrichting vindt men ook simpel als het verschil van gemiddelde activaties tussen twee groepen zinnen. Het werkt als een lichtere vorm van fijnafstemmen; men gebruikt het ook om een richting juist weg te halen, bijvoorbeeld voor weigeren.", "A steering direction is also found simply as the difference of average activations between two groups of sentences. It works as a lighter form of fine-tuning; it is also used to remove a direction, for example for refusing."]
    },
    {
      kop: ["Wat we nog niet weten", "What we do not know yet"],
      tekst: ["Onderzoekers kunnen nu stukjes van een model lezen, zoals hoe het bij een som de tientallen en eenheden apart bijhoudt, of vooruit plant welk woord moet rijmen. Maar een volledige uitleg van een groot model is er nog lang niet. En wat een model in zijn gedachtegang opschrijft, is niet altijd de echte reden voor zijn antwoord. Eerlijk ‘we weten het niet’ zeggen hoort er dus bij.", "Researchers can now read pieces of a model, such as how in a sum it keeps track of tens and units separately, or plans ahead which word has to rhyme. But a complete explanation of a large model is still far off. And what a model writes in its chain of thought is not always the real reason for its answer. So honestly saying ‘we do not know’ is part of it."],
      bouwer: ["Met attributiegrafen volgt men voor één vraag welke features welke andere aanzetten, tot aan het antwoord. Dat lukt voor korte vragen en kost veel handwerk. Het veld groeit snel, omdat het een van de weinige manieren is om te controleren wat een model van binnen doet.", "With attribution graphs people trace for one question which features switch on which others, all the way to the answer. That works for short questions and takes a lot of manual work. The field is growing fast, because it is one of the few ways to check what a model does inside."],
      maker: ["Onderzoek naar trouwheid van de gedachtegang laat zien dat modellen een gebruikte hint vaak niet noemen. Een leesbare gedachtegang is daarom nuttig voor toezicht, maar geen bewijs; men combineert hem met interpreteerbaarheid en gedragstests.", "Research into faithfulness of the chain of thought shows that models often do not mention a hint they used. A readable chain of thought is therefore useful for oversight, but no proof; it is combined with interpretability and behavioural tests."]
    },
    {
      kop: ["Miljoenen begrippen en een brug", "Millions of concepts and a bridge"],
      tekst: ["In 2024 trokken onderzoekers uit één groot taalmodel zo’n 34 miljoen begrippen los. Eén begrip ging aan bij de Golden Gate Bridge in San Francisco: bij teksten, bij plaatjes en in andere talen. Zetten ze dat begrip kunstmatig hoog, dan begon het model zichzelf de brug te noemen. Zo zie je dat zo’n begrip echt iets doet in het model. Daarna zetten ze hem weer uit.", "In 2024 researchers pulled about 34 million concepts out of one large language model. One concept switched on for the Golden Gate Bridge in San Francisco: in texts, in pictures and in other languages. When they artificially turned that concept up high, the model started calling itself the bridge. That shows such a concept really does something in the model. Then they turned it off again."],
      bouwer: ["Het tweede netwerk dat begrippen uit elkaar trekt, had hier 34 miljoen uitgangen, terwijl het model maar enkele duizenden getallen per laag heeft. Elk begrip is een richting. Door een richting op te tellen tijdens het schrijven, verandert het gedrag van het model voorspelbaar.", "The second network that pulls concepts apart had 34 million outputs here, while the model has only a few thousand numbers per layer. Each concept is a direction. By adding a direction while writing, the behaviour of the model changes predictably."],
      maker: ["Scaling Monosemanticity (Anthropic, 2024) trainde sparse autoencoders met tot 34 miljoen features op de residustroom van Claude 3 Sonnet. Features waren multimodaal en meertalig. Feature steering (Golden Gate Claude) bewees causale invloed, niet alleen correlatie.", "Scaling Monosemanticity (Anthropic, 2024) trained sparse autoencoders with up to 34 million features on the residual stream of Claude 3 Sonnet. Features were multimodal and multilingual. Feature steering (Golden Gate Claude) showed causal influence, not just correlation."]
    }
  ],
  proef: {
    w: "diepRichting",
    kop: ["Proefje: draai aan een richting", "Try it: turn a direction"],
    tekst: ["De binnentoestand begint somber. Tel er α keer de richting ‘vrolijk’ bij op en kijk wat het model schrijft.", "The inner state starts gloomy. Add α times the direction ‘cheerful’ and see what the model writes."],
    opdracht: ["Maak de tekst vrolijk zonder dat hij breekt.", "Make the text cheerful without breaking it."]
  },
  vragen: [
    {
      q: ["De toestand is (−1, 0,5). Je telt 2 keer de richting (1, 0) erbij op. Wat wordt hij?", "The state is (−1, 0.5). You add 2 times the direction (1, 0). What does it become?"],
      opts: [
        ["(1, 0,5)", "(1, 0.5)"],
        ["(2, 0,5)", "(2, 0.5)"],
        ["(−1, 2,5)", "(−1, 2.5)"],
        ["(1, 2,5)", "(1, 2.5)"]
      ],
      a: 0,
      why: ["−1 + 2 × 1 = 1, en 0,5 + 2 × 0 = 0,5.", "−1 + 2 × 1 = 1, and 0.5 + 2 × 0 = 0.5."]
    },
    {
      q: ["Wat bewijst een goede lineaire probe niet?", "What does a good linear probe not prove?"],
      opts: [
        ["Dat het model die informatie ook gebruikt", "That the model also uses that information"],
        ["Dat de informatie te lezen is", "That the information can be read"],
        ["Dat er een richting voor bestaat", "That a direction exists for it"],
        ["Dat een rechte lijn kan scheiden", "That a straight line can separate"]
      ],
      a: 0,
      why: ["Lezen is iets anders dan gebruiken. Daarvoor moet je ingrijpen en kijken of het gedrag verandert.", "Reading is something different from using. For that you have to intervene and see whether behaviour changes."]
    },
    {
      q: ["Waarom reageert één neuron vaak op heel verschillende dingen?", "Why does one neuron often respond to very different things?"],
      opts: [
        ["Het heeft meer begrippen dan neuronen", "It has more concepts than neurons"],
        ["Neuronen kunnen maar één getal onthouden", "Neurons can only remember one number"],
        ["Elk neuron wordt willekeurig aangezet", "Every neuron is switched on at random"],
        ["De binnentoestand wordt elke stap gewist", "The inner state is erased every step"]
      ],
      a: 0,
      why: ["Dat heet superpositie: begrippen liggen in schuine richtingen door elkaar.", "That is called superposition: concepts lie mixed together in slanting directions."]
    },
    {
      q: ["Wat klopt er over in een model kijken?", "What is true about looking inside a model?"],
      opts: [
        ["Een schaarse autoencoder vindt richtingen die vaak één begrip zijn", "A sparse autoencoder finds directions that are often one concept"],
        ["Te sterk sturen maakt de tekst onzin", "Steering too strongly makes the text nonsense"],
        ["De gedachtegang van een model is niet altijd de echte reden", "A model’s chain of thought is not always the real reason"],
        ["Elk neuron in het netwerk staat voor precies één begrip", "Every neuron in the network stands for exactly one concept"],
        ["Grote taalmodellen zijn inmiddels helemaal uitgelegd", "Large language models have by now been fully explained"]
      ],
      a: [0, 1, 2],
      why: ["Features, sturen en de grenzen van de gedachtegang kloppen. Neuronen zijn vaak polysemantisch, en volledige uitleg is er nog niet.", "Features, steering and the limits of the chain of thought are right. Neurons are often polysemantic, and a complete explanation does not exist yet."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Begrippen zitten in een model vaak als richtingen.", "Concepts often sit in a model as directions."],
    ["Een schaarse autoencoder trekt door elkaar liggende begrippen uit elkaar.", "A sparse autoencoder pulls apart concepts that lie mixed together."],
    ["Een beetje sturen langs een richting verandert gedrag; te veel breekt de tekst.", "A bit of steering along a direction changes behaviour; too much breaks the text."]
  ]
});
