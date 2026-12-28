import { les } from '../../les.ts';

export default les({
  slug: "idee-fouten-zelf-herstellen",
  titel: ["Fouten zelf herstellen", "Fixing errors by itself"],
  doel: ["Ontdek hoe een computer merkt dat een bit is omgevallen, en hem zelfs zelf terugzet.", "Discover how a computer notices that a bit has flipped, and even puts it back by itself."],
  leer: ["Met extra controlebits (pariteit) zie je dat er een fout is, en met controlebits per rij en kolom zie je ook waar.", "With extra check bits (parity) you see that there is an error, and with check bits per row and column you also see where."],
  kaarten: [
    {
      kop: ["Bits vallen om", "Bits flip"],
      tekst: ["Onderweg door een kabel of door de lucht kan een 0 een 1 worden, door storing of een kras op een schijf. Zelfs in het geheugen kan een deeltje uit de ruimte heel soms een bit omgooien. Dat klinkt klein, maar één fout bit kan van een bedrag van 1 euro zomaar 129 euro maken. Je kunt fouten dus niet voorkomen, maar je kunt er wel voor zorgen dat je ze merkt. Mensen doen dat ook: je herhaalt een nummer aan de telefoon om zeker te weten dat het goed is.", "On the way through a cable or through the air a 0 can become a 1, from interference or a scratch on a disc. Even in memory a particle from space can very occasionally flip a bit. That sounds small, but one wrong bit can turn an amount of 1 euro into 129 euros. So you cannot prevent errors, but you can make sure that you notice them. People do that too: you repeat a number on the phone to be sure it is right."],
      bouwer: ["Een omgevallen bit heet een bitfout. Storing, ruis en straling zijn de oorzaken. Hoe vaak het misgaat heet de bitfoutkans. In een goede kabel is dat minder dan één op een miljard, maar er gaan dan ook miljarden bits per seconde door.", "A flipped bit is called a bit error. Interference, noise and radiation are the causes. How often it goes wrong is called the bit error rate. In a good cable that is less than one in a billion, but billions of bits per second pass through it."],
      maker: ["De bitfoutkans (BER) van een koperkabel of radiokanaal ligt ergens tussen 10⁻³ en 10⁻¹². Servergeheugen gebruikt ECC-RAM omdat bij gigabytes geheugen een omgevallen bit per maand normaal is.", "The bit error rate (BER) of a copper cable or radio channel lies somewhere between 10⁻³ and 10⁻¹². Server memory uses ECC RAM because with gigabytes of memory a flipped bit per month is normal."]
    },
    {
      kop: ["Een controlebit", "A check bit"],
      tekst: ["Een eenvoudige truc: tel de enen en zet er één bit bij zodat het aantal enen altijd even is. Dat extra bit heet het controlebit (pariteitsbit). Komt er een oneven aantal enen aan, dan weet de ontvanger: hier is iets omgevallen. Welke bit het is, weet hij niet, dus moet het bericht opnieuw. En vallen er twee tegelijk om, dan klopt het aantal weer en merkt hij niets. Toch vangt één extra bit al verrassend veel op.", "A simple trick: count the ones and add one bit so the number of ones is always even. That extra bit is called the check bit (parity bit). If an odd number of ones arrives, the receiver knows: something flipped here. It does not know which bit it is, so the message has to be sent again. And if two flip at once, the count is right again and it notices nothing. Yet one extra bit already catches a surprising amount."],
      bouwer: ["Een pariteitsbit is de ANDERS (XOR) van alle databits. Klopt de pariteit niet, dan is er een oneven aantal bits omgevallen.", "A parity bit is the XOR of all data bits. If the parity does not match, an odd number of bits flipped."],
      maker: ["Even pariteit detecteert elk oneven foutpatroon maar geen enkel even foutpatroon: twee omgevallen bits ziet hij niet. Een CRC is een sterkere controle die ook rijen fouten vindt.", "Even parity detects every odd error pattern but no even one: it does not see two flipped bits. A CRC is a stronger check that also finds bursts of errors."]
    },
    {
      kop: ["Ook zien wáár", "Also seeing where"],
      tekst: ["Zet de bits in een vierkant en geef elke rij en elke kolom een controlebit. Valt er één bit om, dan klopt precies één rij en één kolom niet. Waar die elkaar kruisen, zit de fout. Die bit draai je terug, en het bericht is weer heel zonder dat je het opnieuw hoeft te sturen. Doe het eens met een vriend en een blad vol kruisjes: verandert die er één terwijl jij niet kijkt, dan wijs jij hem zo aan. Het lijkt op toveren, maar het is tellen.", "Put the bits in a square and give each row and each column a check bit. If one bit flips, exactly one row and one column no longer match. Where they cross is the error. You flip that bit back, and the message is whole again without sending it again. Try it with a friend and a sheet full of crosses: if they change one while you are not looking, you can point it out at once. It looks like magic, but it is counting."],
      bouwer: ["Rij- en kolompariteit vormen samen een eenvoudige foutcorrigerende code. Eén fout kun je herstellen, twee fouten alleen nog zien.", "Row and column parity together form a simple error-correcting code. One error you can fix, two errors you can only detect."],
      maker: ["De Hamming(7,4)-code doet dit zuiniger: 3 controlebits beschermen 4 databits, en het patroon van foute controles (het syndroom) is direct het nummer van het foute bit.", "The Hamming(7,4) code does this more economically: 3 check bits protect 4 data bits, and the pattern of failing checks (the syndrome) is directly the number of the wrong bit."]
    },
    {
      kop: ["Overal ingebouwd", "Built in everywhere"],
      tekst: ["QR-codes werken nog als er een stuk af is, een kras op een cd hoor je niet en ruimtesondes sturen foto’s over miljarden kilometers. Allemaal dankzij slimmere versies van dit idee. Het eerste goede bedacht Richard Hamming in 1950 (Hamming-code). Hij ergerde zich eraan dat zijn computer in het weekend bij elke fout gewoon stopte. Als die een fout kan vinden, dacht hij, waarom herstelt hij hem dan niet meteen?", "QR codes still work with a piece missing, you do not hear a scratch on a CD and space probes send photos across billions of kilometres. All thanks to cleverer versions of this idea. Richard Hamming thought of the first good one in 1950 (Hamming code). Hamming was annoyed that the computer simply stopped at every error at the weekend. If it can find an error, went the thought, why does it not fix it right away?"],
      bouwer: ["QR-codes, cd’s en ruimtesondes gebruiken Reed-Solomon-codes. Die herstellen hele groepen omgevallen bits tegelijk.", "QR codes, CDs and space probes use Reed–Solomon codes. They fix whole groups of flipped bits at once."],
      maker: ["Reed–Solomon rekent met veeltermen over een eindig lichaam: een QR-code op niveau H overleeft ongeveer 30 procent beschadiging. 5G en wifi gebruiken LDPC-codes, die dicht bij de grens van Shannon komen.", "Reed–Solomon calculates with polynomials over a finite field: a QR code at level H survives about 30 percent damage. 5G and wifi use LDPC codes, which come close to the Shannon limit."]
    },
    {
      kop: ["Reken het na: vind de omgevallen bit", "Work it out: find the flipped bit"],
      tekst: ["Vier bits in een vierkant: bovenaan 1 0, onderaan 1 1. De rijen krijgen controlebits 1 en 0, de kolommen 0 en 1, zodat elke rij en kolom een even aantal enen heeft. Onderweg wordt de 0 bovenaan een 1. Nu klopt de bovenste rij niet, en de rechterkolom ook niet. Waar ze kruisen zit de fout: die bit draai je terug. Dezelfde aanpak werkt ook in een groter vierkant.", "Four bits in a square: top 1 0, bottom 1 1. The rows get check bits 1 and 0, the columns 0 and 1, so that each row and column has an even number of ones. On the way the 0 at the top becomes a 1. Now the top row does not add up, and neither does the right-hand column. Where they cross is the error: you flip that bit back. The same approach works in a bigger square too."],
      bouwer: ["Voor vier bits gebruik je vier controlebits. Bij grotere vierkanten zijn het er verhoudingsgewijs veel minder. Bij 8 × 8 bits zijn 16 controlebits genoeg, een kwart erbij. Vallen er twee bits tegelijk om, dan merk je het wel, maar weet je niet meer waar.", "For four bits you use four check bits. With bigger squares there are proportionally far fewer. For 8 × 8 bits, 16 check bits are enough, a quarter extra. If two bits flip at once you do notice it, but you no longer know where."],
      maker: ["De controlebits samen vormen het nummer van de foute plek. Geheugen in servers (ECC) gebruikt zo’n code op elk woord van 64 bits.", "Together the check bits form the number of the wrong position. Memory in servers (ECC) uses such a code on every 64-bit word."]
    },
    {
      kop: ["Een controlegetal in je bankpas", "A check digit on your bank card"],
      tekst: ["Ook getallen die mensen overtypen hebben een controle. Het laatste cijfer van het nummer op een betaalkaart is geen gewoon cijfer: het wordt uitgerekend uit alle andere. Typ je één cijfer verkeerd, dan klopt de som niet meer en zegt de website meteen dat het nummer fout is. Zo voorkomt een klein rekensommetje dat geld naar het verkeerde nummer gaat.", "Numbers that people type in also have a check. The last digit of the number on a payment card is not an ordinary digit: it is calculated from all the others. Type one digit wrong and the sum no longer works, and the website tells you straight away that the number is wrong. That way a small sum prevents money going to the wrong number."],
      bouwer: ["Het sommetje verdubbelt om en om een cijfer en telt alles op. Het controlecijfer wordt zo gekozen dat het totaal op een nul eindigt. Het vangt elke fout in één cijfer en bijna elke keer dat je twee buren omdraait, de meest gemaakte typfouten. Herstellen kan het niet: het zegt alleen dat er iets mis is. Rekeningnummers en streepjescodes hebben net zo’n controle.", "The sum doubles every other digit and adds everything up. The check digit is chosen so that the total ends in a zero. It catches every error in one digit and almost every time you swap two neighbours, the most common typing mistakes. It cannot repair anything: it only says that something is wrong. Bank account numbers and barcodes have a similar check."],
      maker: ["Het Luhn-algoritme (Hans Peter Luhn, IBM, 1954) verdubbelt elk tweede cijfer van rechts, telt de cijfers van die producten op en eist som mod 10 = 0. Het detecteert alle enkelvoudige cijferfouten en alle verwisselingen van buren behalve 09 en 90. Het IBAN gebruikt twee controlecijfers met mod 97 (ISO 7064). Detectie zonder herstel kost maar één cijfer; herstel zoals bij Hamming kost meer bits.", "The Luhn algorithm (Hans Peter Luhn, IBM, 1954) doubles every second digit from the right, adds the digits of those products and requires sum mod 10 = 0. It detects all single-digit errors and all swaps of neighbours except 09 and 90. The IBAN uses two check digits with mod 97 (ISO 7064). Detection without repair costs just one digit; repair as with Hamming costs more bits."]
    }
  ],
  proef: {
    w: "herstel",
    kop: ["Proefje: vind het omgevallen bit", "Try it: find the flipped bit"],
    tekst: ["Negen bits kwamen aan met een controlebit per rij en kolom. Eén bit is onderweg omgevallen. Rijen en kolommen die niet kloppen, kleuren rood.", "Nine bits arrived with a check bit per row and column. One bit flipped on the way. Rows and columns that do not match turn red."],
    opdracht: ["Tik het omgevallen bit terug.", "Tap the flipped bit back."]
  },
  vragen: [
    {
      q: ["Waar helpen extra controlebits?", "Where do extra check bits help?"],
      opts: [
        ["Een QR-code die nog werkt met een vlek erop", "A QR code that still works with a stain on it"],
        ["Een foto die heel aankomt van een verre ruimtesonde", "A photo that arrives whole from a distant space probe"],
        ["Een geheugen dat een omgevallen bit zelf rechtzet", "A memory that fixes a flipped bit by itself"],
        ["Een bestand dat kleiner wordt zonder verlies", "A file that gets smaller without loss"],
        ["Een lijst die sneller gesorteerd wordt", "A list that gets sorted faster"]
      ],
      a: [0, 1, 2],
      why: ["Met extra bits kun je een fout vinden en herstellen: in QR-codes, bij ruimtesondes en in geheugen. Kleiner maken en sorteren zijn andere ideeën.", "With extra bits you can find and fix an error: in QR codes, with space probes and in memory. Making smaller and sorting are other ideas."],
      kind: "multiple"
    },
    {
      q: ["Wat vertelt één controlebit je?", "What does one check bit tell you?"],
      opts: [
        ["Dat er een bit is omgevallen", "That a bit has flipped"],
        ["Welk bit is omgevallen", "Which bit has flipped"],
        ["Wie het bericht stuurde", "Who sent the message"],
        ["Hoe lang het bericht is", "How long the message is"]
      ],
      a: 0,
      why: ["Je ziet dat het aantal enen niet meer klopt, maar niet waar.", "You see the number of ones no longer matches, but not where."]
    },
    {
      q: ["Eén rij en één kolom kloppen niet. Waar zit de fout?", "One row and one column do not match. Where is the error?"],
      opts: [
        ["Waar die rij en kolom elkaar kruisen", "Where that row and column cross"],
        ["In het eerste bit van die rij", "In the first bit of that row"],
        ["In alle bits van die rij en die kolom", "In all bits of that row and column"],
        ["In het controlebit aan het eind", "In the check bit at the end"]
      ],
      a: 0,
      why: ["Alleen dat ene bit zit in allebei.", "Only that one bit is in both."]
    }
  ],
  kern: [
    ["Een controlebit maakt het aantal enen even, zodat je ziet dat er iets omviel.", "A check bit makes the number of ones even, so you see that something flipped."],
    ["Met een controlebit per rij en kolom zie je ook wáár de fout zit.", "With a check bit per row and column you also see where the error is."],
    ["Zo herstelt de ontvanger een fout zonder dat het bericht opnieuw hoeft.", "That way the receiver fixes an error without the message being sent again."]
  ]
});
