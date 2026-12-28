import { les } from '../../les.ts';

export default les({
  slug: "bev-blokken-aan-elkaar",
  titel: ["Blokken aan elkaar", "Blocks in a row"],
  doel: ["Ontdek waarom je een lang bericht niet blok voor blok los mag versleutelen, en hoe de blokken aan elkaar gekoppeld worden.", "Discover why you must not encrypt a long message block by block on its own, and how the blocks are linked together."],
  leer: ["Een blokcijfer versleutelt 16 bytes tegelijk. Versleutel je elk blok los met dezelfde sleutel, dan geven dezelfde blokken dezelfde geheimtekst, en blijft de vorm van een plaatje zichtbaar. Daarom koppel je de blokken: met het vorige blok (CBC) of met een teller (CTR). GCM telt er ook een controle bij, zodat knoeien opvalt.", "A block cipher encrypts 16 bytes at a time. If you encrypt every block on its own with the same key, the same blocks give the same secret text, and the shape of a picture stays visible. That is why you link the blocks: with the previous block (CBC) or with a counter (CTR). GCM adds a check too, so tampering shows."],
  kaarten: [
    {
      kop: ["Elk blok los", "Every block on its own"],
      tekst: ["De eenvoudigste manier: knip het bericht in blokken en versleutel ze één voor één met dezelfde sleutel. Maar staat er twee keer hetzelfde blok in het bericht, dan staat er ook twee keer hetzelfde blok in de geheimtekst. Iemand die meekijkt, ziet waar het bericht zichzelf herhaalt. Zo zie je bijvoorbeeld dat iemand twee keer hetzelfde bedrag overmaakte, zonder iets te kraken.", "The simplest way: cut the message into blocks and encrypt them one by one with the same key. But if the same block appears twice in the message, the same block appears twice in the secret text too. Someone watching sees where the message repeats itself. For example, you can then see that someone transferred the same amount twice, without cracking anything."],
      bouwer: ["Deze stand heet ECB (Electronic Codebook): een codeboek waarin elk blok een vaste vertaling heeft. Bekend voorbeeld: een plaatje van een pinguïn, met ECB versleuteld. De kleuren zijn anders, maar je ziet de pinguïn nog gewoon.", "This mode is called ECB (Electronic Codebook): a codebook in which every block has a fixed translation. A famous example: a picture of a penguin, encrypted with ECB. The colours are different, but you can still see the penguin."],
      maker: ["ECB lekt ook bij gewone gegevens: een databank waarin elk wachtwoord met ECB versleuteld is, laat zien wie hetzelfde wachtwoord heeft. Bij een lek van een groot bedrijf in 2013 gebeurde precies dat. ECB hoort nergens meer gebruikt te worden.", "ECB leaks with ordinary data too: a database in which every password is encrypted with ECB shows who has the same password. That is exactly what happened in a leak at a big company in 2013. ECB should not be used anywhere any more."]
    },
    {
      kop: ["Koppel aan het vorige blok", "Link to the previous block"],
      tekst: ["Een betere manier: voordat je een blok versleutelt, doe je er ANDERS mee met de geheimtekst van het vorige blok. Zo hangt elk blok af van alles wat ervoor kwam. Twee gelijke blokken in het bericht geven nu verschillende geheimtekst. Het eerste blok heeft geen voorganger, en krijgt daarom een vers toevalsgetal mee. Dat getal mag iedereen zien, als het maar elke keer een ander is.", "A better way: before you encrypt a block, you combine it with the secret text of the previous block using XOR. That way every block depends on everything before it. Two equal blocks in the message now give different secret text. The first block has no predecessor, and so gets a fresh random number. Everyone may see that number, as long as it is different every time."],
      bouwer: ["Dit heet CBC (Cipher Block Chaining). Het eerste blok heeft geen vorige, dus daar gaat een willekeurig startblok mee, de IV (initialisatievector). Die is niet geheim, maar moet voor elk bericht anders en onvoorspelbaar zijn.", "This is called CBC (Cipher Block Chaining). The first block has no previous one, so a random starting block goes along, the IV (initialisation vector). It is not secret, but must be different and unpredictable for every message."],
      maker: ["CBC heeft nadelen: versleutelen kan alleen na elkaar, niet tegelijk op meer kernen. En het bericht moet op een hele bloklengte eindigen, met opvulling (padding). Foutmeldingen over verkeerde opvulling hebben aanvallen mogelijk gemaakt (padding oracle).", "CBC has drawbacks: encrypting can only be done one after another, not in parallel on several cores. And the message must end on a whole block, with filling (padding). Error messages about wrong padding have made attacks possible (padding oracle)."]
    },
    {
      kop: ["Met een teller", "With a counter"],
      tekst: ["Een andere manier: versleutel niet het bericht zelf, maar een teller: 1, 2, 3, enzovoort. Elke uitkomst lijkt op toeval. Die rij toeval gaat met ANDERS over het bericht, net als bij het kladblok. De ontvanger maakt dezelfde rij en haalt hem er weer af. Dat heeft een groot voordeel: je kunt midden in een film beginnen, zonder eerst alles ervoor te ontsleutelen. Maar gebruik dezelfde teller nooit twee keer.", "Another way: do not encrypt the message itself, but a counter: 1, 2, 3, and so on. Every result looks like chance. That row of chance is combined with the message using XOR, just like with the notepad. The receiver makes the same row and removes it again. That has a big advantage: you can start in the middle of a film, without decrypting everything before it. But never use the same counter twice."],
      bouwer: ["Dit heet CTR (Counter). Het blokcijfer wordt zo een stroomcijfer. Elk blok kan apart en tegelijk, en het bericht hoeft niet op een hele bloklengte te eindigen.", "This is called CTR (Counter). The block cipher thus becomes a stream cipher. Every block can be done separately and at the same time, and the message does not need to end on a whole block."],
      maker: ["De teller begint bij een startgetal (nonce) dat per bericht anders moet zijn. Gebruik je dezelfde nonce twee keer met dezelfde sleutel, dan krijg je twee keer dezelfde rij toeval, en heb je het probleem van het kladblok dat twee keer gebruikt wordt.", "The counter starts at a starting number (nonce) that must be different for every message. If you use the same nonce twice with the same key, you get the same row of chance twice, and you have the problem of the notepad used twice."]
    },
    {
      kop: ["Geheim én onveranderd", "Secret and unchanged"],
      tekst: ["Versleutelen alleen is niet genoeg. Iemand kan bits van de geheimtekst omzetten zonder hem te kunnen lezen. Bij een teller slaat dan precies dat bit in het bericht om: van 100 euro maakt hij 900 euro. Daarom komt er een controlegetal bij. Klopt dat getal niet, dan gooit de ontvanger het hele bericht weg. Bijna alles op internet gebruikt daarom een methode die beide tegelijk doet.", "Encrypting alone is not enough. Someone can flip bits of the secret text without being able to read it. With a counter, exactly that bit in the message then flips: 100 euro becomes 900 euro. That is why a check number is added. If that number is wrong, the recipient throws the whole message away. That is why almost everything on the internet uses a method that does both at once."],
      bouwer: ["GCM (Galois/Counter Mode) is CTR plus een controlegetal van 16 bytes (tag) dat van de hele geheimtekst en de sleutel afhangt. De ontvanger rekent het na. Klopt het niet, dan gooit hij het hele bericht weg, zonder het te ontcijferen.", "GCM (Galois/Counter Mode) is CTR plus a check number of 16 bytes (tag) that depends on the whole secret text and the key. The receiver works it out again. If it does not match, it throws the whole message away, without decrypting it."],
      maker: ["Versleutelen met ingebouwde controle heet AEAD (authenticated encryption with associated data). AES-GCM en ChaCha20-Poly1305 zijn de twee die bijna alle websites nu gebruiken. Het controlegetal rekent met vermenigvuldigen in een eindig lichaam, vandaar de naam Galois.", "Encryption with a built-in check is called AEAD (authenticated encryption with associated data). AES-GCM and ChaCha20-Poly1305 are the two almost all websites use now. The check number works with multiplication in a finite field, hence the name Galois."]
    },
    {
      kop: ["Een voorbeeld: een hartje", "An example: a heart"],
      tekst: ["Een plaatje van 8 bij 8 puntjes, een rood hartje op wit, wordt in blokjes van 4 puntjes versleuteld. Met ECB wordt elk wit blokje dezelfde kleur en elk rood blokje ook. Het hartje blijft zichtbaar. Met CBC krijgt elk blokje een andere kleur en zie je alleen ruis. Hetzelfde AES, dezelfde sleutel, en toch is het ene veilig en het andere niet: hoe je de blokken aan elkaar rijgt telt dus net zo hard mee.", "A picture of 8 by 8 dots, a red heart on white, is encrypted in blocks of 4 dots. With ECB every white block becomes the same colour and every red block too. The heart stays visible. With CBC every block gets a different colour and you see only noise. The same AES, the same key, and yet one is safe and the other is not: so how you string the blocks together counts just as much."],
      bouwer: ["In het echt is een blok 16 bytes, genoeg voor een paar puntjes van een foto. Grote egale vlakken, zoals een witte achtergrond, bestaan uit duizenden gelijke blokken. Juist daar verraadt ECB de vorm.", "In real life a block is 16 bytes, enough for a few dots of a photo. Large even areas, like a white background, consist of thousands of equal blocks. That is exactly where ECB gives the shape away."],
      maker: ["Een goede stand is ononderscheidbaar: iemand die twee berichten kiest en één versleuteling terugkrijgt, kan niet beter raden dan een munt opgooien welke het was. ECB haalt dat niet, CBC met een willekeurige IV en CTR met een unieke nonce wel.", "A good mode is indistinguishable: someone who chooses two messages and gets one encryption back cannot guess better than tossing a coin which one it was. ECB fails that, CBC with a random IV and CTR with a unique nonce pass."]
    },
    {
      kop: ["Nooit twee keer dezelfde teller", "Never the same counter twice"],
      tekst: ["Bij de manier met een teller gaat het heel erg mis als je dezelfde sleutel én dezelfde begintelling twee keer gebruikt. Dan krijgen twee berichten precies dezelfde rij toeval. Net als bij het kladblok dat je twee keer gebruikt, kan iemand dan de twee geheimteksten combineren en de berichten zelf uitzoeken. Daarom krijgt elk bericht een eigen, nieuw startgetal.", "With the counter method things go very wrong if you use the same key and the same starting count twice. Then two messages get exactly the same row of chance. Just like a notepad used twice, someone can then combine the two ciphertexts and work out the messages themselves. That is why every message gets its own, new starting number."],
      bouwer: ["Dat startgetal heet een nonce: een getal voor één keer. Het hoeft niet geheim te zijn en gaat gewoon mee met het bericht, maar het mag nooit terugkomen bij dezelfde sleutel. Bij de manier met een teller én een stempel tegen knoeien is een herhaling nog erger: dan kan een aanvaller ook nepberichten maken die als echt worden geaccepteerd. Sommige nieuwere manieren zijn zo gemaakt dat een herhaling minder schade doet.", "That starting number is called a nonce: a number for once. It does not need to be secret and simply travels with the message, but it must never come back with the same key. With the counter method plus a stamp against tampering, a repeat is even worse: an attacker can then also make fake messages that are accepted as real. Some newer methods are designed so that a repeat does less harm."],
      maker: ["Bij CTR geeft nonce-hergebruik C1 ⊕ C2 = P1 ⊕ P2. Bij GCM lekt het bovendien de authenticatiesleutel H, waarmee een aanvaller geldige tags voor eigen berichten kan maken. Met 96-bits willekeurige nonces raadt NIST maximaal 2³² berichten per sleutel aan vanwege de verjaardagsgrens. AES-GCM-SIV en andere misuse-resistente modi beperken de schade bij herhaling tot het lekken van gelijkheid.", "With CTR, nonce reuse gives C1 ⊕ C2 = P1 ⊕ P2. With GCM it also leaks the authentication key H, which lets an attacker make valid tags for their own messages. With 96-bit random nonces, NIST recommends at most 2³² messages per key because of the birthday bound. AES-GCM-SIV and other misuse-resistant modes limit the damage of a repeat to leaking equality."]
    },
    {
      kop: ["Opvullen tot een heel blok", "Padding to a whole block"],
      tekst: ["Bij de manier met blokken moet elk blok precies vol zijn. Is je laatste stukje te kort, dan vul je het aan. Een slimme afspraak: ontbreken er drie bytes, dan zet je er drie keer het getal 3 achter. De ontvanger kijkt naar het laatste getal en weet hoeveel hij moet weghalen. Maar dat nakijken bleek een gevaarlijke deur te openen voor aanvallers.", "With the block method every block must be exactly full. If your last piece is too short, you pad it. A clever agreement: if three bytes are missing, you add the number 3 three times. The receiver looks at the last number and knows how much to remove. But that checking turned out to open a dangerous door for attackers."],
      bouwer: ["Als een server een andere foutmelding geeft voor foute opvulling dan voor een fout bericht, verraadt hij iets. Een aanvaller verandert dan één byte in een onderschept bericht, stuurt het op, en kijkt welke melding terugkomt. Door dat voor elke mogelijke waarde te proberen, vindt hij byte voor byte het hele bericht, zonder ooit de sleutel te kennen. Een stempel tegen knoeien voorkomt dit.", "If a server gives a different error message for wrong padding than for a wrong message, it gives something away. An attacker then changes one byte in an intercepted message, sends it, and watches which message comes back. By trying that for every possible value, the attacker finds the whole message byte by byte, without ever knowing the key. A stamp against tampering prevents this."],
      maker: ["PKCS#7-opvulling voegt n bytes met waarde n toe. Vaudenay (2002) liet zien dat een padding-oracle bij CBC per byte gemiddeld 128 queries nodig heeft om de klare tekst te herstellen, via de XOR-relatie met het vorige ciphertextblok. Varianten troffen ASP.NET, TLS (Lucky Thirteen, POODLE). Encrypt-then-MAC of een AEAD-modus sluit de aanval uit.", "PKCS#7 padding adds n bytes with value n. Vaudenay (2002) showed that a padding oracle with CBC needs on average 128 queries per byte to recover the plaintext, via the XOR relation with the previous ciphertext block. Variants hit ASP.NET and TLS (Lucky Thirteen, POODLE). Encrypt-then-MAC or an AEAD mode rules the attack out."]
    }
  ],
  proef: {
    w: "blokstand",
    kop: ["Proefje: het hartje versleutelen", "Try it: encrypting the heart"],
    tekst: ["Dit hartje wordt in blokjes van vier puntjes versleuteld. Kies elke stand en kijk naar het resultaat.", "This heart is encrypted in blocks of four dots. Choose each mode and look at the result."],
    opdracht: ["Bekijk beide standen en kies de stand die de vorm verraadt.", "Look at both modes and pick the mode that gives the shape away."]
  },
  vragen: [
    {
      q: ["Waarom verraadt ECB de vorm van een plaatje?", "Why does ECB give away the shape of a picture?"],
      opts: [
        ["Gelijke blokken geven gelijke geheimtekst", "Equal blocks give equal secret text"],
        ["ECB laat de randen van het plaatje onversleuteld", "ECB leaves the edges of the picture unencrypted"],
        ["ECB versleutelt alleen de helft van de blokken", "ECB only encrypts half of the blocks"],
        ["ECB gebruikt voor elk blok een andere sleutel", "ECB uses a different key for every block"]
      ],
      a: 0,
      why: ["Elk wit blok wordt hetzelfde, dus de vorm blijft.", "Every white block becomes the same, so the shape stays."]
    },
    {
      q: ["Wat moet bij CTR voor elk bericht anders zijn?", "What must be different for every message with CTR?"],
      opts: [
        ["Het startgetal van de teller (nonce)", "The starting number of the counter (nonce)"],
        ["De lengte van het bericht in bytes", "The length of the message in bytes"],
        ["Het aantal rondes van het blokcijfer", "The number of rounds of the block cipher"],
        ["De taal waarin het bericht geschreven is", "The language the message is written in"]
      ],
      a: 0,
      why: ["Dezelfde nonce twee keer geeft twee keer dezelfde rij toeval.", "The same nonce twice gives the same row of chance twice."]
    },
    {
      q: ["Wat voegt GCM toe aan versleutelen met een teller?", "What does GCM add to encrypting with a counter?"],
      opts: [
        ["Een controlegetal waardoor knoeien opvalt", "A check number so that tampering shows"],
        ["Een tweede sleutel voor de ontvanger", "A second key for the receiver"],
        ["Een kopie van het bericht in gewone tekst", "A copy of the message in plain text"],
        ["Twee keer zoveel rondes als bij gewone AES", "Twice as many rounds as ordinary AES"]
      ],
      a: 0,
      why: ["Zonder controle kun je bits omzetten zonder te lezen.", "Without a check you can flip bits without reading."]
    }
  ],
  kern: [
    ["Versleutel je elk blok los, dan worden gelijke blokken gelijke geheimtekst en blijft een patroon zichtbaar.", "If you encrypt each block separately, equal blocks become equal secret text and a pattern stays visible."],
    ["CBC koppelt elk blok aan het vorige, en een teller maakt een rij toeval die over het bericht gaat.", "CBC links each block to the one before, and a counter makes a row of chance that goes over the message."],
    ["Een controlegetal erbij zorgt dat je merkt als iemand bits van de geheimtekst heeft veranderd.", "An extra check number makes sure you notice when someone has changed bits of the secret text."]
  ]
});
