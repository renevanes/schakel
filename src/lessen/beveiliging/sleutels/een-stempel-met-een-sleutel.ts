import { les } from '../../les';

export default les({
  slug: "bev-een-stempel-met-een-sleutel",
  titel: ["Een stempel met een sleutel", "A stamp with a key"],
  doel: ["Ontdek hoe twee partijen met een gedeelde sleutel merken dat iemand aan een bericht heeft gezeten.", "Discover how two parties with a shared key notice that someone has touched a message."],
  leer: ["Een vingerafdruk alleen beschermt niet tegen knoeien: wie het bericht verandert, rekent gewoon een nieuwe vingerafdruk uit. Doe je er een geheime sleutel bij, dan kan alleen wie de sleutel heeft een kloppend stempel maken. Zo’n stempel heet een berichtcode; de gewone heet HMAC. Banken, websites en het slotje in je browser gebruiken het bij elk bericht.", "A fingerprint alone does not protect against tampering: whoever changes the message simply works out a new fingerprint. Add a secret key, and only whoever has the key can make a matching stamp. Such a stamp is called a message code; the usual one is called HMAC. Banks, websites and the padlock in your browser use it with every message."],
  kaarten: [
    {
      kop: ["Een vingerafdruk is niet genoeg", "A fingerprint is not enough"],
      tekst: ["Stuur je een bericht met de vingerafdruk erbij, dan kan iemand onderweg het bericht veranderen en er de nieuwe vingerafdruk bij zetten. De ontvanger rekent na, ziet dat het klopt, en merkt niets. De vingerafdruk zegt alleen dat bericht en vingerafdruk bij elkaar passen.", "If you send a message with the fingerprint attached, someone on the way can change the message and attach the new fingerprint. The receiver checks, sees that it matches, and notices nothing. The fingerprint only says that message and fingerprint fit together."],
      bouwer: ["Daarom heb je iets nodig wat de aanvaller niet kan uitrekenen: een stempel dat afhangt van een geheime sleutel. Alleen jij en de ontvanger hebben die sleutel. Een stempel zonder de sleutel namaken is net zo moeilijk als de sleutel raden.", "That is why you need something the attacker cannot work out: a stamp that depends on a secret key. Only you and the receiver have that key. Faking a stamp without the key is as hard as guessing the key."],
      maker: ["Zo’n stempel heet een berichtcode (message authentication code). Het geeft integriteit en authenticiteit tussen twee partijen met een gedeelde sleutel, maar geen onweerlegbaarheid: de ontvanger had hetzelfde stempel ook zelf kunnen maken.", "Such a stamp is called a message authentication code. It gives integrity and authenticity between two parties with a shared key, but no non-repudiation: the receiver could have made the same stamp itself."]
    },
    {
      kop: ["Sleutel en bericht door de vingerafdruk", "Key and message through the fingerprint"],
      tekst: ["Het idee is eenvoudig: neem de sleutel en het bericht samen, en reken daar de vingerafdruk van uit. Wie de sleutel niet heeft, kan bij een veranderd bericht geen kloppend stempel maken.", "The idea is simple: take the key and the message together, and work out the fingerprint of that. Whoever does not have the key cannot make a matching stamp for a changed message."],
      bouwer: ["Zomaar sleutel en bericht achter elkaar zetten gaat met SHA-256 mis. Door de eigenaardigheid van Merkle-Damgård kan een aanvaller er een stukje achter plakken en het stempel daarvoor uitrekenen, zonder de sleutel te kennen. In 2009 overkwam dat de website Flickr.", "Simply putting key and message one after the other goes wrong with SHA-256. Because of the Merkle-Damgård quirk an attacker can stick a piece behind it and work out the stamp for that, without knowing the key. In 2009 that happened to the website Flickr."],
      maker: ["HMAC lost dat op met twee lagen: HMAC = H((K ⊕ opad) ‖ H((K ⊕ ipad) ‖ m)). De binnenste vingerafdruk wordt nog een keer met de sleutel ingepakt, zodat er niets achter te plakken valt. HMAC is sinds 1996 de standaard.", "HMAC solves this with two layers: HMAC = H((K ⊕ opad) ‖ H((K ⊕ ipad) ‖ m)). The inner fingerprint is wrapped with the key once more, so there is nothing to stick behind. HMAC has been the standard since 1996."]
    },
    {
      kop: ["Eerst versleutelen, dan stempelen", "Encrypt first, then stamp"],
      tekst: ["Wil je een bericht geheim én onveranderd houden, dan doe je allebei: versleutelen en stempelen. De ontvanger controleert eerst het stempel. Klopt het niet, dan gooit hij het bericht weg zonder het te ontsleutelen.", "If you want to keep a message secret and unchanged, you do both: encrypt and stamp. The receiver checks the stamp first. If it does not match, it throws the message away without decrypting it."],
      bouwer: ["De volgorde doet ertoe. Zet je het stempel over de geheimtekst, dan raakt een aanvaller nooit de ontsleuteling. Andersom heeft geleid tot aanvallen waarbij de foutmeldingen van het ontsleutelen het bericht stukje voor stukje verraadden.", "The order matters. Put the stamp over the secret text, and an attacker never touches the decryption. The other way round has led to attacks where the error messages from decrypting gave the message away bit by bit."],
      maker: ["Moderne versleuteling doet beide in één keer (AEAD), zoals AES-GCM en ChaCha20-Poly1305. Het controlegetal heet daar een tag. Het bekijken van de tag moet altijd evenveel tijd kosten, anders verraadt de tijd hoeveel tekens al klopten.", "Modern encryption does both at once (AEAD), like AES-GCM and ChaCha20-Poly1305. The check number is called a tag there. Checking the tag must always take the same time, otherwise the time gives away how many characters already matched."]
    },
    {
      kop: ["Waar je het tegenkomt", "Where you meet it"],
      tekst: ["Elke keer dat je een website met een slotje bezoekt, heeft elk pakketje een stempel. Een inlogkoekje van een website draagt vaak een stempel, zodat je niet zelf kunt veranderen wie je bent. En de codes in je tweestaps-app worden met HMAC gemaakt.", "Every time you visit a website with a padlock, every packet has a stamp. A login cookie from a website often carries a stamp, so you cannot change who you are yourself. And the codes in your two-step app are made with HMAC."],
      bouwer: ["De app met codes van zes cijfers rekent HMAC uit van een gedeelde sleutel en de tijd in blokjes van 30 seconden. De website doet hetzelfde. Kloppen de cijfers, dan heb jij de sleutel op je telefoon. Dat heet TOTP.", "The app with six-digit codes works out HMAC of a shared key and the time in blocks of 30 seconds. The website does the same. If the digits match, you have the key on your phone. That is called TOTP."],
      maker: ["TOTP neemt 31 bits uit de HMAC-SHA1-uitkomst en houdt de rest na delen door een miljoen. SHA-1 is daar nog prima: voor HMAC telt niet of je botsingen kunt maken, alleen of je de uitkomst zonder sleutel kunt voorspellen.", "TOTP takes 31 bits from the HMAC-SHA1 result and keeps the remainder after dividing by a million. SHA-1 is still fine there: for HMAC it does not matter whether you can make collisions, only whether you can predict the result without the key."]
    },
    {
      kop: ["Een voorbeeld: 100 wordt 900", "An example: 100 becomes 900"],
      tekst: ["Je bank krijgt: betaal 100 euro aan Sam, met een stempel. Iemand onderweg maakt er 900 van. De bank rekent het stempel uit met de gedeelde sleutel en ziet dat het niet past bij 900. De betaling gaat niet door.", "Your bank receives: pay 100 euros to Sam, with a stamp. Someone on the way turns it into 900. The bank works out the stamp with the shared key and sees it does not fit 900. The payment does not go through."],
      bouwer: ["De aanvaller kan het stempel ook niet aanpassen: daarvoor heeft hij de sleutel nodig. Hij kan het oude bericht wel opnieuw sturen. Daarom zit er ook een volgnummer of tijd in het bericht, zodat de bank een herhaling herkent.", "The attacker cannot adjust the stamp either: for that he needs the key. He can send the old message again, though. That is why there is also a sequence number or time in the message, so the bank recognises a repeat."],
      maker: ["Zo’n herhaalaanval heet een replay. Een stempel over volgnummer, tijd en inhoud samen sluit hem uit. TLS geeft elk pakketje een eigen volgnummer, dat mee in het stempel zit maar niet zelf verstuurd wordt.", "Such a repeat attack is called a replay. A stamp over sequence number, time and content together rules it out. TLS gives each packet its own sequence number, which is included in the stamp but not sent itself."]
    }
  ],
  proef: {
    w: "stempel",
    kop: ["Proefje: knoeien met een betaling", "Try it: tampering with a payment"],
    tekst: ["Dit betaalbericht heeft een stempel, gemaakt met een sleutel die alleen jij en de bank hebben. Verander het bedrag en kijk wat de bank uitrekent.", "This payment message has a stamp, made with a key only you and the bank have. Change the amount and see what the bank works out."],
    opdracht: ["Zie het stempel mislukken, en zet het bedrag terug tot de bank het weer goedkeurt.", "See the stamp fail, and set the amount back until the bank approves it again."]
  },
  vragen: [
    {
      q: ["Waarom is een vingerafdruk alleen niet genoeg tegen knoeien?", "Why is a fingerprint alone not enough against tampering?"],
      opts: [
        ["Wie knoeit, rekent gewoon een nieuwe vingerafdruk uit", "Whoever tampers simply works out a new fingerprint"],
        ["Een vingerafdruk is te lang om mee te sturen", "A fingerprint is too long to send along"],
        ["De ontvanger kan een vingerafdruk niet narekenen", "The receiver cannot check a fingerprint"],
        ["Een vingerafdruk verandert niet als het bericht verandert", "A fingerprint does not change when the message changes"]
      ],
      a: 0,
      why: ["Zonder sleutel kan iedereen een kloppende vingerafdruk maken.", "Without a key anyone can make a matching fingerprint."]
    },
    {
      q: ["Wat geeft een stempel met een gedeelde sleutel niet?", "What does a stamp with a shared key not give?"],
      opts: [
        ["Bewijs voor een ander dat jij het stuurde", "Proof to someone else that you sent it"],
        ["Zekerheid dat het bericht niet veranderd is", "Certainty that the message was not changed"],
        ["Zekerheid dat het van iemand met de sleutel komt", "Certainty that it comes from someone with the key"],
        ["Een snelle controle bij elk pakketje", "A quick check on every packet"]
      ],
      a: 0,
      why: ["De ontvanger had hetzelfde stempel zelf kunnen maken.", "The receiver could have made the same stamp itself."]
    },
    {
      q: ["Waar wordt een stempel met een sleutel gebruikt?", "Where is a stamp with a key used?"],
      opts: [
        ["Elk pakketje achter het slotje in je browser", "Every packet behind the padlock in your browser"],
        ["De codes van zes cijfers in een tweestaps-app", "The six-digit codes in a two-step app"],
        ["Een inlogkoekje van een website", "A login cookie from a website"],
        ["De kleur van een knop op een website", "The colour of a button on a website"]
      ],
      a: [0, 1, 2],
      why: ["Een knopkleur heeft niets met stempels te maken.", "A button colour has nothing to do with stamps."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een vingerafdruk alleen beschermt niet tegen knoeien, want een knoeier rekent er gewoon een nieuwe bij.", "A fingerprint alone does not protect against tampering, because a tamperer just works out a new one."],
    ["Een stempel (HMAC) is een vingerafdruk van sleutel en bericht samen.", "A stamp (HMAC) is a fingerprint of key and message together."],
    ["Wie geheim én onveranderd wil, versleutelt eerst en stempelt daarna.", "Whoever wants secret and unchanged encrypts first and stamps afterwards."]
  ]
});
