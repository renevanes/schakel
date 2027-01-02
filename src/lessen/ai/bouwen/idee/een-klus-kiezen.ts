import { les } from '../../../les.ts';

export default les({
  slug: "ai-bouw-een-klus-kiezen",
  titel: ["Een klus kiezen voor je hulp", "Choosing a job for your helper"],
  doel: ["Ontdek welke klussen goed passen bij een eigen AI-hulp, en bij welke je beter iets anders kiest.", "Discover which jobs suit your own AI helper well, and for which you had better choose something else."],
  leer: ["Een AI-hulp past bij klussen met veel taal, die vaak terugkomen en waar een fout te herstellen is. Bij vaste rekenregels of grote gevolgen werkt een gewoon programma of een mens beter.", "An AI helper suits jobs with a lot of language that come back often and where a mistake can be fixed. With fixed calculation rules or big consequences a normal program or a person works better."],
  kaarten: [
    {
      kop: ["Begin bij een klus, niet bij AI", "Start with a job, not with AI"],
      tekst: ["Veel mensen beginnen met de vraag: wat kan ik met AI doen? Beter is de omgekeerde vraag: welke klus kost ons veel tijd of ergernis? Bij een sportclub zijn dat misschien de vragen over trainingstijden die de secretaris elke week opnieuw beantwoordt. Daar kan een hulp echt iets opleveren. Vraag het gerust rond: wat doe jij elke week weer, terwijl je denkt dat het handiger kan?", "Many people start with the question: what can I do with AI? Better is the reverse question: which job costs us a lot of time or annoyance? At a sports club that may be the questions about training times that the secretary answers again every week. There a helper can really deliver something. Feel free to ask around: what do you do every week, while thinking there must be a handier way?"],
      bouwer: ["Schrijf de klus op in één zin, met wie hem nu doet en hoe vaak. Zo zie je meteen hoeveel tijd er te winnen valt.", "Write the job down in one sentence, with who does it now and how often. That way you see right away how much time can be gained."],
      maker: ["Maak er een meetbaar doel van, bijvoorbeeld: van de 50 vragen per week handelt de hulp er 30 goed af, en de wachttijd zakt van 2 dagen naar 1 minuut. Meet die getallen eerst een paar weken zonder hulp. Dat heet een nulmeting. Zonder nulmeting kun je achteraf niet laten zien of de winst van de hulp komt of van iets anders.", "Turn it into a measurable goal, for example: of the 50 questions a week the helper handles 30 well, and the waiting time drops from 2 days to 1 minute. First measure those numbers for a few weeks without a helper. That is called a baseline measurement. Without a baseline you cannot show afterwards whether the gain comes from the helper or from something else."]
    },
    {
      kop: ["Waar een AI-hulp goed in is", "What an AI helper is good at"],
      tekst: ["Een AI-hulp is sterk in taal. Hij kan vragen in gewone woorden begrijpen, ook als iemand ze anders stelt dan verwacht. Hij kan teksten samenvatten, herschrijven en vertalen, en informatie uit een lange tekst halen. Klussen met veel van zulk taalwerk, die vaak terugkomen, passen het best. Denk aan mail beantwoorden, een verslag inkorten of een brief in drie talen versturen.", "An AI helper is strong in language. It can understand questions in plain words, even when someone asks them differently than expected. It can summarise, rewrite and translate texts, and pull information out of a long text. Jobs with a lot of such language work that come back often fit best. Think of answering email, shortening a report or sending a letter in three languages."],
      bouwer: ["Een gewoon programma volgt vaste regels en snapt alleen precies wat je hebt voorzien. Een taalmodel kan omgaan met vragen die niemand van tevoren heeft bedacht.", "A normal program follows fixed rules and only understands exactly what you foresaw. A language model can deal with questions nobody thought of in advance."],
      maker: ["Een taalmodel zet een zin om in een rij van honderden getallen, een vector. Zinnen met bijna dezelfde betekenis krijgen vectoren die dezelfde kant op wijzen. Daarom liggen ‘hoe laat train ik?’ en ‘wanneer is de training?’ dicht bij elkaar, terwijl ze geen enkel woord delen. Een programma dat op losse woorden zoekt, mist dat verband.", "A language model turns a sentence into a row of hundreds of numbers, a vector. Sentences with almost the same meaning get vectors that point the same way. That is why ‘what time do I train?’ and ‘when is practice?’ lie close together, although they do not share a single word. A program that searches for separate words misses that link."]
    },
    {
      kop: ["Waar je beter iets anders kiest", "Where you had better choose something else"],
      tekst: ["Sommige klussen passen slecht. Rekenen met vaste regels, zoals de contributie of een rooster, doet een gewoon programma of een rekenblad beter en altijd precies hetzelfde. En bij beslissingen met grote gevolgen, zoals wie in een team mag of een medisch advies, moet een mens kiezen. Een AI-hulp kan zich vergissen zonder het te merken. Dan heb je er meer last dan gemak van.", "Some jobs fit badly. Calculating with fixed rules, like the membership fee or a schedule, is done better by a normal program or a spreadsheet, and always exactly the same. And with decisions with big consequences, like who may join a team or medical advice, a person must choose. An AI helper can make a mistake without noticing. Then it is more trouble than it is worth."],
      bouwer: ["Een taalmodel geeft niet altijd hetzelfde antwoord op dezelfde vraag. Bij een rooster of een bedrag wil je dat juist wel.", "A language model does not always give the same answer to the same question. With a schedule or an amount you do want that."],
      maker: ["Een taalmodel trekt elk volgend token uit een kansverdeling. Ook bij temperatuur 0, als het steeds het waarschijnlijkste token kiest, is het antwoord niet zeker goed. Een formule als contributie = 12 × maandbedrag is deterministisch: dezelfde invoer geeft altijd dezelfde uitvoer. Zo’n formule controleer je met een paar tests en daarna klopt hij altijd.", "A language model draws each next token from a probability distribution. Even at temperature 0, when it always picks the most likely token, the answer is not certain to be right. A formula such as membership fee = 12 × monthly amount is deterministic: the same input always gives the same output. You check such a formula with a few tests and after that it is always right."]
    },
    {
      kop: ["Klein beginnen", "Starting small"],
      tekst: ["Kies voor je eerste hulp een kleine, duidelijke klus. Liever een hulp die goed vragen over trainingstijden beantwoordt dan een hulp die alles over de club moet weten. Een kleine klus is makkelijker te testen, en je ziet snel of het helpt. Later kun je hem stap voor stap groter maken. Bovendien valt een fout dan nog niet zo op: tien ouders met een vraag zijn sneller geholpen dan duizend.", "For your first helper choose a small, clear job. Rather a helper that answers questions about training times well than a helper that must know everything about the club. A small job is easier to test, and you quickly see whether it helps. Later you can make it bigger step by step. Besides, a mistake does less harm then: ten parents with a question are helped sooner than a thousand."],
      bouwer: ["Hoe breder de klus, hoe meer soorten vragen er komen en hoe meer er mis kan gaan. Een smalle klus geeft een hulp die je kunt vertrouwen.", "The broader the job, the more kinds of questions come in and the more can go wrong. A narrow job gives a helper you can trust."],
      maker: ["Reken maar na waarom klein beter is. Gaat één stap in 95 procent van de gevallen goed, dan gaat 1 op de 20 mis. Heeft een klus 5 van zulke stappen achter elkaar, dan is de hele reeks nog maar in 0,95⁵ = 77 procent van de gevallen goed. Elke stap die je weglaat, maakt de hulp dus meteen betrouwbaarder.", "Work out for yourself why small is better. If one step goes right in 95 percent of cases, 1 in 20 goes wrong. If a job has 5 such steps in a row, the whole series is right in only 0.95⁵ = 77 percent of cases. So every step you leave out makes the helper more reliable at once."]
    },
    {
      kop: ["Is het de moeite waard?", "Is it worth the effort?"],
      tekst: ["Een hulp maken en bijhouden kost ook tijd. Reken het grofweg uit: hoeveel vragen komen er per week, en hoeveel minuten kost elke vraag nu? Bij tien vragen per jaar is een hulp niet nodig. Bij vijftig vragen per week kan hij uren schelen, als hij ze goed beantwoordt. Tel ook de tijd mee die je kwijt bent aan nakijken en bijwerken; een halfuur per week is heel gewoon.", "Making and maintaining a helper also costs time. Work it out roughly: how many questions come in per week, and how many minutes does each question cost now? With ten questions a year a helper is not needed. With fifty questions a week it can save hours, if it answers them well. Also count the time you spend on checking and updating; half an hour a week is quite normal."],
      bouwer: ["Tel ook de tijd mee om antwoorden na te kijken en de hulp bij te werken als er iets verandert. Zo’n vergelijking heet een kosten-batenafweging. Je schat eerst ruw; komt het maar net uit, begin dan met een kleine proef.", "Also count the time to check answers and to update the helper when something changes. Such a comparison is called a cost-benefit analysis. You estimate roughly first; if it only just works out, start with a small trial."],
      maker: ["Reken in tokens. Stel: een vraag met opgezochte stukken is 3000 tokens invoer en 300 tokens uitvoer, en een miljoen tokens kost 3 euro voor invoer en 15 euro voor uitvoer. Dan kost één vraag 0,9 + 0,45 = 1,35 cent. Bij 50 vragen per week is dat 35 euro per jaar, bij 10.000 vragen per dag ruim 49.000 euro.", "Calculate in tokens. Suppose a question with retrieved pieces is 3000 tokens of input and 300 tokens of output, and a million tokens costs 3 euros for input and 15 euros for output. Then one question costs 0.9 + 0.45 = 1.35 cents. At 50 questions a week that is 35 euros a year, at 10,000 questions a day over 49,000 euros."]
    }
  ],
  proef: {
    w: "ai-bouw-p-klus",
    kop: ["Past een AI-hulp?", "Does an AI helper fit?"],
    tekst: ["Zeven klussen bij een club of bedrijf. Past een AI-hulp, of kies je beter een gewoon programma of een mens?", "Seven jobs at a club or company. Does an AI helper fit, or had you better choose a normal program or a person?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Met welke vraag begin je het best?", "Which question is best to start with?"],
      opts: [
        ["Welke klus kost ons veel tijd?", "Which job costs us a lot of time?"],
        ["Welk model is het nieuwste?", "Which model is the newest?"],
        ["Hoeveel kost de duurste AI per maand?", "How much does the most expensive AI cost a month?"],
        ["Wat kan AI allemaal?", "What can AI all do?"]
      ],
      a: 0,
      why: ["Begin bij een echte klus. Een hulp die geen klus oplost, wordt niet gebruikt.", "Start with a real job. A helper that solves no job is not used."]
    },
    {
      q: ["Waarom reken je de contributie beter met een rekenblad uit?", "Why had you better calculate the membership fee with a spreadsheet?"],
      opts: [
        ["Dat geeft altijd precies hetzelfde", "That always gives exactly the same"],
        ["AI mag niet rekenen met geld", "AI is not allowed to calculate with money"],
        ["Een rekenblad kan ook vragen begrijpen", "A spreadsheet can also understand questions"],
        ["AI kan geen getallen lezen", "AI cannot read numbers"]
      ],
      a: 0,
      why: ["Vaste regels doet een gewoon programma beter; een taalmodel geeft niet altijd hetzelfde antwoord.", "Fixed rules are done better by a normal program; a language model does not always give the same answer."]
    },
    {
      q: ["Welke klussen passen goed bij een eerste AI-hulp?", "Which jobs suit a first AI helper well?"],
      opts: [
        ["Vragen over trainingstijden beantwoorden", "Answering questions about training times"],
        ["Een lange nieuwsbrief samenvatten", "Summarising a long newsletter"],
        ["Kiezen wie er in het eerste team mag", "Choosing who may join the first team"],
        ["Alles over de club weten en regelen", "Knowing and arranging everything about the club"]
      ],
      a: [0, 1],
      why: ["Kleine taalklussen die vaak terugkomen passen. Kiezen over mensen en alles tegelijk niet.", "Small language jobs that come back often fit. Choosing about people and everything at once do not."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Begin bij een klus die veel tijd kost, niet bij AI.", "Start with a job that costs a lot of time, not with AI."],
    ["AI past bij taalwerk dat vaak terugkomt en na te kijken is.", "AI fits language work that comes back often and can be checked."],
    ["Begin klein en reken uit of het de moeite waard is.", "Start small and work out whether it is worth the effort."]
  ]
});
