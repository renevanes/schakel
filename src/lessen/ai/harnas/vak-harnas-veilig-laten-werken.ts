import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-harnas-veilig-laten-werken",
  titel: ["Veilig laten werken", "Letting it work safely"],
  doel: ["Ontdek hoe een harnas voorkomt dat een vergissing van een agent echte schade doet.", "Discover how a harness prevents a mistake by an agent from doing real damage."],
  leer: ["Een agent die zelf opdrachten uitvoert, kan zich vergissen of om de tuin worden geleid. Daarom werkt hij in een zandbak, met regels voor wat zonder vragen mag. Haken controleren elke stap met gewone code, en met herstelpunten en versiebeheer kun je alles terugdraaien. Wat niet terug kan, keurt een mens goed.", "An agent that runs commands itself can make mistakes or be fooled. That is why it works in a sandbox, with rules for what is allowed without asking. Hooks check every step with ordinary code, and with restore points and version control you can roll everything back. What cannot be undone, a person approves."],
  kaarten: [
    {
      kop: ["Een eigen zandbak", "A sandbox of its own"],
      tekst: ["Een programmeeragent voert opdrachten uit op een computer. Doet hij dat op jouw laptop, dan kan een vergissing je bestanden raken. Daarom draait hij vaak in een zandbak: een afgeschermde ruimte met alleen het project, waar een fout niets daarbuiten kan beschadigen. Gaat het mis, dan gooi je de hele zandbak weg en begin je met een schone. Je foto’s en je mail hebben er nooit in gezeten.", "A programming agent runs commands on a computer. If it does that on your laptop, a mistake can hit your files. That is why it often runs in a sandbox: a shielded space with only the project, where a mistake cannot damage anything outside. If it goes wrong, you throw away the whole sandbox and start with a clean one. Your photos and your email were never in it."],
      bouwer: ["Zo’n zandbak is vaak een afgeschermde container of een virtuele machine. De agent ziet alleen de projectmap, en internet staat dicht of mag alleen naar een paar adressen.", "Such a sandbox is often a shielded container or a virtual machine. The agent only sees the project folder, and the internet is closed or only allowed to a few addresses."],
      maker: ["Afscherming gaat langs twee lijnen: bestanden (alleen schrijven in de werkmap) en netwerk (alleen naar toegestane adressen, via een tussenstation dat meekijkt). Allebei zijn nodig. Zonder netwerkgrens kan een agent met promptinjectie gegevens wegsturen, zonder bestandsgrens kan hij buiten de zandbak schrijven.", "Shielding goes along two lines: files (only writing in the working folder) and network (only to allowed addresses, through a relay that watches). Both are needed. Without a network boundary an agent with prompt injection can send data away, without a file boundary it can write outside the sandbox."]
    },
    {
      kop: ["Regels voor toestemming", "Rules for permission"],
      tekst: ["In de meeste harnassen stel je in wat zonder vragen mag, wat eerst gevraagd moet worden en wat nooit mag. Bestanden lezen mag en tests draaien mag, maar iets naar internet sturen of iets verwijderen vraagt eerst. Vraagt hij te vaak, dan tikt iedereen vanzelf op ja zonder te lezen. Zet daarom de veilige dingen vast op ‘mag altijd’, zodat de vragen die overblijven echt je aandacht krijgen.", "In most harnesses you set what is allowed without asking, what must be asked first and what is never allowed. Reading files is allowed and running tests is allowed, but sending something to the internet or deleting something asks first. If it asks too often, everyone taps yes without reading. So set the safe things to ‘always allowed’, and the questions that remain really get your attention."],
      bouwer: ["Elke vraag om toestemming kost aandacht. Vraagt een agent alles, dan klik je op den duur zonder te lezen op ja. Goede regels laten veilige dingen vrij, zodat de vragen die overblijven ertoe doen.", "Every request for permission costs attention. If an agent asks about everything, in the end you click yes without reading. Good rules leave safe things free, so the questions that remain matter."],
      maker: ["Regels gaan per hulpmiddel en vaak per patroon, zoals ‘de tests draaien mag altijd’ of ‘schrijven mag alleen in deze map’. Sommige harnassen laten een tweede model elke actie beoordelen: veilige acties gaan door, twijfelachtige gaan naar de gebruiker.", "Rules go per tool and often per pattern, like ‘running the tests is always allowed’ or ‘writing is only allowed in this folder’. Some harnesses let a second model judge every action: safe actions go ahead, doubtful ones go to the user."]
    },
    {
      kop: ["Een controle bij elke stap", "A check at every step"],
      tekst: ["Een harnas kan bij elke stap eigen controles draaien, vlak voor de stap of meteen erna. Na elke wijziging kan het de code netjes maken, of een opdracht tegenhouden waar een wachtwoord in staat. Zulke controles zijn gewone regels code, geen AI. Ze worden dus nooit moe en laten zich niet ompraten, ook niet door een slimme tekst op een website. Wat echt nooit mag, hoort daarom hier en niet in een verzoek.", "A harness can run its own checks at every step, just before the step or right after it. After every change it can tidy up the code, or stop a command that contains a password. Such checks are ordinary lines of code, not AI. So they never get tired and cannot be talked round, not even by a clever text on a website. What must really never happen therefore belongs here and not in a request."],
      bouwer: ["Zulke controles heten haken (hooks): kleine stukjes code die je aan een moment ophangt. Anders dan een instructie in tekst worden ze altijd uitgevoerd. Wat echt nooit mag, zet je dus in een haak, niet in een verzoek aan het model.", "Such checks are called hooks: small pieces of code you hang on a moment. Unlike an instruction in text they are always carried out. So what is really never allowed, you put in a hook, not in a request to the model."],
      maker: ["Een haak vóór een hulpmiddel kan de aanroep weigeren met een reden die het model leest. Een haak erna kan de uitkomst aanvullen. Typische haken draaien een opmaakprogramma, blokkeren schrijven in geheime bestanden, of draaien de tests voordat de agent mag zeggen dat hij klaar is.", "A hook before a tool can refuse the call with a reason the model reads. A hook after it can add to the result. Typical hooks run a formatting program, block writing in secret files, or run the tests before the agent may say it is done."]
    },
    {
      kop: ["Terug kunnen", "Being able to go back"],
      tekst: ["Ook met goede regels gaat er weleens iets mis. Daarom wil je terug kunnen. Een harnas maakt bij elke stap een herstelpunt, en werk in een project gaat via versiebeheer, zodat elke wijziging los terug te draaien is. Een verstuurde mail of een betaling krijg je zo niet terug. Voor zulke stappen is er maar één goede plek om te stoppen: ervoor. Voor al het andere mag je best wat losser zijn.", "Even with good rules something sometimes goes wrong. That is why you want to be able to go back. A harness makes a restore point at every step, and work in a project goes through version control, so every change can be rolled back separately. You cannot get back a sent email or a payment that way. For such steps there is only one good place to stop: before them. For everything else you can afford to be a bit more relaxed."],
      bouwer: ["Laat de agent werken in een aparte kopie of tak van het project, en laat een mens de wijzigingen bekijken voor ze in het echte project komen. Dan is een fout van de agent een voorstel dat je afwijst, geen schade.", "Let the agent work in a separate copy or branch of the project, and let a person look at the changes before they go into the real project. Then a mistake by the agent is a proposal you reject, not damage."],
      maker: ["Herstelpunten dekken alleen wat het harnas zelf beheert, zoals bestanden. Een verstuurde mail, een betaling of een wijziging in een echte database zijn niet terug te draaien. Juist die acties horen achter goedkeuring, en draaien bij voorkeur eerst in een testomgeving.", "Restore points only cover what the harness itself manages, like files. A sent email, a payment or a change in a real database cannot be rolled back. Exactly those actions belong behind approval, and preferably run in a test environment first."]
    },
    {
      kop: ["Een mens houdt de leiding", "A person stays in charge"],
      tekst: ["Hoe zelfstandig een agent mag werken, hangt af van wat er op het spel staat. Een stukje code in een zandbak mag hij alleen doen. Iets dat klanten raakt, geld kost of niet terug kan, keurt een mens goed. En een mens kan altijd op stop drukken. Geef vertrouwen dus in stapjes. Een nieuwe medewerker krijgt de sleutel van de kluis ook niet op de eerste dag, maar wel na een tijd goed werk.", "How independently an agent may work depends on what is at stake. It may write a piece of code in a sandbox on its own. Anything that affects customers, costs money or cannot be undone is approved by a person. And a person can always press stop. So give trust in small steps. A new employee does not get the key to the safe on the first day either, but does after a period of good work."],
      bouwer: ["Een goede werkwijze: de agent werkt zelf, maar levert het resultaat in als voorstel met uitleg. De mens kijkt na en beslist. Zo houd je de snelheid van de agent en het oordeel van de mens.", "A good way of working: the agent works by itself, but hands in the result as a proposal with explanation. The person checks and decides. That way you keep the speed of the agent and the judgement of the person."],
      maker: ["Men denkt in niveaus van zelfstandigheid, van alleen voorstellen tot volledig zelf doen. Kies per soort taak een niveau, op grond van hoe groot de mogelijke schade is en of die terug te draaien is. Meet met het logboek of de agent het vertrouwen waarmaakt voordat je hem meer laat doen.", "People think in levels of independence, from only proposing to doing everything alone. Choose a level per kind of task, based on how large the possible damage is and whether it can be rolled back. Measure with the log whether the agent lives up to the trust before you let it do more."]
    },
    {
      kop: ["Geheimen buiten bereik", "Secrets out of reach"],
      tekst: ["Een agent die met een dienst praat, heeft vaak een geheime sleutel nodig. Zet je die sleutel gewoon in de zandbak, dan kan een verborgen opdracht in een webpagina de agent overhalen om hem door te sturen. Veiliger is: de sleutel blijft buiten de zandbak. Een tussenstation zet hem pas bij het verzoek, op weg naar buiten. De agent ziet de sleutel zelf nooit.", "An agent that talks to a service often needs a secret key. If you simply put that key in the sandbox, a hidden instruction in a web page can talk the agent into sending it on. Safer is: the key stays outside the sandbox. An intermediate station adds it to the request only on its way out. The agent itself never sees the key."],
      bouwer: ["Het tussenstation laat alleen verzoeken naar toegestane adressen door en voegt daar de sleutel aan toe. Zelfs als de agent misleid wordt, kan hij de sleutel niet lekken, want hij heeft hem niet. Wat je niet weet, kun je niet verraden.", "The intermediate station only lets requests to allowed addresses through and adds the key to them. Even if the agent is misled, it cannot leak the key, because it does not have it. What you do not know, you cannot give away."],
      maker: ["Credential isolation: secrets blijven buiten de sandbox; een egress-proxy injecteert ze per bestemming en handhaaft een allowlist. Zo beperk je de schade van promptinjectie tot wat de agent mag doen, niet wat hij weet. Combineer met kortlevende, minimaal bevoegde tokens.", "Credential isolation: secrets stay outside the sandbox; an egress proxy injects them per destination and enforces an allowlist. That limits the damage of prompt injection to what the agent may do, not what it knows. Combine with short-lived, least-privilege tokens."]
    }
  ],
  proef: {
    w: "harnasVeilig",
    kop: ["Welke maatregel helpt?", "Which measure helps?"],
    tekst: ["Kies bij elke wens welke maatregel in het harnas ervoor zorgt.", "For each wish, choose which measure in the harness takes care of it."],
    opdracht: ["Koppel alle vijf goed.", "Match all five correctly."]
  },
  vragen: [
    {
      q: ["Waarom zet je iets dat echt nooit mag in een haak, en niet alleen in de instructie?", "Why do you put something that is really never allowed in a hook, and not only in the instruction?"],
      opts: [
        ["Een haak draait altijd; een instructie is een verzoek", "A hook is code that always runs; an instruction is a request"],
        ["Een haak is korter om te schrijven dan een instructie", "A hook is shorter to write than an instruction"],
        ["Het model kan instructies over verboden niet lezen", "The model cannot read instructions about prohibitions"],
        ["Een haak maakt de agent veel sneller en goedkoper", "A hook makes the agent much faster and cheaper"]
      ],
      a: 0,
      why: ["Een model volgt een instructie meestal, een haak altijd.", "A model usually follows an instruction, a hook always."]
    },
    {
      q: ["Wat kun je níet terugdraaien met een herstelpunt?", "What can you not roll back with a restore point?"],
      opts: [
        ["Een mail die al verstuurd is", "An email that has already been sent"],
        ["Een bestand dat de agent net veranderde", "A file the agent just changed"],
        ["Een nieuw bestand in de werkmap", "A new file in the working folder"],
        ["Een gewiste regel in de code", "A deleted line in the code"]
      ],
      a: 0,
      why: ["Herstelpunten dekken alleen wat het harnas zelf beheert.", "Restore points only cover what the harness itself manages."]
    },
    {
      q: ["Waarom vraagt een goede agent niet bij alles om toestemming?", "Why does a good agent not ask for permission for everything?"],
      opts: [
        ["Dan ga je zonder te lezen op ja klikken", "Then you start clicking yes without reading"],
        ["Omdat toestemming vragen geld kost bij de aanbieder", "Because asking permission costs money at the provider"],
        ["Omdat het model dat niet kan", "Because the model cannot do that"],
        ["Omdat vragen alleen mag in een zandbak", "Because asking is only allowed in a sandbox"]
      ],
      a: 0,
      why: ["Weinig, belangrijke vragen houden je aandacht scherp.", "Few, important questions keep your attention sharp."]
    }
  ],
  kern: [
    ["Een zandbak schermt bestanden en netwerk af.", "A sandbox shields files and network."],
    ["Wat echt nooit mag, zet je in een haak: code die altijd wordt uitgevoerd.", "What is really never allowed, you put in a hook: code that always runs."],
    ["Wat niet terug kan, keurt een mens eerst goed.", "What cannot be undone, a person approves first."]
  ]
});
