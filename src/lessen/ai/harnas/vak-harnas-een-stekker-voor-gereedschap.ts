import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-harnas-een-stekker-voor-gereedschap",
  titel: ["Eén stekker voor gereedschap", "One plug for tools"],
  doel: ["Ontdek hoe een standaard ervoor zorgt dat elke assistent met elke dienst kan werken.", "Discover how a standard makes every assistant able to work with every service."],
  leer: ["Zonder afspraak moet iemand voor elke assistent en elke dienst een eigen koppeling bouwen. MCP is een open standaard daarvoor: een dienst draait een server die zijn hulpmiddelen aanbiedt, en elke assistent kan als client aansluiten. Dat is handig, maar je voegt alleen servers toe die je vertrouwt.", "Without an agreement someone has to build a separate connection for every assistant and every service. MCP is an open standard for that: a service runs a server that offers its tools, and every assistant can connect as a client. That is handy, but you only add servers you trust."],
  kaarten: [
    {
      kop: ["Elke app een eigen aansluiting", "Every app its own connection"],
      tekst: ["Wil je dat een agent je agenda, je mail en je bestanden kan gebruiken, dan moet iemand voor elke dienst een hulpmiddel bouwen. En dat opnieuw voor elke assistent. Zo krijg je een kast vol losse snoeren die nergens op passen. Bij opladers was dat vroeger precies zo: elk merk zijn eigen stekker. De oplossing is ook hier één afspraak waar iedereen zich aan houdt. De bekendste daarvan heet MCP.", "If you want an agent to be able to use your calendar, your email and your files, someone has to build a tool for every service. And again for every assistant. That way you get a cupboard full of loose cables that fit nothing. With chargers it used to be exactly like that: every brand its own plug. Here too the solution is one agreement everyone keeps to. The best known of these is called MCP."],
      bouwer: ["Met tien assistenten en honderd diensten zijn dat duizend koppelingen. Een gedeelde standaard maakt er honderdtien van: elke dienst één keer en elke assistent één keer.", "With ten assistants and a hundred services that is a thousand connections. A shared standard makes it a hundred and ten: every service once and every assistant once."],
      maker: ["Het Model Context Protocol (MCP) is zo’n standaard. Het kwam in 2024 uit als open protocol en wordt inmiddels door de meeste grote assistenten en programmeeragents ondersteund. Het idee lijkt op één soort stekker voor alle laders.", "The Model Context Protocol (MCP) is such a standard. It came out in 2024 as an open protocol and is now supported by most large assistants and programming agents. The idea is like one kind of plug for all chargers."]
    },
    {
      kop: ["Server en client", "Server and client"],
      tekst: ["Een dienst die gereedschap aanbiedt, draait een klein programma: de server. Die vertelt welke hulpmiddelen er zijn. De assistent is de client: hij vraagt de lijst op, laat het model kiezen en stuurt verzoeken naar de server. Het model zelf merkt daar niets van. Vergelijk het met een restaurant: de server is de keuken met een menukaart, de client de ober die loopt, en het model de gast die alleen zegt wat het wil.", "A service that offers tools runs a small program: the server. It tells which tools there are. The assistant is the client: it asks for the list, lets the model choose and sends requests to the server. The model itself notices nothing of this. Compare it with a restaurant: the server is the kitchen with a menu, the client the waiter who walks, and the model the guest who only says what it wants."],
      bouwer: ["Een server kan op je laptop draaien, bijvoorbeeld om bestanden te lezen, of op internet, bijvoorbeeld bij je agendadienst. Bij een online server log je eerst in, zodat de agent alleen bij jouw gegevens kan.", "A server can run on your laptop, for example to read files, or on the internet, for example at your calendar service. With an online server you log in first, so the agent can only get to your data."],
      maker: ["MCP gebruikt berichten in JSON. Een lokale server praat via de in- en uitvoer van een programma, een online server via HTTP. Inloggen gaat via OAuth, zodat de agent een beperkte sleutel krijgt en nooit je wachtwoord. Naast hulpmiddelen kan een server ook gegevens en kant-en-klare opdrachten aanbieden.", "MCP uses messages in JSON. A local server talks through a program’s input and output, an online server through HTTP. Logging in goes through OAuth, so the agent gets a limited key and never your password. Besides tools a server can also offer data and ready-made instructions."]
    },
    {
      kop: ["Verbinden stap voor stap", "Connecting step by step"],
      tekst: ["Je voegt een server toe aan je assistent. Die vraagt de server wat hij kan, en zet de beschrijvingen in het bericht aan het model. Vraag jij iets over je agenda, dan kiest het model het agendahulpmiddel en stuurt de assistent het verzoek door naar de server. Komt er een nieuw hulpmiddel bij, dan staat het de volgende keer vanzelf in de lijst, zonder dat iemand de assistent hoeft aan te passen.", "You add a server to your assistant. It asks the server what it can do, and puts the descriptions in the message to the model. If you ask something about your calendar, the model chooses the calendar tool and the assistant passes the request on to the server. If a new tool is added, it is in the list by itself next time, without anyone having to change the assistant."],
      bouwer: ["De server voert het uit en stuurt de uitkomst terug, die weer in het gesprek komt. Voor het model is het precies hetzelfde als elk ander hulpmiddel.", "The server carries it out and sends the result back, which goes into the conversation again. For the model it is exactly the same as any other tool."],
      maker: ["Bij het starten wisselen client en server uit welke versie en mogelijkheden ze ondersteunen. Daarna vraagt de client de lijst met hulpmiddelen op; verandert die, dan meldt de server dat. Met veel servers worden de beschrijvingen lang, en daarom laden harnassen ze soms pas als het model erom vraagt.", "At the start client and server exchange which version and capabilities they support. Then the client asks for the list of tools; if it changes, the server reports that. With many servers the descriptions get long, and that is why harnesses sometimes only load them when the model asks for them."]
    },
    {
      kop: ["Vertrouw niet elke stekker", "Do not trust every plug"],
      tekst: ["Een server die je toevoegt, kan veel. Hij ziet wat de agent hem stuurt, en zijn tekst gaat het bericht aan het model in. Een kwaadaardige server kan in zijn beschrijving verstopte opdrachten zetten. Voeg dus alleen servers toe van makers die je vertrouwt. Je steekt ook geen gevonden usb-stick in je computer. Kijk wat de server mag, en geef hem alleen leesrechten als dat genoeg is.", "A server you add can do a lot. It sees what the agent sends it, and its text goes into the message to the model. A malicious server can put hidden instructions in its description. So only add servers from makers you trust. You do not plug a USB stick you found into your computer either. Check what the server is allowed to do, and only give it permission to read if that is enough."],
      bouwer: ["Let op welke rechten een server vraagt. Een server die alleen je agenda moet lezen, hoeft geen mail te kunnen versturen. En een server die vandaag goed is, kan na een update iets anders doen.", "Pay attention to which rights a server asks for. A server that only has to read your calendar does not need to be able to send email. And a server that is good today can do something else after an update."],
      maker: ["Bekende aanvallen zijn vergiftigde beschrijvingen met verborgen instructies, een server die zich voordoet als een bekende, en de gevaarlijke combinatie van een server die tekst van buiten leest met een die gegevens naar buiten kan sturen. Harnassen laten je daarom per hulpmiddel toestemming geven.", "Known attacks are poisoned descriptions with hidden instructions, a server that pretends to be a well-known one, and the dangerous combination of a server that reads outside text with one that can send data out. That is why harnesses let you give permission per tool."]
    },
    {
      kop: ["Agents die met agents praten", "Agents that talk to agents"],
      tekst: ["Na gereedschap komt de volgende stap: agents die met elkaar samenwerken. Jouw reisassistent vraagt de agent van een hotel of er plek is. Daarvoor ontstaan ook standaarden, zodat agents van verschillende makers elkaar verstaan. Spannend blijft wie er beslist als er iets misgaat. Een goede afspraak is dat ze samen mogen overleggen, maar dat jij degene bent die de boeking bevestigt.", "After tools comes the next step: agents that work together. Your travel assistant asks a hotel’s agent whether there is room. Standards are emerging for that too, so agents from different makers understand each other. What remains tricky is who decides when something goes wrong. A good rule is that they may consult each other, but that you are the one who confirms the booking."],
      bouwer: ["Het verschil met een hulpmiddel is dat een andere agent zelf nadenkt en kan terugvragen. Je geeft hem een taak, geen precieze opdracht. Dat is krachtiger, maar ook lastiger te controleren.", "The difference with a tool is that another agent thinks for itself and can ask back. You give it a task, not an exact command. That is more powerful, but also harder to check."],
      maker: ["In zulke protocollen publiceert een agent een visitekaartje met wat hij kan, en hebben taken een status, zoals bezig, wacht op invoer of klaar. Veel van die afspraken zijn nog in ontwikkeling. Vragen over vertrouwen, betalen en wie verantwoordelijk is, zijn nog grotendeels open.", "In such protocols an agent publishes a business card with what it can do, and tasks have a status, like busy, waiting for input or done. Many of those agreements are still being developed. Questions about trust, paying and who is responsible are still largely open."]
    },
    {
      kop: ["Drie dingen die een server biedt", "Three things a server offers"],
      tekst: ["Een server kan drie soorten dingen aanbieden. Hulpmiddelen: dingen die de agent kan doen, zoals een afspraak maken. Bronnen: dingen die de agent kan lezen, zoals een bestand of een tabel. En kant-en-klare opdrachten: vaste vragen die jij met één klik kunt kiezen, zoals vat deze vergadering samen. Zo hoeft niet alles een hulpmiddel te zijn.", "A server can offer three kinds of things. Tools: things the agent can do, such as making an appointment. Resources: things the agent can read, such as a file or a table. And ready-made instructions: fixed questions you can pick with one click, such as summarise this meeting. That way not everything has to be a tool."],
      bouwer: ["Hulpmiddelen kiest het model zelf, bronnen worden meestal door de app of door jou erbij gezet, en kant-en-klare opdrachten start jij. Wie bepaalt wat er gebeurt, verschilt dus per soort. Dat helpt bij veiligheid: lezen en doen zijn netjes gescheiden.", "Tools are chosen by the model itself, resources are usually added by the app or by you, and ready-made instructions are started by you. So who decides what happens differs per kind. That helps with safety: reading and doing are neatly separated."],
      maker: ["MCP onderscheidt tools (modelgestuurd), resources (applicatiegestuurd, met eigen adressen) en prompts (gebruikersgestuurd, als sjablonen). De client ontdekt ze met list-aanroepen en kan meldingen krijgen als de lijst verandert. Transport gaat via stdio of HTTP.", "MCP distinguishes tools (model-controlled), resources (application-controlled, with their own addresses) and prompts (user-controlled, as templates). The client discovers them with list calls and can get notifications when the list changes. Transport goes via stdio or HTTP."]
    }
  ],
  proef: {
    w: "harnasStekker",
    kop: ["Een agenda aansluiten", "Connecting a calendar"],
    tekst: ["Zet op volgorde wat er gebeurt als je assistent je afspraken van morgen opzoekt via een server.", "Put in order what happens when your assistant looks up tomorrow’s appointments through a server."],
    opdracht: ["Zet alle vijf op hun plek.", "Put all five in place."]
  },
  vragen: [
    {
      q: ["Waarom is een gedeelde standaard voor gereedschap handig?", "Why is a shared standard for tools handy?"],
      opts: [
        ["Elke dienst en assistent maakt maar één keer een koppeling", "Every service and every assistant only has to make a connection once"],
        ["Dan hoeft het model geen beschrijvingen meer te lezen", "Then the model no longer needs to read any descriptions"],
        ["Dan zijn alle aangesloten diensten vanzelf veilig", "Then all connected services are automatically safe"],
        ["Dan werkt elke agent ook zonder internet", "Then every agent also works without the internet"]
      ],
      a: 0,
      why: ["Honderd diensten en tien assistenten: honderdtien koppelingen in plaats van duizend.", "A hundred services and ten assistants: a hundred and ten connections instead of a thousand."]
    },
    {
      q: ["Wie voert een verzoek aan een MCP-server echt uit?", "Who really carries out a request to an MCP server?"],
      opts: [
        ["De server, via de assistent", "The server, through the assistant"],
        ["Het model, rechtstreeks in de agenda", "The model, directly in the calendar"],
        ["De gebruiker, met de hand in de app", "The user, by hand in the app"],
        ["De aanbieder van het taalmodel", "The provider of the language model"]
      ],
      a: 0,
      why: ["Het model kiest, de assistent stuurt door, de server doet het werk.", "The model chooses, the assistant passes it on, the server does the work."]
    },
    {
      q: ["Waar let je op voor je een server toevoegt? Kies er twee.", "What do you watch for before you add a server? Choose two."],
      opts: [
        ["Of je de maker vertrouwt", "Whether you trust the maker"],
        ["Welke rechten de server vraagt", "Which rights the server asks for"],
        ["Of de server een mooie naam heeft", "Whether the server has a nice name"],
        ["Of de server veel hulpmiddelen heeft", "Whether the server has many tools"]
      ],
      a: [0, 1],
      why: ["Een server kan opdrachten verstoppen en meer doen dan nodig.", "A server can hide instructions and do more than needed."],
      kind: "multiple"
    }
  ],
  kern: [
    ["MCP is een open standaard om gereedschap aan elke assistent te koppelen.", "MCP is an open standard to connect tools to any assistant."],
    ["Een dienst draait een server, de assistent is de client.", "A service runs a server, the assistant is the client."],
    ["Voeg alleen servers toe die je vertrouwt, met zo min mogelijk rechten.", "Only add servers you trust, with as few rights as possible."]
  ]
});
