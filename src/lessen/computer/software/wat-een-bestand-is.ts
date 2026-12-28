import { les } from '../../les.ts';

export default les({
  slug: "ai-wat-een-bestand-is",
  titel: ["Wat een bestand is", "What a file is"],
  doel: ["Ontdek waarom dezelfde getallen een woord, een kleur of een geluid kunnen zijn.", "Discover why the same numbers can be a word, a colour or a sound."],
  leer: ["Een bestand is een rij getallen; de afspraak van het bestandsformaat zegt wat ze betekenen.", "A file is a row of numbers; the agreement of the file format says what they mean."],
  kaarten: [
    {
      kop: ["Alles is een rij getallen", "Everything is a row of numbers"],
      tekst: ["Op de opslag van je laptop of telefoon staan alleen getallen van 0 tot en met 255. Voor de computer is een foto een lange rij van zulke getallen, en een liedje, een tekst of een app ook. Zo’n rij met een naam heet een bestand. Het past allemaal in dezelfde soort doos. Je kunt een foto en een liedje daarom op dezelfde stick zetten, via dezelfde kabel sturen en op dezelfde manier kopiëren, zonder dat de computer weet wat het is.", "The storage of your laptop or phone holds only numbers from 0 to 255. To the computer a photo is a long row of such numbers, and so is a song, a text or an app. A row like that with a name is called a file. It all fits in the same kind of box. That is why you can put a photo and a song on the same stick, send them through the same cable and copy them in the same way, without the computer knowing what they are."],
      bouwer: ["Een bestand is een rij bytes met een naam. Een byte is 8 bits: een getal van 0 tot en met 255. Een foto van je telefoon is een paar miljoen bytes, een kort tekstbestand een paar honderd.", "A file is a row of bytes with a name. A byte is 8 bits: a number from 0 to 255. A photo from your phone is a few million bytes, a short text file a few hundred."],
      maker: ["Het besturingssysteem houdt per bestand bij hoe het heet, hoe lang het is en waar de bytes op de SSD staan. De bytes zelf dragen geen betekenis: 72 kan een letter zijn, een kleur of een stukje geluid.", "The operating system keeps track of each file: its name, its length and where its bytes are on the SSD. The bytes themselves carry no meaning: 72 can be a letter, a colour or a piece of sound."]
    },
    {
      kop: ["Een afspraak maakt er iets van", "An agreement makes it something"],
      tekst: ["Wat betekent 72? Dat hangt af van de afspraak. In de afspraak voor tekst is 72 de letter H. In een plaatje kan 72 zeggen hoeveel rood een puntje heeft. In een liedje kan het zeggen hoe ver de luidspreker uitslaat. Zo’n afspraak heet een bestandsformaat. Zonder afspraak is 72 dus gewoon 72. Het is als een briefje met alleen 1230 erop: is het een tijd, een bedrag of een huisnummer? Pas als iemand het erbij zegt, heb je er iets aan.", "What does 72 mean? That depends on the agreement. In the agreement for text, 72 is the letter H. In a picture, 72 can say how much red a dot has. In a song it can say how far the speaker moves. An agreement like that is called a file format. So without an agreement 72 is just 72. It is like a note with only 1230 on it: is it a time, an amount or a house number? Only when someone tells you is it any use."],
      bouwer: ["Ook tekst heeft zo’n afspraak: de tekencodering. In ASCII is 72 de H en 97 de a. UTF-8 bouwt daarop verder en gebruikt voor een letter als é twee bytes en voor een emoji vier. Leest een programma met de verkeerde codering, dan zie je Ã© staan op de plek van é.", "Text has such an agreement too: the character encoding. In ASCII 72 is H and 97 is a. UTF-8 builds on that and uses two bytes for a letter such as é and four for an emoji. If a program reads with the wrong encoding, you see Ã© in the place of é."],
      maker: ["Tekst gebruikt een tekentabel: ASCII voor de gewone letters, UTF-8 voor alle tekens ter wereld, met 1 tot 4 bytes per teken. Een onverpakt plaatje zet per pixel 3 bytes achter elkaar; een onverpakt geluid zet per meting een getal voor de stand van de luidspreker.", "Text uses a character table: ASCII for the ordinary letters, UTF-8 for every character in the world, with 1 to 4 bytes per character. An unpacked picture puts 3 bytes per pixel one after another; unpacked sound stores one number per measurement for the position of the speaker."]
    },
    {
      kop: ["Het begin zegt wat het is", "The start says what it is"],
      tekst: ["Een bestand begint vaak met een paar vaste getallen, als een etiket. Elk plaatje van de soort PNG begint met dezelfde acht getallen. Zo weet een programma wat het voor zich heeft, ook als de naam niet klopt. De letters achter de punt in de naam, zoals .jpg of .mp3, zijn alleen een hint voor welke app het moet openen. Verander je .jpg in .mp3, dan wordt de foto dus geen muziek; hij opent alleen verkeerd.", "A file often starts with a few fixed numbers, like a label. Every picture of the PNG kind starts with the same eight numbers. That way a program knows what it has in front of it, even when the name is wrong. The letters after the dot in the name, like .jpg or .mp3, are only a hint for which app should open it. So if you change .jpg to .mp3, the photo does not become music; it only opens wrongly."],
      bouwer: ["Het begin van een bestand heet de kop (header). Daarin staan een vast herkenningsteken en gegevens zoals de breedte en hoogte van een plaatje. De letters achter de punt heten de extensie; het besturingssysteem kiest daarmee welke app het bestand opent.", "The start of a file is called the header. It holds a fixed recognition mark and details such as the width and height of a picture. The letters after the dot are called the file extension; the operating system uses them to choose which app opens the file."],
      maker: ["Het herkenningsteken heet het magische getal (magic number): een PNG begint met 137 80 78 71 13 10 26 10, een zip met 80 75. Een tekstverwerkerbestand is vaak een zip met losse bestanden erin.", "The recognition mark is called the magic number: a PNG starts with 137 80 78 71 13 10 26 10, a zip with 80 75. A word processor file is often a zip with separate files inside."]
    },
    {
      kop: ["Een voorbeeld: Hey", "An example: Hey"],
      tekst: ["Een tekstbestand met het woord Hey is drie getallen: 72, 101 en 121. Open je dezelfde drie getallen als plaatje, dan krijg je één puntje: 72 rood, 101 groen en 121 blauw. Dat is een blauwgrijs puntje. Open je ze als geluid, dan hoor je een heel kort tikje. Er verandert niets aan de getallen, alleen aan de afspraak. Daarom vraagt een programma soms hoe het een bestand moet lezen.", "A text file with the word Hey is three numbers: 72, 101 and 121. Open the same three numbers as a picture, and you get one dot: 72 red, 101 green and 121 blue. That is a blue-grey dot. Open them as sound, and you hear a very short click. Nothing changes in the numbers, only in the agreement. That is why a program sometimes asks how it should read a file."],
      bouwer: ["Hey is in tekst de bytes 72 (H), 101 (e) en 121 (y). Lees je ze als één pixel, dan is dat rood 72, groen 101, blauw 121: een blauwgrijze kleur. Lees je ze als drie metingen van een geluid, dan is het een tikje van nog geen duizendste seconde.", "Hey in text is the bytes 72 (H), 101 (e) and 121 (y). Read them as one pixel, and that is red 72, green 101, blue 121: a blue-grey colour. Read them as three measurements of a sound, and it is a click of less than a thousandth of a second."],
      maker: ["Een kale rij bytes heeft geen soort. De bytes 72, 101 en 121 zijn in ASCII Hey, als pixel de kleur #486579, en als drie geluidsmetingen van 8 bits bij 44 duizend metingen per seconde een tikje van 0,07 milliseconde. Daarom kijk je bij een onbekend bestand eerst naar de bytes van het begin.", "A bare row of bytes has no kind. The bytes 72, 101 and 121 are Hey in ASCII, the colour #486579 as a pixel, and as three 8-bit sound measurements at 44 thousand measurements per second a click of 0.07 milliseconds. That is why with an unknown file you first look at the bytes at the start."]
    },
    {
      kop: ["Inpakken en kapotgaan", "Packing and breaking"],
      tekst: ["Een foto van twaalf miljoen puntjes is zonder inpakken 36 miljoen getallen. Daarom pakken de meeste formaten hun getallen slim in, en het formaat zegt ook hoe je ze weer uitpakt. Gaat er één getal kapot, dan merk je dat. In de kop kan het programma het hele bestand niet meer openen. Midden in een foto zie je een strook rare kleuren. De rest van de foto is vaak nog goed.", "A photo of twelve million dots is 36 million numbers when it is not packed. That is why most formats pack their numbers cleverly, and the format also says how to unpack them. If one number breaks, you notice. In the header, the program can no longer open the whole file. In the middle of a photo you see a strip of strange colours. The rest of the photo is often still fine."],
      bouwer: ["Inpakken heet compressie. Een JPG-foto van twaalf miljoen pixels is een paar miljoen bytes in plaats van 36 miljoen. Omdat elke byte afhangt van de bytes ervoor, verpest één kapotte byte ook alles wat erna komt, tot het volgende vaste punt in het bestand.", "Packing is called compression. A JPG photo of twelve million pixels is a few million bytes instead of 36 million. Because each byte depends on the bytes before it, one broken byte also spoils everything after it, up to the next fixed point in the file."],
      maker: ["Ingepakte formaten zijn kwetsbaar: één verkeerde bit in een JPG verschuift de kleuren tot de volgende herstartmarkering. Daarom bewaren veel formaten een controlegetal (checksum) per blok, zoals PNG en zip. Klopt dat niet, dan weigert het programma het blok in plaats van onzin te tonen.", "Packed formats are fragile: one wrong bit in a JPG shifts the colours up to the next restart marker. That is why many formats store a check number (checksum) per block, like PNG and zip. If it does not match, the program refuses the block instead of showing nonsense."]
    },
    {
      kop: ["De naam achter de punt", "The name after the dot"],
      tekst: ["Een bestandsnaam eindigt vaak op een punt en een paar letters, zoals vakantie.jpg of brief.txt. Aan dat stukje ziet je laptop welk programma het bestand moet openen. Maar het verandert niets aan de getallen erin. Noem je een foto brief.txt, dan blijft het een foto. Een tekstprogramma laat dan alleen rare tekens zien. De naam zit dus aan de buitenkant, zoals een sticker op een doos.", "A file name often ends in a dot and a few letters, such as holiday.jpg or letter.txt. From that little part your laptop sees which program should open the file. But it changes nothing about the numbers inside. If you call a photo letter.txt, it stays a photo. A text program then only shows strange characters. So the name is on the outside, like a sticker on a box."],
      bouwer: ["Dat stukje heet de extensie. Het besturingssysteem gebruikt het om een programma te kiezen, het programma zelf kijkt vaak naar de eerste getallen van het bestand. Kwaadwillenden misbruiken dat: een bestand dat foto.jpg.exe heet, lijkt een foto als je laptop de laatste extensie verbergt, maar is een programma dat start als je erop klikt.", "That little part is called the extension. The operating system uses it to choose a program, the program itself often looks at the first numbers of the file. Attackers misuse that: a file called photo.jpg.exe looks like a photo if your laptop hides the last extension, but it is a program that starts when you click it."],
      maker: ["De extensie is metadata in de naam; het MIME-type dat een webserver meestuurt is een tweede, losse aanduiding. Programma’s herkennen het echte formaat aan magic bytes, zoals FF D8 FF voor JPEG. Windows verbergt standaard bekende extensies, wat dubbele extensies gevaarlijk maakt. Zet daarom de weergave van extensies aan.", "The extension is metadata in the name; the MIME type a web server sends along is a second, separate label. Programs recognise the real format by magic bytes, such as FF D8 FF for JPEG. Windows hides known extensions by default, which makes double extensions dangerous. So switch on the display of extensions."]
    }
  ],
  proef: {
    w: "bestand",
    kop: ["Proefje: één rij, drie afspraken", "Try it: one row, three agreements"],
    tekst: ["Hier staan zes getallen uit een bestand. Kies de afspraak: tekst, plaatje of geluid. De getallen blijven hetzelfde.", "Here are six numbers from a file. Choose the agreement: text, picture or sound. The numbers stay the same."],
    opdracht: ["Lees dezelfde zes getallen op alle drie de manieren.", "Read the same six numbers in all three ways."]
  },
  vragen: [
    {
      q: ["Wat bepaalt of de getallen 72, 97 en 108 letters of een kleur zijn?", "What decides whether the numbers 72, 97 and 108 are letters or a colour?"],
      opts: [
        ["De afspraak van het bestandsformaat", "The agreement of the file format"],
        ["Hoe groot de getallen zijn: klein is een letter", "How big the numbers are: small means a letter"],
        ["Hoe snel de opslag ze leest", "How fast the storage reads them"],
        ["Op welke plek in de opslag ze staan", "Where in the storage they are kept"]
      ],
      a: 0,
      why: ["Dezelfde getallen zijn letters volgens de afspraak voor tekst en een kleur volgens de afspraak voor plaatjes.", "The same numbers are letters under the agreement for text and a colour under the agreement for pictures."]
    },
    {
      q: ["Je verandert de naam foto.png in foto.mp3. Wat gebeurt er met de getallen erin?", "You change the name photo.png to photo.mp3. What happens to the numbers inside?"],
      opts: [
        ["Niets, alleen de naam is anders", "Nothing, only the name changes"],
        ["Ze worden een liedje", "They become a song"],
        ["Ze worden kleiner ingepakt", "They get packed smaller"],
        ["Ze worden letters van tekst", "They become letters of text"]
      ],
      a: 0,
      why: ["De naam is een hint voor welke app het opent. De getallen blijven een plaatje, dus een muziekapp snapt er niets van.", "The name is a hint for which app opens it. The numbers stay a picture, so a music app makes no sense of them."]
    },
    {
      q: ["Hoe weet een programma dat een bestand een plaatje is, ook als de naam niet klopt?", "How does a program know a file is a picture, even when the name is wrong?"],
      opts: [
        ["Aan de vaste getallen aan het begin", "From the fixed numbers at the start"],
        ["Aan de kleur van het eerste puntje", "From the colour of the first dot"],
        ["Aan hoe groot het bestand is", "From how big the file is"],
        ["Aan de dag waarop het gemaakt is", "From the day it was made"]
      ],
      a: 0,
      why: ["De kop van een bestand begint met een vast herkenningsteken, zoals de acht getallen van elk PNG-plaatje.", "The header of a file starts with a fixed recognition mark, like the eight numbers of every PNG picture."]
    }
  ],
  kern: [
    ["Een bestand is een rij getallen van 0 tot en met 255, met een naam.", "A file is a row of numbers from 0 to 255, with a name."],
    ["Het bestandsformaat is de afspraak die zegt of die getallen letters, kleuren of geluid zijn.", "The file format is the agreement that says whether those numbers are letters, colours or sound."],
    ["De vaste getallen aan het begin zeggen wat voor bestand het is, ook als de naam niet klopt.", "The fixed numbers at the start say what kind of file it is, even when the name is wrong."]
  ]
});
