import { les } from '../../les.ts';

export default les({
  slug: "bev-rsa-een-sleutelpaar-maken",
  titel: ["RSA: een sleutelpaar maken", "RSA: making a key pair"],
  doel: ["Maak zelf een klein RSA-sleutelpaar, versleutel een getal en zie hoe de geheime sleutel het terugrekent.", "Make a small RSA key pair yourself, encrypt a number and see how the secret key works it back."],
  leer: ["RSA kies je met twee priemgetallen p en q. Hun product n is openbaar, de priemgetallen zelf niet. Met een openbare macht e versleutelt iedereen; met de geheime macht d, die je alleen kunt uitrekenen als je p en q kent, reken je terug. Met dezelfde wiskunde zet je ook een handtekening. In het echt komt er altijd opvulling (padding) bij, want kale RSA is onveilig.", "You make RSA with two primes p and q. Their product n is public, the primes themselves are not. With a public power e everyone encrypts; with the secret power d, which you can only work out if you know p and q, you work back. With the same maths you also make a signature. In real life padding is always added, because bare RSA is unsafe."],
  kaarten: [
    {
      kop: ["Drie mannen en een geheim", "Three men and a secret"],
      tekst: ["In 1977 bedachten Ron Rivest, Adi Shamir en Leonard Adleman een manier om te versleutelen met een sleutel die iedereen mag weten. Hun voorletters werden de naam: RSA. Het werd de eerste openbare-sleutelversleuteling die in de hele wereld gebruikt werd. Pas in 1997 bleek dat Britse geheime diensten het al in 1973 hadden gevonden, maar dat niemand erover mocht praten.", "In 1977 Ron Rivest, Adi Shamir and Leonard Adleman came up with a way to encrypt with a key everyone may know. Their initials became the name: RSA. It became the first public-key encryption used all over the world. Only in 1997 did it turn out that the British secret service had found it back in 1973, but that nobody was allowed to talk about it."],
      bouwer: ["Het bleef geheim tot 1997. Het idee van een openbare sleutel zelf kwam een jaar eerder van Diffie en Hellman. Die twee vonden een manier om samen een geheim af te spreken over een open lijn. RSA voegde daar versleutelen en ondertekenen met een sleutelpaar aan toe.", "It stayed secret until 1997. The idea of a public key itself came a year earlier from Diffie and Hellman. Those two found a way to agree on a secret over an open line. RSA added encrypting and signing with a key pair."],
      maker: ["RSA is een valdeurfunctie: x tot de macht e modulo n is makkelijk, terug is moeilijk, behalve met de valdeur, de kennis van p en q. Met p en q reken je φ(n) uit, en daarmee de geheime exponent d.", "RSA is a trapdoor function: x to the power e modulo n is easy, back is hard, except with the trapdoor, the knowledge of p and q. With p and q you work out φ(n), and with that the secret exponent d."]
    },
    {
      kop: ["Een sleutelpaar in vier stappen", "A key pair in four steps"],
      tekst: ["Kies twee priemgetallen, bijvoorbeeld 5 en 11. Vermenigvuldig ze: 55. Reken (5 − 1) × (11 − 1) uit: 40. Kies een openbare macht, bijvoorbeeld 3. Zoek dan het getal d waarvoor 3 × d een rest 1 geeft na delen door 40: dat is 27, want 81 is 2 × 40 + 1. Jouw openbare sleutel is nu 55 en 3, je geheime is 27. De 5 en de 11 vertel je aan niemand, want daarmee rekent iedereen je geheim uit.", "Choose two primes, for example 5 and 11. Multiply them: 55. Work out (5 − 1) × (11 − 1): 40. Choose a public power, for example 3. Then find the number d for which 3 × d leaves a remainder of 1 after dividing by 40: that is 27, because 81 is 2 × 40 + 1. Your public key is now 55 and 3, your secret one is 27. You tell nobody the 5 and the 11, because with those anyone can work out your secret."],
      bouwer: ["De openbare sleutel is het paar (55, 3), de geheime sleutel is (55, 27). De 40 en de priemgetallen 5 en 11 gooi je weg. Wie 55 kan splitsen, kan 40 en dan 27 uitrekenen. Bij 55 is dat een kinderspel, bij een getal van 617 cijfers niet.", "The public key is the pair (55, 3), the secret key is (55, 27). You throw away the 40 and the primes 5 and 11. Whoever can split 55 can work out 40 and then 27. With 55 that is child’s play, with a number of 617 digits it is not."],
      maker: ["In het echt kiest men e = 65537 en priemgetallen van 1024 bits of meer, met een toevalsmaker die echt toeval gebruikt. In 2012 bleek dat tienduizenden apparaten op internet sleutels hadden die een priemgetal deelden, door slecht toeval bij het opstarten.", "In real life e = 65537 is chosen and primes of 1024 bits or more, with a random maker that uses real chance. In 2012 it turned out that tens of thousands of devices on the internet had keys that shared a prime, due to bad chance at start-up."]
    },
    {
      kop: ["Versleutelen en terugrekenen", "Encrypting and working back"],
      tekst: ["Iemand wil jou het getal 7 sturen. Hij rekent 7 tot de macht 3 modulo 55 uit: 343, en 343 gedeeld door 55 is 6 rest 13. Hij stuurt 13. Jij rekent 13 tot de macht 27 modulo 55 uit, en daar komt weer 7 uit. Het mooie is dat de afzender zijn eigen bericht daarna zelf ook niet meer terug kan lezen: met de 3 kom je er niet uit, alleen met de 27. Reken het gerust na, want met zulke kleine getallen kan dat nog.", "Someone wants to send you the number 7. They work out 7 to the power 3 modulo 55: 343, and 343 divided by 55 is 6 remainder 13. They send 13. You work out 13 to the power 27 modulo 55, and out comes 7 again. The beauty is that the sender can no longer read back their own message either: the 3 does not get you out, only the 27 does. Feel free to check it, because with such small numbers you still can."],
      bouwer: ["Dat het werkt, komt door de stelling van Euler: 7 tot de macht 3 × 27 = 7 tot de macht 81, en omdat 81 = 2 × 40 + 1 is dat 7 × (7 tot de macht 40)² en dus 7 × 1 × 1 modulo 55.", "It works because of Euler’s theorem: 7 to the power 3 × 27 = 7 to the power 81, and since 81 = 2 × 40 + 1 that is 7 × (7 to the power 40)² and so 7 × 1 × 1 modulo 55."],
      maker: ["Kale RSA is voorspelbaar: hetzelfde getal geeft altijd dezelfde geheimtekst, en een getal als 0 of 1 blijft zichzelf. Daarom wordt het bericht eerst opgevuld met toeval (OAEP). Zonder goede opvulling kraakte Daniel Bleichenbacher in 1998 al RSA-versleuteling via foutmeldingen.", "Bare RSA is predictable: the same number always gives the same secret text, and a number like 0 or 1 stays itself. That is why the message is first padded with chance (OAEP). Without good padding Daniel Bleichenbacher already cracked RSA encryption through error messages in 1998."]
    },
    {
      kop: ["Een handtekening zetten", "Making a signature"],
      tekst: ["RSA werkt ook andersom. Reken je met je geheime sleutel aan de vingerafdruk van een bestand, dan kan iedereen met je openbare sleutel terugrekenen en zien dat het klopt. Alleen jij kon dat getal maken: dat is een digitale handtekening. Zo weet je computer ook dat een update echt van de maker komt. Verandert er daarna één letter in het bestand, dan klopt de handtekening niet meer.", "RSA also works the other way round. If you calculate with your secret key on the fingerprint of a file, anyone with your public key can work back and see that it matches. Only you could make that number: that is a digital signature. That is also how your computer knows that an update really comes from the maker. If one letter in the file changes afterwards, the signature is no longer right."],
      bouwer: ["Een handtekening geeft wel onweerlegbaarheid: de ontvanger heeft je geheime sleutel niet, dus hij kan de handtekening niet zelf gemaakt hebben. Zo controleert je telefoon elke update en je browser elk certificaat.", "A signature does give non-repudiation: the receiver does not have your secret key, so they cannot have made the signature themselves. That is how your phone checks every update and your browser every certificate."],
      maker: ["Een handtekening is s = H(m) tot de macht d modulo n, met opvulling volgens PSS. Controleren is s tot de macht e modulo n vergelijken met H(m). Omdat e klein is, gaat controleren veel sneller dan tekenen.", "A signature is s = H(m) to the power d modulo n, with padding following PSS. Checking means comparing s to the power e modulo n with H(m). Because e is small, checking is much faster than signing."]
    },
    {
      kop: ["Hoe groot moet het zijn?", "How big must it be?"],
      tekst: ["Een RSA-sleutel van 2048 bits is nu het minimum, 3072 bits is beter voor wie het tot ver na 2030 geheim wil houden. Dat is veel groter dan een AES-sleutel van 128 bits, omdat splitsen veel sneller gaat dan alle sleutels proberen. Het record met een gewone RSA-sleutel ligt op 829 bits, en dat kostte duizenden computers maandenlang werk. Er zit dus nog flink wat ruimte tussen.", "An RSA key of 2048 bits is the minimum now, 3072 bits is better for anyone who wants to keep it secret until well after 2030. That is much bigger than an AES key of 128 bits, because splitting goes much faster than trying every key. The record for an ordinary RSA key is 829 bits, and that took thousands of computers months of work. So there is still quite a margin."],
      bouwer: ["Hoe groter de sleutel, hoe trager RSA. Twee keer zo veel bits maakt het tekenen ongeveer acht keer zo traag. Daarom gebruiken nieuwe systemen liever elliptische krommen, met veel kleinere sleutels voor dezelfde sterkte.", "The bigger the key, the slower RSA. Twice as many bits makes signing about eight times slower. That is why new systems prefer elliptic curves, with much smaller keys for the same strength."],
      maker: ["RSA-2048 geeft ongeveer 112 bits veiligheid, RSA-3072 ongeveer 128. Een quantumcomputer met genoeg qubits zou elke RSA-sleutel kunnen splitsen met het algoritme van Shor, hoe groot ook. Daarom wordt RSA langzaam vervangen.", "RSA-2048 gives about 112 bits of security, RSA-3072 about 128. A quantum computer with enough qubits could split any RSA key with Shor’s algorithm, however big. That is why RSA is slowly being replaced."]
    },
    {
      kop: ["Nooit het kale getal", "Never the bare number"],
      tekst: ["Versleutel je met RSA steeds alleen het getal zelf, dan geeft hetzelfde bericht altijd dezelfde geheimtekst. Een aanvaller die vermoedt dat je ja of nee stuurt, versleutelt allebei met jouw open sleutel en kijkt welke past. Daarom wordt het bericht eerst aangevuld met een flink stuk toeval. Dan geeft hetzelfde bericht elke keer een andere geheimtekst, en werkt raden niet meer.", "If you always encrypt only the number itself with RSA, the same message always gives the same ciphertext. An attacker who suspects you send yes or no encrypts both with your open key and sees which one fits. That is why the message is first padded with a good piece of chance. Then the same message gives a different ciphertext every time, and guessing no longer works."],
      bouwer: ["Het aanvullen moet ook nog op een slimme manier. Een oudere manier liet een server verraden of het begin van een ontsleuteld bericht er goed uitzag. Door miljoenen keer te proberen, vond een onderzoeker in 1998 zo het hele bericht. Die aanval kwam twintig jaar later nog steeds terug bij servers die het verkeerd deden. De nieuwere manier husselt bericht en toeval met een vingerafdruk door elkaar.", "The padding must also be done cleverly. An older method let a server give away whether the start of a decrypted message looked right. By trying millions of times, a researcher found the whole message that way in 1998. That attack still came back twenty years later at servers that did it wrong. The newer method mixes message and chance together with a fingerprint."],
      maker: ["Textbook RSA is deterministisch en homomorf (m₁ᵉ · m₂ᵉ = (m₁m₂)ᵉ). PKCS#1 v1.5-encryptie is kwetsbaar voor Bleichenbachers padding-oracle (1998), dat terugkeerde als ROBOT (2017). RSA-OAEP gebruikt een Feistelachtige menging met een maskergeneratiefunctie en is IND-CCA2-veilig in het random-oraclemodel. TLS 1.3 schrapte RSA-sleuteltransport volledig.", "Textbook RSA is deterministic and homomorphic (m₁ᵉ · m₂ᵉ = (m₁m₂)ᵉ). PKCS#1 v1.5 encryption is vulnerable to Bleichenbacher’s padding oracle (1998), which returned as ROBOT (2017). RSA-OAEP uses a Feistel-like mixing with a mask generation function and is IND-CCA2 secure in the random oracle model. TLS 1.3 removed RSA key transport entirely."]
    },
    {
      kop: ["Al eerder bedacht, in het geheim", "Invented earlier, in secret"],
      tekst: ["Rivest, Shamir en Adleman waren niet de eersten. In 1973 bedacht de Engelse wiskundige Clifford Cocks, die bij de Britse afluisterdienst werkte, precies hetzelfde idee, in een paar uur. Hij mocht het aan niemand vertellen. Pas in 1997 maakte de dienst het bekend. Ook het afspreken van een sleutel met verf hadden zijn collega’s al eerder bedacht.", "Rivest, Shamir and Adleman were not the first. In 1973 the English mathematician Clifford Cocks, who worked at the British eavesdropping service, came up with exactly the same idea, in a few hours. He was not allowed to tell anyone. Only in 1997 did the service make it public. His colleagues had also already invented agreeing a key with paint."],
      bouwer: ["Zijn collega James Ellis had in 1970 al bedacht dat versleutelen zonder gedeeld geheim mogelijk moest zijn, maar wist niet hoe. Cocks vond de rekensom met twee priemgetallen. Een jaar later vond Malcolm Williamson het afspreken van een sleutel. Omdat computers toen nog te traag waren, deed de dienst er niets mee. De openbare uitvinders kregen er later de belangrijkste prijs in de informatica voor.", "His colleague James Ellis had already realised in 1970 that encrypting without a shared secret had to be possible, but did not know how. Cocks found the sum with two prime numbers. A year later Malcolm Williamson found key agreement. Because computers were still too slow then, the service did nothing with it. The public inventors later received the most important prize in computer science for it."],
      maker: ["Bij GCHQ beschreef James Ellis in 1970 non-secret encryption; Clifford Cocks vond in 1973 een variant van RSA (met e = n), en Malcolm Williamson in 1974 een equivalent van Diffie-Hellman. De documenten werden in december 1997 vrijgegeven. Rivest, Shamir en Adleman kregen de Turing Award 2002; Diffie en Hellman die van 2015.", "At GCHQ James Ellis described non-secret encryption in 1970; Clifford Cocks found a variant of RSA (with e = n) in 1973, and Malcolm Williamson an equivalent of Diffie-Hellman in 1974. The documents were released in December 1997. Rivest, Shamir and Adleman received the 2002 Turing Award; Diffie and Hellman that of 2015."]
    }
  ],
  proef: {
    w: "rsa",
    kop: ["Proefje: jouw eigen RSA", "Try it: your own RSA"],
    tekst: ["Maak een RSA-sleutelpaar met de priemgetallen 5 en 11 en de openbare macht 3. Reken elke stap uit.", "Make an RSA key pair with the primes 5 and 11 and the public power 3. Work out every step."],
    opdracht: ["Maak het sleutelpaar en versleutel het getal 7.", "Make the key pair and encrypt the number 7."]
  },
  vragen: [
    {
      q: ["Zet op volgorde hoe je een RSA-sleutelpaar maakt.", "Put in order how you make an RSA key pair."],
      opts: [
        ["Kies twee grote priemgetallen p en q", "Choose two big primes p and q"],
        ["Vermenigvuldig ze tot n", "Multiply them to get n"],
        ["Reken (p − 1) × (q − 1) uit", "Work out (p − 1) × (q − 1)"],
        ["Zoek de geheime macht d bij de openbare macht e", "Find the secret power d for the public power e"]
      ],
      why: ["Uit p en q volgt alles; daarna gooi je ze weg.", "Everything follows from p and q; afterwards you throw them away."],
      kind: "order"
    },
    {
      q: ["Wat is bij RSA openbaar?", "What is public with RSA?"],
      opts: [
        ["Het product n en de macht e", "The product n and the power e"],
        ["De twee priemgetallen p en q", "The two primes p and q"],
        ["De geheime macht d", "The secret power d"],
        ["Het getal (p − 1) × (q − 1)", "The number (p − 1) × (q − 1)"]
      ],
      a: 0,
      why: ["Met p, q of d kun je alles ontsleutelen.", "With p, q or d you can decrypt everything."]
    },
    {
      q: ["Waarom wordt een bericht eerst opgevuld voordat RSA het versleutelt?", "Why is a message padded first before RSA encrypts it?"],
      opts: [
        ["Kale RSA geeft steeds dezelfde uitkomst", "Bare RSA always gives the same result"],
        ["Anders past het bericht niet in een pakketje", "Otherwise the message does not fit in a packet"],
        ["Opvulling maakt de sleutel korter en sneller", "Padding makes the key shorter and faster"],
        ["De ontvanger kan anders de taal niet herkennen", "Otherwise the receiver cannot recognise the language"]
      ],
      a: 0,
      why: ["Toeval in de opvulling maakt elke geheimtekst anders.", "Chance in the padding makes every secret text different."]
    }
  ],
  kern: [
    ["RSA vermenigvuldigt twee geheime priemgetallen; het product is openbaar.", "RSA multiplies two secret primes; the product is public."],
    ["Met de openbare macht versleutel je, met de geheime macht reken je het terug.", "With the public power you encrypt, with the secret power you work it back."],
    ["Andersom gebruikt, met de geheime sleutel, zet RSA een handtekening.", "Used the other way round, with the secret key, RSA makes a signature."]
  ]
});
