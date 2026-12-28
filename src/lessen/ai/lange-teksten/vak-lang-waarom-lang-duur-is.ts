import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-lang-waarom-lang-duur-is",
  titel: ["Waarom lang duur is", "Why long is expensive"],
  doel: ["Ontdek waarom het rekenwerk van aandacht sneller groeit dan de lengte van de tekst, en welke trucs het betaalbaar houden.", "Discover why the computing of attention grows faster than the length of the text, and which tricks keep it affordable."],
  leer: ["Bij aandacht vergelijkt elk woordstukje zich met alle eerdere. Twee keer zo lang betekent dus vier keer zoveel paren. Slim rekenen, het verschil tussen lezen en schrijven en het bewaren van vaste beginteksten maken lange teksten toch betaalbaar.", "With attention every token compares itself with all earlier ones. Twice as long therefore means four times as many pairs. Clever computing, the difference between reading and writing, and storing fixed opening texts still make long texts affordable."],
  kaarten: [
    {
      kop: ["Iedereen met iedereen", "Everyone with everyone"],
      tekst: ["Stel je een klas voor waarin iedereen iedereen een hand geeft. Bij tien mensen zijn dat 45 handen, bij honderd mensen bijna vijfduizend. Twee keer zoveel mensen geeft ongeveer vier keer zoveel handen. Aandacht werkt net zo: elk woordstukje vergelijkt zich met alle eerdere. Een tekst van honderdduizend woordstukjes geeft vijf miljard vergelijkingen, per laag en per kop.", "Picture a group in which everyone shakes hands with everyone. With ten people that is 45 handshakes, with a hundred people almost five thousand. Twice as many people gives about four times as many handshakes. Attention works the same way: every token compares itself with all earlier ones. A text of a hundred thousand tokens gives five billion comparisons, per layer and per head."],
      bouwer: ["De rest van het model, zoals de voedingsblokken, groeit gewoon mee met de lengte. Alleen aandacht groeit in het kwadraat.", "The rest of the model, such as the feed-forward blocks, simply grows along with the length. Only attention grows with the square."],
      maker: ["Voor n woordstukjes rekent aandacht een tabel van n × n scores uit. Het aantal paren met terugkijken is n(n+1)/2, dus voor n = 100.000 ruim 5 × 10⁹. Bij korte teksten domineren de voedingsblokken, bij heel lange teksten aandacht.", "For n tokens attention computes a table of n × n scores. The number of pairs with looking back is n(n+1)/2, so for n = 100,000 over 5 × 10⁹. With short texts the feed-forward blocks dominate, with very long texts attention."]
    },
    {
      kop: ["Slim rekenen in blokjes", "Calculating cleverly in blocks"],
      tekst: ["Die enorme tabel met scores past niet in het snelle geheugen van een rekenkaart. Een slimme rekenmethode uit 2022 knipt de tabel in blokjes, rekent elk blokje af in het snelle geheugen en houdt een lopende som bij. Zo hoeft de hele tabel nooit tegelijk te bestaan. Het rekenwerk blijft even groot, maar het gaat veel sneller. Een slimme volgorde scheelt hier meer dan een snellere chip.", "That enormous table of scores does not fit in the fast memory of a computing card. A clever method from 2022 cuts the table into blocks, finishes each block in the fast memory and keeps a running total. That way the whole table never has to exist at once. The computing stays just as large, but it goes much faster. A clever order helps more here than a faster chip."],
      bouwer: ["Op een rekenkaart is heen en weer schuiven met het grote geheugen vaak trager dan het rekenen zelf. Minder schuiven is dus winst.", "On a computing card moving back and forth with the big memory is often slower than the computing itself. Less moving is therefore a gain."],
      maker: ["Deze methode heet FlashAttention. Het trucje is een softmax die je in stukjes kunt uitrekenen: per blok houd je het maximum en de som bij en schaal je eerdere uitkomsten bij. Het geheugen groeit dan lineair in plaats van kwadratisch.", "This method is called FlashAttention. The trick is a softmax you can compute in pieces: per block you keep the maximum and the sum and rescale earlier results. The memory then grows linearly instead of quadratically."]
    },
    {
      kop: ["Lezen gaat snel, schrijven langzaam", "Reading is fast, writing is slow"],
      tekst: ["Een lange tekst inlezen gaat verrassend snel: alle woordstukjes van je document kunnen tegelijk door het model, en de rekenkaart rekent ze naast elkaar uit. Het antwoord schrijven gaat langzamer, want dat moet stukje voor stukje. Daarom duurt het even voor het eerste woord verschijnt bij een lang document, en komt de rest daarna in een vast tempo.", "Reading in a long text goes surprisingly fast: all tokens of your document can go through the model at once, and the computing card works them out side by side. Writing the answer goes slower, because that has to happen piece by piece. That is why it takes a moment for the first word to appear with a long document, and the rest then comes at a steady pace."],
      bouwer: ["Diensten rekenen daarom vaak een lagere prijs voor woordstukjes die je erin stopt dan voor woordstukjes die het model schrijft. Die twee delen hebben een eigen naam: het inlezen heet prefill en het schrijven heet decode. Snelheid meet je daarom ook met twee getallen.", "That is why services often charge a lower price for tokens you put in than for tokens the model writes. Those two parts have their own names: reading in is called prefill and writing is called decode. That is why speed is also measured with two numbers."],
      maker: ["Het inlezen heet de vulfase (prefill) en is begrensd door rekenkracht; het schrijven heet decoderen en is begrensd door geheugensnelheid. Servers mengen beide slim, zodat de kaart steeds iets nuttigs doet.", "The reading in is called the prefill and is limited by computing power; the writing is called decoding and is limited by memory speed. Servers mix both cleverly, so that the card is always doing something useful."]
    },
    {
      kop: ["Een vast begin bewaren", "Keeping a fixed beginning"],
      tekst: ["Veel vragen beginnen met dezelfde tekst: een lange instructie voor een hulp, een handboek, of het eerdere deel van een gesprek. Waarom zou het model dat elke keer opnieuw inlezen? Diensten bewaren daarom het geheugen van zo’n vast begin een tijdje. Komt er een nieuwe vraag met precies hetzelfde begin, dan pakken ze dat geheugen erbij en lezen alleen het nieuwe stuk in.", "Many questions start with the same text: a long instruction for a helper, a manual, or the earlier part of a conversation. Why should the model read that in again every time? So services keep the memory of such a fixed beginning for a while. If a new question comes with exactly the same beginning, they take that memory and only read in the new part."],
      bouwer: ["Dat scheelt tijd en geld. Diensten geven vaak flinke korting op woordstukjes uit zo’n bewaard begin. Het werkt alleen als het begin letterlijk gelijk is. Zet daarom de vaste instructie vooraan en wat steeds verandert achteraan.", "That saves time and money. Services often give a large discount on tokens from such a stored beginning. It only works if the beginning is exactly the same. So put the fixed instruction at the front and whatever changes at the back."],
      maker: ["Dit heet promptcaching. Het werkt alleen bij een begin dat tot op het woordstukje gelijk is, omdat elk woordstukje van alles ervoor afhangt. Zet daarom wat vaststaat vooraan en wat verandert achteraan.", "This is called prompt caching. It only works with a beginning that is identical down to the token, because every token depends on everything before it. So put what is fixed at the front and what changes at the back."]
    },
    {
      kop: ["Wat dit betekent voor jou", "What this means for you"],
      tekst: ["Een groot contextvenster is handig: je kunt een heel rapport of een stapel mails in één keer meegeven. Maar het kost meer, het gaat trager, en het model let niet overal even goed op. Plak dus niet alles erin omdat het kan. Kies wat ertoe doet, of laat een hulp eerst de passende stukken zoeken. Vijf goede bladzijden geven vaak een beter antwoord dan een hele map.", "A large context window is handy: you can include a whole report or a pile of emails at once. But it costs more, it is slower, and the model does not pay equally good attention everywhere. So do not paste everything in just because you can. Choose what matters, or let a helper first find the relevant pieces. Five good pages often give a better answer than a whole folder."],
      bouwer: ["Opzoeken voor je antwoordt, waarbij een systeem eerst de juiste stukken uit een grote verzameling haalt, is vaak goedkoper dan alles in het venster stoppen.", "Looking up before you answer, where a system first fetches the right pieces from a large collection, is often cheaper than putting everything in the window."],
      maker: ["Een vuistregel: de kosten van een vraag zijn ongeveer het aantal ingelezen woordstukjes keer de prijs voor invoer, plus het aantal geschreven woordstukjes keer de hogere prijs voor uitvoer. Bij lange documenten domineert de invoer, en daar helpt bewaren van een vast begin het meest.", "A rule of thumb: the cost of a question is roughly the number of tokens read in times the price for input, plus the number of tokens written times the higher price for output. With long documents the input dominates, and that is where keeping a fixed beginning helps most."]
    }
  ],
  proef: {
    w: "ai-binnen-p-lang",
    kop: ["Snel of traag?", "Fast or slow?"],
    tekst: ["Welke dingen gaan bij een taalmodel snel of goedkoop, en welke kosten juist veel tijd of geld?", "Which things are fast or cheap with a language model, and which cost a lot of time or money?"],
    opdracht: ["Zet alle zes goed.", "Get all six right."]
  },
  vragen: [
    {
      q: ["De tekst wordt twee keer zo lang. Hoeveel meer paren vergelijkt aandacht dan ongeveer?", "The text becomes twice as long. About how many more pairs does attention compare then?"],
      opts: [
        ["Vier keer zoveel", "Four times as many"],
        ["Twee keer zoveel", "Twice as many"],
        ["Evenveel, het model is slim", "The same, the model is clever"],
        ["Acht keer zoveel, want er zijn lagen", "Eight times as many, because there are layers"]
      ],
      a: 0,
      why: ["Elk woordstukje vergelijkt zich met alle eerdere: dat groeit in het kwadraat.", "Every token compares itself with all earlier ones: that grows with the square."]
    },
    {
      q: ["Waarom duurt het even voor het eerste woord verschijnt bij een lang document?", "Why does it take a moment for the first word to appear with a long document?"],
      opts: [
        ["Het model moet eerst het hele document inlezen", "The model must first read in the whole document"],
        ["Het model leest het document woord voor woord hardop", "The model reads the document aloud word by word"],
        ["De dienst controleert het document met de hand", "The service checks the document by hand"],
        ["Het eerste woord is altijd het moeilijkste", "The first word is always the hardest"]
      ],
      a: 0,
      why: ["Inlezen gaat in één keer, maar bij een lang document is dat toch veel werk.", "Reading in happens in one go, but with a long document that is still a lot of work."]
    },
    {
      q: ["Wat helpt om lange teksten goedkoper te maken?", "What helps to make long texts cheaper?"],
      opts: [
        ["Een vast begin vooraan zetten en laten bewaren", "Putting a fixed beginning at the front and having it stored"],
        ["Eerst de passende stukken laten opzoeken", "Having the relevant pieces looked up first"],
        ["Elke vraag met een ander begin starten", "Starting every question with a different beginning"],
        ["Alles in één gesprek blijven doen", "Keeping everything in one conversation"]
      ],
      a: [0, 1],
      why: ["Bewaren en gericht opzoeken scheelt woordstukjes die opnieuw ingelezen moeten worden.", "Storing and targeted lookup save tokens that would have to be read in again."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Aandacht vergelijkt elk woordstukje met alle eerdere: dat groeit in het kwadraat.", "Attention compares every token with all earlier ones: that grows with the square."],
    ["Inlezen gaat tegelijk en snel, schrijven stukje voor stukje.", "Reading in happens at once and fast, writing piece by piece."],
    ["Een vast begin bewaren en gericht opzoeken maken lange teksten goedkoper.", "Keeping a fixed beginning and targeted lookup make long texts cheaper."]
  ]
});
