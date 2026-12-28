import { les } from '../../les.ts';

export default les({
  slug: "bev-aes-de-opvolger",
  titel: ["AES: de opvolger", "AES: the successor"],
  doel: ["Ontdek hoe AES uit een open wedstrijd kwam, en welke vier stappen het in elke ronde op een raster van 16 bytes doet.", "Discover how AES came out of an open contest, and which four steps it does in every round on a grid of 16 bytes."],
  leer: ["AES is sinds 2001 de versleuteling die bijna alles gebruikt. Het won een open wedstrijd die iedereen kon volgen. Het legt 16 bytes in een raster van 4 bij 4 en doet in elke ronde vier stappen: elke byte vervangen, de rijen verschuiven, de kolommen mengen en de rondesleutel erbij doen. Met een sleutel van 128 bits zijn dat 10 rondes.", "AES has been the encryption almost everything uses since 2001. It won an open contest anyone could follow. It lays 16 bytes in a grid of 4 by 4 and does four steps in every round: swap every byte, shift the rows, mix the columns and add the round key. With a 128-bit key that is 10 rounds."],
  kaarten: [
    {
      kop: ["Een open wedstrijd", "An open contest"],
      tekst: ["Toen DES te zwak werd, deed de Amerikaanse overheid het in 1997 anders. Iedereen op de wereld mocht een versleuteling insturen, en iedereen mocht proberen ze te kraken. Na drie jaar won een ontwerp van twee Belgen, Joan Daemen en Vincent Rijmen. Ook de verliezers hielpen mee: zij zochten het hardst naar fouten in de andere ontwerpen. Dat er niets in de winnaar werd gevonden, zegt daarom veel.", "When DES became too weak, the American government did it differently in 1997. Anyone in the world could send in an encryption, and anyone could try to crack them. After three years a design by two Belgians, Joan Daemen and Vincent Rijmen, won. Even the losers helped: they searched hardest for mistakes in the other designs. So it says a lot that nothing was found in the winner."],
      bouwer: ["Er kwamen 15 ontwerpen binnen. Na twee rondes van kraken, meten en vergelijken bleven er vijf over, en daaruit koos de standaardendienst NIST Rijndael, naar de namen van de makers. Sindsdien heet het AES: Advanced Encryption Standard.", "15 designs came in. After two rounds of cracking, measuring and comparing, five were left, and from those the standards body NIST chose Rijndael, named after its makers. Since then it is called AES: Advanced Encryption Standard."],
      maker: ["Rijndael won niet omdat het het sterkst was, maar door de balans: sterk genoeg, snel op grote processors én op kleine chips in een bankpas, en eenvoudig te bouwen zonder lekken via tijd of stroom. De open aanpak gaf vertrouwen dat er geen achterdeur in zat.", "Rijndael did not win because it was the strongest, but because of its balance: strong enough, fast on big processors and on small chips in a bank card, and simple to build without leaks through time or power. The open approach gave confidence that there was no back door."]
    },
    {
      kop: ["Een raster van 16 bytes", "A grid of 16 bytes"],
      tekst: ["AES versleutelt blokken van 128 bits: 16 bytes. Die legt het in een raster van 4 rijen en 4 kolommen, zoals een vierkant kruiswoordraadsel. Elke stap werkt op het hele raster tegelijk. Een berichtje van 10 tekens wordt dus eerst aangevuld tot er 16 zijn, en een foto wordt in een paar honderdduizend van die vierkantjes geknipt. Elk vierkantje gaat daarna tien keer of vaker door dezelfde molen.", "AES encrypts blocks of 128 bits: 16 bytes. It lays them in a grid of 4 rows and 4 columns, like a square crossword. Every step works on the whole grid at once. So a message of 10 characters is first filled up until there are 16, and a photo is cut into a few hundred thousand of those little squares. Each square then goes through the same mill ten times or more."],
      bouwer: ["Anders dan DES is AES geen Feistelnetwerk: elke ronde husselt alle 128 bits, niet maar de helft. Daardoor heeft AES minder rondes nodig. Ontcijferen gebruikt wel de omgekeerde versie van elke stap.", "Unlike DES, AES is not a Feistel network: every round shuffles all 128 bits, not just half. That is why AES needs fewer rounds. Decrypting does use the reversed version of every step."],
      maker: ["Het aantal rondes hangt af van de sleutel: 10 bij 128 bits, 12 bij 192 en 14 bij 256. Uit de sleutel rekent AES per ronde een rondesleutel van 128 bits (key schedule), met dezelfde vervangtabel en een paar vaste getallen.", "The number of rounds depends on the key: 10 with 128 bits, 12 with 192 and 14 with 256. From the key, AES works out a round key of 128 bits per round (key schedule), using the same swap table and a few fixed numbers."]
    },
    {
      kop: ["Vier stappen per ronde", "Four steps per round"],
      tekst: ["Elke ronde doet AES vier dingen. Eerst vervangt het elke byte via één vaste tabel. Dan schuift het elke rij een paar plekken naar links. Daarna mengt het elke kolom, zodat elke byte van de kolom van alle vier afhangt. Tot slot gaat de rondesleutel er met ANDERS overheen. Los van elkaar zijn ze eenvoudig te doorzien. Juist door ze steeds te herhalen, wordt het een kluwen die niemand meer ontwart.", "Every round AES does four things. First it swaps every byte using one fixed table. Then it shifts every row a few places to the left. Then it mixes every column, so every byte of the column depends on all four. Finally the round key is combined with it using XOR. Taken separately they are easy to see through. Precisely by repeating them over and over, it becomes a tangle that nobody can undo."],
      bouwer: ["De stappen heten SubBytes, ShiftRows, MixColumns en AddRoundKey. Vervangen geeft verwarring. Rijen schuiven en kolommen mengen geven samen verspreiding: na twee rondes hangt elke byte van alle 16 bytes af.", "The steps are called SubBytes, ShiftRows, MixColumns and AddRoundKey. Swapping gives confusion. Shifting rows and mixing columns together give spreading: after two rounds every byte depends on all 16 bytes."],
      maker: ["De vervangtabel van AES is geen willekeurige lijst maar wiskunde: het omgekeerde van de byte in een eindig lichaam met 256 elementen, gevolgd door een vaste verschuiving. Daardoor kun je bewijzen dat hij goed is. Het mengen van de kolommen is vermenigvuldigen met een vaste matrix in datzelfde lichaam.", "The AES swap table is not a random list but mathematics: the inverse of the byte in a finite field with 256 elements, followed by a fixed shift. That makes it possible to prove that it is good. Mixing the columns is multiplying by a fixed matrix in that same field."]
    },
    {
      kop: ["Rijen schuiven", "Shifting rows"],
      tekst: ["De bovenste rij blijft staan. De tweede rij schuift één plek naar links, de derde twee plekken en de vierde drie. Wat links van het raster valt, komt rechts weer binnen. Zo komen de vier bytes van één kolom in vier verschillende kolommen terecht. Samen met het mengen van de kolommen zorgt dit ervoor dat na twee rondes al elke byte van elke andere afhangt. Zonder deze stap bleven het vier losse geheimschriften naast elkaar.", "The top row stays put. The second row shifts one place to the left, the third two places and the fourth three. What falls off the left of the grid comes back in on the right. That way the four bytes of one column end up in four different columns. Together with mixing the columns this makes every byte depend on every other after just two rounds. Without this step they would stay four separate ciphers side by side."],
      bouwer: ["Samen met het mengen van de kolommen werkt dit als roeren: het mengen haalt elke kolom door elkaar, het schuiven zorgt dat de kolommen de volgende ronde uit andere bytes bestaan.", "Together with mixing the columns this works like stirring: the mixing jumbles every column, the shifting makes sure the columns consist of other bytes in the next round."],
      maker: ["Zonder ShiftRows zou AES uiteenvallen in vier losse cijfers van 32 bits, één per kolom, die je elk apart kunt kraken. Deze ene goedkope stap verbindt ze. Dat soort inzicht heet de wide trail-strategie van de makers.", "Without ShiftRows, AES would fall apart into four separate 32-bit ciphers, one per column, which you could crack one by one. This one cheap step joins them. That kind of insight is called the makers’ wide trail strategy."]
    },
    {
      kop: ["Overal en bijna gratis", "Everywhere and almost free"],
      tekst: ["AES zit in je wifi, je bankapp, het slotje in je browser, je telefoon die versleuteld op slot zit, en in berichtenapps. Na meer dan twintig jaar zoeken heeft niemand een aanval gevonden die veel sneller is dan alle sleutels proberen. Processors hebben er zelfs een eigen opdracht voor. Daardoor kun je een hele schijf versleutelen zonder dat iemand het merkt.", "AES is in your wifi, your banking app, the padlock in your browser, your locked and encrypted phone, and in messaging apps. After more than twenty years of searching, nobody has found an attack much faster than trying every key. Processors even have their own instruction for it. That is why you can encrypt a whole disk without anyone noticing."],
      bouwer: ["Processors hebben eigen instructies voor AES (AES-NI). Een gewone laptop versleutelt zo een paar gigabyte per seconde per kern. Versleutelen kost daardoor bijna geen tijd of stroom meer, en daarom staat het overal aan.", "Processors have their own instructions for AES (AES-NI). An ordinary laptop encrypts a few gigabytes per second per core that way. So encrypting costs almost no time or power any more, and that is why it is switched on everywhere."],
      maker: ["De beste bekende aanval op volledige AES-128 (biclique) scheelt een factor vier: 2¹²⁶ in plaats van 2¹²⁸ stappen. Echte aanvallen gaan over de bouw: een tabel opzoeken kost soms meer tijd als hij niet in het snelle geheugen staat, en die tijd verraadt sleutelbits. De speciale instructies hebben dat lek niet.", "The best known attack on full AES-128 (biclique) saves a factor of four: 2¹²⁶ instead of 2¹²⁸ steps. Real attacks go after the implementation: looking up a table sometimes takes more time when it is not in fast memory, and that time gives away key bits. The special instructions do not have that leak."]
    },
    {
      kop: ["Een sleutel per ronde", "A key per round"],
      tekst: ["AES gebruikt niet in elke ronde dezelfde sleutel. Uit jouw ene sleutel rekent het eerst een rij rondesleutels uit, voor elke ronde een andere. Bij een sleutel van 128 bits doet AES 10 rondes, bij 256 bits 14 rondes. Elke ronde gaat er een nieuwe rondesleutel met ANDERS overheen. Zo zit de sleutel overal in, en is geen enkele ronde gelijk aan een andere.", "AES does not use the same key in every round. From your one key it first calculates a row of round keys, a different one for each round. With a 128-bit key AES does 10 rounds, with 256 bits 14 rounds. In each round a new round key goes over it with XOR. That way the key is in everything, and no round is the same as another."],
      bouwer: ["Het uitrekenen van de rondesleutels heet het sleutelschema. Het neemt de vorige rondesleutel, draait een stukje een plek op, stuurt het door dezelfde vervangtabel als de rest van AES, en telt er een vast rondegetal bij op met ANDERS. Daardoor lijken de rondesleutels niet op elkaar, ook als jouw sleutel heel regelmatig is, zoals allemaal nullen. Voor 192 bits zijn het 12 rondes.", "Calculating the round keys is called the key schedule. It takes the previous round key, rotates a piece by one place, sends it through the same substitution table as the rest of AES, and adds a fixed round number with XOR. Because of that, the round keys do not resemble each other, even if your key is very regular, such as all zeros. For 192 bits there are 12 rounds."],
      maker: ["Elk nieuw woord is w[i] = w[i−Nk] ⊕ temp, met temp = SubWord(RotWord(w[i−1])) ⊕ Rcon bij elke Nk-de positie. De eerste ronde begint met AddRoundKey, de laatste ronde slaat MixColumns over. Gerelateerde-sleutelaanvallen op AES-256 zijn theoretisch en praktisch irrelevant.", "Each new word is w[i] = w[i−Nk] ⊕ temp, with temp = SubWord(RotWord(w[i−1])) ⊕ Rcon at every Nk-th position. The first round starts with AddRoundKey, the last round skips MixColumns. Related-key attacks on AES-256 are theoretical and practically irrelevant."]
    },
    {
      kop: ["Ingebouwd in de processor", "Built into the processor"],
      tekst: ["Omdat AES overal gebruikt wordt, hebben bijna alle processoren er sinds ongeveer 2010 speciale opdrachten voor. Eén opdracht doet een hele AES-ronde. Daardoor versleutelt een gewone laptop vele gigabytes per seconde, sneller dan de schijf kan lezen. Je merkt dus niets van de versleuteling op je telefoon of laptop: hij kost bijna geen tijd en bijna geen stroom.", "Because AES is used everywhere, almost all processors have had special instructions for it since about 2010. One instruction does a whole AES round. As a result an ordinary laptop encrypts many gigabytes per second, faster than the disk can read. So you notice nothing of the encryption on your phone or laptop: it takes almost no time and almost no power."],
      bouwer: ["De speciale opdrachten zijn niet alleen sneller, maar ook veiliger. Een programma dat AES met tabellen in het geheugen uitrekent, is soms een fractie sneller of trager, afhankelijk van welke stukjes tabel al klaarliggen. Een aanvaller op dezelfde computer kan uit die kleine verschillen in tijd de sleutel terugvinden. De opdrachten in de processor duren altijd even lang, wat de sleutel ook is.", "The special instructions are not only faster, but also safer. A program that calculates AES with tables in memory is sometimes a fraction faster or slower, depending on which bits of table are already at hand. An attacker on the same computer can recover the key from those small differences in time. The instructions in the processor always take the same time, whatever the key is."],
      maker: ["AES-NI (Intel, 2010; ARMv8 Crypto Extensions vergelijkbaar) biedt AESENC, AESENCLAST, AESKEYGENASSIST en PCLMULQDQ voor GCM. Met pipelining over meerdere blokken haalt één kern enkele GB/s. Tabelgebaseerde implementaties (T-tables) zijn kwetsbaar voor cache-timingaanvallen (Bernstein 2005; Osvik, Shamir en Tromer); hardwarematige of bitsliced implementaties draaien in constante tijd.", "AES-NI (Intel, 2010; ARMv8 Crypto Extensions similar) offers AESENC, AESENCLAST, AESKEYGENASSIST and PCLMULQDQ for GCM. With pipelining over several blocks, one core reaches a few GB/s. Table-based implementations (T-tables) are vulnerable to cache-timing attacks (Bernstein 2005; Osvik, Shamir and Tromer); hardware or bitsliced implementations run in constant time."]
    }
  ],
  proef: {
    w: "rijen",
    kop: ["Proefje: schuif de rijen", "Try it: shift the rows"],
    tekst: ["Dit is het raster van 16 bytes. Doe de stap ShiftRows: de bovenste rij blijft, de tweede schuift één plek naar links, de derde twee en de vierde drie.", "This is the grid of 16 bytes. Do the ShiftRows step: the top row stays, the second shifts one place to the left, the third two and the fourth three."],
    opdracht: ["Zet alle vier de rijen goed.", "Get all four rows right."]
  },
  vragen: [
    {
      q: ["Zet de vier stappen van een ronde van AES op volgorde.", "Put the four steps of an AES round in order."],
      opts: [
        ["Elke byte vervangen via de tabel", "Swap every byte using the table"],
        ["De rijen naar links schuiven", "Shift the rows to the left"],
        ["De kolommen mengen", "Mix the columns"],
        ["De rondesleutel er met ANDERS overheen doen", "Combine the round key with XOR"]
      ],
      why: ["SubBytes, ShiftRows, MixColumns, AddRoundKey.", "SubBytes, ShiftRows, MixColumns, AddRoundKey."],
      kind: "order"
    },
    {
      q: ["Waarom vertrouwen mensen AES meer dan het oude DES?", "Why do people trust AES more than the old DES?"],
      opts: [
        ["Iedereen kon het ontwerp in een open wedstrijd proberen te kraken", "Anyone could try to crack the design in an open contest"],
        ["De makers hebben beloofd dat er geen fouten in zitten", "The makers promised there are no mistakes in it"],
        ["AES is geheim, zodat niemand weet hoe het werkt", "AES is secret, so nobody knows how it works"],
        ["AES gebruikt minder rondes, dus minder kans op fouten", "AES uses fewer rounds, so there is less chance of mistakes"]
      ],
      a: 0,
      why: ["Openheid gaf jaren van aanvallen door iedereen, zonder succes.", "Openness gave years of attacks by everyone, without success."]
    },
    {
      q: ["Wat zou er gebeuren als AES de rijen niet schoof?", "What would happen if AES did not shift the rows?"],
      opts: [
        ["Het viel uiteen in vier losse kolommen die je apart kunt kraken", "It would fall apart into four columns you can crack separately"],
        ["Het raster zou na elke ronde een byte kleiner worden", "The grid would get one byte smaller after every round"],
        ["De rondesleutel zou niet meer in het raster passen", "The round key would no longer fit into the grid"],
        ["Er zou niets veranderen, het mengen doet al alles", "Nothing would change, the mixing already does everything"]
      ],
      a: 0,
      why: ["Het schuiven verbindt de kolommen met elkaar.", "The shifting connects the columns with each other."]
    }
  ],
  kern: [
    ["AES won in 2000 een open wedstrijd en versleutelt blokken van 16 bytes in een raster van 4 bij 4.", "AES won an open contest in 2000 and encrypts blocks of 16 bytes in a grid of 4 by 4."],
    ["Elke ronde vervangt AES bytes, schuift rijen, mengt kolommen en doet de rondesleutel erbij.", "Each round AES replaces bytes, shifts rows, mixes columns and adds the round key."],
    ["Na meer dan twintig jaar is er geen aanval gevonden die veel sneller is dan alle sleutels proberen.", "After more than twenty years no attack has been found that is much faster than trying every key."]
  ]
});
