import { les } from '../../les.ts';

export default les({
  slug: "verhaal-wat-doet-een-computer",
  titel: ["Wat doet een computer eigenlijk?", "What does a computer actually do?"],
  doel: ["Ontdek dat alles in een computer een getal is, en dat elk getal een rij lampjes is die aan of uit staan.", "Discover that everything in a computer is a number, and that every number is a row of lights that are on or off."],
  leer: ["Een computer doet steeds drie dingen: onthouden, rekenen en laten zien. Alles wat hij gebruikt is een getal, en elk getal is een rij aan en uit (bits).", "A computer keeps doing three things: remember, calculate and show. Everything it uses is a number, and every number is a row of on and off (bits)."],
  kaarten: [
    {
      kop: ["Alles is een getal", "Everything is a number"],
      tekst: ["Voor een computer is alles een rij getallen, of het nu een letter is, een foto of een liedje. De letter A is 65. Een foto is een lange lijst met hoe rood, groen en blauw elk puntje is. Dat het voor jou een A is, komt doordat iemand ooit heeft afgesproken dat 65 zo getekend wordt. Zonder die afspraak staat er alleen een getal. Daarom krijg je onzin te zien als je een foto opent met een programma voor tekst.", "To a computer everything is a row of numbers, whether it is a letter, a photo or a song. The letter A is 65. A photo is a long list of how red, green and blue each dot is. It is an A to you because someone once agreed that 65 is drawn that way. Without that agreement there is only a number. That is why you see nonsense if you open a photo with a program for text."],
      bouwer: ["Zulke rijen getallen heten data. De afspraak voor letters heet ASCII, en UTF-8 is de uitbreiding voor alle talen: A is 65, B is 66, en a is 97. Een puntje in een foto heet een pixel, met drie getallen: rood, groen en blauw (RGB). Fel rood is dan bijvoorbeeld 255, 0, 0.", "Such rows of numbers are called data. The agreement for letters is called ASCII, and UTF-8 is the extension for all languages: A is 65, B is 66, and a is 97. A dot in a photo is called a pixel, with three numbers: red, green and blue (RGB). Bright red, for example, is 255, 0, 0."],
      maker: ["Alle data wordt opgeslagen als getallen. Tekst: ASCII of Unicode (A = 65). Beeld: per pixel drie bytes RGB, dus een Full HD-beeld is 1920 × 1080 × 3 ≈ 6 miljoen bytes. Geluid: duizenden metingen per seconde.", "All data is stored as numbers. Text: ASCII or Unicode (A = 65). Images: three RGB bytes per pixel, so a Full HD image is 1920 × 1080 × 3 ≈ 6 million bytes. Sound: thousands of measurements per second."]
    },
    {
      kop: ["Elk getal is aan en uit", "Every number is on and off"],
      tekst: ["Een computer kent geen cijfers 0 tot en met 9. Hij heeft alleen draadjes waar stroom op staat of niet: aan of uit, 1 of 0. Acht van die draadjes samen (een byte) maken elk getal van 0 tot 255. Waarom niet tien standen per draadje? Dan moet je precies meten, en een beetje storing maakt van een 6 al een 7. Aan of uit herken je altijd, ook in een rommelige kabel. Wil je een groter getal, dan neem je er gewoon meer draadjes bij.", "A computer knows no digits 0 to 9. It only has wires that carry current or not: on or off, 1 or 0. Eight of those wires together (a byte) make every number from 0 to 255. Why not ten levels per wire? Then you have to measure exactly, and a little interference turns a 6 into a 7. On or off can always be recognised, even in a messy cable. If you want a bigger number, you simply add more wires."],
      bouwer: ["Rekenen met alleen 0 en 1 heet binair, en één zo’n waarde heet een bit. Elk draadje erbij verdubbelt het aantal mogelijkheden: 2, 4, 8, 16, tot 256 bij acht draadjes. Dat zijn 0 tot en met 255. Met twee bytes naast elkaar kom je al tot 65 535.", "Calculating with only 0 and 1 is called binary, and one such value is called a bit. Each extra wire doubles the number of possibilities: 2, 4, 8, 16, up to 256 with eight wires. Those are 0 up to 255. With two bytes side by side you already reach 65,535."],
      maker: ["Digitale logica kent twee toestanden per signaal. Een byte van 8 bits heeft 2⁸ = 256 waarden; de bit links telt 128, de bit rechts 1. Zo is 65 = 01000001. Een 64-bit processor verwerkt acht bytes tegelijk.", "Digital logic has two states per signal. A byte of 8 bits has 2⁸ = 256 values; the bit on the left counts 128, the bit on the right 1. So 65 = 01000001. A 64-bit processor handles eight bytes at once."]
    },
    {
      kop: ["Drie dingen, heel snel", "Three things, very fast"],
      tekst: ["Een computer doet maar drie dingen: onthouden, rekenen en laten zien. Je laptop doet het miljarden keren per seconde. Een computer op een prikbord kan precies hetzelfde, maar langzaam genoeg om het te zien. De chips en draadjes die je kunt vastpakken heten hardware. De opdrachten die zeggen wat ze moeten doen heten software. Dezelfde hardware wordt met andere software een ander apparaat.", "A computer does only three things: remember, calculate and show. Your laptop does it billions of times per second. A computer on a breadboard can do exactly the same, but slowly enough to watch. The chips and wires you can hold are called hardware. The instructions that tell them what to do are called software. With different software the same hardware becomes a different device."],
      bouwer: ["De onderdelen hebben een naam: het geheugen onthoudt, de processor (CPU) rekent, en een scherm of een rij lampjes is de uitvoer. Een klok geeft het ritme aan. Bij 3 gigahertz tikt die drie miljard keer per seconde. Op een prikbord tikt hij een paar keer per seconde, en dan kun je elke stap volgen.", "The parts have names: the memory remembers, the processor (CPU) calculates, and a screen or a row of lights is the output. A clock sets the rhythm. At 3 gigahertz it ticks three billion times a second. On a breadboard it ticks a few times a second, and then you can follow every step."],
      maker: ["Het von Neumann-model beschrijft opslaan, rekenen en uitvoer, met geheugen, processor en invoer/uitvoer verbonden door een bus. Een laptop tikt op circa 3 GHz (drie miljard klokpulsen per seconde); jouw computer op het prikbord draait op een paar hertz, zodat je elke stap ziet.", "The von Neumann model describes storage, processing and output, with memory, processor and input/output connected by a bus. A laptop ticks at about 3 GHz (three billion clock pulses per second); your computer on the board runs at a few hertz, so you see every step."]
    },
    {
      kop: ["Een voorbeeld: het woord JA", "An example: the word Hi"],
      tekst: ["Typ je JA, dan bewaart de computer twee getallen: J is 74 en A is 65. In lampjes is dat 01001010 en 01000001. Op je scherm worden het weer letters, omdat een programma weet welke tekening bij elk getal hoort. Voor een kleine letter is er weer een ander getal: ja is 106 en 97. Daarom is een wachtwoord met een hoofdletter voor een computer echt iets anders dan hetzelfde woord zonder.", "Type Hi and the computer stores two numbers: H is 72 and i is 105. In lights that is 01001000 and 01101001. On your screen they become letters again, because a program knows which drawing belongs to each number. A small letter has another number again: ja is 106 and 97. That is why a password with a capital letter really is something different to a computer than the same word without."],
      bouwer: ["De lijst die letters aan getallen koppelt heet ASCII. Hij gebruikt 7 bits per teken, dus 128 tekens. Een byte van 8 bits kan 256 waarden hebben, van 0 tot en met 255.", "The list that links letters to numbers is called ASCII. It uses 7 bits per character, so 128 characters. A byte of 8 bits can hold 256 values, from 0 to 255."],
      maker: ["Tegenwoordig gebruiken computers Unicode, meestal opgeslagen als UTF-8. Voor de tekens van ASCII is UTF-8 precies hetzelfde: één byte per teken. Andere tekens kosten twee tot vier bytes.", "Today computers use Unicode, usually stored as UTF-8. For the ASCII characters UTF-8 is exactly the same: one byte per character. Other characters take two to four bytes."]
    },
    {
      kop: ["Een voorbeeld: een foto", "An example: a photo"],
      tekst: ["Een foto van je telefoon heeft ongeveer twaalf miljoen puntjes. Elk puntje is drie getallen: hoeveel rood, groen en blauw, elk van 0 tot 255. Geel is bijvoorbeeld 255, 255, 0: veel rood, veel groen en geen blauw. Dat zijn samen 36 miljoen getallen voor één plaatje, en toch staat het er meteen. Maak je de foto lichter, dan telt de computer gewoon overal een beetje bij op.", "A photo from your phone has about twelve million dots. Every dot is three numbers: how much red, green and blue, each from 0 to 255. Yellow, for example, is 255, 255, 0: lots of red, lots of green and no blue. Together that is 36 million numbers for one picture, and yet it appears at once. If you make the photo lighter, the computer simply adds a little everywhere."],
      bouwer: ["Een puntje heet een pixel. Met 8 bits per kleur is elke pixel 3 bytes, dus 256 × 256 × 256: ruim 16 miljoen kleuren. Een foto van 12 miljoen pixels is dan 36 miljoen bytes, vóór het inpakken.", "A dot is called a pixel. With 8 bits per colour every pixel is 3 bytes, so 256 × 256 × 256: more than 16 million colours. A photo of 12 million pixels is then 36 million bytes, before packing."],
      maker: ["Formaten als JPEG pakken die bytes in door details weg te laten die je oog nauwelijks ziet. Zo wordt een foto van 36 megabyte vaak maar 3 tot 5 megabyte.", "Formats such as JPEG pack those bytes by leaving out details your eye hardly sees. That way a 36 megabyte photo often becomes only 3 to 5 megabytes."]
    }
  ],
  proef: {
    w: "letters",
    kop: ["Je naam in lampjes", "Your name in lights"],
    tekst: ["Typ een woord. Je ziet bij elke letter het getal en de acht lampjes die de computer ervoor gebruikt.", "Type a word. For every letter you see the number and the eight lights the computer uses for it."],
    opdracht: ["Typ je eigen naam, of een ander woord van minstens drie letters.", "Type your own name, or another word of at least three letters."]
  },
  vragen: [
    {
      q: ["Wat is een foto voor een computer?", "What is a photo to a computer?"],
      opts: [
        ["Een lange rij getallen", "A long row of numbers"],
        ["Een klein schilderijtje in de chip", "A small painting inside the chip"],
        ["Een geluid", "A sound"],
        ["Eén getal voor de hele foto", "One number for the whole photo"]
      ],
      a: 0,
      why: ["Elk puntje van de foto is een paar getallen: hoeveel rood, groen en blauw.", "Every dot of the photo is a few numbers: how much red, green and blue."]
    },
    {
      q: ["Hoeveel standen heeft één draadje in een computer?", "How many states does one wire in a computer have?"],
      opts: [
        ["Twee: aan en uit", "Two: on and off"],
        ["Tien: 0 tot en met 9", "Ten: 0 to 9"],
        ["Zoveel als je wilt", "As many as you like"],
        ["Acht: één voor elke plek in een byte", "Eight: one for each place in a byte"]
      ],
      a: 0,
      why: ["Stroom staat erop of niet. Daarom rekent een computer met alleen 1 en 0.", "Current is on it or not. That is why a computer calculates with only 1 and 0."]
    },
    {
      q: ["Wat doet een computer steeds?", "What does a computer keep doing?"],
      opts: [
        ["Onthouden", "Remembering"],
        ["Rekenen", "Calculating"],
        ["Laten zien", "Showing"],
        ["Zelf bedenken wat er moet gebeuren", "Deciding for itself what should happen"],
        ["Met de cijfers 0 tot en met 9 werken", "Working with the digits 0 to 9"]
      ],
      a: [0, 1, 2],
      why: ["Een computer doet maar drie dingen: onthouden, rekenen en laten zien, heel vaak per seconde. Hij bedenkt niets zelf en kent alleen aan en uit, 1 en 0.", "A computer does only three things: remembering, calculating and showing, very many times a second. It thinks up nothing itself and only knows on and off, 1 and 0."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een computer doet steeds drie dingen: onthouden, rekenen en laten zien.", "A computer always does three things: remember, calculate and show."],
    ["Alles in een computer is een getal: een letter, een foto en een liedje ook.", "Everything in a computer is a number: a letter, a photo and a song too."],
    ["Elk getal is een rij aan en uit, 1 en 0: dat zijn bits.", "Every number is a row of on and off, 1 and 0: those are bits."]
  ]
});
