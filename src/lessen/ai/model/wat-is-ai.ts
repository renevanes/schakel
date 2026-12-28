import { les } from '../../les.ts';

export default les({
  slug: "ai-wat-is-ai",
  titel: ["Wat is AI eigenlijk?", "What is AI, really?"],
  doel: ["Ontdek het verschil tussen een programma dat regels volgt en een programma dat leert.", "Discover the difference between a program that follows rules and a program that learns."],
  leer: ["Een mens kan regels opschrijven. Met machinaal leren laat je een model patronen uit voorbeelden halen.", "A person can write rules. With machine learning you let a model find patterns in examples."],
  kaarten: [
    {
      kop: ["Regels van een mens", "Rules from a person"],
      tekst: ["Een gewoon programma doet precies wat erin staat, en elke regel heeft een mens bedacht. Zo werken een rekenmachine, een wekker en een stoplicht. Dat heet gewoon programmeren: de mens weet de regels, de computer voert ze uit. Zo’n precies stappenplan heet een algoritme. Een recept is er ook een: volg je de stappen, dan krijg je steeds dezelfde taart. Maakt de bedenker een fout, dan maakt de computer die trouw mee.", "An ordinary program does exactly what it says, and every rule was thought up by a person. That is how a calculator, an alarm clock and a traffic light work. That is ordinary programming: the person knows the rules, the computer carries them out. A precise step-by-step plan like that is called an algorithm. A recipe is one too: follow the steps, and you get the same cake each time. If the author makes a mistake, the computer faithfully makes it too."],
      bouwer: ["Zo’n stappenplan heet een algoritme, en opgeschreven in een programmeertaal heet het code. Een stoplicht heeft bijvoorbeeld deze regel: staat het licht 30 seconden op groen, zet het dan op oranje. Elke regel kun je lezen en verbeteren. Dat is precies wat straks bij AI lastiger wordt.", "Such a step-by-step plan is called an algorithm, and written in a programming language it is called code. A traffic light, for example, has this rule: if the light has been green for 30 seconds, turn it amber. You can read and improve every rule. That is exactly what gets harder with AI."],
      maker: ["Bij klassiek programmeren schrijft een mens de functie f zelf: invoer gaat erin, f rekent, uitvoer komt eruit. Elke stap is na te lopen. Dit heet ook regelgebaseerd: als dit, dan dat.", "In classic programming a person writes the function f: input goes in, f calculates, output comes out. Every step can be traced. This is also called rule-based: if this, then that."]
    },
    {
      kop: ["Regels die niemand kan opschrijven", "Rules nobody can write down"],
      tekst: ["Hoe zie je dat een foto een kat is? Oren, snorharen, een staart… maar er is altijd een kat die net anders is, of half achter een stoel zit. Zulke regels kan niemand helemaal opschrijven. Toch zie jij het in een tel, omdat je al heel veel katten zag. Leg maar eens aan iemand uit hoe je het gezicht van je beste vriend herkent. Je weet het zeker, en toch kun je het niet opschrijven. Voor zulke dingen is een andere aanpak nodig.", "How can you tell a photo shows a cat? Ears, whiskers, a tail… but there is always a cat that looks a bit different, or sits half behind a chair. Nobody can write down rules like that completely. Yet you see it in a second, because you have seen lots of cats. Just try to explain to someone how you recognise the face of your best friend. You are certain, and yet you cannot write it down. Such things call for a different approach."],
      bouwer: ["In vaktaal: het probleem laat zich niet vangen in regels. Voor de computer is een foto een lange rij getallen, en bij elke stand van de kat zijn die getallen anders. Een model zoekt daarom geen regel, maar patronen die katten met elkaar delen. Dat heet patroonherkenning.", "In technical terms: the problem cannot be captured in rules. To the computer a photo is a long row of numbers, and those numbers change with every pose of the cat. So a model does not look for a rule but for patterns that cats share. That is called pattern recognition."],
      maker: ["Een foto van een miljoen pixels heeft ontelbaar veel mogelijke waarden. De grens tussen kat en geen kat in die ruimte is te ingewikkeld om met de hand te beschrijven. Daarom laat je een model die grens uit voorbeelden schatten.", "A photo of a million pixels has countless possible values. The border between cat and not-cat in that space is too complicated to describe by hand. That is why you let a model estimate that border from examples."]
    },
    {
      kop: ["Leren uit voorbeelden", "Learning from examples"],
      tekst: ["Veel AI gebruikt machinaal leren (machine learning). Bij deze vorm geef je voorbeelden mét het goede antwoord: dit is een kat, dit niet. Het model leert patronen die erbij passen. Niet alle AI leert: een systeem kan ook zoeken en beslissen met regels die mensen hebben geschreven. Een routeplanner is zo’n systeem: die zoekt de kortste weg met regels, zonder ooit iets te oefenen.", "Much AI uses machine learning. In this approach you give examples with the correct answer: this is a cat, this is not. The model learns patterns that fit. Not all AI learns: a system can also search and decide using rules people wrote. A route planner is such a system: it finds the shortest way with rules, without ever practising anything."],
      bouwer: ["De goede antwoorden bij de voorbeelden heten labels. Binnen in het model zitten getallen, de gewichten. Tijdens het leren schuiven die een beetje, steeds opnieuw, tot de antwoorden van het model bij de labels passen. Het patroon zit daarna dus in die getallen, en niet in regels die je kunt lezen.", "The correct answers with the examples are called labels. Inside the model are numbers, the weights. While learning they shift a little, again and again, until the model’s answers fit the labels. So afterwards the pattern is in those numbers, not in rules that you can read."],
      maker: ["Gesuperviseerd leren: gegeven paren (x, y), zoek parameters θ zodat f_θ(x) ≈ y. Daarnaast bestaat leren zonder labels (clustering, voortrainen op tekst) en versterkend leren met beloning. Klassieke AI, zoals een schaakprogramma dat zetten doorzoekt, leert vaak helemaal niet.", "Supervised learning: given pairs (x, y), find parameters θ so that f_θ(x) ≈ y. There is also learning without labels (clustering, pretraining on text) and reinforcement learning with reward. Classic AI, like a chess program searching moves, often does not learn at all."]
    },
    {
      kop: ["Slim in één soort ding", "Smart at one kind of thing"],
      tekst: ["Een model dat je op een bepaalde taak traint, kan die soms ook met nieuwe voorbeelden uitvoeren. Dat betekent niet dat het elke andere taak kan. Een schaak-AI kan geen fiets herkennen. Een chatbot kan veel met taal, maar heeft nooit iets geproefd of gevoeld. Jij leert fietsen en kunt daarna sneller leren steppen; de meeste AI kan dat soort sprongen maar heel beperkt maken.", "A model trained for a particular task can sometimes do it on new examples too. That does not mean it can do any other task. A chess AI cannot recognise a bike. A chatbot can do a lot with language, but has never tasted or felt anything. You learn to cycle and can then learn to ride a scooter faster; most AI can only make such leaps to a very limited extent."],
      bouwer: ["AI die één soort taak kan heet smalle AI. Goed werken op nieuwe voorbeelden van dezelfde taak heet generaliseren. Wat je op de ene taak leerde gebruiken voor een andere heet transfer learning. Dat werkt vooral als de taken op elkaar lijken, zoals katten en honden herkennen.", "AI that can do one kind of task is called narrow AI. Working well on new examples of the same task is called generalising. Using what was learned on one task for another is called transfer learning. That works best when the tasks are alike, such as recognising cats and dogs."],
      maker: ["Een model generaliseert binnen de verdeling van zijn trainingsdata. Buiten die verdeling (out-of-distribution) zakt de prestatie vaak sterk. Grote taalmodellen lijken breed, omdat tekst over bijna alles gaat, maar ook zij missen zintuigen en ervaring.", "A model generalises within the distribution of its training data. Outside that distribution (out-of-distribution) performance often drops sharply. Large language models seem broad, because text covers almost everything, but they too lack senses and experience."]
    },
    {
      kop: ["Een voorbeeld: spam herkennen", "An example: recognising spam"],
      tekst: ["Met regels zou je zeggen: staat er gratis of winnen in een mail, dan is het spam. Maar dan valt de mail van je sportclub over een gratis training ook in de prullenbak, en schrijven oplichters gewoon gr4tis. Met machinaal leren geef je duizenden mails met het label spam of geen spam. Het model leert zelf welke combinaties van woorden, links en afzenders verdacht zijn.", "With rules you would say: if an email contains free or win, it is spam. But then the email from your sports club about a free training also ends up in the bin, and scammers simply write fr3e. With machine learning you give thousands of emails labelled spam or not spam. The model learns by itself which combinations of words, links and senders are suspicious."],
      bouwer: ["Een spamfilter is een classificatie met twee klassen. De kenmerken zijn bijvoorbeeld woorden, het aantal links en de afzender. Het model leert per kenmerk een gewicht. Omdat spam steeds verandert, wordt het filter regelmatig opnieuw getraind.", "A spam filter is a classification with two classes. The features are for example words, the number of links and the sender. The model learns a weight per feature. Because spam keeps changing, the filter is retrained regularly."],
      maker: ["Klassieke spamfilters gebruikten naïeve Bayes op woordtellingen. Moderne filters gebruiken netwerken op de hele tekst plus signalen van miljoenen gebruikers die mails als spam markeren. Het is een wapenwedloop: tegenstanders passen hun mails aan op het filter.", "Classic spam filters used naive Bayes on word counts. Modern filters use networks on the whole text plus signals from millions of users who mark emails as spam. It is an arms race: opponents adapt their emails to the filter."]
    },
    {
      kop: ["Drie soorten leren", "Three kinds of learning"],
      tekst: ["Er zijn drie manieren waarop een model kan leren. Met het antwoord erbij, begeleid leren: dit is een kat, dit niet. Zonder antwoord, onbegeleid leren: zoek zelf groepjes die op elkaar lijken, zoals klanten die hetzelfde kopen. En door te proberen: een spelletje spelen en punten krijgen als het goed gaat. Een chatbot gebruikt ze alle drie, na elkaar. Welke het best past, hangt af van wat je hebt.", "There are three ways a model can learn. With the answer attached, supervised learning: this is a cat, this is not. Without an answer, unsupervised learning: find groups that are alike by yourself, like customers who buy the same things. And by trying: playing a game and getting points when it goes well. A chatbot uses all three, one after another. Which fits best depends on what you have."],
      bouwer: ["Gesuperviseerd leren gebruikt voorbeelden met labels. Ongesuperviseerd leren zoekt structuur zonder labels, zoals clusters. Versterkend leren (reinforcement learning) leert van beloningen. Een chatbot leert eerst tekst voorspellen, dan van voorbeeldgesprekken en dan van beloningen.", "Supervised learning uses examples with labels. Unsupervised learning looks for structure without labels, like clusters. Reinforcement learning learns from rewards. A chatbot first learns to predict text, then from example conversations and then from rewards."],
      maker: ["Voortrainen op tekst heet zelfgesuperviseerd: het label (het volgende token) zit al in de data. Daarna volgt gesuperviseerd bijtrainen op gesprekken en versterkend leren met menselijke of automatische beoordelingen (RLHF en varianten).", "Pretraining on text is called self-supervised: the label (the next token) is already in the data. Then follows supervised fine-tuning on conversations and reinforcement learning with human or automatic ratings (RLHF and variants)."]
    },
    {
      kop: ["Drie woorden in elkaar", "Three words inside each other"],
      tekst: ["Je hoort AI, machinaal leren en deep learning vaak door elkaar. Zie het als drie cirkels in elkaar. AI is de grootste: alles waarbij een computer iets doet wat slim lijkt. Daarbinnen zit machinaal leren: AI die leert uit voorbeelden. En daarbinnen deep learning: leren met netwerken van heel veel lagen. Alles in de binnenste cirkel is dus ook AI, maar niet andersom.", "You often hear AI, machine learning and deep learning mixed up. Think of them as three circles inside each other. AI is the biggest: everything where a computer does something that seems clever. Inside it is machine learning: AI that learns from examples. And inside that deep learning: learning with networks of very many layers. So everything in the innermost circle is also AI, but not the other way round."],
      bouwer: ["Een schaakprogramma met zoekregels is AI, maar leert niet. Een spamfilter dat woorden telt is machinaal leren, maar niet diep. Een chatbot of een gezichtsherkenner is deep learning.", "A chess program with search rules is AI, but does not learn. A spam filter that counts words is machine learning, but not deep. A chatbot or a face recogniser is deep learning."],
      maker: ["De grenzen zijn niet scherp. Deep learning heet zo omdat netwerken meerdere verborgen lagen hebben; in de praktijk zijn dat er tientallen tot honderden. Bijna alle grote doorbraken sinds 2012 vallen in de binnenste cirkel.", "The borders are not sharp. Deep learning is called that because networks have several hidden layers; in practice there are dozens to hundreds. Almost all big breakthroughs since 2012 fall in the innermost circle."]
    },
    {
      kop: ["Een voorbeeld: de thermostaat", "An example: the thermostat"],
      tekst: ["Een gewone thermostaat zet de verwarming aan onder 20 graden. Dat is een regel van een mens, geen AI. Een slimme thermostaat let een paar weken op wanneer jij thuiskomt en hoe snel je huis opwarmt. Daarna zet hij de verwarming vanzelf op tijd aan. Die heeft iets geleerd uit voorbeelden. Ga je een week op vakantie, dan raakt hij even in de war, want dat stond niet in zijn voorbeelden.", "An ordinary thermostat switches on the heating below 20 degrees. That is a rule from a person, not AI. A smart thermostat watches for a few weeks when you come home and how quickly your house warms up. After that it switches on the heating in time by itself. It has learned something from examples. If you go on holiday for a week, it gets confused for a while, because that was not in its examples."],
      bouwer: ["Het verschil zit niet in hoe slim het apparaat lijkt, maar in waar de regel vandaan komt: bedacht door een mens, of geschat uit gegevens. Een slimme thermostaat schat bijvoorbeeld hoeveel minuten je huis nodig heeft per graad.", "The difference is not in how clever the device seems, but in where the rule comes from: thought up by a person, or estimated from data. A smart thermostat estimates, for example, how many minutes your house needs per degree."],
      maker: ["Zo’n thermostaat past een klein model aan met elke nieuwe dag: het rekent de opwarmtijd uit metingen van binnen- en buitentemperatuur. Dat is machinaal leren met een handvol getallen, geen netwerk.", "Such a thermostat updates a small model with every new day: it calculates the warm-up time from measurements of indoor and outdoor temperature. That is machine learning with a handful of numbers, not a network."]
    },
    {
      kop: ["AI als sticker", "AI as a sticker"],
      tekst: ["Op veel producten staat nu AI, van tandenborstels tot wasmachines. Soms zit er echt een geleerd model in, soms alleen een paar vaste regels. Een goede vraag om te stellen: heeft dit iets geleerd uit voorbeelden, en waaruit dan? Krijg je geen antwoord, dan is het vaak vooral een sticker. Dat hoeft geen slecht apparaat te zijn: vaste regels zijn vaak goedkoper en betrouwbaarder.", "Many products now say AI on them, from toothbrushes to washing machines. Sometimes there really is a learned model inside, sometimes just a few fixed rules. A good question to ask: has this learned something from examples, and from what? If you get no answer, it is often mostly a sticker. That need not make it a bad device: fixed rules are often cheaper and more reliable."],
      bouwer: ["Een wasmachine die het gewicht van de was meet en dan water en tijd kiest, volgt meestal een tabel van de fabrikant. Dat is handig, maar geen leren. Echte AI moet je ook kunnen toetsen: hoe vaak zit hij goed?", "A washing machine that measures the weight of the laundry and then chooses water and time usually follows a table from the manufacturer. That is useful, but not learning. Real AI you should also be able to test: how often is it right?"],
      maker: ["In de Europese AI-verordening (2024) telt een systeem als AI als het uit invoer afleidt hoe het uitvoer maakt, zoals voorspellingen of beslissingen. Gewone vaste regels van een mens vallen daar buiten.", "In the European AI Act (2024) a system counts as AI if it infers from input how to produce output, such as predictions or decisions. Ordinary fixed rules from a person fall outside it."]
    }
  ],
  proef: {
    w: "regels",
    kop: ["Proefje: regels of geleerd?", "Try it: rules or learned?"],
    tekst: ["Kies bij elk apparaat: werkt het met regels die een mens opschreef, of leerde het zijn regels uit voorbeelden?", "For each device choose: does it work with rules a person wrote down, or did it learn its rules from examples?"],
    opdracht: ["Zet alle acht goed.", "Get all eight right."]
  },
  vragen: [
    {
      q: ["Wat is het verschil tussen vaste regels en machinaal leren?", "What is the difference between fixed rules and machine learning?"],
      opts: [
        ["Het model leert patronen uit voorbeelden", "The model learns patterns from examples"],
        ["AI is altijd sneller", "AI is always faster"],
        ["AI heeft geen processor nodig", "AI needs no processor"],
        ["De beslisregels staan al vóór de training in een handgeschreven tabel", "The decision rules are already in a handwritten table before training"]
      ],
      a: 0,
      why: ["Bij vaste regels schrijft een mens de beslisregels. Bij machinaal leren haalt het model patronen uit voorbeelden.", "With fixed rules a person writes the decision rules. With machine learning the model finds patterns in examples."]
    },
    {
      q: ["Waarom is een kat herkennen lastig met gewone regels?", "Why is recognising a cat hard with ordinary rules?"],
      opts: [
        ["Er zijn te veel uitzonderingen om alles op te schrijven", "There are too many exceptions to write everything down"],
        ["Computers kunnen geen foto’s bewaren", "Computers cannot store photos"],
        ["Katten bewegen te snel", "Cats move too fast"],
        ["Katten zijn alleen te herkennen als ze midden in de foto staan", "Cats can be recognised only in the middle of the photo"]
      ],
      a: 0,
      why: ["Elke kat is anders. Voorbeelden laten zien wat regels niet kunnen vangen.", "Every cat is different. Examples show what rules cannot capture."]
    },
    {
      q: ["Een AI kan heel goed schaken. Kan hij ook een fiets herkennen?", "An AI plays chess very well. Can it also recognise a bike?"],
      opts: [
        ["Nee, hij is voor schaken gemaakt", "No, it was designed for chess"],
        ["Ja, slim is slim", "Yes, smart is smart"],
        ["Alleen als je het hem vraagt", "Only if you ask it"],
        ["Ja, als de fiets op hetzelfde scherm staat als het schaakbord", "Yes, if the bike is on the same display as the chessboard"]
      ],
      a: 0,
      why: ["Kunnen schaken betekent niet dat het systeem fietsen kan herkennen.", "Being able to play chess does not mean it can recognise bikes."]
    }
  ],
  kern: [
    ["Gewone programma’s volgen regels die een mens heeft opgeschreven.", "Ordinary programs follow rules a person wrote down."],
    ["Bij machinaal leren haalt een model zelf patronen uit voorbeelden met het goede antwoord.", "With machine learning a model finds patterns itself in examples with the right answer."],
    ["Een model is goed in één soort taak, niet in alles.", "A model is good at one kind of task, not at everything."]
  ]
});
