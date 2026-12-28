import { les } from '../../les.ts';

export default les({
  slug: "bev-elke-keer-een-nieuwe-sleutel",
  titel: ["Elke keer een nieuwe sleutel", "A new key every time"],
  doel: ["Ontdek waarom een gestolen sleutel bij TLS 1.3 geen oude gesprekken openmaakt, en wat een cipher suite is.", "Discover why a stolen key with TLS 1.3 opens no old conversations, and what a cipher suite is."],
  leer: ["Vroeger versleutelde je browser de sessiesleutel met de openbare RSA-sleutel van de website. Wie later de geheime sleutel stal, kon alle opgenomen gesprekken alsnog lezen. Bij voorwaartse geheimhouding spreek je elke keer een nieuwe sleutel af en gooi je hem daarna weg. TLS 1.3 kan niet anders meer.", "Your browser used to encrypt the session key with the website’s public RSA key. Whoever stole the secret key later could still read every recorded conversation. With forward secrecy you agree a new key every time and throw it away afterwards. TLS 1.3 cannot do otherwise any more."],
  kaarten: [
    {
      kop: ["Opnemen en later lezen", "Record now, read later"],
      tekst: ["Stel: iemand neemt jarenlang al jouw versleutelde gesprekken met een website op. Hij kan ze niet lezen. Maar als hij ooit de geheime sleutel van die website steelt, kan hij dan alles terug lezen? Bij de oude manier was het antwoord ja, want die ene sleutel paste op elk gesprek dat ooit gevoerd was. Het is als één loper voor alle kamers van een hotel: verlies je hem, dan staan ook de kamers van vorig jaar open.", "Suppose someone records all your encrypted conversations with a website for years. They cannot read them. But if they ever steal that website’s secret key, can they then read everything back? With the old way the answer was yes, because that one key fitted every conversation ever held. It is like one master key for all the rooms of a hotel: if you lose it, last year’s rooms are open too."],
      bouwer: ["Bij de oude manier, RSA-sleutelafspraak (RSA key exchange), wel. De sessiesleutel ging versleuteld met de vaste openbare sleutel van de website over de lijn. Met de geheime sleutel haal je hem er bij elke opname weer uit.", "With the old way, RSA key exchange, yes. The session key went over the line encrypted with the website’s fixed public key. With the secret key you can get it back out of every recording."],
      maker: ["De documenten van Snowden in 2013 lieten zien dat inlichtingendiensten op grote schaal versleuteld verkeer opsloegen. Daarna schakelden grote websites snel over op ECDHE. In TLS 1.3 is RSA-sleutelafspraak helemaal geschrapt.", "The Snowden documents in 2013 showed that intelligence services stored encrypted traffic on a large scale. After that big websites quickly switched to ECDHE. In TLS 1.3 RSA key exchange has been removed completely."]
    },
    {
      kop: ["Voorwaartse geheimhouding", "Forward secrecy"],
      tekst: ["Met de nieuwe manier maken je browser en de website voor elk gesprek een nieuw sleutelpaar, spreken een sleutel af en gooien de sleutelparen daarna weg. De vaste sleutel van de website zet alleen een handtekening, hij versleutelt niets. Wat er niet meer is, kan ook niemand stelen. Je merkt er zelf niets van: het maken kost minder dan een duizendste seconde.", "With the new way your browser and the website make a new key pair for each conversation, agree a key and then throw the key pairs away. The website’s fixed key only makes a signature, it encrypts nothing. What no longer exists cannot be stolen by anyone. You notice nothing yourself: making them takes less than a thousandth of a second."],
      bouwer: ["Dat heet voorwaartse geheimhouding (forward secrecy). Steelt iemand later de vaste geheime sleutel, dan kan hij zich wel voor de website uitgeven, maar oude opnames blijven dicht. De tijdelijke sleutels bestaan niet meer.", "That is called forward secrecy. If someone later steals the fixed secret key, they can pretend to be the website, but old recordings stay closed. The temporary keys no longer exist."],
      maker: ["Het woord ephemeral in ECDHE betekent precies dit: kortstondig. Een valkuil zit in het hervatten van sessies: bewaart een server zijn sleutel voor sessiebonnetjes (session tickets) wekenlang, dan breekt diefstal van die sleutel toch weer oude gesprekken open.", "The word ephemeral in ECDHE means exactly this: short-lived. One pitfall is resuming sessions: if a server keeps its key for session tickets for weeks, theft of that key breaks old conversations open after all."]
    },
    {
      kop: ["Een cipher suite", "A cipher suite"],
      tekst: ["Browser en website moeten het eens worden over een hele set: hoe ze een sleutel afspreken, hoe ze versleutelen en welke vingerafdruk ze gebruiken. Zo’n set heeft een lange naam. De browser noemt eerst alles wat hij kan, en de website kiest er één uit die hij ook kent. Het is als twee mensen die elkaar in een vreemd land ontmoeten en zoeken naar een taal die ze allebei spreken. Is er geen, dan komt er geen verbinding.", "Browser and website have to agree on a whole set: how they agree a key, how they encrypt and which fingerprint they use. Such a set has a long name. The browser first names everything it can do, and the website picks one it also knows. It is like two people meeting in a foreign country and looking for a language they both speak. If there is none, there is no connection."],
      bouwer: ["Die set heet cipher suite. In TLS 1.2 heette er een bijvoorbeeld TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256: ECDHE om af te spreken, RSA om te tekenen, AES-128-GCM om te versleutelen, SHA-256 voor de rest.", "That set is called a cipher suite. In TLS 1.2 one was called, for example, TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256: ECDHE to agree, RSA to sign, AES-128-GCM to encrypt, SHA-256 for the rest."],
      maker: ["TLS 1.2 kende meer dan driehonderd suites, ook met RC4, 3DES en NULL (geen versleuteling). TLS 1.3 heeft er vijf, zoals TLS_AES_128_GCM_SHA256 en TLS_CHACHA20_POLY1305_SHA256; de sleutelafspraak en handtekening worden apart gekozen.", "TLS 1.2 had more than three hundred suites, including ones with RC4, 3DES and NULL (no encryption). TLS 1.3 has five, such as TLS_AES_128_GCM_SHA256 and TLS_CHACHA20_POLY1305_SHA256; key agreement and signature are chosen separately."]
    },
    {
      kop: ["Minder keuze, minder fouten", "Less choice, fewer mistakes"],
      tekst: ["Hoe meer keuzes, hoe meer kans dat een server per ongeluk iets zwaks aanbiedt, of dat een aanvaller beide kanten naar het zwakste duwt. TLS 1.3 haalde daarom bijna alles weg wat ooit misging. Van meer dan driehonderd sets bleven er vijf over, en die zijn allemaal goed. Een beheerder hoeft dus niet meer te weten welke wel en niet veilig zijn, en kan het ook niet meer verkeerd instellen.", "The more choices, the more chance a server accidentally offers something weak, or an attacker pushes both sides to the weakest. That is why TLS 1.3 removed almost everything that ever went wrong. Of more than three hundred sets five were left, and they are all good. So an administrator no longer has to know which are safe and which are not, and can no longer set it up wrong either."],
      bouwer: ["Weg zijn: RSA-sleutelafspraak, CBC-blokstanden, RC4, 3DES, MD5, SHA-1, compressie en opnieuw onderhandelen midden in een gesprek. Elk ervan was ooit de oorzaak van een aanval.", "Gone are: RSA key exchange, CBC modes, RC4, 3DES, MD5, SHA-1, compression and renegotiation in the middle of a conversation. Each of them was once the cause of an attack."],
      maker: ["Compressie lekte via de lengte (CRIME, BREACH): comprimeer je een geheim samen met tekst van de aanvaller, dan wordt het korter als de aanvaller goed raadt. Opnieuw onderhandelen liet een aanvaller in 2009 eigen tekst vóór jouw verzoek plakken.", "Compression leaked through the length (CRIME, BREACH): if you compress a secret together with text from the attacker, it gets shorter when the attacker guesses right. Renegotiation let an attacker stick their own text in front of your request in 2009."]
    },
    {
      kop: ["Een voorbeeld: de sleutel lekt", "An example: the key leaks"],
      tekst: ["Een webwinkel merkt in juni dat zijn geheime sleutel in januari is gestolen. Een dief heeft al die maanden het verkeer opgenomen. Met voorwaartse geheimhouding kan hij die opnames nog steeds niet lezen. Hij kan zich vanaf nu alleen voordoen als de winkel, en ook dat stopt zodra het certificaat is ingetrokken. Zonder die voorzorg lagen er een half jaar aan adressen en bestellingen op straat.", "A web shop notices in June that its secret key was stolen in January. A thief has recorded the traffic all those months. With forward secrecy they still cannot read those recordings. From now on they can only pretend to be the shop, and that stops too once the certificate has been withdrawn. Without that precaution, half a year of addresses and orders would have been out in the open."],
      bouwer: ["Wat de dief wel kon: zich sinds januari voordoen als de winkel, als hij ook in het midden zat. Daarom laat de winkel het certificaat meteen intrekken en maakt hij een nieuw sleutelpaar.", "What the thief could do: pretend to be the shop since January, if they were also in the middle. That is why the shop has the certificate revoked at once and makes a new key pair."],
      maker: ["Was de winkel blijven hangen op TLS 1.2 met RSA-sleutelafspraak, dan kon de dief elke opname ontsleutelen: de ClientKeyExchange bevat de geheime voorsleutel (premaster secret), versleuteld met de openbare sleutel van de winkel.", "If the shop had stuck with TLS 1.2 and RSA key exchange, the thief could decrypt every recording: the ClientKeyExchange contains the premaster secret, encrypted with the shop’s public key."]
    },
    {
      kop: ["Ook onderweg een nieuwe sleutel", "A new key along the way too"],
      tekst: ["Een verbinding kan uren openstaan, bijvoorbeeld als je een film kijkt of een groot bestand downloadt. Dan gaan er enorm veel gegevens met dezelfde sleutel. Daarom kunnen je browser en de website onderweg afspreken: vanaf nu een nieuwe sleutel. Die rekenen ze allebei uit de oude, en de oude gooien ze weg. Lekt de nieuwe, dan is wat eerder ging nog veilig.", "A connection can stay open for hours, for example when you watch a film or download a big file. Then an enormous amount of data goes with the same key. That is why your browser and the website can agree along the way: from now on a new key. Both calculate it from the old one, and they throw the old one away. If the new one leaks, what went earlier is still safe."],
      bouwer: ["Hoeveel mag er met één sleutel? Bij AES met een teller en stempel worden de kansen op een probleem na heel veel blokken net te groot, ergens rond tientallen gigabytes tot terabytes, afhankelijk van hoe streng je bent. Een nieuwe sleutel lost dat op. Berichtenapps gaan nog verder: daar krijgt elk bericht een nieuwe sleutel, zodat een gestolen sleutel maar één bericht openmaakt.", "How much may go with one key? With AES with a counter and stamp, the chances of a problem become just too large after very many blocks, somewhere around tens of gigabytes to terabytes, depending on how strict you are. A new key solves that. Messaging apps go even further: there each message gets a new key, so a stolen key opens only one message."],
      maker: ["TLS 1.3 biedt KeyUpdate: beide kanten leiden een nieuwe application traffic secret af via HKDF-Expand-Label(\"traffic upd\"). RFC 8446 noemt voor AES-GCM een limiet van circa 2²⁴·⁵ volle records per sleutel om de vertrouwelijkheidsmarge te bewaren. Het Signal-protocol combineert een symmetrische ratchet per bericht met een Diffie-Hellman-ratchet per beurt (double ratchet).", "TLS 1.3 offers KeyUpdate: both sides derive a new application traffic secret via HKDF-Expand-Label(\"traffic upd\"). RFC 8446 states a limit of about 2²⁴·⁵ full records per key for AES-GCM to keep the confidentiality margin. The Signal protocol combines a symmetric ratchet per message with a Diffie-Hellman ratchet per turn (double ratchet)."]
    },
    {
      kop: ["Waarom er twee soorten versleuteling zijn", "Why there are two kinds of encryption"],
      tekst: ["Bijna elke verbinding gebruikt AES, maar er is een tweede die vaak wordt aangeboden: ChaCha20. Waarom twee? AES is supersnel op processoren met speciale opdrachten ervoor. Oudere of goedkope telefoons hebben die soms niet, en dan is AES traag en lastig veilig te doen. ChaCha20 gebruikt alleen optellen, verschuiven en ANDERS, en is daardoor op elke chip snel en veilig.", "Almost every connection uses AES, but there is a second one that is often offered: ChaCha20. Why two? AES is super fast on processors with special instructions for it. Older or cheap phones sometimes lack those, and then AES is slow and hard to do safely. ChaCha20 uses only adding, rotating and XOR, and is therefore fast and safe on any chip."],
      bouwer: ["Je browser zegt in zijn hallo welke hij liever heeft. Een telefoon zonder AES-opdrachten zet ChaCha20 voorop, een laptop met AES-opdrachten AES. De website volgt die voorkeur. Zo krijgt elk apparaat de snelste veilige keuze. Een tweede voordeel: valt er ooit iets om aan de ene, dan is er al een goede reserve die overal werkt.", "Your browser says in its hello which one it prefers. A phone without AES instructions puts ChaCha20 first, a laptop with AES instructions puts AES first. The website follows that preference. That way every device gets the fastest safe choice. A second advantage: if something ever falls over in one of them, there is already a good spare that works everywhere."],
      maker: ["ChaCha20-Poly1305 (Bernstein; RFC 8439) is een ARX-stroomcijfer met een Poly1305-MAC; Google zette het in 2014 in Chrome op Android in. Zonder AES-NI zijn tabelgebaseerde AES-implementaties traag en kwetsbaar voor cache-timing, terwijl ARX van nature constant-time is.", "ChaCha20-Poly1305 (Bernstein; RFC 8439) is an ARX stream cipher with a Poly1305 MAC; Google deployed it in Chrome on Android in 2014. Without AES-NI, table-based AES implementations are slow and vulnerable to cache timing, while ARX is naturally constant-time."]
    }
  ],
  proef: {
    w: "voorwaarts",
    kop: ["Proefje: welke gesprekken zijn nu leesbaar?", "Try it: which conversations are readable now?"],
    tekst: ["Een dief heeft al het verkeer opgenomen en steelt nu de geheime sleutel van de website. Zeg bij elk opgenomen gesprek of hij het kan lezen.", "A thief recorded all traffic and now steals the website’s secret key. Say for each recorded conversation whether they can read it."],
    opdracht: ["Zeg bij elk gesprek of de dief het nu kan lezen.", "Say for each conversation whether the thief can read it now."]
  },
  vragen: [
    {
      q: ["Wat betekent voorwaartse geheimhouding?", "What does forward secrecy mean?"],
      opts: [
        ["Een gestolen vaste sleutel opent geen oude gesprekken", "A stolen fixed key opens no old conversations"],
        ["Berichten worden pas later verstuurd", "Messages are only sent later"],
        ["Je kunt een gesprek vooruit en achteruit afspelen", "You can play a conversation forwards and backwards"],
        ["De website bewaart elke sleutel voor later", "The website keeps every key for later"]
      ],
      a: 0,
      why: ["Elke keer een nieuwe sleutel die daarna verdwijnt.", "A new key every time that disappears afterwards."]
    },
    {
      q: ["Wat is in TLS 1.3 geschrapt?", "What was removed in TLS 1.3?"],
      opts: [
        ["RSA-sleutelafspraak", "RSA key exchange"],
        ["De blokstand CBC", "The CBC mode"],
        ["AES-GCM", "AES-GCM"],
        ["Sleutelafspraak met ECDHE", "Key agreement with ECDHE"]
      ],
      a: [0, 1],
      why: ["AES-GCM en ECDHE zijn juist wat overblijft.", "AES-GCM and ECDHE are exactly what is left."],
      kind: "multiple"
    },
    {
      q: ["Waarom is een kleine lijst cipher suites veiliger?", "Why is a small list of cipher suites safer?"],
      opts: [
        ["Niemand kan dan iets zwaks kiezen of afdwingen", "Nobody can then choose or force something weak"],
        ["Kleine lijsten zijn moeilijker te lezen voor aanvallers", "Small lists are harder for attackers to read"],
        ["Elke suite kost apart geld bij de uitgever", "Each suite costs extra money at the issuer"],
        ["Browsers kunnen maar vijf namen onthouden", "Browsers can only remember five names"]
      ],
      a: 0,
      why: ["Minder keuze, minder fouten.", "Less choice, fewer mistakes."]
    }
  ],
  kern: [
    ["Met voorwaartse geheimhouding opent een gestolen vaste sleutel geen oude gesprekken.", "With forward secrecy a stolen fixed key opens no old conversations."],
    ["Daarvoor maak je per gesprek een nieuw sleutelpaar en gooi je het daarna weg.", "For that you make a new key pair per conversation and throw it away afterwards."],
    ["TLS 1.3 heeft nog maar vijf cipher suites en geen RSA-sleutelafspraak meer.", "TLS 1.3 has only five cipher suites and no RSA key exchange any more."]
  ]
});
