import { les } from '../../les.ts';

export default les({
  slug: "net-sleutelpaar",
  titel: ["Een open en een geheime sleutel", "An open and a secret key"],
  doel: ["Ontdek hoe twee mensen die elkaar nooit zagen toch een geheim kunnen delen.", "Discover how two people who never met can still share a secret."],
  leer: ["Met een sleutelpaar sluit iedereen af met de open sleutel, maar alleen de eigenaar opent met de geheime.", "With a key pair anyone locks with the open key, but only the owner opens with the secret one."],
  kaarten: [
    {
      kop: ["Het probleem van de sleutel", "The problem with the key"],
      tekst: ["Bij letters verschuiven heeft de ontvanger dezelfde sleutel nodig als jij. Maar hoe geef je die sleutel door aan een website aan de andere kant van de wereld, zonder dat iemand meekijkt? Stuur je hem gewoon mee, dan leest een ander hem ook. Eeuwenlang was het antwoord: een koffer en een betrouwbare koerier. Voor miljarden websites kan dat natuurlijk niet. In de jaren zeventig vond men er iets op dat eerst onmogelijk leek.", "When you shift letters, the receiver needs the same key as you. But how do you pass that key to a website on the other side of the world without anyone watching? If you simply send it along, someone else can read it too. For centuries the answer was: a suitcase and a reliable courier. For billions of websites that is of course impossible. In the 1970s people found a solution that at first seemed impossible."],
      bouwer: ["Een sleutel die bij afsluiten en openen hetzelfde is, heet symmetrisch. Willen duizend mensen allemaal veilig met elkaar praten, dan heb je zo bijna een half miljoen verschillende sleutels nodig.", "A key that is the same for locking and opening is called symmetric. If a thousand people all want to talk safely with each other, you then need almost half a million different keys."],
      maker: ["Lang werden sleutels persoonlijk of met een koerier rondgebracht, zelfs tussen regeringen. In 1976 lieten Whitfield Diffie en Martin Hellman zien dat twee mensen een sleutel kunnen afspreken terwijl iedereen meeleest. Dat was het begin van de open sleutel.", "For a long time keys were delivered in person or by courier, even between governments. In 1976 Whitfield Diffie and Martin Hellman showed that two people can agree a key while everyone reads along. That was the start of the public key."]
    },
    {
      kop: ["Een open hangslot", "An open padlock"],
      tekst: ["Stel je voor dat de website open hangsloten uitdeelt aan iedereen. Jij doet je bericht in een kistje en klikt zo’n slot dicht. Dichtklikken kan iedereen, maar open krijgen kan alleen de website: die heeft als enige het sleuteltje. Het hangslot heet de open sleutel (publieke sleutel), het sleuteltje de geheime sleutel (privésleutel). Het kan ook andersom: wat de eigenaar met zijn geheime sleutel maakt, kan iedereen met de open sleutel controleren. Dat heet een digitale handtekening.", "Imagine the website hands out open padlocks to everyone. You put your message in a box and snap a lock shut. Anyone can snap it shut, but only the website can open it: it alone has the little key. The padlock is called the open key (public key), the little key the secret key (private key). It also works the other way round: what the owner makes with the secret key, anyone can check with the open key. That is called a digital signature."],
      bouwer: ["Dit heet asymmetrische versleuteling: afsluiten en openen gebruiken een andere sleutel. De open sleutel mag iedereen hebben. De geheime sleutel verlaat nooit het apparaat van de eigenaar.", "This is called asymmetric encryption: locking and opening use a different key. Anyone may have the public key. The private key never leaves the owner’s device."],
      maker: ["Het werkt ook andersom: wat de eigenaar met zijn geheime sleutel bewerkt, kan iedereen met de open sleutel controleren. Zo maak je een digitale handtekening. Alleen de eigenaar kan hem zetten, iedereen kan hem nakijken.", "It also works the other way round: what the owner processes with the private key, anyone can check with the public key. That is how you make a digital signature. Only the owner can make it, anyone can check it."]
    },
    {
      kop: ["Rekenen in plaats van ijzer", "Calculating instead of iron"],
      tekst: ["In een computer zijn beide sleutels getallen. Met de open sleutel vermenigvuldig je je bericht een paar keer met zichzelf en houd je alleen de rest na delen over. Terugrekenen kan alleen met de geheime sleutel. Echte sleutels zijn honderden cijfers lang, dus raden is onmogelijk. Het is als een brievenbus: iedereen kan er iets in gooien, maar alleen wie de sleutel heeft, haalt het eruit.", "Inside a computer both keys are numbers. With the open key you multiply your message by itself a few times and keep only the remainder after dividing. Working back is only possible with the secret key. Real keys are hundreds of digits long, so guessing is impossible. It is like a letter box: anyone can drop something in, but only the person with the key can take it out."],
      bouwer: ["Dit rekenen heet RSA, naar de uitvinders Rivest, Shamir en Adleman (1977). In de open sleutel zit een groot getal dat het product is van twee geheime priemgetallen. Wie die twee priemgetallen kent, kan terugrekenen.", "This calculation is called RSA, after its inventors Rivest, Shamir and Adleman (1977). The public key contains a large number that is the product of two secret prime numbers. Whoever knows those two prime numbers can calculate back."],
      maker: ["Twee priemgetallen vermenigvuldigen is makkelijk, maar een getal van 600 cijfers weer in die twee splitsen kost alle computers samen miljoenen jaren. Tegenwoordig gebruikt men vaak een andere soort wiskunde, met punten op een kromme lijn: even sterk, met sleutels die tien keer korter zijn.", "Multiplying two prime numbers is easy, but splitting a 600-digit number back into those two would take all computers together millions of years. Nowadays a different kind of mathematics is often used, with points on a curved line: just as strong, with keys ten times shorter."]
    },
    {
      kop: ["Elke dag gebruikt", "Used every day"],
      tekst: ["Zo begint bijna elk veilig gesprek op internet. Met het sleutelpaar spreken jouw telefoon en de website eerst een nieuwe, gewone sleutel af. Daarna versleutelen ze de rest snel met die gewone sleutel. Het sleutelpaar is dus alleen het begin. Waarom niet alles met het sleutelpaar? Dat rekent zo’n duizend keer langzamer, en dan zou elke foto even op zich laten wachten.", "Almost every safe conversation on the internet starts like this. With the key pair your phone and the website first agree a new, ordinary key. After that they quickly encrypt the rest with that ordinary key. So the key pair is only the start. Why not do everything with the key pair? It is about a thousand times slower, and then every photo would keep you waiting."],
      bouwer: ["Rekenen met een sleutelpaar is honderden tot duizenden keren trager dan met een gewone sleutel. Daarom gebruik je het alleen om een gewone sleutel af te spreken. Die gewone sleutel heet de sessiesleutel: hij geldt alleen voor dit ene gesprek.", "Calculating with a key pair is hundreds to thousands of times slower than with an ordinary key. That is why you only use it to agree an ordinary key. That ordinary key is called the session key: it only holds for this one conversation."],
      maker: ["Bij elk gesprek wordt een nieuwe sessiesleutel afgesproken en daarna weggegooid. Steelt iemand later de geheime sleutel van de website, dan kan hij opgenomen gesprekken van vroeger toch niet lezen.", "For every conversation a new session key is agreed and then thrown away. If someone later steals the website’s private key, he still cannot read recorded conversations from before."]
    },
    {
      kop: ["Een voorbeeld: rekenen met 3, 7 en 33", "An example: calculating with 3, 7 and 33"],
      tekst: ["Je versleutelt het getal 4 met open sleutel 3 en het getal 33. Reken 4 × 4 × 4 = 64, en 64 gedeeld door 33 laat 31 over. Je stuurt 31. De eigenaar rekent met zijn geheime sleutel 7: zeven keer 31 met zichzelf, weer de rest na delen door 33, en krijgt 4 terug. Met zulke kleine getallen kraakt iedereen het zo. Het laat alleen zien dat het echt klopt: heen met de ene sleutel, terug met de andere.", "You encrypt the number 4 with public key 3 and the number 33. Work out 4 × 4 × 4 = 64, and 64 divided by 33 leaves 31. You send 31. The owner calculates with the private key 7: 31 multiplied by itself seven times, again the remainder after dividing by 33, and gets 4 back. With numbers this small anyone can crack it. It only shows that it really works: out with one key, back with the other."],
      bouwer: ["Dit is RSA met hele kleine getallen. 33 is 3 keer 11. Wie weet dat 33 uit 3 en 11 bestaat, kan de geheime sleutel 7 uitrekenen. Met zulke kleine getallen is dat makkelijk, met getallen van honderden cijfers niet.", "This is RSA with very small numbers. 33 is 3 times 11. Whoever knows that 33 is made of 3 and 11 can work out the private key 7. With such small numbers that is easy, with numbers of hundreds of digits it is not."],
      maker: ["De geheime sleutel volgt uit (3 − 1) × (11 − 1) = 20: zoek een getal dat keer 3, gedeeld door 20, rest 1 geeft. Dat is 7, want 21 gedeeld door 20 laat 1 over. Zonder de twee priemgetallen weet je die 20 niet, en vind je de 7 dus ook niet.", "The private key follows from (3 − 1) × (11 − 1) = 20: look for a number that times 3, divided by 20, leaves remainder 1. That is 7, because 21 divided by 20 leaves 1. Without the two prime numbers you do not know that 20, so you cannot find the 7 either."]
    },
    {
      kop: ["Andersom: een handtekening", "The other way round: a signature"],
      tekst: ["Een sleutelpaar kan ook andersom. Met je geheime sleutel reken je iets uit over een bericht. Iedereen kan dat met jouw open sleutel nakijken, maar alleen jij kon het maken. Dat heet een digitale handtekening. Zo weet je telefoon dat een update echt van de maker komt, en weet de bank dat de opdracht echt van jouw pas komt. Wie ook maar één letter verandert, maakt de handtekening ongeldig.", "A key pair can also work the other way round. With your secret key you calculate something about a message. Anyone can check that with your open key, but only you could make it. That is called a digital signature. That way your phone knows an update really comes from the maker, and the bank knows the order really comes from your card. Changing even one letter makes the signature invalid."],
      bouwer: ["Een handtekening wordt niet over het hele bericht gezet, maar over de vingerafdruk ervan. Dat is korter en net zo goed: verander je iets, dan verandert de vingerafdruk. De maker rekent met zijn geheime sleutel aan die vingerafdruk. Jij rekent met zijn open sleutel terug en vergelijkt met de vingerafdruk die je zelf uitrekent. Klopt het, dan is het bericht van hem én onveranderd.", "A signature is not put over the whole message, but over its fingerprint. That is shorter and just as good: change anything, and the fingerprint changes. The maker calculates with the secret key on that fingerprint. You calculate back with the open key and compare it with the fingerprint you calculate yourself. If it matches, the message is from that maker and unchanged."],
      maker: ["Een digitale handtekening berekent s = Sign(sk, H(m)); verificatie controleert Verify(pk, H(m), s). Bij RSA is dat ruwweg s = H(m)^d mod n en controle s^e mod n = H(m), met opvulling (PSS) tegen structuuraanvallen. Moderne systemen gebruiken vaak Ed25519 of ECDSA. Handtekeningen leveren integriteit en herkomst, en ook onweerlegbaarheid: de ondertekenaar kan later niet ontkennen.", "A digital signature computes s = Sign(sk, H(m)); verification checks Verify(pk, H(m), s). With RSA that is roughly s = H(m)^d mod n and the check s^e mod n = H(m), with padding (PSS) against structural attacks. Modern systems often use Ed25519 or ECDSA. Signatures give integrity and origin, and also non-repudiation: the signer cannot deny it later."]
    },
    {
      kop: ["Waarom terugrekenen zo moeilijk is", "Why calculating back is so hard"],
      tekst: ["In het voorbeeld met 33 zie je meteen dat 33 = 3 × 11, en dan kun je de geheime sleutel terugvinden. Bij echte sleutels is dat getal geen 33, maar een getal van ruim 600 cijfers, gemaakt door twee grote priemgetallen te vermenigvuldigen. Vermenigvuldigen gaat in een flits. Maar uit dat lange getal de twee priemgetallen terugvinden, lukt geen enkele computer ter wereld.", "In the example with 33 you see straight away that 33 = 3 × 11, and then you can find the secret key. With real keys that number is not 33, but a number of more than 600 digits, made by multiplying two large prime numbers. Multiplying takes a flash. But finding the two prime numbers back from that long number is something no computer in the world can do."],
      bouwer: ["Een priemgetal is alleen te delen door 1 en zichzelf. Twee priemgetallen van elk ruim 300 cijfers vermenigvuldigen kost een computer minder dan een duizendste seconde. Andersom moet je zoeken naar de delers, en zelfs met de slimste methode kost dat bij zo’n getal meer tijd dan het heelal oud is. Het record voor zo’n getal opdelen ligt rond de 250 cijfers, met duizenden computers jarenlang aan het werk.", "A prime number can only be divided by 1 and itself. Multiplying two primes of over 300 digits each takes a computer less than a thousandth of a second. The other way round you have to search for the divisors, and even with the smartest method that takes longer than the age of the universe for such a number. The record for splitting such a number is around 250 digits, with thousands of computers working for years."],
      maker: ["Een RSA-modulus van 2048 bits heeft 617 decimale cijfers. De beste bekende methode, de getallenlichamenzeef (GNFS), heeft een subexponentiële looptijd; het record is RSA-250 (829 bits), in 2020 gefactoriseerd met ongeveer 2700 kernjaren rekentijd. Voor 2048 bits schat men dat dit klassiek ver buiten bereik blijft; het algoritme van Shor op een grote quantumcomputer zou het wel breken.", "An RSA modulus of 2048 bits has 617 decimal digits. The best known method, the general number field sieve (GNFS), has a subexponential running time; the record is RSA-250 (829 bits), factored in 2020 with about 2700 core-years of computing time. For 2048 bits it is estimated to stay far out of reach classically; Shor’s algorithm on a large quantum computer would break it."]
    }
  ],
  proef: {
    w: "sleutelpaar",
    kop: ["Proefje: sluit af en open", "Try it: lock and open"],
    tekst: ["Kies een geheim getal. De open sleutel is 3: je rekent het getal keer zichzelf keer zichzelf en houdt de rest na delen door 33. Welke geheime sleutel krijgt het weer open?", "Choose a secret number. The open key is 3: you multiply the number by itself twice and keep the remainder after dividing by 33. Which secret key gets it open again?"],
    opdracht: ["Vind de geheime sleutel die je getal terugrekent.", "Find the secret key that works your number back."]
  },
  vragen: [
    {
      q: ["Wat kan iedereen met de open sleutel van een website?", "What can anyone do with a website’s open key?"],
      opts: [
        ["Een bericht voor die website afsluiten", "Lock a message for that website"],
        ["Berichten aan die website lezen", "Read messages to that website"],
        ["De geheime sleutel uitrekenen", "Work out the secret key"],
        ["Inloggen als de website", "Log in as the website"]
      ],
      a: 0,
      why: ["Dichtklikken kan iedereen, openen alleen wie de geheime sleutel heeft.", "Anyone can snap it shut; only the owner of the secret key can open it."]
    },
    {
      q: ["Waarom is een sleutelpaar handig op internet?", "Why is a key pair useful on the internet?"],
      opts: [
        ["Je hoeft vooraf geen geheime sleutel door te geven", "You do not need to pass on a secret key beforehand"],
        ["Het maakt je internet sneller", "It makes your internet faster"],
        ["Je hoeft geen wachtwoord meer te kiezen", "You no longer need to choose a password"],
        ["Berichten worden er korter van", "Messages get shorter"]
      ],
      a: 0,
      why: ["De open sleutel mag iedereen zien; de geheime gaat nooit over internet.", "Anyone may see the open key; the secret one never travels over the internet."]
    },
    {
      q: ["Na het begin met het sleutelpaar versleutelen telefoon en website verder met een gewone sleutel. Waarom?", "After starting with the key pair, phone and website carry on with an ordinary key. Why?"],
      opts: [
        ["Een gewone sleutel rekent veel sneller", "An ordinary key calculates much faster"],
        ["Het sleutelpaar is na één bericht op", "The key pair runs out after one message"],
        ["Een gewone sleutel is moeilijker te kraken", "An ordinary key is harder to crack"],
        ["Zo kan de router meelezen", "So the router can read along"]
      ],
      a: 0,
      why: ["Rekenen met een sleutelpaar kost veel werk; een gewone sleutel is snel.", "Calculating with a key pair takes a lot of work; an ordinary key is fast."]
    }
  ],
  kern: [
    ["Met de open sleutel kan iedereen een bericht afsluiten; alleen de geheime sleutel opent het.", "Anyone can lock a message with the open key; only the secret key opens it."],
    ["Zo hoef je vooraf geen geheime sleutel door te geven aan een website ver weg.", "So you do not have to pass a secret key to a faraway website beforehand."],
    ["Na het begin met het sleutelpaar gaat de rest snel versleuteld met een gewone sleutel.", "After starting with the key pair, the rest goes quickly, encrypted with an ordinary key."]
  ]
});
