import { les } from '../../les.ts';

export default les({
  slug: "maak-een-webpagina-op-je-bordje",
  titel: ["Een webpagina op je bordje", "A web page on your board"],
  doel: ["Ontdek hoe je telefoon het bordje in je wifi vindt, en hoe het bordje een pagina met een knop terugstuurt.", "Discover how your phone finds the board in your wifi, and how the board sends back a page with a button."],
  leer: ["Het bordje meldt zich bij je wifi en krijgt een adres in huis. Op het bordje draait een klein programma dat webpagina’s geeft. Je telefoon vraagt dat adres op, krijgt een pagina met een knop, en een tik op die knop is een nieuwe vraag aan het bordje. Alles blijft in huis.", "The board signs in to your wifi and gets an address in the house. On the board a small program runs that gives out web pages. Your phone requests that address, gets a page with a button, and a tap on that button is a new request to the board. Everything stays in the house."],
  kaarten: [
    {
      kop: ["Een adres in huis", "An address in the house"],
      tekst: ["Net als je telefoon en laptop meldt het bordje zich bij je router, met de naam en het wachtwoord van je wifi. De router geeft het een eigen adres, zoals 192.168.1.42. Via dat adres kan elk apparaat in huis het bordje vinden. Dat adres typ je straks in je browser. Laat het bordje het na het opstarten even op het scherm of in het venster van je programma zetten, dan hoef je niet te zoeken.", "Just like your phone and laptop, the board signs in to your router, with the name and password of your wifi. The router gives it its own address, like 192.168.1.42. Via that address every device in the house can find the board. You will type that address into your browser later. Let the board show it on the display or in your program window after start-up, so you do not have to search."],
      bouwer: ["Dat adres is een IP-adres in je eigen netwerk. De router deelt ze uit met DHCP. Het adres kan na een herstart veranderen; in de router kun je het bordje een vast adres geven.", "That address is an IP address in your own network. The router hands them out with DHCP. The address can change after a restart; in the router you can give the board a fixed address."],
      maker: ["Adressen die met 192.168, 10 of 172.16–31 beginnen, zijn privé: ze bestaan alleen achter je router en zijn van buiten niet te bereiken. Met mDNS kan het bordje zich ook met een naam melden, zoals schakel.local, zodat je het adres niet hoeft te onthouden.", "Addresses starting with 192.168, 10 or 172.16–31 are private: they only exist behind your router and cannot be reached from outside. With mDNS the board can also announce itself by a name, like schakel.local, so you do not have to remember the address."]
    },
    {
      kop: ["Het bordje als server", "The board as a server"],
      tekst: ["Op het bordje draait een klein programma dat wacht op vragen. Typ je het adres in de browser van je telefoon, dan vraagt die om een pagina. Het bordje stuurt een stukje tekst terug met een knop erin, en je browser maakt daar een pagina van. Het is dus een heel kleine website met misschien maar één bezoeker: jij. Een grote site werkt precies zo, alleen met krachtigere computers.", "On the board a small program runs that waits for requests. If you type the address in the browser of your phone, it asks for a page. The board sends back a piece of text with a button in it, and your browser turns that into a page. So it is a very small website with perhaps only one visitor: you. A big site works in exactly the same way, only with more powerful computers."],
      bouwer: ["Een programma dat zo op vragen wacht en antwoord geeft, heet een webserver. De vraag en het antwoord gaan volgens HTTP, net als bij elke website. Het bordje is dus een heel kleine website.", "A program that waits for requests like that and gives answers is called a web server. The request and the answer follow HTTP, just like with every website. So the board is a very small website."],
      maker: ["De ESP32 opent een TCP-poort (meestal 80) en leest de regel GET /aan HTTP/1.1. Hij stuurt de statuscode 200 met een HTML-pagina terug. Een webserver op een bordje doet één ding tegelijk en kan maar een paar verbindingen aan.", "The ESP32 opens a TCP port (usually 80) and reads the line GET /aan HTTP/1.1. It sends back the status code 200 with an HTML page. A web server on a board does one thing at a time and can only handle a few connections."]
    },
    {
      kop: ["Een tik is een nieuwe vraag", "A tap is a new request"],
      tekst: ["De knop op de pagina is een link naar een ander adres op het bordje, zoals /aan. Tik je erop, dan vraagt je telefoon die pagina op. Het bordje ziet welke pagina gevraagd wordt, zet de lamp aan en stuurt weer een pagina terug. Eigenlijk is elk adres op je bordje dus een opdracht met een naam. Wil je er een bij, zoals /uit of /knipper, dan voeg je alleen een regel toe.", "The button on the page is a link to another address on the board, like /aan. If you tap it, your phone requests that page. The board sees which page is requested, switches the lamp on and sends a page back again. So really every address on your board is a command with a name. If you want another, such as /off or /blink, you only add a line."],
      bouwer: ["Het stuk na de schuine streep heet het pad. Het programma op het bordje kijkt naar het pad: /aan zet de lamp aan, /uit zet hem uit, en / geeft alleen de pagina. Zo maak je met een paar regels een afstandsbediening.", "The part after the slash is called the path. The program on the board looks at the path: /aan switches the lamp on, /uit switches it off, and / only gives the page. That way you make a remote control with a few lines."],
      maker: ["Netter is om iets te veranderen met POST in plaats van een gewone link: een browser mag een GET-link vooraf ophalen, en dan gaat je lamp aan zonder dat je tikte. Een meting kun je terugsturen als JSON, zodat een script op de pagina hem elke paar seconden ververst.", "It is neater to change something with POST instead of an ordinary link: a browser may fetch a GET link in advance, and then your lamp switches on without you tapping. A measurement can be sent back as JSON, so a script on the page refreshes it every few seconds."]
    },
    {
      kop: ["Waarom zonder cloud", "Why without a cloud"],
      tekst: ["Veel slimme lampen praten via een server van de fabrikant, ergens ver weg. Werkt die server niet meer, of stopt het bedrijf, dan werkt je lamp ook niet meer. Een bordje met een eigen pagina werkt alleen in huis, maar wel altijd, ook zonder internet. Ook weet niemand anders wanneer jij het licht aandoet. Daar staat tegenover dat je hem niet vanaf je vakantieadres kunt bedienen.", "Many smart lamps talk via a server of the manufacturer, somewhere far away. If that server stops working, or the company stops, your lamp stops working too. A board with its own page only works in the house, but always, even without internet. Nobody else knows when you switch on the light either. On the other hand, you cannot operate it from your holiday address."],
      bouwer: ["Zo’n systeem heet lokaal: de gegevens verlaten je huis niet. Het nadeel is dat je er van buiten niet bij kunt, tenzij je zelf een veilige verbinding naar huis opzet.", "Such a system is called local: the data does not leave your house. The downside is that you cannot reach it from outside, unless you set up a secure connection home yourself."],
      maker: ["Een webserver op poort 80 zonder wachtwoord kan iedereen op je wifi gebruiken, ook een gast. Zet hem daarom op een eigen netwerk of geef hem een wachtwoord. Open nooit een poort in je router naar het bordje: dan kan het hele internet erbij.", "A web server on port 80 without a password can be used by anyone on your wifi, including a guest. So put it on its own network or give it a password. Never open a port in your router to the board: then the whole internet can reach it."]
    },
    {
      kop: ["Als er nog geen wifi is", "When there is no wifi yet"],
      tekst: ["Hoe vertel je een nieuw slim apparaat het wachtwoord van je wifi, als het nog geen wifi heeft? Veel apparaten maken eerst zelf een klein wifinetwerk. Je telefoon maakt daar even verbinding mee, je typt je wachtwoord in, en daarna meldt het apparaat zich bij je eigen wifi. Daarna verdwijnt dat kleine netwerk weer, want het heeft zijn werk gedaan.", "How do you tell a new smart device the password of your wifi, if it has no wifi yet? Many devices first make a small wifi network of their own. Your phone connects to it briefly, you type in your password, and after that the device signs in to your own wifi. After that the small network disappears again, because it has done its job."],
      bouwer: ["Een apparaat dat zelf een wifinetwerk maakt, werkt als toegangspunt. De ESP32 kan dat ook: dan is hij zelf het kastje waar je telefoon mee verbindt, en bezoek je zijn pagina op een vast adres.", "A device that makes a wifi network itself works as an access point. The ESP32 can do that too: then it is itself the box your phone connects to, and you visit its page at a fixed address."],
      maker: ["In de toegangspuntstand geeft de ESP32 zichzelf standaard het adres 192.168.4.1 en deelt hij zelf adressen uit. Hij kan ook beide tegelijk: een eigen netwerk én verbonden met je router. Bewaar het wachtwoord daarna in het flashgeheugen, zodat het bordje het na een herstart nog weet.", "In access point mode the ESP32 gives itself the address 192.168.4.1 by default and hands out addresses itself. It can also do both at once: its own network and connected to your router. Then store the password in flash memory, so the board still knows it after a restart."]
    },
    {
      kop: ["Een pagina die zichzelf bijwerkt", "A page that updates itself"],
      tekst: ["Een gewone pagina laat de temperatuur zien op het moment dat je hem opende. Wil je dat het getal vanzelf verandert, dan zet je een klein stukje programma in de pagina. Dat vraagt elke paar seconden aan het bordje: wat is de temperatuur nu? Het bordje stuurt alleen dat getal terug, niet de hele pagina. Je ziet dus steeds een vers cijfer, zonder dat het scherm knippert.", "An ordinary page shows the temperature at the moment you opened it. If you want the number to change by itself, you put a small piece of program in the page. Every few seconds it asks the board: what is the temperature now? The board sends back only that number, not the whole page. So you always see a fresh figure, without the screen flickering."],
      bouwer: ["Dat gaat veel sneller en kost het bordje weinig werk. Wil je dat het bordje meteen iets meldt als er op een knop gedrukt wordt, dan laat je de verbinding open staan. Dan kan het bordje zelf iets sturen zodra er iets gebeurt, zonder dat de pagina erom vraagt. Zo werken ook chats en live scores.", "That is much faster and costs the board little work. If you want the board to report immediately when a button is pressed, you keep the connection open. Then the board can send something itself as soon as something happens, without the page asking for it. Chats and live scores work like this too."],
      maker: ["Het steeds vragen heet polling met fetch() naar een JSON-adres zoals /temp. Een open verbinding kan met WebSockets (tweerichtingsverkeer) of Server-Sent Events (alleen van server naar browser). Op een ESP32 bieden bibliotheken als ESPAsyncWebServer beide; houd het aantal tegelijk open verbindingen klein vanwege het werkgeheugen.", "Asking repeatedly is called polling with fetch() to a JSON address such as /temp. An open connection can use WebSockets (two-way traffic) or Server-Sent Events (server to browser only). On an ESP32, libraries such as ESPAsyncWebServer offer both; keep the number of connections open at the same time small because of working memory."]
    }
  ],
  proef: {
    w: "maak-web",
    kop: ["Van telefoon naar lamp", "From phone to lamp"],
    tekst: ["Zet op volgorde wat er gebeurt, van het aanzetten van het bordje tot de lamp brandt.", "Put in order what happens, from switching on the board until the lamp is on."],
    opdracht: ["Zet alle vijf stappen goed.", "Get all five steps right."]
  },
  vragen: [
    {
      q: ["Hoe vindt je telefoon het bordje in huis?", "How does your phone find the board in the house?"],
      opts: [
        ["Via het adres dat de router aan het bordje gaf", "Via the address the router gave the board"],
        ["Via een server van de fabrikant", "Via a server of the manufacturer"],
        ["Door met de camera naar het bordje te kijken", "By looking at the board with the camera"],
        ["Via de radio van de micro:bit", "Via the radio of the micro:bit"]
      ],
      a: 0,
      why: ["De router deelt adressen uit in je eigen netwerk.", "The router hands out addresses in your own network."]
    },
    {
      q: ["Wat is waar over een bordje met een eigen pagina? Kies er twee.", "What is true about a board with its own page? Choose two."],
      opts: [
        ["Het werkt ook als het internet thuis uitvalt", "It also works when the internet at home goes down"],
        ["Het bordje is een heel kleine webserver", "The board is a very small web server"],
        ["Iedereen op het internet kan erbij", "Anyone on the internet can reach it"],
        ["Het werkt alleen met een abonnement", "It only works with a subscription"]
      ],
      a: [0, 1],
      why: ["Het blijft in huis en werkt zonder cloud.", "It stays in the house and works without a cloud."],
      kind: "multiple"
    },
    {
      q: ["Waarom open je geen poort in je router naar het bordje?", "Why do you not open a port in your router to the board?"],
      opts: [
        ["Dan kan het hele internet bij je bordje", "Then the whole internet can reach your board"],
        ["Dan wordt je wifi trager", "Then your wifi gets slower"],
        ["Dan krijgt het bordje een ander adres", "Then the board gets a different address"],
        ["Dan gaat de lamp uit", "Then the lamp goes off"]
      ],
      a: 0,
      why: ["Een bordje zonder wachtwoord hoort niet op het internet.", "A board without a password does not belong on the internet."]
    }
  ],
  kern: [
    ["De router geeft het bordje een adres in huis, waarmee je telefoon het vindt.", "The router gives the board an address in the house, with which your phone finds it."],
    ["Het bordje is een kleine webserver: een tik op een knop is een nieuwe vraag.", "The board is a small web server: a tap on a button is a new request."],
    ["Zonder cloud blijft alles in huis en werkt het ook zonder internet.", "Without a cloud everything stays in the house and it also works without internet."]
  ]
});
