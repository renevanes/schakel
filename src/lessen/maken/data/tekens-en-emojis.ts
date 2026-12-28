import { les } from '../../les.ts';

export default les({
  slug: "data-tekens-en-emojis",
  titel: ["Alle tekens en emoji’s ter wereld", "All characters and emojis in the world"],
  doel: ["Ontdek hoe een computer letters, accenten, andere schriften en emoji’s opslaat met Unicode en UTF-8.", "Discover how a computer stores letters, accents, other scripts and emojis with Unicode and UTF-8."],
  leer: ["Unicode geeft elk teken ter wereld een eigen getal, en UTF-8 slaat gewone letters kort op in één byte en zeldzamere tekens in meer bytes.", "Unicode gives every character in the world its own number, and UTF-8 stores ordinary letters compactly in one byte and rarer characters in more bytes."],
  kaarten: [
    {
      kop: ["Van 128 letters naar de hele wereld", "From 128 letters to the whole world"],
      tekst: ["De eerste computers gebruikten één korte lijst van 128 tekens: hoofdletters, kleine letters, cijfers en wat leestekens. Genoeg voor Engels, maar een é, een € of een Chinees teken paste er niet in. Verschillende landen maakten daarom eigen lijsten, waardoor een tekst uit het ene land in een ander land vol rare tekens stond. Een bericht lezen was dan net zoiets als puzzelen.", "The first computers used one short list of 128 characters: capital letters, small letters, digits and a few punctuation marks. Enough for English, yet an é, a € or a Chinese character did not fit. Different countries therefore made their own lists, so a text from one country turned into strange symbols in another. Reading a message was then rather like solving a puzzle."],
      bouwer: ["Die eerste lijst heet ASCII en gebruikt 7 bits (128 plekken). Later kwamen er tientallen uitgebreide 8-bits tabellen naast elkaar: hetzelfde getal betekende in West-Europa een é en in Griekenland een heel andere letter.", "That first list is called ASCII and uses 7 bits (128 places). Later dozens of extended 8-bit tables existed side by side: the same number meant an é in Western Europe and a completely different letter in Greece."],
      maker: ["Het geknoei met losse tekensets leverde onleesbare tekst op (mojibake) zodra verzender en ontvanger een andere tabel kozen. Eén wereldwijde afspraak was nodig om elk schrift eenduidig op te slaan.", "Juggling separate character sets produced unreadable text (mojibake) whenever sender and receiver picked different tables. One worldwide agreement was needed to store every script unambiguously."]
    },
    {
      kop: ["Eén grote lijst: Unicode", "One big list: Unicode"],
      tekst: ["De oplossing heet Unicode: één wereldwijde lijst waarin elk teken één vast nummer krijgt. De letter A is 65, de é is 233, het euroteken is 8364 en een Chinees teken heeft een eigen nummer nog verderop. Er is ruimte voor meer dan een miljoen tekens, zodat vrijwel elk schrift ter wereld erin past. Jouw naam klopt dus overal, ook met een streepje of puntjes erop.", "The solution is called Unicode: one worldwide list in which every character gets one fixed number. The letter A is 65, é is 233, the euro sign is 8,364 and a Chinese character has its own number further on. There is room for over a million characters, so almost every script in the world fits in. So your name is right everywhere, even with an accent or dots on it."],
      bouwer: ["In Unicode schrijf je zo’n nummer als U+ gevolgd door een hexadecimaal getal, zoals U+0041 voor A en U+20AC voor €. Alle apparaten ter wereld gebruiken dezelfde nummers, van telefoon tot webserver.", "In Unicode you write such a number as U+ followed by a hexadecimal number, like U+0041 for A and U+20AC for €. All devices worldwide use the same numbers, from phone to web server."],
      maker: ["Unicode scheidt het tekennummer (codepunt) van de manier waarop je het als bytes opslaat. De standaard legt ook regels vast voor rechts-naar-links schrijven (zoals Arabisch) en voor tekens die samen één symbool vormen.", "Unicode separates the character number (code point) from how you store it as bytes. The standard also sets rules for right-to-left writing (such as Arabic) and for characters that combine into one symbol."]
    },
    {
      kop: ["Slim opslaan met UTF-8", "Smart storage with UTF-8"],
      tekst: ["Als elk teken altijd vier bytes kostte, zou elk Engels of Nederlands tekstbestand vier keer zo groot worden. Daarom gebruikt bijna het hele internet UTF-8. Gewone letters zoals A en e kosten maar één byte, een é kost twee bytes, een euroteken drie en een emoji vier. Zo blijft gewone tekst klein en past toch alles erin. Je merkt er zelf niets van.", "If every character always took four bytes, every English or Dutch text file would become four times as big. That is why almost the entire internet uses UTF-8. Ordinary letters like A and e take just one byte, an é takes two bytes, a euro sign three and an emoji four. That keeps ordinary text small while still fitting everything in. You notice nothing of it yourself."],
      bouwer: ["Aan de eerste bits van een byte ziet de computer meteen of het teken uit één, twee, drie of vier bytes bestaat. Omdat de eerste 128 tekens precies gelijk zijn aan ASCII, blijft elke oude Engelstalige tekst meteen leesbaar in UTF-8.", "From the first bits of a byte the computer sees straight away whether the character takes one, two, three or four bytes. Because the first 128 characters match ASCII exactly, every old English text stays readable straight away in UTF-8."],
      maker: ["UTF-8 is zelfsynchroniserend: vervolgbytes beginnen altijd met de bits 10, terwijl een startbyte met 0, 110, 1110 of 11110 begint. Raakt er één byte kwijt, dan vindt de lezer bij het volgende teken direct de grens terug.", "UTF-8 is self-synchronising: continuation bytes always start with bits 10, while a start byte starts with 0, 110, 1110 or 11110. If one byte is lost, the reader finds the boundary again right at the next character."]
    },
    {
      kop: ["Waarom een emoji er anders uitziet op een andere telefoon", "Why an emoji looks different on another phone"],
      tekst: ["Een emoji is voor de computer geen foto die je verstuurt, maar gewoon één nummer uit Unicode. Je telefoon stuurt alleen dat nummer over internet. De telefoon van de ontvanger kijkt in zijn eigen tekeningenboek en tekent zijn eigen versie op het scherm. Daarom ziet dezelfde emoji er op twee merken telefoons net iets anders uit. Het nummer is wel precies gelijk.", "To a computer an emoji is not a photo you send, but simply one number from Unicode. Your phone sends only that number over the internet. The receiver’s phone looks in its own picture book and draws its own version on the screen. That is why the same emoji looks slightly different on two brands of phone. The number is exactly the same, though."],
      bouwer: ["Sommige emoji’s zijn opgebouwd uit meerdere Unicode-nummers achter elkaar: een basisplaatje plus een kleurcode of een koppelteken om een gezin te vormen. Kent een oude telefoon de nieuwe code nog niet, dan zie je een leeg rechthoekje.", "Some emojis are built from several Unicode numbers in a row: a base picture plus a colour code or a joining mark to form a family. If an old phone does not know the new code yet, you see a blank rectangle."],
      maker: ["Het ontwerp van letters en emoji’s zit in een lettertype (font) op het apparaat. Unicode bepaalt alleen de betekenis van het codepunt, niet de precieze tekening. Dat scheelt miljoenen bytes aan verkeer, omdat je geen plaatjes hoeft mee te sturen.", "The design of letters and emojis lives in a font on the device. Unicode defines only the meaning of the code point, not the exact drawing. That saves millions of bytes of traffic, because you do not need to send pictures along."]
    },
    {
      kop: ["Reken het na: hoeveel bytes?", "Work it out: how many bytes?"],
      tekst: ["Het woord café heeft vier tekens. De c, a en f kosten elk één byte, de é kost er twee: samen 5 bytes. Zet er een euroteken achter en het zijn er 8. Een duimpje-emoji erbij maakt 12. Vier tekens kunnen dus heel verschillende maten hebben. Dat merk je als ergens maar een beperkt aantal in past: met emoji’s erbij is je bericht eerder vol dan je dacht.", "The word café has four characters. The c, a and f cost one byte each, the é costs two: 5 bytes in total. Put a euro sign after it and it is 8. A thumbs-up emoji added makes 12. So four characters can have very different sizes. You notice this when only a limited amount fits somewhere: with emojis your message is full sooner than you thought."],
      bouwer: ["Daarom tellen sommige apps verkeerd hoeveel tekens je nog mag typen: ze tellen bytes in plaats van tekens. Een emoji telt dan voor twee of vier.", "That is why some apps count wrongly how many characters you still may type: they count bytes instead of characters. An emoji then counts as two or four."],
      maker: ["UTF-8 begint een teken van meerdere bytes met een byte die zegt hoeveel er volgen (110xxxxx voor twee, 1110xxxx voor drie, 11110xxx voor vier). De volgbytes beginnen altijd met 10, zodat je ook halverwege een tekst het begin van een teken terugvindt.", "UTF-8 starts a multi-byte character with a byte that says how many follow (110xxxxx for two, 1110xxxx for three, 11110xxx for four). The following bytes always start with 10, so you can find the start of a character even in the middle of a text."]
    },
    {
      kop: ["Eén plaatje van meerdere stukjes", "One picture from several pieces"],
      tekst: ["Sommige emoji’s zijn eigenlijk meerdere tekens die aan elkaar geplakt worden. Een gezinnetje is een vader, een moeder en een kind, met een onzichtbaar lijmteken ertussen. Een telefoon die het kent, tekent er één plaatje van. Een oude telefoon laat de losse figuurtjes naast elkaar zien. Wis je zo’n plaatje, dan verdwijnt soms eerst één gezichtje, en pas daarna de rest.", "Some emoji are really several characters glued together. A family is a father, a mother and a child, with an invisible glue character in between. A phone that knows it draws one picture from it. An old phone shows the separate figures side by side. If you delete such a picture, sometimes one little face disappears first, and only then the rest."],
      bouwer: ["Een huidskleur werkt ook zo: een gewone duim, gevolgd door een teken voor de kleur. Daarom telt een berichtenapp soms meer tekens dan je ziet. Eén zichtbaar plaatje kan zeven tekens en meer dan twintig bytes zijn. Voor wie programmeert is dat een valkuil: de lengte van een tekst is niet hetzelfde als wat je ziet.", "A skin tone works the same way: an ordinary thumb, followed by a character for the colour. That is why a messaging app sometimes counts more characters than you see. One visible picture can be seven characters and more than twenty bytes. For programmers that is a pitfall: the length of a text is not the same as what you see."],
      maker: ["Dit zijn ZWJ-reeksen (zero width joiner, U+200D) en modifiers voor huidskleur (U+1F3FB tot U+1F3FF). Wat je ziet heet een grafeemcluster. In JavaScript telt length UTF-16-code-units; voor zichtbare tekens gebruik je Intl.Segmenter. Het Unicode-consortium beslist welke reeksen officieel zijn.", "These are ZWJ sequences (zero width joiner, U+200D) and skin tone modifiers (U+1F3FB to U+1F3FF). What you see is called a grapheme cluster. In JavaScript length counts UTF-16 code units; for visible characters you use Intl.Segmenter. The Unicode Consortium decides which sequences are official."]
    },
    {
      kop: ["Rare tekens in plaats van letters", "Odd characters instead of letters"],
      tekst: ["Soms zie je in een mail of op een website café staan als iets met een A met een golfje en een vreemd teken. Dat gebeurt als de computer die de tekst leest, een andere lijst gebruikt dan de computer die hem schreef. De twee bytes van de é worden dan gelezen als twee losse tekens uit een oude lijst. De tekst zelf is dus niet kapot: open je hem met de goede lijst, dan staat er weer café.", "Sometimes in an email or on a website you see café written as something with an A with a tilde and an odd character. That happens when the computer reading the text uses a different list than the computer that wrote it. The two bytes of the é are then read as two separate characters from an old list. So the text itself is not broken: open it with the right list, and it says café again."],
      bouwer: ["Het is dus niet kapot, alleen verkeerd vertaald. Daarom zet een website bovenaan zijn pagina welke lijst hij gebruikt. Vrijwel alle sites gebruiken nu dezelfde lijst, en daardoor gebeurt het steeds minder. Je ziet het nog bij oude bestanden en bij programma’s die tekst uit een oud systeem overnemen.", "So it is not broken, just translated wrongly. That is why a website states at the top of its page which list it uses. Almost all sites now use the same list, and that is why it happens less and less. You still see it with old files and with programs that take over text from an old system."],
      maker: ["Dit heet mojibake. De é is in UTF-8 de bytes C3 A9; gelezen als Windows-1252 of Latin-1 geeft dat Ã en ©. Een pagina meldt de codering met meta charset of de Content-Type-kop. Ruim 98 procent van alle websites gebruikt UTF-8.", "This is called mojibake. The é in UTF-8 is the bytes C3 A9; read as Windows-1252 or Latin-1 that gives Ã and ©. A page states its encoding with meta charset or the Content-Type header. Over 98 percent of all websites use UTF-8."]
    }
  ],
  proef: {
    w: "data-tekens",
    kop: ["Proefje: tekens en hun bytes", "Try it: characters and their bytes"],
    tekst: ["Tik op alle vijf de tekens en bekijk hun Unicode-nummer en hoeveel bytes ze in UTF-8 innemen.", "Tap all five characters and see their Unicode number and how many bytes they take in UTF-8."],
    opdracht: ["Bekijk alle vijf de tekens.", "Inspect all five characters."]
  },
  vragen: [
    {
      q: ["Waarom ziet dezelfde emoji er op een andere telefoon soms iets anders uit?", "Why does the same emoji sometimes look slightly different on another phone?"],
      opts: [
        ["Alleen het Unicode-nummer gaat mee; elke telefoon tekent het zelf", "Only the Unicode number is sent; every phone draws it itself"],
        ["Het internet verkleint de foto onderweg en verandert de kleuren", "The internet shrinks the photo on the way and changes the colours"],
        ["Elke telefoon geeft emoji’s een ander Unicode-nummer", "Every phone gives emojis a different Unicode number"],
        ["Een emoji wordt steeds opnieuw door een AI getekend", "An emoji is drawn from scratch by an AI every time"]
      ],
      a: 0,
      why: ["Unicode legt alleen het nummer en de betekenis vast; het uiterlijk staat in het lettertype van je toestel.", "Unicode defines only the number and meaning; the look sits in your device’s font."]
    },
    {
      q: ["Waarom gebruikt het internet liever UTF-8 dan altijd vier bytes per teken?", "Why does the internet prefer UTF-8 over always using four bytes per character?"],
      opts: [
        ["Gewone letters blijven één byte klein, terwijl elk teken toch past", "Ordinary letters stay one byte small, while every character still fits"],
        ["In UTF-8 heeft elke letter precies hetzelfde nummer als een emoji", "In UTF-8 every letter has the exact same number as an emoji"],
        ["Omdat vier bytes niet over een glasvezelkabel verstuurd kunnen worden", "Because four bytes cannot be sent over a fibre cable"],
        ["UTF-8 laat alle accenten en vreemde tekens automatisch weg", "UTF-8 leaves out all accents and foreign characters automatically"]
      ],
      a: 0,
      why: ["UTF-8 bespaart veel ruimte bij gewone tekst en ondersteunt toch heel Unicode.", "UTF-8 saves a lot of space for ordinary text while still supporting all of Unicode."]
    },
    {
      q: ["Wat gebeurt er als twee computers een verschillende tekentabel gebruiken voor dezelfde bytes?", "What happens when two computers use a different character table for the same bytes?"],
      opts: [
        ["Dezelfde getallen verschijnen op het scherm als verkeerde tekens", "The same numbers appear on screen as the wrong characters"],
        ["Het bestand wordt vanzelf gewist van de opslag", "The file is automatically erased from storage"],
        ["De computer zet de tekst altijd foutloos om naar Unicode", "The computer always converts the text cleanly to Unicode"],
        ["De getallen in het bestand veranderen vanzelf in nullen", "The numbers in the file change into zeros by themselves"]
      ],
      a: 0,
      why: ["Zonder dezelfde afspraak vertaalt elke computer een getal naar een ander teken.", "Without the same agreement each computer translates a number into a different character."]
    }
  ],
  kern: [
    ["Unicode geeft elk teken en elke emoji ter wereld één vast nummer in één gedeelde lijst.", "Unicode gives every character and emoji in the world one fixed number in one shared list."],
    ["UTF-8 slaat gewone letters op in één byte en gebruikt twee tot vier bytes voor accenten, andere schriften en emoji’s.", "UTF-8 stores ordinary letters in one byte and uses two to four bytes for accents, other scripts and emojis."],
    ["Alleen het Unicode-nummer reist mee; elk apparaat tekent uit zijn eigen lettertype hoe de emoji eruitziet.", "Only the Unicode number travels; each device draws how the emoji looks from its own font."]
  ]
});
