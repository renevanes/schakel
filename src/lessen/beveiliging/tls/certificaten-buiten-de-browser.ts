import { les } from '../../les.ts';

export default les({
  slug: "bev-certificaten-buiten-de-browser",
  titel: ["Certificaten buiten de browser", "Certificates outside the browser"],
  doel: ["Ontdek waar certificaten nog meer werken: in e-mail, in apps en updates, in je paspoort en bij de overheid.", "Discover where else certificates work: in email, in apps and updates, in your passport and at the government."],
  leer: ["Hetzelfde idee, een openbare sleutel met een handtekening van iemand die je vertrouwt, zit op veel meer plekken. Je telefoon installeert alleen ondertekende apps en updates. E-mail kan ondertekend en versleuteld worden met S/MIME of PGP. De chip in je paspoort bevat een ondertekend bewijs van de overheid. Alleen wie de wortel is, verschilt.", "The same idea, a public key with a signature from someone you trust, sits in many more places. Your phone only installs signed apps and updates. Email can be signed and encrypted with S/MIME or PGP. The chip in your passport contains a signed proof from the government. Only who the root is differs."],
  kaarten: [
    {
      kop: ["Ondertekende apps en updates", "Signed apps and updates"],
      tekst: ["Je telefoon installeert een app of update alleen als er een geldige handtekening onder staat. Zo kan niemand onderweg een virus in een update stoppen. Het telefoonbedrijf is daarbij de wortel. Haal je een app ergens anders vandaan en vraagt je telefoon of je het zeker weet, dan is dat precies omdat die controle wegvalt. Een handtekening zegt overigens alleen wie het maakte, en niet dat de app ook goed of eerlijk is.", "Your phone only installs an app or update if there is a valid signature on it. That way nobody can put a virus into an update on the way. The phone company is the root there. If you get an app from somewhere else and your phone asks whether you are sure, that is precisely because this check falls away. By the way, a signature only says who made it, not that the app is good or honest."],
      bouwer: ["Dat heet code ondertekenen (code signing). Een ontwikkelaar krijgt een certificaat van Apple, Google of Microsoft en ondertekent zijn programma. Het besturingssysteem controleert de handtekening en of het certificaat niet is ingetrokken.", "That is called code signing. A developer gets a certificate from Apple, Google or Microsoft and signs their program. The operating system checks the signature and whether the certificate has not been revoked."],
      maker: ["Een gestolen sleutel om code te ondertekenen is goud waard. Stuxnet (2010) was ondertekend met gestolen sleutels van twee Taiwanese bedrijven. Daarom moeten zulke sleutels sinds 2023 op een hardwaresleutel of in een kluis staan.", "A stolen code-signing key is worth gold. Stuxnet (2010) was signed with stolen keys from two Taiwanese companies. That is why such keys must have been on a hardware key or in a vault since 2023."]
    },
    {
      kop: ["Ondertekende e-mail", "Signed email"],
      tekst: ["Een gewone e-mail kan iedereen met elke afzender versturen. Met een certificaat kun je een e-mail ondertekenen, zodat de ontvanger ziet dat hij echt van jou is, en versleutelen, zodat alleen de ontvanger hem kan lezen. Toch zie je het vooral bij overheden en grote bedrijven, want beide kanten moeten het instellen. Voor een gewoon berichtje aan je oma is een berichtenapp makkelijker, en die doet het vanzelf.", "Anyone can send an ordinary email with any sender. With a certificate you can sign an email, so the receiver sees it really is from you, and encrypt it, so only the receiver can read it. Yet you mostly see it at governments and big companies, because both sides have to set it up. For an ordinary message to your grandmother a messaging app is easier, and it does this by itself."],
      bouwer: ["Met certificaten van een uitgever heet dat S/MIME; veel bedrijven en overheden gebruiken het. PGP doet hetzelfde zonder uitgever: je controleert zelf de sleutels van mensen die je kent, en zij die van hun kennissen. Dat heet een web van vertrouwen.", "With certificates from an issuer that is called S/MIME; many companies and governments use it. PGP does the same without an issuer: you check the keys of people you know yourself, and they check those of their acquaintances. That is called a web of trust."],
      maker: ["Mailservers zelf gebruiken ook sleutels zonder certificaat van een uitgever: met DKIM ondertekent het domein elke uitgaande mail en zet de openbare sleutel in de DNS. Een ontvangende server controleert dat, samen met SPF en DMARC, om nepafzenders te weren.", "Mail servers themselves also use keys without an issuer’s certificate: with DKIM the domain signs every outgoing mail and puts the public key in DNS. A receiving server checks that, together with SPF and DMARC, to keep out fake senders."]
    },
    {
      kop: ["De chip in je paspoort", "The chip in your passport"],
      tekst: ["In een Nederlands paspoort zit een chip met je foto en gegevens. Die gegevens zijn ondertekend door de overheid. Een grenspoort leest de chip en controleert de handtekening: zo ziet hij dat niemand de foto heeft verwisseld. De chip geeft zijn gegevens niet zomaar aan iedereen: de lezer moet eerst de regels onderaan de fotopagina hebben gezien. In je tas is hij dus niet uit te lezen.", "A Dutch passport has a chip with your photo and details. Those details are signed by the government. A border gate reads the chip and checks the signature: that way it sees nobody has swapped the photo. The chip does not simply give its data to everyone: the reader must first have seen the lines at the bottom of the photo page. So it cannot be read inside your bag."],
      bouwer: ["Elk land heeft een eigen wortel (Country Signing CA). Landen wisselen hun wortels met elkaar uit, zodat een Duitse grenspoort een Nederlands paspoort kan controleren. De chip bewijst bovendien met een eigen sleutel dat hij echt is en niet gekopieerd.", "Every country has its own root (Country Signing CA). Countries exchange their roots with each other, so a German border gate can check a Dutch passport. The chip also proves with its own key that it is real and not copied."],
      maker: ["De afspraak komt van ICAO, de luchtvaartorganisatie van de VN. Het ondertekenen van de gegevens heet passieve authenticatie, het bewijs van de chip actieve authenticatie of chipauthenticatie. Je kunt de chip pas lezen met de gegevens uit de leesregel onderaan de fotopagina (BAC of PACE).", "The agreement comes from ICAO, the aviation organisation of the UN. Signing the data is called passive authentication, the chip’s proof active authentication or chip authentication. You can only read the chip with the data from the readable line at the bottom of the photo page (BAC or PACE)."]
    },
    {
      kop: ["Een certificaat voor een apparaat of persoon", "A certificate for a device or person"],
      tekst: ["Certificaten kunnen ook bewijzen wie jij bent, of welk apparaat het is. Je werkgever kan je laptop een certificaat geven, zodat alleen werklaptops op het netwerk mogen. Raakt er een laptop kwijt, dan trekt de werkgever dat ene certificaat in. Ook laadpalen, pinapparaten en slimme meters bewijzen zo wie ze zijn. Er komt geen mens met een wachtwoord aan te pas, en dus kan niemand het op een briefje schrijven.", "Certificates can also prove who you are, or which device it is. Your employer can give your laptop a certificate, so only work laptops are allowed on the network. If a laptop is lost, the employer withdraws that one certificate. Charging points, card machines and smart meters also prove who they are this way. No person with a password is involved, and so nobody can write it on a note."],
      bouwer: ["Als beide kanten een certificaat laten zien, heet dat wederzijdse TLS (mutual TLS, mTLS). Servers in een datacenter gebruiken het om elkaar te herkennen. Nederlandse overheden gebruiken certificaten van PKIoverheid onder meer voor koppelingen tussen systemen.", "When both sides show a certificate, that is called mutual TLS (mTLS). Servers in a data centre use it to recognise each other. Dutch government bodies use PKIoverheid certificates for things like links between systems."],
      maker: ["Bij mTLS vraagt de server in de handdruk om een certificaat (CertificateRequest), en de client stuurt een eigen Certificate en CertificateVerify mee. In een service mesh krijgt elke dienst automatisch een certificaat dat maar een paar uur geldig is.", "With mTLS the server asks for a certificate in the handshake (CertificateRequest), and the client sends its own Certificate and CertificateVerify. In a service mesh every service automatically gets a certificate that is valid for only a few hours."]
    },
    {
      kop: ["Een voorbeeld: een update van je telefoon", "An example: an update for your phone"],
      tekst: ["Je telefoon meldt een update. Hij downloadt het bestand, rekent de vingerafdruk uit en controleert de handtekening van de maker met een sleutel die al in de telefoon zat. Pas dan installeert hij. Klopt er één bit niet, dan gooit hij alles weg en probeert hij het later opnieuw. Daarom kan het geen kwaad om een update over de wifi van een café te halen. Vergeet alleen niet om hem ook echt te starten.", "Your phone reports an update. It downloads the file, works out the fingerprint and checks the maker’s signature with a key that was already in the phone. Only then does it install. If a single bit is wrong, it throws everything away and tries again later. That is why it does no harm to fetch an update over a café’s wifi. Just do not forget to actually start it."],
      bouwer: ["Bij het opstarten controleert elke stap de handtekening van de volgende: de chip controleert de opstartlader, die controleert het besturingssysteem. Dat heet veilig opstarten (secure boot). Zo kan een virus zich niet vóór het systeem nestelen.", "At start-up each step checks the signature of the next: the chip checks the boot loader, that checks the operating system. That is called secure boot. That way a virus cannot settle in before the system."],
      maker: ["De eerste sleutel zit vast in de chip (boot ROM) en kan niet veranderd worden. Is die ooit gelekt, dan helpt geen update meer. Daarom zetten fabrikanten er soms meerdere sleutels in en kunnen ze een gelekte uitschakelen met een zekering (eFuse).", "The first key is fixed in the chip (boot ROM) and cannot be changed. If it ever leaks, no update helps any more. That is why makers sometimes put several keys in and can disable a leaked one with a fuse (eFuse)."]
    },
    {
      kop: ["Programma’s op je laptop", "Programs on your laptop"],
      tekst: ["Ook op je laptop worden programma’s ondertekend. Download je een programma dat niet is ondertekend, of van een maker die nog onbekend is, dan krijg je een waarschuwing: weet je zeker dat je dit wilt openen? Sommige laptops sturen programma’s eerst naar de maker van het besturingssysteem om na te kijken. Pas als die er geen kwaad in vond, start het zonder gedoe.", "Programs on your laptop are signed too. If you download a program that is not signed, or from a maker that is still unknown, you get a warning: are you sure you want to open this? Some laptops send programs to the maker of the operating system first to be checked. Only when nothing harmful was found does it start without fuss."],
      bouwer: ["Een maker van programma’s koopt een certificaat dat zegt: dit bedrijf heeft deze open sleutel. Zijn geheime sleutel moet op een beveiligde chip staan. Wordt die toch gestolen, dan kunnen aanvallers kwaadaardige programma’s ondertekenen die er betrouwbaar uitzien. Dat is meerdere keren gebeurd. Daarom kijkt je laptop niet alleen naar de handtekening, maar ook naar hoeveel mensen het programma al veilig gebruiken.", "A maker of programs buys a certificate that says: this company has this open key. Its secret key must be on a secured chip. If it is stolen anyway, attackers can sign malicious programs that look trustworthy. That has happened several times. That is why your laptop looks not only at the signature, but also at how many people already use the program safely."],
      maker: ["Authenticode (Windows) en codesigning met Developer ID (macOS) gebruiken X.509-certificaten; sinds 2023 eisen de CA/B-regels dat codesigning-sleutels in een HSM of token staan. Windows SmartScreen combineert de handtekening met reputatie; macOS Gatekeeper eist daarnaast notarisatie, een geautomatiseerde malwarescan door Apple. Gestolen sleutels (zoals bij Stuxnet, van Realtek en JMicron) leiden tot intrekking.", "Authenticode (Windows) and code signing with Developer ID (macOS) use X.509 certificates; since 2023 the CA/B rules require code signing keys to be in an HSM or token. Windows SmartScreen combines the signature with reputation; macOS Gatekeeper also requires notarisation, an automated malware scan by Apple. Stolen keys (as with Stuxnet, from Realtek and JMicron) lead to revocation."]
    },
    {
      kop: ["Een certificaat in je bankpas", "A certificate in your bank card"],
      tekst: ["De chip op je bankpas heeft ook een certificaat. Daarin staat: deze kaart is echt uitgegeven door deze bank, ondertekend door de bank, en de bank is weer ondertekend door het betaalnetwerk. De betaalautomaat in de winkel kent de wortel van het betaalnetwerk. Zo kan hij zelfs zonder internet nakijken of je kaart echt is, en niet gekopieerd.", "The chip on your bank card also has a certificate. It says: this card was really issued by this bank, signed by the bank, and the bank is in turn signed by the payment network. The payment terminal in the shop knows the root of the payment network. That way it can check even without internet that your card is real, and not copied."],
      bouwer: ["Bij een oude magneetstrip kon iemand de gegevens kopiëren naar een nepkaart. De chip is anders: hij heeft een eigen geheime sleutel die er niet uit kan. Bij elke betaling vraagt de automaat de chip om een toevalsgetal te ondertekenen. Een kopie zonder die geheime sleutel kan dat niet. Daarom is fraude met gekopieerde kaarten in landen met chippassen sterk gedaald.", "With an old magnetic stripe someone could copy the data to a fake card. The chip is different: it has its own secret key that cannot get out. At every payment the terminal asks the chip to sign a random number. A copy without that secret key cannot do that. That is why fraud with copied cards has dropped sharply in countries with chip cards."],
      maker: ["EMV-kaarten bevatten een kaartcertificaat, ondertekend door de issuer, wiens certificaat door de CA van het schema (Visa, Mastercard) is ondertekend; terminals hebben de CA-publieke sleutels. Offline data authentication bestaat als SDA (statisch, kopieerbaar), DDA (kaart ondertekent een terminaluitdaging) en CDA (handtekening ook over het transactiecryptogram). Online autorisatie gebruikt daarnaast een symmetrisch ARQC.", "EMV cards contain a card certificate signed by the issuer, whose certificate is signed by the scheme CA (Visa, Mastercard); terminals hold the CA public keys. Offline data authentication exists as SDA (static, copyable), DDA (the card signs a terminal challenge) and CDA (signature also over the transaction cryptogram). Online authorisation also uses a symmetric ARQC."]
    }
  ],
  proef: {
    w: "waarbij",
    kop: ["Proefje: welk certificaat hoort waarbij?", "Try it: which certificate goes where?"],
    tekst: ["Kies bij elke situatie welk soort certificaat of sleutel het werk doet.", "Choose for each situation which kind of certificate or key does the job."],
    opdracht: ["Kies bij elke situatie het juiste certificaat.", "Choose the right certificate for each situation."]
  },
  vragen: [
    {
      q: ["Waarom installeert je telefoon alleen ondertekende updates?", "Why does your phone only install signed updates?"],
      opts: [
        ["Zo kan niemand onderweg iets in de update stoppen", "That way nobody can put anything in the update on the way"],
        ["Ondertekende updates zijn kleiner en sneller", "Signed updates are smaller and faster"],
        ["De handtekening laat zien hoe oud de update is", "The signature shows how old the update is"],
        ["Zonder handtekening is de update niet versleuteld", "Without a signature the update is not encrypted"]
      ],
      a: 0,
      why: ["Een handtekening bewijst wie het maakte en dat het onveranderd is.", "A signature proves who made it and that it is unchanged."]
    },
    {
      q: ["Waar zit een handtekening met een sleutelpaar in?", "Where is there a signature with a key pair?"],
      opts: [
        ["De chip in je paspoort", "The chip in your passport"],
        ["Een app-update op je telefoon", "An app update on your phone"],
        ["Een papieren brief met een postzegel", "A paper letter with a stamp"],
        ["Een wachtwoord op een briefje", "A password on a note"]
      ],
      a: [0, 1],
      why: ["Een postzegel en een briefje bewijzen niets.", "A stamp and a note prove nothing."],
      kind: "multiple"
    },
    {
      q: ["Wat is het verschil tussen S/MIME en PGP?", "What is the difference between S/MIME and PGP?"],
      opts: [
        ["PGP gebruikt geen uitgever maar een web van vertrouwen", "PGP uses no issuer but a web of trust"],
        ["S/MIME werkt alleen op telefoons", "S/MIME only works on phones"],
        ["PGP kan alleen versleutelen, niet ondertekenen", "PGP can only encrypt, not sign"],
        ["S/MIME is voor plaatjes, PGP voor tekst", "S/MIME is for pictures, PGP for text"]
      ],
      a: 0,
      why: ["Wie de wortel van vertrouwen is, verschilt.", "Who the root of trust is differs."]
    }
  ],
  kern: [
    ["Apps en updates zijn ondertekend, zodat niemand onderweg iets kan toevoegen.", "Apps and updates are signed, so nobody can add anything on the way."],
    ["E-mail kan ondertekend en versleuteld worden met S/MIME of met PGP.", "Email can be signed and encrypted with S/MIME or with PGP."],
    ["De chip in je paspoort bevat gegevens die de overheid heeft ondertekend.", "The chip in your passport holds data the government has signed."]
  ]
});
