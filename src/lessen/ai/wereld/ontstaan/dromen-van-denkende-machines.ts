import { les } from '../../../les.ts';

export default les({
  slug: "ai-hist-dromen-van-denkende-machines",
  titel: ["Dromen van denkende machines", "Dreaming of thinking machines"],
  doel: ["Ontdek hoe mensen al eeuwen voor de computer nadachten over machines die denken, en hoe dat in 1950 een echte onderzoeksvraag werd.", "Discover how people thought about machines that think centuries before the computer, and how that became a real research question in 1950."],
  leer: ["Het idee van een denkende machine is veel ouder dan de computer. Tussen 1843 en 1950 werd de droom stap voor stap een vraag die je kunt onderzoeken: wat kan een machine met tekens doen, hoe rekent een zenuwcel, en hoe toets je of iets denkt?", "The idea of a thinking machine is much older than the computer. Between 1843 and 1950 the dream became, step by step, a question you can investigate: what can a machine do with symbols, how does a nerve cell calculate, and how do you test whether something thinks?"],
  kaarten: [
    {
      kop: ["De eend die niet echt at", "The duck that did not really eat"],
      tekst: ["In 1739 liet Jacques de Vaucanson in Parijs een mechanische eend zien. Hij klapperde met zijn vleugels, pikte graan op en poepte even later. Het publiek dacht dat de eend zijn eten echt verteerde. Later bleek dat het graan in een bakje bleef liggen, en dat de poep er vooraf al in zat. Toch was de eend knap werk: honderden bewegende delen deden een dier na. De vraag bleef hangen: is iets nadoen hetzelfde als het echt kunnen?", "In 1739 Jacques de Vaucanson showed a mechanical duck in Paris. It flapped its wings, picked up grain and pooped a little later. The audience thought the duck really digested its food. Later it turned out that the grain stayed in a small box, and that the poop had been put in beforehand. Still, the duck was clever work: hundreds of moving parts imitated an animal. The question remained: is imitating something the same as really being able to do it?"],
      bouwer: ["Zo’n bewegende machine in de vorm van een dier of mens heet een automaat. Hij volgt altijd dezelfde bewegingen, vastgelegd in tandwielen en nokken (bobbels op een draaiende as). Hij merkt niets van zijn omgeving en kan dus ook niets kiezen.", "Such a moving machine in the shape of an animal or person is called an automaton. It always follows the same movements, fixed in gears and cams (bumps on a turning shaft). It notices nothing of its surroundings, so it cannot choose anything either."],
      maker: ["Vaucanson ontwierp later ook een weefgetouw dat zichzelf bestuurde. Joseph Jacquard bouwde daarop voort met ponskaarten. Zo loopt er een lijn van speelgoed voor het hof naar machines met een los programma.", "Vaucanson later also designed a loom that controlled itself. Joseph Jacquard built on it with punched cards. So a line runs from toys for the court to machines with a separate program."]
    },
    {
      kop: ["Ada Lovelace ziet meer dan sommen", "Ada Lovelace sees more than sums"],
      tekst: ["Charles Babbage ontwierp in Londen een rekenmachine op stoom, die nooit is afgebouwd. Ada Lovelace schreef er in 1843 lange notities bij. Zij zag iets wat bijna niemand zag: als getallen ook iets anders mogen betekenen, zoals noten, dan kan zo’n machine misschien muziek maken. Ze schreef er meteen een grens bij. De machine bedenkt zelf niets nieuws. Hij doet alleen wat wij hem kunnen opdragen. Over die zin praten mensen nu nog steeds.", "In London, Charles Babbage designed a calculating machine powered by steam, which was never finished. In 1843 Ada Lovelace wrote long notes about it. She saw something hardly anyone saw: if numbers may also stand for something else, such as musical notes, such a machine could perhaps make music. She added a limit right away. The machine does not come up with anything new itself. It only does what we are able to order it to do. People still talk about that sentence today."],
      bouwer: ["In haar notities staat ook hoe de machine een lastige rij getallen moest uitrekenen, stap voor stap. Dat wordt vaak het eerste computerprogramma genoemd, al had Babbage zelf eerder ook kortere voorbeelden gemaakt.", "Her notes also show how the machine should calculate a difficult row of numbers, step by step. That is often called the first computer program, although Babbage himself had made shorter examples earlier."],
      maker: ["Het gaat om de getallen van Bernoulli, in noot G. Turing gaf haar grens in 1950 een naam: Lady Lovelace’s objection. Zijn antwoord was dat machines hem heel vaak verrasten, omdat niemand alle gevolgen van regels overziet.", "It concerns the Bernoulli numbers, in Note G. In 1950 Turing gave her limit a name: Lady Lovelace’s objection. His answer was that machines very often surprised him, because nobody oversees all the consequences of rules."]
    },
    {
      kop: ["Een zenuwcel als schakelaar", "A nerve cell as a switch"],
      tekst: ["In 1943 werkten twee Amerikanen samen: Warren McCulloch, die hersenen onderzocht, en Walter Pitts, een jonge wiskundige zonder afgemaakte school. Zij tekenden een zenuwcel als een simpele schakelaar. Komen er genoeg signalen binnen, dan geeft de cel er zelf een door. Komen er te weinig, dan blijft hij stil. Met een netje van zulke cellen kun je EN, OF en NIET maken. Dus kan een net van heel domme deeltjes samen rekenen en redeneren.", "In 1943 two Americans worked together: Warren McCulloch, who studied brains, and Walter Pitts, a young mathematician who never finished school. They drew a nerve cell as a simple switch. If enough signals come in, the cell passes one on itself. If too few come in, it stays silent. With a small net of such cells you can make AND, OR and NOT. So a net of very simple parts can calculate and reason together."],
      bouwer: ["Dit is het eerste kunstmatige neuron, op papier. Er zat nog geen leren in: de mensen kozen zelf de drempel en de verbindingen. Het neuron van nu telt nog steeds signalen op, maar met gewichten die uit voorbeelden komen.", "This is the first artificial neuron, on paper. There was no learning in it yet: people chose the threshold and the connections themselves. Today’s neuron still adds up signals, but with weights that come from examples."],
      maker: ["Een cel met twee ingangen en drempel 2 is een EN-poort, met drempel 1 een OF-poort. Hun artikel heette A Logical Calculus of the Ideas Immanent in Nervous Activity, en John von Neumann gebruikte hun tekenwijze in 1945.", "A cell with two inputs and threshold 2 is an AND gate, with threshold 1 an OR gate. Their paper was called A Logical Calculus of the Ideas Immanent in Nervous Activity, and John von Neumann used their notation in 1945."]
    },
    {
      kop: ["Het spel van Alan Turing", "Alan Turing’s game"],
      tekst: ["Kan een machine denken? Alan Turing vond dat in 1950 een vage vraag, want niemand weet precies wat denken is. Hij verving hem door een spel. Een mens stelt via getypte berichten vragen aan twee spelers die hij niet ziet: een mens en een machine. Lukt het niet om ze goed uit elkaar te houden, dan doet de machine het spel goed. Zo werd een vraag voor filosofen een proef die je echt kunt uitvoeren, met een uitslag.", "Can a machine think? In 1950 Alan Turing found that a vague question, because nobody knows exactly what thinking is. He replaced it with a game. A person puts questions through typed messages to two players they cannot see: a person and a machine. If they do not manage to tell the two apart well, the machine plays the game well. That turned a question for philosophers into a trial you can really do, with a result."],
      bouwer: ["Turing gokte dat een computer rond het jaar 2000 een gewone vrager vaak voor de gek kon houden. Na vijf minuten zou die hooguit 70 van de 100 keer goed raden. Dat duurde langer dan hij dacht, maar chatbots van nu komen zover.", "Turing guessed that around the year 2000 a computer could often fool an average questioner. After five minutes they would guess right at most 70 times out of 100. That took longer than he thought, but today’s chatbots get that far."],
      maker: ["Hij rekende op een geheugen van ongeveer 10⁹ bits, dus 125 megabyte. Dat klopte aardig met de computers van 2000. Niet het geheugen was de rem, maar de vraag hoe je er de kennis in krijgt.", "He counted on a memory of about 10⁹ bits, so 125 megabytes. That fitted the computers of 2000 quite well. The memory was not the obstacle, but the question of how to get the knowledge into it."]
    },
    {
      kop: ["Een kind dat nog alles moet leren", "A child that still has to learn everything"],
      tekst: ["Hoe krijg je alle kennis van een volwassene in een machine? Turing had in hetzelfde artikel een slim voorstel: begin niet met een volwassene, maar met een kind. Maak een eenvoudig programma dat bijna niets weet, en geef het daarna les. Beloon wat goed gaat en corrigeer wat fout gaat. Dat klonk toen vreemd, want computers waren er om opdrachten uit te voeren. Toch lijkt het veel op hoe AI nu wordt gemaakt: eerst leeg, dan leren van voorbeelden.", "How do you get all the knowledge of an adult into a machine? In the same article Turing had a clever proposal: do not start with an adult, but with a child. Make a simple program that knows almost nothing, and then teach it. Reward what goes right and correct what goes wrong. That sounded odd back then, because computers were there to carry out instructions. Yet it is a lot like how AI is made now: empty first, then learning from examples."],
      bouwer: ["De eerste zestig jaar kozen de meeste onderzoekers toch voor de andere weg: zelf alle regels opschrijven. Pas rond 2012 won het leren het van de regels. In de volgende lessen zie je waarom dat zo lang duurde.", "For the first sixty years most researchers still chose the other way: writing down all the rules themselves. Only around 2012 did learning beat rules. In the next lessons you see why that took so long."],
      maker: ["Turing verwachtte ook dat de leraar vaak niet precies weet wat er in zijn leerling gebeurt. Bij grote netwerken is dat zo: het gedrag kun je sturen, maar de miljarden gewichten zijn nauwelijks te lezen.", "Turing also expected that the teacher would often not know exactly what happens inside the pupil. With large networks that is so: you can steer the behaviour, but the billions of weights can hardly be read."]
    }
  ],
  proef: {
    w: "ai-hist-dromen-van-denkende-machines-p",
    kop: ["Proefje: van droom naar vraag", "Try it: from dream to question"],
    tekst: ["Vijf ideeën uit bijna drie eeuwen. Welk idee kwam eerst?", "Five ideas from almost three centuries. Which idea came first?"],
    opdracht: ["Zet de vijf ideeën op volgorde, van oud naar nieuw.", "Put the five ideas in order, from old to new."]
  },
  vragen: [
    {
      q: ["Waarom verving Turing de vraag of een machine kan denken door een spel?", "Why did Turing replace the question whether a machine can think with a game?"],
      opts: [
        ["Een spel heeft een uitslag, het woord denken is te vaag", "A game has a result, the word thinking is too vague"],
        ["Computers konden in 1950 alleen nog maar spelletjes spelen", "Computers could only play games in 1950 and nothing else"],
        ["Hij wilde bewijzen dat een machine nooit kan denken", "He wanted to prove that a machine can never think"],
        ["Hij zocht een nieuw spel om te verkopen", "He was looking for a new game to sell"]
      ],
      a: 0,
      why: ["Niemand weet precies wat denken is. Of een vrager twee spelers uit elkaar houdt, kun je gewoon meten.", "Nobody knows exactly what thinking is. Whether a questioner can tell two players apart is something you can simply measure."]
    },
    {
      q: ["Wat zag Ada Lovelace al in 1843?", "What did Ada Lovelace already see in 1843?"],
      opts: [
        ["Getallen in een machine kunnen ook iets anders voorstellen", "Numbers in a machine can also stand for something else"],
        ["Een machine die rekent krijgt vanzelf eigen ideeën en gevoel", "A machine that calculates gets its own ideas and feelings by itself"],
        ["Een zenuwcel werkt met een drempel", "A nerve cell works with a threshold"],
        ["Machines leren het best van beloning", "Machines learn best from rewards"]
      ],
      a: 0,
      why: ["Als een getal ook een noot mag zijn, kan een rekenmachine met muziek werken. Zelf iets bedenken kon hij volgens haar niet.", "If a number may also be a musical note, a calculating machine can work with music. According to her it could not come up with anything itself."]
    },
    {
      q: ["Wat klopt er over het neuron van McCulloch en Pitts?", "What is true about the neuron of McCulloch and Pitts?"],
      opts: [
        ["Het geeft een signaal door als er genoeg binnenkomen", "It passes on a signal if enough of them come in"],
        ["Je kunt er EN, OF en NIET mee maken", "You can make AND, OR and NOT with it"],
        ["Het leerde zelf van een grote stapel voorbeelden", "It learned by itself from a large pile of examples"],
        ["Het was een stukje echt hersenweefsel in een glazen pot", "It was a piece of real brain tissue in a glass jar"]
      ],
      a: [0, 1],
      why: ["Het was een tekening met een drempel. Leren kwam er pas later bij.", "It was a drawing with a threshold. Learning was only added later."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een automaat doet een levend wezen na, maar kiest zelf niets.", "An automaton imitates a living being, but chooses nothing itself."],
    ["Al in 1943 bleek dat een net van simpele cellen kan rekenen.", "As early as 1943 it turned out that a net of simple cells can calculate."],
    ["Turing maakte in 1950 van denken een vraag die je kunt testen.", "In 1950 Turing turned thinking into a question you can test."]
  ]
});
