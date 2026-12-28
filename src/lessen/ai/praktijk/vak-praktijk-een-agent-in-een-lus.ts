import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-praktijk-een-agent-in-een-lus",
  titel: ["Een agent in een lus", "An agent in a loop"],
  doel: ["Ontdek hoe een AI-agent stap voor stap werkt, en welke grenzen je hem geeft.", "Discover how an AI agent works step by step, and which limits you give it."],
  leer: ["Een agent is een lus: het model kiest een hulpmiddel, de app voert het uit, de uitkomst gaat terug, en zo verder tot het klaar is. Hoe meer stappen het zelf zet, hoe belangrijker de grenzen: hoeveel stappen, wat mag zonder te vragen, en wat nooit.", "An agent is a loop: the model chooses a tool, the app carries it out, the result goes back, and so on until it is done. The more steps it takes itself, the more important the limits: how many steps, what is allowed without asking, and what never."],
  kaarten: [
    {
      kop: ["Van één stap naar een lus", "From one step to a loop"],
      tekst: ["Bij een gewoon hulpmiddel doet het model één verzoek en schrijft dan een antwoord. Een AI-agent gaat door: hij zoekt iets op, leest het, besluit wat de volgende stap is, voert die uit, en herhaalt dat tot de klus af is. Je ziet het verschil bij een vakantie plannen: een chatbot geeft je tips, een agent zoekt de treinen op, legt ze naast je agenda en komt terug met twee voorstellen. Het model is hetzelfde; alleen het rondje eromheen is nieuw.", "With an ordinary tool the model makes one request and then writes an answer. An AI agent keeps going: it looks something up, reads it, decides what the next step is, carries it out, and repeats that until the job is done. You see the difference when planning a holiday: a chatbot gives you tips, an agent looks up the trains, lays them beside your diary and comes back with two proposals. The model is the same; only the loop around it is new."],
      bouwer: ["De lus zelf is gewone code: zolang het model nog een verzoek doet, voer je het uit en stuur je de uitkomst terug. Stopt het model met verzoeken, dan is het klaar.", "The loop itself is ordinary code: as long as the model still makes a request, you carry it out and send the result back. When the model stops making requests, it is done."],
      maker: ["Bij elke ronde groeit het gesprek met verzoeken en uitkomsten. Na tientallen stappen raakt het contextvenster vol; agents vatten daarom oude stappen samen of schrijven aantekeningen naar een bestand dat ze later teruglezen.", "With every round the conversation grows with requests and results. After dozens of steps the context window fills up; agents therefore summarise old steps or write notes to a file that they read back later."]
    },
    {
      kop: ["Grenzen aan de lus", "Limits on the loop"],
      tekst: ["Een lus kan ook nooit stoppen, of steeds hetzelfde proberen. Daarom geef je hem grenzen: hooguit twintig stappen, hooguit vijf minuten, hooguit een paar euro aan aanroepen. Bereikt hij een grens, dan stopt hij en meldt hij wat hij al deed. Dat is geen wantrouwen, maar gewoon handig: ook een mens die in een kringetje zoekt, heeft er baat bij als er na een kwartier iemand vraagt hoe het gaat. Zet de grens in de app, niet in de tekst aan het model.", "A loop can also never stop, or keep trying the same thing. That is why you give it limits: at most twenty steps, at most five minutes, at most a few euros of calls. If it reaches a limit, it stops and reports what it already did. That is not distrust but simply practical: a person searching in circles also benefits if someone asks after fifteen minutes how it is going. Put the limit in the app, not in the text to the model."],
      bouwer: ["Houd ook bij of de agent vastzit: drie keer hetzelfde verzoek met dezelfde fout betekent dat hij er niet uitkomt. Dan is het beter om een mens te vragen.", "Also keep track of whether the agent is stuck: three times the same request with the same error means it will not work it out. Then it is better to ask a person."],
      maker: ["Leg elke stap vast in een logboek: welk verzoek, welke gegevens, welke uitkomst, hoeveel woordstukjes. Zonder zo’n spoor kun je achteraf niet nagaan waarom een agent iets deed, en niet meten waar hij tijd en geld verliest.", "Record every step in a log: which request, which data, which result, how many tokens. Without such a trail you cannot find out afterwards why an agent did something, nor measure where it loses time and money."]
    },
    {
      kop: ["Wat mag zonder te vragen?", "What is allowed without asking?"],
      tekst: ["Lezen is meestal veilig: een webpagina bekijken, een bestand openen, iets opzoeken. Alles wat gevolgen heeft buiten de agent, zoals een mail versturen, iets betalen of bestanden wissen, laat je eerst door een mens goedkeuren. Een goede vuistregel: kan ik dit met één klik ongedaan maken? Zo niet, dan hoort er een knop ‘akkoord’ tussen. Laat daarbij precies zien wat er gaat gebeuren, want anders klikt iedereen blind door.", "Reading is usually safe: viewing a web page, opening a file, looking something up. Everything with consequences outside the agent, like sending an email, paying for something or erasing files, you let a person approve first. A good rule of thumb: can I undo this with one click? If not, an ‘approve’ button belongs in between. Show exactly what is going to happen, or everyone will click through blindly."],
      bouwer: ["Geef een agent zo min mogelijk rechten: een eigen werkmap in plaats van je hele schijf, alleen-lezen waar het kan, en een apart account zonder toegang tot je geld.", "Give an agent as few rights as possible: its own working folder instead of your whole disk, read-only where possible, and a separate account without access to your money."],
      maker: ["Let op de gevaarlijke combinatie: een agent die tekst van buiten leest, bij geheime gegevens kan en iets naar buiten kan sturen. Met die drie samen kan een verstopte opdracht op een webpagina je gegevens laten weglekken. Haal er minstens één weg.", "Watch out for the dangerous combination: an agent that reads outside text, can get to secret data and can send something out. With those three together a hidden instruction on a web page can make your data leak away. Remove at least one of them."]
    },
    {
      kop: ["Plannen en nakijken", "Planning and checking"],
      tekst: ["Een agent werkt beter als hij eerst een plan maakt en na elke stap nakijkt of het gelukt is. Een agent die code schrijft, draait daarna zelf de tests. Gaan ze mis, dan leest hij de fout en probeert hij het opnieuw. Zo’n controle moet wel van buiten komen, zoals een test die echt slaagt of zakt. Vraag je alleen ‘klopt dit?’, dan vindt een model zijn eigen werk al gauw prima.", "An agent works better if it first makes a plan and after every step checks whether it worked. An agent that writes code then runs the tests itself. If they fail, it reads the error and tries again. Such a check does have to come from outside, like a test that really passes or fails. If you only ask ‘is this right?’, a model soon finds its own work fine."],
      bouwer: ["Hoe beter de agent zelf kan zien of iets goed is, hoe verder hij alleen kan komen. Bij code kan dat met tests; bij een opstel of een ontwerp is het lastiger.", "The better the agent can see for itself whether something is right, the further it can get alone. With code that is possible with tests; with an essay or a design it is harder."],
      maker: ["Grote klussen worden soms verdeeld: één agent maakt het plan en geeft deeltaken aan andere agents met elk een eigen, schoon gesprek. Dat houdt elk contextvenster klein, maar kost meer aanroepen; meestal is één agent met goede hulpmiddelen al genoeg.", "Large jobs are sometimes divided: one agent makes the plan and hands subtasks to other agents with their own clean conversation. That keeps each context window small, but costs more calls; usually one agent with good tools is enough."]
    },
    {
      kop: ["Waar je ze tegenkomt", "Where you meet them"],
      tekst: ["Je komt agents tegen als programmeerhulp die zelf code schrijft en test, als assistent die een reis uitzoekt, en in bedrijven die formulieren laten verwerken. Hoe meer er op het spel staat, hoe vaker een mens tussendoor meekijkt. Kijk bij een nieuwe eerst een paar keer mee met wat hij stap voor stap doet. Dan zie je waar hij goed in is, en waar hij steeds dezelfde omweg neemt.", "You meet agents as programming help that writes and tests code itself, as an assistant that works out a trip, and in companies that have forms processed. The more is at stake, the more often a person watches in between. With a new one, first watch a few times what it does step by step. Then you see what it is good at, and where it keeps taking the same detour."],
      bouwer: ["Een goede agent laat zien wat hij van plan is en wat hij deed, zodat je kunt ingrijpen. Een agent die alles stil op de achtergrond doet, is moeilijk te vertrouwen.", "A good agent shows what it plans to do and what it did, so you can step in. An agent that does everything silently in the background is hard to trust."],
      maker: ["De lengte van klussen die agents zelfstandig afmaken, verdubbelde de laatste jaren ongeveer elk half jaar. Toch blijft het slagingspercentage bij lange klussen lager dan bij korte: elke stap heeft een kleine kans op een fout, en die kansen stapelen zich op.", "The length of jobs agents finish on their own roughly doubled every six months in recent years. Still the success rate on long jobs stays lower than on short ones: every step has a small chance of a mistake, and those chances pile up."]
    },
    {
      kop: ["Een voorbeeld: een fout in code", "An example: a bug in code"],
      tekst: ["Je vraagt een programmeeragent: de test voor de kassa faalt, los het op. Ronde 1: hij draait de test en leest de foutmelding. Ronde 2: hij opent het bestand van de kassa. Ronde 3: hij past één regel aan. Ronde 4: hij draait de test opnieuw, en die faalt nog. Ronde 5: hij ziet een tweede fout en past die aan. Ronde 6: de test slaagt. Hij stopt en vertelt wat hij deed.", "You ask a coding agent: the test for the till fails, fix it. Round 1: it runs the test and reads the error message. Round 2: it opens the till’s file. Round 3: it changes one line. Round 4: it runs the test again, and it still fails. Round 5: it sees a second error and fixes it. Round 6: the test passes. It stops and tells you what it did."],
      bouwer: ["Elke ronde is één aanroep van het model met één verzoek om gereedschap, en het resultaat gaat terug in het gesprek. Het nakijken zit in de test zelf: zolang die faalt, gaat de lus door. Een slagende test is het signaal om te stoppen.", "Each round is one call to the model with one tool request, and the result goes back into the conversation. The checking is in the test itself: as long as it fails, the loop continues. A passing test is the signal to stop."],
      maker: ["De lus is observe → act → observe, met tool calls voor het draaien van tests, lezen en bewerken. Een objectieve controle (tests) als stopcriterium maakt agents op code veel betrouwbaarder dan op open taken. Zonder test valt de agent terug op zijn eigen oordeel.", "The loop is observe → act → observe, with tool calls for running tests, reading and editing. An objective check (tests) as a stopping criterion makes agents much more reliable on code than on open tasks. Without a test the agent falls back on its own judgement."]
    }
  ],
  proef: {
    w: "praktijkAgent",
    kop: ["Mag dat zomaar?", "Is that allowed just like that?"],
    tekst: ["Mag een agent dit zonder het eerst aan jou te vragen?", "May an agent do this without asking you first?"],
    opdracht: ["Beoordeel ze alle vijf.", "Judge all five."]
  },
  vragen: [
    {
      q: ["Wat maakt een AI-agent anders dan één aanroep met een hulpmiddel?", "What makes an AI agent different from one call with a tool?"],
      opts: [
        ["Hij herhaalt kiezen en uitvoeren tot de klus af is", "It repeats choosing and carrying out until the job is done"],
        ["Hij gebruikt een ander soort model zonder woordstukjes", "It uses a different kind of model without tokens"],
        ["Hij draait altijd op je eigen laptop in plaats van online", "It always runs on your own laptop instead of online"],
        ["Hij mag nooit een hulpmiddel gebruiken", "It may never use a tool"]
      ],
      a: 0,
      why: ["Een agent is een lus van verzoeken en uitkomsten.", "An agent is a loop of requests and results."]
    },
    {
      q: ["Waarom geef je een agent een maximum aantal stappen?", "Why do you give an agent a maximum number of steps?"],
      opts: [
        ["Anders kan hij eindeloos doorgaan of blijven proberen", "Otherwise it can go on forever or keep trying"],
        ["Zodat hij sneller leert van zijn fouten", "So it learns faster from its mistakes"],
        ["Omdat een model na twintig stappen vergeet wie het is", "Because a model forgets who it is after twenty steps"],
        ["Zodat de gebruiker minder hoeft te lezen", "So the user has less to read"]
      ],
      a: 0,
      why: ["Grenzen houden tijd, geld en vastlopen in de hand.", "Limits keep time, money and getting stuck in check."]
    },
    {
      q: ["Zet de lus van een agent op volgorde, voor één ronde.", "Put the loop of an agent in order, for one round."],
      opts: [
        ["Het model leest het gesprek tot nu toe", "The model reads the conversation so far"],
        ["Het model kiest een hulpmiddel", "The model chooses a tool"],
        ["De app kijkt het verzoek na en voert het uit", "The app checks the request and carries it out"],
        ["De uitkomst gaat terug in het gesprek", "The result goes back into the conversation"]
      ],
      why: ["Daarna begint de volgende ronde, tot het model klaar is.", "Then the next round starts, until the model is done."],
      kind: "order"
    }
  ],
  kern: [
    ["Een AI-agent herhaalt kiezen en uitvoeren tot de klus af is.", "An AI agent repeats choosing and carrying out until the job is done."],
    ["Geef de lus grenzen: stappen, tijd en geld.", "Give the loop limits: steps, time and money."],
    ["Lezen mag; alles met gevolgen buiten de agent keurt een mens eerst goed.", "Reading is allowed; a person first approves everything with consequences outside the agent."]
  ]
});
