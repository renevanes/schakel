import { les } from '../../les.ts';

export default les({
  slug: "prog-tool-ai-gereedschap-van-nu",
  titel: ["AI-gereedschap van nu", "Today’s AI tools"],
  doel: ["Ken de soorten AI-gereedschap die programmeurs nu gebruiken, en weet welke bij welke klus past.", "Know the kinds of AI tools programmers use now, and know which fits which job."],
  leer: ["AI-gereedschap loopt van aanvullen terwijl je typt tot een agent die zelf een klus uitvoert. Hoe meer het zelf doet, hoe belangrijker een duidelijke opdracht en goed nakijken worden.", "AI tools range from completing while you type to an agent that carries out a job by itself. The more it does by itself, the more important a clear task and good checking become."],
  kaarten: [
    {
      kop: ["Van hulpje tot uitvoerder", "From helper to doer"],
      tekst: ["AI-gereedschap voor programmeurs is er in soorten. Het ene maakt je zin af terwijl je typt. Het andere beantwoordt vragen. En weer een ander voert een hele klus uit: het leest je project, past bestanden aan en draait de tests. Het grote verschil is hoeveel stappen de AI zet voordat jij weer kijkt. Hoe meer stappen, hoe meer je achteraf moet nalezen.", "AI tools for programmers come in kinds. One finishes your sentence while you type. Another answers questions. And yet another carries out a whole job: it reads your project, changes files and runs the tests. The big difference is how many steps the AI takes before you look again. The more steps, the more you have to read through afterwards."],
      bouwer: ["Een AI die zelf stappen zet met gereedschap heet een agent. Eronder zit een taalmodel, eromheen een programma dat het model bestanden laat lezen, opdrachten laat starten en de uitkomst teruggeeft. Dat programma eromheen heet het harnas.", "An AI that takes steps by itself with tools is called an agent. Underneath is a language model, around it a program that lets the model read files, start commands and get the results back. That surrounding program is called the harness."],
      maker: ["Hetzelfde model kan in het ene hulpmiddel veel beter werken dan in het andere. Het harnas bepaalt welke bestanden het te zien krijgt, welke opdrachten het mag starten en wat er gebeurt als een test faalt. Vergelijk daarom altijd het geheel van model en harnas, op klussen uit je eigen project.", "The same model can work much better in one tool than in another. The harness decides which files it gets to see, which commands it may start and what happens when a test fails. So always compare the whole of model and harness, on jobs from your own project."]
    },
    {
      kop: ["Aanvullen terwijl je typt", "Completing while you type"],
      tekst: ["Je begint een regel en de editor laat in het grijs zien hoe het verder zou kunnen gaan. Met één toets neem je het over. Dit was in 2021 de eerste vorm die veel mensen gebruikten, met GitHub Copilot. Het is snel en je houdt alles zelf in de hand, want je leest elke regel meteen. Het nadeel is dat het alleen kijkt naar de plek waar je bezig bent, en niet naar het hele plan.", "You start a line and the editor shows in grey how it could continue. With one key you accept it. In 2021 this was the first form many people used, with GitHub Copilot. It is fast and you keep everything in your own hands, because you read each line straight away. The drawback is that it only looks at the spot where you are working, and not at the whole plan."],
      bouwer: ["Voor aanvullen gebruikt men vaak een klein, snel model, want het voorstel moet er staan voordat je zelf verder typt. Het kijkt naar de tekst voor en na je cursor en naar bestanden die je net open had. Van het hele project weet het weinig.", "For completing, a small, fast model is often used, because the suggestion must be there before you type on yourself. It looks at the text before and after your cursor and at files you just had open. It knows little about the whole project."],
      maker: ["Zulke modellen zijn geoefend op een gat in het midden: ze zien wat ervoor en erna staat en vullen het tussenstuk in. Nieuwere versies voorspellen ook waar je hierna iets gaat aanpassen, bijvoorbeeld alle plekken waar een hernoemde functie gebruikt wordt. De wachttijd moet onder een paar tienden van een seconde blijven, anders stoort het.", "Such models are trained on a gap in the middle: they see what comes before and after and fill in the piece between. Newer versions also predict where you will change something next, for example all places where a renamed function is used. The delay must stay under a few tenths of a second, otherwise it is annoying."]
    },
    {
      kop: ["Een agent in je editor", "An agent in your editor"],
      tekst: ["Hier typ je een opdracht in een venster naast je code: maak de zoekbalk ook bruikbaar met het toetsenbord. De agent zoekt de goede bestanden, past ze aan en laat per bestand zien wat er verandert. Jij keurt het goed of stuurt bij. Dit is handig als je er zelf bij zit en snel heen en weer wilt. Vraagt het om iets groots, knip het dan zelf in stukken die je kunt overzien.", "Here you type a task in a window next to your code: make the search bar usable with the keyboard too. The agent finds the right files, changes them and shows per file what changes. You approve it or steer. This is useful when you are sitting there yourself and want to go back and forth quickly. If it is something big, cut it into pieces you can oversee yourself."],
      bouwer: ["Je ziet de wijzigingen als een diff: rode regels gaan weg, groene komen erbij. Lees ook de rode regels. Een agent haalt soms iets weg dat hij niet begreep, zoals een controle die maar zelden nodig is maar dan wel heel belangrijk.", "You see the changes as a diff: red lines go, green lines are added. Read the red lines too. An agent sometimes removes something it did not understand, such as a check that is rarely needed but then very important."],
      maker: ["Geef zo’n agent zo weinig mogelijk rechten. Lezen mag altijd, schrijven alleen in de projectmap, en opdrachten starten na toestemming of in een afgeschermde omgeving. Teksten van buiten, zoals een webpagina of een foutmelding, kunnen verstopte opdrachten bevatten. Een agent die alles mag, voert die misschien uit.", "Give such an agent as few rights as possible. Reading is always allowed, writing only in the project folder, and starting commands after permission or in a shielded environment. Texts from outside, such as a web page or an error message, can contain hidden instructions. An agent that may do everything might carry those out."]
    },
    {
      kop: ["Een agent die op zichzelf werkt", "An agent that works on its own"],
      tekst: ["Je kunt een agent ook starten op de opdrachtregel, of in de cloud op de computer van een ander bedrijf. Je geeft een klus, doet zelf iets anders en krijgt later een voorstel terug. Dat past bij klussen met een duidelijk einde, zoals een fout herstellen of ergens tests bij maken. Is de vraag vaag, dan krijg je een half uur later iets terug wat je niet bedoelde.", "You can also start an agent on the command line, or in the cloud on another company’s computer. You give it a job, do something else yourself and get a proposal back later. That suits jobs with a clear end, such as fixing a bug or adding tests somewhere. If the request is vague, you get something back half an hour later that you did not mean."],
      bouwer: ["Een agent in de cloud krijgt een eigen, lege computer met een kopie van je project. Hij kan daar installeren en testen zonder dat er bij jou iets stukgaat. Het resultaat komt terug als een pull request, zodat een mens het nog kan lezen.", "An agent in the cloud gets its own empty computer with a copy of your project. It can install and test there without breaking anything on yours. The result comes back as a pull request, so a person can still read it."],
      maker: ["Zo’n omgeving moet alles bevatten wat nodig is om te bouwen en te testen. Ontbreekt er iets, dan kan de agent zijn werk niet controleren en gaat hij gokken. Teams zorgen er daarom voor dat het project met één opdracht start. Geheime sleutels geef je alleen mee als het echt moet, en dan met zo weinig mogelijk rechten.", "Such an environment must contain everything needed to build and test. If something is missing, the agent cannot check its work and starts guessing. So teams make sure the project starts with one command. You only pass on secret keys when really necessary, and then with as few rights as possible."]
    },
    {
      kop: ["Namen die je tegenkomt", "Names you come across"],
      tekst: ["Eind 2026 hoor je vooral deze namen: GitHub Copilot, Claude Code, Codex van OpenAI, Antigravity van Google en Grok Build, dat tot november 2026 Cursor heette. De meeste werken in de editor, op de opdrachtregel en in de cloud. De lijst verandert snel, dus onthoud liever de soorten dan de namen. Wie er één goed kent, vindt de weg in een ander binnen een dag.", "At the end of 2026 you mostly hear these names: GitHub Copilot, Claude Code, Codex by OpenAI, Antigravity by Google and Grok Build, which was called Cursor until November 2026. Most work in the editor, on the command line and in the cloud. The list changes fast, so remember the kinds rather than the names. Anyone who knows one well finds their way in another within a day."],
      bouwer: ["Er zijn ook hulpmiddelen met open broncode, zoals OpenCode. Daarbij kies je zelf welk taalmodel eronder zit, soms zelfs een model dat op je laptop draait. Dat is fijn als code het bedrijf niet uit mag, maar zo’n kleiner model maakt meestal meer fouten.", "There are also open source tools, such as OpenCode. There you choose yourself which language model is underneath, sometimes even a model that runs on your laptop. That is useful if code may not leave the company, but such a smaller model usually makes more mistakes."],
      maker: ["Hoe snel het gaat, zie je in een enquête van JetBrains onder ruim 15.000 programmeurs. Tussen januari en de zomer van 2026 groeide Codex op het werk van 3 naar 16 procent en Claude Code van 18 naar 39 procent, terwijl Cursor zakte van 18 naar 12 procent. Zulke cijfers zijn een momentopname, geen advies.", "A JetBrains survey of more than 15,000 programmers shows how fast it moves. Between January and the summer of 2026 Codex grew at work from 3 to 16 per cent and Claude Code from 18 to 39 per cent, while Cursor dropped from 18 to 12 per cent. Such figures are a snapshot, not advice."]
    },
    {
      kop: ["Hoe kies je?", "How do you choose?"],
      tekst: ["Kijk eerst naar de klus. Een paar regels? Dan is aanvullen genoeg. Een onbekend stuk code begrijpen? Stel een vraag. Een klus van een uur met een duidelijk einde? Geef hem aan een agent. Let ook op wat het kost, en of je code naar een ander bedrijf mag. Op je werk is daar vaak een regel voor. Twijfel je, begin dan klein: dat merk je het snelst als het tegenvalt.", "Look at the job first. A few lines? Then completing is enough. Understanding an unknown piece of code? Ask a question. An hour’s job with a clear end? Give it to an agent. Also look at what it costs, and whether your code may go to another company. At work there is often a rule for that. If in doubt, start small: that shows soonest when it disappoints."],
      bouwer: ["Betalen gaat per maand of per gebruik. Bij gebruik telt elk stukje tekst dat het model leest en schrijft, en een agent die lang doorgaat leest heel veel. Een grens instellen voorkomt een vervelende rekening.", "You pay per month or per use. With use, every piece of text the model reads and writes counts, and an agent that goes on for a long time reads a great deal. Setting a limit prevents an unpleasant bill."],
      maker: ["Vergelijk hulpmiddelen met een eigen proef. Neem vijf tot tien echte klussen die al gedaan zijn, laat elk hulpmiddel ze opnieuw maken en tel: hoeveel slaagden er zonder hulp, hoeveel tijd kostte het nakijken en wat waren de kosten? Openbare ranglijsten zeggen minder, omdat modellen daar soms onbedoeld op geoefend zijn.", "Compare tools with a trial of your own. Take five to ten real jobs that are already done, have each tool redo them and count: how many succeeded without help, how much time did checking take and what were the costs? Public league tables say less, because models have sometimes unintentionally been trained on them."]
    }
  ],
  proef: {
    w: "tool-soort",
    kop: ["Proefje: welk AI-gereedschap past?", "Try it: which AI tool fits?"],
    tekst: ["Zeven klussen van een programmeur. Kies hoeveel je de AI zelf laat doen.", "Seven jobs of a programmer. Choose how much you let the AI do by itself."],
    opdracht: ["Kies bij elke klus het gereedschap dat past.", "Choose the tool that fits each job."]
  },
  vragen: [
    {
      q: ["Wat is het grootste verschil tussen aanvullen en een agent?", "What is the biggest difference between completing and an agent?"],
      opts: [
        ["Een agent werkt alleen op een telefoon", "An agent only works on a phone"],
        ["Een agent zet zelf meer stappen achter elkaar", "An agent takes several steps in a row by itself"],
        ["Aanvullen gebeurt altijd zonder een taalmodel", "Completing always happens without a language model"],
        ["Aanvullen kan alleen in de taal Python", "Completing only works in the language Python"]
      ],
      a: 1,
      why: ["Bij aanvullen kijk je na elke regel. Een agent leest, wijzigt en test voordat jij weer kijkt.", "With completing you look after every line. An agent reads, changes and tests before you look again."]
    },
    {
      q: ["Een agent laat zien welke regels hij toevoegt en welke hij weghaalt. Waarom lees je ook de regels die weggaan?", "An agent shows which lines it adds and which it removes. Why do you also read the lines that go?"],
      opts: [
        ["Die regels tellen mee voor de prijs", "Those lines count towards the price"],
        ["Weggehaalde regels zijn altijd fout", "Removed lines are always wrong"],
        ["Er kan een nodige controle verdwenen zijn", "A necessary check may have disappeared"],
        ["De computer voert ze anders nog uit", "Otherwise the computer still runs them"]
      ],
      a: 2,
      why: ["Een agent haalt soms iets weg dat hij niet begreep. Dat merk je alleen als je het leest.", "An agent sometimes removes something it did not understand. You only notice if you read it."]
    },
    {
      q: ["Welke klus past goed bij een agent die op zichzelf werkt?", "Which job suits an agent that works on its own?"],
      opts: [
        ["Een fout herstellen waar al een test voor is", "Fixing a bug that already has a test"],
        ["Beslissen welke klanten korting krijgen", "Deciding which customers get a discount"],
        ["Bedenken wat het bedrijf volgend jaar maakt", "Thinking up what the company makes next year"],
        ["Een ruzie in het team over de planning oplossen", "Settling a team row about the planning"]
      ],
      a: 0,
      why: ["De test zegt wanneer het klaar is. Keuzes over mensen en plannen blijven bij mensen.", "The test says when it is done. Choices about people and plans stay with people."]
    }
  ],
  kern: [
    ["Er zijn drie soorten: aanvullen, vragen stellen en een agent die een klus uitvoert.", "There are three kinds: completing, asking questions and an agent that carries out a job."],
    ["Hoe meer de AI zelf doet, hoe belangrijker nakijken wordt.", "The more the AI does by itself, the more important checking becomes."],
    ["De namen veranderen snel, de soorten veel minder.", "The names change fast, the kinds much less."]
  ]
});
