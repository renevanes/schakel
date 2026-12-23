import { les } from '../../les';

export default les({
  slug: "bev-rekenen-op-een-klok",
  titel: ["Rekenen op een klok", "Calculating on a clock"],
  doel: ["Ontdek het rekenen met resten, waarop RSA en het afspreken van sleutels rusten: makkelijk heen, bijna onmogelijk terug.", "Discover calculating with remainders, which RSA and agreeing keys rest on: easy one way, almost impossible back."],
  leer: ["Op een klok tel je rond: 9 uur plus 5 uur is 2 uur. Dat heet rekenen met resten (modulo). Machten met resten zijn makkelijk uit te rekenen, maar terugrekenen welke macht het was, of een groot getal in zijn twee priemgetallen splitsen, is voor grote getallen bijna onmogelijk. Op die eenrichtingsstraten rust de openbare-sleutelversleuteling.", "On a clock you count round: 9 o’clock plus 5 hours is 2 o’clock. That is called calculating with remainders (modulo). Powers with remainders are easy to work out, but working back which power it was, or splitting a big number into its two primes, is almost impossible for big numbers. Public-key encryption rests on those one-way streets."],
  kaarten: [
    {
      kop: ["Rond tellen", "Counting round"],
      tekst: ["Op een klok komt na 12 weer 1. Tel je 5 uur op bij 9 uur, dan kom je op 2 uur. Je houdt alleen de rest over na delen door 12. Met zulke resten kun je net zo optellen, aftrekken en vermenigvuldigen als met gewone getallen. Zo’n getal waar je weer opnieuw begint, heet de modulus. Dat doe je met dagen ook: over 10 dagen is het drie weekdagen verder, want 10 min 7 is 3.", "On a clock 1 comes again after 12. Add 5 hours to 9 o’clock and you get to 2 o’clock. You only keep the remainder after dividing by 12. With such remainders you can add, subtract and multiply just like with ordinary numbers. The number where you start again is called the modulus. You do this with days too: in 10 days it is three weekdays on, because 10 minus 7 is 3."],
      bouwer: ["Dit heet rekenen modulo n. Je schrijft 9 + 5 ≡ 2 (mod 12). Een computer doet het met grote getallen, van honderden cijfers. Na elke stap neemt hij de rest, zodat de getallen nooit groter worden dan n.", "This is called calculating modulo n. You write 9 + 5 ≡ 2 (mod 12). A computer does it with big numbers, of hundreds of digits. After each step it takes the remainder, so the numbers never get bigger than n."],
      maker: ["De getallen 0 tot en met n − 1 met optellen en vermenigvuldigen modulo n vormen een ring. Is n een priemgetal, dan heeft elk getal behalve 0 een omgekeerde: een getal waarmee vermenigvuldigen 1 oplevert. Die omgekeerde vind je met het algoritme van Euclides.", "The numbers 0 to n − 1 with adding and multiplying modulo n form a ring. If n is a prime, every number except 0 has an inverse: a number that gives 1 when you multiply by it. You find that inverse with Euclid’s algorithm."]
    },
    {
      kop: ["Machten zijn makkelijk", "Powers are easy"],
      tekst: ["Reken 3 tot de macht 4 modulo 7 uit: 3 × 3 × 3 × 3 = 81, en 81 gedeeld door 7 is 11 rest 4. Ook met getallen van honderden cijfers gaat dit razendsnel, omdat je steeds kwadrateert en na elke stap de rest neemt. De getallen onderweg worden dus nooit groter dan je modulus, en je hebt maar een paar duizend stappen nodig. Zo doet je telefoon het in een oogwenk.", "Work out 3 to the power 4 modulo 7: 3 × 3 × 3 × 3 = 81, and 81 divided by 7 is 11 remainder 4. Even with numbers of hundreds of digits this is lightning fast, because you keep squaring and take the remainder after every step. So the numbers on the way never get bigger than your modulus, and you only need a few thousand steps. That is how your phone does it in the blink of an eye."],
      bouwer: ["Voor een macht van een miljoen hoef je niet een miljoen keer te vermenigvuldigen. Je kwadrateert: x, x², x⁴, x⁸, en zo verder, en vermenigvuldigt de stukjes die je nodig hebt. Zo is een macht met 2048 bits in een paar duizend stappen klaar.", "For a power of a million you do not have to multiply a million times. You square: x, x², x⁴, x⁸, and so on, and multiply the pieces you need. That way a power with 2048 bits is done in a few thousand steps."],
      maker: ["Dit heet kwadrateren en vermenigvuldigen. Het aantal stappen groeit met het aantal bits van de exponent, niet met de exponent zelf. De kleine stelling van Fermat zegt: is p priem, dan is a tot de macht p − 1 gelijk aan 1 modulo p.", "This is called square-and-multiply. The number of steps grows with the number of bits of the exponent, not with the exponent itself. Fermat’s little theorem says: if p is prime, then a to the power p − 1 equals 1 modulo p."]
    },
    {
      kop: ["Terug is moeilijk", "Back is hard"],
      tekst: ["Andersom is het lastig. Weet je dat 3 tot een onbekende macht modulo 7 precies 4 geeft, dan moet je de macht zoeken. Bij 7 lukt dat door proberen, maar bij een getal van 600 cijfers kan geen computer op aarde dat. Vergelijk het met verf mengen: blauw en geel door elkaar roeren is zo gebeurd, maar uit groen weer precies die twee potjes halen lukt niemand. Op dat verschil rust bijna alle beveiliging op internet.", "The other way round is hard. If you know that 3 to an unknown power modulo 7 gives exactly 4, you have to search for the power. With 7 you can do that by trying, but with a number of 600 digits no computer on earth can. Compare it with mixing paint: stirring blue and yellow together is done in no time, but nobody can get exactly those two pots back out of green. Almost all security on the internet rests on that difference."],
      bouwer: ["Dit zoeken heet het discrete-logaritmeprobleem. Het sleutel afspreken van Diffie en Hellman rust erop: iedereen ziet de uitkomsten van de machten, maar niemand kan de geheime machten terugrekenen.", "This searching is called the discrete logarithm problem. The key agreement of Diffie and Hellman rests on it: everyone sees the results of the powers, but nobody can work back the secret powers."],
      maker: ["De beste aanvallen op grote getallen zijn sneller dan alles proberen, maar groeien nog steeds bijna exponentieel. Daarom gebruikt men getallen van 2048 of 3072 bits. Op een elliptische kromme is hetzelfde probleem nog moeilijker, zodat 256 bits genoeg zijn.", "The best attacks on big numbers are faster than trying everything, but still grow almost exponentially. That is why people use numbers of 2048 or 3072 bits. On an elliptic curve the same problem is even harder, so 256 bits are enough."]
    },
    {
      kop: ["Vermenigvuldigen en splitsen", "Multiplying and splitting"],
      tekst: ["Vermenigvuldig 61 en 53, en je hebt in een paar seconden 3233. Krijg je alleen 3233, en moet je zeggen welke twee priemgetallen erin zitten, dan moet je zoeken. Met getallen van honderden cijfers is dat verschil gigantisch. Niemand heeft trouwens bewezen dat er geen snelle manier bestaat. We weten alleen dat de slimste mensen er al een halve eeuw naar zoeken.", "Multiply 61 and 53 and you have 3233 in a few seconds. If you only get 3233 and have to say which two primes are in it, you have to search. With numbers of hundreds of digits that difference is gigantic. Nobody has proved that no fast way exists, by the way. We only know that the cleverest people have been looking for it for half a century."],
      bouwer: ["Een priemgetal is alleen deelbaar door 1 en zichzelf. Elk getal is op één manier te schrijven als product van priemgetallen. Het splitsen heet ontbinden in factoren, en RSA rust erop dat dit voor het product van twee grote priemgetallen niet te doen is.", "A prime is only divisible by 1 and itself. Every number can be written in one way as a product of primes. The splitting is called factorising, and RSA rests on this being undoable for the product of two big primes."],
      maker: ["Het record staat op een getal van 829 bits (250 cijfers), gesplitst in 2020 met ongeveer 2700 jaar rekenwerk van één processorkern. Een RSA-sleutel van 2048 bits is naar schatting miljarden keren moeilijker.", "The record stands at a number of 829 bits (250 digits), split in 2020 with about 2700 years of work for one processor core. An RSA key of 2048 bits is estimated to be billions of times harder."]
    },
    {
      kop: ["Een voorbeeld: 2 tot de macht 10", "An example: 2 to the power 10"],
      tekst: ["Reken 2 tot de macht 10 modulo 11 uit. 2 tot de macht 10 is 1024. 1024 gedeeld door 11 is 93, rest 1. De uitkomst is dus 1. Met kwadrateren gaat het korter: 2 keer 2 is 4, 4 keer 4 is 16, rest 5, en 5 keer 5 is 25, rest 3. Dat is 2 tot de macht 8. Keer 4 geeft 12, rest 1. Beide wegen komen op hetzelfde uit, maar de tweede blijft klein. Reken ze allebei eens na.", "Work out 2 to the power 10 modulo 11. 2 to the power 10 is 1024. 1024 divided by 11 is 93, remainder 1. So the result is 1. With squaring it is shorter: 2 times 2 is 4, 4 times 4 is 16, remainder 5, and 5 times 5 is 25, remainder 3. That is 2 to the power 8. Times 4 gives 12, remainder 1. Both ways give the same answer, but the second stays small. Try working out both."],
      bouwer: ["Dat de uitkomst precies 1 is, is geen toeval. Elf is een priemgetal, en de kleine stelling van Fermat zegt dat elk getal tot de macht 10 dan 1 geeft modulo 11. RSA gebruikt precies zo’n regel om terug te rekenen.", "That the result is exactly 1 is no coincidence. Eleven is a prime, and Fermat’s little theorem says every number to the power 10 then gives 1 modulo 11. RSA uses exactly such a rule to work back."],
      maker: ["De stelling van Euler maakt het algemener: a tot de macht φ(n) is 1 modulo n, met φ(n) het aantal getallen onder n zonder gemeenschappelijke deler met n. Voor n = p × q is φ(n) = (p − 1)(q − 1). Dat is het geheim achter RSA.", "Euler’s theorem makes it more general: a to the power φ(n) is 1 modulo n, where φ(n) is the number of numbers below n with no common divisor with n. For n = p × q, φ(n) = (p − 1)(q − 1). That is the secret behind RSA."]
    },
    {
      kop: ["Snel machten uitrekenen", "Calculating powers quickly"],
      tekst: ["Een getal tot een macht van honderden cijfers: dat zijn meer vermenigvuldigingen dan er atomen zijn. Toch rekent je telefoon het in een flits uit, met een truc: steeds kwadrateren. 3 keer 3 is 3 tot de macht 2. Dat keer zichzelf is de macht 4, en dan 8 en 16. Met twintig keer kwadrateren zit je al boven de macht miljoen. En na elke stap houd je alleen de rest over, zodat de getallen klein blijven.", "A number to a power of hundreds of digits: that is more multiplications than there are atoms. Yet your phone calculates it in a flash, with a trick: squaring over and over. 3 times 3 is 3 to the power 2. That times itself is the power 4, and then 8 and 16. With twenty squarings you are already past the power of a million. And after each step you keep only the remainder, so the numbers stay small."],
      heel: ['bouwer'], bouwer: ["Wil je 3 tot de macht 13, dan schrijf je 13 als 8 + 4 + 1. Je kwadrateert: 3, 3², 3⁴, 3⁸. Daarna vermenigvuldig je alleen de machten die je nodig hebt: 3⁸ × 3⁴ × 3¹. Dat zijn vijf vermenigvuldigingen in plaats van twaalf. Bij een macht van 2048 bits zijn het er hooguit ruim vierduizend, in plaats van een getal met honderden cijfers.", "If you want 3 to the power 13, you write 13 as 8 + 4 + 1. You square: 3, 3², 3⁴, 3⁸. Then you multiply only the powers you need: 3⁸ × 3⁴ × 3¹. That is five multiplications instead of twelve. With a 2048-bit power it is at most just over four thousand, instead of a number with hundreds of digits."],
      maker: ["Square-and-multiply berekent g^e mod n met ⌊log₂ e⌋ kwadrateringen en hooguit evenveel extra vermenigvuldigingen. Een naïeve implementatie lekt e via timing of stroomverbruik, omdat een 1-bit een extra vermenigvuldiging kost. De Montgomery-ladder doet per bit altijd beide bewerkingen; Montgomery-vermenigvuldiging vermijdt dure deling bij de modulo-reductie.", "Square-and-multiply computes g^e mod n with ⌊log₂ e⌋ squarings and at most as many extra multiplications. A naive implementation leaks e through timing or power use, because a 1-bit costs an extra multiplication. The Montgomery ladder always does both operations per bit; Montgomery multiplication avoids expensive division in the modular reduction."]
    },
    {
      kop: ["Een geheim afspreken met verf", "Agreeing a secret with paint"],
      tekst: ["Stel je voor: jij en een vriend kiezen samen in het openbaar een kleur verf, geel. Ieder doet er stiekem een eigen geheime kleur bij en stuurt het mengsel op. Iedereen ziet de mengsels. Dan doe jij je geheime kleur bij het mengsel van je vriend, en hij bij het jouwe. Jullie houden allebei dezelfde eindkleur over. Wie meekijkt, kan de verf niet ontmengen, en weet de eindkleur niet.", "Imagine: you and a friend publicly choose a colour of paint together, yellow. Each secretly adds their own secret colour and sends the mixture. Everyone sees the mixtures. Then you add your secret colour to your friend’s mixture, and your friend adds theirs to yours. You both end up with the same final colour. Whoever watches cannot unmix the paint, and does not know the final colour."],
      heel: ['bouwer'], bouwer: ["In het echt is de verf rekenen op een klok. Jullie kiezen in het openbaar een getal g en een klok p. Jij kiest geheim a en stuurt g tot de macht a, modulo p. Je vriend kiest b en stuurt g tot de macht b. Jij neemt zijn getal tot de macht a, hij het jouwe tot de macht b. Allebei krijgen jullie g tot de macht a keer b. Terugrekenen naar a of b is het moeilijke zoekwerk uit deze les.", "In reality the paint is clock arithmetic. You publicly choose a number g and a clock p. You secretly choose a and send g to the power a, modulo p. Your friend chooses b and sends g to the power b. You take the friend’s number to the power a, the friend takes yours to the power b. Both of you get g to the power a times b. Calculating back to a or b is the hard search from this lesson."],
      maker: ["Diffie-Hellman (1976): openbaar p en g, A = g^a mod p, B = g^b mod p, gedeeld geheim K = B^a = A^b = g^(ab) mod p. Veiligheid steunt op het computationele DH-probleem; het discrete-logaritmeprobleem is voor 2048-bits p klassiek onhaalbaar. Zonder authenticatie is DH kwetsbaar voor man-in-the-middle; in TLS 1.3 wordt de uitwisseling ondertekend met het certificaat.", "Diffie-Hellman (1976): public p and g, A = g^a mod p, B = g^b mod p, shared secret K = B^a = A^b = g^(ab) mod p. Security rests on the computational DH problem; the discrete logarithm problem is classically infeasible for 2048-bit p. Without authentication DH is vulnerable to man-in-the-middle; in TLS 1.3 the exchange is signed with the certificate."]
    }
  ],
  proef: {
    w: "klok",
    kop: ["Proefje: rekenen met resten", "Try it: calculating with remainders"],
    tekst: ["Reken de sommen uit en houd steeds alleen de rest over.", "Work out the sums and keep only the remainder each time."],
    opdracht: ["Reken alle drie de sommen goed uit.", "Work out all three sums correctly."]
  },
  vragen: [
    {
      q: ["Wat is 9 + 5 modulo 12?", "What is 9 + 5 modulo 12?"],
      opts: [
        ["2", "2"],
        ["14", "14"],
        ["4", "4"],
        ["12", "12"]
      ],
      a: 0,
      why: ["14 gedeeld door 12 is 1 rest 2, net als op de klok.", "14 divided by 12 is 1 remainder 2, just like on the clock."]
    },
    {
      q: ["Waarom kan iedereen de machten zien zonder de geheime macht te vinden?", "Why can everyone see the powers without finding the secret power?"],
      opts: [
        ["Terugrekenen welke macht het was is te moeilijk", "Working back which power it was is too hard"],
        ["De machten worden in een kluis bewaard", "The powers are kept in a safe"],
        ["De uitkomsten worden altijd versleuteld verstuurd", "The results are always sent encrypted"],
        ["Er bestaat maar één macht die bij elk getal past", "There is only one power that fits every number"]
      ],
      a: 0,
      why: ["Heen is makkelijk, terug bijna onmogelijk.", "One way is easy, back almost impossible."]
    },
    {
      q: ["Waar rust de veiligheid van RSA op?", "What does the safety of RSA rest on?"],
      opts: [
        ["Het getal splitsen in twee priemgetallen is te zwaar", "Splitting the number into two primes is too hard"],
        ["Niemand weet hoe RSA van binnen precies rekent", "Nobody knows exactly how RSA calculates inside"],
        ["De sleutels worden elke minuut vervangen", "The keys are replaced every minute"],
        ["Grote getallen passen niet in een gewone computer", "Big numbers do not fit in an ordinary computer"]
      ],
      a: 0,
      why: ["Vermenigvuldigen is makkelijk, splitsen niet.", "Multiplying is easy, splitting is not."]
    }
  ],
  kern: [
    ["Bij rekenen modulo een getal houd je alleen de rest over na delen.", "When calculating modulo a number you keep only the remainder after dividing."],
    ["Machten modulo een getal zijn snel uit te rekenen, terugrekenen welke macht het was niet.", "Powers modulo a number are quick to work out, working back which power it was is not."],
    ["Vermenigvuldigen is makkelijk, een groot getal in priemgetallen splitsen niet.", "Multiplying is easy, splitting a big number into primes is not."]
  ]
});
