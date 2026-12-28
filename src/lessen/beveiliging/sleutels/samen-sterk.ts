import { les } from '../../les.ts';

export default les({
  slug: "bev-samen-sterk",
  titel: ["Samen sterk: twee soorten sleutels", "Stronger together: two kinds of keys"],
  doel: ["Ontdek waarom bijna alle versleuteling twee soorten sleutels combineert: een sleutelpaar om af te spreken, en AES voor de rest.", "Discover why almost all encryption combines two kinds of keys: a key pair to agree, and AES for the rest."],
  leer: ["Versleutelen met een sleutelpaar is traag en kan maar kleine stukjes aan. AES is razendsnel, maar beide kanten moeten dezelfde sleutel hebben. Daarom doe je het samen: met het sleutelpaar spreek je een nieuwe AES-sleutel af, en daarmee versleutel je de rest. Zo werken het slotje in je browser, je mail en je berichtenapp.", "Encrypting with a key pair is slow and can only handle small pieces. AES is lightning fast, but both sides must have the same key. That is why you do it together: with the key pair you agree a new AES key, and with that you encrypt the rest. That is how the padlock in your browser, your email and your messaging app work."],
  kaarten: [
    {
      kop: ["Twee soorten, twee zwakten", "Two kinds, two weaknesses"],
      tekst: ["Met één gedeelde sleutel (symmetrisch) moet je eerst die sleutel veilig bij de ander krijgen. Met een sleutelpaar (asymmetrisch) hoeft dat niet, maar het rekenen is duizend keer trager en een sleutelpaar kan maar een paar honderd bytes tegelijk versleutelen. Ze hebben dus elk een eigen talent: de een is snel, de ander kan iets veilig overdragen aan een onbekende. Dan ligt het voor de hand om ze samen te gebruiken.", "With one shared key (symmetric) you first have to get that key safely to the other side. With a key pair (asymmetric) you do not need to, but the calculating is a thousand times slower and a key pair can only encrypt a few hundred bytes at once. So each has its own talent: one is fast, the other can hand something safely to a stranger. The obvious step is to use them together."],
      bouwer: ["De oplossing heet hybride versleuteling. Het sleutelpaar doet alleen het moeilijke deel: een sleutel van 32 bytes afspreken of overbrengen. AES met die sleutel doet de rest, of het nu om een bericht of een film gaat.", "The solution is called hybrid encryption. The key pair only does the hard part: agreeing or transporting a key of 32 bytes. AES with that key does the rest, whether it is a message or a film."],
      maker: ["In de vaktaal: een KEM (key encapsulation mechanism) pakt een toevallige sleutel in voor de ontvanger, en een DEM (data encapsulation mechanism) versleutelt de gegevens met AEAD. Bijna elke moderne opzet is zo’n KEM-DEM-combinatie.", "In technical terms: a KEM (key encapsulation mechanism) wraps a random key for the receiver, and a DEM (data encapsulation mechanism) encrypts the data with AEAD. Almost every modern design is such a KEM-DEM combination."]
    },
    {
      kop: ["Een brief in een kluisje", "A letter in a lockbox"],
      tekst: ["Stel je voor: je doet je brief in een kistje met een cijferslot (AES). Het cijfer schrijf je op een briefje en dat stop je in een kluisje dat alleen de ontvanger kan openen (zijn openbare sleutel). Je stuurt kistje en kluisje samen op. De zware kluis hoeft zo maar één keer open, voor een heel klein briefje. En de volgende brief krijgt weer een nieuw cijfer, zodat één gelekt briefje niet alles verraadt.", "Imagine this: you put your letter in a box with a combination lock (AES). You write the combination on a note and put that in a lockbox only the receiver can open (their public key). You send the box and the lockbox together. That way the heavy safe only has to open once, for a very small note. And the next letter gets a new number, so one leaked note does not give everything away."],
      bouwer: ["Zo werkt versleutelde mail met PGP. Voor elk bericht komt er een nieuwe AES-sleutel, die met de openbare sleutel van elke ontvanger apart wordt ingepakt. Zo kan één bericht naar tien mensen zonder het tien keer te versleutelen.", "That is how encrypted email with PGP works. Every message gets a new AES key, which is wrapped separately with the public key of each receiver. That way one message can go to ten people without encrypting it ten times."],
      maker: ["Een nadeel van inpakken met RSA: lekt de geheime sleutel van de ontvanger ooit, dan zijn alle oude berichten te lezen. Daarom gebruiken gesprekken liever een afspraak met tijdelijke sleutels (ephemeral Diffie-Hellman), die na afloop weg zijn.", "A drawback of wrapping with RSA: if the receiver’s secret key ever leaks, all old messages can be read. That is why conversations prefer an agreement with temporary keys (ephemeral Diffie-Hellman), which are gone afterwards."]
    },
    {
      kop: ["Het slotje in je browser", "The padlock in your browser"],
      tekst: ["Opent je browser een website met een slotje, dan spreken ze eerst op een kromme een nieuwe sleutel af. De website zet daar een handtekening onder, zodat je weet dat je met de echte website praat. Daarna gaat alles met AES of ChaCha20. Dat eerste deel duurt een paar honderdste seconde, en je merkt er niets van. Voor een lange film is het trage werk dus even groot als voor één zinnetje.", "When your browser opens a website with a padlock, they first agree a new key on a curve. The website signs it, so you know you are talking to the real website. After that everything goes with AES or ChaCha20. That first part takes a few hundredths of a second, and you notice nothing. So for a long film the slow work is just as big as for a single sentence."],
      bouwer: ["Dat afspreken en ondertekenen heet de handdruk van TLS. Hij kost één keer heen en terug over het netwerk. Daarna is versleutelen zo goedkoop dat je het niet merkt: processors hebben er eigen opdrachten voor.", "That agreeing and signing is called the TLS handshake. It costs one round trip over the network. After that encrypting is so cheap you do not notice it: processors have their own instructions for it."],
      maker: ["In TLS 1.3 komen uit het gedeelde geheim met een sleutelafleidingsfunctie (HKDF) aparte sleutels voor elke richting en voor de handdruk zelf. Elke sleutel heeft één taak, zodat een fout op de ene plek de andere niet raakt.", "In TLS 1.3 a key derivation function (HKDF) turns the shared secret into separate keys for each direction and for the handshake itself. Each key has one job, so a mistake in one place does not affect the others."]
    },
    {
      kop: ["Van begin tot eind", "From end to end"],
      tekst: ["Bij een berichtenapp met versleuteling van begin tot eind hebben alleen jouw telefoon en die van de ander de sleutels. De server van de app ziet alleen geheimtekst. Ook daar spreken de telefoons eerst sleutels af en gaat de rest met AES. Wel ziet de server meestal wie met wie praat, en wanneer. En een kopie in de cloud is soms wél leesbaar, dus kijk na of ook je back-up versleuteld is.", "In a messaging app with end-to-end encryption only your phone and the other phone have the keys. The app’s server only sees secret text. There too the phones first agree keys and the rest goes with AES. The server usually does see who talks to whom, and when. And a copy in the cloud is sometimes readable after all, so check whether your back-up is encrypted too."],
      bouwer: ["Signal en WhatsApp maken na elk bericht een nieuwe sleutel uit de vorige, en spreken af en toe ook een helemaal nieuwe af. Wie één sleutel steelt, kan dan geen oude berichten lezen en ook niet lang meelezen.", "Signal and WhatsApp make a new key from the previous one after every message, and every now and then also agree a completely new one. Whoever steals one key then cannot read old messages, nor read along for long."],
      maker: ["Dat heet de double ratchet: een ratel met de vingerafdruk voor elk bericht, en een ratel met Diffie-Hellman bij elke beurt. Het geeft voorwaartse geheimhouding en herstel na inbraak (post-compromise security).", "That is called the double ratchet: a ratchet with the fingerprint for every message, and a ratchet with Diffie-Hellman at every turn. It gives forward secrecy and recovery after a break-in (post-compromise security)."]
    },
    {
      kop: ["Een voorbeeld: een foto versturen", "An example: sending a photo"],
      tekst: ["Je stuurt een foto van 3 megabyte. Je telefoon maakt een toevallige AES-sleutel van 32 bytes en versleutelt de foto daarmee. Alleen die 32 bytes gaan door het trage sleutelpaar. De foto zelf is in een paar milliseconden versleuteld. Stuur je hem naar een groep van tien, dan gaat er één versleutelde foto weg, en tien kleine sleuteltjes. Zo hoeft de foto niet tien keer verstuurd te worden.", "You send a photo of 3 megabytes. Your phone makes a random AES key of 32 bytes and encrypts the photo with it. Only those 32 bytes go through the slow key pair. The photo itself is encrypted in a few milliseconds. If you send it to a group of ten, one encrypted photo goes out, and ten small keys. So the photo need not be sent ten times."],
      bouwer: ["De versleutelde foto kan zelfs op een gewone server staan. De ontvanger haalt hem op en krijgt de sleutel apart via het versleutelde gesprek. Zonder die sleutel heeft niemand iets aan het bestand.", "The encrypted photo can even sit on an ordinary server. The receiver fetches it and gets the key separately through the encrypted conversation. Without that key nobody can do anything with the file."],
      maker: ["Met RSA-3072 duurt één bewerking met de geheime sleutel ongeveer een milliseconde; met AES-GCM gaat er een gigabyte per seconde doorheen. De verhouding is meer dan duizend keer, en daarom versleutelt niemand een foto direct met RSA.", "With RSA-3072 one operation with the secret key takes about a millisecond; with AES-GCM a gigabyte per second goes through. The ratio is more than a thousand times, and that is why nobody encrypts a photo directly with RSA."]
    },
    {
      kop: ["Een sleutel in een sleutel", "A key inside a key"],
      tekst: ["Grote clouddiensten versleutelen miljarden bestanden. Ze geven elk bestand een eigen AES-sleutel. Die sleutels worden zelf weer versleuteld met één hoofdsleutel, die in een extra beveiligde kast staat en die nooit verlaat. Wil je bij een bestand, dan vraag je de kast om alleen dat ene sleuteltje open te maken. Zo hoeft de hoofdsleutel nooit door het netwerk.", "Large cloud services encrypt billions of files. They give each file its own AES key. Those keys are themselves encrypted with one master key, which sits in an extra secured cabinet and never leaves it. If you want a file, you ask the cabinet to open just that one small key. That way the master key never travels through the network."],
      bouwer: ["Dit heet een envelop: het bestand zit in een envelop met een eigen sleutel, en die sleutel zit in een tweede envelop. Het voordeel: wil je de hoofdsleutel vervangen, dan hoef je alleen alle kleine sleuteltjes opnieuw in te pakken, niet alle bestanden. En wie een bestand wist, gooit alleen het sleuteltje weg. Toegang regel je op één plek: wie mag de kast vragen?", "This is called an envelope: the file sits in an envelope with its own key, and that key sits in a second envelope. The advantage: if you want to replace the master key, you only need to rewrap all the small keys, not all the files. And whoever deletes a file only throws away the small key. Access is managed in one place: who may ask the cabinet?"],
      maker: ["Envelope encryption: een data encryption key (DEK) per object versleutelt de data (vaak AES-GCM); de DEK wordt gewrapt met een key encryption key (KEK) in een KMS of HSM. Rotatie van de KEK vereist alleen herwrapping van DEK’s. Crypto-shredding verwijdert data door de DEK te vernietigen. Toegang en audit lopen via de KMS-API; de KEK verlaat de HSM niet.", "Envelope encryption: a data encryption key (DEK) per object encrypts the data (often AES-GCM); the DEK is wrapped with a key encryption key (KEK) in a KMS or HSM. Rotating the KEK only requires rewrapping DEKs. Crypto-shredding deletes data by destroying the DEK. Access and audit go through the KMS API; the KEK does not leave the HSM."]
    },
    {
      kop: ["Een bericht aan de hele groep", "A message to the whole group"],
      tekst: ["In een groepsapp met twintig mensen wil je niet elk bericht twintig keer apart versleutelen. Daarom maakt je telefoon een groepssleutel voor jouw berichten, en stuurt die één keer naar ieder lid, versleuteld met hun eigen sleutelpaar. Daarna versleutel je elk bericht één keer. Gaat er iemand uit de groep, dan maakt iedereen een nieuwe sleutel, zodat die persoon niet verder kan meelezen.", "In a group chat with twenty people you do not want to encrypt every message twenty times separately. That is why your phone makes a group key for your messages, and sends it once to every member, encrypted with their own key pair. After that you encrypt each message once. If someone leaves the group, everyone makes a new key, so that person cannot keep reading."],
      bouwer: ["Je groepssleutel verandert ook na elk bericht: je telefoon maakt er met een vingerafdruk een nieuwe van en gooit de oude weg. Lekt de sleutel van vandaag, dan zijn oude berichten nog veilig. Bij heel grote groepen wordt het vernieuwen na een vertrek veel werk. Een nieuwere manier ordent de leden in een boom, zodat er maar een paar sleutels hoeven te veranderen.", "Your group key also changes after every message: your phone makes a new one from it with a fingerprint and throws the old one away. If today’s key leaks, old messages are still safe. In very large groups, renewing after someone leaves becomes a lot of work. A newer method arranges the members in a tree, so only a few keys need to change."],
      maker: ["Signal-groepen gebruiken sender keys: elke afzender verspreidt een chain key en signing key via paarsgewijze sessies, en ratchet de chain key per bericht met een KDF voor forward secrecy. Bij lidwijziging moeten sender keys opnieuw worden gedistribueerd, O(n) werk. Messaging Layer Security (RFC 9420, 2023) gebruikt TreeKEM, met updates in O(log n).", "Signal groups use sender keys: each sender distributes a chain key and signing key via pairwise sessions, and ratchets the chain key per message with a KDF for forward secrecy. On membership change, sender keys must be redistributed, O(n) work. Messaging Layer Security (RFC 9420, 2023) uses TreeKEM, with updates in O(log n)."]
    }
  ],
  proef: {
    w: "hybride",
    kop: ["Proefje: een versleuteld bericht", "Try it: an encrypted message"],
    tekst: ["Zet de stappen op volgorde, van een nieuwe sleutel tot een bericht dat de ander kan lezen.", "Put the steps in order, from a new key to a message the other side can read."],
    opdracht: ["Zet alle stappen in de goede volgorde.", "Put all the steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom versleutel je een foto niet direct met een sleutelpaar?", "Why do you not encrypt a photo directly with a key pair?"],
      opts: [
        ["Het is veel te traag en past maar op kleine stukjes", "It is far too slow and only fits small pieces"],
        ["Een sleutelpaar kan alleen tekst versleutelen", "A key pair can only encrypt text"],
        ["Dan kan de ontvanger de foto nooit openen", "Then the receiver can never open the photo"],
        ["Foto’s zijn al versleuteld als je ze maakt", "Photos are already encrypted when you take them"]
      ],
      a: 0,
      why: ["Daarom gaat alleen de AES-sleutel door het sleutelpaar.", "That is why only the AES key goes through the key pair."]
    },
    {
      q: ["Zet op volgorde wat je browser doet bij een website met een slotje.", "Put in order what your browser does with a website with a padlock."],
      opts: [
        ["Een nieuwe sleutel afspreken op een kromme", "Agree a new key on a curve"],
        ["De handtekening van de website controleren", "Check the website’s signature"],
        ["Uit het gedeelde geheim AES-sleutels maken", "Make AES keys from the shared secret"],
        ["De pagina versleuteld met AES ophalen", "Fetch the page encrypted with AES"]
      ],
      why: ["Eerst afspreken en controleren, dan snel versleutelen.", "First agree and check, then encrypt fast."],
      kind: "order"
    },
    {
      q: ["Wat ziet de server van een app met versleuteling van begin tot eind?", "What does the server of an app with end-to-end encryption see?"],
      opts: [
        ["Alleen geheimtekst die hij niet kan lezen", "Only secret text it cannot read"],
        ["Alle berichten, maar pas een dag later", "All messages, but only a day later"],
        ["De berichten, maar niet de foto’s", "The messages, but not the photos"],
        ["De sleutels, maar niet de berichten", "The keys, but not the messages"]
      ],
      a: 0,
      why: ["Alleen de telefoons hebben de sleutels.", "Only the phones have the keys."]
    }
  ],
  kern: [
    ["Een sleutelpaar is traag, AES is snel maar heeft een gedeelde sleutel nodig.", "A key pair is slow, AES is fast but needs a shared key."],
    ["Daarom spreek je met een sleutelpaar een AES-sleutel af en versleutel je de rest met AES.", "So you agree an AES key with a key pair and encrypt the rest with AES."],
    ["Zo werken het slotje in je browser en berichtenapps die van begin tot eind versleutelen.", "That is how the padlock in your browser and end-to-end encrypted messaging apps work."]
  ]
});
