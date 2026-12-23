import { les } from '../../les';

export default les({
  slug: "verhaal-esp32-wifi",
  titel: ["Hoe een bordje op je wifi komt", "How a board joins your wifi"],
  doel: ["Ontdek hoe een bordje via de router een adres krijgt, en hoe je telefoon het een webpagina laat sturen.", "Discover how a board gets an address from the router, and how your phone makes it send a web page."],
  leer: ["Wifi is radio. Je router geeft elk apparaat een adres. Een ESP32 met een eigen webpagina (webserver) stuurt die pagina naar je telefoon als die erom vraagt.", "Wifi is radio. Your router gives every device an address. An ESP32 with its own web page (web server) sends that page to your phone when it asks."],
  kaarten: [
    {
      kop: ["Wifi is radio", "Wifi is radio"],
      tekst: ["Wifi werkt met radiogolven, net als een radio, maar dan heel snel aan en uit. Je router in de meterkast is het middelpunt: elk apparaat in huis praat met de router, en de router geeft de berichten door. Je bordje heeft dus alleen de naam van je wifi en het wachtwoord nodig. Die zet je in het programma, net zoals je ze op een nieuwe telefoon intypt. Daarna gaat het verbinden elke keer vanzelf.", "Wifi works with radio waves, like a radio, but switched on and off very fast. Your router is the centre: every device in the house talks to the router, and the router passes the messages on. So your board only needs the name of your wifi and the password. You put those in the program, just as you type them into a new phone. After that it connects by itself every time."],
      bouwer: ["Wifi stuurt bits via radiogolven van 2,4 of 5 GHz. De router is het centrale punt van je thuisnetwerk. Een apparaat meldt zich aan met de naam van het netwerk en het wachtwoord; daarna versleutelt het alles wat het verstuurt.", "Wifi sends bits through radio waves of 2.4 or 5 GHz. The router is the central point of your home network. A device signs in with the name of the network and the password; after that it encrypts everything it sends."],
      maker: ["Een ESP32-C3 heeft een wifi-radio voor 2,4 GHz (802.11 b/g/n) en een antenne op het bordje. Aanmelden gebeurt met WPA2: het wachtwoord wordt nooit zelf verstuurd, maar gebruikt om sleutels af te spreken waarmee alles versleuteld wordt.", "An ESP32-C3 has a wifi radio for 2.4 GHz (802.11 b/g/n) and an antenna on the board. Signing in uses WPA2: the password itself is never sent, but used to agree on keys with which everything is encrypted."]
    },
    {
      kop: ["Een adres voor elk apparaat", "An address for every device"],
      tekst: ["Zoals elk huis een adres heeft, krijgt elk apparaat in je wifi een adres van de router: vier getallen met puntjes ertussen, zoals 192.168.1.42. Met dat adres weet de router waar een bericht heen moet. Alleen thuis werkt dat adres: bij de buren kan een heel ander apparaat precies hetzelfde nummer hebben. De router onthoudt wie welk adres kreeg, en kan het later ook aan een ander geven.", "Just as every house has an address, every device on your wifi gets an address from the router: four numbers with dots in between, like 192.168.1.42. With that address the router knows where a message has to go. That address only works at home: at the neighbours’ a very different device may have exactly the same number. The router remembers who got which address, and can later give it to another."],
      heel: ['maker'], bouwer: ["Een IP-adres is het adres van een apparaat in een netwerk. Thuis begint het vaak met 192.168. De router deelt adressen uit zodra een apparaat zich aanmeldt. Je ESP32 laat in de shell zien welk adres hij kreeg.", "An IP address is the address of a device in a network. At home it often starts with 192.168. The router hands out addresses as soon as a device signs in. Your ESP32 shows in the shell which address it got."],
      maker: ["De router deelt adressen uit met DHCP, meestal uit een privébereik zoals 192.168.x.x dat niet rechtstreeks vanaf het internet bereikbaar is. Een adres kan na een tijd veranderen; in de router kun je een vast adres aan een apparaat koppelen.", "The router hands out addresses with DHCP, usually from a private range like 192.168.x.x that cannot be reached directly from the internet. An address can change after a while; in the router you can tie a fixed address to a device."]
    },
    {
      kop: ["Het bordje maakt zelf een pagina", "The board makes its own page"],
      tekst: ["Als je een website opent, vraagt je telefoon een pagina op bij een computer ergens anders. Je ESP32 kan zelf zo’n computer zijn. Typ je zijn adres in je browser, dan stuurt het bordje een pagina terug met knoppen en metingen. Je hebt er geen app voor nodig en geen account. Alles wat in huis op je wifi zit en een browser heeft, kan de pagina openen, ook een oude tablet.", "When you open a website, your phone asks a computer somewhere else for a page. Your ESP32 can itself be such a computer. Type its address in your browser and the board sends back a page with buttons and readings. You do not need an app or an account for it. Anything at home that is on your wifi and has a browser can open the page, even an old tablet."],
      bouwer: ["Een programma dat pagina’s uitdeelt heet een webserver. Je telefoon stuurt een verzoek (geef me de pagina), de ESP32 antwoordt met een stukje tekst in HTML. Tik je op een knop, dan stuurt je telefoon een nieuw verzoek, en het bordje zet het lampje aan.", "A program that hands out pages is called a web server. Your phone sends a request (give me the page), the ESP32 answers with a piece of text in HTML. If you tap a button, your phone sends a new request, and the board switches the light on."],
      maker: ["De browser opent een verbinding naar poort 80 en stuurt een HTTP-verzoek zoals GET /aan. De webserver op de ESP32 leest het pad, schakelt de pin en antwoordt met een HTML-pagina. Zonder HTTPS is dat verkeer onversleuteld, dus alleen geschikt binnen je eigen wifi.", "The browser opens a connection to port 80 and sends an HTTP request like GET /on. The web server on the ESP32 reads the path, switches the pin and replies with an HTML page. Without HTTPS that traffic is unencrypted, so it is only suitable within your own wifi."]
    },
    {
      kop: ["Een voorbeeld: een lamp vanaf je telefoon", "An example: a lamp from your phone"],
      tekst: ["Je ESP32 heeft van de router adres 192.168.1.42 gekregen. Op je telefoon typ je dat adres in de browser. Het bordje stuurt een pagina met twee knoppen: Aan en Uit. Tik je op Aan, dan vraagt je telefoon het bordje om de pagina /aan. Het bordje zet de pin aan, het lampje brandt, en het stuurt de pagina opnieuw. Van tik tot licht duurt dat een fractie van een seconde.", "Your ESP32 got the address 192.168.1.42 from the router. On your phone you type that address into the browser. The board sends a page with two buttons: On and Off. Tap On and your phone asks the board for the page /on. The board switches the pin on, the light shines, and it sends the page again. From tap to light that takes a fraction of a second."],
      bouwer: ["Elke knop is een link naar een ander pad op hetzelfde adres. Het pad is het stuk achter het adres, zoals /aan. Het programma op het bordje kijkt welk pad gevraagd wordt, en kiest daarmee wat het doet.", "Every button is a link to a different path on the same address. The path is the part after the address, like /on. The program on the board looks at which path is asked for, and uses that to choose what it does."],
      maker: ["Netter is een POST-verzoek voor iets dat iets verandert, en GET alleen voor opvragen. Anders kan een browser die links alvast laadt per ongeluk je lamp schakelen. Voor metingen die steeds veranderen laat je de pagina elke paar seconden zelf een klein verzoek doen.", "Neater is a POST request for anything that changes something, and GET only for fetching. Otherwise a browser that preloads links might switch your lamp by accident. For readings that keep changing, you let the page make a small request by itself every few seconds."]
    },
    {
      kop: ["Hoe ver komt wifi?", "How far does wifi reach?"],
      tekst: ["Wifi van de router komt meestal door een paar muren, tot zo’n twintig meter binnenshuis. Beton, metaal en water houden het signaal tegen, ook het water in een aquarium of in mensen. Zit je bordje in de schuur, dan valt de verbinding misschien steeds weg. Het bordje kan je vertellen hoe sterk het signaal is. Zo zoek je de goede plek, stap voor stap richting het huis.", "Wifi from the router usually gets through a few walls, up to about twenty metres indoors. Concrete, metal and water block the signal, including the water in a fish tank or in people. If your board is in the shed, the connection may keep dropping. The board can tell you how strong the signal is. That way you find the right spot, step by step towards the house."],
      bouwer: ["De sterkte van het signaal wordt gemeten in dBm, een getal onder nul. Rond −50 is uitstekend, −70 is redelijk, en onder −80 gaan berichten vaak verloren. Elke 3 dBm lager is half zoveel vermogen.", "Signal strength is measured in dBm, a number below zero. Around −50 is excellent, −70 is fair, and below −80 messages often get lost. Every 3 dBm lower is half as much power."],
      maker: ["2,4 gigahertz komt verder door muren dan 5 gigahertz; daarom gebruiken bordjes zoals de ESP32-C3 alleen 2,4. Een extra toegangspunt lost een slecht bereik op. Houd ook de antenne op het bordje vrij van metaal en draden.", "2.4 gigahertz gets through walls further than 5 gigahertz; that is why boards like the ESP32-C3 only use 2.4. An extra access point fixes poor range. Also keep the antenna on the board clear of metal and wires."]
    }
  ],
  proef: {
    w: "pv-wifi",
    kop: ["Van wifi tot webpagina", "From wifi to web page"],
    tekst: ["Zo komt je ESP32 op je wifi en ziet je telefoon zijn pagina. Tik de stappen aan in de goede volgorde.", "This is how your ESP32 joins your wifi and your phone sees its page. Tap the steps in the right order."],
    opdracht: ["Zet alle zes de stappen in de goede volgorde.", "Put all six steps in the right order."]
  },
  vragen: [
    {
      q: ["Wie geeft je ESP32 een adres in je wifi?", "Who gives your ESP32 an address in your wifi?"],
      opts: [
        ["De router", "The router"],
        ["Je telefoon", "Your phone"],
        ["De ESP32 kiest het zelf", "The ESP32 picks it by itself"],
        ["Het bedrijf dat de ESP32 maakte", "The company that made the ESP32"]
      ],
      a: 0,
      why: ["De router deelt adressen uit zodra een apparaat zich aanmeldt.", "The router hands out addresses as soon as a device signs in."]
    },
    {
      q: ["Wat doet een webserver op je ESP32?", "What does a web server on your ESP32 do?"],
      opts: [
        ["Hij stuurt een pagina terug als je telefoon erom vraagt", "It sends a page back when your phone asks for it"],
        ["Hij laadt via de wifi de batterij van je telefoon op", "It charges your phone’s battery over the wifi"],
        ["Hij maakt je wifi sneller door de router te helpen", "It makes your wifi faster by helping the router"],
        ["Hij bewaart al je foto’s zodat je telefoon leeg blijft", "It stores all your photos so your phone stays empty"]
      ],
      a: 0,
      why: ["Je telefoon vraagt, het bordje antwoordt met een pagina met knoppen en metingen.", "Your phone asks, the board answers with a page with buttons and readings."]
    },
    {
      q: ["Waarom heeft elk apparaat in je wifi een eigen adres?", "Why does every device on your wifi have its own address?"],
      opts: [
        ["Zo weet de router waar een bericht heen moet", "That way the router knows where a message has to go"],
        ["Zo is het apparaat sneller dan zonder adres", "That way the device is faster than without one"],
        ["Zo gebruikt het apparaat minder stroom in de wifi", "That way the device uses less power in the wifi"],
        ["Zo kan niemand anders het apparaat zien", "That way nobody else can see the device"]
      ],
      a: 0,
      why: ["Net als bij post: zonder adres kan een bericht niet bezorgd worden.", "Just like post: without an address a message cannot be delivered."]
    }
  ],
  kern: [
    ["Wifi is radio: apparaten praten via de router.", "Wi-Fi is radio: devices talk via the router."],
    ["De router geeft elk apparaat een adres, zoals 192.168.1.42.", "The router gives each device an address, such as 192.168.1.42."],
    ["Een ESP32 kan zelf een webpagina maken en die naar je telefoon sturen: een webserver.", "An ESP32 can make a web page itself and send it to your phone: a web server."]
  ]
});
