import { les } from '../../les.ts';

export default les({
  slug: "ai-wat-er-om-een-assistent-heen-zit",
  titel: ["Wat er om een AI-assistent heen zit", "What sits around an AI assistant"],
  doel: ["Ontdek welke software een taalmodel nodig heeft om als assistent echt iets voor je te doen.", "Discover which software a language model needs to really do something for you as an assistant."],
  leer: ["Een AI-assistent is een taalmodel met software eromheen: het harnas. Het model bedenkt wat er moet gebeuren. Het harnas voert het uit, legt afspraken en herinneringen klaar, ruimt op als het gesprek te lang wordt, sluit gereedschap aan en bewaakt wat wel en niet mag.", "An AI assistant is a language model with software around it: the harness. The model works out what needs to happen. The harness carries it out, lays out agreements and memories, tidies up when the conversation gets too long, connects tools and guards what is and is not allowed."],
  kaarten: [
    {
      kop: ["Een model in een harnas", "A model in a harness"],
      tekst: ["Een AI-assistent bestaat uit twee delen. Het taalmodel bedenkt wat er moet gebeuren. Daaromheen zit software die het echte werk regelt: hulpmiddelen aanroepen, bijhouden wat er gebeurd is en bewaken wat mag. Die software heet het harnas, zoals het tuig om een paard. Een sterk paard zonder tuig trekt geen kar. Zo kan het ook dat twee apps met precies hetzelfde model erin toch heel verschillend werken.", "An AI assistant consists of two parts. The language model works out what needs to happen. Around it sits software that handles the real work: calling tools, keeping track of what happened and guarding what is allowed. That software is called the harness, like the gear around a horse. A strong horse without a harness pulls no cart. That is also how two apps with exactly the same model inside can still work very differently."],
      bouwer: ["Het model kiest de stappen, het harnas voert ze uit. Hetzelfde model werkt in een goed harnas veel beter dan in een slecht, omdat het daar betere hulpmiddelen en duidelijkere informatie krijgt.", "The model chooses the steps, the harness carries them out. The same model works much better in a good harness than in a bad one, because it gets better tools and clearer information there."],
      maker: ["Het harnas draait de lus van de agent, beheert het contextvenster, biedt hulpmiddelen aan, bewaakt de toestemming en houdt een logboek bij van elke stap, met de tijd en het aantal tokens.", "The harness runs the agent loop, manages the context window, offers tools, guards permission and keeps a log of every step, with the time and the number of tokens."]
    },
    {
      kop: ["Afspraken op papier", "Agreements on paper"],
      tekst: ["Een assistent onthoudt zelf niets tussen twee gesprekken. Daarom geef je hem afspraken in een gewoon tekstbestand, zoals ‘schrijf kort’ of ‘vraag altijd eerst voordat je iets verstuurt’. Het harnas legt dat briefje bij elk nieuw gesprek opnieuw neer. Houd het briefje kort, want het gaat elke keer mee. Zet er vooral in wat hij niet kan raden: hoe jij je bestanden noemt, wie wie is, en wat er de vorige keer misging.", "An assistant remembers nothing itself between two conversations. That is why you give it agreements in an ordinary text file, like ‘write briefly’ or ‘always ask before you send something’. The harness lays that note down again at every new conversation. Keep the note short, because it goes along every time. Above all, put in what the assistant cannot guess: how you name your files, who is who, and what went wrong last time."],
      bouwer: ["Dat heet een instructiebestand. Ook wat de assistent over jou onthoudt, is tekst die het harnas bewaart en later terugzet. Het is geen leren in het model zelf, en je kunt het meestal bekijken en wissen.", "That is called an instruction file. What the assistant remembers about you is also text the harness stores and puts back later. It is not learning in the model itself, and you can usually view and erase it."],
      maker: ["Geheugen werkt als opzoeken in eigen notities. Vaardigheden, pakketjes met uitleg voor een bepaalde klus, laden pas als ze nodig zijn, zodat het contextvenster niet volloopt met uitleg die er nu niet toe doet.", "Memory works like looking things up in your own notes. Skills, packages of explanation for a certain job, only load when they are needed, so the context window does not fill up with explanation that does not matter now."]
    },
    {
      kop: ["Een tafel die vol raakt", "A table that fills up"],
      tekst: ["Alles waar de assistent mee werkt, moet op zijn tafel liggen: je vraag, wat hij opzocht en wat hij al deed. Die tafel is groot, maar raakt bij een lange klus vol. Dan ruimt het harnas op: het vat samen wat er gebeurd is en legt alleen dat terug. Bij dat samenvatten valt er altijd iets af. Is een detail echt belangrijk, laat het dan opschrijven in een bestand, dan kan hij het later weer pakken. Een nieuwe klus begin je het best met een lege tafel.", "Everything the assistant works with has to be on its table: your question, what it looked up and what it already did. That table is large, but fills up on a long job. Then the harness tidies up: it summarises what happened and puts only that back. Something always drops off in that summarising. If a detail really matters, have it written down in a file, so that it can be picked up again later. A new job is best started with an empty table."],
      bouwer: ["Die tafel is het contextvenster. Een te volle tafel maakt de assistent slordiger, ook voordat hij helemaal vol is. Aantekeningen in een bestand helpen hem de draad vast te houden.", "That table is the context window. A table that is too full makes the assistant sloppier, even before it is completely full. Notes in a file help it keep hold of the thread."],
      maker: ["Bij samenvatten komt een korte samenvatting in de plaats van de hele geschiedenis. Oude uitkomsten van hulpmiddelen worden vaak eerst weggegooid, omdat de assistent ze opnieuw kan opvragen. Wat de samenvatting weglaat, is wel echt weg.", "When summarising, a short summary takes the place of the whole history. Old tool results are often thrown away first, because the assistant can ask for them again. What the summary leaves out is really gone, though."]
    },
    {
      kop: ["Eén stekker voor alles", "One plug for everything"],
      tekst: ["Wil je dat je assistent bij je agenda, je mail of je bestanden kan, dan heeft hij daar een verbinding mee nodig. Met de afspraak MCP biedt een dienst zijn hulpmiddelen één keer aan, zodat elke assistent erop kan aansluiten, net als één soort stekker voor alle laders. Elke stekker is ook een deur. Sluit dus alleen aan wat hij voor de klus nodig heeft, en haal er weer uit wat je niet meer gebruikt.", "If you want your assistant to get to your calendar, your email or your files, it needs a connection to them. With the agreement MCP a service offers its tools once, so that every assistant can connect to it, just like one kind of plug for all chargers. Every plug is also a door. So only connect what is needed for the job, and take out again what you no longer use."],
      bouwer: ["De dienst draait een server, de assistent is de client. Voeg alleen verbindingen toe van makers die je vertrouwt, want hun tekst komt bij de assistent binnen en kan hem iets laten doen.", "The service runs a server, the assistant is the client. Only add connections from makers you trust, because their text comes into the assistant and can make it do something."],
      maker: ["MCP gebruikt berichten in JSON, op je eigen toestel of via HTTP, met OAuth om in te loggen. Een kwaadaardige server kan verstopte opdrachten in de beschrijving van zijn hulpmiddelen zetten.", "MCP uses messages in JSON, on your own device or through HTTP, with OAuth to log in. A malicious server can put hidden instructions in the description of its tools."]
    },
    {
      kop: ["Grenzen die altijd gelden", "Limits that always apply"],
      tekst: ["Een goede assistent werkt in een afgeschermde ruimte, zodat een vergissing niets kapotmaakt. Lezen mag hij zelf, maar iets versturen, betalen of wissen vraagt hij eerst aan jou. En wat echt nooit mag, regelt het harnas met vaste controles, niet met een verzoek. Een verzoek kan een model vergeten of verkeerd begrijpen; een slot op de deur niet. Je zet een hond ook achter een hek, ook al luistert hij meestal goed.", "A good assistant works in a shielded space, so a mistake breaks nothing. Reading it may do itself, but sending, paying or erasing something it asks you first. And what is really never allowed, the harness handles with fixed checks, not with a request. A model can forget or misunderstand a request; a lock on the door cannot. You also put a dog behind a fence, even if it usually obeys."],
      bouwer: ["De afgeschermde ruimte is een zandbak. Vaste controles bij elke stap heten haken: gewone code die altijd draait, anders dan een instructie die het model meestal, maar niet altijd volgt.", "The shielded space is a sandbox. Fixed checks at every step are called hooks: ordinary code that always runs, unlike an instruction that the model usually, but not always, follows."],
      maker: ["Een veilig harnas combineert een zandbak voor bestanden en netwerk, toestemmingsregels per hulpmiddel, haken en herstelpunten. Wat niet terug kan, keurt een mens goed.", "A safe harness combines a sandbox for files and network, permission rules per tool, hooks and restore points. What cannot be undone, a person approves."]
    },
    {
      kop: ["Een klus van begin tot eind", "A job from start to finish"],
      tekst: ["Je vraagt: vat mijn mails van vandaag samen. Het harnas legt eerst je afspraken neer, zoals schrijf kort. Het model vraagt om het hulpmiddel mails lezen. Het harnas kijkt: lezen mag. Het haalt de mails op en legt ze op tafel. Het model schrijft de samenvatting. Wil het daarna een antwoord versturen, dan stopt het harnas en vraagt het jou eerst.", "You ask: summarise my emails from today. The harness first lays down your agreements, such as write briefly. The model asks for the tool read emails. The harness checks: reading is allowed. It fetches the emails and puts them on the table. The model writes the summary. If it then wants to send a reply, the harness stops and asks you first."],
      bouwer: ["Het model doet alleen verzoeken. Het harnas controleert elk verzoek tegen de regels, voert het uit en zet het resultaat terug in het gesprek. Bij versturen staat de regel op vragen, dus wacht het harnas op jouw ja.", "The model only makes requests. The harness checks each request against the rules, carries it out and puts the result back into the conversation. For sending, the rule says ask, so the harness waits for your yes."],
      maker: ["Een tool call is gestructureerde uitvoer van het model met een naam en argumenten. Het harnas valideert die tegen een toestemmingsbeleid (toestaan, vragen, weigeren), voert de tool uit en voegt het resultaat als bericht toe. Zo blijft de besturing buiten het model.", "A tool call is structured output from the model with a name and arguments. The harness validates it against a permission policy (allow, ask, deny), runs the tool and adds the result as a message. That keeps control outside the model."]
    },
    {
      kop: ["Handleidingen op de plank", "Manuals on the shelf"],
      tekst: ["Een assistent kan veel soorten klussen: een tabel maken, een brief opmaken, een website testen. Voor elke klus zou hij een lange handleiding kunnen krijgen. Maar die passen nooit allemaal op tafel. Daarom staan ze op een plank, met op de rug alleen een korte titel. Pas als de klus erom vraagt, pakt het harnas de handleiding erbij. Zo blijft er ruimte over.", "An assistant can do many kinds of jobs: make a table, lay out a letter, test a website. For each job it could get a long manual. But they never all fit on the table. That is why they stand on a shelf, with only a short title on the spine. Only when the job calls for it does the harness take the manual down. That way room is left over."],
      bouwer: ["De korte titels liggen altijd op tafel, de hele handleiding alleen als het nodig is. Zo blijft er ruimte voor je vraag en het werk. Je kunt zelf ook zo’n handleiding schrijven voor een klus die je vaak laat doen.", "The short titles are always on the table, the whole manual only when needed. That leaves room for your question and the work. You can also write such a manual yourself for a job you often have done."],
      maker: ["Dit heet progressive disclosure: alleen een naam en beschrijving staan steeds in de context, de volledige instructies en scripts worden pas geladen bij gebruik. Zulke pakketjes heten vaak skills. Het spaart contextruimte en houdt het model gericht.", "This is called progressive disclosure: only a name and description are always in the context, the full instructions and scripts are loaded only when used. Such packages are often called skills. It saves context space and keeps the model focused."]
    }
  ],
  proef: {
    w: "kernHarnas",
    kop: ["Model of harnas?", "Model or harness?"],
    tekst: ["Een assistent zet je treinreis in je agenda. Kies bij elke taak of het model of het harnas hem doet.", "An assistant puts your train journey in your calendar. For each task, choose whether the model or the harness does it."],
    opdracht: ["Koppel alle vijf goed.", "Match all five correctly."]
  },
  vragen: [
    {
      q: ["Wat doet het harnas van een AI-assistent?", "What does the harness of an AI assistant do?"],
      opts: [
        ["Het voert de stappen uit en bewaakt wat mag", "It carries out the steps and guards what is allowed"],
        ["Het bedenkt zelf welke woorden er komen", "It works out by itself which words come next"],
        ["Het traint het taalmodel elke nacht opnieuw", "It trains the language model again every night"],
        ["Het houdt de assistent warm in de winter", "It keeps the assistant warm in winter"]
      ],
      a: 0,
      why: ["Het model kiest, het harnas doet en bewaakt.", "The model chooses, the harness acts and guards."]
    },
    {
      q: ["Hoe weet een assistent in een nieuw gesprek dat jij korte antwoorden wilt?", "How does an assistant know in a new conversation that you want short answers?"],
      opts: [
        ["Het harnas zet die afspraak weer in het gesprek", "The harness puts the agreement back in the chat"],
        ["Het model heeft het in zijn gewichten onthouden", "The model has remembered it in its weights"],
        ["Het raadt het aan de tijd van de dag", "It guesses it from the time of day"],
        ["Het vraagt het aan andere gebruikers", "It asks other users who know you"]
      ],
      a: 0,
      why: ["Afspraken en herinneringen zijn tekst die het harnas terugzet.", "Agreements and memories are text the harness puts back."]
    },
    {
      q: ["Waarom regel je wat echt nooit mag met een vaste controle en niet met een verzoek?", "Why do you handle what is really never allowed with a fixed check and not with a request?"],
      opts: [
        ["Een controle draait altijd, een verzoek meestal", "A check always runs, a request only usually"],
        ["Een verzoek is duurder om op te schrijven", "A request is more expensive to write down"],
        ["Het model kan geen verzoeken lezen", "The model cannot read requests"],
        ["Vaste controles maken de assistent vrolijker", "Fixed checks make the assistant cheerful"]
      ],
      a: 0,
      why: ["Een haak is code, geen vraag.", "A hook is code, not a question."]
    }
  ],
  kern: [
    ["Een assistent is een taalmodel in een harnas van gewone software.", "An assistant is a language model in a harness of ordinary software."],
    ["Afspraken in een tekstbestand en een tafel die vol raakt, regelt het harnas.", "Agreements in a text file and a table that fills up are handled by the harness."],
    ["Met MCP sluit je diensten aan, en versturen of wissen vraagt jouw ja.", "With MCP you connect services, and sending or deleting asks for your yes."]
  ]
});
