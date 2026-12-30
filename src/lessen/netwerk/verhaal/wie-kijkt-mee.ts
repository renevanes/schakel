import { les } from '../../les.ts';

export default les({
  slug: "verhaal-netwerk-wie-kijkt-mee",
  titel: ["Wie kan er meekijken?", "Who can listen in?"],
  doel: ["Ontdek waar een bericht onderweg kwetsbaar is, en hoe versleuteling, goede wachtwoorden en een scherp oog je beschermen.", "Discover where a message is vulnerable on the way, and how encryption, good passwords and a sharp eye protect you."],
  leer: ["Onderweg gaat je bericht langs veel computers. Versleuteling maakt het onleesbaar voor wie meekijkt, maar de zwakste plek is vaak een mens die een wachtwoord of code weggeeft.", "On the way your message passes many computers. Encryption makes it unreadable for anyone listening in, but the weakest spot is often a person who gives away a password or code."],
  kaarten: [
    {
      kop: ["Een ansichtkaart", "A postcard"],
      tekst: ["Een pakketje zonder versleuteling is als een ansichtkaart: iedereen die hem onderweg vasthoudt, kan meelezen. Je pakketje gaat langs je router, je provider en tien tot twintig routers. Bij openbare wifi kan zelfs iemand in hetzelfde café meekijken. Meestal doet niemand dat, want jouw verkeer is maar een druppel in de zee. Maar je merkt het ook niet als het wel gebeurt, en dat is precies het probleem.", "A packet without encryption is like a postcard: anyone who holds it on the way can read along. Your packet passes your router, your provider and ten to twenty routers. On public wifi, even someone in the same café can listen in. Usually nobody does, because your traffic is only a drop in the ocean. But you do not notice if it does happen, and that is exactly the problem."],
      bouwer: ["Zonder versleuteling ziet elke computer op de route wat er in een pakketje staat. Op een open wifi-netwerk kan een ander apparaat de radiogolven opvangen. Daarom gebruikt bijna elke site nu versleuteling.", "Without encryption every computer on the route sees what is in a packet. On an open wifi network another device can pick up the radio waves. That is why almost every site now uses encryption."],
      maker: ["Wie een verbinding kan afluisteren of ertussen kan gaan zitten (een man-in-het-midden), kan onversleutelde gegevens lezen en zelfs veranderen. Ook met versleuteling blijft zichtbaar met welke server je praat en hoeveel data er gaat.", "Whoever can eavesdrop on a connection or sit in between (a man in the middle) can read and even change unencrypted data. Even with encryption, it stays visible which server you talk to and how much data goes back and forth."]
    },
    {
      kop: ["Een slot dat alleen de ontvanger opent", "A lock only the receiver opens"],
      tekst: ["Versleutelen is het bericht omzetten in onleesbare tekens, met een geheime sleutel. Alleen wie de goede sleutel heeft, kan het weer lezen. Het slotje naast een webadres betekent: dit gesprek is versleuteld. Je kaart gaat dan in een stalen kistje op reis. Iedereen mag het kistje zien en doorgeven, maar openmaken lukt alleen aan het eind. Hoelang iemand het ook schudt, er komt niets uit.", "Encrypting is turning the message into unreadable characters, with a secret key. Only whoever has the right key can read it again. The padlock next to a web address means: this conversation is encrypted. Your card then travels in a steel box. Everyone may see the box and pass it on, but only at the end can it be opened. However long someone shakes it, nothing comes out."],
      bouwer: ["Bij HTTPS spreken je browser en de site eerst een geheime sleutel af, zonder dat iemand onderweg die kan zien. Daarna versleutelen ze alles. Het slotje zegt ook dat de site een bewijs heeft dat hij echt die naam heeft.", "With HTTPS your browser and the site first agree on a secret key, without anyone on the way being able to see it. After that they encrypt everything. The padlock also says that the site has proof that it really has that name."],
      maker: ["TLS gebruikt sleuteluitwisseling (zoals elliptische-kromme Diffie-Hellman) om een gedeeld geheim af te spreken, en een digitaal bewijs met een handtekening van een vertrouwde partij om te laten zien wie de server is. Daarna versleutelt een snel symmetrisch algoritme zoals AES alle data.", "TLS uses key exchange (like elliptic-curve Diffie-Hellman) to agree on a shared secret, and a digital proof signed by a trusted party to show who the server is. After that a fast symmetric algorithm like AES encrypts all the data."]
    },
    {
      kop: ["De zwakste plek is een mens", "The weakest spot is a person"],
      tekst: ["Versleuteling is heel sterk. Daarom proberen oplichters jou iets te laten doen: op een nepknop klikken, je wachtwoord intypen op een nepsite of een code doorgeven. Een lang, eigen wachtwoord per site en kalm blijven bij haast helpen het meest. Een inbreker breekt ook niet door de muur als iemand zelf de deur opendoet. Twijfel je, wacht dan even en vraag het aan iemand anders.", "Encryption is very strong. That is why scammers try to make you do something: click a fake button, type your password on a fake site or pass on a code. A long, unique password per site and staying calm when rushed help the most. A burglar does not break through the wall either if someone opens the door for them. If in doubt, wait a moment and ask someone else."],
      bouwer: ["Nepberichten (phishing) spelen in op schrik of haast: je account wordt geblokkeerd, je pakketje is vast. Controleer het adres, typ het zelf in, en geef nooit een inlogcode aan iemand die erom vraagt. Een wachtwoordkluis onthoudt lange wachtwoorden voor je.", "Fake messages (phishing) play on fright or hurry: your account will be blocked, your parcel is stuck. Check the address, type it yourself, and never give a login code to someone who asks for it. A password manager remembers long passwords for you."],
      maker: ["Social engineering omzeilt techniek door mensen te misleiden. Tweestapsverificatie helpt, maar niet als je de code zelf doorgeeft; sleutels volgens FIDO2 (passkeys) zijn bestand tegen nepsites omdat ze aan de echte domeinnaam gebonden zijn.", "Social engineering bypasses technology by misleading people. Two-step verification helps, but not if you pass on the code yourself; FIDO2 keys (passkeys) resist fake sites because they are bound to the real domain name."]
    },
    {
      kop: ["Een voorbeeld: wifi in een café", "An example: wifi in a café"],
      tekst: ["In een café kies je het gratis wifi-netwerk. Iemand aan het tafeltje naast je kan een netwerk maken met precies dezelfde naam. Kies je per ongeluk dat netwerk, dan gaat al je verkeer via zijn laptop. Websites met een slotje blijven voor hem onleesbaar, maar hij ziet wel welke sites je bezoekt. Voor iets belangrijks, zoals bankzaken, gebruik je liever de verbinding van je eigen telefoon.", "In a café you choose the free wifi network. Someone at the next table can make a network with exactly the same name. If you pick that network by mistake, all your traffic goes through their laptop. Websites with a padlock stay unreadable for them, but they do see which sites you visit. For something important, such as banking, it is better to use the connection of your own phone."],
      bouwer: ["Een nepnetwerk met een bekende naam lijkt precies op het echte. Versleuteling beschermt de inhoud van wat je stuurt; de naam van de website lekt soms nog wel. Een VPN versleutelt al je verkeer tot aan een computer verderop.", "A fake network with a familiar name looks exactly like the real one. Encryption protects the content of what you send; the name of the website sometimes still leaks. A VPN encrypts all your traffic up to a computer further along."],
      maker: ["Bij HTTPS is de naam van de server vaak nog te zien in het eerste bericht en in de vraag naar het adres, tenzij ook die versleuteld zijn. Een VPN verplaatst het vertrouwen: nu ziet de aanbieder van de VPN wat eerst het café kon zien.", "With HTTPS the server name is often still visible in the first message and in the question for the address, unless those are encrypted too. A VPN moves the trust: now the VPN provider sees what the café could see before."]
    },
    {
      kop: ["Een waarschuwing van je browser", "A warning from your browser"],
      tekst: ["Soms zegt je browser: deze verbinding is niet privé. Dat betekent dat het bewijs van de website niet klopt. Misschien is het een fout van de site, maar misschien zit er iemand tussen. Klik dan niet door, en vul daar zeker geen wachtwoord in. Wacht een uur en probeer het nog eens, of ga er via een ander netwerk heen. Is de melding dan weg, dan lag het aan de verbinding waar je op zat.", "Sometimes your browser says: this connection is not private. That means the website’s proof does not check out. Maybe it is a mistake by the site, but maybe someone is in between. Do not click through, and certainly do not enter a password there. Wait an hour and try again, or go there through another network. If the message is then gone, it was the connection you were on."],
      bouwer: ["Een website laat bij elk bezoek een certificaat zien: een digitaal bewijs dat hij echt is, ondertekend door een bekende uitgever. De browser controleert dat. Klopt het niet, of is het verlopen, dan waarschuwt hij.", "On every visit a website shows a certificate: a digital proof that it is genuine, signed by a well-known issuer. The browser checks it. If it does not match, or has expired, it warns you."],
      maker: ["De browser kijkt of de naam in het certificaat bij de site hoort, of het nog geldig is, en of de rij handtekeningen eindigt bij een uitgever die in zijn eigen lijst staat. Doorklikken zet precies de controle uit die iemand in het midden tegenhoudt.", "The browser checks whether the name in the certificate belongs to the site, whether it is still valid, and whether the chain of signatures ends at an issuer in its own list. Clicking through switches off exactly the check that stops someone in the middle."]
    }
  ],
  proef: {
    w: "pv-veilig",
    kop: ["Veilig of pas op?", "Safe or watch out?"],
    tekst: ["Hier zie je zes situaties online. Kies bij elke situatie of het veilig is of dat je moet oppassen.", "Here you see six situations online. For each one, choose whether it is safe or whether you should watch out."],
    opdracht: ["Beoordeel alle zes de situaties goed.", "Judge all six situations correctly."]
  },
  vragen: [
    {
      q: ["Waarom is een onversleuteld pakketje als een ansichtkaart?", "Why is an unencrypted packet like a postcard?"],
      opts: [
        ["Iedereen die het onderweg vasthoudt, kan meelezen", "Anyone who holds it on the way can read along"],
        ["Het heeft een plaatje aan de voorkant, net als een foto", "It has a picture on the front, just like a photo"],
        ["Het komt altijd een paar dagen te laat aan", "It always arrives a few days late"],
        ["Er past maar weinig tekst op, net als op een kaart", "Only a little text fits, just like on a card"]
      ],
      a: 0,
      why: ["Het gaat langs veel computers. Zonder versleuteling kan elke computer op de route het lezen.", "It passes many computers. Without encryption every computer on the route can read it."]
    },
    {
      q: ["Wat betekent het slotje naast een webadres?", "What does the padlock next to a web address mean?"],
      opts: [
        ["Het gesprek met de site is versleuteld", "The conversation with the site is encrypted"],
        ["De site is altijd te vertrouwen en echt", "The site can always be trusted and is real"],
        ["De site is gratis en vraagt geen geld", "The site is free and asks for no money"],
        ["Je wachtwoord voor de site is sterk genoeg", "Your password for the site is strong enough"]
      ],
      a: 0,
      why: ["Het slotje zegt dat niemand onderweg kan meelezen. Een nepsite kan ook een slotje hebben, dus kijk ook naar het adres.", "The padlock says nobody on the way can read along. A fake site can also have a padlock, so look at the address too."]
    },
    {
      q: ["Iemand belt en vraagt om de inlogcode op je telefoon. Wat doe je?", "Someone calls and asks for the login code on your phone. What do you do?"],
      opts: [
        ["Niet geven, want die code is alleen voor jou", "Not give it, because that code is only for you"],
        ["Snel geven, anders wordt je account geblokkeerd", "Give it quickly, otherwise your account will be blocked"],
        ["Geven als de beller vriendelijk is", "Give it if the caller is friendly"],
        ["De code in een bericht terugsturen", "Send the code back in a message"]
      ],
      a: 0,
      why: ["Met die code kan de beller inloggen als jou. Echte bedrijven vragen er nooit om.", "With that code the caller can log in as you. Real companies never ask for it."]
    }
  ],
  kern: [
    ["Onderweg gaat je bericht langs veel computers.", "On the way your message passes many computers."],
    ["Versleuteling maakt het onleesbaar voor iedereen zonder de sleutel.", "Encryption makes it unreadable for anyone without the key."],
    ["De zwakste plek is vaak een mens die een wachtwoord of code weggeeft.", "The weakest point is often a person who gives away a password or code."]
  ]
});
