import { les } from '../../les';

export default les({
  slug: "bev-blokken-aan-elkaar",
  titel: ["Blokken aan elkaar", "Blocks in a row"],
  doel: ["Ontdek waarom je een lang bericht niet blok voor blok los mag versleutelen, en hoe de blokken aan elkaar gekoppeld worden.", "Discover why you must not encrypt a long message block by block on its own, and how the blocks are linked together."],
  leer: ["Een blokcijfer versleutelt 16 bytes tegelijk. Versleutel je elk blok los met dezelfde sleutel, dan geven dezelfde blokken dezelfde geheimtekst, en blijft de vorm van een plaatje zichtbaar. Daarom koppel je de blokken: met het vorige blok (CBC) of met een teller (CTR). GCM telt er ook een controle bij, zodat knoeien opvalt.", "A block cipher encrypts 16 bytes at a time. If you encrypt every block on its own with the same key, the same blocks give the same secret text, and the shape of a picture stays visible. That is why you link the blocks: with the previous block (CBC) or with a counter (CTR). GCM adds a check too, so tampering shows."],
  kaarten: [
    {
      kop: ["Elk blok los", "Every block on its own"],
      tekst: ["De eenvoudigste manier: knip het bericht in blokken en versleutel ze één voor één met dezelfde sleutel. Maar staat er twee keer hetzelfde blok in het bericht, dan staat er ook twee keer hetzelfde blok in de geheimtekst. Iemand die meekijkt, ziet waar het bericht zichzelf herhaalt.", "The simplest way: cut the message into blocks and encrypt them one by one with the same key. But if the same block appears twice in the message, the same block appears twice in the secret text too. Someone watching sees where the message repeats itself."],
      bouwer: ["Deze stand heet ECB (Electronic Codebook): een codeboek waarin elk blok een vaste vertaling heeft. Bekend voorbeeld: een plaatje van een pinguïn, met ECB versleuteld. De kleuren zijn anders, maar je ziet de pinguïn nog gewoon.", "This mode is called ECB (Electronic Codebook): a codebook in which every block has a fixed translation. A famous example: a picture of a penguin, encrypted with ECB. The colours are different, but you can still see the penguin."],
      maker: ["ECB lekt ook bij gewone gegevens: een databank waarin elk wachtwoord met ECB versleuteld is, laat zien wie hetzelfde wachtwoord heeft. Bij een lek van een groot bedrijf in 2013 gebeurde precies dat. ECB hoort nergens meer gebruikt te worden.", "ECB leaks with ordinary data too: a database in which every password is encrypted with ECB shows who has the same password. That is exactly what happened in a leak at a big company in 2013. ECB should not be used anywhere any more."]
    },
    {
      kop: ["Koppel aan het vorige blok", "Link to the previous block"],
      tekst: ["Een betere manier: voordat je een blok versleutelt, doe je er ANDERS mee met de geheimtekst van het vorige blok. Zo hangt elk blok af van alles wat ervoor kwam. Twee gelijke blokken in het bericht geven nu verschillende geheimtekst.", "A better way: before you encrypt a block, you combine it with the secret text of the previous block using XOR. That way every block depends on everything before it. Two equal blocks in the message now give different secret text."],
      bouwer: ["Dit heet CBC (Cipher Block Chaining). Het eerste blok heeft geen vorige, dus daar gaat een willekeurig startblok mee, de IV (initialisatievector). Die is niet geheim, maar moet voor elk bericht anders en onvoorspelbaar zijn.", "This is called CBC (Cipher Block Chaining). The first block has no previous one, so a random starting block goes along, the IV (initialisation vector). It is not secret, but must be different and unpredictable for every message."],
      maker: ["CBC heeft nadelen: versleutelen kan alleen na elkaar, niet tegelijk op meer kernen. En het bericht moet op een hele bloklengte eindigen, met opvulling (padding). Foutmeldingen over verkeerde opvulling hebben aanvallen mogelijk gemaakt (padding oracle).", "CBC has drawbacks: encrypting can only be done one after another, not in parallel on several cores. And the message must end on a whole block, with filling (padding). Error messages about wrong padding have made attacks possible (padding oracle)."]
    },
    {
      kop: ["Met een teller", "With a counter"],
      tekst: ["Een andere manier: versleutel niet het bericht zelf, maar een teller: 1, 2, 3, enzovoort. Elke uitkomst lijkt op toeval. Die rij toeval gaat met ANDERS over het bericht, net als bij het kladblok. De ontvanger maakt dezelfde rij en haalt hem er weer af.", "Another way: do not encrypt the message itself, but a counter: 1, 2, 3, and so on. Every result looks like chance. That row of chance is combined with the message using XOR, just like with the notepad. The receiver makes the same row and removes it again."],
      bouwer: ["Dit heet CTR (Counter). Het blokcijfer wordt zo een stroomcijfer. Elk blok kan apart en tegelijk, en het bericht hoeft niet op een hele bloklengte te eindigen.", "This is called CTR (Counter). The block cipher thus becomes a stream cipher. Every block can be done separately and at the same time, and the message does not need to end on a whole block."],
      maker: ["De teller begint bij een startgetal (nonce) dat per bericht anders moet zijn. Gebruik je dezelfde nonce twee keer met dezelfde sleutel, dan krijg je twee keer dezelfde rij toeval, en heb je het probleem van het kladblok dat twee keer gebruikt wordt.", "The counter starts at a starting number (nonce) that must be different for every message. If you use the same nonce twice with the same key, you get the same row of chance twice, and you have the problem of the notepad used twice."]
    },
    {
      kop: ["Geheim én onveranderd", "Secret and unchanged"],
      tekst: ["Versleutelen alleen is niet genoeg. Iemand kan bits van de geheimtekst omzetten zonder hem te kunnen lezen. Bij een teller slaat dan precies dat bit in het bericht om: van 100 euro maakt hij 900 euro. Daarom komt er een controlegetal bij.", "Encrypting alone is not enough. Someone can flip bits of the secret text without being able to read it. With a counter, exactly that bit in the message then flips: 100 euro becomes 900 euro. That is why a check number is added."],
      bouwer: ["GCM (Galois/Counter Mode) is CTR plus een controlegetal van 16 bytes (tag) dat van de hele geheimtekst en de sleutel afhangt. De ontvanger rekent het na. Klopt het niet, dan gooit hij het hele bericht weg, zonder het te ontcijferen.", "GCM (Galois/Counter Mode) is CTR plus a check number of 16 bytes (tag) that depends on the whole secret text and the key. The receiver works it out again. If it does not match, it throws the whole message away, without decrypting it."],
      maker: ["Versleutelen met ingebouwde controle heet AEAD (authenticated encryption with associated data). AES-GCM en ChaCha20-Poly1305 zijn de twee die bijna alle websites nu gebruiken. Het controlegetal rekent met vermenigvuldigen in een eindig lichaam, vandaar de naam Galois.", "Encryption with a built-in check is called AEAD (authenticated encryption with associated data). AES-GCM and ChaCha20-Poly1305 are the two almost all websites use now. The check number works with multiplication in a finite field, hence the name Galois."]
    },
    {
      kop: ["Een voorbeeld: een hartje", "An example: a heart"],
      tekst: ["Een plaatje van 8 bij 8 puntjes, een rood hartje op wit, wordt in blokjes van 4 puntjes versleuteld. Met ECB wordt elk wit blokje dezelfde kleur en elk rood blokje ook. Het hartje blijft zichtbaar. Met CBC krijgt elk blokje een andere kleur en zie je alleen ruis.", "A picture of 8 by 8 dots, a red heart on white, is encrypted in blocks of 4 dots. With ECB every white block becomes the same colour and every red block too. The heart stays visible. With CBC every block gets a different colour and you see only noise."],
      bouwer: ["In het echt is een blok 16 bytes, genoeg voor een paar puntjes van een foto. Grote egale vlakken, zoals een witte achtergrond, bestaan uit duizenden gelijke blokken. Juist daar verraadt ECB de vorm.", "In real life a block is 16 bytes, enough for a few dots of a photo. Large even areas, like a white background, consist of thousands of equal blocks. That is exactly where ECB gives the shape away."],
      maker: ["Een goede stand is ononderscheidbaar: iemand die twee berichten kiest en één versleuteling terugkrijgt, kan niet beter raden dan een munt opgooien welke het was. ECB haalt dat niet, CBC met een willekeurige IV en CTR met een unieke nonce wel.", "A good mode is indistinguishable: someone who chooses two messages and gets one encryption back cannot guess better than tossing a coin which one it was. ECB fails that, CBC with a random IV and CTR with a unique nonce pass."]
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
