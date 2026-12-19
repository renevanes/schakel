import { les } from '../../les';

export default les({
  slug: "bev-des-de-eerste-standaard",
  titel: ["DES: de eerste standaard", "DES: the first standard"],
  doel: ["Ontdek hoe DES een blok van 64 bits in 16 rondes husselt, en waarom je een ronde kunt terugdraaien zonder de husselstap om te keren.", "Discover how DES shuffles a block of 64 bits in 16 rounds, and why you can undo a round without reversing the shuffling step."],
  leer: ["DES uit 1977 was de eerste versleuteling die iedereen mocht gebruiken. Het knipt een blok van 64 bits in twee helften. Elke ronde gaat de rechterhelft door een husselstap met een rondesleutel, en die uitkomst gaat met ANDERS over de linkerhelft. Dan wisselen de helften. Terug werkt met dezelfde stappen in omgekeerde volgorde. Met een sleutel van 56 bits is DES nu te zwak.", "DES from 1977 was the first encryption anyone was allowed to use. It cuts a block of 64 bits into two halves. Every round the right half goes through a shuffling step with a round key, and that result is combined with the left half using XOR. Then the halves swap. Going back uses the same steps in reverse order. With a 56-bit key, DES is now too weak."],
  kaarten: [
    {
      kop: ["Eén standaard voor iedereen", "One standard for everyone"],
      tekst: ["In de jaren zeventig gingen banken en overheden computers verbinden. Iedereen bedacht zijn eigen geheimschrift, en niemand wist of dat goed was. In 1977 koos de Amerikaanse overheid één openbare versleuteling: DES, de Data Encryption Standard.", "In the 1970s banks and governments started connecting computers. Everyone invented their own cipher, and nobody knew if it was any good. In 1977 the American government chose one public encryption: DES, the Data Encryption Standard."],
      bouwer: ["DES kwam van IBM, dat het Lucifer noemde. De geheime dienst NSA keek mee en veranderde twee dingen: de vervangtabellen, en de sleutel werd korter, 56 bits in plaats van 128. Dat tweede maakte veel mensen wantrouwig.", "DES came from IBM, which called it Lucifer. The secret service NSA looked on and changed two things: the swap tables, and the key got shorter, 56 bits instead of 128. That second change made many people suspicious."],
      maker: ["Later bleek dat de nieuwe vervangtabellen DES juist beschermden tegen een aanval (differentiële cryptanalyse) die de rest van de wereld pas in 1990 ontdekte. De korte sleutel bleef wel een zwakte: daarover hadden de critici gelijk.", "Later it turned out that the new swap tables actually protected DES against an attack (differential cryptanalysis) the rest of the world only discovered in 1990. The short key did remain a weakness: about that the critics were right."]
    },
    {
      kop: ["Een blok in twee helften", "A block in two halves"],
      tekst: ["DES versleutelt niet letter voor letter, maar een blok van 64 bits tegelijk: acht letters. Het knipt het blok in een linker- en een rechterhelft van elk 32 bits. Dan volgen 16 rondes die steeds hetzelfde doen.", "DES does not encrypt letter by letter, but a block of 64 bits at once: eight letters. It cuts the block into a left and a right half of 32 bits each. Then come 16 rounds that do the same thing every time."],
      bouwer: ["Zo’n versleuteling die vaste blokken bits versleutelt, heet een blokcijfer. In elke ronde gaat de rechterhelft door een husselfunctie f met een rondesleutel. De uitkomst gaat met ANDERS (XOR) over de linkerhelft, en dan wisselen links en rechts van plek.", "An encryption that encrypts fixed blocks of bits is called a block cipher. In every round the right half goes through a shuffling function f with a round key. The result is combined with the left half using XOR, and then left and right swap places."],
      maker: ["In formules: L₁ = R₀ en R₁ = L₀ ⊕ f(R₀, k₁). Deze opbouw heet een Feistelnetwerk, naar Horst Feistel van IBM. Elke ronde krijgt een eigen rondesleutel van 48 bits, die DES uit de 56 bits van de sleutel kiest.", "In formulas: L₁ = R₀ and R₁ = L₀ ⊕ f(R₀, k₁). This design is called a Feistel network, after Horst Feistel of IBM. Every round gets its own round key of 48 bits, which DES picks from the 56 bits of the key."]
    },
    {
      kop: ["Terug zonder omkeren", "Back without reversing"],
      tekst: ["Het knappe aan deze opbouw: om terug te gaan hoef je de husselstap f niet om te keren. Je weet na een ronde nog wat de rechterhelft was, want die staat nu links. Stop hem weer door f, doe ANDERS, en je hebt de oude linkerhelft terug.", "The clever thing about this design: to go back you do not have to reverse the shuffling step f. After a round you still know what the right half was, because it now sits on the left. Put it through f again, do XOR, and you have the old left half back."],
      bouwer: ["Ontcijferen is dus dezelfde machine met de rondesleutels in omgekeerde volgorde: eerst k₁₆, dan k₁₅, tot k₁. Daardoor paste DES in één chip die zowel kon versleutelen als ontcijferen.", "So decrypting is the same machine with the round keys in reverse order: first k₁₆, then k₁₅, down to k₁. That is why DES fitted in one chip that could both encrypt and decrypt."],
      maker: ["R₀ = L₁ en L₀ = R₁ ⊕ f(L₁, k₁). Omdat ANDERS zichzelf opheft, valt f(R₀, k₁) precies weg. f mag daarom alles zijn, ook iets wat informatie weggooit, zoals een vervangtabel van 6 naar 4 bits.", "R₀ = L₁ and L₀ = R₁ ⊕ f(L₁, k₁). Because XOR cancels itself, f(R₀, k₁) drops out exactly. So f may be anything, even something that throws information away, like a swap table from 6 to 4 bits."]
    },
    {
      kop: ["De husselstap van binnen", "The shuffling step inside"],
      tekst: ["In de husselstap worden de 32 bits eerst uitgerekt tot 48, dan gaat de rondesleutel er met ANDERS overheen. Daarna gaan ze in groepjes van zes door acht vervangtabellen, die van elke zes bits er vier maken. Tot slot worden de bits door elkaar gezet.", "In the shuffling step the 32 bits are first stretched to 48, then the round key is combined with them using XOR. Then they go in groups of six through eight swap tables, which turn every six bits into four. Finally the bits are rearranged."],
      bouwer: ["Een vervangtabel (S-box) is gewoon een tabel: zes bits wijzen een vakje aan, en in dat vakje staat een getal van vier bits. Het is het enige deel van DES dat niet gewoon optellen of verschuiven is. Zonder die tabellen zou DES met een paar sommen op te lossen zijn.", "A swap table (S-box) is just a table: six bits point to a box, and in that box is a number of four bits. It is the only part of DES that is not just adding or moving. Without those tables DES could be solved with a few equations."],
      maker: ["De tabellen zijn zo gekozen dat elke uitgangsbit van alle ingangsbits afhangt, en dat een kleine verandering in de ingang de uitgang flink verandert. Een tabel die niet gewoon een som is, heet niet-lineair. In de volgende les zie je wat dat oplevert.", "The tables are chosen so that every output bit depends on all input bits, and a small change in the input changes the output a lot. A table that is not just a sum is called non-linear. In the next part you see what that gives."]
    },
    {
      kop: ["Te kort geworden", "Grown too short"],
      tekst: ["Een sleutel van 56 bits heeft ongeveer 72 biljard mogelijkheden. In 1977 kon niemand die allemaal proberen. In 1998 bouwde een groep voor 250 000 dollar een machine die alle sleutels in een paar dagen afliep: Deep Crack.", "A 56-bit key has about 72 quadrillion possibilities. In 1977 nobody could try them all. In 1998 a group built a machine for 250,000 dollars that ran through all the keys in a few days: Deep Crack."],
      bouwer: ["De oplossing was drievoudig DES (3DES): drie keer DES na elkaar met twee of drie verschillende sleutels. Dat werd jarenlang gebruikt bij betaalautomaten. In 2023 is ook 3DES officieel afgeschaft, omdat een blok van 64 bits te klein is voor de hoeveelheden van nu.", "The fix was triple DES (3DES): DES three times in a row with two or three different keys. That was used for years in payment terminals. In 2023 3DES was officially retired as well, because a block of 64 bits is too small for today’s amounts of data."],
      maker: ["Waarom drie keer en niet twee? Bij twee keer kun je van twee kanten tegelijk zoeken (meet-in-the-middle): versleutel van voren met alle sleutels, ontcijfer van achteren met alle sleutels, en zoek waar ze elkaar raken. Dan levert de tweede sleutel bijna niets op.", "Why three times and not two? With two you can search from both sides at once (meet-in-the-middle): encrypt from the front with every key, decrypt from the back with every key, and look where they meet. Then the second key adds almost nothing."]
    }
  ],
  proef: {
    w: "feistel",
    kop: ["Proefje: een mini-DES", "Try it: a mini DES"],
    tekst: ["Een blok van 8 bits gaat in twee rondes door een mini-DES, met sleutel 1 en dan sleutel 2. Draai het daarna terug. Kies zelf met welke rondesleutel je begint.", "A block of 8 bits goes through a mini DES in two rounds, with key 1 and then key 2. Then turn it back. Choose yourself which round key you start with."],
    opdracht: ["Krijg het oorspronkelijke blok weer terug.", "Get the original block back again."]
  },
  vragen: [
    {
      q: ["Waarom hoeft de husselstap f in DES niet om te keren te zijn?", "Why does the shuffling step f in DES not need to be reversible?"],
      opts: [
        ["Je weet de helft die door f ging nog, en ANDERS heft zichzelf op", "You still know the half that went through f, and XOR cancels itself"],
        ["Bij ontcijferen sla je de husselstap gewoon helemaal over", "When decrypting you simply skip the shuffling step entirely"],
        ["De ontvanger krijgt de uitkomst van f apart toegestuurd", "The receiver is sent the result of f separately"],
        ["f geeft bij elke ronde precies hetzelfde getal terug", "f returns exactly the same number in every round"]
      ],
      a: 0,
      why: ["Je rekent f opnieuw uit en haalt het met ANDERS weer weg.", "You work out f again and remove it with XOR."]
    },
    {
      q: ["Hoe ontcijfer je een bericht dat met DES versleuteld is?", "How do you decrypt a message encrypted with DES?"],
      opts: [
        ["Met dezelfde rondes, de rondesleutels in omgekeerde volgorde", "With the same rounds, the round keys in reverse order"],
        ["Met een aparte machine die alles achterstevoren doet", "With a separate machine that does everything backwards"],
        ["Door de sleutel van 56 bits van achter naar voren te lezen", "By reading the 56-bit key from back to front"],
        ["Door alle 72 biljard sleutels te proberen tot het past", "By trying all 72 quadrillion keys until it fits"]
      ],
      a: 0,
      why: ["Eerst de laatste rondesleutel, als laatste de eerste.", "First the last round key, the first one last."]
    },
    {
      q: ["Waarom is DES nu niet meer veilig?", "Why is DES no longer safe now?"],
      opts: [
        ["Alle sleutels van 56 bits zijn in een paar dagen te proberen", "All 56-bit keys can be tried in a few days"],
        ["De vervangtabellen zijn ooit op internet gezet", "The swap tables were once put on the internet"],
        ["DES kan alleen letters versleutelen en geen getallen", "DES can only encrypt letters and not numbers"],
        ["Iemand heeft bewezen dat DES geen rondes heeft", "Someone proved that DES has no rounds at all"]
      ],
      a: 0,
      why: ["Deep Crack deed het in 1998 al; nu gaat het veel sneller.", "Deep Crack did it in 1998 already; now it is much faster."]
    }
  ],
  kern: [
    ["DES versleutelt een blok van 64 bits in 16 rondes, telkens met een linker- en een rechterhelft.", "DES encrypts a block of 64 bits in 16 rounds, each time with a left and a right half."],
    ["Een Feistelronde draai je terug met dezelfde husselstap, alleen met de sleutels in omgekeerde volgorde.", "You turn a Feistel round back with the same mixing step, only with the keys in reverse order."],
    ["Met 56 bits werd de sleutel te kort: in 1998 probeerde een machine alle sleutels in een paar dagen.", "With 56 bits the key became too short: in 1998 a machine tried every key in a few days."]
  ]
});
