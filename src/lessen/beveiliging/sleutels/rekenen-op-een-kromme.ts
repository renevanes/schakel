import { les } from '../../les';

export default les({
  slug: "bev-rekenen-op-een-kromme",
  titel: ["Rekenen op een kromme", "Calculating on a curve"],
  doel: ["Ontdek waarom sleutels op een elliptische kromme veel korter kunnen zijn dan bij RSA, en waar je ze tegenkomt.", "Discover why keys on an elliptic curve can be much shorter than with RSA, and where you meet them."],
  leer: ["Op een elliptische kromme kun je punten bij elkaar optellen. Een punt k keer bij zichzelf optellen is snel, maar uit de uitkomst k terugvinden is veel moeilijker dan bij gewone getallen. Daarom geeft een sleutel van 256 bits op een kromme evenveel veiligheid als een RSA-sleutel van 3072 bits. Je telefoon, berichtenapps en het slotje in je browser gebruiken krommen.", "On an elliptic curve you can add points together. Adding a point to itself k times is fast, but finding k back from the result is much harder than with ordinary numbers. That is why a key of 256 bits on a curve gives as much security as an RSA key of 3072 bits. Your phone, messaging apps and the padlock in your browser use curves."],
  kaarten: [
    {
      kop: ["Een vreemde optelling", "A strange addition"],
      tekst: ["Teken de kromme y² = x³ − x + 1. Neem twee punten erop en trek een rechte lijn erdoor. Die lijn raakt de kromme nog op een derde plek. Spiegel dat punt in de x-as, en je hebt de som van de twee punten. Zo tel je punten op. Een plaatje is genoeg om het te snappen, maar een computer doet het met getallen op een klok, dus zonder echte lijn. Een punt bij zichzelf optellen kan ook.", "Draw the curve y² = x³ − x + 1. Take two points on it and draw a straight line through them. That line touches the curve in one more place. Mirror that point in the x-axis, and you have the sum of the two points. That is how you add points. A picture is enough to understand it, but a computer does it with numbers on a clock, so without a real line. You can add a point to itself too."],
      bouwer: ["Tel je een punt bij zichzelf op, dan gebruik je de raaklijn in dat punt. Zo kun je een punt verdubbelen, nog eens verdubbelen, en zo snel naar k keer het punt springen, net als bij kwadrateren en vermenigvuldigen.", "When you add a point to itself, you use the tangent line at that point. That way you can double a point, double it again, and jump quickly to k times the point, just like square-and-multiply."],
      maker: ["Voor versleuteling rekent men niet met gewone getallen maar modulo een groot priemgetal p. De kromme is dan een wolk losse punten. De punten met de optelling vormen een groep; het geheim is k, het openbare punt is k × G, met G een vast beginpunt.", "For encryption one does not use ordinary numbers but calculates modulo a big prime p. The curve is then a cloud of separate points. The points with the addition form a group; the secret is k, the public point is k × G, with G a fixed starting point."]
    },
    {
      kop: ["Waarom korter?", "Why shorter?"],
      tekst: ["Bij RSA kun je slimme trucs gebruiken om een getal te splitsen, veel sneller dan alles proberen. Op een goede kromme bestaat zo’n truc niet: de beste aanval is ongeveer zo snel als de wortel van alle mogelijkheden. Daarom kan de sleutel veel korter. Voor een bankpas of een horloge maakt dat veel uit, want daar is weinig ruimte en weinig stroom. Je telefoon is met een korte sleutel ook sneller klaar.", "With RSA you can use clever tricks to split a number, much faster than trying everything. On a good curve no such trick exists: the best attack is about as fast as the square root of all possibilities. That is why the key can be much shorter. For a bank card or a watch that matters a lot, because there is little room and little power. With a short key your phone is also finished sooner."],
      bouwer: ["Een sleutel van 256 bits op een kromme is ongeveer zo sterk als RSA met 3072 bits en AES met 128 bits. Kleinere sleutels betekenen kleinere berichten, snellere handtekeningen en minder stroom: fijn op een telefoon of een pinpas.", "A key of 256 bits on a curve is about as strong as RSA with 3072 bits and AES with 128 bits. Smaller keys mean smaller messages, faster signatures and less power: nice on a phone or a bank card."],
      maker: ["De beste aanval is de rho-methode van Pollard, met ongeveer de wortel van de groepsgrootte aan stappen: 2 tot de macht 128 voor een groep van 256 bits. Voor RSA groeit de getallenzeef sub-exponentieel, dus moet de sleutel veel harder groeien.", "The best attack is Pollard’s rho method, with about the square root of the group size in steps: 2 to the power 128 for a group of 256 bits. For RSA the number field sieve grows sub-exponentially, so the key has to grow much faster."]
    },
    {
      kop: ["Een kromme kiezen", "Choosing a curve"],
      tekst: ["Niet elke kromme is goed. Sommige hebben een verborgen zwakte, en bij andere is het rekenen lastig foutloos te doen. Daarom gebruikt iedereen een paar bekende krommen die door veel onderzoekers zijn nagekeken. De bekendste heet Curve25519, naar het priemgetal dat erin zit: 2 tot de macht 255, min 19. Zelf een kromme verzinnen is als zelf een parachute naaien: misschien gaat het goed, maar je hebt geen reden om het te proberen.", "Not every curve is good. Some have a hidden weakness, and with others it is hard to calculate without mistakes. That is why everyone uses a few well-known curves that many researchers have checked. The best known is called Curve25519, after the prime in it: 2 to the power 255, minus 19. Making up your own curve is like sewing your own parachute: it may go well, but you have no reason to try."],
      bouwer: ["Curve25519 van Daniel Bernstein uit 2005 is ontworpen om moeilijk fout te gebruiken. Je telefoon, Signal, WhatsApp en het slotje in je browser gebruiken hem. Banken en overheden gebruiken vaak de NIST-kromme P-256.", "Curve25519 by Daniel Bernstein from 2005 is designed to be hard to use wrongly. Your phone, Signal, WhatsApp and the padlock in your browser use it. Banks and governments often use the NIST curve P-256."],
      maker: ["Bij handtekeningen met een kromme (ECDSA) moet elke handtekening een nieuw geheim toevalsgetal gebruiken. In 2010 gebruikte Sony voor de PlayStation 3 steeds hetzelfde getal, en daarmee was de geheime sleutel van Sony uit te rekenen. EdDSA leidt dat getal daarom af uit het bericht.", "With curve signatures (ECDSA) each signature must use a new secret random number. In 2010 Sony used the same number every time for the PlayStation 3, and with that Sony’s secret key could be worked out. EdDSA therefore derives that number from the message."]
    },
    {
      kop: ["Sleutel afspreken op een kromme", "Agreeing a key on a curve"],
      tekst: ["Jij kiest een geheim getal a en stuurt a keer het beginpunt. De ander kiest b en stuurt b keer het beginpunt. Jij rekent a keer wat je kreeg, de ander b keer wat hij kreeg. Allebei kom je op hetzelfde punt: ab keer het beginpunt. Wie meekijkt, ziet twee punten voorbijkomen, maar weet a en b niet. Terugrekenen van een punt naar het getal kan niemand in een redelijke tijd.", "You choose a secret number a and send a times the starting point. The other side chooses b and sends b times the starting point. You calculate a times what you got, they calculate b times what they got. Both of you reach the same point: ab times the starting point. Someone watching sees two points go by, but does not know a and b. Nobody can work back from a point to the number in reasonable time."],
      bouwer: ["Dit is het afspreken van Diffie en Hellman, maar op een kromme (ECDH). Wie meekijkt, ziet a keer en b keer het beginpunt, maar kan daar a en b niet uit halen, en dus het gedeelde punt niet maken.", "This is the agreement of Diffie and Hellman, but on a curve (ECDH). Whoever listens in sees a times and b times the starting point, but cannot get a and b out of that, and so cannot make the shared point."],
      maker: ["Het slotje in je browser maakt voor elk gesprek nieuwe a en b (ECDHE). Lekt de vaste sleutel van de website later, dan zijn oude gesprekken nog steeds veilig. Dat heet voorwaartse geheimhouding (forward secrecy).", "The padlock in your browser makes a new a and b for every conversation (ECDHE). If the website’s fixed key leaks later, old conversations are still safe. That is called forward secrecy."]
    },
    {
      kop: ["Een voorbeeld: hoe lang is de sleutel?", "An example: how long is the key?"],
      tekst: ["Voor dezelfde sterkte als AES-128 heb je bij RSA een sleutel van 3072 bits nodig, en op een kromme 256 bits. Wil je de sterkte van AES-256, dan wordt het RSA 15 360 bits tegen 512 bits op een kromme. Het verschil wordt dus steeds groter: bij RSA groeit de sleutel veel harder mee. Een sleutel op een kromme past in één regel tekst, die van RSA vult een halve pagina.", "For the same strength as AES-128 you need a key of 3072 bits with RSA, and 256 bits on a curve. If you want the strength of AES-256, it becomes RSA 15,360 bits against 512 bits on a curve. So the gap keeps widening: with RSA the key grows much faster. A key on a curve fits on one line of text, one for RSA fills half a page."],
      heel: ['maker'], bouwer: ["Een openbare sleutel op Curve25519 is 32 bytes, korter dan deze zin. Een RSA-sleutel van 3072 bits is 384 bytes. Bij elk gesprek dat je browser opent, scheelt dat tijd en data.", "A public key on Curve25519 is 32 bytes, shorter than this sentence. An RSA key of 3072 bits is 384 bytes. With every conversation your browser opens, that saves time and data."],
      maker: ["De tabel van NIST: 128 bits veiligheid is RSA 3072 of een kromme van 256 bits; 192 bits is RSA 7680 of 384 bits; 256 bits is RSA 15 360 of een kromme van 512 bits. Het verschil groeit met de gewenste sterkte.", "The NIST table: 128 bits of security is RSA 3072 or a curve of 256 bits; 192 bits is RSA 7680 or 384 bits; 256 bits is RSA 15,360 or a curve of 512 bits. The difference grows with the strength you want."]
    },
    {
      kop: ["Eén keer hetzelfde toeval", "The same chance once too often"],
      tekst: ["Bij een handtekening op een kromme heb je elke keer een nieuw geheim toevalsgetal nodig. Gebruik je twee keer hetzelfde, dan kan iedereen uit de twee handtekeningen je geheime sleutel uitrekenen. Dat gebeurde in 2010 met een bekende spelcomputer. De maker gebruikte bij elke handtekening hetzelfde getal. Hackers rekenden de geheime sleutel uit, en konden daarna zelf elk programma ondertekenen.", "For a signature on a curve you need a new secret random number every time. If you use the same one twice, anyone can calculate your secret key from the two signatures. That happened in 2010 with a well-known games console. The maker used the same number for every signature. Hackers calculated the secret key, and could then sign any program themselves."],
      bouwer: ["Een handtekening op een kromme bestaat uit twee getallen. In het tweede getal zitten de geheime sleutel en het toevalsgetal door elkaar. Met één handtekening heb je twee onbekenden en één som: niet op te lossen. Met twee handtekeningen met hetzelfde toevalsgetal heb je twee sommen met dezelfde twee onbekenden, en dat los je op als een puzzeltje van de middelbare school.", "A signature on a curve consists of two numbers. In the second number the secret key and the random number are mixed together. With one signature you have two unknowns and one sum: unsolvable. With two signatures with the same random number you have two sums with the same two unknowns, and you solve that like a secondary school puzzle."],
      maker: ["ECDSA: s = k⁻¹(z + r·d) mod n, met r de x-coördinaat van kG. Bij hergebruik van k geldt k = (z₁ − z₂)/(s₁ − s₂) en daarna d = (s·k − z)/r. Fail0verflow toonde dit eind 2010 op de PlayStation 3. Ook een licht voorspelbare k lekt d via roosteraanvallen. RFC 6979 leidt k deterministisch af uit d en de hash; EdDSA doet dat standaard.", "ECDSA: s = k⁻¹(z + r·d) mod n, with r the x-coordinate of kG. If k is reused, k = (z₁ − z₂)/(s₁ − s₂) and then d = (s·k − z)/r. Fail0verflow showed this at the end of 2010 on the PlayStation 3. Even a slightly predictable k leaks d via lattice attacks. RFC 6979 derives k deterministically from d and the hash; EdDSA does this by default."]
    },
    {
      kop: ["Waar krommen overal zitten", "Where curves are everywhere"],
      tekst: ["Rekenen op een kromme is zo zuinig dat het nu bijna overal zit. Je browser spreekt er bij bijna elke website een sleutel mee af. Je berichtenapp gebruikt het, je bankpas en je paspoortchip ook. Nieuwe wifi-wachtwoorden worden ermee gecontroleerd, en digitaal geld ondertekent er elke betaling mee. De kleine sleutels passen zelfs in een chip zonder batterij.", "Calculating on a curve is so economical that it is now almost everywhere. Your browser uses it to agree a key with almost every website. Your messaging app uses it, and so do your bank card and your passport chip. New wifi passwords are checked with it, and digital money signs every payment with it. The small keys even fit in a chip without a battery."],
      bouwer: ["Er zijn een paar krommen die bijna iedereen gebruikt. Een kromme die in 2005 werd ontworpen om snel en zonder valkuilen te rekenen, wordt nu voor de meeste sleutelafspraken op internet gebruikt. Een andere, gekozen door de Amerikaanse overheid, zit in veel bankpassen en paspoorten. Digitaal geld koos een eigen kromme. Omdat ze openbaar zijn, kan iedereen ze bestuderen.", "There are a few curves almost everyone uses. A curve designed in 2005 to calculate fast and without pitfalls is now used for most key agreements on the internet. Another one, chosen by the American government, is in many bank cards and passports. Digital money chose its own curve. Because they are public, anyone can study them."],
      maker: ["X25519 (Curve25519, Bernstein 2005) domineert ECDHE in TLS 1.3, SSH en Signal; Ed25519 wordt gebruikt voor handtekeningen. NIST P-256 (secp256r1) zit in veel smartcards, EMV en ePassports; Bitcoin en Ethereum gebruiken secp256k1. WPA3-SAE (Dragonfly) gebruikt elliptische krommen voor wachtwoordgeauthenticeerde sleutelafspraak; hybride X25519MLKEM768 voegt quantumbestendigheid toe.", "X25519 (Curve25519, Bernstein 2005) dominates ECDHE in TLS 1.3, SSH and Signal; Ed25519 is used for signatures. NIST P-256 (secp256r1) is in many smartcards, EMV and ePassports; Bitcoin and Ethereum use secp256k1. WPA3-SAE (Dragonfly) uses elliptic curves for password-authenticated key agreement; hybrid X25519MLKEM768 adds quantum resistance."]
    }
  ],
  proef: {
    w: "sleutellengte",
    kop: ["Proefje: even sterk", "Try it: equally strong"],
    tekst: ["RSA en een kromme hebben heel verschillende sleutellengtes nodig voor dezelfde sterkte. Kies steeds de juiste lengte.", "RSA and a curve need very different key lengths for the same strength. Choose the right length each time."],
    opdracht: ["Kies vier keer de juiste sleutellengte.", "Choose the right key length four times."]
  },
  vragen: [
    {
      q: ["Waarom kan een sleutel op een kromme korter zijn dan bij RSA?", "Why can a key on a curve be shorter than with RSA?"],
      opts: [
        ["Er bestaat geen slimme truc die veel sneller is dan proberen", "There is no clever trick much faster than trying"],
        ["Een kromme gebruikt alleen even getallen", "A curve only uses even numbers"],
        ["De sleutel op een kromme wordt twee keer verstuurd", "The key on a curve is sent twice"],
        ["Krommen zijn geheim, dus niemand kan ze aanvallen", "Curves are secret, so nobody can attack them"]
      ],
      a: 0,
      why: ["Bij RSA helpt slim splitsen; bij een goede kromme niet.", "With RSA clever splitting helps; with a good curve it does not."]
    },
    {
      q: ["Wat ging er mis bij de handtekeningen van de PlayStation 3?", "What went wrong with the signatures of the PlayStation 3?"],
      opts: [
        ["Het toevalsgetal was bij elke handtekening hetzelfde", "The random number was the same for every signature"],
        ["De kromme had een sleutel van maar acht bits", "The curve had a key of only eight bits"],
        ["De handtekening stond in gewone tekst op de doos", "The signature was printed on the box in plain text"],
        ["De spelcomputer controleerde nooit een handtekening", "The games console never checked a signature"]
      ],
      a: 0,
      why: ["Zo was de geheime sleutel uit te rekenen.", "That way the secret key could be worked out."]
    },
    {
      q: ["Wat betekent voorwaartse geheimhouding?", "What does forward secrecy mean?"],
      opts: [
        ["Oude gesprekken blijven veilig als de vaste sleutel later lekt", "Old conversations stay safe if the fixed key leaks later"],
        ["Berichten worden versleuteld voordat je ze typt", "Messages are encrypted before you type them"],
        ["De sleutel wordt vooruit naar de ontvanger gestuurd", "The key is sent ahead to the receiver"],
        ["Een gesprek kan alleen vooruit, niet terug", "A conversation can only go forward, not back"]
      ],
      a: 0,
      why: ["Elk gesprek krijgt eigen geheime getallen die daarna weg zijn.", "Each conversation gets its own secret numbers that are gone afterwards."]
    }
  ],
  kern: [
    ["Op een elliptische kromme tel je punten op met een lijn en een spiegeling.", "On an elliptic curve you add points with a line and a mirror."],
    ["Omdat er geen sluiproute bestaat, kan een sleutel op een kromme veel korter zijn dan bij RSA.", "Because there is no shortcut, a key on a curve can be much shorter than with RSA."],
    ["Iedereen gebruikt een paar bekende krommen, zoals Curve25519.", "Everyone uses a few well-known curves, such as Curve25519."]
  ]
});
