import { les } from '../../les.ts';

export default les({
  slug: "bev-wireguard-van-binnen",
  titel: ["WireGuard van binnen", "WireGuard from the inside"],
  doel: ["Ontdek hoe WireGuard met sleutelparen en een simpele lijst bepaalt wie er door de tunnel mag.", "Discover how WireGuard uses key pairs and a simple list to decide who may go through the tunnel."],
  leer: ["WireGuard is een VPN in een paar duizend regels code. Elke kant heeft een sleutelpaar, en elke kant kent de openbare sleutels van wie er mag verbinden, net als bij SSH. Bij elke openbare sleutel staat welke adressen erbij horen. Komt er een pakketje binnen, dan kijkt WireGuard: van welke sleutel komt het, en mag die sleutel dit adres gebruiken? Zo niet, dan gooit hij het weg.", "WireGuard is a VPN in a few thousand lines of code. Each side has a key pair, and each side knows the public keys of who may connect, just like SSH. Next to each public key it lists which addresses belong to it. When a packet comes in, WireGuard checks: which key does it come from, and may that key use this address? If not, it throws it away."],
  kaarten: [
    {
      kop: ["Klein met opzet", "Small on purpose"],
      tekst: ["De meeste VPN’s hebben honderdduizenden regels code en honderden instellingen. WireGuard heeft er een paar duizend en bijna geen instellingen. Minder code betekent minder plekken waar een fout in kan zitten, en iemand kan hem helemaal nalezen. Het is als een doosje met één knop tegenover een paneel met honderd schakelaars: je kunt hem bijna niet verkeerd instellen.", "Most VPNs have hundreds of thousands of lines of code and hundreds of settings. WireGuard has a few thousand and almost no settings. Less code means fewer places for a flaw, and someone can review it completely. It is like a box with one button versus a panel with a hundred switches: you can hardly set it up wrong."],
      bouwer: ["WireGuard is bedacht door Jason Donenfeld en zit sinds 2020 in de kern van Linux (versie 5.6). Er zijn versies voor Windows, macOS, Android en iOS, en veel VPN-diensten en routers gebruiken het onder de motorkap.", "WireGuard was designed by Jason Donenfeld and has been in the Linux kernel since 2020 (version 5.6). There are versions for Windows, macOS, Android and iOS, and many VPN services and routers use it under the bonnet."],
      maker: ["Er valt niets te kiezen aan algoritmen: Curve25519 voor de sleutelafspraak, ChaCha20-Poly1305 voor versleuteling met echtheid, BLAKE2s als hash. Gaat er één ooit stuk, dan komt er een nieuwe versie van het hele protocol in plaats van een extra optie. Zo bestaat er geen terugduwen naar zwakke keuzes.", "There is nothing to choose in algorithms: Curve25519 for the key agreement, ChaCha20-Poly1305 for encryption with authenticity, BLAKE2s as hash. If one ever breaks, a new version of the whole protocol comes instead of an extra option. That way there is no pushing back to weak choices."]
    },
    {
      kop: ["Sleutelparen als adres", "Key pairs as address"],
      tekst: ["Bij WireGuard heeft elke computer een sleutelpaar. Op de server zet je de openbare sleutels van de laptops die mogen verbinden, en op elke laptop de openbare sleutel van de server. Geen wachtwoorden, geen certificaten: wie de goede sleutel heeft, mag erin. Je kent het van een telefoon die alleen nummers uit je eigen lijst doorlaat. Raak je een laptop kwijt, dan streep je één regel door.", "With WireGuard every computer has a key pair. On the server you put the public keys of the laptops allowed to connect, and on each laptop the server’s public key. No passwords, no certificates: whoever has the right key may enter. You know this from a phone that only lets through numbers from your own list. If you lose a laptop, you cross out one line."],
      bouwer: ["Elke andere kant heet een peer. Een peer is een openbare sleutel plus een lijst met toegestane adressen (AllowedIPs), en eventueel een adres waar hij te bereiken is. Dat is de hele instelling. Een nieuwe laptop toevoegen is één regel met zijn openbare sleutel.", "Each other side is called a peer. A peer is a public key plus a list of allowed addresses (AllowedIPs), and optionally an address where it can be reached. That is the whole configuration. Adding a new laptop is one line with its public key."],
      maker: ["De handdruk is gebaseerd op het Noise-raamwerk (Noise_IK): in één heen-en-weer bewijzen beide kanten dat ze hun geheime sleutel hebben en spreken ze een verse sessiesleutel af. Elke twee minuten komt er een nieuwe sessiesleutel, voor voorwaartse geheimhouding.", "The handshake is based on the Noise framework (Noise_IK): in one round trip both sides prove they have their secret key and agree a fresh session key. Every two minutes a new session key comes, for forward secrecy."]
    },
    {
      kop: ["De lijst die alles regelt", "The list that rules everything"],
      tekst: ["Bij elke openbare sleutel staat welke adressen die laptop mag gebruiken. Laptop A krijgt 10.0.0.2, laptop B 10.0.0.3. Stuurt laptop A een pakketje met afzender 10.0.0.3, dan gooit de server het weg: A mag zich niet voordoen als B. Diezelfde lijst vertelt de server ook waar een antwoord naartoe moet. Eén regel doet dus twee dingen, en er kan niets tegenstrijdigs in staan.", "Next to each public key it lists which addresses that laptop may use. Laptop A gets 10.0.0.2, laptop B 10.0.0.3. If laptop A sends a packet with sender 10.0.0.3, the server throws it away: A may not pose as B. The same list also tells the server where a reply should go. So one line does two things, and nothing contradictory can be in it."],
      bouwer: ["Dit heet cryptokey routing. Voor uitgaand verkeer werkt het omgekeerd: een pakketje naar 10.0.0.3 versleutelt WireGuard met de sleutel van B. Een adres en een sleutel horen dus altijd bij elkaar, en een firewall kan op het adres vertrouwen.", "This is called cryptokey routing. For outgoing traffic it works the other way round: a packet to 10.0.0.3 is encrypted by WireGuard with B’s key. An address and a key therefore always belong together, and a firewall can trust the address."],
      maker: ["Op een laptop die al het verkeer door de tunnel stuurt, staat bij de server AllowedIPs = 0.0.0.0/0: elk adres mag via de server. Bij een split tunnel staat er alleen het kantoornetwerk, bijvoorbeeld 10.0.0.0/24. Dezelfde lijst bepaalt dus wat binnen mag en wat de tunnel in gaat.", "On a laptop that sends all traffic through the tunnel, the server entry has AllowedIPs = 0.0.0.0/0: every address may go via the server. With a split tunnel it only lists the office network, for example 10.0.0.0/24. The same list therefore decides what may come in and what goes into the tunnel."]
    },
    {
      kop: ["Stil als niemand klopt", "Silent when nobody knocks"],
      tekst: ["Een WireGuard-server antwoordt niet op pakketjes van onbekenden. Stuurt iemand zonder goede sleutel iets, dan krijgt hij niets terug, alsof er niemand thuis is. Een aanvaller kan zo niet eens zien dat er een VPN draait. Voor jou als beheerder is dat soms lastig: klopt er iets niet, dan krijg je ook geen foutmelding, alleen stilte. Kijk dan eerst de sleutels na.", "A WireGuard server does not answer packets from strangers. If someone without the right key sends something, they get nothing back, as if nobody is home. An attacker cannot even see that a VPN is running. For you as the administrator that is sometimes awkward: if something is wrong, you get no error message either, only silence. Check the keys first."],
      bouwer: ["Het eerste bericht van de handdruk bevat al een bewijs dat de afzender de openbare sleutel van de server kent. Zonder dat bewijs zwijgt de server. Ook antwoordt hij bij drukte alleen met een cookie, zodat een overstroming met nep-handdrukken hem niet platlegt.", "The first message of the handshake already contains proof that the sender knows the server’s public key. Without that proof the server stays silent. Under load it also only answers with a cookie, so a flood of fake handshakes does not bring it down."],
      maker: ["WireGuard gebruikt alleen UDP. Er is geen verbinding in de zin van TCP: na tijden van stilte stuurt hij gewoon weer een handdruk. Wisselt je laptop van wifi naar 4G, dan loopt de tunnel door; de server ziet het nieuwe adres in het eerstvolgende geldige pakketje (roaming).", "WireGuard only uses UDP. There is no connection in the TCP sense: after a long silence it simply sends a handshake again. If your laptop switches from wifi to 4G, the tunnel continues; the server sees the new address in the next valid packet (roaming)."]
    },
    {
      kop: ["Een voorbeeld: drie laptops", "An example: three laptops"],
      tekst: ["Op de server staan drie laptops: Noor met 10.0.0.2, Daan met 10.0.0.3 en Sem met 10.0.0.4. Noor vertrekt: haal haar regel weg, en haar sleutel werkt niet meer. De anderen merken er niets van, en niemand hoeft een nieuw wachtwoord. Komt er een vierde laptop bij, dan maakt die zelf een sleutelpaar en geeft alleen de openbare helft door. De geheime helft verlaat het apparaat nooit.", "The server lists three laptops: Noor with 10.0.0.2, Daan with 10.0.0.3 and Sem with 10.0.0.4. Noor leaves: remove her line, and her key no longer works. The others notice nothing, and nobody needs a new password. If a fourth laptop is added, it makes its own key pair and only passes on the public half. The secret half never leaves the device."],
      bouwer: ["Komt er een pakketje binnen, dan vraagt de server zich twee dingen af. Kan ik het ontsleutelen met een sessie van een bekende peer? En staat het afzenderadres bij precies die peer in de lijst? Alleen bij twee keer ja gaat het pakketje verder.", "When a packet comes in, the server asks itself two things. Can I decrypt it with a session of a known peer? And is the sender address on that peer’s list? Only with two yeses does the packet go further."],
      maker: ["Voor grotere organisaties is losse sleutels beheren lastig; daar bouwen diensten als Tailscale en Netbird een beheerlaag bovenop WireGuard. Die verdelen sleutels via een centrale server, koppelen ze aan je account bij de identiteitsleverancier en zetten verbindingen direct tussen apparaten op.", "For larger organisations managing separate keys is hard; there services like Tailscale and Netbird build a management layer on top of WireGuard. They distribute keys via a central server, link them to your account at the identity provider and set up connections directly between devices."]
    },
    {
      kop: ["Van wifi naar 4G zonder haperen", "From wifi to 4G without a hitch"],
      tekst: ["Bij veel VPN’s valt de verbinding weg als je telefoon van wifi naar mobiel internet springt. Je adres verandert, en de tunnel moet opnieuw worden opgebouwd. WireGuard kijkt niet naar je adres, maar naar je sleutel. Komt er een goed ondertekend pakketje binnen vanaf een nieuw adres, dan stuurt de server zijn antwoorden voortaan gewoon daarheen.", "With many VPNs the connection drops when your phone jumps from wifi to mobile internet. Your address changes, and the tunnel must be built again. WireGuard does not look at your address, but at your key. If a properly signed packet arrives from a new address, the server simply sends its replies there from then on."],
      bouwer: ["Je merkt er dus niets van als je de deur uit loopt en je telefoon van netwerk wisselt. Ook als je telefoon een tijdje slaapt, is er niets om opnieuw op te bouwen: het volgende pakketje gaat gewoon door de tunnel. Om de paar minuten spreken beide kanten wel stilletjes een nieuwe sleutel af, zodat oude berichten later niet te ontcijferen zijn.", "So you notice nothing when you walk out of the door and your phone changes network. Even when your phone sleeps for a while, there is nothing to rebuild: the next packet simply goes through the tunnel. Every few minutes both sides do quietly agree a new key, so that old messages cannot be decoded later."],
      maker: ["WireGuard werkt connectionless over UDP; de endpoint van een peer wordt bijgewerkt naar het bronadres van het laatste geauthenticeerde pakket (roaming). Elke twee minuten volgt een nieuwe Noise IK-handshake voor nieuwe sessiesleutels (forward secrecy). Een optionele pre-shared key wordt in de handshake gemengd als extra laag tegen toekomstige quantumcomputers.", "WireGuard works connectionless over UDP; a peer’s endpoint is updated to the source address of the last authenticated packet (roaming). Every two minutes a new Noise IK handshake follows for new session keys (forward secrecy). An optional pre-shared key is mixed into the handshake as an extra layer against future quantum computers."]
    },
    {
      kop: ["Waarom zo weinig keuze?", "Why so little choice?"],
      tekst: ["Bij oudere VPN’s kies je zelf hoe er versleuteld wordt, uit een lange lijst. Dat lijkt fijn, maar in de praktijk kozen mensen vaak per ongeluk een zwakke manier, of sloten ze een oude manier niet uit. WireGuard heeft precies één manier van versleutelen, gekozen door de maker. Er is niets in te stellen, en dus ook niets fout in te stellen.", "With older VPNs you choose yourself how encryption works, from a long list. That seems nice, but in practice people often picked a weak way by accident, or did not rule out an old way. WireGuard has exactly one way of encrypting, chosen by the maker. There is nothing to set, and so nothing to set wrong."],
      bouwer: ["Wordt die ene manier ooit zwak, dan komt er een nieuwe versie van WireGuard, en moeten beide kanten bijwerken. Dat is de afweging: minder vrijheid, maar ook geen gesprek over welke manier beide kanten snappen. Een aanvaller kan je zo nooit naar een zwakkere manier duwen, zoals bij oude versies van het slotje in je browser wel kon.", "If that one way ever becomes weak, a new version of WireGuard comes, and both sides must update. That is the trade-off: less freedom, but also no negotiation over which way both sides understand. So an attacker can never push you to a weaker way, as was possible with old versions of the padlock in your browser."],
      maker: ["Er is geen cipher negotiation en dus geen downgrade. Bij een gebroken primitief komt er een nieuwe protocolversie. Het ontwerp is formeel geverifieerd met Tamarin en CryptoVerif.", "There is no cipher negotiation and so no downgrade. A broken primitive means a new protocol version. The design has been formally verified with Tamarin and CryptoVerif."]
    }
  ],
  proef: {
    w: "wireguard",
    kop: ["Proefje: mag dit pakketje erdoor?", "Try it: may this packet pass?"],
    tekst: ["De server kent laptop A (10.0.0.2) en laptop B (10.0.0.3). Zeg bij elk pakketje of het erdoor mag.", "The server knows laptop A (10.0.0.2) and laptop B (10.0.0.3). Say for each packet whether it may pass."],
    opdracht: ["Zeg bij elk pakketje of de server het doorlaat.", "Say for each packet whether the server lets it through."]
  },
  vragen: [
    {
      q: ["Wat bepaalt bij WireGuard of een pakketje binnen mag?", "What decides with WireGuard whether a packet may come in?"],
      opts: [
        ["De sleutel waarmee het versleuteld is en of het adres daarbij hoort", "The key it is encrypted with and whether the address belongs to it"],
        ["Het wachtwoord dat de laptop in elk pakketje meestuurt naar de server", "The password the laptop sends along to the server in every packet"],
        ["Hoe groot het pakketje is", "How large the packet is"],
        ["Het land waar het pakketje vandaan komt", "The country the packet comes from"]
      ],
      a: 0,
      why: ["Sleutel en adres horen altijd bij elkaar.", "Key and address always belong together."]
    },
    {
      q: ["Waarom antwoordt een WireGuard-server niet op onbekenden?", "Why does a WireGuard server not answer strangers?"],
      opts: [
        ["Dan ziet een aanvaller niet eens dat er een VPN draait", "Then an attacker cannot even see that a VPN is running"],
        ["Om stroom en rekentijd te besparen in het datacenter", "To save power and computing time in the data centre"],
        ["Omdat UDP geen antwoorden kan sturen", "Because UDP cannot send answers"],
        ["Omdat onbekenden altijd virussen sturen", "Because strangers always send viruses"]
      ],
      a: 0,
      why: ["Zonder bewijs van de sleutel blijft hij stil.", "Without proof of the key it stays silent."]
    },
    {
      q: ["Noor vertrekt. Wat moet er op de WireGuard-server gebeuren?", "Noor leaves. What must happen on the WireGuard server?"],
      opts: [
        ["Haar regel met openbare sleutel weghalen", "Remove her line with public key"],
        ["Iedereen een nieuw wachtwoord geven", "Give everyone a new password"],
        ["De server een nieuw sleutelpaar geven en alle laptops aanpassen", "Give the server a new key pair and update all laptops"],
        ["Niets, haar sleutel verloopt vanzelf", "Nothing, her key expires by itself"]
      ],
      a: 0,
      why: ["Elke peer is één regel.", "Each peer is one line."]
    }
  ],
  kern: [
    ["WireGuard is klein met opzet, zodat er weinig plekken voor fouten zijn.", "WireGuard is small on purpose, so there are few places for mistakes."],
    ["Elke openbare sleutel hoort bij vaste adressen, en een pakketje moet bij allebei passen.", "Each public key belongs to fixed addresses, and a packet must match both."],
    ["Wie geen goede sleutel heeft, krijgt geen antwoord.", "Whoever has no good key gets no answer."]
  ]
});
