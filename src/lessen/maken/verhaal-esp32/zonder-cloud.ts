import { les } from '../../les.ts';

export default les({
  slug: "verhaal-esp32-zonder-cloud",
  titel: ["Slim, maar zonder cloud", "Smart, but without a cloud"],
  doel: ["Ontdek waar de gegevens van slimme apparaten naartoe gaan, en waarom je eigen apparaat ze thuis kan houden.", "Discover where the data of smart devices goes, and why your own device can keep it at home."],
  leer: ["Veel slimme apparaten sturen alles naar computers van een bedrijf (de cloud). Een apparaat dat alleen in je eigen wifi werkt, houdt je gegevens thuis en blijft werken als het bedrijf stopt.", "Many smart devices send everything to a company’s computers (the cloud). A device that only works in your own wifi keeps your data at home and keeps working if the company stops."],
  kaarten: [
    {
      kop: ["Wat is de cloud?", "What is the cloud?"],
      tekst: ["De cloud klinkt als iets in de lucht, maar het zijn gewoon computers van een bedrijf, in een grote hal ergens anders. Bedien je een slimme lamp met een app, dan gaat je opdracht vaak eerst naar zo’n computer en dan pas terug naar je lamp. Vaak merk je daar niets van, want het duurt maar een fractie van een seconde. Toch is het een vreemde omweg, als je bedenkt dat jij en de lamp in dezelfde kamer zijn.", "The cloud sounds like something in the sky, but it is just a company’s computers, in a big hall somewhere else. If you control a smart lamp with an app, your instruction often goes to such a computer first and only then back to your lamp. Often you notice nothing, because it only takes a fraction of a second. Still, it is a strange detour, when you consider that you and the lamp are in the same room."],
      bouwer: ["Een cloud is een verzameling servers in een datacentrum. Veel slimme apparaten zijn gebouwd rond zo’n server: de app praat met de server, en de server met het apparaat. Daardoor werkt het ook als je niet thuis bent.", "A cloud is a collection of servers in a data centre. Many smart devices are built around such a server: the app talks to the server, and the server talks to the device. That is why it also works when you are not at home."],
      maker: ["Bij een cloudapparaat houdt het apparaat een verbinding open met de server van de fabrikant; opdrachten en metingen lopen via die server. Dat lost het bereiken van huis van buitenaf op, maar maakt het apparaat afhankelijk van internet en van het bedrijf.", "With a cloud device, the device keeps a connection open to the maker’s server; instructions and readings go through that server. That solves reaching your home from outside, but makes the device depend on the internet and on the company."]
    },
    {
      kop: ["Waarom dat uitmaakt", "Why that matters"],
      tekst: ["Gaat alles via een bedrijf, dan weet dat bedrijf wanneer je thuis bent, hoe warm je huis is of wat er voor je deur gebeurt. Valt het internet weg, of stopt het bedrijf, dan doet je slimme apparaat soms niets meer. Dat hoeft niet erg te zijn, maar het is wel een keuze. Vraag jezelf af of je het prettig zou vinden als een vreemde zo’n lijstje over jouw week had liggen.", "If everything goes through a company, that company knows when you are home, how warm your house is or what happens at your front door. If the internet goes down, or the company stops, your smart device sometimes does nothing any more. That need not be bad, but it is a choice. Ask yourself whether you would like a stranger to have such a list about your week."],
      bouwer: ["Gegevens over je huis zeggen veel over je leven: wanneer je opstaat, wanneer je weg bent. Bij een cloudapparaat bewaart een bedrijf die gegevens. Er zijn apparaten die niet meer werkten nadat de fabrikant zijn servers uitzette.", "Data about your home says a lot about your life: when you get up, when you are away. With a cloud device, a company stores that data. There are devices that stopped working after the maker switched off its servers."],
      maker: ["Privacy, beschikbaarheid en levensduur hangen bij een cloudapparaat af van de fabrikant. In Europa beschermt de AVG je persoonsgegevens, maar een lek of overname blijft mogelijk. Lokale besturing beperkt hoeveel gegevens het huis überhaupt verlaten.", "With a cloud device, privacy, availability and lifetime depend on the maker. In Europe the GDPR protects your personal data, but a leak or takeover remains possible. Local control limits how much data leaves the house in the first place."]
    },
    {
      kop: ["Zelf houden, zelf beveiligen", "Keep it yourself, secure it yourself"],
      tekst: ["Je ESP32 werkt alleen in je eigen wifi. Je gegevens blijven thuis en het werkt ook zonder internet. Maar dan ben jij ook degene die het beveiligt: een goed wifi-wachtwoord, en het bordje niet open zetten naar het internet. Het is als zelf koken in plaats van bestellen: het kost meer moeite, maar je weet precies wat erin zit. Zet ook een ander wachtwoord op het bordje dan je ergens anders gebruikt.", "Your ESP32 only works in your own wifi. Your data stays at home and it also works without internet. But then you are also the one who secures it: a good wifi password, and not opening the board up to the internet. It is like cooking yourself instead of ordering in: it takes more effort, but you know exactly what is in it. Also give the board a different password from the ones you use elsewhere."],
      bouwer: ["Een apparaat in je eigen netwerk is alleen te bereiken door wie in je wifi zit. Zet het wachtwoord van je wifi niet in een programma dat je deelt, en maak in de router geen opening naar het bordje. Zo blijft het binnenshuis.", "A device in your own network can only be reached by whoever is on your wifi. Do not put your wifi password in a program you share, and do not open a path to the board in the router. That way it stays indoors."],
      maker: ["Lokaal betekent: geen poort doorgestuurd in de router, geheimen (wifi-wachtwoord) in een apart bestand dat je niet deelt, en bij voorkeur een apart gastnetwerk voor slimme apparaten. Wil je van buiten bij, gebruik dan een VPN naar huis in plaats van een open poort.", "Local means: no port forwarded in the router, secrets (wifi password) in a separate file you do not share, and preferably a separate guest network for smart devices. If you want access from outside, use a VPN to your home instead of an open port."]
    },
    {
      kop: ["Een voorbeeld: een deurbel met camera", "An example: a doorbell with a camera"],
      tekst: ["Een slimme deurbel met camera stuurt vaak elke beweging voor je deur naar de computers van de fabrikant. Daar worden de beelden bewaard, soms maandenlang, en jij kijkt via de app. Een deurbel die thuis werkt, bewaart de beelden op een kaartje of een computer in huis. Je ziet hetzelfde, maar de beelden verlaten je huis niet. Kijk op de doos of dat kan.", "A smart doorbell with a camera often sends every movement in front of your door to the manufacturer’s computers. The images are kept there, sometimes for months, and you watch through the app. A doorbell that works at home keeps the images on a card or a computer in the house. You see the same, but the images never leave your home. Check the box to see whether that is possible."],
      bouwer: ["Bij de clouddeurbel gaat elk beeld over internet naar een datacenter; het bedrijf beheert de opslag en wie erbij kan. Bij een deurbel die thuis werkt, blijft alles in je eigen netwerk. Wil je van buiten kijken, dan heb je een veilige verbinding naar huis nodig.", "With the cloud doorbell every image goes over the internet to a data centre; the company manages the storage and who can get at it. With a doorbell that works at home, everything stays in your own network. If you want to watch from outside, you need a secure connection home."],
      maker: ["Ook versleuteld in de cloud houdt de fabrikant vaak zelf de sleutel. Sommige systemen versleutelen van begin tot eind, zodat alleen jouw apparaten de sleutel hebben. Let er ook op wat je filmt: voor beelden van de openbare stoep gelden regels voor privacy.", "Even encrypted in the cloud, the manufacturer often keeps the key itself. Some systems encrypt end to end, so only your devices have the key. Also pay attention to what you film: rules on privacy apply to images of the public pavement."]
    },
    {
      kop: ["Als een bedrijf stopt", "When a company stops"],
      tekst: ["Het gebeurt echt: een bedrijf houdt op, of besluit een oud product niet meer te ondersteunen. Dan gaan de servers uit, en apparaten die alles via die servers deden, doen niets meer. Een lamp of thermostaat die ook zonder internet werkt, blijft gewoon werken. Vraag dus voor je iets koopt niet alleen wat het kan, maar ook wat er overblijft als de maker er morgen niet meer is.", "It really happens: a company closes down, or decides to stop supporting an old product. Then the servers go off, and devices that did everything through those servers stop working. A lamp or thermostat that also works without the internet simply keeps working. So before you buy something, ask not only what it can do, but also what is left if the maker is gone tomorrow."],
      bouwer: ["Een apparaat dat zonder server van de fabrikant niets kan, is afhankelijk van de cloud. Kies liever apparaten die je ook thuis kunt besturen, via een open afspraak, zodat andere apps of je eigen bordje ze ook kunnen bedienen.", "A device that can do nothing without the manufacturer’s server depends on the cloud. Prefer devices that you can also control at home, through an open agreement, so other apps or your own board can operate them too."],
      maker: ["Open standaarden zoals Matter, Zigbee en MQTT laten apparaten van verschillende merken thuis met elkaar praten. Met een eigen thuisserver bundel je alles zonder cloud. Updates voor de beveiliging blijven wel nodig, dus houd ook die server bij.", "Open standards such as Matter, Zigbee and MQTT let devices from different brands talk to each other at home. With your own home server you bring everything together without the cloud. Security updates are still needed, so keep that server up to date too."]
    }
  ],
  proef: {
    w: "pv-cloud",
    kop: ["Thuis of naar buiten?", "At home or outside?"],
    tekst: ["Hier zie je slimme apparaten. Kies bij elk of de gegevens in huis blijven of naar een bedrijf gaan.", "Here you see smart devices. For each one, choose whether the data stays at home or goes to a company."],
    opdracht: ["Zet alle zes de apparaten op de goede plek.", "Put all six devices in the right place."]
  },
  vragen: [
    {
      q: ["Wat is de cloud?", "What is the cloud?"],
      opts: [
        ["Computers van een bedrijf, ergens anders", "A company’s computers, somewhere else"],
        ["Een soort wolk in de lucht die wifi doorgeeft", "A kind of cloud in the sky that passes on wifi"],
        ["Het extra geheugen in je eigen telefoon", "The extra memory in your own phone"],
        ["Een kabel die alle huizen in de straat verbindt", "A cable that links all the houses in the street"]
      ],
      a: 0,
      why: ["De cloud klinkt als lucht, maar het zijn gewone computers in een datacentrum.", "The cloud sounds like air, but it is ordinary computers in a data centre."]
    },
    {
      q: ["Wat kan er gebeuren met een slim apparaat dat alleen via de cloud werkt?", "What can happen with a smart device that only works through the cloud?"],
      opts: [
        ["Het doet niets meer als het bedrijf zijn computers uitzet", "It stops working if the company switches off its computers"],
        ["Het wordt vanzelf sneller als het bedrijf groeit", "It gets faster by itself as the company grows"],
        ["Het werkt beter zonder internet, want dan is het rustig", "It works better without internet, as it is quieter then"],
        ["Het kan nooit iets over jou of je huis te weten komen", "It can never find out anything about you or your home"]
      ],
      a: 0,
      why: ["Alles loopt via de computers van het bedrijf. Zonder die computers krijgt het apparaat geen opdrachten meer.", "Everything goes through the company’s computers. Without them the device gets no more instructions."]
    },
    {
      q: ["Je ESP32 werkt alleen in je eigen wifi. Wat moet je zelf goed doen?", "Your ESP32 only works in your own wifi. What must you do well yourself?"],
      opts: [
        ["Een sterk wifi-wachtwoord gebruiken en het niet delen", "Use a strong wifi password and not share it"],
        ["Elke dag de ESP32 vervangen", "Replace the ESP32 every day"],
        ["Het bordje aan het internet hangen voor iedereen", "Open the board up to everyone on the internet"],
        ["De router uitzetten", "Switch the router off"]
      ],
      a: 0,
      why: ["Wie in je wifi komt, kan bij het bordje. Een goed wachtwoord houdt anderen buiten.", "Whoever gets onto your wifi can reach the board. A good password keeps others out."]
    }
  ],
  kern: [
    ["De cloud is gewoon computers van een bedrijf, ergens anders.", "The cloud is simply a company’s computers, somewhere else."],
    ["Gaat alles via zo’n bedrijf, dan weet het veel over je huis, en zonder internet werkt het niet.", "If everything goes through such a company, it knows a lot about your home, and without internet it does not work."],
    ["Een apparaat dat alleen in je eigen wifi werkt, houdt je gegevens thuis.", "A device that only works on your own Wi-Fi keeps your data at home."]
  ]
});
