import { les } from '../../les';

export default les({
  slug: "net-een-pagina-opvragen",
  titel: ["Een pagina opvragen", "Asking for a page"],
  doel: ["Ontdek wat je browser precies vraagt als je een pagina opent, en wat de getallen betekenen die de server terugzegt.", "Discover exactly what your browser asks when you open a page, and what the numbers mean that the server says back."],
  leer: ["Als je browser het nummer van de server kent, stuurt hij een korte vraag: geef me deze pagina. De server antwoordt met een statuscode, een getal dat zegt hoe het ging, zoals 200 voor goed of 404 voor niet gevonden, en daarna de pagina zelf. In die pagina staan verwijzingen naar plaatjes en opmaak, en voor elk daarvan stelt de browser een nieuwe vraag. Zo kost één pagina vaak tientallen vragen.", "Once your browser knows the server’s number, it sends a short request: give me this page. The server answers with a status code, a number that says how it went, such as 200 for fine or 404 for not found, and then the page itself. That page contains links to pictures and styling, and for each the browser makes a new request. That way one page often costs dozens of requests."],
  kaarten: [
    {
      kop: ["Een vraag en een antwoord", "A request and an answer"],
      tekst: ["Je browser stuurt de server een kort bericht: geef me de pagina /lessen. De server stuurt een antwoord terug: eerst een paar regels over het antwoord zelf, dan de pagina. Zo gaat elk bezoek aan een website. Het is als bestellen aan een balie: je zegt wat je wilt, en je krijgt het mee of je hoort waarom het niet kan. Dat gaat zo snel dat je er meestal niets van merkt.", "Your browser sends the server a short message: give me the page /lessen. The server sends an answer back: first a few lines about the answer itself, then the page. Every visit to a website goes like this. It is like ordering at a counter: you say what you want, and you get it or hear why it is not possible. It goes so fast that you usually notice nothing."],
      bouwer: ["Die afspraken heten HTTP. Een vraag begint met een werkwoord, meestal GET (geef me) of POST (hier heb je iets, zoals een ingevuld formulier). Daarna komen kopregels, zoals welke browser je hebt en welke taal je wilt.", "Those agreements are called HTTP. A request starts with a verb, usually GET (give me) or POST (here is something, such as a filled-in form). Then come header lines, such as which browser you have and which language you want."],
      maker: ["Een vraag ziet er zo uit: GET /lessen HTTP/1.1, met daaronder Host: schakel.nl en Accept-Language: nl. HTTP/2 en HTTP/3 sturen hetzelfde, maar ingepakt in kleine blokjes, zodat veel vragen tegelijk over één verbinding kunnen.", "A request looks like this: GET /lessen HTTP/1.1, with below it Host: schakel.nl and Accept-Language: nl. HTTP/2 and HTTP/3 send the same, but packed into small blocks, so many requests can go over one connection at the same time."]
    },
    {
      kop: ["Een getal dat zegt hoe het ging", "A number that says how it went"],
      tekst: ["Het antwoord begint met een getal van drie cijfers. 200 betekent: alles goed, hier is de pagina. 404 betekent: die pagina bestaat hier niet. Begint het met een 5, dan ging er bij de server zelf iets mis. Bij een getal met een 4 klopt er dus iets niet aan wat jij vroeg, bijvoorbeeld een typfout in het adres. Bij een 5 kun jij niets doen, behalve het straks nog eens proberen.", "The answer starts with a three-digit number. 200 means: all fine, here is the page. 404 means: that page does not exist here. If it starts with a 5, something went wrong at the server itself. So with a number starting with 4, something is wrong with what you asked, for instance a typo in the address. With a 5 there is nothing you can do, except try again later."],
      bouwer: ["Dat getal heet de statuscode. Het eerste cijfer zegt de soort: 2 is gelukt, 3 is kijk ergens anders (zoals 301, verhuisd), 4 is een fout van de vrager (zoals 403, je mag niet), 5 is een fout van de server (zoals 500 of 503, te druk).", "That number is called the status code. The first digit says the kind: 2 is success, 3 is look elsewhere (such as 301, moved), 4 is a mistake by the asker (such as 403, not allowed), 5 is a server error (such as 500, or 503, too busy)."],
      maker: ["Bij 301 en 302 geeft de server in de kopregel Location het nieuwe adres mee, en vraagt de browser vanzelf opnieuw. Bij 304 (niet veranderd) mag de browser zijn eigen bewaarde kopie gebruiken: dat scheelt veel versturen.", "With 301 and 302 the server gives the new address in the Location header, and the browser asks again by itself. With 304 (not modified) the browser may use its own stored copy: that saves a lot of sending."]
    },
    {
      kop: ["Eén pagina, veel vragen", "One page, many requests"],
      tekst: ["In een pagina staan verwijzingen naar plaatjes, lettertypes, opmaak en stukjes programma. Voor elk daarvan stelt de browser een nieuwe vraag. Een nieuwssite kost zo al snel honderd vragen, soms bij tien verschillende servers. Daarom zie je bij een trage verbinding eerst de tekst en springen de plaatjes er later in. Elk los stukje komt aan wanneer het klaar is.", "A page contains links to pictures, fonts, styling and bits of program. For each of those the browser makes a new request. A news site easily costs a hundred requests that way, sometimes at ten different servers. That is why on a slow connection you first see the text and the pictures pop in later. Each separate piece arrives when it is ready."],
      heel: ['bouwer'], bouwer: ["De opmaak heet CSS en de stukjes programma JavaScript. In de ontwikkelhulp van je browser (F12, tab Netwerk) zie je elke vraag, met de statuscode, de grootte en hoe lang het duurde.", "The styling is called CSS and the bits of program JavaScript. In your browser’s developer tools (F12, Network tab) you see every request, with the status code, the size and how long it took."],
      maker: ["Om het snel te houden bundelen sites hun bestanden, pakken ze in (gzip, brotli) en zetten ze kopieën dichtbij in een CDN. De browser bewaart veel zelf, zolang de kopregel Cache-Control dat toestaat.", "To keep it fast, sites bundle their files, compress them (gzip, brotli) and put copies close by in a CDN. The browser stores a lot itself, as long as the Cache-Control header allows it."]
    },
    {
      kop: ["Het slotje: dezelfde vraag, versleuteld", "The padlock: the same request, encrypted"],
      tekst: ["Bij een adres met https gaat precies dezelfde vraag over de lijn, maar dan versleuteld. Wie onderweg meekijkt, ziet wel met welke server je praat, maar niet welke pagina je vraagt of wat je invult. Het slotje zegt alleen dat de lijn dicht is, niet dat de site eerlijk is. Ook een oplichter kan een slotje hebben. Kijk dus altijd ook naar de naam zelf.", "With an address with https exactly the same request goes over the line, but encrypted. Whoever listens in on the way does see which server you talk to, but not which page you ask for or what you fill in. The padlock only says that the line is sealed, not that the site is honest. A scammer can have a padlock too. So always look at the name itself as well."],
      bouwer: ["De s staat voor secure. Vóór de eerste vraag spreken browser en server een geheime sleutel af. Bijna alle sites gebruiken nu https, en browsers waarschuwen bij een formulier op een gewone http-pagina.", "The s stands for secure. Before the first request, browser and server agree a secret key. Almost all sites now use https, and browsers warn about a form on a plain http page."],
      maker: ["De naam van de server reist bij het begin van de verbinding meestal nog leesbaar mee (SNI), zodat een server met veel sites weet welke bedoeld is. Encrypted Client Hello versleutelt ook die naam, maar is nog niet overal.", "The server’s name usually still travels readably at the start of the connection (SNI), so a server with many sites knows which one is meant. Encrypted Client Hello encrypts that name too, but is not everywhere yet."]
    },
    {
      kop: ["Een voorbeeld: een oude link", "An example: an old link"],
      tekst: ["Je klikt op een oude link naar een recept. De server zegt 301: verhuisd, kijk op dit nieuwe adres. Je browser vraagt het nieuwe adres en krijgt 200 met het recept. Jij ziet alleen dat het recept verschijnt. Er gingen dus twee vragen heen en twee antwoorden terug, in minder dan een halve seconde. Zo blijft een link van tien jaar geleden toch werken, zolang iemand die verwijzing laat staan.", "You click an old link to a recipe. The server says 301: moved, look at this new address. Your browser asks for the new address and gets 200 with the recipe. You only see the recipe appear. So two questions went out and two answers came back, in less than half a second. That way a link from ten years ago still works, as long as someone leaves that referral in place."],
      bouwer: ["Was het recept helemaal weg, dan had de server 404 gezegd, met een eigen foutpagina. Een zoekmachine die 404 ziet, haalt de pagina na een tijdje uit de resultaten; bij 301 neemt hij het nieuwe adres over.", "If the recipe had gone completely, the server would have said 404, with its own error page. A search engine that sees 404 removes the page from its results after a while; with 301 it takes over the new address."],
      maker: ["Een 404 is dus een antwoord van een werkende server. Komt er helemaal geen antwoord, dan is er geen statuscode, maar een time-out van de browser: dan ligt het aan het netwerk of de server zelf.", "So a 404 is an answer from a working server. If no answer comes at all, there is no status code, but a browser time-out: then it is the network or the server itself."]
    },
    {
      kop: ["Veel vragen over één lijn", "Many questions over one line"],
      tekst: ["Vroeger kon een browser over één verbinding maar één vraag tegelijk stellen. Moest hij honderd plaatjes hebben, dan opende hij zes verbindingen naast elkaar en wachtte hij steeds op het volgende antwoord. Eén groot plaatje kon de rest dan ophouden, zoals een vrachtwagen op een smalle weg. Daar kwam later een slimmere manier voor. En dat bij elke pagina.", "In the past a browser could only ask one question at a time over one connection. If it needed a hundred images, it opened six connections side by side and kept waiting for the next answer. One big image could then hold up the rest, like a lorry on a narrow road. Later a smarter way was found. And that on every page."],
      bouwer: ["Nieuwere versies knippen alle antwoorden in kleine stukjes en vlechten ze door elkaar over één verbinding. Elk stukje zegt bij welk antwoord het hoort. Zo komen kleine dingen niet meer achter een groot bestand te staan. De browser kan ook zeggen wat voorrang heeft, zoals de opmaak eerst en de plaatjes onderaan later.", "Newer versions cut all the answers into small pieces and weave them through each other over one connection. Each piece says which answer it belongs to. That way small things no longer get stuck behind a big file. The browser can also say what has priority, such as the styling first and the images at the bottom later."],
      maker: ["HTTP/1.1 heeft één openstaand verzoek per verbinding (head-of-line blocking); browsers openden zes verbindingen per server. HTTP/2 multiplext streams met binaire frames en comprimeert kopregels (HPACK). Pakketverlies op TCP houdt dan nog alle streams op; HTTP/3 op QUIC lost dat op doordat verlies alleen de getroffen stream vertraagt.", "HTTP/1.1 has one outstanding request per connection (head-of-line blocking); browsers opened six connections per server. HTTP/2 multiplexes streams with binary frames and compresses header lines (HPACK). Packet loss on TCP then still holds up all streams; HTTP/3 on QUIC solves that because loss only delays the stream it hits."]
    },
    {
      kop: ["Wat je browser over zichzelf vertelt", "What your browser says about itself"],
      tekst: ["Bij elke vraag vertelt je browser de server een paar dingen erbij: welke browser het is, welke talen je wilt lezen en welke soorten bestanden hij snapt. Daarom krijg je een Nederlandse pagina als je browser op Nederlands staat, en een kleinere versie op je telefoon. Handig, maar je geeft dus altijd iets prijs, ook als je niets invult. Dat merk je pas als een site je onverwacht goed lijkt te kennen.", "With every request your browser tells the server a few extra things: which browser it is, which languages you want to read and which kinds of files it understands. That is why you get a Dutch page when your browser is set to Dutch, and a smaller version on your phone. Handy, but it means you always give something away, even if you fill in nothing. You only notice when a site seems to know you surprisingly well."],
      bouwer: ["Al die kleine dingen samen, plus je schermgrootte, je lettertypes en je tijdzone, maken je browser bijna uniek. Een site kan je daaraan herkennen, ook zonder cookie. Daarom maken browsers die details steeds vager: ze sturen minder precieze versienummers en geven vaker hetzelfde antwoord als veel andere browsers.", "All those little things together, plus your screen size, your fonts and your time zone, make your browser almost unique. A site can recognise you by that, even without a cookie. That is why browsers make those details more and more vague: they send less precise version numbers and more often give the same answer as many other browsers."],
      maker: ["Kopregels zijn onder meer User-Agent, Accept-Language en Accept. Het herkennen aan zulke kenmerken heet browser-fingerprinting. Chrome bevriest delen van de User-Agent en biedt details alleen op verzoek via Client Hints. Safari en Firefox maken kenmerken als lettertypelijsten en canvas-uitvoer bewust gelijk of ruizig om fingerprinting te bemoeilijken.", "Header lines include User-Agent, Accept-Language and Accept. Recognising people by such traits is called browser fingerprinting. Chrome freezes parts of the User-Agent and only offers details on request through Client Hints. Safari and Firefox deliberately make traits such as font lists and canvas output uniform or noisy to make fingerprinting harder."]
    }
  ],
  proef: {
    w: "status",
    kop: ["Proefje: welke code zegt de server?", "Try it: which code does the server say?"],
    tekst: ["Kies bij elk antwoord van de server de statuscode die erbij hoort.", "For each answer from the server, choose the status code that goes with it."],
    opdracht: ["Kies bij elk antwoord de goede statuscode.", "Choose the right status code for each answer."]
  },
  vragen: [
    {
      q: ["Wat betekent statuscode 404?", "What does status code 404 mean?"],
      opts: [
        ["De pagina bestaat niet op dit adres", "The page does not exist at this address"],
        ["De server is helemaal uitgevallen", "The server has completely failed"],
        ["De pagina is versleuteld verstuurd", "The page was sent encrypted"],
        ["Je internet is te traag voor de pagina", "Your internet is too slow for the page"]
      ],
      a: 0,
      why: ["Een 4 aan het begin is een fout aan de kant van de vrager.", "A 4 at the start is a mistake on the asker’s side."]
    },
    {
      q: ["Waarom kost één pagina vaak tientallen vragen?", "Why does one page often cost dozens of requests?"],
      opts: [
        ["Elk plaatje en elk stukje opmaak is een eigen vraag", "Every picture and every piece of styling is its own request"],
        ["De server stuurt de pagina in tientallen talen", "The server sends the page in dozens of languages"],
        ["Elke letter wordt apart opgevraagd", "Every letter is requested separately"],
        ["De browser vraagt alles tien keer voor de zekerheid", "The browser asks for everything ten times to be sure"]
      ],
      a: 0,
      why: ["De pagina verwijst naar andere bestanden, en die vraagt de browser ook.", "The page refers to other files, and the browser asks for those too."]
    },
    {
      q: ["Wat ziet iemand die meekijkt bij een https-pagina?", "What does someone listening in see with an https page?"],
      opts: [
        ["Met welke server je praat", "Which server you talk to"],
        ["Hoeveel gegevens er gaan", "How much data goes"],
        ["Welke pagina je opvraagt", "Which page you request"],
        ["Wat je in een formulier typt", "What you type into a form"]
      ],
      a: [0, 1],
      why: ["De inhoud is versleuteld, maar niet met wie je praat.", "The content is encrypted, but not who you talk to."],
      kind: "multiple"
    }
  ],
  kern: [
    ["De browser vraagt een pagina op, en de server antwoordt met een statuscode en de pagina zelf.", "The browser requests a page, and the server answers with a status code and the page itself."],
    ["Aan het eerste cijfer zie je hoe het ging: 2 goed, 3 verhuisd, 4 jouw kant, 5 de kant van de server.", "The first digit shows how it went: 2 fine, 3 moved, 4 your side, 5 the server’s side."],
    ["Voor elk plaatje en elk stukje opmaak stelt de browser een nieuwe vraag.", "For every picture and every piece of styling the browser asks a new question."]
  ]
});
