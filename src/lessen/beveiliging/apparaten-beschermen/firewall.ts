import { les } from '../../les.ts';

export default les({
  slug: "net-firewall",
  titel: ["De portier van je router", "The doorkeeper of your router"],
  doel: ["Ontdek hoe je router onbekende bezoekers van buiten tegenhoudt.", "Discover how your router stops unknown visitors from outside."],
  leer: ["Een firewall laat antwoorden op jouw vragen binnen en houdt verzoeken van onbekenden van buiten tegen.", "A firewall lets in answers to your questions and stops requests from strangers outside."],
  kaarten: [
    {
      kop: ["Deuren met nummers", "Doors with numbers"],
      tekst: ["Een computer heeft niet één ingang, maar duizenden genummerde deuren (poorten). Achter deur 443 wacht bijvoorbeeld een webserver, achter een andere deur je printer. Een pakketje noemt niet alleen het adres, maar ook de deur. De meeste deuren zijn gewoon dicht, omdat er geen programma achter luistert. Er staat er pas een open als iets op je computer daarom vraagt, en soms weet je niet eens dat dat zo is.", "A computer has not one entrance but thousands of numbered doors (ports). Behind door 443 a web server waits, for example, behind another door your printer. A packet names not only the address but also the door. Most doors are simply closed, because no program is listening behind them. One only opens when something on your computer asks for it, and sometimes you do not even know."],
      bouwer: ["Een poortnummer gaat van 0 tot 65 535. Vaste nummers horen bij vaste diensten: 443 voor beveiligde websites, 80 voor gewone en 25 voor mail tussen servers. Je eigen laptop kiest voor elk gesprek een willekeurige hoge poort.", "A port number goes from 0 to 65,535. Fixed numbers belong to fixed services: 443 for secure websites, 80 for ordinary ones and 25 for mail between servers. Your own laptop picks a random high port for every conversation."],
      maker: ["Een gesprek wordt herkend aan vijf dingen: het adres en de poort van beide kanten, en de soort verkeer (TCP of UDP). Zo houdt één server op poort 443 duizenden gesprekken tegelijk uit elkaar.", "A conversation is recognised by five things: the address and port of both sides, and the kind of traffic (TCP or UDP). That is how one server on port 443 keeps thousands of conversations apart at once."]
    },
    {
      kop: ["Een portier", "A doorkeeper"],
      tekst: ["Een firewall staat bij die deuren en kijkt naar elk pakketje. Thuis zit hij in je router en vaak ook in je laptop. Hij volgt regels: wat mag erin, wat mag eruit, en wat wordt tegengehouden. Hij leest daarbij vooral de buitenkant: van wie, naar wie en welke deur. Wat er in een versleuteld pakje zit, weet hij niet. Als jij zelf iets verkeerds binnenhaalt, houdt hij dat dus niet tegen: jij vroeg er immers om.", "A firewall stands at those doors and looks at every packet. At home it sits in your router and often in your laptop too. It follows rules: what may come in, what may go out, and what is stopped. It mainly reads the outside: from whom, to whom and which door. It does not know what is in an encrypted packet. So if you fetch something bad yourself, it does not stop it: after all, you asked for it."],
      bouwer: ["Een firewall kijkt naar het begin van elk pakketje: van welk adres, naar welk adres, naar welke poort. Een regel zegt bijvoorbeeld: alles van buiten naar poort 22 tegenhouden. De inhoud leest hij meestal niet.", "A firewall looks at the start of every packet: from which address, to which address, to which port. A rule says for example: block everything from outside to port 22. It usually does not read the contents."],
      maker: ["Bedrijven gebruiken ook firewalls die de inhoud bekijken, zoals welke website iemand opvraagt of of een bijlage een bekend kwaadaardig programma is. Bij versleuteld verkeer moet zo’n firewall het dan zelf openmaken en opnieuw versleutelen.", "Companies also use firewalls that look at the contents, such as which website someone asks for or whether an attachment is a known malicious program. With encrypted traffic such a firewall then has to open it itself and encrypt it again."]
    },
    {
      kop: ["Antwoord ja, vreemde nee", "Answers yes, strangers no"],
      tekst: ["De belangrijkste regel thuis: vroeg jij iets, dan mag het antwoord erin. Klopt er van buiten iemand aan die niemand verwacht, dan blijft de deur dicht. Zo kan een website je wel een pagina sturen, maar kan een vreemde niet zomaar bij je printer. Daarvoor onthoudt hij een tijdje wat jij gevraagd hebt, zoals een portier die weet dat jij een pizza besteld hebt.", "The most important rule at home: if you asked for something, the answer may come in. If someone outside knocks and nobody expects them, the door stays shut. So a website can send you a page, but a stranger cannot just reach your printer. To do so it remembers for a while what you asked for, like a doorman who knows that you ordered a pizza."],
      bouwer: ["De firewall onthoudt welke gesprekken jij begon. Een antwoord dat bij een bekend gesprek hoort, mag erdoor. Een pakketje dat nergens bij hoort, wordt weggegooid.", "The firewall remembers which conversations you started. An answer that belongs to a known conversation may pass. A packet that belongs to nothing is thrown away."],
      maker: ["Thuis zorgt het omzetten van adressen in je router (NAT) al voor bijna hetzelfde. Zonder regel in de tabel weet de router niet naar welk apparaat een pakketje van buiten moet. Zo’n pakketje komt dus nergens aan.", "At home, address translation in your router (NAT) already does almost the same. Without a row in the table the router does not know which device a packet from outside should go to. So such a packet arrives nowhere."]
    },
    {
      kop: ["Aankloppen bij alle deuren", "Knocking on every door"],
      tekst: ["Aanvallers laten computers de hele dag langs alle adressen gaan en op elke deur kloppen, op zoek naar een deur die openstaat. Een firewall merkt dat en houdt ze buiten. Zet daarom nooit zomaar een deur open in je router omdat een website of app dat vraagt. Moet het toch, voor een spelletje bijvoorbeeld, zet hem dan weer dicht als je klaar bent. Zo blijft het overzichtelijk.", "Attackers have computers try every address all day, knocking on every door, looking for one that is open. A firewall notices and keeps them out. So never just open a door in your router because a website or app asks you to. If you must, for a game for example, close it again when you are done. That keeps it clear."],
      bouwer: ["Een deur openzetten in je router heet een poort doorsturen: alles wat op die poort binnenkomt, gaat dan naar één apparaat in huis. Sommige apparaten vragen de router dat vanzelf. Zet die functie in je router liever uit.", "Opening a door in your router is called forwarding a port: everything that arrives on that port then goes to one device at home. Some devices ask the router to do that by themselves. Better switch that feature off in your router."],
      maker: ["Er bestaan zoekmachines die de hele dag langs alle adressen gaan, op elke deur kloppen en de antwoorden in een lijst zetten die iedereen kan doorzoeken. Een camera met een open poort en het standaardwachtwoord staat daar binnen een dag in.", "There are search engines that go past all addresses all day, knock on every door and put the answers in a list anyone can search. A camera with an open port and the default password appears in it within a day."]
    },
    {
      kop: ["Een voorbeeld: je laptop vraagt een pagina", "An example: your laptop asks for a page"],
      tekst: ["Je laptop vraagt een website op poort 443 om een pagina, en gebruikt zelf poort 51234. De firewall noteert: gesprek tussen laptop 51234 en website 443. Het antwoord komt terug op 51234, past bij het gesprek en mag erin. Een pakketje van een onbekende naar poort 22 past nergens bij, en blijft buiten. Dat lijstje met gesprekken ruimt hij na een tijdje vanzelf op.", "Your laptop asks a website on port 443 for a page, and uses port 51234 itself. The firewall notes: conversation between laptop 51234 and website 443. The answer comes back on 51234, fits the conversation and may come in. A packet from a stranger to port 22 fits nothing, and stays outside. It clears up that list of conversations by itself after a while."],
      bouwer: ["Na een tijdje zonder verkeer vergeet de firewall het gesprek. Daarom sturen apps die lang verbonden blijven, zoals een chatapp, af en toe een klein pakketje om het gesprek levend te houden.", "After a while without traffic the firewall forgets the conversation. That is why apps that stay connected for a long time, such as a chat app, now and then send a small packet to keep the conversation alive."],
      maker: ["De regels van een firewall worden van boven naar beneden gelezen, en de eerste regel die past, beslist. Elke regel noemt een richting (in of uit), een poort of programma, en wat er moet gebeuren: toelaten of weggooien. Onderaan staat meestal: al het andere van buiten weggooien.", "A firewall’s rules are read from top to bottom, and the first rule that fits decides. Every rule names a direction (in or out), a port or program, and what should happen: allow or throw away. At the bottom there is usually: throw away everything else from outside."]
    },
    {
      kop: ["Met opzet een deur open", "A door open on purpose"],
      tekst: ["Soms wil je juist dat iemand van buiten binnen kan: bij een spelserver, een camera die je van buiten wilt bekijken, of een bestandsserver. Dan zet je in de router een deur open die doorverwijst naar één apparaat. Dat heet een poort doorsturen. Elke open deur is wel een plek waar aanvallers kunnen aankloppen. Zet hem alleen open als het echt moet, en houd dat apparaat goed bij met updates.", "Sometimes you actually want someone from outside to get in: for a game server, a camera you want to watch from outside, or a file server. Then you open a door in the router that forwards to one device. That is called port forwarding. Every open door is a place where attackers can knock. Only open it if you really must, and keep that device up to date."],
      bouwer: ["Sommige apparaten zetten zelf een deur open in je router, zonder te vragen. Dat gaat via een afspraak die UPnP heet. Handig voor een spelcomputer, maar ook een slecht beveiligde camera kan zo de hele wereld binnenlaten. Kijk in je router welke deuren openstaan, en zet die automatische afspraak uit als je hem niet nodig hebt. Een veiliger alternatief is een eigen VPN naar huis.", "Some devices open a door in your router themselves, without asking. That works through an agreement called UPnP. Handy for a games console, but a badly secured camera can let the whole world in that way too. Check in your router which doors are open, and turn that automatic agreement off if you do not need it. A safer alternative is your own VPN to home."],
      maker: ["Port forwarding koppelt een externe poort op het publieke adres via NAT aan een intern adres en poort. UPnP-IGD laat apparaten op het LAN zulke regels zonder authenticatie aanmaken, wat malware en kwetsbare IoT-apparaten misbruiken. Zoekmachines zoals Shodan indexeren openstaande diensten wereldwijd. Een VPN of een tunnel via een dienst met authenticatie vermijdt inkomende open poorten.", "Port forwarding maps an external port on the public address via NAT to an internal address and port. UPnP-IGD lets devices on the LAN create such rules without authentication, which malware and vulnerable IoT devices abuse. Search engines such as Shodan index open services worldwide. A VPN or a tunnel via an authenticated service avoids inbound open ports."]
    },
    {
      kop: ["De portier op je laptop", "The doorkeeper on your laptop"],
      tekst: ["Je laptop heeft ook een eigen portier, los van die in de router. Die is vooral belangrijk onderweg, op wifi in een café of trein. Daar zit geen router van jou tussen, en kunnen anderen op hetzelfde netwerk je laptop zien. Kies bij een nieuw netwerk daarom Openbaar en niet Thuis. Dan doet je laptop alle deuren dicht en deelt hij geen mappen of printers.", "Your laptop also has its own doorkeeper, separate from the one in the router. It matters most on the go, on wifi in a café or train. There is no router of yours in between there, and others on the same network can see your laptop. So when joining a new network choose Public and not Home. Then your laptop closes all doors and does not share folders or printers."],
      bouwer: ["De portier op je laptop kijkt niet alleen naar deuren, maar ook naar programma’s. Wil een nieuw programma van buiten bereikbaar zijn, dan vraagt hij eerst toestemming. Zo merk je het als iets onverwachts een deur wil openzetten. Bij een openbaar netwerk gelden strengere regels dan thuis: je laptop is daar onzichtbaar voor anderen, en zoekt zelf ook niet naar apparaten om mee te praten.", "The doorkeeper on your laptop looks not only at doors but also at programs. If a new program wants to be reachable from outside, it asks for permission first. That way you notice when something unexpected wants to open a door. On a public network stricter rules apply than at home: your laptop is invisible to others there, and does not look for devices to talk to itself either."],
      maker: ["Hostfirewalls zoals Windows Defender Firewall en de macOS-applicatiefirewall filteren per applicatie en per netwerkprofiel (domein, privé, openbaar). Op een openbaar profiel worden detectie en bestands- en printerdeling (SMB, mDNS, LLMNR) geblokkeerd, wat aanvallen op hetzelfde segment, zoals het onderscheppen van naamverzoeken, beperkt. Uitgaande filtering is standaard ruim en vraagt aparte regels.", "Host firewalls such as Windows Defender Firewall and the macOS application firewall filter per application and per network profile (domain, private, public). On a public profile, discovery and file and printer sharing (SMB, mDNS, LLMNR) are blocked, which limits attacks on the same segment, such as intercepting name requests. Outbound filtering is permissive by default and needs separate rules."]
    }
  ],
  proef: {
    w: "firewall",
    kop: ["Proefje: jij bent de portier", "Try it: you are the doorkeeper"],
    tekst: ["Vijf pakketjes kloppen aan bij je router. Laat je ze door of houd je ze tegen?", "Five packets knock at your router. Do you let them through or stop them?"],
    opdracht: ["Beslis bij alle vijf goed.", "Decide correctly for all five."]
  },
  vragen: [
    {
      q: ["Welk pakketje laat de firewall thuis binnen?", "Which packet does the firewall at home let in?"],
      opts: [
        ["Het antwoord op een pagina die je opvroeg", "The answer to a page you asked for"],
        ["Een verzoek van een onbekende om bij je printer te komen", "A request from a stranger to reach your printer"],
        ["Een computer die op al je deuren klopt", "A computer knocking on all your doors"],
        ["Elk pakketje met een geldig adres", "Every packet with a valid address"]
      ],
      a: 0,
      why: ["Jij vroeg erom, dus het antwoord wordt verwacht.", "You asked for it, so the answer is expected."]
    },
    {
      q: ["Wat is een poort bij een computer?", "What is a port on a computer?"],
      opts: [
        ["Een genummerde ingang voor een bepaald soort verkeer", "A numbered entrance for a certain kind of traffic"],
        ["Het stopcontact waarmee de router stroom krijgt", "The socket that gives the router its power"],
        ["Een kabel die je computer met die van de buren verbindt", "A cable that links your computer to the neighbours"],
        ["Een ander woord voor het wachtwoord van de router", "Another word for the password of the router"]
      ],
      a: 0,
      why: ["Het adres zegt welke computer, de poort zegt welke deur.", "The address says which computer, the port says which door."]
    },
    {
      q: ["Een app vraagt je een deur in je router open te zetten. Wat is het risico?", "An app asks you to open a door in your router. What is the risk?"],
      opts: [
        ["Ook vreemden van buiten kunnen dan door die deur", "Strangers outside can then come in through it too"],
        ["Je wifi wordt trager, want er gaat meer verkeer door", "Your wifi slows down, as more traffic goes through"],
        ["Je router gaat sneller kapot door de open deur", "Your router wears out sooner with a door open"],
        ["Geen, want alleen die app kent het nummer van de deur", "None, as only that app knows the number of the door"]
      ],
      a: 0,
      why: ["Een open deur is open voor iedereen die aanklopt.", "An open door is open to everyone who knocks."]
    }
  ],
  kern: [
    ["Een computer heeft duizenden genummerde deuren (poorten) voor verschillend verkeer.", "A computer has thousands of numbered doors (ports) for different traffic."],
    ["Een firewall laat antwoorden op jouw vragen binnen en houdt onverwachte bezoekers buiten.", "A firewall lets in answers to your questions and keeps unexpected visitors out."],
    ["Zet nooit zomaar een deur open in je router, want die staat dan open voor iedereen.", "Never just open a door in your router, because it is then open to everyone."]
  ]
});
