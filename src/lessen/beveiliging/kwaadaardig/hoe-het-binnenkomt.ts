import { les } from '../../les.ts';

export default les({
  slug: "bev-hoe-kwaadaardige-software-binnenkomt",
  titel: ["Hoe het binnenkomt", "How it gets in"],
  doel: ["Ontdek langs welke wegen kwaadaardige software op een computer of telefoon komt, en hoe je elke weg dichtzet.", "Discover the ways malicious software gets onto a computer or phone, and how you close off each way."],
  leer: ["Kwaadaardige software komt bijna altijd langs een van vijf wegen binnen: een bijlage of link in een bericht, een download van een onbetrouwbare plek, een lek in software zonder update, een USB-stick of een nepmelding die je iets laat doen. Bij de meeste wegen doet een mens zelf de deur open. Updates, downloaden uit de officiële winkel en even nadenken voor je klikt, sluiten de meeste wegen af.", "Malicious software almost always gets in along one of five ways: an attachment or link in a message, a download from an untrustworthy place, a hole in software without an update, a USB stick or a fake message that makes you do something. On most ways a person opens the door themselves. Updates, downloading from the official store and thinking for a moment before you click close off most of the ways."],
  kaarten: [
    {
      kop: ["Via een bijlage of een link", "Through an attachment or a link"],
      tekst: ["De meest gebruikte weg is een bericht met een bijlage of een link: een factuur, een pakketje dat niet bezorgd kon worden, een gedeeld document. Open je de bijlage of de link, dan begint de aanval. Het bericht lijkt vaak van iemand die je kent, omdat de aanvaller eerst diens mailbox heeft gekaapt. Vraag je bij elk bericht dus af: verwachtte ik dit? Zo niet, vraag het even na langs een andere weg.", "The most common way is a message with an attachment or a link: an invoice, a parcel that could not be delivered, a shared document. If you open the attachment or the link, the attack begins. The message often seems to come from someone you know, because the attacker first hijacked their mailbox. So with every message ask yourself: was I expecting this? If not, check it by another route."],
      bouwer: ["Gevaarlijke bijlagen zijn vaak verpakt in een zip-bestand of een bestand dat zich voordoet als document. Een bestand dat factuur.pdf.exe heet, is een programma, ook al lijkt het een document. Laat je computer daarom altijd de hele bestandsnaam zien.", "Dangerous attachments are often packed in a zip file or a file pretending to be a document. A file called invoice.pdf.exe is a program, even though it looks like a document. That is why you should always let your computer show the whole file name."],
      maker: ["Mailprogramma’s openen bijlagen eerst in een afgeschermde omgeving om te zien wat ze doen. Aanvallers ontwijken dat door een link te sturen naar een bestand bij een bekende clouddienst, of door een wachtwoord op het zip-bestand te zetten dat in de tekst van het bericht staat.", "Mail programs first open attachments in a shielded environment to see what they do. Attackers dodge that by sending a link to a file at a well-known cloud service, or by putting a password on the zip file that is in the text of the message."]
    },
    {
      kop: ["Via een download", "Through a download"],
      tekst: ["Een gekraakte versie van een duur programma, een spel van een onbekende site of een app buiten de officiële winkel: het is een bekende manier om een trojaans paard binnen te halen. Ook een advertentie bovenaan in een zoekmachine kan naar een nepsite leiden die precies lijkt op de echte. Typ het adres van de maker liever zelf in dan dat je op het eerste resultaat klikt. Gratis wat normaal duur is, betaal je vaak op een andere manier.", "A cracked version of an expensive program, a game from an unknown site or an app outside the official store: it is a well-known way to bring in a trojan horse. Even an advert at the top of a search engine can lead to a fake site that looks exactly like the real one. Rather type in the maker’s address yourself than click the first result. What is free but normally expensive, you often pay for in another way."],
      bouwer: ["App-winkels van Apple en Google controleren apps voordat ze erin komen, en halen kwaadaardige apps weer weg. Dat is niet waterdicht, maar veel veiliger dan een bestand van een willekeurige site. Typ het adres van een bekende maker zelf in, in plaats van op een advertentie te klikken.", "App stores from Apple and Google check apps before they go in, and remove malicious apps again. That is not watertight, but much safer than a file from a random site. Type the address of a well-known maker in yourself, instead of clicking on an advert."],
      maker: ["Ook uitbreidingen voor je browser kunnen gevaarlijk zijn. Een uitbreiding die alle pagina’s mag lezen en aanpassen, ziet alles wat je typt. Soms wordt een populaire, eerlijke uitbreiding verkocht aan een nieuwe eigenaar, die er via een update iets kwaadaardigs in stopt.", "Extensions for your browser can be dangerous too. An extension that may read and change all pages sees everything you type. Sometimes a popular, honest extension is sold to a new owner, who puts something malicious in it through an update."]
    },
    {
      kop: ["Via een lek zonder update", "Through a hole without an update"],
      tekst: ["Software bevat altijd fouten, en sommige fouten laten een aanvaller binnen. Zodra zo’n lek bekend is, maakt de maker een update. Aanvallers lezen die updates ook en zoeken daarna naar apparaten die hem nog niet hebben. Hoe langer je wacht met updaten, hoe groter de kans dat jouw apparaat gevonden wordt. Zet automatisch bijwerken dus aan, ook voor je router en je tv.", "Software always contains mistakes, and some mistakes let an attacker in. As soon as such a hole is known, the maker makes an update. Attackers read those updates too and then search for devices that do not have them yet. The longer you wait to update, the bigger the chance that your device is found. So switch on automatic updates, for your router and your TV as well."],
      bouwer: ["Bij zo’n lek hoef je zelf niets te doen: alleen al een website bezoeken of verbonden zijn met internet kan genoeg zijn. Daarom zijn updates voor je browser, je besturingssysteem en je router het belangrijkst. Zet automatisch updaten aan.", "With such a hole you do not have to do anything yourself: just visiting a website or being connected to the internet can be enough. That is why updates for your browser, your operating system and your router are the most important. Switch on automatic updates."],
      maker: ["Een lek dat aanvallers al gebruiken voordat de maker ervan weet, heet een zero-day: de maker heeft nul dagen gehad om het te dichten. Zulke lekken zijn zeldzaam en duur, en worden vooral gebruikt tegen belangrijke doelwitten. De meeste aanvallen gebruiken oude lekken waarvoor allang een update is.", "A hole that attackers are already using before the maker knows about it is called a zero-day: the maker has had zero days to close it. Such holes are rare and expensive, and are mainly used against important targets. Most attacks use old holes for which an update has long existed."]
    },
    {
      kop: ["Via een gevonden USB-stick", "Through a found USB stick"],
      tekst: ["Een USB-stick die je op straat of op het werk vindt, maakt je nieuwsgierig: wie is de eigenaar? Maar steek hem nooit in je computer. Er kan kwaadaardige software op staan, of het is helemaal geen stick, maar een apparaatje dat zich voordoet als toetsenbord en razendsnel opdrachten typt. Geef hem op het werk aan de mensen van ICT. Die kunnen hem veilig bekijken op een losse computer.", "A USB stick you find on the street or at work makes you curious: who is the owner? But never put it into your computer. There may be malicious software on it, or it may not be a stick at all, but a little device that pretends to be a keyboard and types commands at lightning speed. At work give it to the IT people. They can look at it safely on a separate computer."],
      bouwer: ["Bij een proef op een Amerikaanse universiteit stak bijna de helft van de vinders een neergelegde stick in een computer, de eerste al na zes minuten. Organisaties zetten USB-poorten daarom soms dicht voor alles behalve een muis en een toetsenbord.", "In an experiment at an American university almost half of the finders put a stick that had been left lying around into a computer, the first after just six minutes. That is why organisations sometimes block USB ports for everything except a mouse and a keyboard."],
      maker: ["Een nep-toetsenbord gaat langs elke virusscanner, want je computer vertrouwt een toetsenbord altijd. In een paar seconden opent het een venster, typt een opdracht die software downloadt en sluit het venster weer. Het enige wat helpt, is hem niet insteken.", "A fake keyboard gets past every virus scanner, because your computer always trusts a keyboard. In a few seconds it opens a window, types a command that downloads software and closes the window again. The only thing that helps is not plugging it in."]
    },
    {
      kop: ["Een voorbeeld: een nepcontrole", "An example: a fake check"],
      tekst: ["Sinds een paar jaar zie je op sommige sites een nepcontrole: ‘Bewijs dat je geen robot bent.’ Je moet dan de Windows-toets met R indrukken, plakken en op Enter drukken. Wat je plakt, is een opdracht die kwaadaardige software installeert. Een echte controle vraagt dit nooit. De truc is dat jij het zelf doet, zodat de scanner denkt dat het de bedoeling is. Sluit de pagina gewoon.", "For a few years some sites have shown a fake check: ‘Prove you are not a robot.’ You then have to press the Windows key with R, paste and press Enter. What you paste is a command that installs malicious software. A real check never asks this. The trick is that you do it yourself, so that the scanner thinks it is intended. Simply close the page."],
      bouwer: ["De site heeft de opdracht stiekem al op je klembord gezet. Omdat jij hem zelf uitvoert, gaat hij langs veel beveiliging heen. Het werkt omdat mensen gewend zijn om zonder nadenken controles af te vinken.", "The site has already secretly put the command on your clipboard. Because you run it yourself, it gets past a lot of security. It works because people are used to ticking off checks without thinking."],
      maker: ["De regel is eenvoudig: plak nooit een opdracht in het venster Uitvoeren, de opdrachtregel of de terminal als een website of een onbekende daarom vraagt. Organisaties zetten die vensters voor gewone gebruikers daarom soms uit.", "The rule is simple: never paste a command into the Run window, the command line or the terminal when a website or a stranger asks you to. That is why organisations sometimes switch those windows off for ordinary users."]
    },
    {
      kop: ["Via een update die je vertrouwt", "Through an update you trust"],
      tekst: ["Soms komt kwaadaardige software binnen via een programma dat je al jaren vertrouwt. Aanvallers breken in bij de maker van het programma, en verstoppen hun code in de volgende update. Die update is netjes ondertekend door de maker, dus je computer installeert hem zonder morren. Duizenden klanten halen zo in één keer de aanvaller binnen. Dat heet een aanval via de keten.", "Sometimes malicious software gets in through a program you have trusted for years. Attackers break in at the maker of the program, and hide their code in the next update. That update is properly signed by the maker, so your computer installs it without complaint. Thousands of customers let the attacker in at once this way. This is called a supply chain attack."],
      bouwer: ["Dit heet een aanval via de leverancier. Bij een bekend geval in 2020 zat de verstopte code in beheersoftware die door veel overheden en bedrijven werd gebruikt. Pas na maanden ontdekte iemand het. Daarom kijken makers nu strenger naar hoe hun software gebouwd wordt, en houden klanten in de gaten wat een programma na een update ineens anders doet.", "This is called a supply chain attack. In a well-known case in 2020 the hidden code sat in management software used by many governments and companies. Only after months did someone discover it. So makers now look more strictly at how their software is built, and customers watch what a program suddenly does differently after an update."],
      maker: ["Bij SolarWinds (2020) injecteerden aanvallers SUNBURST in het buildproces van Orion; ongeveer 18 000 klanten installeerden de ondertekende update. Tegenmaatregelen: reproducible builds, hardened build-omgevingen en SLSA-provenance, een SBOM per release, en monitoring op afwijkend uitgaand verkeer van beheertools met hoge rechten.", "At SolarWinds (2020) attackers injected SUNBURST into the Orion build process; about 18,000 customers installed the signed update. Countermeasures: reproducible builds, hardened build environments and SLSA provenance, an SBOM per release, and monitoring for unusual outgoing traffic from management tools with high privileges."]
    },
    {
      kop: ["Een document met een knopje", "A document with a button"],
      tekst: ["Lange tijd was een kantoordocument met een macro een geliefde weg naar binnen. Een macro is een klein programmaatje in een document, bedoeld om werk te automatiseren. Je opende een factuur, zag een melding om de inhoud in te schakelen, klikte erop, en de macro haalde ongemerkt kwaadaardige software binnen. Daarom staan ze in bestanden van internet nu standaard uit, en zoeken aanvallers een andere weg.", "For a long time an office document with a macro was a favourite way in. A macro is a small program inside a document, meant to automate work. You opened an invoice, saw a notice to enable the content, clicked it, and the macro quietly fetched malicious software. That is why they are now off by default in files from the internet, and attackers look for another way."],
      bouwer: ["Sinds 2022 blokkeert de bekendste kantoorsoftware macro’s in documenten die van internet komen. Je krijgt geen knop meer om ze aan te zetten. Aanvallers zijn daarna overgestapt op andere bestanden, zoals ingepakte mappen of snelkoppelingen die eruitzien als een document. Het patroon blijft hetzelfde: iets wat je opent, start stilletjes een programma.", "Since 2022 the best-known office software blocks macros in documents that come from the internet. You no longer get a button to switch them on. Attackers then moved to other files, such as packed folders or shortcuts that look like a document. The pattern stays the same: something you open quietly starts a program."],
      maker: ["Windows markeert downloads met de Mark of the Web (Zone.Identifier). Office blokkeert sinds 2022 VBA-macro’s in bestanden met die markering. Aanvallers zochten MOTW-omzeilingen: ISO- en VHD-containers (die de markering niet doorgaven), LNK-bestanden, OneNote-bijlagen en HTML smuggling. Microsoft heeft veel van die gaten later gedicht.", "Windows marks downloads with the Mark of the Web (Zone.Identifier). Since 2022 Office blocks VBA macros in files with that mark. Attackers looked for MOTW bypasses: ISO and VHD containers (which did not pass the mark on), LNK files, OneNote attachments and HTML smuggling. Microsoft later closed many of those gaps."]
    }
  ],
  proef: {
    w: "kwaadWegen",
    kop: ["Proefje: veilig of gevaarlijk?", "Try it: safe or dangerous?"],
    tekst: ["Bij elke situatie: kan dit kwaadaardige software binnenlaten?", "For each situation: can this let malicious software in?"],
    opdracht: ["Kies bij elke situatie of het veilig of gevaarlijk is.", "Choose for each situation whether it is safe or dangerous."]
  },
  vragen: [
    {
      q: ["Langs welke wegen komt kwaadaardige software vaak binnen?", "Along which routes does malicious software often get in?"],
      opts: [
        ["Een bijlage van een onbekende afzender", "An attachment from an unknown sender"],
        ["Een gratis versie van een duur programma", "A free version of an expensive program"],
        ["Een lek waarvoor je de update nog niet had", "A hole you did not have the update for yet"],
        ["Een update via de instellingen van je computer", "An update through your computer’s settings"]
      ],
      a: [0, 1, 2],
      kind: "multiple",
      why: ["Bijlagen, illegale downloads en lekken zonder update zijn de bekende wegen. Een update via de instellingen dicht juist een lek.", "Attachments, illegal downloads and holes without an update are the well-known routes. An update through the settings actually closes a hole."]
    },
    {
      q: ["Waarom is wachten met een update gevaarlijk?", "Why is waiting with an update dangerous?"],
      opts: [
        ["Aanvallers zoeken apparaten met dat lek", "Attackers search for devices with that hole"],
        ["Oude software wordt vanzelf trager", "Old software slows down by itself"],
        ["Een update werkt maar een paar dagen", "An update only works for a few days"],
        ["Zonder update werkt internet niet meer", "Without an update the internet stops"]
      ],
      a: 0,
      why: ["Zodra een update uitkomt, weten aanvallers ook welk lek hij dicht. Apparaten zonder update zijn dan makkelijk te vinden.", "As soon as an update comes out, attackers also know which hole it closes. Devices without the update are then easy to find."]
    },
    {
      q: ["Een site vraagt je de Windows-toets met R in te drukken en iets te plakken. Wat doe je?", "A site asks you to press the Windows key with R and paste something. What do you do?"],
      opts: [
        ["Niet doen: zo installeer je zelf software", "Do not do it: you install software yourself"],
        ["Doen, het is een gewone controle", "Do it, it is an ordinary check"],
        ["Doen, maar eerst je browser verversen", "Do it, but refresh your browser first"],
        ["Doen, als het slotje in de adresbalk staat", "Do it, if the padlock is in the address bar"]
      ],
      a: 0,
      why: ["Een echte controle vraagt dit nooit. Wat je plakt is een opdracht die de site op je klembord zette.", "A real check never asks this. What you paste is a command the site put on your clipboard."]
    },
    {
      q: ["Waarom is een gevonden USB-stick gevaarlijk, ook met een goede virusscanner?", "Why is a found USB stick dangerous, even with a good virus scanner?"],
      opts: [
        ["Hij kan doen alsof hij een toetsenbord is", "It can act like a keyboard"],
        ["USB-sticks gaan vaak in brand", "USB sticks often catch fire"],
        ["Hij wist meteen je hele schijf", "It wipes your whole disk at once"],
        ["Een virusscanner kan USB niet lezen", "A virus scanner cannot read USB"]
      ],
      a: 0,
      why: ["Je computer vertrouwt een toetsenbord altijd, dus de opdrachten gaan langs de scanner.", "Your computer always trusts a keyboard, so the commands get past the scanner."]
    }
  ],
  kern: [
    ["Kwaadaardige software komt binnen via berichten, downloads, lekken, USB-sticks en nepmeldingen.", "Malicious software gets in through messages, downloads, holes, USB sticks and fake messages."],
    ["Bij de meeste wegen doet een mens zelf de deur open: denk na voor je klikt, plakt of insteekt.", "On most ways a person opens the door themselves: think before you click, paste or plug in."],
    ["Updates dichten bekende lekken; aanvallers zoeken juist naar apparaten zonder update.", "Updates close known holes; attackers look precisely for devices without updates."]
  ]
});
