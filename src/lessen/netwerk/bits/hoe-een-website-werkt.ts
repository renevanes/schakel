import { les } from '../../les.ts';

export default les({
  slug: "net-hoe-een-website-werkt",
  titel: ["Hoe een website werkt", "How a website works"],
  doel: ["Volg wat er gebeurt tussen het typen van een adres en de pagina op je scherm.", "Follow what happens between typing an address and the page on your screen."],
  leer: ["Een website staat op een computer ergens anders: een server. Je browser zoekt eerst op welk nummer bij het adres hoort, vraagt de server dan om de pagina, en krijgt tekst, plaatjes en opmaak terug. Daarvan tekent hij de pagina op je scherm.", "A website lives on a computer somewhere else: a server. Your browser first looks up which number belongs to the address, then asks the server for the page, and gets text, pictures and layout back. From those it draws the page on your screen."],
  kaarten: [
    {
      kop: ["Een computer die wacht op vragen", "A computer that waits for questions"],
      tekst: ["Een website staat op een computer die dag en nacht aanstaat en wacht op vragen: een server. Je browser, het programma waarmee je websites bekijkt, stelt de vragen. De server stuurt het antwoord. Een website is een verzameling webpagina’s die bij elkaar horen. Bij een kleine site is dat soms één computer, bij een grote zijn het er duizenden die het werk verdelen. Voor jou lijkt het steeds dezelfde.", "A website lives on a computer that is on day and night, waiting for questions: a server. Your browser, the program you view websites with, asks the questions. The server sends the answer. A website is a set of web pages that belong together. For a small site that is sometimes one computer, for a big one it is thousands sharing the work. To you it always seems the same one."],
      bouwer: ["De browser heet de client: de klant die iets vraagt. Eén server kan duizenden clients tegelijk helpen, omdat elke vraag maar een fractie van een seconde kost.", "The browser is called the client: the customer that asks for something. One server can help thousands of clients at once, because each question costs only a fraction of a second."],
      maker: ["Grote websites staan niet op één server, maar op honderden tegelijk, verspreid over de wereld. Je komt dan bij de server die het dichtst bij je staat.", "Big websites do not live on one server, but on hundreds at once, spread across the world. You then reach the server nearest to you."]
    },
    {
      kop: ["Van naam naar nummer", "From name to number"],
      tekst: ["Computers op het internet vinden elkaar met nummers, zoals een huisadres. Een naam als schakel.nl is voor mensen. Daarom zoekt je browser eerst in het adresboek van het internet op welk nummer bij die naam hoort. Zo’n naam heet een domeinnaam. Het hele adres dat je intypt, met de pagina erachter, heet een webadres (URL). Eén foute letter, en je komt ergens anders uit.", "Computers on the internet find each other by numbers, like a house address. A name like schakel.nl is for people. That is why your browser first looks up in the address book of the internet which number belongs to that name. Such a name is called a domain name. The whole address you type, with the page after it, is called a web address (URL). One wrong letter, and you end up somewhere else."],
      bouwer: ["Dat adresboek heet DNS. Je computer vraagt het aan een DNS-server, meestal bij je provider, en onthoudt het antwoord een tijdje. De volgende keer gaat het dan sneller.", "That address book is called DNS. Your computer asks a DNS server, usually at your provider, and remembers the answer for a while. The next time it is then faster."],
      maker: ["Het adresboek is verdeeld: een server weet wie alle namen op .nl kent, die weet wie schakel.nl kent. Zo hoeft geen enkele server alle namen van de wereld te onthouden.", "The address book is shared out: one server knows who knows all the names ending in .nl, that one knows who knows schakel.nl. That way no single server has to remember all the names in the world."]
    },
    {
      kop: ["Vraag en antwoord", "Question and answer"],
      tekst: ["Je browser stuurt de server een korte vraag: geef me deze pagina. De server stuurt de tekst van de pagina terug, in pakketjes. In die tekst staat ook welke plaatjes en welke opmaak erbij horen. Die vraagt de browser daarna op. Vaak zit er ook een programma bij in de programmeertaal JavaScript. Dat draait in je browser, zodat een knop iets doet zonder dat de pagina opnieuw laadt.", "Your browser sends the server a short question: give me this page. The server sends back the text of the page, in packets. That text also says which pictures and which layout belong with it. The browser then asks for those. Often there is also a program in the programming language JavaScript. It runs in your browser, so a button does something without the page loading again."],
      bouwer: ["De tekst van een pagina is geschreven in HTML: gewone tekst met labels erin, zoals hier begint een kop en hier staat een plaatje. Een pagina bestaat vaak uit tientallen losse bestanden.", "The text of a page is written in HTML: ordinary text with labels in it, such as a heading starts here and a picture goes here. A page often consists of dozens of separate files."],
      maker: ["De afspraak voor vraag en antwoord heet HTTP. Een antwoord begint met een getal: 200 is alles goed, 404 is deze pagina bestaat niet. Met het slotje (HTTPS) gaat alles versleuteld.", "The agreement for question and answer is called HTTP. An answer starts with a number: 200 means all fine, 404 means this page does not exist. With the padlock (HTTPS) everything goes encrypted."]
    },
    {
      kop: ["De browser tekent", "The browser draws"],
      tekst: ["Als alles binnen is, bouwt je browser de pagina op: tekst op de goede plek, in de goede letter en kleur, met de plaatjes ertussen. Kan een pagina ook iets doen, zoals een knop die reageert, dan zit daar een klein programmaatje bij. Dat gaat op elk scherm anders: op een telefoon komt alles onder elkaar, op een laptop naast elkaar. Dezelfde pagina kan er bij jou dus anders uitzien dan bij iemand anders.", "When everything has arrived, your browser builds the page: text in the right place, in the right font and colour, with the pictures in between. If a page can also do something, like a button that responds, there is a small program with it. This differs per screen: on a phone everything goes below each other, on a laptop side by side. So the same page can look different on your screen than on someone else’s."],
      bouwer: ["Dat programmaatje draait in je eigen browser, niet op de server. Schakel werkt zo: na de eerste keer laden kan het zelfs zonder internet, omdat alles al op je apparaat staat.", "That little program runs in your own browser, not on the server. Schakel works like that: after loading the first time, it even works without internet, because everything is already on your device."],
      maker: ["De browser leest de HTML, maakt er een boom van onderdelen van, past de opmaak toe en rekent uit waar alles komt. Dat gebeurt opnieuw als je het venster smaller maakt.", "The browser reads the HTML, turns it into a tree of parts, applies the layout and works out where everything goes. That happens again when you make the window narrower."]
    },
    {
      kop: ["Een voorbeeld: het weer opzoeken", "An example: looking up the weather"],
      tekst: ["Je typt het adres van een weersite. Je browser vraagt eerst het nummer bij die naam op, en stuurt dan de vraag om de pagina. Er komt tekst terug, daarna een stuk of twintig plaatjes, de opmaak en een programmaatje dat de regenkaart laat bewegen. Binnen een seconde staat alles op je scherm. Klik je daarna op een andere stad, dan hoeft alleen dat ene stukje nieuw opgehaald te worden.", "You type the address of a weather site. Your browser first looks up the number for that name, and then sends the request for the page. Text comes back, then twenty or so pictures, the layout and a small program that makes the rain map move. Within a second everything is on your screen. If you then click on another town, only that one part has to be fetched again."],
      bouwer: ["Elk plaatje is een eigen vraag aan de server. Een pagina met veel plaatjes doet dus tientallen vragen. Daarom laadt een pagina soms in stukjes: eerst de tekst, dan de plaatjes.", "Every picture is a separate request to the server. So a page with many pictures makes dozens of requests. That is why a page sometimes loads in pieces: first the text, then the pictures."],
      maker: ["In de ontwikkelaarshulp van je browser (F12, tabblad Netwerk) zie je elke vraag apart, met hoe groot het antwoord is en hoeveel milliseconden het duurde. Een gewone pagina doet er al snel vijftig tot honderd.", "In your browser’s developer tools (F12, Network tab) you see every request separately, with how big the answer is and how many milliseconds it took. An ordinary page easily makes fifty to a hundred."]
    },
    {
      kop: ["Eerst een handdruk", "First a handshake"],
      tekst: ["Voordat je browser de pagina kan vragen, moeten browser en server elkaar eerst begroeten. Ze spreken af dat ze verbonden zijn, en daarna spreken ze een geheime sleutel af voor het slotje. Elk heen-en-weer kost tijd, want het signaal moet echt de hele weg afleggen. Naar een server in Amerika is dat zo een tiende seconde. Dat gebeurt vóór je ook maar één letter ziet.", "Before your browser can ask for the page, browser and server first have to greet each other. They agree that they are connected, and then they agree on a secret key for the padlock. Every back-and-forth costs time, because the signal really has to travel the whole way. To a server in America that is easily a tenth of a second. That happens before you see a single letter."],
      bouwer: ["Daarom zijn de afspraken steeds korter gemaakt. Vroeger kostte het drie keer heen en weer voordat de eerste vraag weg kon. Nu vaak nog één keer, en bij een server die je al kent soms nul: dan stuurt je browser de vraag meteen mee met de begroeting. Voor jou voelt de site daardoor sneller, ook al is de lijn niet sneller.", "That is why the agreements have been made shorter and shorter. In the past it took three trips back and forth before the first request could leave. Now it is often one, and with a server you already know sometimes zero: then your browser sends the request straight away with the greeting. To you the site feels faster, even though the line is not."],
      maker: ["Klassiek: een TCP-handdruk (SYN, SYN-ACK, ACK) plus twee rondes TLS 1.2. TLS 1.3 brengt de sleutelafspraak terug tot één ronde, en met hervatting nul (0-RTT, met risico op herhaalde vragen). HTTP/3 draait op QUIC over UDP en voegt de transportverbinding en de sleutelafspraak samen tot één ronde.", "Classic: a TCP handshake (SYN, SYN-ACK, ACK) plus two rounds of TLS 1.2. TLS 1.3 cuts the key agreement to one round, and with resumption to zero (0-RTT, at the risk of replayed requests). HTTP/3 runs on QUIC over UDP and merges the transport connection and the key agreement into one round."]
    },
    {
      kop: ["Wat de browser al heeft", "What the browser already has"],
      tekst: ["Het logo van een site verandert bijna nooit. Toch zou je browser het bij elk bezoek opnieuw kunnen ophalen. Dat doet hij niet: hij bewaart wat hij eerder kreeg in een eigen voorraadkast op je apparaat. Bij elk plaatje of stukje opmaak zegt de server erbij hoe lang de browser het mag bewaren. Zie je een oude versie van een pagina, dan zit dat vaak daarin. Opnieuw laden helpt dan.", "The logo of a site almost never changes. Still your browser could fetch it again on every visit. It does not: it keeps what it got earlier in its own pantry on your device. With every image or piece of styling the server says how long the browser may keep it. If you see an old version of a page, that is often why. Reloading then helps."],
      bouwer: ["Is die tijd voorbij, dan vraagt de browser: is het nog hetzelfde als deze versie? Vaak zegt de server alleen: ja, gebruik je eigen kopie. Dat antwoord is piepklein. Daarom laadt een site die je vaak bezoekt veel sneller dan een nieuwe. Wis je de voorraad, dan voelt elke site de eerste keer weer traag.", "When that time is up, the browser asks: is it still the same as this version? Often the server just says: yes, use your own copy. That answer is tiny. That is why a site you visit often loads much faster than a new one. If you clear the store, every site feels slow again the first time."],
      maker: ["Dit is de browsercache. De server stuurt kopregels als Cache-Control: max-age=31536000 (een jaar) en een ETag (entity tag), een vingerafdruk van de versie. Bij hercontrole stuurt de browser If-None-Match met die ETag; klopt hij nog, dan antwoordt de server 304 Not Modified zonder inhoud. Sites zetten vaak een versie in de bestandsnaam om alles lang te mogen bewaren.", "This is the browser cache. The server sends header lines such as Cache-Control: max-age=31536000 (one year) and an ETag (entity tag), a fingerprint of the version. To recheck, the browser sends If-None-Match with that ETag; if it still matches, the server answers 304 Not Modified without content. Sites often put a version in the file name so everything may be kept long."]
    }
  ],
  proef: {
    w: "website",
    kop: ["Van adres tot pagina", "From address to page"],
    tekst: ["Zet de stappen van het typen van een adres tot de pagina op je scherm in de goede volgorde.", "Put the steps from typing an address to the page on your screen in the right order."],
    opdracht: ["Zet alle zes de stappen in de goede volgorde.", "Put all six steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom zoekt je browser eerst een nummer op bij het adres?", "Why does your browser first look up a number for the address?"],
      opts: [
        ["Computers op het internet vinden elkaar met nummers", "Computers on the internet find each other by numbers"],
        ["Om te kijken of de site echt is, want een nepsite heeft geen nummer", "To check the site is real, as a fake site has no number"],
        ["Om de pagina sneller te tekenen, want een nummer tekent vlotter", "To draw the page faster, as a number draws more quickly"],
        ["Om de taal te kiezen, want elk land heeft zijn eigen nummer", "To choose the language, as each country has its own number"]
      ],
      a: 0,
      why: ["Een naam is voor mensen, het nummer voor computers.", "A name is for people, the number for computers."]
    },
    {
      q: ["Wat stuurt de server terug als je om een pagina vraagt?", "What does the server send back when you ask for a page?"],
      opts: [
        ["De tekst van de pagina, met wat er nog bij hoort", "The text of the page, with what else belongs to it"],
        ["Een kant-en-klare foto van de hele pagina", "A ready-made photo of the whole page"],
        ["Alleen de plaatjes, want de tekst heeft je browser al", "Only the pictures, as your browser already has the text"],
        ["Het nummer van de pagina uit het adresboek", "The number of the page from the address book"]
      ],
      a: 0,
      why: ["Plaatjes en opmaak vraagt de browser daarna op.", "The browser asks for pictures and layout afterwards."]
    },
    {
      q: ["Waar draait het programmaatje van een knop op een pagina?", "Where does the little program of a button on a page run?"],
      opts: [
        ["In je eigen browser", "In your own browser"],
        ["Op de server", "On the server"],
        ["In het adresboek", "In the address book"],
        ["In de router", "In the router"]
      ],
      a: 0,
      why: ["Daarom kan een site soms zonder internet blijven werken.", "That is why a site can sometimes keep working without internet."]
    }
  ],
  kern: [
    ["Een website staat op een server die op vragen wacht.", "A website lives on a server that waits for questions."],
    ["Je browser zoekt eerst het nummer bij de naam op.", "Your browser first looks up the number for the name."],
    ["De server stuurt tekst, plaatjes en opmaak; je browser tekent de pagina.", "The server sends text, pictures and layout; your browser draws the page."]
  ]
});
