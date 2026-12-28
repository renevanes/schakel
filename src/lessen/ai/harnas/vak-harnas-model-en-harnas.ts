import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-harnas-model-en-harnas",
  titel: ["Model en harnas", "Model and harness"],
  doel: ["Ontdek welk deel van een AI-agent het model is, en welk deel de software eromheen.", "Discover which part of an AI agent is the model, and which part is the software around it."],
  leer: ["Een AI-agent is meer dan een taalmodel. Om het model heen zit software die de lus draait, hulpmiddelen aanbiedt, bijhoudt wat er in het gesprek staat en bewaakt wat mag. Die software heet het harnas. Hetzelfde model werkt in een goed harnas veel beter dan in een slecht.", "An AI agent is more than a language model. Around the model there is software that runs the loop, offers tools, keeps track of what is in the conversation and guards what is allowed. That software is called the harness. The same model works much better in a good harness than in a bad one."],
  kaarten: [
    {
      kop: ["Meer dan een model", "More than a model"],
      tekst: ["Een programmeerhulp die zelf code schrijft en test, is meer dan een taalmodel. Om het model heen zit software die de lus draait, hulpmiddelen aanbiedt, bijhoudt wat er in het gesprek staat en bewaakt wat wel en niet mag. Die software heet het harnas. Het model is de motor, het harnas de rest van de auto: stuur, remmen en dashboard. Met alleen een motor kom je nergens, hoe sterk die ook is.", "A programming helper that writes and tests code itself is more than a language model. Around the model there is software that runs the loop, offers tools, keeps track of what is in the conversation and guards what is and is not allowed. That software is called the harness. The model is the engine, the harness the rest of the car: steering wheel, brakes and dashboard. With only an engine you get nowhere, however powerful it is."],
      bouwer: ["Het model is de motor: het leest tekst en kiest de volgende stap. Het harnas is de rest van de auto, met stuur, remmen en dashboard. Zonder harnas kan het model alleen tekst teruggeven.", "The model is the engine: it reads text and chooses the next step. The harness is the rest of the car, with steering wheel, brakes and dashboard. Without a harness the model can only give text back."],
      maker: ["Een harnas (harness) bestaat uit de agentlus, de lijst met hulpmiddelen en hun uitvoering, het beheer van het contextvenster, de systeeminstructie, regels voor toestemming, een zandbak en een logboek. Programmeeragents op de opdrachtregel en assistenten in een browser zijn allebei zo opgebouwd.", "A harness consists of the agent loop, the list of tools and how they are carried out, the management of the context window, the system instruction, rules for permission, a sandbox and a log. Programming agents on the command line and assistants in a browser are both built like this."]
    },
    {
      kop: ["Hetzelfde model, ander resultaat", "Same model, different result"],
      tekst: ["Zet hetzelfde model in twee verschillende harnassen, en het ene haalt veel betere resultaten dan het andere. Goede hulpmiddelen, duidelijke instructies en slim omgaan met het gesprek maken een groot verschil. Zegt iemand dat een model ‘slecht is in programmeren’, vraag dan waar het in zat. Zonder een manier om de tests te draaien, moet ook het beste model raden of zijn code werkt.", "Put the same model in two different harnesses, and one gets much better results than the other. Good tools, clear instructions and handling the conversation smartly make a big difference. If someone says a model ‘is bad at programming’, ask what it was in. Without a way to run the tests, even the best model has to guess whether its code works."],
      bouwer: ["Bij metingen van programmeeragents verschilt de score van één model soms tientallen procentpunten tussen harnassen. Wie agents vergelijkt, vergelijkt dus altijd model en harnas samen.", "In measurements of programming agents the score of one model sometimes differs by tens of percentage points between harnesses. Whoever compares agents therefore always compares model and harness together."],
      maker: ["Kleine keuzes tellen. Geef je een hulpmiddel dat een bestand met regelnummers toont, of een dat precies een stuk tekst vervangt? Hoe meld je fouten terug, en hoe lang mogen uitkomsten zijn? Makers stemmen het harnas af op het model, en trainen het model soms in hun eigen harnas.", "Small choices count. Do you give a tool that shows a file with line numbers, or one that replaces exactly one piece of text? How do you report errors back, and how long may results be? Makers tune the harness to the model, and sometimes train the model in their own harness."]
    },
    {
      kop: ["De lus van binnen", "The loop from the inside"],
      tekst: ["Het hart van het harnas is een eenvoudige lus. Stuur het gesprek naar het model. Vraagt het om een hulpmiddel, voer dat uit en voeg de uitkomst toe. Stuur alles opnieuw. Stopt het model met vragen, dan is de beurt klaar. In een programma is dat niet meer dan een regel of twintig. De moeite zit in alles eromheen: wat doe je als een hulpmiddel vastloopt, als het venster vol raakt, of als de gebruiker op stop drukt?", "The heart of the harness is a simple loop. Send the conversation to the model. If it asks for a tool, carry that out and add the result. Send everything again. When the model stops asking, the turn is done. In a program that is no more than about twenty lines. The hard part is everything around it: what do you do if a tool gets stuck, if the window fills up, or if the user presses stop?"],
      bouwer: ["Die lus is maar een paar regels code. Al het slimme werk zit in wat eromheen gebeurt: welke hulpmiddelen er zijn, wat er gecontroleerd wordt voor iets wordt uitgevoerd en wat er in het gesprek blijft staan.", "That loop is only a few lines of code. All the clever work is in what happens around it: which tools there are, what is checked before something is carried out and what stays in the conversation."],
      maker: ["In een goed harnas kan de gebruiker de lus op elk moment onderbreken en een stap goed- of afkeuren, en wordt elke stap gelogd met tijd en tokens. Vraagt het model meerdere hulpmiddelen tegelijk, dan voert de lus ze naast elkaar uit en wacht tot alle uitkomsten binnen zijn.", "In a good harness the user can interrupt the loop at any moment and approve or reject a step, and every step is logged with time and tokens. If the model asks for several tools at once, the loop carries them out side by side and waits until all results are in."]
    },
    {
      kop: ["Gereedschap dat past", "Tools that fit"],
      tekst: ["Een programmeeragent heeft vooral gereedschap om te lezen, te zoeken en te schrijven: een bestand openen, zoeken op een woord, een stuk tekst vervangen en een opdracht uitvoeren. Met die paar hulpmiddelen kan hij al heel veel. Een timmerman heeft ook niet meer nodig dan zaag, hamer en meetlint om een schuur te bouwen. Vooral het uitvoeren van opdrachten is krachtig, want daarmee kan hij zijn eigen werk testen.", "A programming agent mostly has tools to read, search and write: opening a file, searching for a word, replacing a piece of text and running a command. With those few tools it can already do a great deal. A carpenter does not need more than a saw, a hammer and a tape measure to build a shed either. Running commands is especially powerful, because it lets the agent test its own work."],
      bouwer: ["Goed gereedschap geeft korte, duidelijke uitkomsten. Een hulpmiddel dat duizend regels terugstuurt, vult het gesprek. Beter is er een dat de tien regels geeft die ertoe doen, met een hint hoe je meer opvraagt.", "Good tools give short, clear results. A tool that sends back a thousand lines fills the conversation. Better is one that gives the ten lines that matter, with a hint how to ask for more."],
      maker: ["Een hulpmiddel dat elke opdracht op de opdrachtregel uitvoert, is krachtig maar riskant. Harnassen geven daarom vaak aparte, veilige hulpmiddelen voor lezen en zoeken, en laten de opdrachtregel alleen toe met regels of goedkeuring. Foutmeldingen schrijf je zo dat het model weet wat het nu moet doen.", "A tool that runs any command on the command line is powerful but risky. Harnesses therefore often give separate, safe tools for reading and searching, and only allow the command line with rules or approval. You write error messages so that the model knows what to do now."]
    },
    {
      kop: ["Wat je niet ziet", "What you do not see"],
      tekst: ["Als gebruiker zie je een gesprek en een paar stappen. Achter de schermen staat er veel meer in het bericht aan het model: een lange systeeminstructie, de lijst met hulpmiddelen, informatie over je project en alle eerdere uitkomsten. Daarom kost een kort zinnetje soms meer dan je denkt: ‘ja, doe maar’ gaat samen met tienduizenden stukjes tekst naar het model.", "As a user you see a conversation and a few steps. Behind the scenes there is much more in the message to the model: a long system instruction, the list of tools, information about your project and all earlier results. That is why a short sentence sometimes costs more than you think: ‘yes, go ahead’ goes to the model together with tens of thousands of pieces of text."],
      bouwer: ["Die verborgen tekst is vaak duizenden woordstukjes lang, nog voor je iets vraagt. Een groot deel ervan blijft gelijk, en kan daardoor goedkoop worden hergebruikt.", "That hidden text is often thousands of tokens long, before you ask anything. A large part of it stays the same, and can therefore be reused cheaply."],
      maker: ["Een harnas zet de vaste delen vooraan, zoals systeeminstructie, hulpmiddelen en projectinstructies, zodat de aanbieder ze in een cache houdt. Veranderende delen komen achteraan. Een wijziging vooraan, zoals een nieuw hulpmiddel halverwege, maakt die cache ongeldig en de volgende beurt duur.", "A harness puts the fixed parts at the front, such as system instruction, tools and project instructions, so the provider keeps them in a cache. Changing parts go at the back. A change at the front, like a new tool halfway, makes that cache invalid and the next turn expensive."]
    },
    {
      kop: ["Reken mee: hetzelfde begin, steeds opnieuw", "Work it out: the same start, again and again"],
      tekst: ["In een klus van 40 rondes stuurt het harnas 40 keer het hele gesprek naar het model. Het begin, met instructies en gereedschap, is elke keer precies hetzelfde. Daarom onthoudt de aanbieder dat begin een tijdje. Een herhaald begin kost dan vaak maar een tiende van de gewone prijs, en het antwoord komt sneller. Een goed harnas houdt het begin daarom steeds gelijk.", "In a job of 40 rounds the harness sends the whole conversation to the model 40 times. The beginning, with instructions and tools, is exactly the same every time. That is why the provider remembers that beginning for a while. A repeated beginning then often costs only a tenth of the normal price, and the answer comes faster. A good harness therefore keeps the beginning the same."],
      bouwer: ["Het model rekent het begin van het gesprek dan niet opnieuw door, maar gebruikt wat het eerder bewaarde. Dat werkt alleen als het begin letter voor letter gelijk is. Verandert het harnas iets vooraan, zoals de lijst met gereedschap, dan moet alles opnieuw.", "The model then does not recalculate the beginning of the conversation, but uses what it stored earlier. That only works if the beginning is identical letter for letter. If the harness changes something at the front, such as the list of tools, everything has to be redone."],
      maker: ["Prompt caching op prefixniveau hergebruikt de KV-cache van een identiek voorvoegsel; gecachte tokens kosten typisch rond 10 procent. Harnassen zetten daarom stabiele inhoud (systeemprompt, tooldefinities) vooraan en voegen dynamische inhoud alleen achteraan toe.", "Prefix-level prompt caching reuses the KV cache of an identical prefix; cached tokens typically cost around 10 per cent. Harnesses therefore put stable content (system prompt, tool definitions) at the front and only append dynamic content at the end."]
    }
  ],
  proef: {
    w: "harnasDelen",
    kop: ["Wie doet wat?", "Who does what?"],
    tekst: ["Kies bij elke taak welk deel van de agent het doet.", "For each task, choose which part of the agent does it."],
    opdracht: ["Koppel alle vijf goed.", "Match all five correctly."]
  },
  vragen: [
    {
      q: ["Wat is het harnas van een AI-agent?", "What is the harness of an AI agent?"],
      opts: [
        ["De software om het model heen die de lus, het gereedschap en de regels regelt", "The software around the model that handles the loop, the tools and the rules"],
        ["Een tweede taalmodel dat elk antwoord van het eerste nakijkt", "A second language model that checks every answer of the first"],
        ["De gewichten en lagen van het model zelf", "The weights and layers of the model itself"],
        ["De computers waarop het model ooit getraind is", "The computers on which the model was once trained"]
      ],
      a: 0,
      why: ["Het model kiest, het harnas voert uit en bewaakt.", "The model chooses, the harness carries out and guards."]
    },
    {
      q: ["Twee agents gebruiken hetzelfde model, maar de ene scoort veel beter. Hoe kan dat?", "Two agents use the same model, but one scores much better. How can that be?"],
      opts: [
        ["Hun harnas verschilt, zoals de hulpmiddelen en instructies", "Their harness differs, like the tools and instructions"],
        ["Het model heeft bij de ene agent een betere dag gehad", "The model had a better day in one of the agents"],
        ["De ene agent heeft een langere en slimmere naam gekregen", "One agent was given a longer and smarter name"],
        ["Toeval, want het is precies hetzelfde model", "Pure chance, because it is exactly the same model"]
      ],
      a: 0,
      why: ["Gereedschap, instructies en contextbeheer maken veel verschil.", "Tools, instructions and context management make a big difference."]
    },
    {
      q: ["Zet één ronde van de lus in een harnas op volgorde.", "Put one round of the loop in a harness in order."],
      opts: [
        ["Het harnas stuurt het gesprek naar het model", "The harness sends the conversation to the model"],
        ["Het model vraagt om een hulpmiddel", "The model asks for a tool"],
        ["Het harnas controleert het verzoek en voert het uit", "The harness checks the request and carries it out"],
        ["De uitkomst komt in het gesprek", "The result goes into the conversation"]
      ],
      why: ["Daarna begint de volgende ronde, tot het model klaar is.", "Then the next round starts, until the model is done."],
      kind: "order"
    }
  ],
  kern: [
    ["Het harnas is de software om het model: lus, gereedschap, context, regels en logboek.", "The harness is the software around the model: loop, tools, context, rules and log."],
    ["Hetzelfde model presteert in een ander harnas heel anders.", "The same model performs very differently in another harness."],
    ["Goed gereedschap geeft korte, duidelijke uitkomsten.", "Good tools give short, clear results."]
  ]
});
