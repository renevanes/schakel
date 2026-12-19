import { les } from '../../les';

export default les({
  slug: "bev-de-handdruk-stap-voor-stap",
  titel: ["De handdruk stap voor stap", "The handshake step by step"],
  doel: ["Volg bericht voor bericht hoe je browser en een website met TLS 1.3 een sleutel afspreken en elkaar controleren.", "Follow message by message how your browser and a website agree a key with TLS 1.3 and check each other."],
  leer: ["Bij TLS 1.3 stuurt je browser in het eerste bericht meteen een sleuteldeel mee. De website antwoordt met zijn sleuteldeel, zijn certificaat, een handtekening en een controle. Daarna hebben beide dezelfde sleutel en is alles versleuteld. Eén keer heen en terug is genoeg: dat is de helft van TLS 1.2.", "With TLS 1.3 your browser sends a key share straight away in the first message. The website answers with its key share, its certificate, a signature and a check. After that both have the same key and everything is encrypted. One round trip is enough: that is half of TLS 1.2."],
  kaarten: [
    {
      kop: ["Hallo van je browser", "Hello from your browser"],
      tekst: ["Je browser begint met een hallo. Daarin staat welke versleuteling hij kent, een vers toevalsgetal, de naam van de website die hij zoekt en alvast zijn helft van een sleutelafspraak.", "Your browser starts with a hello. It says which encryption it knows, a fresh random number, the name of the website it is looking for and already its half of a key agreement."],
      bouwer: ["Dat bericht heet ClientHello. Het sleuteldeel (key_share) is een openbaar punt op een kromme, bijvoorbeeld X25519, en sinds 2024 vaak ook een deel voor ML-KEM. De naam staat in de uitbreiding SNI.", "That message is called ClientHello. The key share is a public point on a curve, for example X25519, and since 2024 often also a share for ML-KEM. The name is in the SNI extension."],
      maker: ["De ClientHello raadt welke sleutelafspraak de server wil. Raadt hij fout, dan stuurt de server een HelloRetryRequest en kost het een extra rondje. Het toevalsgetal (32 bytes) gaat mee in de sleutelberekening, zodat een oude handdruk niet opnieuw af te spelen is.", "The ClientHello guesses which key agreement the server wants. If it guesses wrong, the server sends a HelloRetryRequest and it costs an extra round. The random number (32 bytes) goes into the key calculation, so an old handshake cannot be replayed."]
    },
    {
      kop: ["Het antwoord van de website", "The website’s answer"],
      tekst: ["De website kiest de versleuteling, stuurt zijn helft van de sleutelafspraak en zijn eigen toevalsgetal. Vanaf nu kunnen beide dezelfde sleutel uitrekenen, en alles wat volgt is al versleuteld.", "The website chooses the encryption, sends its half of the key agreement and its own random number. From now on both can work out the same key, and everything that follows is already encrypted."],
      bouwer: ["Na de ServerHello stuurt de server versleuteld: EncryptedExtensions, zijn certificaatketen (Certificate), een handtekening over de hele handdruk tot nu toe (CertificateVerify) en een controlegetal (Finished).", "After the ServerHello the server sends, encrypted: EncryptedExtensions, its certificate chain (Certificate), a signature over the whole handshake so far (CertificateVerify) and a check value (Finished)."],
      maker: ["De handtekening in CertificateVerify gaat over de vingerafdruk van alle berichten (transcript hash). Daardoor kan een man in het midden niets aan de ClientHello veranderen, bijvoorbeeld zwakkere versleuteling erin zetten, zonder dat de handtekening faalt.", "The signature in CertificateVerify covers the fingerprint of all messages (transcript hash). So a man in the middle cannot change anything in the ClientHello, for example put in weaker encryption, without the signature failing."]
    },
    {
      kop: ["Je browser controleert", "Your browser checks"],
      tekst: ["Je browser loopt de keten van het certificaat na, kijkt of de naam klopt en controleert de handtekening met de sleutel uit het certificaat. Klopt alles, dan stuurt hij zijn eigen controle terug, en kan het echte gesprek beginnen.", "Your browser walks the certificate chain, checks whether the name is right and checks the signature with the key from the certificate. If everything matches, it sends its own check back, and the real conversation can begin."],
      bouwer: ["Het controlegetal heet Finished: een stempel (HMAC) over alle berichten van de handdruk, met een sleutel uit de afspraak. Zo weten beide zeker dat ze dezelfde berichten zagen. Je browser mag direct na zijn Finished al een vraag sturen.", "The check value is called Finished: a stamp (HMAC) over all handshake messages, with a key from the agreement. That way both know for sure they saw the same messages. Your browser may send a request right after its Finished."],
      maker: ["Uit het gedeelde geheim maakt HKDF een reeks sleutels: aparte sleutels voor de handdruk en voor de gegevens, en voor elke richting een eigen. Na veel gegevens kan elke kant zijn sleutel vervangen met een KeyUpdate, zonder nieuwe handdruk.", "From the shared secret HKDF makes a series of keys: separate keys for the handshake and for the data, and one for each direction. After a lot of data each side can replace its key with a KeyUpdate, without a new handshake."]
    },
    {
      kop: ["Sneller dan vroeger", "Faster than before"],
      tekst: ["Bij TLS 1.2 ging het twee keer heen en weer voordat je iets kon vragen. TLS 1.3 doet het in één keer, omdat de browser zijn sleuteldeel al in het eerste bericht meestuurt. Op een trage telefoonverbinding scheelt dat merkbaar.", "With TLS 1.2 it went back and forth twice before you could ask anything. TLS 1.3 does it in one go, because the browser already sends its key share in the first message. On a slow phone connection that makes a noticeable difference."],
      bouwer: ["Kom je terug bij een website die je kent, dan kan het zelfs in nul keer heen en weer (0-RTT): je browser stuurt meteen versleutelde gegevens mee met een sleutel van de vorige keer.", "If you return to a website you know, it can even happen in zero round trips (0-RTT): your browser sends encrypted data straight away with a key from last time."],
      maker: ["0-RTT-gegevens kunnen door een aanvaller opnieuw afgespeeld worden, omdat de server nog geen vers toevalsgetal heeft bijgedragen. Daarom mag je er alleen veilige, herhaalbare dingen mee doen, zoals een pagina ophalen, en nooit een betaling.", "0-RTT data can be replayed by an attacker, because the server has not yet contributed a fresh random number. That is why you may only do safe, repeatable things with it, like fetching a page, and never a payment."]
    },
    {
      kop: ["Een voorbeeld: de handdruk in een tabel", "An example: the handshake in a table"],
      tekst: ["Je browser zegt: hallo, ik ken AES en ChaCha20, hier is mijn sleuteldeel. De website zegt: AES dan, hier is mijn deel, mijn certificaat en mijn handtekening. Je browser zegt: klopt, hier is mijn controle, en geef me de voorpagina.", "Your browser says: hello, I know AES and ChaCha20, here is my key share. The website says: AES then, here is my share, my certificate and my signature. Your browser says: right, here is my check, and give me the front page."],
      bouwer: ["In een netwerkprogramma als Wireshark zie je alleen de ClientHello en ServerHello leesbaar. Alles daarna heet Application Data, zelfs het certificaat: in TLS 1.3 kan een meeluisteraar niet meer zien welk certificaat de server stuurt.", "In a network program like Wireshark you only see the ClientHello and ServerHello readably. Everything after that is called Application Data, even the certificate: in TLS 1.3 someone listening in can no longer see which certificate the server sends."],
      maker: ["Met de omgevingsvariabele SSLKEYLOGFILE schrijft je browser de sessiesleutels naar een bestand. Geef je dat aan Wireshark, dan zie je de hele handdruk ontsleuteld. Zo zoeken ontwikkelaars fouten; op een gewone computer hoort die variabele nooit aan te staan.", "With the environment variable SSLKEYLOGFILE your browser writes the session keys to a file. Give that to Wireshark and you see the whole handshake decrypted. That is how developers hunt for bugs; on an ordinary computer that variable should never be on."]
    }
  ],
  proef: {
    w: "handdruk",
    kop: ["Proefje: de handdruk bericht voor bericht", "Try it: the handshake message by message"],
    tekst: ["Zet de berichten van een TLS 1.3-handdruk op volgorde.", "Put the messages of a TLS 1.3 handshake in order."],
    opdracht: ["Zet alle berichten in de goede volgorde.", "Put all messages in the right order."]
  },
  vragen: [
    {
      q: ["Waarom is TLS 1.3 sneller dan TLS 1.2?", "Why is TLS 1.3 faster than TLS 1.2?"],
      opts: [
        ["Het sleuteldeel zit al in het eerste bericht", "The key share is already in the first message"],
        ["TLS 1.3 versleutelt alleen de helft van de gegevens", "TLS 1.3 encrypts only half of the data"],
        ["TLS 1.3 slaat het certificaat helemaal over", "TLS 1.3 skips the certificate altogether"],
        ["TLS 1.3 gebruikt kortere wachtwoorden", "TLS 1.3 uses shorter passwords"]
      ],
      a: 0,
      why: ["Eén keer heen en terug in plaats van twee.", "One round trip instead of two."]
    },
    {
      q: ["Waarom kan een man in het midden de ClientHello niet stiekem veranderen?", "Why can a man in the middle not secretly change the ClientHello?"],
      opts: [
        ["De handtekening van de server dekt alle berichten", "The server’s signature covers all messages"],
        ["De ClientHello is versleuteld met AES", "The ClientHello is encrypted with AES"],
        ["Routers mogen geen berichten veranderen", "Routers are not allowed to change messages"],
        ["De ClientHello is te kort om te veranderen", "The ClientHello is too short to change"]
      ],
      a: 0,
      why: ["Verandert er één byte, dan klopt de handtekening niet meer.", "If one byte changes, the signature no longer matches."]
    },
    {
      q: ["Wat kan iemand die meeluistert bij TLS 1.3 nog zien?", "What can someone listening in still see with TLS 1.3?"],
      opts: [
        ["De ClientHello", "The ClientHello"],
        ["De ServerHello", "The ServerHello"],
        ["Het certificaat van de website", "The website’s certificate"],
        ["De pagina die je opvraagt", "The page you request"]
      ],
      a: [0, 1],
      why: ["Alles na de ServerHello is versleuteld.", "Everything after the ServerHello is encrypted."],
      kind: "multiple"
    }
  ],
  kern: [
    ["De browser stuurt in zijn eerste bericht al een sleuteldeel mee.", "The browser already sends a key share in its first message."],
    ["De website stuurt zijn sleuteldeel, zijn certificaat, een handtekening over de handdruk en een controlegetal.", "The website sends its key share, its certificate, a signature over the handshake and a check value."],
    ["Na één keer heen en terug is alles versleuteld, zelfs het certificaat.", "After one round trip everything is encrypted, even the certificate."]
  ]
});
