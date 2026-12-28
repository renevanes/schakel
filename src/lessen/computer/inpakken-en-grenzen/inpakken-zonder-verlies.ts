import { les } from '../../les.ts';

export default les({
  slug: "idee-inpakken-zonder-verlies",
  titel: ["Inpakken zonder verlies", "Packing without loss"],
  doel: ["Ontdek hoe een computer een bestand kleiner maakt zonder dat er iets verloren gaat.", "Discover how a computer makes a file smaller without anything getting lost."],
  leer: ["Inpakken (compressie) zoekt herhaling en schrijft die korter op; uitpakken geeft precies het origineel terug.", "Packing (compression) looks for repetition and writes it down more briefly; unpacking gives back exactly the original."],
  kaarten: [
    {
      kop: ["Herhaling korter opschrijven", "Writing repetition more briefly"],
      tekst: ["Een rij als wit wit wit wit wit zwart zwart kun je ook opschrijven als 5 wit, 2 zwart. Dat is korter, en je kunt de rij er precies uit terugmaken. Bestanden kleiner maken heet inpakken (compressie). Bij een tekening met grote egale vlakken scheelt dat enorm: een witte lucht wordt één kort briefje. Bij wit zwart wit zwart helpt het juist niet: dan schrijf je steeds 1 wit, 1 zwart, en wordt het langer. Welke truc werkt, hangt dus af van wat je inpakt.", "A row like white white white white white black black can also be written as 5 white, 2 black. That is shorter, and you can rebuild the row from it exactly. Making files smaller is called packing (compression). For a drawing with large plain areas that saves a great deal: a white sky becomes one short note. For white black white black it does not help: then you keep writing 1 white, 1 black, and it gets longer. So which trick works depends on what you pack."],
      bouwer: ["Dit heet run-length encoding: je slaat elke reeks gelijke waarden op als aantal plus waarde. Het werkt goed voor plaatjes met grote egale vlakken.", "This is called run-length encoding: you store every run of equal values as a count plus a value. It works well for pictures with large flat areas."],
      maker: ["RLE zit nog in faxen en in BMP- en TIFF-varianten. Bij data zonder herhaling maakt het de boel juist groter, daarom gebruiken echte formaten meerdere technieken na elkaar.", "RLE still lives in fax machines and in BMP and TIFF variants. For data without repetition it actually makes things bigger, which is why real formats use several techniques in sequence."]
    },
    {
      kop: ["Veelvoorkomend kort, zeldzaam lang", "Common short, rare long"],
      tekst: ["Een tweede truc: geef wat vaak voorkomt een korte code en wat zelden voorkomt een lange. In het Nederlands is de e veel vaker dan de q. Met een korte code voor de e wordt de hele tekst korter. Morse werkt ook zo: de e is één puntje. De computer telt daarom eerst hoe vaak elke letter voorkomt. Hij let er wel op dat geen enkele korte code het begin van een langere is, anders weet je bij het uitpakken niet waar een letter ophoudt.", "A second trick: give what is common a short code and what is rare a long one. In English the e is much more common than the q. With a short code for e the whole text gets shorter. Morse works like this too: e is a single dot. So the computer first counts how often each letter occurs. It does make sure that no short code is the start of a longer one, or you would not know where a letter ends when unpacking."],
      bouwer: ["Een code waarin vaak voorkomende tekens kortere codes krijgen heet een Huffman-code. Geen code is het begin van een andere, zodat je zonder scheidingstekens kunt uitpakken.", "A code in which common characters get shorter codes is called a Huffman code. No code is the start of another, so you can unpack without separators."],
      maker: ["Shannon bewees in 1948 dat je gemiddeld niet onder de entropie H = −Σ p·log₂ p bits per teken kunt komen. Huffman (1952) komt daar binnen 1 bit per teken bij; aritmetische codering nog dichter.", "Shannon proved in 1948 that on average you cannot go below the entropy H = −Σ p·log₂ p bits per character. Huffman (1952) gets within 1 bit per character of it; arithmetic coding even closer."]
    },
    {
      kop: ["Zonder en met verlies", "Without and with loss"],
      tekst: ["Een zip-bestand pakt in zonder verlies: uitpakken geeft precies elk bit terug. Een foto of liedje wordt vaak ingepakt met verlies: details die je toch niet ziet of hoort worden weggegooid. Een programma of tekst mag nooit met verlies, want dan klopt hij niet meer. Eén fout teken en een programma start niet meer op. Bij een foto valt een iets andere tint niemand op, en wordt het bestand vaak tien keer zo klein.", "A zip file packs without loss: unpacking gives back every bit exactly. A photo or song is often packed with loss: details you would not see or hear anyway are thrown away. A program or text must never be packed with loss, because then it is no longer right. One wrong character and a program no longer starts. In a photo nobody notices a slightly different shade, and the file often becomes ten times as small."],
      bouwer: ["Zip en PNG zijn lossless: zonder verlies. JPEG en MP3 zijn lossy: ze gooien details weg die je zintuigen nauwelijks merken.", "Zip and PNG are lossless. JPEG and MP3 are lossy: they throw away details your senses hardly notice."],
      maker: ["Zip en PNG gebruiken DEFLATE: eerst LZ77 (herhaalde stukken vervangen door een verwijzing terug), dan Huffman. JPEG zet blokjes van 8 × 8 pixels om in frequenties en rondt de hoge frequenties grof af.", "Zip and PNG use DEFLATE: first LZ77 (replacing repeated pieces with a reference back), then Huffman. JPEG transforms 8 × 8 pixel blocks into frequencies and rounds the high frequencies coarsely."]
    },
    {
      kop: ["Wat niet in te pakken is", "What cannot be packed"],
      tekst: ["Een rij zonder herhaling, zoals een goed versleuteld bestand, kun je niet kleiner maken. Er is dan niets om korter op te schrijven. Daarom wordt een bestand eerst ingepakt en daarna pas versleuteld. Doe je het andersom, dan win je niets. Hetzelfde zie je als je een zip nog eens zipt: hij wordt niet kleiner, soms zelfs een paar bytes groter. Alle herhaling was er de eerste keer al uitgehaald.", "A row without repetition, like a well encrypted file, cannot be made smaller. There is nothing to write down more briefly. That is why a file is packed first and only then encrypted. If you do it the other way round, you gain nothing. You see the same if you zip a zip again: it does not get smaller, sometimes even a few bytes bigger. All the repetition had already been taken out the first time."],
      bouwer: ["Versleutelde gegevens hebben geen voorspelbaar patroon. Daarom pak je in vóór je versleutelt. Hoe voorspelbaar gegevens zijn heet de entropie. Die geeft een ondergrens: korter dan dat krijgt geen enkel inpakprogramma het zonder verlies.", "Encrypted data has no predictable pattern. That is why you compress before you encrypt. How predictable data is, is called its entropy. That gives a lower bound: no lossless compression program can get it shorter than that."],
      maker: ["Geen enkel verliesloos algoritme kan elke invoer kleiner maken: er zijn 2ⁿ bestanden van n bits maar minder kortere (duivenhokprincipe). Een goed versleuteld bestand heeft entropie dicht bij 8 bits per byte.", "No lossless algorithm can make every input smaller: there are 2ⁿ files of n bits but fewer shorter ones (pigeonhole principle). A well encrypted file has entropy close to 8 bits per byte."]
    },
    {
      kop: ["Reken het na: een tekst inpakken", "Work it out: packing a text"],
      tekst: ["Het woord AAAABBC heeft 7 letters. Gewoon opgeschreven met 2 bits per letter is dat 14 bits. Geef de A, die het vaakst voorkomt, de korte code 0, de B de code 10 en de C de code 11. Dan is het 4 × 1 + 2 × 2 + 1 × 2 = 10 bits. Bijna een derde korter, en je kunt het precies terugmaken. Het lijstje met codes moet je wel meesturen, dus bij een heel korte tekst win je niets.", "The word AAAABBC has 7 letters. Written normally with 2 bits per letter it is 14 bits. Give A, which appears most often, the short code 0, B the code 10 and C the code 11. Then it is 4 × 1 + 2 × 2 + 1 × 2 = 10 bits. Almost a third shorter, and you can rebuild it exactly. You do have to send the list of codes along, so with a very short text you gain nothing."],
      bouwer: ["Geen enkele code begint zoals een andere. Daarom weet je bij het lezen altijd waar een letter eindigt, ook zonder spaties.", "No code starts the same way as another. That is why when reading you always know where a letter ends, even without spaces."],
      maker: ["Dit zijn Huffman-codes (1952): de twee zeldzaamste tekens worden steeds samengevoegd tot een boom. Geen enkele code is het begin van een andere (prefixvrij), dus je hebt geen scheidingstekens nodig. De ondergrens is hier 7 × 1,38 ≈ 9,7 bits.", "These are Huffman codes (1952): the two rarest characters are repeatedly merged into a tree. No code is the start of another (prefix-free), so you need no separators. The lower bound here is 7 × 1.38 ≈ 9.7 bits."]
    },
    {
      kop: ["Terugwijzen naar wat er al stond", "Pointing back to what was already there"],
      tekst: ["Een derde truc zie je in de zin: de kat zag de kat. Het tweede de kat hoef je niet op te schrijven. Je zegt alleen: ga terug naar waar het al stond en neem het over. Bij een lange tekst of een programma komen woorden en stukjes steeds terug, dus dat scheelt veel. Een zip-bestand gebruikt deze truc en daarna de korte codes voor wat vaak voorkomt.", "A third trick shows in the sentence: the cat saw the cat. You do not need to write the second the cat. You only say: go back to where it already stood and copy it. In a long text or a program, words and pieces keep coming back, so that saves a lot. A zip file uses this trick and then the short codes for what is common."],
      bouwer: ["De inpakker houdt een venster bij met de laatste stukken tekst. Bij elk nieuw stuk zoekt hij of het al eerder in dat venster stond. Staat het er, dan schrijft hij een verwijzing: hoe ver terug en hoe lang. Staat het er niet, dan schrijft hij de letter zelf. Uitpakken is makkelijk en snel: volg de verwijzingen en kopieer. Daarom gaat uitpakken veel sneller dan inpakken.", "The packer keeps a window with the last pieces of text. For each new piece it checks whether it appeared earlier in that window. If so, it writes a reference: how far back and how long. If not, it writes the letter itself. Unpacking is easy and fast: follow the references and copy. That is why unpacking is much faster than packing."],
      maker: ["LZ77 (Lempel en Ziv, 1977) codeert herhalingen als paren (afstand, lengte) binnen een schuivend venster. Inpakken vraagt zoeken naar de langste overeenkomst, meestal met een hashtabel; uitpakken is alleen kopiëren, dus asymmetrisch snel.", "LZ77 (Lempel and Ziv, 1977) encodes repeats as (distance, length) pairs within a sliding window. Packing requires searching for the longest match, usually with a hash table; unpacking is just copying, so it is asymmetrically fast."]
    }
  ],
  proef: {
    w: "inpakken",
    kop: ["Proefje: maak het in te pakken", "Try it: make it packable"],
    tekst: ["Tik op de puntjes om ze wit of zwart te maken. Onder de rij zie je hoe hij ingepakt wordt.", "Tap the dots to make them white or black. Below the row you see how it gets packed."],
    opdracht: ["Maak een rij met zwart erin die in drie stukjes of minder past.", "Make a row with black in it that fits in three pieces or fewer."]
  },
  vragen: [
    {
      q: ["Wat zoekt inpakken in een bestand?", "What does packing look for in a file?"],
      opts: [
        ["Herhaling die je korter kunt opschrijven", "Repetition you can write down more briefly"],
        ["Fouten die je zonder schade kunt weghalen", "Mistakes you can remove without harm"],
        ["Plaatjes die je kunt weggooien omdat ze te groot zijn", "Pictures you can throw away because they are too big"],
        ["Geheime woorden die niemand mag lezen", "Secret words that nobody may read"]
      ],
      a: 0,
      why: ["Wat vaak terugkomt, kun je korter noteren.", "What comes back often, you can write down more briefly."]
    },
    {
      q: ["Waarom pak je een programma nooit in met verlies?", "Why do you never pack a program with loss?"],
      opts: [
        ["Dan klopt hij na uitpakken niet meer", "Then it is no longer right after unpacking"],
        ["Dan wordt hij groter", "Then it gets bigger"],
        ["Dan kan hij niet op internet", "Then it cannot go on the internet"],
        ["Dan wordt hij trager", "Then it gets slower"]
      ],
      a: 0,
      why: ["Eén verkeerd bit kan een programma al laten vastlopen.", "One wrong bit can already make a program crash."]
    },
    {
      q: ["Waarom wordt een bestand eerst ingepakt en daarna versleuteld?", "Why is a file packed first and then encrypted?"],
      opts: [
        ["Na versleutelen zit er geen herhaling meer in", "After encryption there is no repetition left"],
        ["Versleutelen werkt alleen op kleine bestanden", "Encryption only works on small files"],
        ["Andersom is verboden", "The other way round is forbidden"],
        ["Inpakken maakt het geheim", "Packing makes it secret"]
      ],
      a: 0,
      why: ["Een goed versleuteld bestand ziet eruit als toeval, en toeval kun je niet inpakken.", "A well encrypted file looks like chance, and chance cannot be packed."]
    }
  ],
  kern: [
    ["Inpakken zoekt herhaling en schrijft die korter op.", "Packing looks for repetition and writes it down more briefly."],
    ["Zonder verlies geeft uitpakken precies elk bit terug; programma’s en tekst moeten zo.", "Without loss, unpacking gives back every bit exactly; programs and text need this."],
    ["Toeval en versleutelde bestanden kun je niet inpakken.", "Chance and encrypted files cannot be packed."]
  ]
});
