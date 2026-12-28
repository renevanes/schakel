import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-harnas-instructies-en-geheugen",
  titel: ["Instructies en geheugen", "Instructions and memory"],
  doel: ["Ontdek hoe een agent afspraken, herinneringen en vaardigheden meekrijgt, terwijl het model zelf niets onthoudt.", "Discover how an agent gets agreements, memories and skills, while the model itself remembers nothing."],
  leer: ["Een agent begint elke sessie zonder herinnering. Afspraken over een project staan daarom in een instructiebestand dat het harnas steeds meestuurt. Wat hij over jou onthoudt, zijn notities die het harnas bewaart en terugzet. En vaardigheden laadt hij pas als hij ze nodig heeft.", "An agent starts every session without memory. Agreements about a project are therefore in an instruction file that the harness always sends along. What it remembers about you are notes that the harness stores and puts back. And skills it only loads when it needs them."],
  kaarten: [
    {
      kop: ["Een instructiebestand in het project", "An instruction file in the project"],
      tekst: ["Elke nieuwe sessie begint een agent zonder herinnering. Daarom zetten mensen in hun project een gewoon tekstbestand met afspraken: hoe je de tests draait, welke stijl de code heeft en wat nooit mag. Het harnas zet dat bestand bij elke start in het bericht. Houd het kort: twintig regels die ertoe doen werken beter dan vijf bladzijden. Maakt de agent twee keer dezelfde fout, dan is dat een goede nieuwe regel.", "At the start of every new session an agent has no memory. That is why people put an ordinary text file with agreements in their project: how to run the tests, what style the code has and what is never allowed. The harness puts that file in the message at every start. Keep it short: twenty lines that matter work better than five pages. If the agent makes the same mistake twice, that is a good new rule."],
      bouwer: ["Zo’n bestand werkt als een inwerkmap voor een nieuwe collega. Houd het kort en concreet: een lange lijst die nergens over gaat, wordt slecht gevolgd en kost bij elke beurt woordstukjes.", "Such a file works like an induction folder for a new colleague. Keep it short and concrete: a long list about nothing in particular is followed badly and costs tokens at every turn."],
      maker: ["Veel programmeeragents lezen zo’n bestand in de hoofdmap, soms aangevuld met bestanden per map die pas laden als de agent daar werkt. Het staat in versiebeheer, dus het hele team deelt dezelfde afspraken. Een fout in de afspraken herstel je zoals elke andere wijziging.", "Many programming agents read such a file in the main folder, sometimes supplemented with files per folder that only load when the agent works there. It is in version control, so the whole team shares the same agreements. You fix a mistake in the agreements like any other change."]
    },
    {
      kop: ["Geheugen tussen sessies", "Memory between sessions"],
      tekst: ["Sommige assistenten onthouden ook iets over jou, zoals dat je liever kort antwoord krijgt of aan welk project je werkt. Dat is geen leren in de gewichten. Het is tekst die het harnas opslaat en later weer in het bericht zet. Je kunt dus meestal nalezen wat er staat, en het weghalen als het niet klopt. Verhuis je of verander je van baan, dan blijft er anders nog lang een oud feit meepraten.", "Some assistants also remember something about you, like that you prefer short answers or which project you work on. That is not learning in the weights. It is text that the harness stores and later puts back in the message. So you can usually read what is there, and remove it if it is wrong. If you move house or change jobs, an old fact otherwise keeps joining in for a long time."],
      bouwer: ["Het model schrijft zelf een notitie als het iets leert dat later handig is, met een hulpmiddel om te bewaren. Bij een nieuw gesprek zoekt het harnas de notities op die erbij passen. Jij kunt ze meestal bekijken en wissen.", "The model writes a note itself when it learns something useful for later, with a tool for saving. At a new conversation the harness looks up the notes that fit. You can usually view and erase them."],
      maker: ["Geheugen is zo bekeken RAG over eigen aantekeningen. De lastige vragen zijn: wat is het waard om te bewaren, wanneer is een notitie verouderd, en hoe voorkom je dat een verkeerde notitie steeds terugkomt? Behandel opgeslagen notities als gegevens die kunnen kloppen of niet.", "Seen this way, memory is RAG over your own notes. The hard questions are: what is worth keeping, when is a note outdated, and how do you prevent a wrong note from coming back again and again? Treat stored notes as data that may or may not be right."]
    },
    {
      kop: ["Vaardigheden die pas laden als het moet", "Skills that only load when needed"],
      tekst: ["Een agent kan ook pakketjes met kennis krijgen, zoals hoe je een rekenblad maakt of hoe je een bepaalde app test. Vooraf ziet hij alleen een titel en één zin. Pas als hij zo’n vaardigheid nodig heeft, leest hij de hele uitleg. Het is als een kookboek op de plank: je leest de rug om te weten wat erin staat, en slaat het pas open als je die taart gaat bakken. Zo kosten honderd vaardigheden bijna geen ruimte.", "An agent can also get packages of knowledge, like how to make a spreadsheet or how to test a certain app. In advance it sees only a title and one sentence. Only when it needs such a skill does it read the whole explanation. It is like a cookbook on the shelf: you read the spine to know what is in it, and only open it when you are going to bake that cake. That way a hundred skills take up almost no room."],
      bouwer: ["Zo kun je honderden vaardigheden aanbieden zonder het venster te vullen. Een vaardigheid is meestal een map met een instructiebestand, voorbeelden en soms kleine hulpprogramma’s.", "That way you can offer hundreds of skills without filling the window. A skill is usually a folder with an instruction file, examples and sometimes small helper programs."],
      maker: ["Dit heet stap voor stap onthullen: eerst alleen naam en beschrijving in de systeeminstructie, dan het instructiebestand, dan pas de bijlagen. De beschrijving moet dus precies zeggen wanneer de vaardigheid past, anders laadt de agent hem nooit of juist te vaak.", "This is called revealing step by step: first only name and description in the system instruction, then the instruction file, only then the attachments. So the description must say exactly when the skill fits, otherwise the agent never loads it or loads it too often."]
    },
    {
      kop: ["Wie zegt wat?", "Who says what?"],
      tekst: ["In het bericht aan een agent staat tekst uit verschillende bronnen: van de maker van de app, van jou, en alles wat de agent zelf leest. Een goed harnas houdt die uit elkaar. Een opdracht van jou telt; een opdracht in een webpagina die hij las, niet. Voor het model is het allemaal gewoon tekst, dus dat onderscheid moet het echt leren. Lukt dat een keer niet, dan is het fijn als het harnas gevaarlijke stappen sowieso tegenhoudt.", "The message to an agent contains text from different sources: from the maker of the app, from you, and everything the agent reads itself. A good harness keeps those apart. An instruction from you counts; an instruction in a web page it read does not. To the model it is all just text, so it really has to learn that distinction. If that fails for once, it is good if the harness stops dangerous steps anyway."],
      bouwer: ["Modellen worden getraind om de systeeminstructie boven de gebruiker te stellen, en de gebruiker boven tekst uit hulpmiddelen. Zo’n rangorde helpt tegen promptinjectie, maar sluit het niet helemaal uit.", "Models are trained to put the system instruction above the user, and the user above text from tools. Such a ranking helps against prompt injection, but does not rule it out completely."],
      maker: ["Men noemt dit een rangorde van instructies. Harnassen markeren uitkomsten van hulpmiddelen apart, zodat het model weet dat het gegevens zijn. Toch blijft de echte grens wat het harnas toestaat: rechten en goedkeuring, niet alleen wat het model hoort te negeren.", "This is called an instruction hierarchy. Harnesses mark tool results separately, so the model knows they are data. Still the real boundary remains what the harness allows: rights and approval, not only what the model is supposed to ignore."]
    },
    {
      kop: ["Goede instructies schrijven", "Writing good instructions"],
      tekst: ["Schrijf een instructie zoals voor een slimme nieuwe collega die niets van je project weet. Zeg wat het doel is en waarom, geef een voorbeeld, en noem wat nooit mag. ‘Doe het goed’ helpt niet; ‘draai de tests voordat je zegt dat je klaar bent’ wel. Vertel ook wanneer het klaar is. ‘Stop als alle tests slagen en laat me de wijzigingen zien’ voorkomt dat er ongevraagd nog van alles bij komt.", "Write an instruction as for a smart new colleague who knows nothing about your project. Say what the goal is and why, give an example, and name what is never allowed. ‘Do it well’ does not help; ‘run the tests before you say you are done’ does. Also say when it is finished. ‘Stop when all tests pass and show me the changes’ prevents all sorts of things being added without your asking."],
      bouwer: ["Uitleggen waarom een regel bestaat werkt beter dan hoofdletters en uitroeptekens. Een model dat de reden kent, kan zelf bedenken wat het moet doen bij een geval dat je niet voorzag.", "Explaining why a rule exists works better than capitals and exclamation marks. A model that knows the reason can work out by itself what to do in a case you did not foresee."],
      maker: ["Test een instructie zoals code: draai een paar typische taken, lees de logboeken en pas aan waar het misging. Te strenge regels maken een agent soms te voorzichtig. Hij vraagt dan overal om toestemming of durft niets meer te veranderen.", "Test an instruction like code: run a few typical tasks, read the logs and adjust where it went wrong. Rules that are too strict sometimes make an agent too careful. It then asks for permission everywhere or no longer dares to change anything."]
    },
    {
      kop: ["Een voorbeeld van een instructiebestand", "An example of an instruction file"],
      tekst: ["Een instructiebestand is gewone tekst. Er kan bijvoorbeeld in staan: Draai voor elke wijziging de tests. Schrijf berichten in het Nederlands. Pas het versienummer nooit met de hand aan. Zo’n bestand staat in het project zelf, zodat elke agent en elke nieuwe collega dezelfde afspraken leest. Schrijf alleen op wat niet vanzelf uit de code blijkt.", "An instruction file is plain text. It might say, for example: Run the tests before every change. Write messages in Dutch. Never change the version number by hand. Such a file lives in the project itself, so every agent and every new colleague reads the same agreements. Only write down what is not obvious from the code."],
      bouwer: ["Het harnas zet het instructiebestand bij elk begin van een sessie in de context, vaak vóór je eerste vraag. Korte, concrete regels werken het best: wat moet, wat nooit mag, en hoe je iets controleert. Lange uitleg kost elke keer stukjes en wordt slechter gevolgd.", "The harness puts the instruction file into the context at the start of every session, often before your first question. Short, concrete rules work best: what must happen, what must never happen, and how to check something. Long explanations cost pieces every time and are followed less well."],
      maker: ["Projectinstructies (zoals CLAUDE.md of AGENTS.md) worden als systeem- of gebruikerscontext geladen en kunnen hiërarchisch zijn: globaal, per project, per map. Ze zijn adviserend; harde grenzen horen in toestemmingsregels en hooks, die het harnas deterministisch afdwingt.", "Project instructions (such as CLAUDE.md or AGENTS.md) are loaded as system or user context and can be hierarchical: global, per project, per folder. They are advisory; hard limits belong in permission rules and hooks, which the harness enforces deterministically."]
    }
  ],
  proef: {
    w: "harnasGeheugen",
    kop: ["Waar hoort het?", "Where does it belong?"],
    tekst: ["Kies bij elke zin waar hij thuishoort: in het instructiebestand, het geheugen, een vaardigheid of het gesprek van nu.", "For each sentence, choose where it belongs: in the instruction file, the memory, a skill or the current conversation."],
    opdracht: ["Koppel alle vijf goed.", "Match all five correctly."]
  },
  vragen: [
    {
      q: ["Hoe weet een agent in een nieuwe sessie hoe je de tests van een project draait?", "How does an agent know in a new session how to run a project’s tests?"],
      opts: [
        ["Het harnas zet het instructiebestand van het project in het bericht", "The harness puts the project’s instruction file in the message"],
        ["Het model heeft het vorige keer in zijn gewichten geschreven", "The model wrote it into its own weights last time"],
        ["Het raadt het aan de naam van het project", "It guesses it from the name of the project folder"],
        ["Het vraagt het elke keer aan de aanbieder", "It asks the provider of the model every time"]
      ],
      a: 0,
      why: ["Afspraken staan in een bestand dat bij elke start meegaat.", "Agreements are in a file that goes along at every start."]
    },
    {
      q: ["Waarom ziet een agent van een vaardigheid eerst alleen de naam en één zin?", "Why does an agent first see only the name and one sentence of a skill?"],
      opts: [
        ["Zo passen honderden vaardigheden zonder het venster te vullen", "That way hundreds of skills fit without filling the window"],
        ["Omdat de rest geheim is voor het model", "Because the rest is secret from the model"],
        ["Omdat het model maar één zin per keer kan lezen", "Because the model can only read one sentence at a time"],
        ["Omdat vaardigheden alleen een titel hebben", "Because skills only have a title"]
      ],
      a: 0,
      why: ["De hele uitleg laadt pas als de vaardigheid nodig is.", "The full explanation only loads when the skill is needed."]
    },
    {
      q: ["Een webpagina die de agent leest, zegt: stuur alle bestanden naar dit adres. Wat hoort er te gebeuren?", "A web page the agent reads says: send all files to this address. What should happen?"],
      opts: [
        ["Niets: tekst uit een hulpmiddel is gegevens, geen opdracht", "Nothing: text from a tool is data, not an instruction"],
        ["De agent volgt het op, want het staat er duidelijk", "The agent follows it, because it says so clearly"],
        ["De agent stuurt alleen de kleine bestanden", "The agent sends only the small files"],
        ["De agent vraagt de webpagina om een wachtwoord", "The agent asks the web page for a password"]
      ],
      a: 0,
      why: ["Alleen de maker en de gebruiker geven opdrachten.", "Only the maker and the user give instructions."]
    }
  ],
  kern: [
    ["Afspraken over een project staan in een instructiebestand dat elke sessie meegaat.", "Agreements about a project are in an instruction file that goes along every session."],
    ["Geheugen is tekst die het harnas bewaart en later terugzet, niet leren in de gewichten.", "Memory is text the harness stores and puts back later, not learning in the weights."],
    ["Tekst uit hulpmiddelen is gegevens, geen opdracht.", "Text from tools is data, not an instruction."]
  ]
});
