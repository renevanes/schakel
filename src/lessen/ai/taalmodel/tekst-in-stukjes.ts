import { les } from '../../les.ts';

export default les({
  slug: "ai-tekst-in-stukjes",
  titel: ["Tekst in stukjes", "Text in pieces"],
  doel: ["Zie hoe een taalmodel een zin in stukjes knipt en elk stukje een nummer geeft, voordat het iets kan uitrekenen.", "See how a language model cuts a sentence into pieces and gives each piece a number, before it can calculate anything."],
  leer: ["Een taalmodel rekent niet met letters, maar met genummerde stukjes tekst: tokens.", "A language model does not calculate with letters, but with numbered pieces of text: tokens."],
  kaarten: [
    {
      kop: ["Een computer kan niet lezen", "A computer cannot read"],
      tekst: ["Een taalmodel is een netwerk dat rekent, net als het fietsmodel. Maar het krijgt tekst, en met letters kun je niet vermenigvuldigen. Daarom moet tekst eerst getallen worden. De eerste stap is: knip de tekst in stukjes. Elk stukje krijgt daarna een vast nummer. Dat knippen gebeurt nog voor het netwerk iets doet, door een los programma met een vaste lijst. Aan het eind gaat het andersom: het model geeft een nummer, en jij ziet weer tekst.", "A language model is a network that calculates, just like the cycling model. But it gets text, and you cannot multiply letters. So text first has to become numbers. The first step is: cut the text into pieces. Each piece then gets a fixed number. That cutting happens before the network does anything, by a separate program with a fixed list. At the end it goes the other way: the model gives a number, and you see text again."],
      bouwer: ["Een taalmodel werkt alleen met getallen. Het programma dat tekst in stukjes knipt en nummert, heet de tokenizer. De stukjes heten tokens. Dit gebeurt vóór het netwerk begint te rekenen.", "A language model only works with numbers. The program that cuts text into pieces and numbers them is called the tokenizer. The pieces are called tokens. This happens before the network starts calculating."],
      maker: ["De tokenizer zet een tekenreeks om in een rij gehele getallen (token-id’s). Elke id wijst naar een rij in de embeddingtabel. De tokenizer wordt los van het model gemaakt, en hoort daarna vast bij dat model.", "The tokenizer turns a string of characters into a row of integers (token ids). Each id points to a row in the embedding table. The tokenizer is made separately from the model, and then belongs to that model for good."]
    },
    {
      kop: ["Waarom niet per letter?", "Why not per letter?"],
      tekst: ["Je kunt elke letter een nummer geven: a is 1, b is 2, enzovoort. Dan wordt een zin heel lang: elke letter is een stap voor het model. Je kunt ook elk woord een nummer geven. Maar er zijn miljoenen woorden, met alle vervoegingen en namen erbij, en elk nieuw woord zou het model niet kennen. Stukjes zitten ertussenin. Vaak voorkomende woorden blijven heel, de rest valt uiteen.", "You can give every letter a number: a is 1, b is 2, and so on. Then a sentence becomes very long: every letter is a step for the model. You can also give every word a number. But there are millions of words, with all their forms and names, and the model would not know any new word. Pieces sit in between. Common words stay whole, the rest falls apart."],
      bouwer: ["Per letter: een kleine lijst, maar lange rijen en dus veel rekenwerk. Per woord: korte rijen, maar een enorme lijst en onbekende woorden. Stukjes (subwoorden) geven een lijst van zo’n 30.000 tot 200.000 tokens.", "Per letter: a small list, but long rows and so a lot of calculation. Per word: short rows, but a huge list and unknown words. Pieces (subwords) give a list of about 30,000 to 200,000 tokens."],
      maker: ["Het rekenwerk van aandacht groeit met het kwadraat van de lengte, dus letters zijn duur. Een woordenschat met alle woorden is te groot voor de embeddingtabel. Subwoordtokenizers zoals BPE vinden een goed midden en kunnen elk woord schrijven uit kleinere stukken.", "The calculation for attention grows with the square of the length, so letters are expensive. A vocabulary with every word is too big for the embedding table. Subword tokenizers such as BPE find a good middle and can spell any word from smaller pieces."]
    },
    {
      kop: ["Hoe de stukjes gekozen worden", "How the pieces are chosen"],
      tekst: ["De makers laten een programma, de tekstknipper (tokenizer), door heel veel tekst lopen. Het begint met losse letters. Dan zoekt het welke twee stukjes het vaakst naast elkaar staan, zoals d en e, en maakt daar één nieuw stukje van: de. Dat herhaalt het tienduizenden keren. Vaak gebruikte woorden worden zo één stukje. Zeldzame woorden blijven uit een paar stukjes bestaan.", "The makers run a program, the text cutter (tokenizer), over a huge amount of text. It starts with single letters. Then it looks for which two pieces sit next to each other most often, like t and h, and makes one new piece of them: th. It repeats that tens of thousands of times. Frequently used words become one piece this way. Rare words stay made of a few pieces."],
      bouwer: ["Deze methode heet byte pair encoding (BPE): het vaakste paar wordt steeds samengevoegd. Hoe vaker een woord voorkomt, hoe groter de kans dat het één token wordt. Een spatie hoort vaak bij het woord erna.", "This method is called byte pair encoding (BPE): the most common pair is merged again and again. The more often a word occurs, the more likely it is to become one token. A space often belongs to the word after it."],
      maker: ["BPE begint bij bytes, zodat elk teken uit elke taal te schrijven is. Bij elke stap wordt het vaakste aangrenzende paar een nieuw token, tot de gewenste grootte van de woordenschat bereikt is. Talen met weinig trainingstekst krijgen zo langere tokenrijen, en betalen per zin meer.", "BPE starts from bytes, so every character in every language can be written. At each step the most common neighbouring pair becomes a new token, until the desired vocabulary size is reached. Languages with little training text thus get longer token rows, and pay more per sentence."]
    },
    {
      kop: ["Een voorbeeld", "An example"],
      tekst: ["De zin De kat slaapt. wordt bijvoorbeeld vier stukjes: De, kat, slaapt en de punt. Het lange woord Ongelooflijk! wordt geknipt in Onge, loof, lijk en het uitroepteken. Het model krijgt geen letters, maar alleen de nummers, zoals 812, 4120, 9031 en 13. Welk nummer bij welk stukje hoort, staat in een vaste lijst. Het nummer zelf betekent niets, net zoals een kluisnummer niets zegt over wat erin ligt.", "The sentence The cat sleeps. becomes for example four pieces: The, cat, sleeps and the full stop. The long word Unbelievable! is cut into Un, belie, vable and the exclamation mark. The model gets no letters, only the numbers, like 464, 3797, 46542 and 13. Which number belongs to which piece is in a fixed list. The number itself means nothing, just as a locker number says nothing about what is inside."],
      bouwer: ["Elke token heeft een id in de woordenschat. Dezelfde token krijgt altijd dezelfde id: de punt is in ons voorbeeld steeds 13. De getallen zelf betekenen niets; het zijn alleen huisnummers in de lijst.", "Every token has an id in the vocabulary. The same token always gets the same id: in our example the full stop is always 13. The numbers themselves mean nothing; they are only house numbers in the list."],
      maker: ["Een id is een index, geen hoeveelheid: token 4120 is niet groter dan token 812. Daarom zet het model elke id eerst om in een rij geleerde getallen (een embedding). Pas daarmee kan het rekenen met betekenis.", "An id is an index, not a quantity: token 4120 is not bigger than token 812. That is why the model first turns each id into a row of learned numbers (an embedding). Only then can it calculate with meaning."]
    },
    {
      kop: ["Wat je ervan merkt", "What you notice of it"],
      tekst: ["Omdat een taalmodel stukjes ziet en geen letters, gaat het soms mis met letters tellen. Vraag hoeveel keer de e in aardbeien staat, en het antwoord kan fout zijn. Ook de lengte van wat een chatbot kan onthouden en wat een gesprek kost, tellen de makers in stukjes. Een Nederlands woord is gemiddeld ongeveer anderhalf stukje. Een spatie telt vaak mee.", "Because a language model sees pieces and not letters, it sometimes goes wrong with counting letters. Ask how many times the r is in strawberry, and the answer can be wrong. The makers also count how much a chatbot can remember and what a conversation costs in pieces. An English word is on average about one and a third pieces. A space often counts too."],
      bouwer: ["Het contextvenster en de prijs van een taalmodel worden in tokens gemeten. Letters tellen, woorden achterstevoren schrijven en rijmen zijn lastig, omdat de letters binnen een token voor het model niet los te zien zijn.", "The context window and the price of a language model are measured in tokens. Counting letters, writing words backwards and rhyming are hard, because the letters inside a token are not separately visible to the model."],
      maker: ["Getallen worden ook in stukken geknipt, bijvoorbeeld 2026 als 202 en 6. Daardoor is rekenen met lange getallen lastig voor een taalmodel. Nieuwe modellen knippen getallen per cijfer of laten een rekenprogramma het werk doen.", "Numbers are also cut into pieces, for example 2026 as 202 and 6. That makes calculating with long numbers hard for a language model. Newer models cut numbers per digit or let a calculator program do the work."]
    },
    {
      kop: ["Niet elke taal even goedkoop", "Not every language equally cheap"],
      tekst: ["De tekstknipper leert zijn stukjes van de tekst die de makers hem geven, en dat is vaak vooral Engels. Engelse woorden worden daardoor vaak één stukje. Nederlandse woorden worden vaker in twee of drie stukjes geknipt, en talen met een ander schrift soms in nog veel meer. Dezelfde zin kost dan meer stukjes. Wie veel tekst laat verwerken, merkt dat aan de rekening.", "The text cutter learns its pieces from the text the makers give it, and that is often mostly English. English words therefore often become one piece. Dutch words are cut into two or three pieces more often, and languages with a different script sometimes into many more. The same sentence then costs more pieces. Anyone who has a lot of text processed notices it on the bill."],
      bouwer: ["Meer stukjes betekent: het venster loopt sneller vol, het antwoord duurt langer en het kost meer. Een zin in het Nederlands kost vaak zo’n kwart tot de helft meer stukjes dan dezelfde zin in het Engels.", "More pieces means: the window fills up sooner, the answer takes longer and it costs more. A sentence in Dutch often costs about a quarter to half more pieces than the same sentence in English."],
      maker: ["Onderzoek naar tokenizers liet zien dat sommige talen voor dezelfde inhoud meerdere keren zoveel tokens nodig hebben als Engels. Nieuwere tokenizers worden daarom op een bredere mix van talen getraind en hebben een grotere woordenlijst.", "Research on tokenizers showed that some languages need several times as many tokens as English for the same content. Newer tokenizers are therefore trained on a broader mix of languages and have a bigger vocabulary."]
    },
    {
      kop: ["Getallen in stukjes", "Numbers in pieces"],
      tekst: ["Ook getallen worden geknipt. 2026 kan één stukje zijn, maar 48213 wordt misschien 482 en 13. Dat maakt rekenen lastig: het model ziet niet netjes eenheden, tientallen en honderdtallen onder elkaar, zoals jij bij een som op papier. Daarom rekenen chatbots soms fout met grote getallen. Moet het precies zijn, vraag dan of het er een rekenmachine of een programmaatje bij pakt. Dat kunnen veel chatbots tegenwoordig.", "Numbers are cut too. 2026 can be one piece, but 48213 may become 482 and 13. That makes calculating hard: the model does not see units, tens and hundreds neatly lined up, as you do with a sum on paper. That is why chatbots sometimes calculate wrongly with big numbers. If it has to be exact, ask it to use a calculator or a small program. Many chatbots can do that nowadays."],
      bouwer: ["Nieuwere tekstknippers knippen getallen daarom altijd op dezelfde manier: per cijfer, of in groepjes van drie. Voor echt rekenwerk laten veel chatbots een klein programma de som uitrekenen.", "Newer text cutters therefore always cut numbers the same way: per digit, or in groups of three. For real calculations many chatbots let a small program work out the sum."],
      maker: ["Met BPE hangt de opdeling van een getal af van welke cijferreeksen vaak voorkwamen. Vaste opdeling per cijfer of per drie cijfers, eventueel van rechts naar links, verbetert rekenen meetbaar. Met een rekentool vermijd je het probleem helemaal.", "With BPE the split of a number depends on which digit sequences were common. A fixed split per digit or per three digits, possibly from right to left, measurably improves arithmetic. With a calculator tool you avoid the problem entirely."]
    }
  ],
  proef: {
    w: "stukjes",
    kop: ["Proefje: knip zinnen in stukjes", "Try it: cut sentences into pieces"],
    tekst: ["Kies een zin. Je ziet in welke stukjes het model hem knipt, en welke nummers het model krijgt. Een puntje · is een spatie.", "Pick a sentence. You see which pieces the model cuts it into, and which numbers the model gets. A dot · is a space."],
    opdracht: ["Bekijk alle drie de zinnen. Welke wordt in de meeste stukjes geknipt voor zijn lengte?", "Look at all three sentences. Which one gets cut into the most pieces for its length?"]
  },
  vragen: [
    {
      q: ["Waarmee rekent een taalmodel?", "What does a language model calculate with?"],
      opts: [
        ["Met genummerde stukjes tekst", "With numbered pieces of text"],
        ["Met losse letters", "With single letters"],
        ["Met hele zinnen in één keer", "With whole sentences at once"],
        ["Met plaatjes van de woorden", "With pictures of the words"]
      ],
      a: 0,
      why: ["De tekst wordt eerst in stukjes geknipt, en elk stukje krijgt een nummer.", "The text is first cut into pieces, and each piece gets a number."]
    },
    {
      q: ["Wat gebeurt er met een zeldzaam lang woord?", "What happens to a rare long word?"],
      opts: [
        ["Het wordt in een paar kleinere stukjes geknipt", "It is cut into a few smaller pieces"],
        ["Het model slaat het over, want het kent het niet", "The model skips it, because it does not know it"],
        ["Het krijgt een eigen nieuw nummer in de lijst", "It gets its own new number in the list"],
        ["Het wordt een vraagteken", "It becomes a question mark"]
      ],
      a: 0,
      why: ["Uit kleinere stukjes kan het model elk woord maken, ook een woord dat het nooit zag.", "From smaller pieces the model can make any word, even one it never saw."]
    },
    {
      q: ["Waarom niet elke letter een eigen stap?", "Why not give every letter its own step?"],
      opts: [
        ["Dan worden de rijen erg lang en kost het veel rekenwerk", "Then the rows get very long and it costs a lot of calculation"],
        ["Omdat letters geen nummer kunnen krijgen, alleen woorden", "Because letters cannot get a number, only words can"],
        ["Omdat het alfabet te veel letters heeft voor het model", "Because the alphabet has too many letters for the model"],
        ["Omdat letters in elke taal hetzelfde zijn", "Because letters are the same in every language"]
      ],
      a: 0,
      why: ["Elk stukje is een stap voor het model. Minder stappen is sneller.", "Every piece is a step for the model. Fewer steps is faster."]
    },
    {
      q: ["Waarom vergist een chatbot zich soms bij letters tellen?", "Why does a chatbot sometimes get letter counting wrong?"],
      opts: [
        ["Hij ziet stukjes, niet de losse letters", "It sees pieces, not the single letters"],
        ["Hij kan niet tellen tot tien", "It cannot count to ten"],
        ["Hij liegt expres", "It lies on purpose"],
        ["Hij leest alleen de eerste letter", "It only reads the first letter"]
      ],
      a: 0,
      why: ["Binnen één stukje ziet het model de letters niet apart.", "Inside one piece the model does not see the letters separately."]
    }
  ],
  kern: [
    ["Een taalmodel rekent niet met letters, maar met genummerde stukjes tekst: tokens.", "A language model does not calculate with letters but with numbered pieces of text: tokens."],
    ["Een tekstknipper (tokenizer) kiest stukjes die vaak voorkomen.", "A tokenizer picks pieces that occur often."],
    ["Omdat het model stukjes ziet, gaat letters tellen soms mis.", "Because the model sees pieces, counting letters sometimes goes wrong."]
  ]
});
