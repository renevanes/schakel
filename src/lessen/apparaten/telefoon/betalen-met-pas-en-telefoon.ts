import { les } from '../../les.ts';

export default les({
  slug: "app-betalen-met-pas-en-telefoon",
  titel: ["Betalen met pas en telefoon", "Paying with card and phone"],
  doel: ["Ontdek hoe een pas zonder batterij met de kassa praat, en waarom een gekopieerde pas niet werkt.", "Discover how a card without a battery talks to the till, and why a copied card does not work."],
  leer: ["In je bankpas zit een chipje met een spoel van draad eromheen. Houd je hem bij de lezer, dan geeft het magneetveld van de lezer de chip net genoeg stroom om wakker te worden. De chip rekent met een geheim getal dat hij nooit laat zien een code uit, en die code is elke keer anders. Daarom heb je niets aan een kopie van een oude betaling.", "In your bank card there is a little chip with a coil of wire around it. Hold it at the reader, and the reader’s magnetic field gives the chip just enough current to wake up. With a secret number that it never shows, the chip works out a code, and that code is different every time. That is why a copy of an old payment is no use."],
  kaarten: [
    {
      kop: ["Een pas zonder batterij", "A card without a battery"],
      tekst: ["Een bankpas heeft geen batterij. Rond de rand van de pas loopt een spoel van een paar rondjes draad. De lezer bij de kassa maakt een magneetveld dat heel snel heen en weer gaat. Dat veld duwt stroom in de spoel van de pas, net als bij de twee spoelen van een transformator. Zodra de pas dichtbij genoeg is, wordt het chipje wakker, rekent iets uit, en gaat weer uit als je de pas weghaalt.", "A bank card has no battery. Around the edge of the card runs a coil of a few turns of wire. The reader at the till makes a magnetic field that goes back and forth very fast. That field pushes current in the card’s coil, just like the two coils of a transformer. As soon as the card is close enough, the chip wakes up, works something out, and goes off again when you take the card away."],
      bouwer: ["Dat contactloze praten heet NFC (near field communication): praten in het nabije veld. De lezer wisselt het veld 13,56 miljoen keer per seconde. De pas antwoordt door zijn spoel om de beurt een beetje meer of minder stroom te laten trekken; de lezer merkt dat aan zijn eigen veld.", "That contactless talking is called NFC (near field communication). The reader alternates the field 13.56 million times per second. The card answers by letting its coil draw a little more or less current in turn; the reader notices that in its own field."],
      maker: ["Zo’n pas haalt uit het veld een paar milliwatt, genoeg voor een kleine rekenchip. Het praten gaat met zo’n 100 000 bits per seconde; een hele betaling is in een halve seconde klaar.", "Such a card draws a few milliwatts from the field, enough for a small computing chip. The talking goes at about 100,000 bits per second; a whole payment is done in half a second."]
    },
    {
      kop: ["Alleen van dichtbij", "Only from close by"],
      tekst: ["Een magneetveld wordt snel zwakker als je verder weg gaat. Daarom werkt een pas alleen op een paar centimeter van de lezer. Zo betaal je niet per ongeluk als je met je portemonnee langs een kassa loopt. Heb je twee passen tegen elkaar, dan worden ze allebei wakker en praten ze door elkaar heen. De lezer kiest dan soms de verkeerde of geeft een fout. Haal daarom de pas die je wilt gebruiken even uit je portemonnee.", "A magnetic field gets weaker quickly as you move further away. That is why a card only works a few centimetres from the reader. That way you do not pay by accident when you walk past a till with your wallet. If you have two cards together, they both wake up and talk at the same time. The reader then sometimes picks the wrong one or gives an error. So take the card you want to use out of your wallet."],
      bouwer: ["Twee keer zo ver weg is het veld acht keer zo zwak. Een gewone lezer haalt zo’n 4 centimeter. Met een grote antenne en veel vermogen kom je verder, maar nooit meer dan enkele tientallen centimeters.", "Twice as far away the field is eight times as weak. An ordinary reader reaches about 4 centimetres. With a big antenna and lots of power you get further, but never more than a few tens of centimetres."],
      maker: ["Het veld van een spoel valt dichtbij af met de afstand tot de derde macht. Dat maakt NFC anders dan wifi of bluetooth: dat zijn golven die zich los van de antenne verspreiden en tientallen meters ver komen.", "The field of a coil falls off close by with the distance to the third power. That makes NFC different from wifi or bluetooth: those are waves that spread out away from the antenna and reach tens of metres."]
    },
    {
      kop: ["Een geheim dat de pas niet verklapt", "A secret the card does not give away"],
      tekst: ["In de chip zit een geheim getal dat alleen de pas en de bank kennen. De chip laat het nooit zien. Bij elke betaling stuurt de lezer het bedrag en een nieuw toevalsgetal. De chip rekent met zijn geheim een code uit, en de bank rekent na of die klopt. Het is als een vriend die een raadsel oplost dat alleen jullie tweeën kunnen: het goede antwoord bewijst wie het is, zonder dat het geheim zelf ooit gezegd wordt.", "In the chip sits a secret number that only the card and the bank know. The chip never shows it. With every payment the reader sends the amount and a new random number. The chip works out a code with its secret, and the bank checks whether it is right. It is like a friend solving a riddle that only the two of you can: the right answer proves who it is, without the secret itself ever being spoken."],
      bouwer: ["Dat geheime getal heet een sleutel. De code is een soort handtekening onder precies deze betaling: ander bedrag, ander toevalsgetal, andere code. Zonder de sleutel kun je de code niet uitrekenen.", "That secret number is called a key. The code is a kind of signature under exactly this payment: different amount, different random number, different code. Without the key you cannot work out the code."],
      maker: ["De chip telt ook elke betaling: het volgnummer gaat mee in de som. De bank weigert een code met een volgnummer dat al geweest is. De sleutel is 128 bits of meer; alle mogelijkheden proberen zou langer duren dan het heelal bestaat.", "The chip also counts every payment: the sequence number goes into the sum. The bank refuses a code with a sequence number that has already been used. The key is 128 bits or more; trying every possibility would take longer than the universe has existed."]
    },
    {
      kop: ["Waarom een kopie niet werkt", "Why a copy does not work"],
      tekst: ["Vroeger stond alles op de magneetstrip achter op de pas. Wie die strip kopieerde, had een tweede pas. Een chip geeft zijn geheim niet af. Vangt iemand een code op, dan heeft hij daar niets aan: de volgende betaling vraagt een nieuwe code. Daarom is de strip op steeds meer plekken verdwenen. Let wel op je pincode: met de echte pas én de code erbij helpt de slimste chip niet meer.", "In the past everything was on the magnetic stripe on the back of the card. Whoever copied that stripe had a second card. A chip does not hand over its secret. If someone catches a code, it is no use to them: the next payment asks for a new code. That is why the strip has gone in more and more places. Do guard your PIN: with the real card and the code together even the smartest chip no longer helps."],
      bouwer: ["De chip is zo gebouwd dat de sleutel er niet uit te halen is, ook niet als je de chip openmaakt. Gaat iemand eraan peuteren, dan wist de chip zichzelf. Voor grotere bedragen vraagt de lezer je pincode; die controleert de chip zelf.", "The chip is built so that the key cannot be got out, not even if you open the chip. If someone tampers with it, the chip wipes itself. For larger amounts the reader asks for your PIN; the chip checks that itself."],
      maker: ["In Nederland mag je contactloos betalen tot 50 euro zonder pincode, en tot je samen zo’n 150 euro hebt betaald. Daarna vraagt de pas weer om je pincode. Zo kan een gestolen pas maar weinig schade doen.", "In the Netherlands you can pay contactless up to 50 euros without a PIN, until you have paid about 150 euros in total. After that the card asks for your PIN again. That way a stolen card can only do a little damage."]
    },
    {
      kop: ["Betalen met je telefoon", "Paying with your phone"],
      tekst: ["Je telefoon heeft ook zo’n spoel achterin, en kan doen alsof hij een pas is. Hij gebruikt niet je echte pasnummer, maar een vervangend nummer dat alleen op die telefoon werkt. Voor je betaalt, kijkt de telefoon of jij het bent. Dat doet hij met je vinger, je gezicht of een code. Raak je je telefoon kwijt, dan blokkeer je alleen dat ene nummer. Je gewone pas blijft gewoon werken.", "Your phone also has such a coil in the back, and can pretend to be a card. It does not use your real card number, but a replacement number that only works on that phone. Before you pay, the phone checks whether it is you. It does that with your finger, your face or a code. If you lose your phone, you only block that one number. Your ordinary card simply keeps working."],
      bouwer: ["Dat vervangende nummer heet een token. Raak je je telefoon kwijt, dan blokkeert de bank alleen dat token; je pas zelf blijft werken. De sleutel zit in een apart, afgeschermd deel van de chip waar apps niet bij kunnen.", "That replacement number is called a token. If you lose your phone, the bank blocks only that token; your card itself keeps working. The key sits in a separate, shielded part of the chip that apps cannot reach."],
      maker: ["Omdat de telefoon jou al heeft herkend, vraagt de lezer bij een telefoon geen pincode, ook niet boven 50 euro. Een smartwatch werkt op dezelfde manier, met een eigen token.", "Because the phone has already recognised you, the reader does not ask for a PIN with a phone, not even above 50 euros. A smartwatch works the same way, with its own token."]
    },
    {
      kop: ["Waarom je soms toch je pincode intikt", "Why you sometimes still type your PIN"],
      tekst: ["Contactloos betalen gaat zonder pincode, maar niet altijd. Voor een groter bedrag vraagt de lezer wel om je code. En ook na een paar kleine betalingen achter elkaar wil de pas weer een keer je pincode. De chip houdt zelf bij hoeveel er sinds de laatste pincode is uitgegeven. Zo kan een dief met een gevonden pas maar een beperkt bedrag uitgeven.", "Contactless payment works without a PIN, but not always. For a larger amount the reader does ask for your code. And after a few small payments in a row the card wants your PIN again. The chip itself keeps track of how much has been spent since the last PIN. That way a thief with a found card can only spend a limited amount."],
      bouwer: ["Met je telefoon is dat anders. Die vraagt bij elke betaling al je vinger, gezicht of code om de telefoon te ontgrendelen. Daarom mag je met een telefoon vaak ook grotere bedragen zonder pincode van de pas betalen. De bank weet dat jij het was, omdat de telefoon dat al heeft nagekeken.", "With your phone it is different. It already asks for your finger, face or code to unlock the phone at every payment. That is why you can often pay larger amounts with a phone without the card’s PIN. The bank knows it was you, because the phone has already checked that."],
      maker: ["Onder PSD2 (strong customer authentication) mag contactloos zonder SCA tot 50 euro per transactie en cumulatief 150 euro of vijf transacties; de kaart houdt tellers bij en forceert dan een online PIN. Mobiele wallets voeren consumer device cardholder verification (CDCVM) uit met biometrie, waardoor de limiet niet geldt.", "Under PSD2 (strong customer authentication) contactless without SCA is allowed up to 50 euros per transaction and cumulatively 150 euros or five transactions; the card keeps counters and then forces an online PIN. Mobile wallets perform consumer device cardholder verification (CDCVM) with biometrics, so the limit does not apply."]
    },
    {
      kop: ["Een pas op afstand doorgeven", "Passing on a card from a distance"],
      tekst: ["Een pas werkt alleen van dichtbij. Maar stel dat een dief een lezer vlak bij jouw tas houdt, en een maatje staat met een telefoon bij een kassa verderop. De twee sturen alle berichten tussen jouw pas en die kassa razendsnel naar elkaar door. De kassa denkt dat jouw pas er vlak voor ligt, terwijl hij in je tas zit. Daarom telt een lezer hoe lang het antwoord duurt.", "A card only works up close. But suppose a thief holds a reader right next to your bag, and an accomplice stands with a phone at a till further away. The two pass all messages between your card and that till to each other at lightning speed. The till thinks your card is right in front of it, while it is in your bag. That is why a reader times how long the answer takes."],
      bouwer: ["Dit heet een doorgeefaanval. Het kost wel moeite, en het werkt alleen voor een klein bedrag zonder pincode. Nieuwere passen meten daarom hoe lang een antwoord onderweg is. Doorgeven kost altijd een beetje extra tijd, en duurt het antwoord te lang, dan weigert de kassa. Met een telefoon is het lastiger, want die moet eerst ontgrendeld worden.", "This is called a relay attack. It does take effort, and it only works for a small amount without a PIN. So newer cards measure how long an answer takes to travel. Relaying always costs a little extra time, and if the answer takes too long, the till refuses. With a phone it is harder, because it must be unlocked first."],
      maker: ["Relay attacks tunnelen ISO 14443-APDU’s via NFC-lezers en een netwerkverbinding. EMV Contactless kernel 8 en het Mastercard Relay Resistance Protocol meten de round-trip time van een speciale opdracht met onvoorspelbare getallen tegen een door de kaart opgegeven maximum (distance bounding). Netwerklatency van een relay overschrijdt die marge doorgaans.", "Relay attacks tunnel ISO 14443 APDUs via NFC readers and a network connection. EMV Contactless kernel 8 and the Mastercard Relay Resistance Protocol measure the round-trip time of a special command with unpredictable numbers against a maximum stated by the card (distance bounding). The network latency of a relay usually exceeds that margin."]
    }
  ],
  proef: {
    w: "betaalKeten",
    kop: ["Volg je betaling", "Follow your payment"],
    tekst: ["Zet de stappen van pas bij de lezer tot de piep in de goede volgorde.", "Put the steps from card at the reader to the beep in the right order."],
    opdracht: ["Zet alle zes de stappen in de goede volgorde.", "Put all six steps in the right order."]
  },
  vragen: [
    {
      q: ["Hoe krijgt de chip in een pas zonder batterij stroom?", "How does the chip in a card without a battery get current?"],
      opts: [
        ["Het wisselende magneetveld van de lezer duwt stroom in de spoel van de pas", "The reader’s changing magnetic field pushes current in the card’s coil"],
        ["In de pas zit een heel dunne batterij die tien jaar meegaat", "The card has a very thin battery that lasts ten years"],
        ["De chip haalt stroom uit de warmte van je hand", "The chip takes current from the warmth of your hand"],
        ["De lezer stuurt stroom door het metalen randje van de pas", "The reader sends current through the metal edge of the card"]
      ],
      a: 0,
      why: ["Net als bij een transformator, maar dan met de pas als tweede spoel.", "Just like a transformer, with the card as the second coil."]
    },
    {
      q: ["Waarom heeft iemand niets aan een code die hij bij een betaling opvangt?", "Why is a code someone catches during a payment no use to them?"],
      opts: [
        ["Elke betaling vraagt een nieuwe code, met een nieuw toevalsgetal", "Every payment asks for a new code, with a new random number"],
        ["De code wordt na een uur vanzelf onleesbaar", "The code becomes unreadable by itself after an hour"],
        ["De code werkt alleen bij de winkel waar je hem gebruikte", "The code only works at the shop where you used it"],
        ["De code is te lang om op te schrijven", "The code is too long to write down"]
      ],
      a: 0,
      why: ["Zonder de geheime sleutel kun je de volgende code niet uitrekenen.", "Without the secret key you cannot work out the next code."]
    },
    {
      q: ["Waarom werkt contactloos betalen alleen vlak bij de lezer?", "Why does contactless payment only work right next to the reader?"],
      opts: [
        ["Het magneetveld van de lezer wordt heel snel zwakker met de afstand", "The reader’s magnetic field gets weaker very quickly with distance"],
        ["De bank laat alleen betalingen toe die minder dan een seconde duren", "The bank only allows payments that take less than a second"],
        ["De pas heeft een knopje dat alleen bij aanraking reageert", "The card has a button that only reacts to touch"],
        ["Radiogolven kunnen niet door een portemonnee heen", "Radio waves cannot pass through a wallet"]
      ],
      a: 0,
      why: ["Twee keer zo ver weg is het veld acht keer zo zwak.", "Twice as far away the field is eight times as weak."]
    }
  ],
  kern: [
    ["Een pas heeft geen batterij: het magneetveld van de lezer geeft de chip stroom via een spoel.", "A card has no battery: the reader’s magnetic field gives the chip current through a coil."],
    ["Het veld wordt snel zwakker, daarom werkt het alleen op een paar centimeter.", "The field gets weaker quickly, which is why it only works within a few centimetres."],
    ["De chip rekent met een geheime sleutel elke keer een nieuwe code uit, dus een kopie werkt niet.", "The chip works out a new code every time with a secret key, so a copy does not work."]
  ]
});
