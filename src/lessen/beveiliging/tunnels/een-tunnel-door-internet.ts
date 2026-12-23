import { les } from '../../les';

export default les({
  slug: "bev-een-tunnel-door-internet",
  titel: ["Een tunnel door internet", "A tunnel through the internet"],
  doel: ["Ontdek wat een VPN echt doet, waartegen hij beschermt en waartegen niet.", "Discover what a VPN really does, what it protects against and what not."],
  leer: ["Een VPN pakt al je verkeer in een versleuteld pakketje en stuurt het naar één vaste server. Pas daar gaat het het gewone internet op. Wie op hetzelfde wifi zit, ziet alleen dat je met die server praat. Maar de VPN-server ziet nu wel alles wat jouw provider eerst zag, en tegen phishing, virussen of een website die je volgt doet een VPN niets.", "A VPN wraps all your traffic in an encrypted packet and sends it to one fixed server. Only there does it go onto the ordinary internet. Whoever is on the same wifi only sees that you are talking to that server. But the VPN server now does see everything your provider saw before, and against phishing, viruses or a website that tracks you a VPN does nothing."],
  kaarten: [
    {
      kop: ["Een pakketje in een pakketje", "A packet inside a packet"],
      tekst: ["Een VPN stopt elk pakketje dat je computer verstuurt in een nieuw, versleuteld pakketje, met als adres de VPN-server. Onderweg ziet niemand wat erin zit of waar het eigenlijk heen gaat. De server pakt het uit en stuurt het verder. Vergelijk het met een brief in een tweede envelop aan een vriend, die hem voor je op de bus doet. De postbode ziet alleen dat je je vriend schrijft.", "A VPN puts every packet your computer sends inside a new, encrypted packet, addressed to the VPN server. On the way nobody sees what is inside or where it is actually going. The server unpacks it and sends it on. Compare it with a letter inside a second envelope to a friend, who posts it for you. The postman only sees that you are writing to your friend."],
      heel: ['bouwer'], bouwer: ["Dat inpakken heet tunnelen (encapsulation). Op je computer verschijnt een extra, nep-netwerkaansluiting met een eigen IP-adres. Alles wat daarheen gaat, versleutelt de VPN-software en verstuurt hij als gewoon pakketje naar de server.", "That wrapping is called tunnelling (encapsulation). On your computer an extra, virtual network interface appears with its own IP address. Everything sent there, the VPN software encrypts and sends as an ordinary packet to the server."],
      maker: ["Het buitenste pakketje heeft een eigen kop, wat ruimte kost: het binnenste pakketje moet kleiner zijn dan normaal (lagere MTU). Te grote pakketjes worden opgeknipt of weggegooid, een klassieke oorzaak van een VPN die wel verbindt maar waar sommige websites blijven hangen.", "The outer packet has its own header, which costs space: the inner packet must be smaller than normal (lower MTU). Packets that are too large get fragmented or dropped, a classic cause of a VPN that connects but where some websites keep hanging."]
    },
    {
      kop: ["Twee soorten VPN", "Two kinds of VPN"],
      tekst: ["Er zijn twee heel verschillende soorten VPN. Een VPN van je werk brengt je laptop thuis in het netwerk van kantoor, alsof je daar zit. Een VPN-dienst voor thuis stuurt je verkeer via een server in een ander land, zodat websites jouw adres niet zien. De techniek is bij beide bijna gelijk, maar het doel is anders: de eerste laat je ergens binnen, de tweede laat je er anders uitzien.", "There are two very different kinds of VPN. A VPN from work brings your laptop at home into the office network, as if you were sitting there. A VPN service for home sends your traffic via a server in another country, so websites do not see your address. The technique is almost the same for both, but the goal differs: the first lets you in somewhere, the second makes you look different."],
      bouwer: ["De eerste heet een remote-access-VPN, en daarnaast bestaan site-to-site-VPN’s die twee kantoren permanent verbinden. De tweede is een privacy-VPN of commerciële VPN. Technisch lijken ze op elkaar, maar het doel en wie je vertrouwt verschillen.", "The first is called a remote access VPN, and there are also site-to-site VPNs that permanently connect two offices. The second is a privacy VPN or commercial VPN. Technically they look alike, but the purpose and whom you trust differ."],
      maker: ["Bij een werk-VPN kun je kiezen of al het verkeer door de tunnel gaat (full tunnel) of alleen het verkeer naar kantoor (split tunnel). Split tunnel is sneller en ontlast kantoor, maar dan gaat ander verkeer langs de beveiliging van de organisatie heen. Zero trust maakt die keuze grotendeels overbodig.", "With a work VPN you can choose whether all traffic goes through the tunnel (full tunnel) or only traffic to the office (split tunnel). Split tunnel is faster and relieves the office, but then other traffic bypasses the organisation’s security. Zero trust makes that choice largely unnecessary."]
    },
    {
      kop: ["Wie ziet wat", "Who sees what"],
      tekst: ["Zonder VPN ziet je provider met welke websites je verbinding maakt. Met een VPN ziet je provider alleen dat je met de VPN-server praat. Maar de VPN-server ziet nu wat je provider zag. Je verschuift het vertrouwen, je haalt het niet weg. De vraag is dus niet of je iemand vertrouwt, maar wie. Op de wifi van een hotel is dat anders dan thuis.", "Without a VPN your provider sees which websites you connect to. With a VPN your provider only sees that you are talking to the VPN server. But the VPN server now sees what your provider saw. You shift the trust, you do not remove it. So the question is not whether you trust someone, but whom. On a hotel’s wifi that is different from at home."],
      bouwer: ["Bij https zien zowel provider als VPN-server alleen de naam van de website en hoeveel er gaat, niet de inhoud. De VPN voegt dus vooral iets toe op een onbetrouwbaar netwerk, of als je niet wilt dat een website je IP-adres en daarmee je ruwe plaats ziet.", "With https both provider and VPN server only see the website’s name and how much is sent, not the content. So the VPN mainly adds something on an untrustworthy network, or if you do not want a website to see your IP address and thus your rough location."],
      maker: ["Een VPN-dienst die belooft niets op te slaan (no logs) kun je niet controleren; soms bleek bij een rechtszaak dat er toch gegevens waren. Websites herkennen je bovendien ook zonder IP-adres, aan cookies en de vingerafdruk van je browser. Tegen volgen helpen die instellingen meer dan een VPN.", "A VPN service that promises to store nothing (no logs) cannot be checked; sometimes a court case revealed there was data after all. Websites also recognise you without an IP address, by cookies and your browser’s fingerprint. Against tracking those settings help more than a VPN."]
    },
    {
      kop: ["Waar een VPN niet helpt", "Where a VPN does not help"],
      tekst: ["Een VPN beschermt de weg, niet de bestemming. Klik je op een nepbericht, dan kom je via de tunnel net zo goed op de nepsite. Download je een virus, dan komt het via de tunnel binnen. En log je in bij een website, dan weet die nog steeds wie je bent. Reclame voor zulke diensten belooft vaak veel meer. Voor thuis, op je eigen netwerk, voegt het voor de meeste mensen weinig toe.", "A VPN protects the road, not the destination. If you click a fake message, you reach the fake site through the tunnel just as well. If you download a virus, it comes in through the tunnel. And if you log in to a website, it still knows who you are. Adverts for such services often promise much more. At home, on your own network, it adds little for most people."],
      bouwer: ["Reclames voor VPN-diensten beloven vaak meer dan ze waarmaken: ze zijn geen virusscanner, geen anoniem internet en geen bescherming tegen phishing. Wat een VPN wel goed kan, is een onbetrouwbaar netwerk overbruggen en je in een netwerk brengen waar je anders niet bij kunt.", "Advertisements for VPN services often promise more than they deliver: they are no virus scanner, no anonymous internet and no protection against phishing. What a VPN does do well is bridge an untrustworthy network and bring you into a network you could not otherwise reach."],
      maker: ["Werk-VPN’s zelf zijn een geliefd doelwit: het VPN-kastje staat open op internet en geeft na inloggen toegang tot het hele kantoornetwerk. Lekken in VPN-apparaten van bekende merken werden de afgelopen jaren keer op keer misbruikt. Dat is een reden om naar zero trust te gaan.", "Work VPNs themselves are a favourite target: the VPN box is open on the internet and after login gives access to the whole office network. Holes in VPN appliances from well-known brands were exploited again and again in recent years. That is a reason to move to zero trust."]
    },
    {
      kop: ["Een voorbeeld: thuiswerken", "An example: working from home"],
      tekst: ["Je werkt thuis en wilt bij de gedeelde map op kantoor. Je zet de VPN aan. Je laptop krijgt een adres in het kantoornetwerk, en de map opent alsof je op kantoor zit. Ondertussen ziet je thuisrouter alleen versleuteld verkeer naar kantoor. Voor de computers op kantoor maakt het niet uit waar je echt bent. Daarom vraagt een organisatie bij zo’n verbinding altijd om een extra stap.", "You work from home and want to reach the shared folder at the office. You switch on the VPN. Your laptop gets an address in the office network, and the folder opens as if you were in the office. Meanwhile your home router only sees encrypted traffic to the office. For the computers at the office it makes no difference where you really are. That is why an organisation always asks for an extra step with such a connection."],
      bouwer: ["Oudere werk-VPN’s gebruiken IPsec of een eigen protocol over TLS (SSL-VPN). IPsec werkt op de laag van IP-pakketjes en heeft een eigen sleutelafspraak (IKE). Het is krachtig, maar heeft zoveel instellingen dat er vaak iets mis staat.", "Older work VPNs use IPsec or their own protocol over TLS (SSL VPN). IPsec works at the layer of IP packets and has its own key agreement (IKE). It is powerful, but has so many settings that something is often wrong."],
      maker: ["Daarom kozen veel nieuwere VPN’s voor WireGuard: een klein protocol met vaste, moderne keuzes en zonder onderhandelen over algoritmen. Hoe dat werkt, zie je in de volgende les over WireGuard.", "That is why many newer VPNs chose WireGuard: a small protocol with fixed, modern choices and no negotiating about algorithms. How that works you see in the lesson about WireGuard."]
    },
    {
      kop: ["Lekken naast de tunnel", "Leaks beside the tunnel"],
      tekst: ["Een VPN werkt alleen als al het verkeer door de tunnel gaat. Soms glipt er iets naast. Je computer vraagt bijvoorbeeld nog steeds aan de provider waar een website staat, buiten de tunnel om. Of de tunnel valt even weg en je computer gaat zonder te waarschuwen gewoon verder over de gewone weg. Dan ziet de provider toch welke sites je bezoekt.", "A VPN only works if all traffic goes through the tunnel. Sometimes something slips past. Your computer may still ask the provider where a website lives, outside the tunnel. Or the tunnel drops for a moment and your computer carries on over the ordinary road without warning. Then the provider still sees which sites you visit."],
      bouwer: ["Goede VPN-programma’s hebben daarom een noodstop: valt de tunnel weg, dan blokkeert de computer al het verkeer tot hij terug is. En ze sturen ook de vragen naar het adresboek van internet door de tunnel. Je kunt dat zelf testen op een website die laat zien welk adres en welk adresboek de buitenwereld van jou ziet.", "Good VPN programs therefore have an emergency stop: if the tunnel drops, the computer blocks all traffic until it is back. And they also send the questions to the internet’s address book through the tunnel. You can test this yourself on a website that shows which address and which address book the outside world sees from you."],
      maker: ["Veelvoorkomende lekken: DNS-verzoeken via de resolver van de fysieke interface, IPv6-verkeer terwijl de tunnel alleen IPv4 routeert, en WebRTC die lokale adressen prijsgeeft. Een kill switch implementeer je met firewallregels die alleen de tunnelinterface en de VPN-server toestaan. Op Android heet dit Always-on VPN met Block connections without VPN.", "Common leaks: DNS queries via the resolver of the physical interface, IPv6 traffic while the tunnel only routes IPv4, and WebRTC revealing local addresses. A kill switch is implemented with firewall rules that only allow the tunnel interface and the VPN server. On Android this is called Always-on VPN with Block connections without VPN."]
    },
    {
      kop: ["Wie bewaakt de bewaker?", "Who guards the guard?"],
      tekst: ["Met een VPN-dienst verschuif je het meekijken van je provider naar de VPN-dienst. Die ziet nu alles wat je provider eerst zag. Een gratis VPN-app moet ergens geld aan verdienen, en soms is dat jouw surfgedrag. Onderzoekers vonden gratis VPN-apps die advertenties invoegen, gegevens verkopen of helemaal niet versleutelen. Vraag je dus eerst af waar je hem voor nodig hebt.", "With a VPN service you move the watching from your provider to the VPN service. It now sees everything your provider saw before. A free VPN app has to earn money somewhere, and sometimes that is your browsing. Researchers found free VPN apps that insert adverts, sell data or do not encrypt at all. So first ask yourself what you need it for."],
      bouwer: ["Veel diensten beloven dat ze niets bijhouden. Dat kun je als klant niet controleren. Sommige laten daarom een buitenstaander hun systemen nakijken en publiceren het verslag. Een paar keer is zo’n belofte ook in de praktijk getest, toen de politie gegevens opvroeg en de dienst echt niets had. Kies dus een dienst die zijn belofte zo heeft laten zien.", "Many services promise they keep nothing. As a customer you cannot check that. So some let an outsider inspect their systems and publish the report. A few times such a promise was also tested in practice, when the police requested data and the service really had nothing. So choose a service that has shown its promise in this way."],
      maker: ["No-log-claims zijn te onderbouwen met onafhankelijke audits van infrastructuur en configuratie, RAM-only servers die bij herstart niets bewaren, en transparantierapporten over overheidsverzoeken. Gratis VPN-apps bleken in onderzoek vaak trackingbibliotheken, ruime permissies en geen of zwakke tunnelversleuteling te hebben. Jurisdictie bepaalt welke bewaarplicht geldt.", "No-log claims can be backed by independent audits of infrastructure and configuration, RAM-only servers that keep nothing after a restart, and transparency reports on government requests. In studies free VPN apps often turned out to have tracking libraries, broad permissions and no or weak tunnel encryption. Jurisdiction decides which retention duties apply."]
    }
  ],
  proef: {
    w: "vpn",
    kop: ["Proefje: helpt een VPN hier?", "Try it: does a VPN help here?"],
    tekst: ["Zeg bij elke situatie of een VPN je beschermt of niet.", "Say for each situation whether a VPN protects you or not."],
    opdracht: ["Zeg bij elke situatie of een VPN helpt.", "Say for each situation whether a VPN helps."]
  },
  vragen: [
    {
      q: ["Wie ziet met een VPN welke websites je bezoekt?", "Who sees with a VPN which websites you visit?"],
      opts: [
        ["De VPN-server, in plaats van je provider", "The VPN server, instead of your provider"],
        ["Niemand, een VPN maakt je onzichtbaar", "Nobody, a VPN makes you invisible"],
        ["Alleen je buren op hetzelfde wifi", "Only your neighbours on the same wifi"],
        ["Alleen de fabrikant van je laptop", "Only your laptop’s manufacturer"]
      ],
      a: 0,
      why: ["Je verschuift het vertrouwen, je haalt het niet weg.", "You shift the trust, you do not remove it."]
    },
    {
      q: ["Waartegen beschermt een VPN niet?", "What does a VPN not protect against?"],
      opts: [
        ["Klikken op een nepbericht", "Clicking a fake message"],
        ["Een virus dat je zelf downloadt", "A virus you download yourself"],
        ["Meelezen op open wifi", "Reading along on open wifi"],
        ["Je provider die ziet welke sites je bezoekt", "Your provider seeing which sites you visit"]
      ],
      a: [0, 1],
      why: ["Een VPN beschermt de weg, niet de bestemming.", "A VPN protects the road, not the destination."],
      kind: "multiple"
    },
    {
      q: ["Wat is een split tunnel?", "What is a split tunnel?"],
      opts: [
        ["Alleen verkeer naar kantoor gaat door de tunnel", "Only traffic to the office goes through the tunnel"],
        ["Twee VPN’s tegelijk aan, elk voor een ander soort verkeer", "Two VPNs on at the same time, each for a different kind of traffic"],
        ["Een tunnel die halverwege stopt", "A tunnel that stops halfway"],
        ["Een VPN zonder versleuteling", "A VPN without encryption"]
      ],
      a: 0,
      why: ["Ander verkeer gaat gewoon direct het internet op.", "Other traffic simply goes straight to the internet."]
    }
  ],
  kern: [
    ["Een VPN stopt elk pakketje in een versleuteld pakketje naar de VPN-server.", "A VPN puts every packet in an encrypted packet to the VPN server."],
    ["Een VPN verschuift het vertrouwen van je provider naar de VPN-server.", "A VPN shifts trust from your provider to the VPN server."],
    ["Een VPN beschermt de weg, niet de bestemming.", "A VPN protects the road, not the destination."]
  ]
});
