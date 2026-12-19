import { les } from '../../les';

export default les({
  slug: "net-digitaal-bewijzen",
  titel: ["Digitaal ondertekenen en bewijzen", "Signing and proving digitally"],
  doel: ["Ontdek hoe een digitale handtekening en de chip in je paspoort bewijzen dat iets echt is en niet is veranderd.", "Discover how a digital signature and the chip in your passport prove something is genuine and unchanged."],
  leer: ["Een digitale handtekening combineert een vingerafdruk (hash) met een geheime sleutel, zodat iedereen knoeien meteen ziet.", "A digital signature combines a fingerprint (hash) with a secret key, so anyone spots tampering at once."],
  kaarten: [
    {
      kop: ["Een krabbel op een scherm is makkelijk te kopiëren", "A scribble on a screen is easy to copy"],
      tekst: ["Zet je op papier een handtekening, dan ziet iemand aan de inkt en het papier dat het origineel is. Maar een plaatje van een krabbel op een computer kan iedereen in twee seconden kopiëren en onder een heel ander contract plakken. Voor digitaal vertrouwen is iets beters nodig: een rekenbewijs.", "When you sign on paper, someone can see from the ink and paper that it is original. Yet anyone can copy a picture of a scribble on a computer in two seconds and paste it under a totally different contract. Digital trust needs something better: a mathematical proof."],
      bouwer: ["Een echte digitale handtekening is geen plaatje, maar een rij getallen die hoort bij precies dat ene document én bij precies jouw geheime sleutel. Kopieer je die getallen onder een ander document, dan klopt het bewijs meteen niet meer.", "A real digital signature is not a picture, but a string of numbers tied to that exact document and your exact secret key. Copy those numbers under another document, and the proof fails straight away."],
      maker: ["Daarmee bewijst een digitale handtekening twee dingen tegelijk: wie het heeft ondertekend (authenticiteit) en dat er na het tekenen geen enkele byte is veranderd (integriteit).", "A digital signature thereby proves two things at once: who signed it (authenticity) and that not a single byte was altered after signing (integrity)."]
    },
    {
      kop: ["Vingerafdruk plus geheime sleutel", "Fingerprint plus secret key"],
      tekst: ["Eerst rekent de computer de vingerafdruk (hash) van het hele document uit: één korte code die bij precies deze tekst hoort. Daarna versleutelt hij die code met jouw geheime sleutel. Dat resultaat is de digitale handtekening. De ontvanger maakt de handtekening open met jouw open sleutel en vergelijkt de vingerafdruk met het document.", "First the computer works out the fingerprint (hash) of the entire document: one short code belonging to this exact text. Next it locks that code with your secret key. That result is the digital signature. The receiver opens the signature with your open key and compares the fingerprint with the document."],
      bouwer: ["Verandert iemand achteraf één cijfer, bijvoorbeeld € 100 in € 1000, dan wordt de vingerafdruk van het bestand compleet anders. De vergelijking faalt en de computer waarschuwt direct dat er geknoeid is.", "If someone later changes a single digit, such as €100 to €1,000, the file’s fingerprint becomes completely different. The check fails and the computer warns immediately that it was tampered with."],
      maker: ["In de praktijk wordt niet het hele document maar alleen de hash ondertekend, omdat asymmetrische wiskunde traag is op grote bestanden. Ook updates van apps en besturingssystemen worden op precies deze manier ondertekend voordat je toestel ze installeert.", "In practice only the hash is signed rather than the whole document, because asymmetric maths is slow on large files. Updates for apps and operating systems are signed in this exact way before your device installs them."]
    },
    {
      kop: ["De chip in je paspoort", "The chip in your passport"],
      tekst: ["In een modern paspoort of identiteitskaart zit een piepkleine chip met een antenne (NFC). Daarin staan je gegevens en foto, ondertekend met de geheime sleutel van de overheid. Daarnaast heeft de chip een eigen geheime sleutel die er niet uit kan, zodat niemand de chip kan namaken.", "Inside a modern passport or identity card sits a tiny chip with an antenna (NFC). Inside are your details and photo, signed with the government’s secret key. The chip also holds its own secret key that cannot come out, so nobody can clone the chip."],
      bouwer: ["Houd je je paspoort tegen je telefoon (bijvoorbeeld voor een overheidsapp), dan controleert de app eerst de handtekening van de overheid en stelt de chip daarna een eenmalige rekenvraag om te bewijzen dat het geen kopie is.", "When you hold your passport against your phone (for example for a government app), the app first checks the government’s signature and then asks the chip a one-time challenge to prove it is not a copy."],
      maker: ["De chip laat zich pas uitlezen nadat de telefoon een korte code van het paspoort heeft gescand (zodat niemand stiekem op afstand meeleest). Daarna bewijst actieve authenticatie dat de originele chip de privésleutel bezit.", "The chip only allows reading after the phone scans a short code printed on the passport (stopping covert remote reads). Active authentication then proves the original chip holds the private key."]
    },
    {
      kop: ["Wie zegt dat de open sleutel van jou is?", "Who says the open key is yours?"],
      tekst: ["Eén vraag blijft over: hoe weet de ontvanger dat die open sleutel echt van de bank, de overheid of jou is, en niet van een oplichter? Daarvoor bestaat een certificaat: een betrouwbare instantie controleert wie je bent en zet háár digitale handtekening onder jouw open sleutel.", "One question remains: how does the receiver know that open key really belongs to the bank, the government or you, and not to a scammer? That is what a certificate is for: a trusted authority checks who you are and puts its own digital signature on your open key."],
      bouwer: ["Dat werkt als een keten van vertrouwen: jouw browser of telefoon kent een vaste lijst met betrouwbare uitgevers. Vanuit daar kan hij elk certificaat voor een website, paspoort of officiële handtekening narekenen.", "That works like a chain of trust: your browser or phone knows a fixed list of trusted issuers. From there it can check every certificate for a website, passport or official signature."],
      maker: ["Europese regels leggen vast welke gekwalificeerde digitale handtekeningen juridisch gelijk staan aan een geschreven handtekening op papier. Zo kun je op afstand veilig een contract of aanvraag bevestigen.", "European rules set out which qualified digital signatures carry the same legal weight as a handwritten signature on paper. That lets you safely confirm a contract or application from afar."]
    },
    {
      kop: ["Een voorbeeld: één letter veranderd", "An example: one letter changed"],
      tekst: ["Een huurcontract is digitaal ondertekend. Iemand verandert 800 euro in 900 euro. De ontvanger rekent de vingerafdruk van het document opnieuw uit en krijgt een heel andere code dan die in de handtekening. Meteen is duidelijk: dit is niet meer het document dat ondertekend is.", "A rental contract has been signed digitally. Someone changes 800 euros into 900 euros. The recipient works out the document’s fingerprint again and gets a completely different code from the one in the signature. It is clear at once: this is no longer the document that was signed."],
      bouwer: ["Eén letter anders geeft een totaal andere vingerafdruk. Je kunt dus niet een klein beetje knoeien zonder dat het opvalt.", "One letter different gives a completely different fingerprint. So you cannot tamper just a little without it showing."],
      maker: ["Een goede hashfunctie heeft het lawine-effect: één bit anders verandert ongeveer de helft van de bits in de uitkomst. En het is onhaalbaar om een tweede document te vinden met dezelfde hash.", "A good hash function has the avalanche effect: one bit different changes about half the bits in the result. And finding a second document with the same hash is infeasible."]
    }
  ],
  proef: {
    w: "tekenen",
    kop: ["Proefje: echt bewijs of geknoeid?", "Try it: genuine proof or tampered?"],
    tekst: ["Kijk bij elk geval of het digitale bewijs echt klopt of niet te vertrouwen is.", "For each case judge whether the digital proof really holds up or cannot be trusted."],
    opdracht: ["Beoordeel alle vijf gevallen goed.", "Judge all five cases correctly."]
  },
  vragen: [
    {
      q: ["Hoe merkt een ontvanger dat één getal in een digitaal ondertekend document is veranderd?", "How does a receiver notice that one number in a digitally signed document was changed?"],
      opts: [
        ["De nieuwe vingerafdruk van het bestand past niet meer bij de handtekening", "The file’s new fingerprint no longer matches the signature"],
        ["De tekst van het document wordt automatisch rood op het scherm", "The text of the document automatically turns red on screen"],
        ["Het bestand wordt twee keer zo groot zodra iemand iets aanpast", "The file becomes twice as big as soon as someone edits it"],
        ["De geheime sleutel van de afzender verschijnt boven het document", "The sender’s secret key appears at the top of the document"]
      ],
      a: 0,
      why: ["Eén ander teken geeft een heel andere vingerafdruk, waardoor de controle met de open sleutel mislukt.", "One changed character produces a totally different fingerprint, so the check with the open key fails."]
    },
    {
      q: ["Waarom is een ingescand plaatje van een krabbel géén echte digitale handtekening?", "Why is a scanned picture of a scribble not a real digital signature?"],
      opts: [
        ["Iedereen kan het plaatje kopiëren en onder een ander document plakken", "Anyone can copy the picture and paste it under another document"],
        ["Een computer kan een plaatje nooit samen met tekst bewaren", "A computer can never save a picture together with text"],
        ["Een plaatje kan niet worden afgedrukt op een gewone printer", "A picture cannot be printed on an ordinary printer"],
        ["Een ingescand plaatje werkt alleen op de telefoon van de maker", "A scanned picture works only on the maker’s own phone"]
      ],
      a: 0,
      why: ["Een plaatje is niet gekoppeld aan de inhoud van het document of aan een geheime sleutel.", "A picture is not bound to the document’s contents or to a secret key."]
    },
    {
      q: ["Waarom kun je de chip in een paspoort niet zomaar kopiëren naar een lege chip?", "Why can you not simply copy the chip in a passport onto a blank chip?"],
      opts: [
        ["De geheime sleutel van de chip kan niet uitgelezen worden", "The chip’s secret key cannot be read out"],
        ["Een paspoortchip werkt alleen in het land waar hij gemaakt is", "A passport chip works only in the country where it was made"],
        ["De gegevens op de chip worden na één keer lezen gewist", "The data on the chip is erased after being read once"],
        ["Een lege chip kan geen radiogolven van een telefoon ontvangen", "A blank chip cannot receive radio waves from a phone"]
      ],
      a: 0,
      why: ["De chip bewaart een geheime sleutel die nooit naar buiten komt, en bewijst daarmee bij elke controle dat hij echt is.", "The chip holds a secret key that never comes out, proving on every check that it is genuine."]
    }
  ],
  kern: [
    ["Een digitale handtekening versleutelt de vingerafdruk van een bestand met een geheime sleutel.", "A digital signature locks a file’s fingerprint with a secret key."],
    ["Verandert er één teken in het bestand, dan klopt de vingerafdruk niet meer en valt knoeien meteen op.", "If a single character in the file changes, the fingerprint no longer matches and tampering shows at once."],
    ["Een paspoortchip en een certificaat koppelen een sleutel aan een echte persoon of organisatie.", "A passport chip and a certificate bind a key to a real person or organisation."]
  ]
});
