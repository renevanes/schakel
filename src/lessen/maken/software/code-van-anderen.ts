import { les } from '../../les.ts';

export default les({
  slug: "prog-code-van-anderen",
  titel: ["Bouwen op code van anderen", "Building on code from others"],
  doel: ["Ontdek waarom bijna elke app en website op open-source bibliotheken draait, en hoe je die veilig houdt.", "Discover why almost every app and website runs on open-source libraries, and how to keep them safe."],
  leer: ["Software bouwt voort op bestaande bibliotheken van anderen; dat scheelt enorm veel werk, maar vraagt om overzicht en snelle updates.", "Software builds on existing libraries made by others; that saves huge effort, yet calls for oversight and timely updates."],
  kaarten: [
    {
      kop: ["Niemand begint helemaal opnieuw", "Nobody starts completely from scratch"],
      tekst: ["Als iemand een webwinkel of een app bouwt, schrijft hij niet zelf de code om plaatjes te openen, datums uit te rekenen of berichten te versleutelen. Daarvoor gebruikt hij kant-en-klare bouwstenen die anderen al maakten en testten: een bibliotheek. Vaak bestaat een moderne app voor het grootste deel uit zulke gedeelde bouwstenen. Net als bij een huis: de aannemer bakt ook niet zelf de stenen.", "When someone builds a web shop or an app, they do not write the code to open pictures, calculate dates or encrypt messages from scratch. Instead they use ready-made building blocks that others already wrote and tested: a library. Often most of a modern app consists of such shared building blocks. Just like with a house: the builder does not bake the bricks either."],
      bouwer: ["Veel van die bouwstenen zijn open source: iedereen mag de broncode lezen, gebruiken en verbeteren volgens een licentie. Een pakketbeheerder haalt die bibliotheken met één commando binnen.", "Many of those building blocks are open source: anyone may read, use and improve the source code under a licence. A package manager fetches those libraries with a single command."],
      maker: ["Een bibliotheek gebruikt vaak weer andere bibliotheken, waardoor een hele boom van afhankelijkheden ontstaat. Zo rust een kleine webdienst al snel op tientallen of honderden pakketten van verschillende makers.", "A library often uses other libraries in turn, creating a whole tree of dependencies. A small web service can therefore quickly rest on dozens or hundreds of packages from different makers."]
    },
    {
      kop: ["Waarom delen zo sterk is", "Why sharing is so strong"],
      tekst: ["Gedeelde code heeft grote voordelen. Een klein team kan iets bouwen dat anders jaren zou kosten. Omdat duizenden programmeurs dezelfde open bouwsteen gebruiken en kunnen meelezen, worden fouten vaak sneller gevonden en opgelost dan in gesloten code waar niemand naar kijkt. Vaak zijn het vrijwilligers die zo’n bouwsteen in hun vrije tijd bijhouden. Een bedankje of een duidelijke foutmelding helpt hen echt.", "Shared code has big advantages. A small team can build something that would otherwise take years. Because thousands of programmers use the same open building block and can read along, mistakes are often found and fixed faster than in closed code nobody inspects. Often it is volunteers who maintain such a building block in their spare time. A thank you or a clear bug report really helps them."],
      bouwer: ["Standaardtaken zoals versleuteling of het lezen van bestanden zijn berucht lastig om zelf foutloos te schrijven. Door een bekende, veel geteste bibliotheek te gebruiken, voorkom je veel beginnersfouten.", "Standard tasks such as encryption or reading files are notoriously hard to write without mistakes. By using a well-known, heavily tested library, you avoid many common bugs."],
      maker: ["Vrije en open-source software vormt de stille onderlaag van het hele internet: van besturingssystemen op servers tot browsers en wetenschappelijke hulpmiddelen. Organisaties dragen soms zelf verbeteringen terug aan de projecten waar ze op leunen.", "Free and open-source software forms the quiet foundation of the entire internet: from server operating systems to browsers and scientific tools. Organisations sometimes contribute fixes back to the projects they rely on."]
    },
    {
      kop: ["Eén lek, miljoenen websites", "One hole, millions of websites"],
      tekst: ["Er is ook een keerzijde. Zit er een fout in één kleine bibliotheek die miljoenen apps gebruiken, dan zijn al die apps tegelijk kwetsbaar. En soms probeert een aanvaller een vals pakketje met bijna dezelfde naam ertussen te smokkelen, in de hoop dat iemand een tikfout maakt. Het is als een fout in één soort remblokje dat in elke auto zit: de fabriek moet dan overal tegelijk aan de slag.", "There is a flip side too. If a mistake sits in one small library used by millions of apps, all those apps are vulnerable at the same time. And sometimes an attacker tries to sneak in a fake package with almost the same name, hoping someone makes a typo. It is like a fault in one kind of brake pad that is in every car: work is then needed everywhere at once."],
      bouwer: ["Zulke fouten in gebruikte bouwstenen heten problemen in de softwareketen. Bekende voorbeelden, zoals een lek in een kleine log-bibliotheek, dwongen in één week bedrijven over de hele wereld om hun servers bij te werken.", "Such flaws in used building blocks are called supply-chain issues. Famous examples, such as a hole in a small logging library, forced companies worldwide to update their servers in a single week."],
      maker: ["Soms wordt een kleine maar cruciale open-source bibliotheek onderhouden door één vrijwilliger in zijn vrije tijd. Als die stopt of wordt misleid, raken grote bedrijven die erop vertrouwen ineens in de problemen.", "Sometimes a tiny yet crucial open-source library is maintained by a single volunteer in their spare time. If that person stops or is tricked, large companies relying on it suddenly face trouble."]
    },
    {
      kop: ["Overzicht houden en bijwerken", "Keeping track and updating"],
      tekst: ["Hoe blijf je veilig als je op code van anderen bouwt? Kies zo min mogelijk onnodige bouwstenen, kijk of een bibliotheek bekend en actief onderhouden is, en houd een vaste lijst bij van elke versie die je gebruikt. Komt er een waarschuwing over een lek, dan kun je meteen gericht bijwerken. Zonder zo’n lijst weet je niet eens of het jou aangaat. Werk je bouwstenen vaak bij, in kleine stapjes.", "How do you stay safe when building on others’ code? Choose as few unnecessary building blocks as possible, check whether a library is well known and actively maintained, and keep a fixed list of every version you use. When a warning about a hole arrives, you can update right away. Without such a list you do not even know whether it concerns you. Update your building blocks often, in small steps."],
      bouwer: ["Veel projecten laten automatische hulpmiddelen elke week controleren of er een veiligere versie van een bibliotheek is en draaien direct hun automatische tests om te zien of alles blijft werken.", "Many projects let automated tools check every week whether a safer version of a library exists and immediately run their automated tests to make sure everything keeps working."],
      maker: ["Veel teams bewaren een volledige ingrediëntenlijst van alle gebruikte bibliotheken en versies. Samen met vastgezette vingerafdrukken (lockfiles) houdt dat ongemerkte wijzigingen tijdens het bouwen tegen.", "Many teams keep a complete list of ingredients for all used libraries and versions. Together with pinned fingerprints (lockfiles), it prevents unnoticed changes during a build."]
    },
    {
      kop: ["Een voorbeeld: elf regels die alles stilzetten", "An example: eleven lines that stopped everything"],
      tekst: ["In 2016 haalde een programmeur een klein stukje code van elf regels offline, dat spaties aan het begin van een tekst zet. Duizenden andere bouwstenen gebruikten het, en daardoor ook duizenden websites en apps. Een paar uur lang konden die niet meer gebouwd worden. Zo’n klein stukje bleek een steunpilaar onder een groot deel van het web. Sindsdien kan dat weghalen niet zomaar meer.", "In 2016 a programmer took a small piece of code of eleven lines offline, which puts spaces at the start of a text. Thousands of other building blocks used it, and through them thousands of websites and apps. For a few hours they could no longer be built. Such a small piece turned out to be a pillar under a large part of the web. Since then, removing code like that is no longer so easy."],
      bouwer: ["Bouwstenen die een bouwsteen zelf weer nodig heeft, heten afhankelijkheden. Een app met tien bouwstenen kan zo indirect honderden andere gebruiken, zonder dat de makers ze allemaal kennen.", "Building blocks that a building block itself needs are called dependencies. An app with ten building blocks can indirectly use hundreds of others like that, without its makers knowing them all."],
      maker: ["Sindsdien mag een pakket niet zomaar meer verwijderd worden als anderen ervan afhangen. Een vergrendelbestand legt elke versie vast, zodat je bij elke keer bouwen precies dezelfde code krijgt.", "Since then a package may no longer simply be removed when others depend on it. A lock file records every version, so you get exactly the same code every time you build."]
    },
    {
      kop: ["Wat mag je ermee?", "What are you allowed to do with it?"],
      tekst: ["Code die openbaar te lezen is, mag je niet altijd zomaar gebruiken. Bij elke bouwsteen hoort een licentie: een tekst die zegt wat je ermee mag. De meeste open bouwstenen mag je gratis gebruiken, ook in een app die je verkoopt, als je de naam van de makers noemt. Sommige vragen meer: dat je je eigen code dan ook openbaar maakt. Lees dat voordat je bouwt.", "Code you can read in public is not always free to use. Every building block comes with a licence: a text that says what you may do with it. Most open building blocks may be used for free, even in an app you sell, as long as you mention the makers. Some ask more: that you then make your own code public as well. Read that before you build."],
      bouwer: ["Je ziet vaak de namen MIT, Apache en GPL. MIT en Apache zijn ruim: gebruiken mag, noem de makers. GPL vraagt dat een programma dat erop voortbouwt ook onder GPL openbaar wordt als je het verspreidt. Schakel zelf staat onder MIT; ingestuurde lessen onder een andere licentie, voor teksten.", "You often see the names MIT, Apache and GPL. MIT and Apache are generous: use is allowed, mention the makers. GPL asks that a program building on it also becomes public under GPL if you distribute it. Schakel itself is under MIT; submitted lessons are under another licence, for texts."],
      maker: ["Licenties met zo’n doorgeefplicht heten copyleft. Of die plicht geldt, hangt af van hoe je de code verspreidt en koppelt; bij een dienst op een server die je alleen laat gebruiken, vraagt de gewone GPL niets, de AGPL wel. Grote projecten houden daarom een lijst bij van alle bouwstenen met hun licentie, en een programma controleert of er geen botsende licenties tussen zitten.", "Licences with such a pass-it-on duty are called copyleft. Whether the duty applies depends on how you distribute and link the code; for a service on a server that you only let people use, the ordinary GPL asks nothing, the AGPL does. Big projects therefore keep a list of all building blocks with their licence, and a program checks that no clashing licences are among them."]
    }
  ],
  proef: {
    w: "keten",
    kop: ["Proefje: veilig bouwen op anderen", "Try it: building safely on others"],
    tekst: ["Kies bij elke gewoonte of hij helpt om je software veilig te houden of juist risico geeft.", "For each habit choose whether it helps keep your software safe or adds risk."],
    opdracht: ["Beoordeel alle vijf gewoonten goed.", "Judge all five habits correctly."]
  },
  vragen: [
    {
      q: ["Waarom gebruiken bijna alle programmeurs bestaande bibliotheken in plaats van alles zelf te schrijven?", "Why do almost all programmers use existing libraries instead of writing everything themselves?"],
      opts: [
        ["Het scheelt veel werk en bekende bouwstenen zijn al goed getest", "It saves a lot of work and known building blocks are already well tested"],
        ["Omdat een computer geen eigen geschreven code mag uitvoeren", "Because a computer is not allowed to run code you wrote yourself"],
        ["Omdat bibliotheken nooit een fout of beveiligingslek bevatten", "Because libraries never contain a bug or security hole"],
        ["Omdat een app anders maar op één merk telefoon kan draaien", "Because otherwise an app can run on only one brand of phone"]
      ],
      a: 0,
      why: ["Bestaande, goed geteste bouwstenen besparen tijd en voorkomen bekende fouten, zolang je ze netjes bijhoudt.", "Existing, well-tested building blocks save time and prevent common mistakes, as long as you keep them up to date."]
    },
    {
      q: ["Waarom kan één lek in een kleine open-source bibliotheek plotseling miljoenen websites raken?", "Why can one hole in a small open-source library suddenly affect millions of websites?"],
      opts: [
        ["Omdat heel veel apps en andere bibliotheken op hetzelfde stukje code leunen", "Because very many apps and other libraries rely on that same piece of code"],
        ["Omdat open-source code automatisch naar elke computer wordt gestuurd", "Because open-source code is sent automatically to every computer"],
        ["Omdat websites met open source geen firewall mogen gebruiken", "Because websites using open source are not allowed to use a firewall"],
        ["Omdat open-source code niet met een update te repareren is", "Because open-source code cannot be repaired with an update"]
      ],
      a: 0,
      why: ["Doordat projecten op elkaars bouwstenen steunen, verspreidt één zwakke plek zich door de hele keten.", "Because projects lean on one another’s building blocks, one weak spot spreads through the whole chain."]
    },
    {
      q: ["Welke twee gewoonten helpen om veilig op code van anderen te bouwen?", "Which two habits help you build safely on code from others?"],
      opts: [
        ["Bijhouden welke bibliotheken en versies je project gebruikt", "Keeping track of which libraries and versions your project uses"],
        ["Beveiligingsupdates snel installeren en testen", "Installing and testing security updates quickly"],
        ["Zoveel mogelijk onbekende pakketjes toevoegen voor de zekerheid", "Adding as many unknown packages as possible just in case"],
        ["Nooit updaten zolang het programma op een computer nog start", "Never updating as long as the program still starts on a computer"]
      ],
      a: [0, 1],
      why: ["Overzicht en snel bijwerken dichten lekken zodra ze bekend worden; overbodige pakketten vergroten juist het risico.", "Oversight and timely updates close holes as soon as they are known; extra unneeded packages increase the risk."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Bijna elke moderne app en website bouwt voort op bestaande open-source bibliotheken van anderen.", "Almost every modern app and website builds on existing open-source libraries made by others."],
    ["Eén beveiligingslek in een veelgebruikte bouwsteen kan tegelijk heel veel websites kwetsbaar maken.", "One security hole in a widely used building block can make many websites vulnerable at once."],
    ["Overzicht houden op gebruikte versies en snel beveiligingsupdates testen houdt de softwareketen veilig.", "Keeping track of used versions and testing security updates promptly keeps the software chain safe."]
  ]
});
