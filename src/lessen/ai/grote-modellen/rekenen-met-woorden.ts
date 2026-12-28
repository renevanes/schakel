import { les } from '../../les.ts';

export default les({
  slug: "ai-rekenen-met-woorden",
  titel: ["Rekenen met woorden", "Calculating with words"],
  doel: ["Reken met de plekken van woorden en ontdek dat een richting op de kaart iets betekent.", "Calculate with the places of words and discover that a direction on the map means something."],
  leer: ["Het verschil tussen twee woordplekken is een stap op de kaart. Zo’n stap betekent iets, zoals van man naar vrouw, en werkt ook bij andere woorden.", "The difference between two word places is a step on the map. Such a step means something, like from man to woman, and works for other words too."],
  kaarten: [
    {
      kop: ["Een stap op de kaart", "A step on the map"],
      tekst: ["Bij Woorden als plekken kreeg elk woord een rij getallen: een plek op een kaart. Twee plekken kun je getal voor getal van elkaar aftrekken. Wat overblijft is een stap: welke kant op en hoe ver je moet om van het ene woord bij het andere te komen. In het proefje heeft elk woord zes getallen: mens, koninklijk, vrouw, dier, jong en blaft. Zo wordt betekenis een route.", "In Words as places every word got a row of numbers: a place on a map. You can subtract two places from each other, number by number. What is left is a step: which way and how far you must go to get from one word to the other. In the experiment every word has six numbers: human, royal, female, animal, young and barks. That turns meaning into a route."],
      bouwer: ["Elk token heeft een embedding: een rij getallen. Trek je twee rijen getal voor getal van elkaar af, dan krijg je een verschil met een richting en een lengte. Man is (1, 0, 0, 0, 0, 0) en vrouw (1, 0, 1, 0, 0, 0). Het verschil is (0, 0, 1, 0, 0, 0): alleen het getal vrouw verandert.", "Every token has an embedding: a row of numbers. Subtract two rows number by number and you get a difference with a direction and a length. Man is (1, 0, 0, 0, 0, 0) and woman (1, 0, 1, 0, 0, 0). The difference is (0, 0, 1, 0, 0, 0): only the female number changes."],
      maker: ["Het verschil van twee embeddings is weer een vector, zoals vec(vrouw) − vec(man). Optellen en aftrekken gaat per dimensie. Het proefje gebruikt zes getallen en de gewone afstand, zodat je het kunt narekenen; echte modellen hebben er duizenden en meten meestal met de hoek tussen twee vectoren (cosinusgelijkenis).", "The difference of two embeddings is again a vector, such as vec(woman) − vec(man). Adding and subtracting happens per dimension. The experiment uses six numbers and ordinary distance, so you can check it; real models have thousands and usually measure with the angle between two vectors (cosine similarity)."]
    },
    {
      kop: ["Rekenen met betekenis", "Calculating with meaning"],
      tekst: ["Omdat woorden plekken zijn, kun je ermee rekenen. Ga van koning naar man, en daarna naar vrouw: dan kom je uit bij koningin. Het verschil tussen man en vrouw is een richting op de kaart, en die richting werkt ook bij jongen en meisje. Het werkt ook met landen: van Frankrijk naar Parijs is ongeveer dezelfde stap als van Italië naar Rome. Niemand heeft dat ingevoerd; het ontstond doordat die woorden in teksten op dezelfde manier gebruikt worden.", "Because words are spots, you can calculate with them. Go from king towards man, then towards woman: you end up at queen. The difference between man and woman is a direction on the map, and that direction also works for boy and girl. It works with countries too: from France to Paris is roughly the same step as from Italy to Rome. Nobody entered that; it arose because those words are used in texts in the same way."],
      bouwer: ["De rij getallen van een woord heet een embedding. Je rekent getal voor getal: koning − man + vrouw. De uitkomst valt bijna nooit precies op een woord, dus je zoekt het woord dat er het dichtst bij ligt. De drie woorden van de vraag zelf tellen daarbij niet mee, anders kreeg je vaak gewoon koning terug.", "The row of numbers of a word is called an embedding. You calculate number by number: king − man + woman. The result almost never lands exactly on a word, so you look for the word closest to it. The three words of the question itself do not count, otherwise you would often just get king back."],
      maker: ["vec(koning) − vec(man) + vec(vrouw) ≈ vec(koningin) werd beroemd met word2vec (2013). In grote taalmodellen is het minder netjes, maar het idee blijft: betekenis is meetkunde in een ruimte met veel dimensies.", "vec(king) − vec(man) + vec(woman) ≈ vec(queen) became famous with word2vec (2013). In large language models it is less tidy, but the idea holds: meaning is geometry in a space with many dimensions."]
    },
    {
      kop: ["Ook vooroordelen worden een richting", "Biases become a direction too"],
      tekst: ["Een model leert de plekken uit teksten van mensen. Staan er in die teksten vooral mannen als piloot en vrouwen als verpleger, dan neemt het model dat over. Piloot schuift dan naar de kant van man, terwijl het beroep daar niets mee te maken heeft. Zo komt een vooroordeel in de getallen terecht, en rekent het model er later gewoon mee. Dat valt pas op als je ernaar zoekt.", "A model learns the places from texts written by people. If those texts mostly show men as pilots and women as nurses, the model takes that over. Pilot then moves towards the side of man, although the job has nothing to do with it. That is how a bias ends up in the numbers, and the model later simply calculates with it. You only notice it if you look for it."],
      bouwer: ["De richting van man naar vrouw zit niet alleen in koning en koningin. Komt een beroep in de teksten waarvan het model leert veel vaker bij hij dan bij zij voor, dan schuift de embedding van dat beroep die kant op. Zo’n scheve plek heet een vooroordeel (bias) in de embeddings.", "The direction from man to woman is not only in king and queen. If a job appears much more often with he than with she in the training texts, the embedding of that job moves that way. Such a skewed place is called a bias in the embeddings."],
      maker: ["In 2016 maten onderzoekers dat word2vec beroepen als programmeur dichter bij man legde en beroepen als verpleger dichter bij vrouw. Je kunt de richting van man naar vrouw meten en uit de woorden voor beroepen halen. In grote taalmodellen zit zo’n verband over veel richtingen verspreid, en daarom toetsen makers het gedrag van het hele model.", "In 2016 researchers measured that word2vec put jobs like programmer closer to man and jobs like nurse closer to woman. You can measure the direction from man to woman and remove it from the words for jobs. In large language models such a link is spread over many directions, which is why makers test the behaviour of the whole model."]
    },
    {
      kop: ["Reken het na: koning − man + vrouw", "Work it out: king − man + woman"],
      tekst: ["Geef elk woord drie getallen: koninklijk, mannelijk en mens. Koning is 1, 1, 1. Man is 0, 1, 1. Vrouw is 0, 0, 1. Koning min man is 1, 0, 0: alleen het koninklijke blijft over. Tel er vrouw bij op en je krijgt 1, 0, 1. Dat is precies het rijtje van koningin. In het echt komt het zelden zo precies uit. Je zoekt dan gewoon welk woord het dichtst bij de uitkomst ligt.", "Give every word three numbers: royal, male and human. King is 1, 1, 1. Man is 0, 1, 1. Woman is 0, 0, 1. King minus man is 1, 0, 0: only the royal part is left. Add woman and you get 1, 0, 1. That is exactly the row for queen. In reality it rarely comes out so exactly. You then simply look for the word closest to the result."],
      bouwer: ["Het rijtje getallen heet een vector. In echte modellen heeft elke vector honderden getallen, en zie je niet wat elk getal betekent. De richtingen ontstaan vanzelf bij het leren.", "The row of numbers is called a vector. In real models every vector has hundreds of numbers, and you cannot see what each number means. The directions arise by themselves during learning."],
      maker: ["Woordvectoren uit 2013 zetten woorden die in dezelfde zinnen voorkomen dicht bij elkaar. Hoe dicht, meet je met de cosinus van de hoek: het product van de twee vectoren gedeeld door hun lengtes. Koning − man + vrouw ligt in de praktijk dicht bij koningin, niet er precies op.", "Word vectors from 2013 put words that appear in the same sentences close together. How close, you measure with the cosine of the angle: the product of the two vectors divided by their lengths. King − man + woman lands close to queen in practice, not exactly on it."]
    },
    {
      kop: ["Zoeken op betekenis", "Searching by meaning"],
      tekst: ["Kat en hond liggen dicht bij elkaar op de kaart: allebei huisdieren, allebei dieren. Kat en auto liggen ver uit elkaar. Zo kan een computer zoeken op betekenis. Zoek je naar ‘poes’, dan vindt hij ook teksten over katten, ook als het woord poes er niet in staat. Webwinkels doen dat ook: typ je ‘warme trui’, dan krijg je ook vesten van wol te zien, al gebruikte de verkoper heel andere woorden.", "Cat and dog lie close together on the map: both pets, both animals. Cat and car lie far apart. That lets a computer search by meaning. Search for ‘kitty’ and it also finds texts about cats, even if the word kitty is not in them. Online shops do that too: type ‘warm jumper’, and you also see woollen cardigans, even though the seller used quite different words."],
      bouwer: ["Hoe dicht twee woorden liggen, meet je met de hoek tussen hun pijlen vanaf het nulpunt. Wijzen ze dezelfde kant op, dan lijken ze sterk op elkaar. Zo werkt zoeken op betekenis in veel apps en chatbots.", "How close two words are, you measure with the angle between their arrows from the zero point. If they point the same way, they are very alike. That is how searching by meaning works in many apps and chatbots."],
      maker: ["Bij zoeken op betekenis zet je elk stuk tekst om in een vector en bewaar je die in een speciale database. Een vraag wordt ook een vector. De database geeft de stukken die het dichtst in de buurt liggen terug, en een chatbot gebruikt die als bron voor zijn antwoord.", "When searching by meaning you turn every piece of text into a vector and store it in a special database. A question also becomes a vector. The database returns the pieces that lie closest, and a chatbot uses those as a source for its answer."]
    },
    {
      kop: ["Reken het na: hoe dichtbij?", "Work it out: how close?"],
      tekst: ["Geef kat de plek (3, 1), hond (3, 2) en auto (0, 3). Vermenigvuldig getal met getal en tel op. Kat en hond: 3 × 3 + 1 × 2 = 11. Kat en auto: 3 × 0 + 1 × 3 = 3. Dat is nog niet eerlijk, want een lange pijl scoort vanzelf hoger. Deel daarom door beide lengtes. De pijl van kat is 3,16 lang, die van hond 3,61 en die van auto 3. Kat en hond geven dan 0,97: bijna dezelfde richting. Kat en auto geven 0,32: een heel andere kant op. Hoe dichter bij 1, hoe meer de woorden op elkaar lijken.", "Give cat the place (3, 1), dog (3, 2) and car (0, 3). Multiply number by number and add up. Cat and dog: 3 × 3 + 1 × 2 = 11. Cat and car: 3 × 0 + 1 × 3 = 3. That is not fair yet, because a long arrow scores higher by itself. So divide by both lengths. The arrow of cat is 3.16 long, that of dog 3.61 and that of car 3. Cat and dog then give 0.97: almost the same direction. Cat and car give 0.32: quite another way. The closer to 1, the more the words are alike."],
      bouwer: ["De lengte vind je met Pythagoras: elk getal keer zichzelf, optellen, en dan de wortel. Kat: √(3 × 3 + 1 × 1) = √10 ≈ 3,16. Dan is 11 ÷ (3,16 × 3,61) = 0,97. Deze maat heet de cosinus van de hoek: 1 is dezelfde richting, 0 haaks en −1 precies de andere kant op.", "You find the length with Pythagoras: each number times itself, add up, then take the square root. Cat: √(3 × 3 + 1 × 1) = √10 ≈ 3.16. Then 11 ÷ (3.16 × 3.61) = 0.97. This measure is called the cosine of the angle: 1 is the same direction, 0 at right angles and −1 exactly the other way."],
      maker: ["Cosinusgelijkenis cos θ = (u · v) / (‖u‖ ‖v‖) negeert de lengte en kijkt alleen naar de richting. Bij genormaliseerde embeddings is het gelijk aan het inwendig product. Zoekmachines met vectoren gebruiken benaderende dichtstbijzijnde-buur-indexen zoals HNSW.", "Cosine similarity cos θ = (u · v) / (‖u‖ ‖v‖) ignores the length and only looks at the direction. For normalised embeddings it equals the dot product. Vector search engines use approximate nearest neighbour indexes such as HNSW."]
    },
    {
      kop: ["Ook hele stukken tekst", "Whole pieces of text too"],
      tekst: ["Niet alleen woorden krijgen een plek, ook hele zinnen en alinea’s. Een chatbot die vragen beantwoordt over de handleiding van je wasmachine, zet eerst elk stukje van die handleiding op de kaart. Stel je een vraag, dan zoekt hij de stukjes die het dichtst bij je vraag liggen, en leest hij die mee voordat hij antwoordt. Zo kan hij bronnen noemen.", "Not only words get a place, but whole sentences and paragraphs too. A chatbot that answers questions about your washing machine’s manual first puts every piece of that manual on the map. When you ask a question, it looks for the pieces that lie closest to your question, and reads them along before answering. That way it can name sources."],
      bouwer: ["Een tekstmodel maakt van een heel stuk tekst één rij getallen. De stukjes van een handleiding worden zo vooraf op de kaart gezet. Bij een vraag haalt de chatbot de dichtstbijzijnde stukjes op en zet ze in zijn invoer. Dat heet ophalen en dan schrijven.", "A text model turns a whole piece of text into one row of numbers. The pieces of a manual are put on the map in advance this way. For a question the chatbot fetches the nearest pieces and puts them in its input. That is called retrieving and then writing."],
      maker: ["Retrieval-augmented generation (RAG): documenten worden in stukken geknipt en met een embeddingmodel in een vectorindex gezet. De vraag wordt ook ingebed; de top-k dichtstbijzijnde stukken gaan als context naar het taalmodel. Kwaliteit hangt sterk af van het knippen en van een herrangschikker.", "Retrieval-augmented generation (RAG): documents are cut into chunks and put into a vector index with an embedding model. The question is embedded too; the top k nearest chunks go to the language model as context. Quality depends strongly on the chunking and on a reranker."]
    }
  ],
  proef: {
    w: "woordkaart",
    kop: ["Proefje: reken met woorden", "Try it: calculate with words"],
    tekst: ["Kies drie woorden: het eerste, min het tweede, plus het derde. Schakel zoekt het woord dat het dichtst bij de uitkomst ligt. Op de kaart zie je waar de woorden liggen.", "Choose three words: the first, minus the second, plus the third. Schakel finds the word closest to the result. On the map you see where the words lie."],
    opdracht: ["Laat de som op koningin uitkomen.", "Make the sum come out at queen."]
  },
  vragen: [
    {
      q: ["Waarom komt koning − man + vrouw uit bij koningin?", "Why does king − man + woman come out at queen?"],
      opts: [
        ["De stap van man naar vrouw is ook de stap van koning naar koningin", "The step from man to woman is also the step from king to queen"],
        ["Koningin staat in het woordenboek vlak na koning", "In the dictionary, queen comes straight after king"],
        ["Het model heeft precies deze som uit zijn hoofd geleerd", "The model simply learned exactly this sum by heart"],
        ["Koningin is het langste woord op de kaart", "Queen is the longest word on the map"]
      ],
      a: 0,
      why: ["Het verschil tussen twee plekken is een richting, en die richting werkt bij meer woordparen.", "The difference between two places is a direction, and that direction works for more word pairs."]
    },
    {
      q: ["Wat komt er ongeveer uit prins − jongen + meisje?", "Roughly what comes out of prince − boy + girl?"],
      opts: [
        ["Prinses", "Princess"],
        ["Koning", "King"],
        ["Dochter", "Daughter"],
        ["Koningin", "Queen"]
      ],
      a: 0,
      why: ["Dezelfde richting als van man naar vrouw, maar dan bij prins.", "The same direction as from man to woman, but starting at prince."]
    },
    {
      q: ["Een model leerde van teksten waarin een piloot bijna altijd hij is. Wat gebeurt er met de plek van piloot?", "A model learned from texts in which a pilot is almost always he. What happens to the place of pilot?"],
      opts: [
        ["Die schuift naar de kant van man", "It moves towards the side of man"],
        ["Die blijft precies tussen man en vrouw", "It stays exactly between man and woman"],
        ["Die verdwijnt van de kaart", "It disappears from the map"],
        ["Die komt op dezelfde plek als vrouw", "It ends up in the same place as woman"]
      ],
      a: 0,
      why: ["Het model neemt over wat in de teksten staat, ook een scheve verdeling.", "The model takes over what is in the texts, including what is skewed."]
    }
  ],
  kern: [
    ["Het verschil tussen twee woordplekken is een stap met een richting.", "The difference between two word places is a step with a direction."],
    ["Zo’n richting betekent iets: koning min man plus vrouw ligt bij koningin.", "Such a direction means something: king minus man plus woman lies near queen."],
    ["Vooroordelen uit de teksten komen ook als richting in de getallen terecht.", "Biases from the texts also end up in the numbers as a direction."]
  ]
});
