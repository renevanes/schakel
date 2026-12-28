import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-praktijk-gereedschap-voor-het-model",
  titel: ["Gereedschap voor het model", "Tools for the model"],
  doel: ["Ontdek hoe een taalmodel een rekenmachine, een weerdienst of je agenda gebruikt, terwijl jouw app het eigenlijke werk doet.", "Discover how a language model uses a calculator, a weather service or your calendar, while your app does the actual work."],
  leer: ["Een model kan zelf niets doen, alleen tekst maken. Je vertelt het welke hulpmiddelen er zijn. Wil het er een gebruiken, dan antwoordt het met een verzoek: dit hulpmiddel, met deze gegevens. Jouw app voert het uit en geeft de uitkomst terug.", "A model cannot do anything itself, only produce text. You tell it which tools exist. If it wants to use one, it replies with a request: this tool, with this data. Your app carries it out and gives the result back."],
  kaarten: [
    {
      kop: ["Een lijst met hulpmiddelen", "A list of tools"],
      tekst: ["Bij de aanroep stuur je een lijstje mee: welke hulpmiddelen er zijn, wat ze doen en welke gegevens ze nodig hebben. Bijvoorbeeld: weer, geef een plaats, en je krijgt de verwachting voor morgen. Het model leest dat lijstje mee met je vraag, zoals een kok die eerst kijkt wat er in de keuken ligt. Zet er alleen in wat nodig is: bij tachtig hulpmiddelen pakt het vaker het verkeerde. En wat er niet in staat, kan het ook niet gebruiken.", "With the call you send a short list: which tools exist, what they do and what data they need. For example: weather, give a place, and you get the forecast for tomorrow. The model reads that list along with your question, like a cook who first looks at what is in the kitchen. Only put in what is needed: with eighty tools it more often picks the wrong one. And what is not on it, it cannot use."],
      bouwer: ["Elk hulpmiddel heeft een naam, een korte beschrijving en een schema van de gegevens. Het model leest die beschrijving om te kiezen, dus schrijf hem zoals je het een nieuwe collega zou uitleggen.", "Every tool has a name, a short description and a schema of the data. The model reads that description to choose, so write it the way you would explain it to a new colleague."],
      maker: ["De beschrijvingen staan als JSON-schema in het bericht en tellen dus mee als woordstukjes. Met veertig hulpmiddelen kiest een model slechter en wordt elke aanroep duurder; houd de lijst kort of laat eerst een zoeker de passende hulpmiddelen kiezen.", "The descriptions are in the message as JSON schema and so count as tokens. With forty tools a model chooses worse and every call gets more expensive; keep the list short or let a searcher pick the fitting tools first."]
    },
    {
      kop: ["Het model vraagt, de app doet", "The model asks, the app does"],
      tekst: ["Vraag je: wordt het morgen droog in Utrecht? Dan antwoordt het model niet met tekst, maar met een verzoek: weer, plaats Utrecht. Jouw app ziet dat, roept zelf de weerdienst aan en stuurt de uitkomst terug. Pas dan schrijft het model het antwoord. Het model raakt de weerdienst dus nooit zelf aan. Dat is een veilig gevoel: jouw app beslist of het verzoek mag, en kan het ook gewoon weigeren.", "If you ask: will it be dry in Utrecht tomorrow? Then the model does not reply with text, but with a request: weather, place Utrecht. Your app sees that, calls the weather service itself and sends the result back. Only then does the model write the answer. So the model never touches the weather service itself. That is reassuring: your app decides whether the request is allowed, and can also simply refuse it."],
      bouwer: ["Het model raakt de weerdienst dus nooit zelf aan. Jouw app beslist of het verzoek wordt uitgevoerd, en kan het weigeren of eerst aan de gebruiker vragen.", "So the model never touches the weather service itself. Your app decides whether the request is carried out, and can refuse it or ask the user first."],
      maker: ["Het verzoek komt als een apart blok in het antwoord, met een id, de naam en de gegevens als JSON. Je app stuurt het resultaat terug met hetzelfde id. Een model kan ook meerdere verzoeken tegelijk doen, die je app dan naast elkaar kan uitvoeren.", "The request comes as a separate block in the answer, with an id, the name and the data as JSON. Your app sends the result back with the same id. A model can also make several requests at once, which your app can then carry out side by side."]
    },
    {
      kop: ["Rekenen laat je doen", "Calculating you hand off"],
      tekst: ["Een taalmodel is slecht in precies rekenen: het voorspelt woordstukjes, geen sommen. Geef het een rekenmachine als hulpmiddel. Dan zet het de som klaar en rekent jouw app hem foutloos uit. Dat geldt ook voor datums, voor tellen en voor het optellen van een lange lijst bedragen. Het model is dan goed in wat jij lastig vindt om te programmeren, namelijk snappen wat iemand bedoelt, en de rekenmachine doet waar hij al vijftig jaar goed in is.", "A language model is bad at exact calculating: it predicts tokens, not sums. Give it a calculator as a tool. Then it sets up the sum and your app works it out without mistakes. That also goes for dates, for counting and for adding up a long list of amounts. The model is then good at what is hard to program, namely understanding what someone means, and the calculator does what it has been good at for fifty years."],
      bouwer: ["Hetzelfde geldt voor datums, actuele prijzen en alles wat in een database staat. Laat het model kiezen wat er moet gebeuren, en laat gewone code het precieze werk doen.", "The same goes for dates, current prices and everything in a database. Let the model choose what needs to happen, and let ordinary code do the precise work."],
      maker: ["Een sterk hulpmiddel is een plek waar het model zelf een klein programma mag draaien, afgeschermd van de rest. Zo kan het een tabel met duizend rijen doorrekenen in plaats van te gokken. Die plek moet streng afgeschermd zijn: geen internet, geen geheimen, een tijdslimiet.", "A strong tool is a place where the model may run a small program itself, shielded from the rest. That way it can work through a table with a thousand rows instead of guessing. That place must be strictly shielded: no internet, no secrets, a time limit."]
    },
    {
      kop: ["Fouten terugmelden", "Reporting errors back"],
      tekst: ["Soms gaat een hulpmiddel mis: de plaats bestaat niet of de dienst ligt plat. Stuur de foutmelding dan gewoon terug aan het model. Vaak probeert het zelf iets anders, of legt het uit wat er misging. Schrijf die melding wel in gewone taal: ‘plaats Utrech niet gevonden, bedoel je Utrecht?’ helpt meer dan ‘fout 404’. Vang ook op dat het eindeloos opnieuw probeert: na drie keer hoort het te stoppen en jou iets te vragen.", "Sometimes a tool fails: the place does not exist or the service is down. Then just send the error message back to the model. Often it tries something else itself, or explains what went wrong. Do write that message in plain language: ‘place Utrech not found, do you mean Utrecht?’ helps more than ‘error 404’. Also make sure it does not try forever: after three times it should stop and ask you something."],
      bouwer: ["Een duidelijke foutmelding helpt het model meer dan een foutcode. Schrijf dus: plaats onbekend, bedoel je misschien Utrecht?", "A clear error message helps the model more than an error code. So write: place unknown, did you perhaps mean Utrecht?"],
      maker: ["Controleer de gegevens van het model altijd zelf voordat je iets uitvoert: het juiste type, binnen de grenzen, en mag deze gebruiker dit wel. Een model kan een veld verzinnen of een getal te groot maken, en jouw code is de laatste die het tegen kan houden.", "Always check the model’s data yourself before you carry anything out: the right type, within the limits, and is this user allowed to do this. A model can make up a field or make a number too big, and your code is the last thing that can stop it."]
    },
    {
      kop: ["Een standaard stekker", "A standard plug"],
      tekst: ["Elke app die zelf weer, agenda en mail aan een model koppelt, doet hetzelfde werk opnieuw. Daarom bestaat er een standaard stekker: een vaste manier waarop een programma hulpmiddelen aanbiedt aan elk model dat die stekker snapt. De bekendste heet MCP. Zo hoeft een agenda zijn stekker maar één keer te maken, en past hij daarna op allerlei assistenten. Laat alleen iets toe dat je vertrouwt, want zo’n stekker geeft echt toegang.", "Every app that connects weather, calendar and mail to a model itself does the same work again. That is why there is a standard plug: a fixed way in which a program offers tools to any model that understands that plug. The best known is called MCP. That way a calendar only has to make its plug once, and then it fits all sorts of assistants. Only allow something you trust, because such a plug gives real access."],
      bouwer: ["Zo’n koppeling schrijf je één keer, voor bijvoorbeeld je eigen notities, en daarna kan elke assistent die de standaard spreekt ermee werken.", "You write such a connection once, for example for your own notes, and after that every assistant that speaks the standard can work with it."],
      maker: ["De bekendste standaard is het Model Context Protocol uit 2024. Een server biedt hulpmiddelen, gegevens en vaste opdrachten aan; de assistent ontdekt ze zelf. Omdat een server ook tekst van buiten kan doorgeven, gelden dezelfde voorzorgen als bij opzoeken.", "The best-known standard is the Model Context Protocol from 2024. A server offers tools, data and fixed prompts; the assistant discovers them itself. Because a server can also pass on outside text, the same precautions apply as with looking things up."]
    },
    {
      kop: ["Hoe je een hulpmiddel beschrijft", "How you describe a tool"],
      tekst: ["Het model ziet een hulpmiddel alleen als tekst. Je geeft het een naam, zoals weer_opvragen, een zin over wat het doet, en een lijstje met wat het nodig heeft: een plaats als tekst en een dag als datum. Het model vult dat lijstje in. Hoe duidelijker de beschrijving, hoe vaker het model het juiste hulpmiddel kiest en het goed invult. Een voorbeeld erbij helpt ook.", "The model only sees a tool as text. You give it a name, such as get_weather, a sentence about what it does, and a short list of what it needs: a place as text and a day as a date. The model fills in that list. The clearer the description, the more often the model picks the right tool and fills it in correctly. Adding an example helps too."],
      bouwer: ["Een hulpmiddel heeft een naam, een beschrijving en een schema voor de invoer: welke velden, van welk soort, en welke verplicht zijn. Het model geeft als antwoord een ingevuld schema terug. De app controleert dat voordat hij iets uitvoert.", "A tool has a name, a description and a schema for the input: which fields, of which kind, and which are required. The model gives back a filled-in schema as its answer. The app checks that before running anything."],
      maker: ["Tooldefinities bestaan uit naam, beschrijving en een JSON Schema voor de parameters. Het model genereert een tool call met argumenten in JSON; met constrained decoding kan de aanbieder garanderen dat die aan het schema voldoen. Beschrijvingen zijn in feite prompts en verdienen evenveel zorg.", "Tool definitions consist of a name, a description and a JSON Schema for the parameters. The model generates a tool call with arguments in JSON; with constrained decoding the provider can guarantee that they match the schema. Descriptions are in effect prompts and deserve just as much care."]
    }
  ],
  proef: {
    w: "praktijkGereedschap",
    kop: ["Hoe het weer erbij komt", "How the weather gets in"],
    tekst: ["Zet de stappen op volgorde, van jouw vraag tot het antwoord.", "Put the steps in order, from your question to the answer."],
    opdracht: ["Zet alle vijf op hun plek.", "Put all five in place."]
  },
  vragen: [
    {
      q: ["Wie roept de weerdienst echt aan?", "Who really calls the weather service?"],
      opts: [
        ["Jouw app, na een verzoek van het model", "Your app, after a request from the model"],
        ["Het taalmodel zelf, via zijn eigen internetverbinding", "The language model itself, via its own internet connection"],
        ["De gebruiker, die het weer zelf opzoekt en terugtypt", "The user, who looks up the weather and types it back"],
        ["Niemand: het model kent het weer van morgen al", "Nobody: the model already knows tomorrow’s weather"]
      ],
      a: 0,
      why: ["Het model vraagt; de app beslist en doet.", "The model asks; the app decides and does."]
    },
    {
      q: ["Waarom geef je een taalmodel een rekenmachine als hulpmiddel?", "Why do you give a language model a calculator as a tool?"],
      opts: [
        ["Het voorspelt woordstukjes en rekent daardoor slecht precies", "It predicts tokens and so is bad at exact calculating"],
        ["Een rekenmachine maakt het model sneller in het schrijven", "A calculator makes the model faster at writing"],
        ["Zonder rekenmachine mag het model geen getallen noemen", "Without a calculator the model may not mention numbers"],
        ["De rekenmachine bewaart het gesprek voor later", "The calculator keeps the conversation for later"]
      ],
      a: 0,
      why: ["Gewone code rekent foutloos.", "Ordinary code calculates without mistakes."]
    },
    {
      q: ["Wat doe je met de gegevens die het model in een verzoek zet?", "What do you do with the data the model puts in a request?"],
      opts: [
        ["Zelf nakijken voordat je iets uitvoert", "Check it yourself before carrying anything out"],
        ["Altijd meteen uitvoeren, het model weet het beter", "Always carry it out straight away, the model knows better"],
        ["Weggooien en de gebruiker alles laten intypen", "Throw it away and let the user type everything in"],
        ["Naar een ander model sturen voor een tweede mening", "Send it to another model for a second opinion"]
      ],
      a: 0,
      why: ["Jouw code is de laatste die een fout kan tegenhouden.", "Your code is the last thing that can stop a mistake."]
    }
  ],
  kern: [
    ["Het model vraagt om een hulpmiddel; jouw app voert het uit en geeft de uitkomst terug.", "The model asks for a tool; your app carries it out and gives the result back."],
    ["Laat precies werk, zoals rekenen en datums, aan gewone code over.", "Leave precise work, like calculating and dates, to ordinary code."],
    ["Kijk de gegevens van het model altijd na voordat je iets uitvoert.", "Always check the model’s data before you carry anything out."]
  ]
});
