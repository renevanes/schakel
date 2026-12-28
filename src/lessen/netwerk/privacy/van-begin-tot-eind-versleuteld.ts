import { les } from '../../les.ts';

export default les({
  slug: "net-van-begin-tot-eind-versleuteld",
  titel: ["Versleuteld van begin tot eind", "Encrypted from end to end"],
  doel: ["Ontdek wie er kan meelezen met een chatbericht, en wat versleuteling van begin tot eind daaraan verandert.", "Discover who can read along with a chat message, and what end-to-end encryption changes about that."],
  leer: ["Met het slotje (https) is een bericht onderweg versleuteld, maar de server van de dienst kan het lezen. Bij versleuteling van begin tot eind hebben alleen de telefoons van jou en de ander de sleutel. De dienst ziet dan nog wel wie, wanneer en hoe vaak, en wie je ontgrendelde telefoon pakt, leest gewoon mee.", "With the padlock (https) a message is encrypted on the way, but the server of the service can read it. With end-to-end encryption only your phone and the other person’s phone have the key. The service still sees who, when and how often, and whoever picks up your unlocked phone simply reads along."],
  kaarten: [
    {
      kop: ["Onderweg op slot", "Locked on the way"],
      tekst: ["Stuur je een bericht via een website met een slotje (https), dan kan niemand onderweg meelezen: niet de wifi in het café en niet je internetaanbieder. Maar bij de server van de dienst gaat het slot eraf. Daar staat je bericht leesbaar, en de dienst kan het lezen, bewaren of doorgeven. Het is als post die in een dicht busje rijdt, maar op het sorteercentrum uit de envelop wordt gehaald.", "If you send a message through a website with a padlock (https), nobody can read along on the way: not the wifi in the café and not your internet provider. But at the server of the service the lock comes off. There your message is readable, and the service can read it, keep it or pass it on. It is like post that travels in a closed van, but is taken out of the envelope at the sorting centre."],
      bouwer: ["Https versleutelt het verkeer tussen jouw apparaat en de server. Op de server wordt het bericht weer leesbaar gemaakt, zodat hij het kan bewaren en doorsturen. Die server ziet dus alles. Breekt iemand in op de server, dan liggen alle berichten open.", "Https encrypts the traffic between your device and the server. On the server the message is made readable again, so it can store it and pass it on. So that server sees everything. If someone breaks into the server, all the messages lie open."],
      maker: ["Bij versleuteling onderweg heeft de server de sleutel. Dat maakt zoeken in je berichten en ze terugzetten op een nieuwe telefoon makkelijk. Maar de dienst, iemand die de server kraakt of iemand die het van een rechter mag, kan dan ook bij de inhoud.", "With encryption on the way, the server has the key. That makes searching your messages and putting them back on a new phone easy. But then the service, someone who breaks into the server or someone a judge allows to can also get to the content."]
    },
    {
      kop: ["Van begin tot eind", "From end to end"],
      tekst: ["Bij versleuteling van begin tot eind (end-to-end) maakt jouw telefoon het bericht onleesbaar, en alleen de telefoon van de ander kan het weer lezen. De sleutels staan alleen op die twee telefoons. De server stuurt een onleesbaar pakketje door en kan het zelf niet openen. Veel chatapps werken zo. Zelfs als iemand inbreekt bij het bedrijf, valt er niets te lezen.", "With end-to-end encryption your phone makes the message unreadable, and only the other person’s phone can read it again. The keys are only on those two phones. The server passes on an unreadable packet and cannot open it itself. Many chat apps work like this. Even if someone breaks into the company, there is nothing to read."],
      bouwer: ["Elke telefoon maakt zijn eigen sleutels: een open sleutel die iedereen mag hebben, en een geheime die de telefoon nooit verlaat. Jouw telefoon sluit het bericht af met de open sleutel van de ander; alleen diens geheime sleutel krijgt het weer open.", "Every phone makes its own keys: an open key that anyone may have, and a secret one that never leaves the phone. Your phone locks the message with the other person’s open key; only their secret key can open it again."],
      maker: ["Twee telefoons spreken eerst samen een sleutel af, zonder die sleutel zelf over de lijn te sturen. Daarna maken ze voor elk bericht een nieuwe sleutel, zodat een sleutel die later bekend wordt de eerdere berichten niet opent. Met een code die je samen vergelijkt, kijk je na dat niemand er een eigen sleutel tussen zette.", "Two phones first agree a key together, without sending that key itself over the line. After that they make a new key for every message, so that a key that becomes known later does not open the earlier messages. With a code that you compare together, you check that nobody put their own key in between."]
    },
    {
      kop: ["Wat de dienst toch ziet", "What the service still sees"],
      tekst: ["De inhoud kan de dienst niet lezen. Maar hij weet wel wie berichten stuurt aan wie, wanneer, hoe vaak en hoe groot ze zijn: de metadata. Sommige chatapps bewaren daar zo weinig mogelijk van, andere veel. Ook je profielfoto en de naam van een groep zijn niet altijd versleuteld. Kies je een chatapp, let dan niet alleen op het woord versleuteld, maar ook op wat het bedrijf over dit soort gegevens zegt.", "The service cannot read the content. But it does know who sends messages to whom, when, how often and how big they are: the metadata. Some chat apps keep as little of that as possible, others a lot. Your profile photo and the name of a group are not always encrypted either. When you choose a chat app, look not only for the word encrypted, but also at what the company says about this kind of data."],
      bouwer: ["Versleuteling van begin tot eind beschermt de inhoud, niet de metadata. Om een bericht te bezorgen moet de server weten naar wie het gaat. Een app die ook al je contacten naar zijn server stuurt, weet daarnaast wie je allemaal kent.", "End-to-end encryption protects the content, not the metadata. To deliver a message the server has to know who it is for. An app that also sends your whole contact list to its server knows on top of that everyone you know."],
      maker: ["Sommige apps verbergen zelfs de afzender voor hun eigen server, of bewaren alleen wanneer iemand voor het laatst online was. Toch blijven het tijdstip en de grootte van berichten te zien. Wie lang meekijkt, ziet uit zulke patronen wie bij elkaar hoort.", "Some apps even hide the sender from their own server, or only keep when someone was last online. Still, the time and the size of messages remain visible. Whoever watches for a long time sees from such patterns who belongs together."]
    },
    {
      kop: ["Je telefoon zelf", "Your phone itself"],
      tekst: ["Versleuteling beschermt het bericht onderweg en op de server, niet op je telefoon. Pakt iemand je ontgrendelde telefoon, dan leest hij alles. Een schermafbeelding die de ander maakt, kan ook rondgaan. En een reservekopie van je chats in de cloud is niet altijd versleuteld. Zet dus een code op je telefoon, en kijk hoe je reservekopie bewaard wordt.", "Encryption protects the message on the way and on the server, not on your phone. If someone picks up your unlocked phone, they read everything. A screenshot the other person takes can go round too. And a backup of your chats in the cloud is not always encrypted. So put a code on your phone, and check how your backup is stored."],
      bouwer: ["Op je telefoon staan de berichten weer leesbaar, anders kun je ze zelf niet lezen. Een code op je telefoon versleutelt de opslag zolang hij op slot zit. In veel chatapps kun je de reservekopie apart versleutelen, met een eigen wachtwoord.", "On your phone the messages are readable again, otherwise you could not read them yourself. A code on your phone encrypts the storage as long as it is locked. In many chat apps you can encrypt the backup separately, with its own password."],
      maker: ["De zwakste plek is vaak het apparaat zelf: gijzelsoftware, een app met te veel rechten of iemand die even over je schouder meekijkt. Kies bij je reservekopie daarom voor versleuteling met een sleutel die alleen jij hebt; anders kan de aanbieder van de cloud erbij.", "The weakest spot is often the device itself: ransomware, an app with too many rights or someone looking over your shoulder for a moment. So for your backup choose encryption with a key that only you have; otherwise the cloud provider can get to it."]
    },
    {
      kop: ["Een voorbeeld: een brief in een kistje", "An example: a letter in a box"],
      tekst: ["Stel dat je een brief in een kistje met een slot stuurt, en alleen je vriendin heeft het sleuteltje. De post kan het kistje vervoeren, wegen en zien van wie het komt, maar niet openmaken. Zo werkt versleuteling van begin tot eind: de dienst brengt het bericht, maar leest het niet. Het sleuteltje gaat nooit met de post mee, en dat is precies waarom het werkt.", "Imagine sending a letter in a locked box, and only your friend has the key. The post office can carry the box, weigh it and see who sent it, but cannot open it. That is how end-to-end encryption works: the service delivers the message, but does not read it. The key never travels with the post, and that is exactly why it works."],
      bouwer: ["In veel chatapps kun je met de ander een code vergelijken, of elkaars QR-code scannen. Zijn de codes gelijk, dan weet je zeker dat niemand ertussen zit.", "In many chat apps you can compare a code with the other person, or scan each other’s QR code. If the codes match, you know for sure that nobody is in between."],
      maker: ["Die code is een vingerafdruk van de open sleutels van jullie twee. Zou de server stiekem een eigen sleutel ertussen zetten, dan verandert de code. Vergelijken sluit zo een man-in-the-middle uit.", "That code is a fingerprint of the public keys of the two of you. If the server secretly put its own key in between, the code would change. Comparing therefore rules out a man-in-the-middle."]
    },
    {
      kop: ["Is het echt de goede telefoon?", "Is it really the right phone?"],
      tekst: ["Versleuteling van begin tot eind helpt alleen als je echt met de telefoon van je vriend praat. Stel dat de server stiekem zijn eigen sleutel geeft in plaats van die van je vriend. Dan maakt hij alles open, leest mee en sluit het weer. Jij merkt daar niets van. Daarom heeft een goede chatapp een code die jullie kunnen vergelijken, door elkaars scherm te scannen. Is die gelijk, dan zit er niemand tussen.", "End-to-end encryption only helps if you are really talking to your friend’s phone. Suppose the server secretly hands out its own key instead of your friend’s. Then it opens everything, reads along and seals it again. You would not notice. That is why a good chat app has a code you can compare, by scanning each other’s screen. If it is the same, there is nobody in between."],
      bouwer: ["Daarom laten chat-apps een code zien, een reeks cijfers of een QR-code, die uit beide sleutels berekend is. Leg je telefoons naast elkaar of lees de cijfers aan elkaar voor. Zijn ze gelijk, dan zit er niemand tussen. Verandert de code later, dan meldt de app dat, bijvoorbeeld omdat je vriend een nieuwe telefoon heeft.", "That is why chat apps show a code, a row of digits or a QR code, calculated from both keys. Put your phones side by side or read the digits to each other. If they match, nobody is in between. If the code changes later, the app tells you, for example because your friend has a new phone."],
      maker: ["Dit beschermt tegen een man-in-the-middle-aanval door de sleutelserver. Signal noemt het safety number, WhatsApp beveiligingscode: een vingerafdruk van beide identiteitssleutels. WhatsApp en iMessage voeren daarnaast sleuteltransparantie in: een openbaar, alleen-aanvullend logboek van sleutels dat apps automatisch controleren.", "This protects against a man-in-the-middle attack by the key server. Signal calls it a safety number, WhatsApp a security code: a fingerprint of both identity keys. WhatsApp and iMessage are also introducing key transparency: a public, append-only log of keys that apps check automatically."]
    },
    {
      kop: ["Sleutels die steeds wisselen", "Keys that keep changing"],
      tekst: ["Een goede chat-app gebruikt niet één sleutel voor al je berichten. Na elk bericht maakt hij een nieuwe, en de oude gooit hij weg. Steelt iemand vandaag een sleutel, dan kan hij daarmee je oude berichten niet openmaken: die sleutels bestaan niet meer. Het is alsof je elke dag een nieuw slot op de deur zet en de oude sleutel laat smelten. Je merkt er zelf niets van: de twee telefoons regelen het samen.", "A good chat app does not use one key for all your messages. After every message it makes a new one, and throws the old one away. If someone steals a key today, they cannot open your old messages with it: those keys no longer exist. It is as if you put a new lock on the door every day and melt down the old key. You notice nothing yourself: the two phones arrange it together."],
      bouwer: ["Af en toe mengen de telefoons ook nieuw toeval in de sleutels, bij elk antwoord heen en terug. Daardoor herstelt het gesprek zich: ook wie ooit een sleutel had, kan na een paar berichten niet meer meelezen. Zo beperkt één gestolen sleutel de schade tot een heel klein stukje van het gesprek.", "Now and then the phones also mix fresh randomness into the keys, with every reply back and forth. That makes the conversation heal itself: even whoever once had a key can no longer read along after a few messages. That way one stolen key limits the damage to a very small part of the conversation."],
      maker: ["Het Signal-protocol gebruikt de Double Ratchet: een symmetrische ratel (hash-keten per bericht) voor forward secrecy, en een Diffie-Hellman-ratel bij elke beurtwissel voor post-compromise security. Sinds 2023 voegt Signal met PQXDH een sleutelafspraak toe die ook tegen toekomstige quantumcomputers bestand moet zijn.", "The Signal protocol uses the Double Ratchet: a symmetric ratchet (hash chain per message) for forward secrecy, and a Diffie-Hellman ratchet at every turn change for post-compromise security. Since 2023 Signal has added PQXDH, a key agreement meant to withstand future quantum computers too."]
    }
  ],
  proef: {
    w: "meelezen",
    kop: ["Proefje: wie kan meelezen?", "Try it: who can read along?"],
    tekst: ["Je stuurt een bericht in een chatapp met versleuteling van begin tot eind. Kies bij elk wat hij van je bericht te zien krijgt.", "You send a message in a chat app with end-to-end encryption. For each one, choose what they get to see of your message."],
    opdracht: ["Kies bij alle vijf het goede antwoord.", "Choose the right answer for all five."]
  },
  vragen: [
    {
      q: ["Je stuurt een bericht via een website met een slotje (https). Wie kan het lezen?", "You send a message through a website with a padlock (https). Who can read it?"],
      opts: [
        ["De server van de dienst zelf", "The server of the service itself"],
        ["Iedereen op dezelfde wifi", "Everyone on the same wifi"],
        ["Je internetaanbieder onderweg", "Your internet provider on the way"],
        ["Niemand, ook de dienst niet", "Nobody, not even the service"]
      ],
      a: 0,
      why: ["Onderweg is het op slot, maar bij de server gaat het slot eraf.", "It is locked on the way, but at the server the lock comes off."]
    },
    {
      q: ["Wat betekent versleuteling van begin tot eind?", "What does end-to-end encryption mean?"],
      opts: [
        ["Alleen de telefoons van jou en de ander hebben de sleutel", "Only your phone and the other phone have the key"],
        ["Het bericht is versleuteld tot het bij de server is", "The message is encrypted until it reaches the server"],
        ["Het bericht wordt na het lezen vanzelf gewist", "The message is deleted by itself after reading"],
        ["De server bewaart een kopie van elke sleutel", "The server keeps a copy of every key"]
      ],
      a: 0,
      why: ["De server stuurt het door, maar kan het zelf niet openen.", "The server passes it on, but cannot open it itself."]
    },
    {
      q: ["Waartegen helpt versleuteling van begin tot eind niet?", "What does end-to-end encryption not protect against?"],
      opts: [
        ["Iemand die je ontgrendelde telefoon pakt", "Someone who picks up your unlocked phone"],
        ["Meelezen door de wifi in het café", "Reading along by the café wifi"],
        ["Meelezen door het bedrijf achter de app", "Reading along by the company behind the app"],
        ["Iemand die onderweg pakketjes opvangt", "Someone catching packets on the way"]
      ],
      a: 0,
      why: ["Op je telefoon staat het bericht weer leesbaar.", "On your phone the message is readable again."]
    }
  ],
  kern: [
    ["Met https is een bericht onderweg versleuteld, maar de server van de dienst kan het lezen.", "With https a message is encrypted on the way, but the server of the service can read it."],
    ["Bij versleuteling van begin tot eind hebben alleen de twee telefoons de sleutel.", "With end-to-end encryption only the two phones have the key."],
    ["De dienst ziet nog wel de metadata, en op een ontgrendelde telefoon leest iedereen mee.", "The service still sees the metadata, and on an unlocked phone anyone can read along."]
  ]
});
