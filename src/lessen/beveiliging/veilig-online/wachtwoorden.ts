import { les } from '../../les';

export default les({
  slug: "net-wachtwoorden",
  titel: ["Sterke wachtwoorden", "Strong passwords"],
  doel: ["Reken uit hoe lang een computer nodig heeft om je wachtwoord te raden.", "Work out how long a computer needs to guess your password."],
  leer: ["Een lang wachtwoord is veel sterker dan een ingewikkeld kort wachtwoord.", "A long password is far stronger than a complicated short one."],
  kaarten: [
    {
      kop: ["Raden met kracht", "Guessing by force"],
      tekst: ["Een aanvaller laat een computer gewoon alle wachtwoorden proberen. Een snelle computer probeert er tien miljard per seconde. Een wachtwoord van zes kleine letters heeft hij dan in een fractie van een seconde. Elk teken erbij maakt het werk vele keren groter.", "An attacker simply lets a computer try every password. A fast computer tries ten billion a second. It then cracks a password of six lowercase letters in a fraction of a second. Every extra character makes the work many times bigger."],
      bouwer: ["Alles proberen heet raden met kracht. Vaker proberen aanvallers eerst lijsten met gelekte wachtwoorden en gewone woorden, zoals welkom123. Zo’n lijst raadt in een paar minuten een groot deel van alle wachtwoorden die mensen zelf verzinnen.", "Trying everything is called guessing by force. More often attackers first try lists of leaked passwords and ordinary words, such as welcome123. Such a list guesses a large share of all passwords people make up themselves in a few minutes."],
      maker: ["Hoe snel raden gaat, hangt af van hoe de website je wachtwoord bewaart. Een gewone vingerafdruk rekent een videokaart miljarden keren per seconde uit. Goede websites gebruiken een vingerafdruk die met opzet traag is, zodat een videokaart er maar een paar duizend per seconde haalt.", "How fast guessing goes depends on how the website stores your password. A graphics card calculates an ordinary fingerprint billions of times per second. Good websites use a fingerprint that is slow on purpose, so that a graphics card manages only a few thousand per second."]
    },
    {
      kop: ["Lengte wint", "Length wins"],
      tekst: ["Elke letter extra vermenigvuldigt het aantal mogelijkheden. Vier gewone woorden achter elkaar is daarom sterker dan een kort woord met een uitroepteken.", "Every extra letter multiplies the number of possibilities. Four ordinary words in a row is therefore stronger than a short word with an exclamation mark."],
      bouwer: ["Met 26 kleine letters heeft een wachtwoord van 8 tekens ongeveer 200 miljard mogelijkheden. Bij 10 miljard per seconde is dat 20 seconden. Met 12 tekens zijn het er 95 biljard: ruim drie maanden.", "With 26 small letters a password of 8 characters has about 200 billion possibilities. At 10 billion per second that is 20 seconds. With 12 characters there are 95 quadrillion: over three months."],
      maker: ["Je kunt het in bits tellen: een teken uit 26 is ongeveer 4,7 bits raadwerk. Vier willekeurige woorden uit een lijst van 7776 zijn ruim 51 bits, vijf woorden ruim 64. Belangrijk is willekeurig: een zin die je zelf verzint, is veel makkelijker te raden.", "You can count it in bits: a character out of 26 is about 4.7 bits of guessing work. Four random words from a list of 7776 are over 51 bits, five words over 64. What matters is random: a sentence you make up yourself is much easier to guess."]
    },
    {
      kop: ["Overal een ander", "A different one everywhere"],
      tekst: ["Lekt één website je wachtwoord, dan proberen oplichters het overal. Gebruik dus overal een ander wachtwoord, met een wachtwoordbeheerder, en zet waar het kan een tweede stap aan, zoals een code op je telefoon. Zo blijft je account, je eigen plek bij die website, van jou: alleen wie kan inloggen, komt erin.", "If one website leaks your password, crooks try it everywhere. So use a different one everywhere, with a password manager, and switch on a second step where you can, like a code on your phone. That way your account, your own place at that website, stays yours: only someone who can log in gets in."],
      bouwer: ["Oplichters proberen gelekte combinaties van e-mailadres en wachtwoord automatisch op honderden andere websites. Een wachtwoordbeheerder maakt voor elke website een lang, willekeurig wachtwoord en onthoudt het voor je. Jij onthoudt er dan nog maar één.", "Scammers automatically try leaked combinations of email address and password on hundreds of other websites. A password manager makes a long, random password for every website and remembers it for you. You then only remember one."],
      maker: ["Een wachtwoordbeheerder versleutelt alles met een sleutel die uit je hoofdwachtwoord wordt berekend. De maker van de beheerder kan je wachtwoorden zelf dus niet lezen. Lekt er een website, dan verander je alleen dat ene wachtwoord.", "A password manager encrypts everything with a key calculated from your master password. So the maker of the manager cannot read your passwords. If a website leaks, you only change that one password."]
    },
    {
      kop: ["Een voorbeeld: twee wachtwoorden", "An example: two passwords"],
      tekst: ["Vergelijk zomer2024! met paard boom fiets wolk. Het eerste lijkt ingewikkeld, maar het is een gewoon woord, een jaartal en een uitroepteken. Zulke wachtwoorden staan bovenaan elke lijst die aanvallers proberen. Het tweede is langer, makkelijker te onthouden en veel moeilijker te raden.", "Compare summer2024! with horse tree bike cloud. The first looks complicated, but it is an ordinary word, a year and an exclamation mark. Passwords like that are at the top of every list attackers try. The second is longer, easier to remember and much harder to guess."],
      bouwer: ["Aanvallers proberen eerst de patronen die mensen kiezen: een woord, soms met een hoofdletter vooraan, en een jaartal en een teken achteraan. Daardoor valt zomer2024! binnen een paar minuten. Vier willekeurige woorden passen in geen enkel patroon.", "Attackers first try the patterns people choose: a word, sometimes with a capital at the front, and a year and a symbol at the end. That is why summer2024! falls within a few minutes. Four random words fit no pattern at all."],
      maker: ["Kiest een computer vier woorden willekeurig uit 7776, dan zijn er ruim 3,6 biljard combinaties. Met tien miljard pogingen per seconde duurt alles proberen ruim vier dagen. Bij een trage vingerafdruk van een paar duizend per seconde duurt het duizenden jaren.", "If a computer picks four words at random from 7776, there are over 3.6 quadrillion combinations. At ten billion tries per second, trying them all takes over four days. With a slow fingerprint of a few thousand per second it takes thousands of years."]
    },
    {
      kop: ["Reken mee: hoe lang is lang genoeg?", "Work it out: how long is long enough?"],
      tekst: ["Een wachtwoord van 6 kleine letters raadt een snelle computer in een fractie van een seconde. Met 10 letters duurt het ongeveer 4 uur. Met 14 letters ruim 200 jaar. Elke letter erbij maakt het 26 keer zo veel werk.", "A fast computer guesses a password of 6 small letters in a fraction of a second. With 10 letters it takes about 4 hours. With 14 letters over 200 years. Every extra letter makes it 26 times as much work."],
      bouwer: ["Met kleine letters, hoofdletters, cijfers en tekens heb je ongeveer 95 tekens per plek in plaats van 26. Dat helpt, maar minder dan je denkt: 8 tekens uit 95 is ongeveer even sterk als 11 kleine letters.", "With small letters, capitals, digits and symbols you have about 95 characters per place instead of 26. That helps, but less than you think: 8 characters out of 95 are about as strong as 11 small letters."],
      maker: ["Een teken dat uit 95 tekens gekozen is, is ongeveer 6,6 bits waard, een kleine letter 4,7 bits. Een wachtwoord dat een computer willekeurig maakt, met 80 bits of meer, is met raden niet te kraken, ook niet met alle videokaarten van de wereld.", "A character chosen from 95 characters is worth about 6.6 bits, a small letter 4.7 bits. A password a computer makes at random, with 80 bits or more, cannot be cracked by guessing, not even with all the graphics cards in the world."]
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
