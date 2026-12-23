import { les } from '../../les';

export default les({
  slug: "net-vak-sleutel-afspreken",
  titel: ["Een sleutel afspreken waar iedereen meeluistert", "Agreeing a key while everyone listens"],
  doel: ["Reken zelf uit hoe twee computers een geheime sleutel afspreken, terwijl iedereen hun berichten kan lezen.", "Work out yourself how two computers agree a secret key, while everyone can read their messages."],
  leer: ["Met rekenen met rest kunnen twee kanten elk een geheim getal kiezen en toch op dezelfde sleutel uitkomen, zonder die sleutel te versturen.", "With remainder arithmetic two sides can each choose a secret number and still arrive at the same key, without sending that key."],
  kaarten: [
    {
      kop: ["Snel versleutelen, maar met welke sleutel?", "Fast encryption, but with which key?"],
      tekst: ["Versleutelen met één gedeelde sleutel is snel: met ANDERS (XOR) en dezelfde sleutel draai je het weer terug. Maar je laptop en een website hebben elkaar nooit ontmoet. Ze moeten een sleutel afspreken over het internet, waar iedereen onderweg mee kan lezen. Hoe spreek je een geheim af als iedereen meeluistert? Dat leek eeuwenlang onmogelijk, tot twee onderzoekers in 1976 een manier vonden.", "Encrypting with one shared key is fast: with XOR and the same key you turn it back again. But your laptop and a website have never met. They have to agree a key over the internet, where anyone on the way can read along. How do you agree a secret when everyone is listening? For centuries that seemed impossible, until two researchers found a way in 1976."],
      bouwer: ["Versleutelen met één gedeelde sleutel heet symmetrisch. De bekendste manier is AES, met sleutels van 128 of 256 bits. Het afspreken van zo’n sleutel heet sleuteluitwisseling (key exchange).", "Encrypting with one shared key is called symmetric. The best-known way is AES, with keys of 128 or 256 bits. Agreeing such a key is called key exchange."],
      maker: ["AES versleutelt blokken van 128 bits en is in bijna elke processor ingebouwd, met snelheden van gigabytes per seconde. Bij TLS 1.3, de afspraak achter het slotje in je browser, krijgt elke verbinding een nieuwe sleutel uit een Diffie-Hellman-uitwisseling, zodat een later gestolen sleutel oude gesprekken niet opent.", "AES encrypts blocks of 128 bits and is built into almost every processor, at speeds of gigabytes per second. With TLS 1.3, the agreement behind the padlock in your browser, every connection gets a new key from a Diffie-Hellman exchange, so a key stolen later does not open old conversations."]
    },
    {
      kop: ["Rekenen met rest", "Calculating with remainders"],
      tekst: ["Neem steeds de rest na delen door 11. Dan is 2 keer 2 keer 2 gewoon 8, maar 2 keer 2 keer 2 keer 2 is 16, en 16 gedeeld door 11 laat 5 over. Vooruit rekenen is makkelijk. Terug is lastig: van welke macht van 2 komt rest 5? Bij kleine getallen probeer je ze allemaal. Bij getallen van honderden cijfers kan dat niet meer. Dat verschil tussen heen en terug is de hele truc.", "Always take the remainder after dividing by 11. Then 2 times 2 times 2 is just 8, but 2 times 2 times 2 times 2 is 16, and 16 divided by 11 leaves 5. Calculating forwards is easy. Backwards is hard: which power of 2 gives remainder 5? With small numbers you try them all. With numbers of hundreds of digits that is no longer possible. That difference between there and back is the whole trick."],
      heel: ['bouwer'], bouwer: ["Dit heet modulair rekenen: 2⁴ mod 11 = 16 mod 11 = 5. Een grote macht reken je snel uit door steeds te kwadrateren: 2¹⁶ = (((2²)²)²)², vier stappen in plaats van vijftien vermenigvuldigingen, en na elke stap neem je de rest.", "This is called modular arithmetic: 2⁴ mod 11 = 16 mod 11 = 5. You work out a big power quickly by squaring again and again: 2¹⁶ = (((2²)²)²)², four steps instead of fifteen multiplications, and after each step you take the remainder."],
      maker: ["Square-and-multiply kost voor een exponent van n bits hooguit 2n vermenigvuldigingen; bij 2048 bits zo’n 4000. Het omgekeerde, de discrete logaritme, heeft voor goed gekozen getallen geen bekende snelle methode. De beste bekende methodes groeien sub-exponentieel, en dat is bij 2048 bits ver buiten bereik.", "Square-and-multiply costs at most 2n multiplications for an exponent of n bits; at 2048 bits around 4000. The reverse, the discrete logarithm, has no known fast method for well-chosen numbers. The best known methods grow sub-exponentially, and at 2048 bits that is far out of reach."]
    },
    {
      kop: ["De afspraak, met kleine getallen", "The agreement, with small numbers"],
      tekst: ["Anna en Bram spreken openlijk af: we rekenen met 2 en met de rest na delen door 11. Anna kiest geheim 3 en stuurt 2 tot de macht 3, dat is 8. Bram kiest geheim 4 en stuurt 2 tot de macht 4 met rest, dat is 5. Anna rekent 5 tot de macht 3 met rest uit: 4. Bram rekent 8 tot de macht 4 met rest uit: ook 4. Dat is hun sleutel. De geheimen 3 en 4 zijn nooit verstuurd.", "Anna and Bram agree openly: we calculate with 2 and with the remainder after dividing by 11. Anna chooses secret 3 and sends 2 to the power 3, which is 8. Bram chooses secret 4 and sends 2 to the power 4 with remainder, which is 5. Anna works out 5 to the power 3 with remainder: 4. Bram works out 8 to the power 4 with remainder: also 4. That is their key. The secrets 3 and 4 were never sent."],
      heel: ['bouwer'], bouwer: ["Dit is de Diffie-Hellman-uitwisseling uit 1976. Openbaar zijn p = 11 en g = 2. Anna stuurt A = gᵃ mod p = 8, Bram stuurt B = gᵇ mod p = 5. Anna rekent Bᵃ mod p = 125 mod 11 = 4, Bram rekent Aᵇ mod p = 4096 mod 11 = 4.", "This is the Diffie-Hellman exchange from 1976. Public are p = 11 and g = 2. Anna sends A = gᵃ mod p = 8, Bram sends B = gᵇ mod p = 5. Anna works out Bᵃ mod p = 125 mod 11 = 4, Bram works out Aᵇ mod p = 4096 mod 11 = 4."],
      maker: ["Het klopt omdat (gᵇ)ᵃ = gᵃᵇ = (gᵃ)ᵇ, ook modulo p. In de praktijk is p een priemgetal van 2048 bits of meer, of gebruikt men een elliptische kromme zoals X25519, waar 255 bits even sterk zijn als zo’n 3000 bits met gewone getallen.", "It works because (gᵇ)ᵃ = gᵃᵇ = (gᵃ)ᵇ, also modulo p. In practice p is a prime of 2048 bits or more, or an elliptic curve such as X25519 is used, where 255 bits are as strong as about 3000 bits with ordinary numbers."]
    },
    {
      kop: ["Wat de afluisteraar ziet", "What the eavesdropper sees"],
      tekst: ["Eva leest alles mee: 11, 2, 8 en 5. Om de sleutel 4 te vinden moet ze uit 8 terugrekenen dat Anna 3 koos. Met 11 probeert ze dat in een tel. Echte afspraken gebruiken getallen van meer dan 600 cijfers. Dan kost terugrekenen zoveel werk dat alle computers op aarde samen er niet aan kunnen beginnen. Ze ziet dus alles, en weet toch niets. Ook jaren later niet.", "Eva reads everything: 11, 2, 8 and 5. To find the key 4 she has to work back from 8 that Anna chose 3. With 11 she tries that in a second. Real agreements use numbers of more than 600 digits. Then working back costs so much work that all computers on earth together cannot even begin. So she sees everything, and still knows nothing. Not even years later."],
      bouwer: ["Dit heet het discrete-logaritmeprobleem: uit gᵃ mod p het getal a vinden. Een getal van 2048 bits heeft 617 cijfers. De veiligheid zit dus niet in een geheim rekenvoorschrift, maar in werk dat te groot is.", "This is called the discrete logarithm problem: finding the number a from gᵃ mod p. A number of 2048 bits has 617 digits. So the security is not in a secret recipe, but in work that is too big."],
      maker: ["Een quantumcomputer met het algoritme van Shor zou discrete logaritmen wel snel oplossen. Daarom staat sinds 2024 de quantumveilige uitwisseling ML-KEM vast (FIPS 203), en combineren browsers die al met X25519: alleen wie beide breekt, leest mee.", "A quantum computer running Shor’s algorithm would solve discrete logarithms quickly. That is why since 2024 the quantum-safe exchange ML-KEM has been fixed (FIPS 203), and browsers already combine it with X25519: only someone who breaks both can read along."]
    },
    {
      kop: ["Iemand in het midden", "Someone in the middle"],
      tekst: ["Er is één zwak punt. Eva kan zich tegenover Anna voordoen als Bram en tegenover Bram als Anna. Dan spreekt ze twee sleutels af en leest ze alles mee. Rekenen alleen helpt daar niet tegen. De website moet daarom ook bewijzen wie hij is, met een handtekening van zijn geheime sleutel. Een luisteraar die alleen meekijkt, is dus kansloos, maar een luisteraar die berichten vervangt niet.", "There is one weak spot. Eva can pretend to be Bram towards Anna and Anna towards Bram. Then she agrees two keys and reads everything. Calculation alone does not help against that. So the website must also prove who it is, with a signature from its secret key. So a listener who only watches has no chance, but a listener who replaces messages does."],
      bouwer: ["Dit heet een man-in-the-middle-aanval. De oplossing is een digitale handtekening: de website ondertekent zijn deel van de afspraak met de geheime sleutel van zijn sleutelpaar, en jouw browser controleert dat met de open sleutel.", "This is called a man-in-the-middle attack. The solution is a digital signature: the website signs its part of the agreement with the secret key of its key pair, and your browser checks that with the open key."],
      maker: ["In TLS 1.3 ondertekent de server het hele verloop van de afspraak tot dan toe (het transcript). Eva kan haar eigen getal niet invoegen zonder de handtekening te breken. De uitwisseling zorgt voor geheimhouding, de handtekening voor de echtheid.", "In TLS 1.3 the server signs the whole course of the agreement so far (the transcript). Eva cannot insert her own number without breaking the signature. The exchange provides secrecy, the signature provides authenticity."]
    },
    {
      kop: ["Afspreken voor na de quantumcomputer", "Agreeing for after the quantum computer"],
      tekst: ["De afspraak met machten en resten is veilig zolang niemand snel kan terugrekenen. Een grote quantumcomputer zou dat wel kunnen. Iemand die nu je versleutelde verkeer opslaat, kan het dan later alsnog openen. Daarom spreken browsers en websites nu al sleutels af op twee manieren tegelijk: de oude, vertrouwde manier en een nieuwe. Je merkt er niets van.", "The agreement with powers and remainders is safe as long as nobody can calculate back quickly. A large quantum computer could. Someone who stores your encrypted traffic now could then open it later anyway. So browsers and websites already agree keys in two ways at once: the old, trusted way and a new one. You notice nothing."],
      bouwer: ["De nieuwe manier is gebouwd op een ander soort puzzel, met roosters van punten, waar ook een quantumcomputer geen snelle oplossing voor kent. Beide manieren leveren een stukje sleutel, en die worden samengevoegd. Een aanvaller moet dus allebei kraken. Blijkt de nieuwe manier toch zwak, dan beschermt de oude je nog steeds.", "The new way is built on a different kind of puzzle, with grids of points, for which even a quantum computer knows no quick solution. Both ways deliver a piece of key, and these are combined. So an attacker must crack both. If the new way turns out to be weak after all, the old one still protects you."],
      maker: ["Harvest now, decrypt later is de reden voor hybride sleuteluitwisseling: X25519MLKEM768 combineert ECDH over Curve25519 met ML-KEM (FIPS 203, gebaseerd op Module-LWE). De gedeelde geheimen worden samen in de TLS 1.3-key schedule gevoerd. Chrome en Firefox gebruiken dit sinds 2024 standaard; de keyshare groeit daarbij met ruim een kilobyte.", "Harvest now, decrypt later is the reason for hybrid key exchange: X25519MLKEM768 combines ECDH over Curve25519 with ML-KEM (FIPS 203, based on Module-LWE). The shared secrets are fed together into the TLS 1.3 key schedule. Chrome and Firefox have used this by default since 2024; the key share grows by over a kilobyte."]
    }
  ],
  proef: {
    w: "dh",
    kop: ["Proefje: spreek een sleutel af", "Try it: agree a key"],
    tekst: ["Iedereen kent 2 en 11. Anna kiest geheim 3, Bram geheim 4. Reken elke stap uit en neem steeds de rest na delen door 11.", "Everyone knows 2 and 11. Anna chooses secret 3, Bram secret 4. Work out every step and always take the remainder after dividing by 11."],
    opdracht: ["Reken uit dat Anna en Bram op dezelfde sleutel uitkomen.", "Work out that Anna and Bram arrive at the same key."]
  },
  vragen: [
    {
      q: ["Zet de afspraak van Anna en Bram op volgorde.", "Put Anna and Bram’s agreement in order."],
      opts: [
        ["Ze spreken openlijk af: rekenen met 2 en de rest na delen door 11", "They agree openly: work with 2 and the remainder after dividing by 11"],
        ["Elk kiest een geheim getal en vertelt het aan niemand", "Each picks a secret number and tells nobody"],
        ["Elk stuurt 2 tot de macht van zijn geheim, met rest", "Each sends 2 to the power of their secret, with remainder"],
        ["Elk rekent met het getal van de ander dezelfde sleutel uit", "Each works out the same key with the other’s number"]
      ],
      why: ["Wat over de lijn gaat, mag iedereen zien. De geheime getallen gaan nooit over de lijn, en toch komen ze allebei op dezelfde sleutel uit.", "What goes over the line, anyone may see. The secret numbers never go over the line, and still they both arrive at the same key."],
      kind: "order"
    },
    {
      q: ["Wat ziet Eva als ze alles meeleest?", "What does Eva see if she reads everything?"],
      opts: [
        ["11, 2, 8 en 5, maar niet 3, 4 of de sleutel", "11, 2, 8 and 5, but not 3, 4 or the key"],
        ["Alleen de sleutel 4, want die gaat over de lijn", "Only the key 4, as that goes over the line"],
        ["Niets, want alles is al versleuteld", "Nothing, as everything is already encrypted"],
        ["De geheime getallen 3 en 4, maar niet de sleutel", "The secret numbers 3 and 4, but not the key"]
      ],
      a: 0,
      why: ["De geheime getallen en de sleutel gaan nooit over de lijn.", "The secret numbers and the key never go over the line."]
    },
    {
      q: ["Waarom is de afspraak met echte getallen veilig?", "Why is the agreement safe with real numbers?"],
      opts: [
        ["Terugrekenen van 8 naar 3 kost bij grote getallen te veel werk", "Working back from 8 to 3 costs too much work with big numbers"],
        ["Niemand weet dat er met 11 gerekend wordt, dat blijft geheim", "Nobody knows the calculation uses 11; that stays secret"],
        ["De getallen gaan zo snel dat niemand ze kan lezen", "The numbers are sent so fast that nobody can read them"],
        ["Echte getallen zijn te groot om over de lijn te sturen", "Real numbers are too big to send over the line"]
      ],
      a: 0,
      why: ["Vooruit rekenen is snel, terug niet: dat is de hele truc.", "Calculating forwards is fast, backwards is not: that is the whole trick."]
    },
    {
      q: ["Wat houdt iemand in het midden tegen?", "What stops someone in the middle?"],
      opts: [
        ["Een handtekening waarmee de website bewijst wie hij is", "A signature with which the website proves who it is"],
        ["Een langere sleutel, zodat Eva hem niet kan raden", "A longer key, so that Eva cannot guess it"],
        ["Alles twee keer versleutelen, met twee sleutels", "Encrypting everything twice, with two keys"],
        ["Sneller rekenen, zodat Eva niet op tijd ertussen komt", "Calculating faster, so Eva cannot get in between in time"]
      ],
      a: 0,
      why: ["Rekenen maakt het geheim, de handtekening bewijst met wie je het deelt.", "The calculation makes the secret, the signature proves who you share it with."]
    }
  ],
  kern: [
    ["Met rekenen met rest komen twee kanten op dezelfde sleutel uit zonder die te versturen.", "With remainder arithmetic two sides arrive at the same key without sending it."],
    ["Vooruit rekenen is snel, terugrekenen kost bij grote getallen te veel werk.", "Calculating forwards is fast, working back costs too much work with big numbers."],
    ["Een handtekening bewijst met wie je de sleutel afspreekt.", "A signature proves who you are agreeing the key with."]
  ]
});
