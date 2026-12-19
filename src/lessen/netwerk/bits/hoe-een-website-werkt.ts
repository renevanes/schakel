import { les } from '../../les';

export default les({
  slug: "net-hoe-een-website-werkt",
  titel: ["Hoe een website werkt", "How a website works"],
  doel: ["Volg wat er gebeurt tussen het typen van een adres en de pagina op je scherm.", "Follow what happens between typing an address and the page on your screen."],
  leer: ["Een website staat op een computer ergens anders: een server. Je browser zoekt eerst op welk nummer bij het adres hoort, vraagt de server dan om de pagina, en krijgt tekst, plaatjes en opmaak terug. Daarvan tekent hij de pagina op je scherm.", "A website lives on a computer somewhere else: a server. Your browser first looks up which number belongs to the address, then asks the server for the page, and gets text, pictures and layout back. From those it draws the page on your screen."],
  kaarten: [
    {
      kop: ["Een computer die wacht op vragen", "A computer that waits for questions"],
      tekst: ["Een website staat op een computer die dag en nacht aanstaat en wacht op vragen: een server. Je browser, het programma waarmee je websites bekijkt, stelt de vragen. De server stuurt het antwoord. Een website is een verzameling webpagina’s die bij elkaar horen.", "A website lives on a computer that is on day and night, waiting for questions: a server. Your browser, the program you view websites with, asks the questions. The server sends the answer. A website is a set of web pages that belong together."],
      bouwer: ["De browser heet de client: de klant die iets vraagt. Eén server kan duizenden clients tegelijk helpen, omdat elke vraag maar een fractie van een seconde kost.", "The browser is called the client: the customer that asks for something. One server can help thousands of clients at once, because each question costs only a fraction of a second."],
      maker: ["Grote websites staan niet op één server, maar op honderden tegelijk, verspreid over de wereld. Je komt dan bij de server die het dichtst bij je staat.", "Big websites do not live on one server, but on hundreds at once, spread across the world. You then reach the server nearest to you."]
    },
    {
      kop: ["Van naam naar nummer", "From name to number"],
      tekst: ["Computers op het internet vinden elkaar met nummers, zoals een huisadres. Een naam als schakel.nl is voor mensen. Daarom zoekt je browser eerst in het adresboek van het internet op welk nummer bij die naam hoort. Zo’n naam heet een domeinnaam. Het hele adres dat je intypt, met de pagina erachter, heet een webadres (URL).", "Computers on the internet find each other by numbers, like a house address. A name like schakel.nl is for people. That is why your browser first looks up in the address book of the internet which number belongs to that name. Such a name is called a domain name. The whole address you type, with the page after it, is called a web address (URL)."],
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
      tekst: ["Als alles binnen is, bouwt je browser de pagina op: tekst op de goede plek, in de goede letter en kleur, met de plaatjes ertussen. Kan een pagina ook iets doen, zoals een knop die reageert, dan zit daar een klein programmaatje bij.", "When everything has arrived, your browser builds the page: text in the right place, in the right font and colour, with the pictures in between. If a page can also do something, like a button that responds, there is a small program with it."],
      bouwer: ["Dat programmaatje draait in je eigen browser, niet op de server. Schakel werkt zo: na de eerste keer laden kan het zelfs zonder internet, omdat alles al op je apparaat staat.", "That little program runs in your own browser, not on the server. Schakel works like that: after loading the first time, it even works without internet, because everything is already on your device."],
      maker: ["De browser leest de HTML, maakt er een boom van onderdelen van, past de opmaak toe en rekent uit waar alles komt. Dat gebeurt opnieuw als je het venster smaller maakt.", "The browser reads the HTML, turns it into a tree of parts, applies the layout and works out where everything goes. That happens again when you make the window narrower."]
    },
    {
      kop: ["Een voorbeeld: het weer opzoeken", "An example: looking up the weather"],
      tekst: ["Je typt het adres van een weersite. Je browser vraagt eerst het nummer bij die naam op, en stuurt dan de vraag om de pagina. Er komt tekst terug, daarna een stuk of twintig plaatjes, de opmaak en een programmaatje dat de regenkaart laat bewegen. Binnen een seconde staat alles op je scherm.", "You type the address of a weather site. Your browser first looks up the number for that name, and then sends the request for the page. Text comes back, then twenty or so pictures, the layout and a small program that makes the rain map move. Within a second everything is on your screen."],
      bouwer: ["Elk plaatje is een eigen vraag aan de server. Een pagina met veel plaatjes doet dus tientallen vragen. Daarom laadt een pagina soms in stukjes: eerst de tekst, dan de plaatjes.", "Every picture is a separate request to the server. So a page with many pictures makes dozens of requests. That is why a page sometimes loads in pieces: first the text, then the pictures."],
      maker: ["In de ontwikkelaarshulp van je browser (F12, tabblad Netwerk) zie je elke vraag apart, met hoe groot het antwoord is en hoeveel milliseconden het duurde. Een gewone pagina doet er al snel vijftig tot honderd.", "In your browser’s developer tools (F12, Network tab) you see every request separately, with how big the answer is and how many milliseconds it took. An ordinary page easily makes fifty to a hundred."]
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
