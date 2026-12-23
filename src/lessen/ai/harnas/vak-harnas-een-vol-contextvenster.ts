import { les } from '../../les';

export default les({
  slug: "ai-vak-harnas-een-vol-contextvenster",
  titel: ["Een vol contextvenster", "A full context window"],
  doel: ["Ontdek hoe een agent kiest wat er in zijn contextvenster staat als hij lang aan een klus werkt.", "Discover how an agent chooses what is in its context window when it works on a job for a long time."],
  leer: ["Een agent ziet alleen wat in zijn contextvenster staat, en elke stap voegt tekst toe. Een vol venster maakt het model trager, duurder en slordiger. Daarom vat het harnas oude stappen samen, schrijft de agent aantekeningen naar bestanden en zoekt hij pas op wat hij nodig heeft.", "An agent only sees what is in its context window, and every step adds text. A full window makes the model slower, more expensive and sloppier. That is why the harness summarises old steps, the agent writes notes to files and it only looks up what it needs."],
  kaarten: [
    {
      kop: ["Alles moet in het venster", "Everything has to be in the window"],
      tekst: ["Een agent ziet alleen wat in zijn contextvenster staat. Elke stap voegt tekst toe: het verzoek, de uitkomst, een gelezen bestand. Na een uur werken zit het venster vol, en moet het harnas kiezen wat blijft. Je kunt het zien als een bureau dat niet groter wordt: leg je er een nieuw dossier op, dan moet er vroeg of laat een oud af. Welk dossier dat is, bepaalt of het werk daarna nog goed gaat.", "An agent only sees what is in its context window. Every step adds text: the request, the result, a file it read. After an hour of work the window is full, and the harness has to choose what stays. You can see it as a desk that does not get any bigger: if you put a new file on it, sooner or later an old one has to go. Which file that is decides whether the work still goes well afterwards."],
      bouwer: ["Een contextvenster van 200.000 woordstukjes klinkt veel, maar één groot bestand lezen kost er al duizenden. Een agent die veel leest, zit er snel aan.", "A context window of 200,000 tokens sounds like a lot, but reading one large file already costs thousands. An agent that reads a lot soon reaches it."],
      maker: ["Het werk om te kiezen wat er in het venster staat, heet context engineering. Het doel is het kleinste stel tokens dat de kans op een goede volgende stap het grootst maakt. Niet alles wat erin past, moet er dus in.", "The work of choosing what is in the window is called context engineering. The goal is the smallest set of tokens that makes the chance of a good next step the largest. So not everything that fits has to go in."]
    },
    {
      kop: ["Te vol is ook slecht", "Too full is bad too"],
      tekst: ["Ook als het venster nog niet vol is, gaat het model slechter werken als er veel in staat. Belangrijke details raken ondergesneeuwd tussen oude uitkomsten en gelezen bestanden die er niet meer toe doen. Zet dus niet alles erin omdat het past. Voor één vraag over een contract is dat contract genoeg; de hele mailwisseling eromheen maakt het antwoord vaak eerder slechter dan beter.", "Even when the window is not yet full, the model starts working worse when there is a lot in it. Important details get buried among old results and files that no longer matter. So do not put everything in because it fits. For one question about a contract that contract is enough; the whole exchange of emails around it often makes the answer worse rather than better."],
      bouwer: ["Metingen laten zien dat modellen een feit midden in een lange tekst slechter terugvinden dan aan het begin of het eind. Hoe langer het gesprek, hoe groter die kans.", "Measurements show that models find a fact in the middle of a long text worse than at the beginning or the end. The longer the conversation, the larger that chance."],
      maker: ["Aandacht wordt verdeeld over alle tokens: met meer tokens krijgt elk stuk minder. Modellen zijn bovendien vooral getraind op kortere teksten. Daarom gaat de kwaliteit vaak al geleidelijk achteruit lang voordat het venster vol is.", "Attention is shared over all tokens: with more tokens each piece gets less. Models are also mainly trained on shorter texts. That is why quality often already declines gradually long before the window is full."]
    },
    {
      kop: ["Samenvatten en verder", "Summarise and carry on"],
      tekst: ["Raakt het venster vol, dan vat het harnas het gesprek tot nu toe samen. Wat is de opdracht, wat is af, wat ging mis en wat is de volgende stap? Daarna gaat de agent verder met alleen die samenvatting en de laatste stappen. Bij zo’n samenvatting kan een klein detail verdwijnen, zoals ‘gebruik nooit die ene map’. Zulke regels zet je daarom beter in een vast bestand, dat er na het opruimen gewoon weer bij komt.", "When the window fills up, the harness summarises the conversation so far. What is the task, what is done, what went wrong and what is the next step? After that the agent carries on with only that summary and the last steps. A small detail can get lost in such a summary, such as ‘never use that one folder’. So such rules are better put in a fixed file, which is simply added again after the clearing up."],
      bouwer: ["Dat heet comprimeren. Wat de samenvatting weglaat, is weg. Daarom laat je het model zelf schrijven wat belangrijk is, en houd je de opdracht en de laatste paar bestanden letterlijk.", "That is called compacting. What the summary leaves out is gone. That is why you let the model write what is important itself, and keep the task and the last few files word for word."],
      maker: ["Een lichte vorm is oude uitkomsten van hulpmiddelen weggooien en alleen een regel als ‘bestand gelezen, 300 regels’ laten staan: die kan de agent opnieuw opvragen. Zwaarder is de hele geschiedenis samenvatten. Goede harnassen doen eerst het lichte en pas daarna het zware.", "A light form is throwing away old tool results and leaving only a line like ‘file read, 300 lines’: the agent can ask for it again. Heavier is summarising the whole history. Good harnesses do the light one first and only then the heavy one."]
    },
    {
      kop: ["Aantekeningen buiten het venster", "Notes outside the window"],
      tekst: ["Een agent kan ook aantekeningen in een bestand schrijven: een takenlijst, wat hij al geprobeerd heeft en wat hij vond. Na het samenvatten, of in een nieuwe sessie, leest hij die terug en weet hij weer waar hij was. Het lijkt op een boodschappenbriefje: je hoeft het niet te onthouden, je hoeft alleen te weten waar het ligt. Jij kunt zo’n bestand ook zelf lezen en verbeteren.", "An agent can also write notes in a file: a task list, what it already tried and what it found. After summarising, or in a new session, it reads them back and knows again where it was. It is like a shopping list: you do not have to remember it, you only have to know where it is. You can also read and correct such a file yourself."],
      bouwer: ["Zo werkt het geheugen van een agent bij lange klussen vooral via bestanden, net als een mens die een logboek bijhoudt. Een takenlijst met afgevinkte stappen voorkomt dat hij werk dubbel doet.", "So the memory of an agent on long jobs works mainly through files, just like a person who keeps a log. A task list with ticked-off steps prevents it from doing work twice."],
      maker: ["Bij klussen over meerdere sessies schrijft de eerste sessie vaak een plan, een voortgangsbestand en een test die laat zien of alles werkt. Elke volgende sessie leest die eerst, doet één stuk, test het en legt het vast in versiebeheer. Zo kun je altijd terug naar een werkende stand.", "With jobs over several sessions the first session often writes a plan, a progress file and a test that shows whether everything works. Every next session reads those first, does one piece, tests it and records it in version control. That way you can always go back to a working state."]
    },
    {
      kop: ["Pas opzoeken als het nodig is", "Look up only when needed"],
      tekst: ["Vroeger stopte men zoveel mogelijk vooraf in het bericht. Agents doen het andersom: ze krijgen een korte lijst van wat er is, en zoeken zelf op wat ze nodig hebben. Net als jij, als je eerst de inhoudsopgave leest en dan pas het hoofdstuk. Zo blijft er ruimte over voor het werk zelf. Het lukt alleen als die lijst duidelijke namen heeft: aan een bestand dat ‘nieuw2’ heet, heeft niemand iets.", "People used to put as much as possible into the message in advance. Agents do it the other way round: they get a short list of what there is, and look up what they need themselves. Just like you, when you first read the table of contents and only then the chapter. That leaves room for the work itself. It only works if that list has clear names: a file called ‘new2’ is no use to anyone."],
      bouwer: ["Een programmeeragent leest dus niet het hele project, maar zoekt op een woord, bekijkt de lijst met bestanden en opent alleen wat ertoe doet. Dat houdt het venster klein en actueel.", "So a programming agent does not read the whole project, but searches for a word, looks at the list of files and opens only what matters. That keeps the window small and up to date."],
      maker: ["Dit heet ophalen op het moment zelf (just in time), tegenover alles vooraf ophalen zoals bij RAG. Het kost meer stappen, maar de agent werkt altijd met de nieuwste versie. Veel harnassen combineren beide: een paar vaste projectinstructies vooraf, de rest op verzoek.", "This is called fetching at the moment itself (just in time), as opposed to fetching everything in advance as with RAG. It costs more steps, but the agent always works with the newest version. Many harnesses combine both: a few fixed project instructions in advance, the rest on request."]
    },
    {
      kop: ["Reken mee: hoe snel het vol raakt", "Work it out: how fast it fills up"],
      tekst: ["Stel dat een venster 200.000 stukjes groot is. Een middelgroot bestand lezen kost zo’n 5000 stukjes, en de uitvoer van een testrun 2000. Leest een agent 30 bestanden en draait hij 10 keer de tests, dan is dat al 170.000 stukjes. Met de instructies en het gesprek erbij zit het venster dan bijna vol, en is de klus misschien nog niet af. Lees dus alleen wat nodig is.", "Suppose a window is 200,000 pieces in size. Reading a medium-sized file costs about 5000 pieces, and the output of a test run 2000. If an agent reads 30 files and runs the tests 10 times, that is already 170,000 pieces. With the instructions and the conversation added, the window is then almost full, and the job may not be done yet. So only read what is needed."],
      heel: ['bouwer'], bouwer: ["30 × 5000 + 10 × 2000 = 170.000 stukjes. Daarom leest een goede agent alleen de stukken van een bestand die hij nodig heeft, en laat hij lange uitvoer inkorten. Een hulpagent met een eigen venster kan het zware leeswerk doen en alleen de conclusie teruggeven.", "30 × 5000 + 10 × 2000 = 170,000 pieces. That is why a good agent reads only the parts of a file it needs, and has long output shortened. A helper agent with its own window can do the heavy reading and return only the conclusion."],
      maker: ["Contextbudget: Σ tool-resultaten + instructies + gesprek ≤ venster. Strategieën zijn gerichte reads (regelbereiken, zoeken), afkappen van tool-uitvoer, compaction en subagents die alleen een samenvatting teruggeven. Kwaliteit daalt vaak al ruim voor de harde grens.", "Context budget: Σ tool results + instructions + conversation ≤ window. Strategies are targeted reads (line ranges, search), truncating tool output, compaction and subagents that return only a summary. Quality often drops well before the hard limit."]
    }
  ],
  proef: {
    w: "harnasVenster",
    kop: ["Hoe vol is het venster?", "How full is the window?"],
    tekst: ["Reken uit hoeveel procent van het contextvenster al gebruikt is.", "Work out what percentage of the context window is already used."],
    opdracht: ["Reken vier keer goed.", "Calculate right four times."]
  },
  vragen: [
    {
      q: ["Waarom werkt een model slechter als zijn venster heel vol is?", "Why does a model work worse when its window is very full?"],
      opts: [
        ["Belangrijke details raken ondergesneeuwd tussen veel oude tekst", "Important details get buried among a lot of old text"],
        ["Het model wordt warm en gaat langzamer", "The model gets warm and then slows down a lot"],
        ["Een vol venster wist de gewichten", "A full window erases some of the weights"],
        ["Het model mag dan geen hulpmiddelen meer gebruiken", "The model may then no longer use tools"]
      ],
      a: 0,
      why: ["Aandacht verdeelt zich over alles wat erin staat.", "Attention is shared over everything in it."]
    },
    {
      q: ["Wat doet een harnas als het venster vol raakt?", "What does a harness do when the window fills up?"],
      opts: [
        ["Het vat het gesprek samen en gaat verder met die samenvatting", "It summarises the conversation and carries on with that summary"],
        ["Het begint de klus opnieuw zonder iets te bewaren", "It starts the whole job again without keeping anything"],
        ["Het schakelt over op een groter model", "It switches over to a larger model with a bigger window"],
        ["Het stopt en wist alle bestanden", "It stops the job and erases all files it made"]
      ],
      a: 0,
      why: ["Comprimeren houdt de opdracht en de stand van zaken vast.", "Compacting keeps the task and the state of things."]
    },
    {
      q: ["Hoe houdt een agent zijn venster klein? Kies er twee.", "How does an agent keep its window small? Choose two."],
      opts: [
        ["Aantekeningen in een bestand schrijven en later teruglezen", "Writing notes in a file and reading them back later"],
        ["Alleen opzoeken en openen wat hij nodig heeft", "Only looking up and opening what it needs"],
        ["Het hele project in één keer lezen", "Reading the whole project in one go"],
        ["Elke uitkomst van een hulpmiddel voorgoed bewaren", "Keeping every tool result for good"]
      ],
      a: [0, 1],
      why: ["Bestanden zijn het geheugen buiten het venster; opzoeken gebeurt pas als het nodig is.", "Files are the memory outside the window; looking up happens only when needed."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een agent ziet alleen wat in zijn venster staat, en te vol werkt slechter.", "An agent only sees what is in its window, and too full works worse."],
    ["Het harnas vat oude stappen samen als het venster vol raakt.", "The harness summarises old steps when the window fills up."],
    ["Aantekeningen in bestanden en pas opzoeken wat nodig is, houden het venster klein.", "Notes in files and looking up only what is needed keep the window small."]
  ]
});
