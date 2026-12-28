import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-stukjes-maken",
  titel: ["Zo ontstaan de stukjes", "How the pieces are made"],
  doel: ["Maak zelf stukjes tekst door steeds de twee buren samen te voegen die het vaakst naast elkaar staan.", "Make pieces of text yourself by repeatedly joining the two neighbours that most often stand next to each other."],
  leer: ["De woordenlijst van een taalmodel ontstaat door te tellen welke stukjes vaak samen voorkomen, en die samen te voegen.", "The vocabulary of a language model is created by counting which pieces often occur together, and joining those."],
  kaarten: [
    {
      kop: ["Letters of hele woorden?", "Letters or whole words?"],
      tekst: ["Je kunt een tekst in letters knippen. Dan is de lijst klein, maar elke zin wordt heel lang en elke letter betekent weinig. Je kunt ook hele woorden nemen. Dan is elk stukje betekenisvol, maar je hebt miljoenen woorden nodig, en een nieuw woord als ‘coronaproof’ kent het model dan niet. De oplossing zit ertussenin: vaste groepjes letters die vaak voorkomen, zoals ‘corona’ en ‘proof’.", "You can cut a text into letters. Then the list is small, but every sentence becomes very long and each letter means little. You can also take whole words. Then every piece is meaningful, but you need millions of words, and the model does not know a new word like ‘lockdown-proof’. The answer lies in between: fixed groups of letters that occur often, such as ‘corona’ and ‘proof’."],
      bouwer: ["Tokenizers zoeken het midden: stukjes van gemiddeld zo’n vier letters. Vaak voorkomende woorden zijn één token, zeldzame woorden worden in een paar stukjes geknipt. Zo is er voor elk woord een manier om het te schrijven.", "Tokenizers look for the middle: pieces of about four letters on average. Common words are a single token, rare words are cut into a few pieces. That way there is a way to write every word."],
      maker: ["De afweging: een grotere woordenlijst maakt rijen korter (minder rekenwerk voor aandacht) maar de embeddingtabel en de laatste laag groter, en zeldzame tokens krijgen weinig oefening. Gangbare maten zijn 32 000 tot 256 000 tokens.", "The trade-off: a bigger vocabulary makes sequences shorter (less work for attention) but the embedding table and the last layer larger, and rare tokens get little practice. Common sizes are 32,000 to 256,000 tokens."]
    },
    {
      kop: ["Tel welke buren vaak samen staan", "Count which neighbours often stand together"],
      tekst: ["Neem vijf woorden met hoe vaak ze voorkomen: laag 5 keer, lagen 6, lager 2, langer 3 en lang 4. Knip alles in letters. Tel dan hoe vaak elk paar buren voorkomt. ‘l a’ staat in elk woord: 5 + 6 + 2 + 3 + 4 = 20 keer. Dat is het vaakste paar. ‘a’ en ‘n’ staan bijvoorbeeld alleen samen in langer en lang: 3 + 4 = 7 keer. Meer dan tellen is het niet; het programma weet helemaal niet wat een woord of een lettergreep is.", "Take five words with how often they occur: laag 5 times, lagen 6, lager 2, langer 3 and lang 4. Cut everything into letters. Then count how often each pair of neighbours occurs. ‘l a’ is in every word: 5 + 6 + 2 + 3 + 4 = 20 times. That is the most common pair. ‘a’ and ‘n’, for example, only stand together in langer and lang: 3 + 4 = 7 times. It is nothing more than counting; the program has no idea what a word or a syllable is."],
      bouwer: ["Dit is byte-pair encoding (BPE). Je begint met losse tekens en telt alle paren van buren, gewogen met hoe vaak het woord voorkomt. In het begin bestaat de tekst hier uit 94 stukjes.", "This is byte-pair encoding (BPE). You start with single characters and count all pairs of neighbours, weighted by how often the word occurs. At the start the text here consists of 94 pieces."],
      maker: ["De tellingen gebeuren op een grote steekproef van de trainingstekst. Eerst knipt men op spaties en leestekens (pre-tokenisatie), zodat een stukje nooit over een woordgrens loopt. Getallen knipt men vaak in losse cijfers of groepjes van drie.", "The counting is done on a large sample of the training text. First the text is split on spaces and punctuation (pre-tokenisation), so a piece never crosses a word boundary. Numbers are often cut into single digits or groups of three."]
    },
    {
      kop: ["Voeg samen en tel opnieuw", "Join and count again"],
      tekst: ["Eerst zijn alle letters losse stukjes. Laag heeft 4 letters en komt 5 keer voor: 20 stukjes. Tel de andere woorden zo mee en je komt op 94. Voeg nu ‘l’ en ‘a’ samen tot ‘la’. Dat gebeurt 20 keer, en elke keer worden twee stukjes er één. Er blijven 94 − 20 = 74 over. Tel opnieuw: nu is ‘g e’ het vaakst. Voeg dat samen, dan ‘la ge’, dan ‘la n’. Na vier keer telt de tekst nog 48 stukjes. De volgorde van samenvoegen wordt bewaard, want met diezelfde lijst wordt later ook jouw vraag geknipt.", "First all the letters are separate pieces. Laag has 4 letters and occurs 5 times: 20 pieces. Count the other words in the same way and you get 94. Now join ‘l’ and ‘a’ into ‘la’. That happens 20 times, and each time two pieces become one. That leaves 94 − 20 = 74. Count again: now ‘g e’ is the most common. Join that, then ‘la ge’, then ‘la n’. After four times the text counts only 48 pieces. The order of merging is kept, because your question is later cut with that same list."],
      bouwer: ["Elke samenvoeging is een regel (merge) die je bewaart, in volgorde. Je herhaalt dit tot de woordenlijst de gewenste grootte heeft. Later knip je een nieuwe tekst door dezelfde regels in dezelfde volgorde toe te passen.", "Every join is a rule (merge) that you keep, in order. You repeat this until the vocabulary has the desired size. Later you cut a new text by applying the same rules in the same order."],
      maker: ["Een verwante methode, unigram, begint juist met een grote lijst en gooit stukjes weg die de kans op de tekst het minst verlagen. WordPiece kiest het paar dat de kans op de tekst het meest verhoogt in plaats van het vaakste paar.", "A related method, unigram, starts instead with a big list and throws away pieces that lower the probability of the text the least. WordPiece chooses the pair that raises the probability of the text the most instead of the most frequent pair."]
    },
    {
      kop: ["Beginnen bij bytes", "Starting from bytes"],
      tekst: ["Begin je niet bij letters maar bij de 256 mogelijke waarden van een byte, dan kan elke tekst geschreven worden: elke taal, elk teken en elke emoji. Een woord dat het model nooit zag, wordt dan gewoon in kleinere stukjes geknipt. Er bestaat geen onbekend woord meer. Een emoji bestaat daar vaak uit vier bytes, en een zeldzaam teken kost dus vier stukjes in plaats van één. Het past altijd, maar niet altijd even zuinig.", "If you start not from letters but from the 256 possible values of a byte, every text can be written: every language, every character and every emoji. A word the model never saw is simply cut into smaller pieces. There is no unknown word any more. An emoji often consists of four bytes there, so a rare character costs four pieces instead of one. It always fits, but not always equally thriftily."],
      bouwer: ["Dit heet byte-level BPE. Tekst wordt eerst als UTF-8 bytes geschreven. Een gewone letter is 1 byte, een letter met een accent zoals é 2 bytes en een Chinees teken meestal 3 bytes. De 256 bytes zijn de eerste 256 tokens van de lijst.", "This is called byte-level BPE. Text is first written as UTF-8 bytes. A plain letter is 1 byte, a letter with an accent like é 2 bytes and a Chinese character usually 3 bytes. The 256 bytes are the first 256 tokens of the list."],
      maker: ["Omdat UTF-8 tekens over meerdere bytes verdeelt, kan een token midden in een teken eindigen. Bij het teruglezen plakt de tokenizer de bytes eerst weer aan elkaar voordat hij er tekst van maakt.", "Because UTF-8 spreads characters over several bytes, a token can end in the middle of a character. When decoding, the tokenizer first glues the bytes back together before turning them into text."]
    },
    {
      kop: ["Niet elke taal is even duur", "Not every language costs the same"],
      tekst: ["De regels worden gemaakt met vooral Engelse tekst. Engelse woorden zijn daardoor vaak één stukje, Nederlandse woorden twee of drie, en woorden uit kleine talen nog meer. Dezelfde zin kost in het Nederlands zo’n 1,5 keer zoveel stukjes. Dat is langzamer, duurder en past minder in het geheugen van het model. Nieuwere lijsten houden meer rekening met andere talen, en dan wordt dat verschil kleiner.", "The rules are made with mostly English text. English words are therefore often a single piece, Dutch words two or three, and words from small languages even more. The same sentence costs about 1.5 times as many pieces in Dutch. That is slower, more expensive and fits less in the model’s memory. Newer lists take other languages into account more, and then the difference gets smaller."],
      bouwer: ["Betaal je per token, dan betaal je dus meer voor Nederlands. Ook het contextvenster raakt sneller vol. Modellen die met meer talen zijn gemaakt, hebben een grotere woordenlijst om dat eerlijker te verdelen.", "If you pay per token, you therefore pay more for Dutch. The context window also fills up faster. Models made with more languages have a bigger vocabulary to share this more fairly."],
      maker: ["Men meet dit als tokens per woord of bytes per token (fertility). Voor sommige talen in andere schriften kost een zin vier tot tien keer zoveel tokens als in het Engels. Grotere woordenlijsten en een eerlijker mengsel van talen bij het tellen verkleinen dat verschil.", "This is measured as tokens per word or bytes per token (fertility). For some languages in other scripts a sentence costs four to ten times as many tokens as in English. Bigger vocabularies and a fairer mix of languages when counting reduce that gap."]
    },
    {
      kop: ["Waarom een model letters slecht telt", "Why a model counts letters badly"],
      tekst: ["Vraag een taalmodel hoeveel r’en er in ‘aardbeienrijst’ staan, en het zit er soms naast. Dat komt doordat het model de letters niet ziet: het ziet ‘aard’, ‘bei’, ‘en’, ‘rijst’. Ook rekenen met lange getallen is lastig als ‘12345’ in de stukjes ‘123’ en ‘45’ wordt geknipt. Vraag je om het woord eerst letter voor letter op te schrijven, dan ziet het ze wel, en lukt het tellen meestal.", "Ask a language model how many r’s there are in ‘strawberry’, and it is sometimes wrong. That is because the model does not see the letters: it sees ‘straw’ and ‘berry’. Calculating with long numbers is also tricky when ‘12345’ is cut into the pieces ‘123’ and ‘45’. If you ask it to write the word letter by letter first, it does see them, and the counting usually works."],
      bouwer: ["Het model kent van elk token alleen zijn embedding, niet zijn spelling. Wat het over letters weet, moest het uit voorbeelden leren. Daarom knippen nieuwere tokenizers getallen in losse cijfers: dan rekent het model per cijfer, zoals jij op papier.", "The model only knows each token’s embedding, not its spelling. What it knows about letters, it had to learn from examples. That is why newer tokenizers cut numbers into single digits: then the model calculates per digit, as you do on paper."],
      maker: ["Rare tokens die bijna nooit in de training voorkwamen, krijgen een bijna willekeurige embedding en kunnen vreemd gedrag geven (glitch tokens). Er wordt ook gewerkt aan modellen zonder vaste woordenlijst, die op bytes rekenen en zelf leren waar een stukje eindigt.", "Rare tokens that almost never occurred in training get an almost random embedding and can cause strange behaviour (glitch tokens). There is also work on models without a fixed vocabulary, which calculate on bytes and learn themselves where a piece ends."]
    },
    {
      kop: ["Reken mee: een boek in stukjes", "Work it out: a book in pieces"],
      tekst: ["Een Engels woord is gemiddeld ongeveer 1,3 stukje. Een boek van 100.000 woorden wordt dan zo’n 130.000 stukjes. Een Nederlandse tekst wordt vaak meer stukjes, omdat lange samengestelde woorden als fietsenstalling in stukken gaan. Een model dat 128.000 stukjes tegelijk kan lezen, past dus ongeveer één dik Engels boek op zijn tafel. Een krant past er zo in.", "An English word is on average about 1.3 pieces. A book of 100,000 words then becomes about 130,000 pieces. A Dutch text often becomes more pieces, because long compound words such as the Dutch fietsenstalling (bicycle shed) get split. A model that can read 128,000 pieces at once can therefore fit about one thick English book on its table. A newspaper fits easily."],
      bouwer: ["100.000 woorden × 1,3 = 130.000 stukjes. Hoeveel stukjes een tekst wordt, hangt af van de taal en van de lijst stukjes. Omdat je per stukje betaalt en per stukje wacht, is dezelfde tekst in de ene taal duurder en trager dan in de andere.", "100,000 words × 1.3 = 130,000 pieces. How many pieces a text becomes depends on the language and on the list of pieces. Because you pay per piece and wait per piece, the same text is more expensive and slower in one language than in another."],
      maker: ["Engelse tekst geeft met gangbare BPE-woordenlijsten ongeveer 0,75 woord per token. Talen met lange samenstellingen of een ander schrift hebben een hogere token-per-woordverhouding, wat de contextlengte, kosten en latentie per inhoud beïnvloedt.", "With common BPE vocabularies English text gives about 0.75 words per token. Languages with long compounds or a different script have a higher token-per-word ratio, which affects context length, cost and latency per content."]
    }
  ],
  proef: {
    w: "diepStukjes",
    kop: ["Proefje: maak je eigen stukjes", "Try it: make your own pieces"],
    tekst: ["Vijf woorden, elk met hoe vaak ze voorkomen. Druk op Samenvoegen om het vaakste paar buren één stukje te maken, en kijk hoe de tekst korter wordt.", "Five words, each with how often they occur. Press Join to make the most common pair of neighbours a single piece, and see how the text gets shorter."],
    opdracht: ["Breng de tekst terug van 94 naar hooguit 50 stukjes.", "Bring the text down from 94 to at most 50 pieces."]
  },
  vragen: [
    {
      q: ["‘e r’ staat in lager (2 keer) en langer (3 keer). Hoe vaak telt dat paar?", "‘e r’ is in lager (2 times) and langer (3 times). How often does that pair count?"],
      opts: [
        ["5", "5"],
        ["2", "2"],
        ["3", "3"],
        ["6", "6"]
      ],
      a: 0,
      why: ["Je telt het paar zo vaak als de woorden voorkomen: 2 + 3 = 5.", "You count the pair as often as the words occur: 2 + 3 = 5."]
    },
    {
      q: ["Waarom begint een tokenizer bij de 256 waarden van een byte?", "Why does a tokenizer start from the 256 values of a byte?"],
      opts: [
        ["Dan kan elke tekst geschreven worden, ook een nieuw woord", "Then every text can be written, even a new word"],
        ["Dan past de hele woordenlijst in precies één byte", "Then the whole vocabulary fits in exactly one byte"],
        ["Dan hoeft het model niet meer te tellen welke paren vaak zijn", "Then the model no longer has to count which pairs are common"],
        ["Dan is elk woord precies één stukje lang", "Then every word is exactly one piece long"]
      ],
      a: 0,
      why: ["Met alle bytes als basis is er geen onbekend woord: alles valt in kleinere stukjes uiteen.", "With all bytes as the base there is no unknown word: everything falls apart into smaller pieces."]
    },
    {
      q: ["Waarom kost dezelfde zin in het Nederlands vaak meer stukjes dan in het Engels?", "Why does the same sentence often cost more pieces in Dutch than in English?"],
      opts: [
        ["De regels zijn vooral met Engelse tekst gemaakt", "The rules were made with mostly English text"],
        ["Nederlandse woorden hebben meer bytes per letter", "Dutch words have more bytes per letter"],
        ["Nederlands mag maar korte stukjes gebruiken", "Dutch may only use short pieces"],
        ["Het model vertaalt alles eerst naar het Engels", "The model translates everything into English first"]
      ],
      a: 0,
      why: ["Wat vaak voorkwam bij het tellen, werd een eigen stukje. Dat was vooral Engels.", "What was common during counting became a piece of its own. That was mostly English."]
    },
    {
      q: ["Zet de stappen van byte-pair encoding in de goede volgorde.", "Put the steps of byte-pair encoding in the right order."],
      opts: [
        ["Knip alle woorden in losse tekens", "Cut all words into single characters"],
        ["Tel alle paren van buren", "Count all pairs of neighbours"],
        ["Voeg het vaakste paar samen tot één stukje", "Join the most common pair into one piece"],
        ["Bewaar die regel en tel opnieuw", "Keep that rule and count again"],
        ["Stop als de woordenlijst groot genoeg is", "Stop when the vocabulary is big enough"]
      ],
      why: ["Eerst knippen en tellen, dan samenvoegen en opnieuw tellen, tot de lijst de gewenste grootte heeft.", "First cut and count, then join and count again, until the list has the desired size."],
      kind: "order"
    }
  ],
  kern: [
    ["De woordenlijst ontstaat door steeds het vaakste paar buren samen te voegen.", "The vocabulary is made by repeatedly joining the most common pair of neighbours."],
    ["Met bytes als basis bestaat er geen onbekend woord.", "With bytes as the base there is no unknown word."],
    ["Talen die bij het tellen weinig voorkwamen, kosten meer stukjes per zin.", "Languages that were rare during counting cost more pieces per sentence."]
  ]
});
