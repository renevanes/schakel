import { les } from '../../les.ts';

export default les({
  slug: "verhaal-beveiliging-drie-vragen",
  titel: ["Drie vragen bij elk bericht", "Three questions for every message"],
  doel: ["Ontdek welke drie dingen mis kunnen gaan als een bericht over het internet reist.", "Discover which three things can go wrong when a message travels across the internet."],
  leer: ["Bij elk bericht stel je drie vragen. Kan iemand onderweg meelezen? Kan iemand het onderweg veranderen? En is de afzender echt wie hij zegt? Versleutelen beantwoordt alleen de eerste vraag. Voor de andere twee zijn andere hulpmiddelen nodig.", "For every message you ask three questions. Can someone read along on the way? Can someone change it on the way? And is the sender really who they say? Encrypting only answers the first question. The other two need other tools."],
  kaarten: [
    {
      kop: ["Een bericht reist langs vreemden", "A message travels past strangers"],
      tekst: ["Een bericht van jouw telefoon gaat langs je wifi, de kastjes van je provider, zeekabels en de computers van andere bedrijven. Op elk van die plekken kan iemand meekijken. Je kunt niet kiezen langs welke weg het gaat. Het is als een ansichtkaart: de postbode, de sorteerder en de buurman die hem aanneemt, kunnen hem allemaal lezen. Meestal doet niemand dat, maar je wilt er niet van afhangen.", "A message from your phone passes your wifi, your provider’s boxes, sea cables and the computers of other companies. At each of those places someone could listen in. You cannot choose which way it goes. It is like a postcard: the postman, the sorter and the neighbour who takes it in can all read it. Usually nobody does, but you do not want to depend on that."],
      bouwer: ["Elke router onderweg moet het adres op het pakketje lezen om het door te sturen. Wat er in het pakketje zit, kan hij ook lezen, tenzij het versleuteld is. Je moet er dus van uitgaan dat het netwerk niet te vertrouwen is.", "Every router on the way must read the address on the packet to send it on. It can also read what is in the packet, unless it is encrypted. So you must assume the network cannot be trusted."],
      maker: ["Beveiligers gaan uit van een aanvaller die het hele netwerk beheerst: hij kan elk pakketje lezen, tegenhouden, veranderen of zelf een pakketje sturen. Dat heet het Dolev-Yao-model. Wat daartegen bestand is, is ook bestand tegen een buurman op de wifi.", "Security people assume an attacker who controls the whole network: they can read, stop, change or send any packet themselves. That is called the Dolev-Yao model. Whatever holds up against that also holds up against a neighbour on the wifi."]
    },
    {
      kop: ["Meelezen, knoeien en doen alsof", "Reading along, tampering and pretending"],
      tekst: ["Er kunnen drie dingen misgaan. Iemand leest mee en weet je geheim. Iemand verandert het bericht, en jij merkt het niet. Of iemand doet zich voor als een ander, zoals een nepwebsite die op je bank lijkt. Bij alles wat je hierna leert, kun je dezelfde vraag stellen: tegen welke van de drie helpt dit? Een envelop helpt tegen de eerste, een lakzegel tegen de tweede, en een paspoort tegen de derde.", "Three things can go wrong. Someone reads along and knows your secret. Someone changes the message, and you do not notice. Or someone pretends to be someone else, like a fake website that looks like your bank. With everything you learn from here on you can ask the same question: which of the three does this help against? An envelope helps against the first, a wax seal against the second, and a passport against the third."],
      bouwer: ["Daar horen drie eisen bij: vertrouwelijkheid (niemand leest mee), integriteit (niemand knoeit) en authenticiteit (de afzender is echt). Elk van de drie vraagt een eigen oplossing.", "Three requirements go with them: confidentiality (nobody reads along), integrity (nobody tampers) and authenticity (the sender is genuine). Each of the three needs its own solution."],
      maker: ["Vaak noemt men er nog twee bij: beschikbaarheid, dat de dienst werkt als je hem nodig hebt, en onweerlegbaarheid, dat een afzender later niet kan ontkennen dat hij iets stuurde. Een digitale handtekening geeft die laatste.", "Often two more are added: availability, that the service works when you need it, and non-repudiation, that a sender cannot later deny having sent something. A digital signature provides that last one."]
    },
    {
      kop: ["Versleutelen is niet genoeg", "Encrypting is not enough"],
      tekst: ["Versleutelen houdt meelezers buiten. Maar een versleuteld bericht kan iemand nog steeds veranderen, ook zonder het te lezen. En een versleuteld gesprek met een oplichter is nog steeds een gesprek met een oplichter. Een dichte envelop zegt dus niets over wie hem gestuurd heeft, of over wat iemand er onderweg mee deed. Voor elk gevaar is een eigen middel nodig, en pas samen werken ze echt.", "Encrypting keeps readers out. But someone can still change an encrypted message, even without reading it. And an encrypted conversation with a crook is still a conversation with a crook. So a closed envelope says nothing about who sent it, or about what someone did with it on the way. Each danger needs its own remedy, and only together do they really work."],
      bouwer: ["Tegen knoeien helpt een controlegetal dat alleen te maken is met de sleutel. Om te weten wie je spreekt, heb je een bewijs nodig: een certificaat voor een website, of een wachtwoord en een tweede stap voor een mens.", "Against tampering, a check number that can only be made with the key helps. To know who you are talking to, you need proof: a certificate for a website, or a password and a second step for a person."],
      maker: ["Daarom combineert het slotje in je browser drie dingen: een sleutelafspraak, versleuteling met controle (AES-GCM) en een certificaat met een digitale handtekening. Haal er één weg, en een van de drie vragen gaat mis.", "That is why the padlock in your browser combines three things: a key agreement, encryption with a check (AES-GCM) and a certificate with a digital signature. Take one away, and one of the three questions goes wrong."]
    },
    {
      kop: ["Een voorbeeld: een betaling", "An example: a payment"],
      tekst: ["Je betaalt 20 euro aan een webwinkel. Als iemand meeleest, weet hij je bankgegevens. Als iemand knoeit, worden er 2000 euro van. Als de winkel nep is, gaat het geld naar een oplichter. Je bank moet alle drie tegenhouden. Voor jou lijkt het één tik op de knop, maar in die ene seconde worden alle drie de vragen beantwoord. Lukt er één niet, dan gaat de betaling niet door.", "You pay 20 euros to a web shop. If someone reads along, they know your bank details. If someone tampers, it becomes 2000 euros. If the shop is fake, the money goes to a crook. Your bank must stop all three. To you it looks like one tap on the button, but in that one second all three questions are answered. If one fails, the payment does not go through."],
      bouwer: ["De bankapp versleutelt de opdracht, zet er een controlegetal bij, en laat je de betaling bevestigen met een code of je vingerafdruk. Zo zijn alle drie de vragen beantwoord voordat er geld gaat.", "The banking app encrypts the order, adds a check number, and has you confirm the payment with a code or your fingerprint. That way all three questions are answered before any money moves."],
      maker: ["Bij een betaling tekent de app de opdracht met een sleutel die in een afgeschermd chipje van je telefoon zit en het chipje nooit verlaat. Op het scherm staan bedrag en ontvanger: zo tekent je toestel precies wat jij ziet, en niet wat een virus ervan maakt.", "For a payment, the app signs the order with a key that sits in a shielded chip in your phone and never leaves it. The screen shows the amount and receiver: that way your device signs exactly what you see, and not what a virus makes of it."]
    },
    {
      kop: ["Wat het slotje wel en niet zegt", "What the padlock does and does not say"],
      tekst: ["Het slotje in je browser zegt twee dingen: niemand kan meelezen, en niemand kan onderweg iets veranderen. Het zegt niet dat de winkel eerlijk is. Ook een nepwinkel kan een slotje hebben. Kijk daarom ook naar het adres: staat daar echt de naam van je bank? Eén letter verschil is genoeg om ergens anders te zijn, dus typ het adres liever zelf.", "The padlock in your browser says two things: nobody can read along, and nobody can change anything on the way. It does not say that the shop is honest. A fake shop can have a padlock too. So also look at the address: does it really show the name of your bank? One different letter is enough to be somewhere else, so rather type the address yourself."],
      bouwer: ["Een beveiligde verbinding geeft geheimhouding (niemand leest mee), ongeschondenheid (niemand verandert iets) en een bewijs van welke naam je bezoekt. Of het bedrijf achter die naam te vertrouwen is, moet je zelf beoordelen.", "A secure connection gives secrecy (nobody reads along), integrity (nobody changes anything) and proof of which name you are visiting. Whether the company behind that name can be trusted, you have to judge yourself."],
      maker: ["Het certificaat achter het slotje bewijst meestal alleen dat de server de naam beheert. Oplichters registreren namen die erop lijken, bijvoorbeeld met een cijfer 0 in plaats van een o. Let dus op de echte naam vóór de eerste schuine streep in het adres.", "The certificate behind the padlock usually only proves that the server controls the name. Fraudsters register names that look similar, for example with a digit 0 instead of an o. So check the real name before the first slash in the address."]
    }
  ],
  proef: {
    w: "pv-bev-drie-vragen",
    kop: ["Welke vraag gaat mis?", "Which question goes wrong?"],
    tekst: ["Hier zie je zes dingen die misgaan. Kies bij elk of iemand meeleest, knoeit, of doet alsof hij een ander is.", "Here you see six things going wrong. For each, choose whether someone reads along, tampers, or pretends to be someone else."],
    opdracht: ["Zet alle zes bij de goede vraag.", "Put all six with the right question."]
  },
  vragen: [
    {
      q: ["Welke vraag beantwoordt versleutelen?", "Which question does encrypting answer?"],
      opts: [
        ["Kan iemand onderweg meelezen?", "Can someone read along on the way?"],
        ["Is de afzender echt wie hij zegt?", "Is the sender really who they say?"],
        ["Is het bericht onderweg veranderd?", "Was the message changed on the way?"],
        ["Komt het bericht op tijd aan?", "Does the message arrive on time?"]
      ],
      a: 0,
      why: ["Voor knoeien en doen alsof zijn andere hulpmiddelen nodig.", "Tampering and pretending need other tools."]
    },
    {
      q: ["Waar onderweg kan iemand je bericht zien?", "Where along the way can someone see your message?"],
      opts: [
        ["Op dezelfde wifi", "On the same wifi"],
        ["Bij je internetprovider", "At your internet provider"],
        ["In een router van een ander bedrijf", "In a router of another company"],
        ["Alleen in jouw eigen telefoon", "Only in your own phone"]
      ],
      a: [0, 1, 2],
      why: ["Elke plek die het pakketje doorstuurt, kan het lezen als het niet versleuteld is.", "Every place that passes the packet on can read it if it is not encrypted."],
      kind: "multiple"
    },
    {
      q: ["Waarom is een versleuteld gesprek met een nepwebsite toch gevaarlijk?", "Why is an encrypted conversation with a fake website still dangerous?"],
      opts: [
        ["Versleutelen zegt niets over wie er aan de andere kant zit", "Encrypting says nothing about who is on the other side"],
        ["Een nepwebsite kan versleuteling altijd meteen kraken", "A fake website can always crack encryption at once"],
        ["Versleuteling werkt alleen bij echte banken", "Encryption only works with real banks"],
        ["De versleuteling wordt dan automatisch uitgezet", "The encryption is then switched off automatically"]
      ],
      a: 0,
      why: ["Je praat veilig, maar met de verkeerde.", "You talk safely, but to the wrong one."]
    }
  ],
  kern: [
    ["Een bericht reist langs vreemden, dus iemand kan meelezen, knoeien of doen alsof hij een ander is.", "A message travels past strangers, so someone can read along, tamper or pretend to be someone else."],
    ["Versleutelen houdt alleen meelezers buiten; tegen knoeien en nepafzenders heb je meer nodig.", "Encryption only keeps readers out; against tampering and fake senders you need more."],
    ["Een goede beveiliging beantwoordt alle drie de vragen: geheim, onveranderd en echt.", "Good security answers all three questions: secret, unchanged and genuine."]
  ]
});
