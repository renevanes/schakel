import { les } from '../../les';

export default les({
  slug: "net-versleutelen",
  titel: ["Versleutelen", "Encryption"],
  doel: ["Kraak een geheim bericht, en zie waarom echte versleuteling niet te kraken is.", "Crack a secret message, and see why real encryption cannot be cracked."],
  leer: ["Versleutelen maakt een bericht onleesbaar voor iedereen zonder de sleutel.", "Encryption makes a message unreadable for everyone without the key."],
  kaarten: [
    {
      kop: ["Letters verschuiven", "Shifting letters"],
      tekst: ["Een heel oude geheimtaal: schuif elke letter een paar plekken op. Met 3 wordt A een D. De sleutel is het getal 3. Wie hem kent, schuift terug. Dit heet het geheimschrift van Caesar. Het is makkelijk te kraken: er zijn maar 25 sleutels om te proberen. Maar het idee erachter gebruiken we nog steeds: een vaste rekenregel, en een sleutel die alleen jij en de ander kennen.", "A very old secret code: shift every letter a few places. With 3, A becomes D. The key is the number 3. Whoever knows it shifts back. This is called the Caesar cipher. It is easy to crack: there are only 25 keys to try. But we still use the idea behind it: a fixed rule, and a key that only you and the other person know."],
      bouwer: ["Dit heet het Caesarcijfer, naar Julius Caesar, die het al gebruikte. Het gewone bericht heet de klare tekst, het versleutelde bericht de geheimtekst. Versleutelen en terugrekenen gebruiken hier dezelfde sleutel.", "This is called the Caesar cipher, after Julius Caesar, who already used it. The ordinary message is called the plain text, the encrypted message the secret text. Encrypting and working back use the same key here."],
      maker: ["Wiskundig is het rekenen met rest: elke letter is een getal van 0 tot 25, en versleutelen is letter plus 3, met de rest na delen door 26. Een sleutel die bij versleutelen en terugrekenen gelijk is, heet symmetrisch.", "Mathematically it is remainder arithmetic: every letter is a number from 0 to 25, and encrypting is letter plus 3, keeping the remainder after dividing by 26. A key that is the same for encrypting and working back is called symmetric."]
    },
    {
      kop: ["Te makkelijk", "Too easy"],
      tekst: ["Er zijn maar 25 sleutels. Een computer probeert ze in een oogwenk allemaal. Echte versleuteling gebruikt een sleutel van 256 bits: een getal van 78 cijfers aan mogelijkheden. Alle computers op aarde samen kunnen die nooit allemaal proberen. Je hoeft die sleutel niet zelf te onthouden of over te tikken: je telefoon maakt hem, gebruikt hem en gooit hem na afloop weer weg.", "There are only 25 keys. A computer tries them all in a blink. Real encryption uses a 256-bit key: a number of possibilities with 78 digits. All the computers on earth together could never try them all. You do not have to remember or type that key yourself: your phone makes it, uses it and throws it away afterwards."],
      bouwer: ["Bij een lange tekst hoef je niet eens alle sleutels te proberen. In het Nederlands is de e de letter die het vaakst voorkomt. Tel welke letter in de geheimtekst het vaakst staat, en je weet de verschuiving.", "With a long text you do not even need to try all the keys. In English the e is the letter that occurs most often. Count which letter appears most in the secret text, and you know the shift."],
      maker: ["Echte versleuteling zoals AES husselt blokken van 16 bytes in tien tot veertien rondes door elkaar, met een sleutel van 128 of 256 bits. Elk bit van de uitkomst hangt af van elk bit van de sleutel en het bericht, zodat letters tellen niets oplevert.", "Real encryption such as AES shuffles blocks of 16 bytes in ten to fourteen rounds, with a key of 128 or 256 bits. Every bit of the result depends on every bit of the key and the message, so counting letters gets you nowhere."]
    },
    {
      kop: ["Het slotje", "The padlock"],
      tekst: ["Staat er een slotje bij het webadres (https), dan is alles tussen jou en de website versleuteld. Onderweg kan niemand meelezen. Het zegt niets over of de website zelf te vertrouwen is. Wie op dezelfde wifi zit, ziet nog wel met welke site je praat, maar niet wat je daar leest of invult. Ontbreekt het slotje, vul dan nooit een wachtwoord of je adres in. De meeste browsers zeggen er tegenwoordig zelf iets van.", "If there is a padlock by the web address (https), everything between you and the website is encrypted. Nobody can read along on the way. It says nothing about whether the website itself can be trusted. Someone on the same wifi can still see which site you are talking to, but not what you read or fill in there. If the padlock is missing, never enter a password or your address. Most browsers now warn you themselves."],
      bouwer: ["De s in https staat voor secure: veilig. Je browser en de website spreken bij het begin een sleutel af die alleen voor dit gesprek geldt. Je wifi-router en je provider zien dan alleen dat je met die website praat, niet wat je leest of typt.", "The s in https stands for secure. At the start your browser and the website agree a key that only holds for this conversation. Your wifi router and your provider then only see that you are talking to that website, not what you read or type."],
      maker: ["De afspraak achter het slotje heet TLS. Bij het begin bewijst de website wie hij is, en spreken beide kanten een nieuwe sleutel af. De naam van de website reist vaak nog onversleuteld mee, zodat je provider wel ziet welke site je bezoekt.", "The agreement behind the padlock is called TLS. At the start the website proves who it is, and both sides agree a new key. The name of the website often still travels unencrypted, so your provider does see which site you visit."]
    },
    {
      kop: ["Een voorbeeld: hallo versleutelen", "An example: encrypting hello"],
      tekst: ["Met sleutel 3 wordt h een k, a een d, l een o en o een r. Het woord hallo wordt zo kdoor. Wie de sleutel kent, schuift elke letter 3 terug en leest weer hallo. Wie hem niet kent, ziet alleen een raar woord. Kijk goed: de dubbele l wordt een dubbele o. Dat patroon blijft dus zichtbaar, en daar begint een kraker mee. Goede versleuteling laat zoiets niet meer zien: daar ziet elke letter er steeds anders uit.", "With key 3, h becomes k, e becomes h, l becomes o and o becomes r. So the word hello becomes khoor. Anyone who knows the key shifts every letter 3 back and reads hello again. Anyone who does not just sees a strange word. Look closely: the double l becomes a double o. So that pattern stays visible, and that is where a code breaker starts. Good encryption no longer shows this: there every letter looks different each time."],
      bouwer: ["Zie je in een geheimtekst twee dezelfde letters naast elkaar, zoals oo in kdoor, dan staan er in het gewone bericht ook twee dezelfde letters. Zulke patronen verraden de sleutel. Een goede versleuteling laat geen enkel patroon over.", "If you see two identical letters side by side in a secret text, like oo in khoor, then the ordinary message also has two identical letters. Patterns like that give the key away. Good encryption leaves no pattern at all."],
      maker: ["Daarom versleutelt echte versleuteling hetzelfde bericht nooit twee keer hetzelfde: er gaat elke keer een willekeurig startgetal mee. Twee keer hallo sturen geeft dan twee totaal verschillende rijen bits.", "That is why real encryption never encrypts the same message the same way twice: a random starting number goes along every time. Sending hello twice then gives two completely different rows of bits."]
    },
    {
      kop: ["Reken mee: alle sleutels proberen", "Work it out: trying every key"],
      tekst: ["Bij letters verschuiven zijn er 25 sleutels: in een seconde geprobeerd. Een sleutel van 56 bits, veel gebruikt in de jaren zeventig, werd in 1998 door een speciale machine in een paar dagen gevonden. Bij 128 bits doen alle computers op aarde samen er langer over dan het heelal oud is. Zo zie je dat lang genoeg vandaag iets anders is dan lang genoeg over dertig jaar.", "Shifting letters has 25 keys: tried in a second. A 56-bit key, widely used in the 1970s, was found by a special machine in a few days in 1998. With 128 bits all the computers on Earth together would take longer than the age of the universe. It shows that long enough today is not the same as long enough in thirty years."],
      bouwer: ["Elk bit erbij verdubbelt het aantal sleutels. Een sleutel van 128 bits is dus niet twee keer zo sterk als een van 64 bits, maar 18 triljoen keer.", "Every extra bit doubles the number of keys. So a 128-bit key is not twice as strong as a 64-bit key, but 18 quintillion times."],
      maker: ["Sleutels van 128 bits gelden als veilig tegen gewone computers. Een toekomstige quantumcomputer zou zo’n sleutel in effect half zo lang maken. Daarom kiest men voor gevoelige dingen nu al 256 bits.", "Keys of 128 bits are considered safe against ordinary computers. A future quantum computer would in effect make such a key half as long. That is why 256 bits are already chosen for sensitive things."]
    },
    {
      kop: ["Versleuteld in je zak", "Encrypted in your pocket"],
      tekst: ["Niet alleen berichten onderweg worden versleuteld, ook alles op je telefoon zelf. Zolang je telefoon op slot zit, zijn je foto’s en berichten op de chip een onleesbare brij. Pas als je je code intikt of je gezicht laat zien, maakt de telefoon de sleutel vrij. Een dief die de chip eruit haalt, heeft daar dus niets aan. Daarom is een goede schermcode zo belangrijk.", "Not only messages on the way are encrypted, but also everything on your phone itself. As long as your phone is locked, your photos and messages on the chip are an unreadable mush. Only when you type your code or show your face does the phone release the key. A thief who takes the chip out gets nothing from it. That is why a good screen code matters so much."],
      bouwer: ["De sleutel voor je opslag staat niet gewoon op de chip. Hij zit in een apart, extra beveiligd stukje van de processor, en komt pas vrij met jouw code. Raden gaat niet: na een paar foute codes moet je steeds langer wachten. Zo kan zelfs een code van zes cijfers, een miljoen mogelijkheden, niet in redelijke tijd worden geraden. Wis je de telefoon, dan gooit hij alleen die sleutel weg, en is alles in één keer onleesbaar.", "The key for your storage is not simply on the chip. It sits in a separate, extra protected part of the processor, and is only released with your code. Guessing does not work: after a few wrong codes you have to wait longer and longer. That way even a six-digit code, a million possibilities, cannot be guessed in reasonable time. If you wipe the phone, it only throws away that key, and everything becomes unreadable at once."],
      maker: ["Telefoons gebruiken bestandsversleuteling met AES, waarbij de sleutels verpakt zijn met een sleutel die uit de toegangscode én een unieke hardwaresleutel in een beveiligde enclave wordt afgeleid. Omdat die hardwaresleutel de chip niet verlaat, moet elke poging op het toestel zelf, en de enclave legt oplopende wachttijden op. Wissen is cryptografisch: alleen de sleutel wordt vernietigd.", "Phones use file-based encryption with AES, where the keys are wrapped with a key derived from the passcode and a unique hardware key in a secure enclave. Because that hardware key never leaves the chip, every attempt must happen on the device itself, and the enclave imposes increasing delays. Wiping is cryptographic: only the key is destroyed."]
    },
    {
      kop: ["Van begin tot eind", "From end to end"],
      tekst: ["Bij veel chat-apps is je bericht van begin tot eind versleuteld (end-to-end). Alleen jouw telefoon en die van de ontvanger hebben de sleutel. De server van de app geeft het bericht door, maar kan het zelf niet lezen. Bij gewone mail is dat meestal anders: onderweg is hij versleuteld, maar op de server ligt hij leesbaar. Wie bij die server kan, kan je mail lezen.", "In many chat apps your message is encrypted from end to end. Only your phone and the receiver’s phone have the key. The app’s server passes the message on, but cannot read it itself. With ordinary email that is usually different: on the way it is encrypted, but on the server it lies readable. Whoever can get into that server can read your email."],
      heel: ['bouwer'], bouwer: ["Bij versleuteling onderweg zijn er twee sloten: één tussen jou en de server, en één tussen de server en de ontvanger. Op de server gaat het bericht even open. Bij van begin tot eind is er maar één slot, en de server heeft geen sleutel. Hij weet wel wie met wie praat en wanneer. Een reservekopie in de cloud kan ook weer leesbaar zijn, tenzij je die reservekopie apart versleutelt.", "With encryption on the way there are two locks: one between you and the server, and one between the server and the receiver. On the server the message is opened for a moment. With end to end there is only one lock, and the server has no key. It does know who talks to whom and when. A backup in the cloud can be readable again, unless you encrypt that backup separately."],
      maker: ["Transportversleuteling (TLS) beschermt per verbinding; de dienst ziet de inhoud. End-to-end-versleuteling, zoals het Signal-protocol, onderhandelt sleutels tussen de eindpunten, met nieuwe sleutels per bericht. Metagegevens (wie, wanneer, hoe vaak) blijven voor de dienst zichtbaar. Cloudback-ups zijn alleen end-to-end als de sleutel van de gebruiker komt; anders kan de dienst ze ontsleutelen.", "Transport encryption (TLS) protects each connection; the service sees the content. End-to-end encryption, such as the Signal protocol, negotiates keys between the endpoints, with new keys per message. Metadata (who, when, how often) stays visible to the service. Cloud backups are only end-to-end if the key comes from the user; otherwise the service can decrypt them."]
    }
  ],
  proef: {
    w: "geheim",
    kop: ["Proefje: kraak de geheimtaal", "Try it: crack the secret code"],
    tekst: ["Dit bericht is versleuteld door letters te verschuiven. Probeer sleutels tot je een woord leest.", "This message was encrypted by shifting letters. Try keys until you read a word."],
    opdracht: ["Vind de sleutel en lees het geheime woord.", "Find the key and read the secret word."]
  },
  vragen: [
    {
      q: ["Waarom is letters verschuiven geen goede versleuteling?", "Why is shifting letters not good encryption?"],
      opts: [
        ["Er zijn maar 25 sleutels om te proberen", "There are only 25 keys to try"],
        ["Het is te langzaam", "It is too slow"],
        ["Je kunt het niet terugdraaien", "You cannot undo it"],
        ["Elke letter krijgt een heel eigen, geheim alfabet", "Every letter gets its own secret alphabet"]
      ],
      a: 0,
      why: ["Een computer probeert 25 sleutels in een oogwenk.", "A computer tries 25 keys in a blink."]
    },
    {
      q: ["Wat betekent het slotje bij een webadres?", "What does the padlock by a web address mean?"],
      opts: [
        ["Niemand kan onderweg meelezen", "Nobody can read along on the way"],
        ["De website is betrouwbaar", "The website is trustworthy"],
        ["Je hebt een sterk wachtwoord", "You have a strong password"],
        ["De site kan nooit een verkeerd adres hebben", "The site can never have the wrong address"]
      ],
      a: 0,
      why: ["Ook een nepwebsite kan een slotje hebben.", "A fake website can have a padlock too."]
    },
    {
      q: ["Hoeveel bits heeft een sleutel van echte versleuteling vaak?", "How many bits does a real encryption key often have?"],
      opts: [
        ["256 bits", "256 bits"],
        ["3 bits", "3 bits"],
        ["8 bits", "8 bits"],
        ["25 bits", "25 bits"]
      ],
      a: 0,
      why: ["Zoveel mogelijkheden kan geen computer ooit allemaal proberen.", "No computer can ever try that many possibilities."]
    }
  ],
  kern: [
    ["Versleutelen maakt een bericht onleesbaar voor iedereen zonder de sleutel.", "Encryption makes a message unreadable for anyone without the key."],
    ["Letters verschuiven is te makkelijk: een computer probeert alle sleutels in een oogwenk.", "Shifting letters is too easy: a computer tries every key in a flash."],
    ["Een slotje bij het webadres (https) betekent dat het verkeer met de website versleuteld is.", "A padlock by the web address (https) means traffic with the website is encrypted."]
  ]
});
