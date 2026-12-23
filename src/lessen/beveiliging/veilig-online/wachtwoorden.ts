import { les } from '../../les';

export default les({
  slug: "net-wachtwoorden",
  titel: ["Sterke wachtwoorden", "Strong passwords"],
  doel: ["Reken uit hoe lang een computer nodig heeft om je wachtwoord te raden.", "Work out how long a computer needs to guess your password."],
  leer: ["Een lang wachtwoord is veel sterker dan een ingewikkeld kort wachtwoord.", "A long password is far stronger than a complicated short one."],
  kaarten: [
    {
      kop: ["Raden met kracht", "Guessing by force"],
      tekst: ["Een aanvaller laat een computer gewoon alle wachtwoorden proberen. Een snelle computer probeert er tien miljard per seconde. Een wachtwoord van zes kleine letters heeft hij dan in een fractie van een seconde. Elk teken erbij maakt het werk vele keren groter. Dat doet hij niet op de inlogpagina zelf, want die gaat na een paar foute pogingen dicht. Het gebeurt met een gestolen lijst, thuis en in alle rust.", "An attacker simply lets a computer try every password. A fast computer tries ten billion a second. It then cracks a password of six lowercase letters in a fraction of a second. Every extra character makes the work many times bigger. They do not do this on the login page itself, because that closes after a few wrong attempts. It happens with a stolen list, at home and at leisure."],
      bouwer: ["Alles proberen heet raden met kracht. Vaker proberen aanvallers eerst lijsten met gelekte wachtwoorden en gewone woorden, zoals welkom123. Zo’n lijst raadt in een paar minuten een groot deel van alle wachtwoorden die mensen zelf verzinnen.", "Trying everything is called guessing by force. More often attackers first try lists of leaked passwords and ordinary words, such as welcome123. Such a list guesses a large share of all passwords people make up themselves in a few minutes."],
      maker: ["Hoe snel raden gaat, hangt af van hoe de website je wachtwoord bewaart. Een gewone vingerafdruk rekent een videokaart miljarden keren per seconde uit. Goede websites gebruiken een vingerafdruk die met opzet traag is, zodat een videokaart er maar een paar duizend per seconde haalt.", "How fast guessing goes depends on how the website stores your password. A graphics card calculates an ordinary fingerprint billions of times per second. Good websites use a fingerprint that is slow on purpose, so that a graphics card manages only a few thousand per second."]
    },
    {
      kop: ["Lengte wint", "Length wins"],
      tekst: ["Elke letter extra vermenigvuldigt het aantal mogelijkheden. Vier gewone woorden achter elkaar is daarom sterker dan een kort woord met een uitroepteken. Neem woorden die niets met elkaar te maken hebben, dus geen regel uit een liedje. Een gek plaatje erbij helpt onthouden: een lamp die op een kameel naar de tandarts rijdt. Bij je naam, je huisdier of je geboortejaar begint een aanvaller juist.", "Every extra letter multiplies the number of possibilities. Four ordinary words in a row is therefore stronger than a short word with an exclamation mark. Take words that have nothing to do with each other, so not a line from a song. A silly picture helps you remember: a lamp riding a camel to the dentist. Your name, your pet or your year of birth is exactly where an attacker starts."],
      bouwer: ["Met 26 kleine letters heeft een wachtwoord van 8 tekens ongeveer 200 miljard mogelijkheden. Bij 10 miljard per seconde is dat 20 seconden. Met 12 tekens zijn het er 95 biljard: ruim drie maanden.", "With 26 small letters a password of 8 characters has about 200 billion possibilities. At 10 billion per second that is 20 seconds. With 12 characters there are 95 quadrillion: over three months."],
      maker: ["Je kunt het in bits tellen: een teken uit 26 is ongeveer 4,7 bits raadwerk. Vier willekeurige woorden uit een lijst van 7776 zijn ruim 51 bits, vijf woorden ruim 64. Belangrijk is willekeurig: een zin die je zelf verzint, is veel makkelijker te raden.", "You can count it in bits: a character out of 26 is about 4.7 bits of guessing work. Four random words from a list of 7776 are over 51 bits, five words over 64. What matters is random: a sentence you make up yourself is much easier to guess."]
    },
    {
      kop: ["Overal een ander", "A different one everywhere"],
      tekst: ["Lekt één website je wachtwoord, dan proberen oplichters het overal. Gebruik dus overal een ander wachtwoord, met een wachtwoordbeheerder, en zet waar het kan een tweede stap aan, zoals een code op je telefoon. Zo blijft je account, je eigen plek bij die website, van jou: alleen wie kan inloggen, komt erin. Begin met je e-mail en je bank: dat zijn de twee die het meest waard zijn.", "If one website leaks your password, crooks try it everywhere. So use a different one everywhere, with a password manager, and switch on a second step where you can, like a code on your phone. That way your account, your own place at that website, stays yours: only someone who can log in gets in. Start with your email and your bank: those are the two worth the most."],
      bouwer: ["Oplichters proberen gelekte combinaties van e-mailadres en wachtwoord automatisch op honderden andere websites. Een wachtwoordbeheerder maakt voor elke website een lang, willekeurig wachtwoord en onthoudt het voor je. Jij onthoudt er dan nog maar één.", "Scammers automatically try leaked combinations of email address and password on hundreds of other websites. A password manager makes a long, random password for every website and remembers it for you. You then only remember one."],
      maker: ["Een wachtwoordbeheerder versleutelt alles met een sleutel die uit je hoofdwachtwoord wordt berekend. De maker van de beheerder kan je wachtwoorden zelf dus niet lezen. Lekt er een website, dan verander je alleen dat ene wachtwoord.", "A password manager encrypts everything with a key calculated from your master password. So the maker of the manager cannot read your passwords. If a website leaks, you only change that one password."]
    },
    {
      kop: ["Een voorbeeld: twee wachtwoorden", "An example: two passwords"],
      tekst: ["Vergelijk zomer2024! met paard boom fiets wolk. Het eerste lijkt ingewikkeld, maar het is een gewoon woord, een jaartal en een uitroepteken. Zulke wachtwoorden staan bovenaan elke lijst die aanvallers proberen. Het tweede is langer, makkelijker te onthouden en veel moeilijker te raden. Zet er dus geen cijfer achter om aan de regels te voldoen, maar maak hem langer.", "Compare summer2024! with horse tree bike cloud. The first looks complicated, but it is an ordinary word, a year and an exclamation mark. Passwords like that are at the top of every list attackers try. The second is longer, easier to remember and much harder to guess. So do not add a digit at the end to satisfy the rules, but make it longer."],
      bouwer: ["Aanvallers proberen eerst de patronen die mensen kiezen: een woord, soms met een hoofdletter vooraan, en een jaartal en een teken achteraan. Daardoor valt zomer2024! binnen een paar minuten. Vier willekeurige woorden passen in geen enkel patroon.", "Attackers first try the patterns people choose: a word, sometimes with a capital at the front, and a year and a symbol at the end. That is why summer2024! falls within a few minutes. Four random words fit no pattern at all."],
      maker: ["Kiest een computer vier woorden willekeurig uit 7776, dan zijn er ruim 3,6 biljard combinaties. Met tien miljard pogingen per seconde duurt alles proberen ruim vier dagen. Bij een trage vingerafdruk van een paar duizend per seconde duurt het duizenden jaren.", "If a computer picks four words at random from 7776, there are over 3.6 quadrillion combinations. At ten billion tries per second, trying them all takes over four days. With a slow fingerprint of a few thousand per second it takes thousands of years."]
    },
    {
      kop: ["Reken mee: hoe lang is lang genoeg?", "Work it out: how long is long enough?"],
      tekst: ["Een wachtwoord van 6 kleine letters raadt een snelle computer in een fractie van een seconde. Met 10 letters duurt het ongeveer 4 uur. Met 14 letters ruim 200 jaar. Elke letter erbij maakt het 26 keer zo veel werk. Die getallen gelden alleen als je letters echt door elkaar staan. Vormen ze een bestaand woord, dan is het zo gevonden, hoe lang het ook is. En computers worden sneller, dus neem het liever ruim.", "A fast computer guesses a password of 6 small letters in a fraction of a second. With 10 letters it takes about 4 hours. With 14 letters over 200 years. Every extra letter makes it 26 times as much work. Those numbers only hold if your letters are really mixed up. If they form an existing word, it is found in no time, however long it is. And computers get faster, so rather take plenty."],
      heel: ['maker'], bouwer: ["Met kleine letters, hoofdletters, cijfers en tekens heb je ongeveer 95 tekens per plek in plaats van 26. Dat helpt, maar minder dan je denkt: 8 tekens uit 95 is ongeveer even sterk als 11 kleine letters.", "With small letters, capitals, digits and symbols you have about 95 characters per place instead of 26. That helps, but less than you think: 8 characters out of 95 are about as strong as 11 small letters."],
      maker: ["Een teken dat uit 95 tekens gekozen is, is ongeveer 6,6 bits waard, een kleine letter 4,7 bits. Een wachtwoord dat een computer willekeurig maakt, met 80 bits of meer, is met raden niet te kraken, ook niet met alle videokaarten van de wereld.", "A character chosen from 95 characters is worth about 6.6 bits, a small letter 4.7 bits. A password a computer makes at random, with 80 bits or more, cannot be cracked by guessing, not even with all the graphics cards in the world."]
    },
    {
      kop: ["Staat jouw wachtwoord in een lek?", "Is your password in a leak?"],
      tekst: ["Bij een lek worden soms miljoenen e-mailadressen en wachtwoorden tegelijk gestolen. Die lijsten worden doorverkocht en jaren later nog gebruikt. Er zijn websites en wachtwoordkluizen die nakijken of jouw e-mailadres of wachtwoord in zo’n lijst staat. Staat het erin, verander dat wachtwoord dan overal waar je het gebruikt. Een wachtwoord dat al ooit is uitgelekt, staat voortaan op elke raadlijst.", "In a leak, sometimes millions of email addresses and passwords are stolen at once. Those lists are resold and still used years later. There are websites and password safes that check whether your email address or password is in such a list. If it is, change that password everywhere you use it. A password that has ever leaked is from then on on every guessing list."],
      bouwer: ["Hoe kan zo’n website je wachtwoord nakijken zonder het te zien? Je telefoon rekent eerst de vingerafdruk van je wachtwoord uit, en stuurt alleen de eerste vijf tekens daarvan op. De website stuurt alle vingerafdrukken uit de lekken terug die zo beginnen, een paar honderd. Je telefoon kijkt zelf of de jouwe erbij zit. Zo weet de website nooit welk wachtwoord je had.", "How can such a website check your password without seeing it? Your phone first calculates the fingerprint of your password, and sends only its first five characters. The website sends back all fingerprints from the leaks that start that way, a few hundred. Your phone checks itself whether yours is among them. That way the website never knows which password you had."],
      maker: ["Lekcontrole met k-anonimiteit: de client berekent SHA-1 van het wachtwoord en stuurt het voorvoegsel van 5 hexadecimale tekens (20 bits, ruim een miljoen emmers). De dienst geeft alle achtervoegsels in die emmer terug, gemiddeld honderden, en de client vergelijkt lokaal. Aanvallers gebruiken dezelfde gelekte lijsten voor credential stuffing: inlogpogingen met bekende combinaties op andere diensten.", "Leak checking with k-anonymity: the client computes SHA-1 of the password and sends the 5-hex-character prefix (20 bits, over a million buckets). The service returns all suffixes in that bucket, hundreds on average, and the client compares locally. Attackers use the same leaked lists for credential stuffing: login attempts with known combinations on other services."]
    },
    {
      kop: ["Een wachtwoordzin met dobbelstenen", "A passphrase with dice"],
      tekst: ["Mensen zijn slecht in toeval: we kiezen woorden die we mooi vinden of die bij elkaar passen. Een dobbelsteen kiest eerlijker. Gooi vijf keer, en zoek het getal op in een lijst van 7776 woorden. Doe dat zes keer, en je hebt een zin als wolk paard trui koek mand fiets. Die is makkelijk te onthouden, maar met alle computers samen bijna niet te raden.", "People are bad at chance: we pick words we like or that fit together. A die chooses more fairly. Throw it five times, and look up the number in a list of 7776 words. Do that six times, and you have a phrase like cloud horse sweater cake basket bike. It is easy to remember, but almost impossible to guess even with all computers together."],
      bouwer: ["Vijf keer gooien geeft 6 × 6 × 6 × 6 × 6 = 7776 mogelijkheden, dus elk woord is één uit 7776. Zes woorden geven 7776 tot de macht zes: ongeveer 221 000 miljard miljard zinnen. Een aanvaller die weet dat je deze lijst gebruikt, moet die allemaal proberen. Belangrijk is dat de dobbelsteen kiest en niet jij: een zelfgekozen zin uit een liedje staat al snel op een raadlijst.", "Throwing five times gives 6 × 6 × 6 × 6 × 6 = 7776 possibilities, so each word is one out of 7776. Six words give 7776 to the power six: about 221,000 billion billion phrases. An attacker who knows you use this list has to try them all. What matters is that the die chooses and not you: a phrase you picked from a song soon ends up on a guessing list."],
      maker: ["Diceware levert log₂ 7776 ≈ 12,9 bits entropie per woord, dus zes woorden ≈ 77,5 bits, ook als de aanvaller de lijst kent. Bij 10¹⁰ pogingen per seconde kost de helft van de ruimte doorzoeken nog miljoenen jaren. Entropie komt alleen uit een echt willekeurige keuze; door mensen gekozen zinnen hebben veel minder, omdat taalmodellen en woordenlijsten ze voorspellen.", "Diceware gives log₂ 7776 ≈ 12.9 bits of entropy per word, so six words ≈ 77.5 bits, even if the attacker knows the list. At 10¹⁰ guesses per second, searching half the space still takes millions of years. Entropy only comes from a truly random choice; phrases chosen by people have far less, because language models and word lists predict them."]
    }
  ],
  proef: {
    w: "wachtwoord",
    kop: ["Proefje: hoe lang duurt raden?", "Try it: how long does guessing take?"],
    tekst: ["Typ een verzonnen wachtwoord, niet je echte. Schakel rekent uit hoe lang een computer met tien miljard pogingen per seconde erover doet. Er gaat niets het internet op.", "Type a made-up password, not your real one. Schakel works out how long a computer with ten billion tries a second needs. Nothing goes onto the internet."],
    opdracht: ["Maak een wachtwoord dat langer dan duizend jaar duurt om te raden.", "Make a password that takes more than a thousand years to guess."]
  },
  vragen: [
    {
      q: ["Wat maakt een wachtwoord het moeilijkst te raden?", "What makes a password hardest to guess?"],
      opts: [
        ["Lengte: elke letter extra vermenigvuldigt het aantal", "Length: every extra letter multiplies the possibilities"],
        ["Een uitroepteken, want dat probeert een computer als laatste", "An exclamation mark, as a computer tries that one last"],
        ["Een hoofdletter vooraan, want daar let een computer niet op", "A capital letter at the start, which a computer skips"],
        ["Een getal achteraan, zoals het jaar waarin je bent geboren", "A number at the end, such as the year you were born"]
      ],
      a: 0,
      why: ["Lengte telt het zwaarst: vier gewone woorden achter elkaar is sterker dan een kort woord met een uitroepteken.", "Length counts most: four ordinary words in a row is stronger than a short word with an exclamation mark."]
    },
    {
      q: ["Waarom gebruik je overal een ander wachtwoord?", "Why use a different password everywhere?"],
      opts: [
        ["Lekt er één, dan zijn de rest nog veilig", "If one leaks, the rest are still safe"],
        ["Dat is makkelijker te onthouden", "It is easier to remember"],
        ["Websites eisen dat", "Websites require it"],
        ["Dan hoeft de site geen tweede inlogstap meer te vragen", "Then a website no longer needs to ask for a second sign-in step"]
      ],
      a: 0,
      why: ["Oplichters proberen een gelekt wachtwoord overal.", "Crooks try a leaked password everywhere."]
    },
    {
      q: ["Wat is een tweede stap bij inloggen?", "What is a second step when logging in?"],
      opts: [
        ["Een extra code, bijvoorbeeld op je telefoon", "An extra code, for example on your phone"],
        ["Twee keer je wachtwoord typen", "Typing your password twice"],
        ["Een tweede computer", "A second computer"],
        ["Na een fout het wachtwoord nog eens intypen", "Typing the password again after a mistake"]
      ],
      a: 0,
      why: ["Zonder je telefoon heeft een oplichter niets aan je wachtwoord.", "Without your phone a crook gains nothing from your password."]
    }
  ],
  kern: [
    ["Een aanvaller laat een computer miljarden wachtwoorden per seconde proberen.", "An attacker has a computer try billions of passwords a second."],
    ["Elke letter extra vermenigvuldigt het aantal mogelijkheden, dus lang wint van ingewikkeld.", "Each extra letter multiplies the number of possibilities, so long beats complicated."],
    ["Gebruik overal een ander wachtwoord en zet waar het kan een tweede stap aan.", "Use a different password everywhere and switch on a second step where you can."]
  ]
});
