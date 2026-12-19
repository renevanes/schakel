import { les } from '../../les';

export default les({
  slug: "bev-elke-keer-een-nieuwe-sleutel",
  titel: ["Elke keer een nieuwe sleutel", "A new key every time"],
  doel: ["Ontdek waarom een gestolen sleutel bij TLS 1.3 geen oude gesprekken openmaakt, en wat een cipher suite is.", "Discover why a stolen key with TLS 1.3 opens no old conversations, and what a cipher suite is."],
  leer: ["Vroeger versleutelde je browser de sessiesleutel met de openbare RSA-sleutel van de website. Wie later de geheime sleutel stal, kon alle opgenomen gesprekken alsnog lezen. Bij voorwaartse geheimhouding spreek je elke keer een nieuwe sleutel af en gooi je hem daarna weg. TLS 1.3 kan niet anders meer.", "Your browser used to encrypt the session key with the website’s public RSA key. Whoever stole the secret key later could still read every recorded conversation. With forward secrecy you agree a new key every time and throw it away afterwards. TLS 1.3 cannot do otherwise any more."],
  kaarten: [
    {
      kop: ["Opnemen en later lezen", "Record now, read later"],
      tekst: ["Stel: iemand neemt jarenlang al jouw versleutelde gesprekken met een website op. Hij kan ze niet lezen. Maar als hij ooit de geheime sleutel van die website steelt, kan hij dan alles terug lezen?", "Suppose someone records all your encrypted conversations with a website for years. They cannot read them. But if they ever steal that website’s secret key, can they then read everything back?"],
      bouwer: ["Bij de oude manier, RSA-sleutelafspraak (RSA key exchange), wel. De sessiesleutel ging versleuteld met de vaste openbare sleutel van de website over de lijn. Met de geheime sleutel haal je hem er bij elke opname weer uit.", "With the old way, RSA key exchange, yes. The session key went over the line encrypted with the website’s fixed public key. With the secret key you can get it back out of every recording."],
      maker: ["De documenten van Snowden in 2013 lieten zien dat inlichtingendiensten op grote schaal versleuteld verkeer opsloegen. Daarna schakelden grote websites snel over op ECDHE. In TLS 1.3 is RSA-sleutelafspraak helemaal geschrapt.", "The Snowden documents in 2013 showed that intelligence services stored encrypted traffic on a large scale. After that big websites quickly switched to ECDHE. In TLS 1.3 RSA key exchange has been removed completely."]
    },
    {
      kop: ["Voorwaartse geheimhouding", "Forward secrecy"],
      tekst: ["Met de nieuwe manier maken je browser en de website voor elk gesprek een nieuw sleutelpaar, spreken een sleutel af en gooien de sleutelparen daarna weg. De vaste sleutel van de website zet alleen een handtekening, hij versleutelt niets.", "With the new way your browser and the website make a new key pair for each conversation, agree a key and then throw the key pairs away. The website’s fixed key only makes a signature, it encrypts nothing."],
      bouwer: ["Dat heet voorwaartse geheimhouding (forward secrecy). Steelt iemand later de vaste geheime sleutel, dan kan hij zich wel voor de website uitgeven, maar oude opnames blijven dicht. De tijdelijke sleutels bestaan niet meer.", "That is called forward secrecy. If someone later steals the fixed secret key, they can pretend to be the website, but old recordings stay closed. The temporary keys no longer exist."],
      maker: ["Het woord ephemeral in ECDHE betekent precies dit: kortstondig. Een valkuil zit in het hervatten van sessies: bewaart een server zijn sleutel voor sessiebonnetjes (session tickets) wekenlang, dan breekt diefstal van die sleutel toch weer oude gesprekken open.", "The word ephemeral in ECDHE means exactly this: short-lived. One pitfall is resuming sessions: if a server keeps its key for session tickets for weeks, theft of that key breaks old conversations open after all."]
    },
    {
      kop: ["Een cipher suite", "A cipher suite"],
      tekst: ["Browser en website moeten het eens worden over een hele set: hoe ze een sleutel afspreken, hoe ze versleutelen en welke vingerafdruk ze gebruiken. Zo’n set heeft een lange naam.", "Browser and website have to agree on a whole set: how they agree a key, how they encrypt and which fingerprint they use. Such a set has a long name."],
      bouwer: ["Die set heet cipher suite. In TLS 1.2 heette er een bijvoorbeeld TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256: ECDHE om af te spreken, RSA om te tekenen, AES-128-GCM om te versleutelen, SHA-256 voor de rest.", "That set is called a cipher suite. In TLS 1.2 one was called, for example, TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256: ECDHE to agree, RSA to sign, AES-128-GCM to encrypt, SHA-256 for the rest."],
      maker: ["TLS 1.2 kende meer dan driehonderd suites, ook met RC4, 3DES en NULL (geen versleuteling). TLS 1.3 heeft er vijf, zoals TLS_AES_128_GCM_SHA256 en TLS_CHACHA20_POLY1305_SHA256; de sleutelafspraak en handtekening worden apart gekozen.", "TLS 1.2 had more than three hundred suites, including ones with RC4, 3DES and NULL (no encryption). TLS 1.3 has five, such as TLS_AES_128_GCM_SHA256 and TLS_CHACHA20_POLY1305_SHA256; key agreement and signature are chosen separately."]
    },
    {
      kop: ["Minder keuze, minder fouten", "Less choice, fewer mistakes"],
      tekst: ["Hoe meer keuzes, hoe meer kans dat een server per ongeluk iets zwaks aanbiedt, of dat een aanvaller beide kanten naar het zwakste duwt. TLS 1.3 haalde daarom bijna alles weg wat ooit misging.", "The more choices, the more chance a server accidentally offers something weak, or an attacker pushes both sides to the weakest. That is why TLS 1.3 removed almost everything that ever went wrong."],
      bouwer: ["Weg zijn: RSA-sleutelafspraak, CBC-blokstanden, RC4, 3DES, MD5, SHA-1, compressie en opnieuw onderhandelen midden in een gesprek. Elk ervan was ooit de oorzaak van een aanval.", "Gone are: RSA key exchange, CBC modes, RC4, 3DES, MD5, SHA-1, compression and renegotiation in the middle of a conversation. Each of them was once the cause of an attack."],
      maker: ["Compressie lekte via de lengte (CRIME, BREACH): comprimeer je een geheim samen met tekst van de aanvaller, dan wordt het korter als de aanvaller goed raadt. Opnieuw onderhandelen liet een aanvaller in 2009 eigen tekst vóór jouw verzoek plakken.", "Compression leaked through the length (CRIME, BREACH): if you compress a secret together with text from the attacker, it gets shorter when the attacker guesses right. Renegotiation let an attacker stick their own text in front of your request in 2009."]
    },
    {
      kop: ["Een voorbeeld: de sleutel lekt", "An example: the key leaks"],
      tekst: ["Een webwinkel merkt in juni dat zijn geheime sleutel in januari is gestolen. Een dief heeft al die maanden het verkeer opgenomen. Met voorwaartse geheimhouding kan hij die opnames nog steeds niet lezen.", "A web shop notices in June that its secret key was stolen in January. A thief has recorded the traffic all those months. With forward secrecy they still cannot read those recordings."],
      bouwer: ["Wat de dief wel kon: zich sinds januari voordoen als de winkel, als hij ook in het midden zat. Daarom laat de winkel het certificaat meteen intrekken en maakt hij een nieuw sleutelpaar.", "What the thief could do: pretend to be the shop since January, if they were also in the middle. That is why the shop has the certificate revoked at once and makes a new key pair."],
      maker: ["Was de winkel blijven hangen op TLS 1.2 met RSA-sleutelafspraak, dan kon de dief elke opname ontsleutelen: de ClientKeyExchange bevat de geheime voorsleutel (premaster secret), versleuteld met de openbare sleutel van de winkel.", "If the shop had stuck with TLS 1.2 and RSA key exchange, the thief could decrypt every recording: the ClientKeyExchange contains the premaster secret, encrypted with the shop’s public key."]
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
