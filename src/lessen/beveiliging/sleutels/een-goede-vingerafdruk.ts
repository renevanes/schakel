import { les } from '../../les';

export default les({
  slug: "bev-een-goede-vingerafdruk",
  titel: ["Een goede vingerafdruk", "A good fingerprint"],
  doel: ["Ontdek wat een vingerafdruk (hash) sterk maakt, en waarom twee bestanden met dezelfde vingerafdruk een ramp zijn.", "Discover what makes a fingerprint (hash) strong, and why two files with the same fingerprint are a disaster."],
  leer: ["Een vingerafdruk is een kort getal dat uit een bestand wordt berekend. Een goede is niet terug te rekenen, verandert helemaal bij één letter verschil, en je kunt geen twee bestanden vinden met dezelfde. Dat laatste is moeilijker dan het lijkt: door de verjaardagsparadox vind je een botsing veel sneller dan je denkt. MD5 en SHA-1 zijn daarom afgeschreven; SHA-256 is de gewone keuze.", "A fingerprint is a short number calculated from a file. A good one cannot be worked back, changes completely with one letter of difference, and you cannot find two files with the same one. That last part is harder than it seems: because of the birthday paradox you find a collision much faster than you think. That is why MD5 and SHA-1 are retired; SHA-256 is the usual choice."],
  kaarten: [
    {
      kop: ["Drie eisen", "Three demands"],
      tekst: ["Een goede vingerafdruk moet drie dingen kunnen. Uit de vingerafdruk kun je het bestand niet terugrekenen. Bij een gegeven bestand kun je geen ander maken met dezelfde vingerafdruk. En je kunt ook niet zomaar twee bestanden vinden die dezelfde hebben.", "A good fingerprint must do three things. You cannot work the file back from the fingerprint. For a given file you cannot make another with the same fingerprint. And you also cannot just find two files that have the same one."],
      bouwer: ["De drie eisen heten: niet terug te rekenen (preimage resistance), geen tweede bestand bij een gegeven bestand (second preimage resistance) en geen botsingen (collision resistance). De laatste is het moeilijkst te halen.", "The three demands are called: cannot be worked back (preimage resistance), no second file for a given file (second preimage resistance) and no collisions (collision resistance). The last one is the hardest to achieve."],
      maker: ["Een hashfunctie met een uitkomst van n bits kost voor het terugrekenen ongeveer 2 tot de macht n pogingen, maar voor een botsing maar 2 tot de macht n/2. Daarom heeft SHA-256 een uitkomst van 256 bits: dan kost een botsing nog steeds 2 tot de macht 128 stappen.", "A hash function with an output of n bits costs about 2 to the power n attempts to work back, but only 2 to the power n/2 for a collision. That is why SHA-256 has an output of 256 bits: then a collision still costs 2 to the power 128 steps."]
    },
    {
      kop: ["Eén letter, alles anders", "One letter, everything different"],
      tekst: ["Verander één letter in een bestand van duizend pagina’s, en de vingerafdruk is totaal anders. Niet een beetje anders, maar zo anders dat je er niet aan kunt zien wat er veranderde. Net als bij het lawine-effect van een blokcijfer.", "Change one letter in a file of a thousand pages, and the fingerprint is totally different. Not a little different, but so different that you cannot tell what changed. Just like the avalanche effect of a block cipher."],
      bouwer: ["SHA-256 knipt het bestand in blokken van 512 bits en husselt ze één voor één in een toestand van 256 bits, in 64 rondes per blok. Elke ronde gebruikt optellen, ANDERS (XOR) en bits verschuiven. De toestand na het laatste blok is de vingerafdruk.", "SHA-256 cuts the file into blocks of 512 bits and mixes them one by one into a state of 256 bits, in 64 rounds per block. Each round uses adding, XOR and shifting bits. The state after the last block is the fingerprint."],
      maker: ["Die opbouw heet Merkle-Damgård. Hij heeft één eigenaardigheid: wie de vingerafdruk van een bericht kent, kan er een stukje achter plakken en de nieuwe vingerafdruk uitrekenen zonder het bericht te kennen. SHA-3 werkt anders, met een spons, en heeft daar geen last van.", "That design is called Merkle-Damgård. It has one quirk: whoever knows the fingerprint of a message can stick a piece behind it and work out the new fingerprint without knowing the message. SHA-3 works differently, with a sponge, and does not have that problem."]
    },
    {
      kop: ["De verjaardagsparadox", "The birthday paradox"],
      tekst: ["In een groep van 23 mensen is de kans groter dan de helft dat twee van hen op dezelfde dag jarig zijn. Dat voelt raar: er zijn 365 dagen. Maar je zoekt niet iemand die op jouw dag jarig is, je zoekt elk willekeurig paar, en met 23 mensen zijn er al 253 paren.", "In a group of 23 people the chance is more than half that two of them share a birthday. That feels odd: there are 365 days. But you are not looking for someone with your birthday, you are looking for any pair, and with 23 people there are already 253 pairs."],
      bouwer: ["Bij vingerafdrukken werkt het net zo. Een aanvaller maakt heel veel varianten van twee bestanden, bijvoorbeeld door spaties te veranderen, en zoekt een paar met dezelfde vingerafdruk. Daarvoor heeft hij maar de wortel van het aantal mogelijke vingerafdrukken nodig.", "With fingerprints it works the same way. An attacker makes lots of variants of two files, for example by changing spaces, and looks for a pair with the same fingerprint. For that he only needs the square root of the number of possible fingerprints."],
      maker: ["Met k mensen en N dagen is de kans op een gedeelde dag ongeveer 1 − e tot de macht −k²/2N. Die is een half bij k ≈ 1,18 × de wortel van N. Voor N = 365 geeft dat 23, voor een vingerafdruk van 128 bits ongeveer 2 tot de macht 64 pogingen.", "With k people and N days the chance of a shared day is about 1 − e to the power −k²/2N. That is a half at k ≈ 1.18 × the square root of N. For N = 365 that gives 23, for a fingerprint of 128 bits about 2 to the power 64 attempts."]
    },
    {
      kop: ["Gebroken vingerafdrukken", "Broken fingerprints"],
      tekst: ["MD5 was jarenlang de gewone vingerafdruk. In 2004 lieten onderzoekers zien hoe je in een paar uur twee bestanden maakt met dezelfde MD5. Later lukte het ook bij SHA-1. Daarom gebruikt alles nu SHA-256 of nieuwer.", "MD5 was the usual fingerprint for years. In 2004 researchers showed how to make two files with the same MD5 in a few hours. Later it worked for SHA-1 too. That is why everything now uses SHA-256 or newer."],
      bouwer: ["In 2012 gebruikte het spionageprogramma Flame een MD5-botsing om zich voor te doen als een update van Microsoft. In 2017 maakten Google en het CWI in Amsterdam twee verschillende pdf’s met dezelfde SHA-1.", "In 2012 the spying program Flame used an MD5 collision to pretend to be an update from Microsoft. In 2017 Google and the CWI in Amsterdam made two different PDFs with the same SHA-1."],
      maker: ["De SHA-1-botsing kostte ongeveer 2 tot de macht 63 berekeningen, honderdduizend keer minder dan het verjaardagsgetal van 2 tot de macht 80. Een vingerafdruk is gebroken zodra er een aanval is die sneller is dan zo’n botsing zoeken met de verjaardagsaanval.", "The SHA-1 collision cost about 2 to the power 63 calculations, a hundred thousand times fewer than the birthday number of 2 to the power 80. A fingerprint is broken as soon as there is an attack faster than looking for a collision with the birthday attack."]
    },
    {
      kop: ["Een voorbeeld: een download controleren", "An example: checking a download"],
      tekst: ["Op de website van een programma staat naast de download een lange rij cijfers en letters: de SHA-256 van het bestand. Je rekent na het downloaden zelf de vingerafdruk uit. Is hij gelijk, dan is het bestand onderweg niet veranderd.", "On the website of a program there is a long row of digits and letters next to the download: the SHA-256 of the file. After downloading you work out the fingerprint yourself. If it is the same, the file was not changed on the way."],
      bouwer: ["Let op: dat helpt alleen als de vingerafdruk zelf van een plek komt die je vertrouwt. Een aanvaller die de download kan vervangen, kan vaak ook de vingerafdruk op dezelfde pagina vervangen. Daarom komt er een handtekening bij.", "Mind you: that only helps if the fingerprint itself comes from a place you trust. An attacker who can replace the download can often also replace the fingerprint on the same page. That is why a signature is added."],
      maker: ["Een git-repository gebruikt vingerafdrukken voor elke versie van elk bestand, en een blok in een keten verwijst naar de vingerafdruk van het vorige. Verander één oud bestand, en alle vingerafdrukken daarna kloppen niet meer.", "A git repository uses fingerprints for every version of every file, and a block in a chain points to the fingerprint of the one before. Change one old file, and all fingerprints after it no longer match."]
    }
  ],
  proef: {
    w: "verjaardag",
    kop: ["Proefje: de verjaardagsparadox", "Try it: the birthday paradox"],
    tekst: ["Zet mensen in een kamer. De balk laat zien hoe groot de kans is dat er twee op dezelfde dag jarig zijn.", "Put people in a room. The bar shows how big the chance is that two of them share a birthday."],
    opdracht: ["Vind het kleinste aantal mensen waarbij de kans groter is dan de helft.", "Find the smallest number of people where the chance is more than half."]
  },
  vragen: [
    {
      q: ["Waarom vind je een botsing veel sneller dan je zou denken?", "Why do you find a collision much faster than you would think?"],
      opts: [
        ["Je zoekt elk paar, niet één vaste vingerafdruk", "You look for any pair, not one fixed fingerprint"],
        ["Vingerafdrukken worden steeds korter in de loop van de tijd", "Fingerprints get shorter over time"],
        ["Computers onthouden alle vingerafdrukken die ze ooit zagen", "Computers remember every fingerprint they ever saw"],
        ["De laatste letters van een bestand tellen niet mee", "The last letters of a file do not count"]
      ],
      a: 0,
      why: ["Met veel kandidaten zijn er enorm veel paren.", "With many candidates there are a huge number of pairs."]
    },
    {
      q: ["Welke vingerafdrukken zijn afgeschreven omdat er botsingen gevonden zijn?", "Which fingerprints are retired because collisions were found?"],
      opts: [
        ["MD5", "MD5"],
        ["SHA-1", "SHA-1"],
        ["SHA-256", "SHA-256"],
        ["SHA-3", "SHA-3"]
      ],
      a: [0, 1],
      why: ["Voor SHA-256 en SHA-3 is geen botsing bekend.", "No collision is known for SHA-256 and SHA-3."],
      kind: "multiple"
    },
    {
      q: ["Je downloadt een programma en de SHA-256 klopt. Wat weet je dan zeker?", "You download a program and the SHA-256 matches. What do you know for sure then?"],
      opts: [
        ["Het bestand is gelijk aan dat waar de vingerafdruk van is", "The file is the same as the one the fingerprint is from"],
        ["Het programma bevat geen enkel virus of andere fout", "The program contains no virus or other mistake at all"],
        ["De maker van het programma is te vertrouwen", "The maker of the program can be trusted"],
        ["Niemand anders heeft het programma ooit gedownload", "Nobody else has ever downloaded the program"]
      ],
      a: 0,
      why: ["Een vingerafdruk zegt alleen dat het bestand gelijk is, niet of het goed is.", "A fingerprint only says the file is the same, not whether it is good."]
    }
  ],
  kern: [
    ["Uit een goede vingerafdruk kun je het bestand niet terugrekenen, en je vindt er geen tweede bestand bij.", "From a good fingerprint you cannot work back the file, and you cannot find a second file for it."],
    ["Door de verjaardagsparadox vind je twee gelijke vingerafdrukken veel sneller dan je denkt.", "Because of the birthday paradox you find two equal fingerprints much sooner than you think."],
    ["MD5 en SHA-1 zijn gebroken; gebruik SHA-256 of SHA-3.", "MD5 and SHA-1 are broken; use SHA-256 or SHA-3."]
  ]
});
