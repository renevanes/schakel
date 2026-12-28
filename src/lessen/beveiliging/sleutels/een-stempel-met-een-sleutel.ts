import { les } from '../../les.ts';

export default les({
  slug: "bev-een-stempel-met-een-sleutel",
  titel: ["Een stempel met een sleutel", "A stamp with a key"],
  doel: ["Ontdek hoe twee partijen met een gedeelde sleutel merken dat iemand aan een bericht heeft gezeten.", "Discover how two parties with a shared key notice that someone has touched a message."],
  leer: ["Een vingerafdruk alleen beschermt niet tegen knoeien: wie het bericht verandert, rekent gewoon een nieuwe vingerafdruk uit. Doe je er een geheime sleutel bij, dan kan alleen wie de sleutel heeft een kloppend stempel maken. Zo’n stempel heet een berichtcode; de gewone heet HMAC. Banken, websites en het slotje in je browser gebruiken het bij elk bericht.", "A fingerprint alone does not protect against tampering: whoever changes the message simply works out a new fingerprint. Add a secret key, and only whoever has the key can make a matching stamp. Such a stamp is called a message code; the usual one is called HMAC. Banks, websites and the padlock in your browser use it with every message."],
  kaarten: [
    {
      kop: ["Een vingerafdruk is niet genoeg", "A fingerprint is not enough"],
      tekst: ["Stuur je een bericht met de vingerafdruk erbij, dan kan iemand onderweg het bericht veranderen en er de nieuwe vingerafdruk bij zetten. De ontvanger rekent na, ziet dat het klopt, en merkt niets. De vingerafdruk zegt alleen dat bericht en vingerafdruk bij elkaar passen. Er moet dus iets in zitten wat die ander niet heeft, net zoals een handtekening iets heeft wat een getypte naam niet heeft.", "If you send a message with the fingerprint attached, someone on the way can change the message and attach the new fingerprint. The receiver checks, sees that it matches, and notices nothing. The fingerprint only says that message and fingerprint fit together. So there has to be something in it that the other person does not have, just as a signature has something that a typed name lacks."],
      bouwer: ["Daarom heb je iets nodig wat de aanvaller niet kan uitrekenen: een stempel dat afhangt van een geheime sleutel. Alleen jij en de ontvanger hebben die sleutel. Een stempel zonder de sleutel namaken is net zo moeilijk als de sleutel raden.", "That is why you need something the attacker cannot work out: a stamp that depends on a secret key. Only you and the receiver have that key. Faking a stamp without the key is as hard as guessing the key."],
      maker: ["Zo’n stempel heet een berichtcode (message authentication code). Het geeft integriteit en authenticiteit tussen twee partijen met een gedeelde sleutel, maar geen onweerlegbaarheid: de ontvanger had hetzelfde stempel ook zelf kunnen maken.", "Such a stamp is called a message authentication code. It gives integrity and authenticity between two parties with a shared key, but no non-repudiation: the receiver could have made the same stamp itself."]
    },
    {
      kop: ["Sleutel en bericht door de vingerafdruk", "Key and message through the fingerprint"],
      tekst: ["Het idee is eenvoudig: neem de sleutel en het bericht samen, en reken daar de vingerafdruk van uit. Wie de sleutel niet heeft, kan bij een veranderd bericht geen kloppend stempel maken. Alleen simpel achter elkaar plakken blijkt niet veilig genoeg: bij sommige vingerafdrukken kun je dan iets achter het bericht zetten en toch een kloppend stempel krijgen. Daarom gaat het in twee rondjes, en die manier heet HMAC.", "The idea is simple: take the key and the message together, and work out the fingerprint of that. Whoever does not have the key cannot make a matching stamp for a changed message. But simply sticking them together turns out not to be safe enough: with some fingerprints you can then add something after the message and still get a valid stamp. That is why it goes in two rounds, and that method is called HMAC."],
      bouwer: ["Zomaar sleutel en bericht achter elkaar zetten gaat met SHA-256 mis. Door de eigenaardigheid van Merkle-Damgård kan een aanvaller er een stukje achter plakken en het stempel daarvoor uitrekenen, zonder de sleutel te kennen. In 2009 overkwam dat de website Flickr.", "Simply putting key and message one after the other goes wrong with SHA-256. Because of the Merkle-Damgård quirk an attacker can stick a piece behind it and work out the stamp for that, without knowing the key. In 2009 that happened to the website Flickr."],
      maker: ["HMAC lost dat op met twee lagen: HMAC = H((K ⊕ opad) ‖ H((K ⊕ ipad) ‖ m)). De binnenste vingerafdruk wordt nog een keer met de sleutel ingepakt, zodat er niets achter te plakken valt. HMAC is sinds 1996 de standaard.", "HMAC solves this with two layers: HMAC = H((K ⊕ opad) ‖ H((K ⊕ ipad) ‖ m)). The inner fingerprint is wrapped with the key once more, so there is nothing to stick behind. HMAC has been the standard since 1996."]
    },
    {
      kop: ["Eerst versleutelen, dan stempelen", "Encrypt first, then stamp"],
      tekst: ["Wil je een bericht geheim én onveranderd houden, dan doe je allebei: versleutelen en stempelen. De ontvanger controleert eerst het stempel. Klopt het niet, dan gooit hij het bericht weg zonder het te ontsleutelen. Dat is slim, want zo doet hij niets met een pakje waarvan hij de afzender niet kent. Omgekeerd zou een aanvaller uit de foutmeldingen stukje bij beetje iets kunnen afleiden. Veel nieuwe methoden doen beide in één keer.", "If you want to keep a message secret and unchanged, you do both: encrypt and stamp. The receiver checks the stamp first. If it does not match, it throws the message away without decrypting it. That is clever, because it does nothing with a parcel whose sender it does not know. The other way round, an attacker could learn something bit by bit from the error messages. Many new methods do both in one go."],
      bouwer: ["De volgorde doet ertoe. Zet je het stempel over de geheimtekst, dan raakt een aanvaller nooit de ontsleuteling. Andersom heeft geleid tot aanvallen waarbij de foutmeldingen van het ontsleutelen het bericht stukje voor stukje verraadden.", "The order matters. Put the stamp over the secret text, and an attacker never touches the decryption. The other way round has led to attacks where the error messages from decrypting gave the message away bit by bit."],
      maker: ["Moderne versleuteling doet beide in één keer (AEAD), zoals AES-GCM en ChaCha20-Poly1305. Het controlegetal heet daar een tag. Het bekijken van de tag moet altijd evenveel tijd kosten, anders verraadt de tijd hoeveel tekens al klopten.", "Modern encryption does both at once (AEAD), like AES-GCM and ChaCha20-Poly1305. The check number is called a tag there. Checking the tag must always take the same time, otherwise the time gives away how many characters already matched."]
    },
    {
      kop: ["Waar je het tegenkomt", "Where you meet it"],
      tekst: ["Elke keer dat je een website met een slotje bezoekt, heeft elk pakketje een stempel. Een inlogkoekje van een website draagt vaak een stempel, zodat je niet zelf kunt veranderen wie je bent. En de codes in je tweestaps-app worden met HMAC gemaakt. Je ziet er nooit iets van. Je merkt het alleen als er iets misgaat: dan word je opeens uitgelogd of wordt een download afgebroken.", "Every time you visit a website with a padlock, every packet has a stamp. A login cookie from a website often carries a stamp, so you cannot change who you are yourself. And the codes in your two-step app are made with HMAC. You never see any of it. You only notice when something goes wrong: you are then suddenly logged out or a download is cut off."],
      bouwer: ["De app met codes van zes cijfers rekent HMAC uit van een gedeelde sleutel en de tijd in blokjes van 30 seconden. De website doet hetzelfde. Kloppen de cijfers, dan heb jij de sleutel op je telefoon. Dat heet TOTP.", "The app with six-digit codes works out HMAC of a shared key and the time in blocks of 30 seconds. The website does the same. If the digits match, you have the key on your phone. That is called TOTP."],
      maker: ["TOTP neemt 31 bits uit de HMAC-SHA1-uitkomst en houdt de rest na delen door een miljoen. SHA-1 is daar nog prima: voor HMAC telt niet of je botsingen kunt maken, alleen of je de uitkomst zonder sleutel kunt voorspellen.", "TOTP takes 31 bits from the HMAC-SHA1 result and keeps the remainder after dividing by a million. SHA-1 is still fine there: for HMAC it does not matter whether you can make collisions, only whether you can predict the result without the key."]
    },
    {
      kop: ["Een voorbeeld: 100 wordt 900", "An example: 100 becomes 900"],
      tekst: ["Je bank krijgt: betaal 100 euro aan Sam, met een stempel. Iemand onderweg maakt er 900 van. De bank rekent het stempel uit met de gedeelde sleutel en ziet dat het niet past bij 900. De betaling gaat niet door. Stuurt iemand precies hetzelfde echte bericht nog een keer, dan klopt het stempel wel. Daarom krijgt elke betaling ook een eigen nummer: een nummer dat al geweest is, wordt geweigerd.", "Your bank receives: pay 100 euros to Sam, with a stamp. Someone on the way turns it into 900. The bank works out the stamp with the shared key and sees it does not fit 900. The payment does not go through. If someone sends exactly the same real message again, the stamp is right. That is why every payment also gets its own number: a number that has been used before is refused."],
      bouwer: ["De aanvaller kan het stempel ook niet aanpassen: daarvoor heeft hij de sleutel nodig. Hij kan het oude bericht wel opnieuw sturen. Daarom zit er ook een volgnummer of tijd in het bericht, zodat de bank een herhaling herkent.", "The attacker cannot adjust the stamp either: for that he needs the key. He can send the old message again, though. That is why there is also a sequence number or time in the message, so the bank recognises a repeat."],
      maker: ["Zo’n herhaalaanval heet een replay. Een stempel over volgnummer, tijd en inhoud samen sluit hem uit. TLS geeft elk pakketje een eigen volgnummer, dat mee in het stempel zit maar niet zelf verstuurd wordt.", "Such a repeat attack is called a replay. A stamp over sequence number, time and content together rules it out. TLS gives each packet its own sequence number, which is included in the stamp but not sent itself."]
    },
    {
      kop: ["Waarom niet gewoon sleutel en bericht achter elkaar?", "Why not just key and message in a row?"],
      tekst: ["Het lijkt makkelijk: zet de sleutel voor het bericht en reken de vingerafdruk uit. Maar bij veel vingerafdrukken, zoals SHA-256, kun je dan iets achter het bericht plakken en de nieuwe vingerafdruk uitrekenen zonder de sleutel te kennen. De vingerafdruk is namelijk de tussenstand waar je gewoon mee verder kunt rekenen. Een aanvaller zet zo een extra opdracht met bedrag 900 achter een echt bericht.", "It seems easy: put the key in front of the message and calculate the fingerprint. But with many fingerprints, such as SHA-256, you can then stick something after the message and calculate the new fingerprint without knowing the key. The fingerprint is simply the intermediate state that you can carry on calculating with. An attacker thus appends an extra order with amount 900 to a real message."],
      bouwer: ["SHA-256 eet het bericht in blokken, en houdt steeds een tussenstand bij. Aan het eind is die tussenstand de vingerafdruk. Wie de vingerafdruk ziet, kent dus de tussenstand, en kan nog blokken toevoegen. Het echte stempel voorkomt dat door twee keer te rekenen: eerst sleutel plus bericht, en dan nog een keer sleutel plus die uitkomst. De tweede ronde verbergt de tussenstand.", "SHA-256 eats the message in blocks, and keeps an intermediate state all the time. At the end that intermediate state is the fingerprint. Whoever sees the fingerprint therefore knows the intermediate state, and can add more blocks. The real stamp prevents that by calculating twice: first key plus message, and then once more key plus that outcome. The second round hides the intermediate state."],
      maker: ["Merkle-Damgård-hashes (MD5, SHA-1, SHA-2) zijn kwetsbaar voor lengte-uitbreiding: uit H(k ∥ m) en |k ∥ m| volgt H(k ∥ m ∥ pad ∥ m′). HMAC berekent H((k ⊕ opad) ∥ H((k ⊕ ipad) ∥ m)) en is bewezen veilig als de compressiefunctie een PRF is. SHA-3, BLAKE2/3 en SHA-512/256 zijn niet kwetsbaar; bij SHA-3 is KMAC de keyed variant.", "Merkle-Damgård hashes (MD5, SHA-1, SHA-2) are vulnerable to length extension: from H(k ∥ m) and |k ∥ m| follows H(k ∥ m ∥ pad ∥ m′). HMAC computes H((k ⊕ opad) ∥ H((k ⊕ ipad) ∥ m)) and is proven secure if the compression function is a PRF. SHA-3, BLAKE2/3 and SHA-512/256 are not vulnerable; with SHA-3, KMAC is the keyed variant."]
    },
    {
      kop: ["Vergelijken zonder iets te verraden", "Comparing without giving anything away"],
      tekst: ["Een server vergelijkt het stempel dat jij stuurt met het stempel dat hij zelf uitrekent. Een gewoon programma stopt bij de eerste letter die anders is. Daardoor is een stempel dat met de goede letter begint een fractie langzamer fout dan een stempel dat meteen fout is. Een aanvaller die heel nauwkeurig meet, kan zo letter voor letter het goede stempel vinden.", "A server compares the stamp you send with the stamp it calculates itself. An ordinary program stops at the first letter that differs. Because of that, a stamp that starts with the right letter is wrong a fraction more slowly than a stamp that is wrong at once. An attacker who measures very precisely can find the right stamp letter by letter that way."],
      bouwer: ["De oplossing: vergelijk altijd alle letters, ook als je al weet dat het fout is, en kijk pas aan het eind. Dan duurt elke vergelijking even lang. Bibliotheken voor versleuteling hebben daar een eigen opdracht voor. Het verschil per letter is maar een paar miljardste seconden, maar met miljoenen pogingen en wat rekenwerk is het toch te meten, zelfs over internet.", "The solution: always compare all letters, even if you already know it is wrong, and only look at the end. Then every comparison takes equally long. Encryption libraries have their own instruction for that. The difference per letter is only a few billionths of a second, but with millions of attempts and some calculation it can still be measured, even over the internet."],
      maker: ["Een vroeg-afbrekende memcmp lekt via timing de lengte van het gemeenschappelijke voorvoegsel. Constant-time vergelijking OR’t de XOR van alle bytes en test pas aan het eind (CRYPTO_memcmp, hmac.compare_digest, crypto.timingSafeEqual). Remote timingaanvallen op HMAC-verificatie zijn praktisch gedemonstreerd, onder meer tegen Xbox 360-bootloaders en webframeworks.", "An early-exit memcmp leaks the length of the common prefix through timing. Constant-time comparison ORs the XOR of all bytes and only tests at the end (CRYPTO_memcmp, hmac.compare_digest, crypto.timingSafeEqual). Remote timing attacks on HMAC verification have been demonstrated in practice, among others against Xbox 360 bootloaders and web frameworks."]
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
