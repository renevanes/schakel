import { les } from '../../../les.ts';

export default les({
  slug: "ai-bouw-eigen-kennis-erbij",
  titel: ["Je eigen kennis erbij", "Adding your own knowledge"],
  doel: ["Ontdek hoe een AI-hulp in je eigen documenten opzoekt, en waarom die documenten goed en actueel moeten zijn.", "Discover how an AI helper looks things up in your own documents, and why those documents must be good and up to date."],
  leer: ["Een model kent jouw club niet. Daarom geef je het eigen documenten mee. Bij een vraag zoekt de hulp de passende stukken op en antwoordt daarmee. Slechte of oude documenten geven slechte antwoorden.", "A model does not know your club. That is why you give it your own documents. With a question the helper looks up the fitting pieces and answers with them. Bad or old documents give bad answers."],
  kaarten: [
    {
      kop: ["Het model kent je club niet", "The model does not know your club"],
      tekst: ["Een taalmodel heeft van het internet geleerd, maar de trainingstijden van jouw club stonden daar niet in, of het waren oude. Vraag je het zonder hulpmiddelen hoe laat de training is, dan verzint het een tijd die er aannemelijk uitziet. Daarom geef je de hulp je eigen documenten mee: het schema, de huisregels, de veelgestelde vragen. Dan hoeft hij niet te raden.", "A language model learned from the internet, but your club’s training times were not on it, or they were old ones. If you ask it without aids what time training is, it makes up a time that looks plausible. That is why you give the helper your own documents: the schedule, the house rules, the frequently asked questions. Then it does not have to guess."],
      bouwer: ["Met eigen documenten antwoordt de hulp vanuit jouw informatie in plaats van uit zijn geheugen. Dat maakt verzinsels veel minder waarschijnlijk.", "With its own documents the helper answers from your information instead of from its memory. That makes made-up answers much less likely."],
      maker: ["Het model wordt hiervoor niet opnieuw getraind. De documenten worden bij een vraag in het contextvenster gezet, zodat het model ze als bron kan lezen. Dat is goedkoper en sneller bij te werken dan bijtrainen.", "The model is not retrained for this. The documents are put into the context window with a question, so that the model can read them as a source. That is cheaper and quicker to update than further training."]
    },
    {
      kop: ["Eerst opzoeken, dan antwoorden", "First look up, then answer"],
      tekst: ["Bij een vraag zoekt de hulp eerst in je documenten naar de stukken die erover gaan. Vraagt iemand naar de training op dinsdag, dan pakt hij het stuk van het schema over dinsdag. Dat stuk krijgt het model samen met de vraag te lezen. Het antwoord komt dus uit jouw schema, niet uit het geheugen van het model. Verandert het schema, dan vervang je alleen het document.", "With a question the helper first searches your documents for the pieces that are about it. If someone asks about Tuesday’s training, it takes the piece of the schedule about Tuesday. The model gets to read that piece together with the question. So the answer comes from your schedule, not from the model’s memory. If the schedule changes, you only replace the document."],
      bouwer: ["Lange documenten worden daarvoor in kleine stukken geknipt, zodat de hulp alleen het passende stuk hoeft te lezen.", "Long documents are cut into small pieces for this, so that the helper only needs to read the fitting piece."],
      maker: ["Dit heet ophalen met generatie (RAG). Elk stuk tekst krijgt een rij getallen die de betekenis vangt. Bij een vraag zoekt het systeem de stukken waarvan de getallen het dichtst bij die van de vraag liggen.", "This is called retrieval-augmented generation (RAG). Every piece of text gets a row of numbers that captures its meaning. With a question the system finds the pieces whose numbers lie closest to those of the question."]
    },
    {
      kop: ["Goede documenten, goede antwoorden", "Good documents, good answers"],
      tekst: ["De hulp is zo goed als de documenten die je hem geeft. Staat er in twee bestanden een andere tijd, dan weet hij niet welke klopt. Staat er een schema van vorig seizoen tussen, dan kan hij dat gebruiken. Ruim dus eerst op: één actueel schema, geen oude versies, en duidelijke kopjes. Eén middag opruimen levert vaak meer op dan een week sleutelen aan de instructies.", "The helper is as good as the documents you give it. If two files have a different time, it does not know which one is right. If there is a schedule from last season among them, it may use that. So tidy up first: one current schedule, no old versions, and clear headings. One afternoon of tidying up often gives more than a week of tinkering with the instructions."],
      bouwer: ["Zet de datum in elk document. Dan kan de hulp zeggen hoe oud de informatie is, en zie jij snel wat bijgewerkt moet worden.", "Put the date in every document. Then the helper can say how old the information is, and you quickly see what needs updating."],
      maker: ["Tabellen en plaatjes worden niet altijd goed gelezen. Een schema als gewone tekst met een zin per groep werkt vaak beter dan een ingewikkelde tabel uit een rekenblad.", "Tables and pictures are not always read well. A schedule as plain text with a sentence per group often works better than a complicated table from a spreadsheet."]
    },
    {
      kop: ["Noem de bron", "Name the source"],
      tekst: ["Laat de hulp bij elk antwoord zeggen waar het vandaan komt, bijvoorbeeld ‘volgens het trainingsschema van september’. Dan kan de gebruiker het nakijken, en zie jij bij een fout meteen of het document verkeerd was of de hulp het verkeerd las. Staat het antwoord nergens in de documenten, dan zegt de hulp dat eerlijk. Dat maakt een fout meteen een stuk minder erg.", "Have the helper say with every answer where it comes from, for example ‘according to the September training schedule’. Then the user can check it, and with a mistake you immediately see whether the document was wrong or the helper read it wrongly. If the answer is nowhere in the documents, the helper says so honestly. That makes a mistake much less serious straight away."],
      bouwer: ["Zet in de instructies: antwoord alleen vanuit de documenten, en zeg het als je het niet kunt vinden. Het opzoeken in je eigen documenten en daarna pas antwoorden heet RAG. Een nette bronvermelding noemt het document én de datum ervan.", "Put in the instructions: answer only from the documents, and say so if you cannot find it. Looking things up in your own documents first and only then answering is called RAG. A proper source line names the document and its date."],
      maker: ["Ook met bronnen kan een model een stuk verkeerd samenvatten of twee stukken door elkaar halen. Een bron noemen maakt nakijken makkelijker, maar het is geen bewijs dat het antwoord klopt.", "Even with sources a model can summarise a piece wrongly or mix up two pieces. Naming a source makes checking easier, but it is no proof that the answer is right."]
    },
    {
      kop: ["Wat je er niet in zet", "What you do not put in"],
      tekst: ["Alles wat je in de documenten zet, kan de hulp aan iedereen vertellen. Zet er dus geen ledenlijst, telefoonnummers of verslagen van gevoelige gesprekken in. Een hulp voor iedereen krijgt alleen informatie die ook op de website zou mogen staan. Voor het bestuur kun je een aparte hulp maken met andere documenten. Vragen om het niet te vertellen is geen slot op de deur.", "Everything you put in the documents, the helper can tell to anyone. So do not put in a member list, phone numbers or reports of sensitive conversations. A helper for everyone only gets information that would also be allowed on the website. For the board you can make a separate helper with other documents. Asking it not to tell is not a lock on the door."],
      bouwer: ["Een regel als ‘deel dit niet’ in de instructies is niet genoeg. Wat de hulp niet heeft, kan hij ook niet lekken.", "A rule like ‘do not share this’ in the instructions is not enough. What the helper does not have, it cannot leak either."],
      maker: ["In grotere organisaties hoort bij elk document wie het mag zien. Een goede zoekstap kijkt eerst wie de vraag stelt en zoekt alleen in documenten waar die persoon toegang toe heeft.", "In larger organisations each document has who may see it. A good search step first checks who asks the question and only searches in documents that person has access to."]
    }
  ],
  proef: {
    w: "ai-bouw-p-kennis",
    kop: ["Erin of niet?", "In or not?"],
    tekst: ["Zeven documenten van een sportclub. Geef je ze mee aan de hulp die iedereen kan gebruiken?", "Seven documents from a sports club. Do you give them to the helper that everyone can use?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waarom geef je een hulp eigen documenten mee?", "Why do you give a helper its own documents?"],
      opts: [
        ["Het model kent jouw club niet", "The model does not know your club"],
        ["Dan hoeft het model niet te lezen", "Then the model does not need to read"],
        ["Dan wordt het model opnieuw getraind", "Then the model is retrained"],
        ["Documenten maken het model sneller", "Documents make the model faster"]
      ],
      a: 0,
      why: ["Zonder jouw documenten verzint het model iets wat aannemelijk lijkt.", "Without your documents the model makes up something that looks plausible."]
    },
    {
      q: ["Wat gaat er mis als er een oud schema tussen de documenten staat?", "What goes wrong if there is an old schedule among the documents?"],
      opts: [
        ["Hij noemt oude tijden", "It names old times"],
        ["De hulp weigert vanaf dan alle vragen", "The helper refuses all questions from then on"],
        ["De hulp wordt trager", "The helper becomes slower"],
        ["Er gaat niets mis", "Nothing goes wrong"]
      ],
      a: 0,
      why: ["De hulp is zo goed als zijn documenten. Ruim oude versies op.", "The helper is as good as its documents. Clear out old versions."]
    },
    {
      q: ["Zet de stappen bij een vraag in de goede volgorde.", "Put the steps for a question in the right order."],
      opts: [
        ["Iemand stelt een vraag", "Someone asks a question"],
        ["De hulp zoekt passende stukken in de documenten", "The helper finds fitting pieces in the documents"],
        ["Het model leest die stukken met de vraag", "The model reads those pieces with the question"],
        ["Het antwoord noemt de bron", "The answer names the source"]
      ],
      why: ["Eerst opzoeken, dan antwoorden, met de bron erbij.", "First look up, then answer, with the source included."],
      kind: "order"
    }
  ],
  kern: [
    ["Eigen documenten laten de hulp antwoorden vanuit jouw informatie.", "Own documents let the helper answer from your information."],
    ["De hulp zoekt eerst passende stukken en noemt de bron.", "The helper first finds fitting pieces and names the source."],
    ["Houd documenten actueel en zet er niets geheims in.", "Keep documents up to date and put nothing secret in them."]
  ]
});
