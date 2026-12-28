import { les } from '../../../les.ts';

export default les({
  slug: "ai-hist-wie-bleef-geloven",
  titel: ["Wie bleef er geloven?", "Who kept believing?"],
  doel: ["Ontdek hoe een kleine groep doorwerkte aan neurale netwerken toen bijna niemand erin geloofde, en wat dat veertig jaar later opleverde.", "Discover how a small group kept working on neural networks when hardly anyone believed in them, and what that led to forty years later."],
  leer: ["Veel van wat een netwerk van nu gebruikt, is tussen 1970 en 1997 bedacht: kijken in stukjes, de fout terugrekenen en onthouden. Er waren alleen nog te weinig voorbeelden en te trage computers.", "Much of what a network uses today was thought up between 1970 and 1997: looking in small pieces, passing back the error and remembering. There were just too few examples and computers that were too slow."],
  kaarten: [
    {
      kop: ["Een netwerk dat kijkt als een oog", "A network that sees like an eye"],
      tekst: ["In Japan keek Kunihiko Fukushima naar onderzoek met katten. Daaruit bleek dat een zenuwcel achter het oog maar op een klein stukje van het beeld let, bijvoorbeeld op een schuin streepje. Hij bouwde dat in 1980 na. De eerste laag van zijn netwerk zag streepjes, de volgende hoeken, en de laatste hele cijfers. Stond een cijfer iets verschoven, dan herkende het netwerk het nog steeds. Zo kijkt de fotoherkenning op je telefoon nog altijd.", "In Japan Kunihiko Fukushima looked at research with cats. It showed that a nerve cell behind the eye only attends to a small piece of the image, for example a slanted line. In 1980 he rebuilt that. The first layer of his network saw lines, the next one corners, and the last one whole digits. If a digit was shifted a little, the network still recognised it. The photo recognition on your phone still looks this way."],
      bouwer: ["Zijn netwerk heette de neocognitron. Het is de voorloper van het convolutienetwerk, dat overal in de foto dezelfde kleine filters gebruikt. Een streepje linksboven en een streepje rechtsonder vind je dan met hetzelfde filter.", "His network was called the neocognitron. It is the forerunner of the convolutional network, which uses the same small filters everywhere in the photo. A line at the top left and one at the bottom right are then found with the same filter."],
      maker: ["Het onderzoek met katten was van Hubel en Wiesel (1959), die er in 1981 de Nobelprijs voor kregen. De neocognitron wisselde lagen die vormen zoeken af met lagen die een kleine verschuiving toestaan. Dat laatste heet nu pooling.", "The research with cats was by Hubel and Wiesel (1959), who received the Nobel Prize for it in 1981. The neocognitron alternated layers that look for shapes with layers that allow a small shift. The latter is now called pooling."]
    },
    {
      kop: ["Een geheugen als landschap", "A memory like a landscape"],
      tekst: ["John Hopfield was natuurkundige. Hij dacht in 1982 aan een landschap met dalen. Leg een bal ergens op een helling en hij rolt naar het dichtstbijzijnde dal. Stel nu dat elk dal een bewaard plaatje is. Geef je het netwerk een vlekkerig plaatje, dan rolt het vanzelf naar het goede plaatje. Zo werkt ons geheugen ook een beetje: een paar noten zijn genoeg voor een heel liedje. Zijn netwerk had maar 30 knopen, want meer kon zijn computer niet aan.", "John Hopfield was a physicist. In 1982 he thought of a landscape with valleys. Put a ball somewhere on a slope and it rolls to the nearest valley. Now suppose that every valley is a stored picture. If you give the network a smudged picture, it rolls to the right picture by itself. Our memory works a bit like that too: a few notes are enough for a whole song. His network had only 30 nodes, because his computer could not handle more."],
      bouwer: ["Bij een gewoon geheugen heb je een adres nodig: vakje 12. Bij Hopfield is een stukje van de inhoud genoeg. De verbindingen samen onthouden het beeld, dus als er een paar kapotgaan, komt het plaatje vaak toch terug.", "With an ordinary memory you need an address: box 12. With Hopfield a piece of the content is enough. The connections remember the image together, so if a few break, the picture often still comes back."],
      maker: ["Dertig knopen geven 30 × 29 ÷ 2 = 435 verbindingen. Elke toestand heeft een energie, en elke stap maakt die lager of gelijk. Zo’n net bewaart ongeveer 0,14 plaatje per knoop; daarboven lopen de dalen in elkaar over.", "Thirty nodes give 30 × 29 ÷ 2 = 435 connections. Every state has an energy, and every step makes it lower or keeps it equal. Such a net stores about 0.14 pictures per node; above that the valleys merge."]
    },
    {
      kop: ["De fout terugrekenen", "Passing back the error"],
      tekst: ["Een netwerk met meer lagen kan veel, maar hoe leert het? Als het antwoord fout is, welk gewicht midden in het net had dan schuld? De Fin Seppo Linnainmaa beschreef in 1970 een rekenmanier die later de oplossing bleek. Paul Werbos zag in 1974 wat je ermee kon. Bijna niemand las het. Pas in 1986 lieten Rumelhart, Hinton en Williams zien dat een netwerk er echt van leert. Een idee kan dus jaren klaarliggen voordat iemand het gebruikt.", "A network with more layers can do a lot, but how does it learn? If the answer is wrong, which weight in the middle of the net was to blame? In 1970 the Finn Seppo Linnainmaa described a way of calculating that later turned out to be the solution. In 1974 Paul Werbos saw what you could do with it. Hardly anyone read it. Only in 1986 did Rumelhart, Hinton and Williams show that a network really learns from it. So an idea can lie ready for years before anyone uses it."],
      bouwer: ["De methode heet terugrekenen (backpropagation). Je begint achteraan bij de fout en gaat laag voor laag terug. Elk gewicht krijgt te horen: jij moet iets omhoog, of juist omlaag. Alle grote modellen van nu leren zo.", "The method is called backpropagation. You start at the back with the error and go back layer by layer. Every weight is told: you should go up a bit, or down instead. All large models today learn this way."],
      maker: ["Linnainmaa schreef over afrondfouten in programma’s, niet over netwerken. Zijn methode is de kettingregel, van achter naar voren uitgevoerd. Dat kost ongeveer evenveel als één keer vooruit rekenen, hoeveel gewichten er ook zijn.", "Linnainmaa wrote about rounding errors in programs, not about networks. His method is the chain rule, carried out from back to front. That costs about as much as one forward pass, however many weights there are."]
    },
    {
      kop: ["Cijfers op enveloppen", "Digits on envelopes"],
      tekst: ["Yann LeCun zette in 1989 bij het lab van een telefoonbedrijf twee ideeën bij elkaar: kijken in kleine stukjes en de fout terugrekenen. Hij gaf het netwerk duizenden postcodes die mensen met de hand op enveloppen hadden geschreven. Het leerde ze lezen, ook slordige. In de jaren negentig lazen banken er bedragen op cheques mee. Neurale netwerken deden dus al gewoon werk, terwijl de meeste onderzoekers dachten dat het een doodlopende weg was.", "In 1989, at the lab of a telephone company, Yann LeCun put two ideas together: looking in small pieces and passing back the error. He gave the network thousands of postcodes that people had written on envelopes by hand. It learned to read them, even sloppy ones. In the 1990s banks used it to read amounts on cheques. So neural networks were already doing ordinary work, while most researchers thought it was a dead end."],
      bouwer: ["Voor grotere foto’s waren de computers te traag en er waren te weinig voorbeelden. Een cijfer van 16 bij 16 puntjes ging nog. Een gewone foto is duizenden keren groter, en daarvoor moest iedereen wachten tot 2012.", "For larger photos the computers were too slow and there were too few examples. A digit of 16 by 16 dots was still possible. An ordinary photo is thousands of times larger, and for that everyone had to wait until 2012."],
      maker: ["Het latere LeNet-5 (1998) had zeven lagen en ongeveer 60 duizend gewichten. AlexNet uit 2012 had 60 miljoen, dus duizend keer zoveel, met bijna dezelfde bouw. In 1997 kwam er ook een netwerk met een eigen geheugen voor rijen, de LSTM.", "The later LeNet-5 (1998) had seven layers and about 60 thousand weights. AlexNet from 2012 had 60 million, so a thousand times as many, with almost the same design. In 1997 the LSTM also arrived, a network with its own memory for sequences."]
    },
    {
      kop: ["Een Nobelprijs, veertig jaar later", "A Nobel Prize, forty years later"],
      tekst: ["In oktober 2024 kregen John Hopfield en Geoffrey Hinton de Nobelprijs voor de Natuurkunde. Niet voor een chatbot, maar voor hun werk uit de jaren tachtig. Hinton was bijna de hele tijd blijven zeggen dat netwerken de goede weg waren, ook toen er nauwelijks geld voor was. Een dag later ging de Nobelprijs voor de Scheikunde deels naar makers van AlphaFold, een netwerk dat de vorm van eiwitten voorspelt. Het oude idee bleek dus bruikbaar.", "In October 2024 John Hopfield and Geoffrey Hinton received the Nobel Prize in Physics. Not for a chatbot, but for their work from the 1980s. Hinton had kept saying almost the whole time that networks were the right way, even when there was hardly any money for it. A day later the Nobel Prize in Chemistry went partly to makers of AlphaFold, a network that predicts the shape of proteins. So the old idea turned out to be useful."],
      bouwer: ["Hinton waarschuwt sinds 2023 juist voor de gevaren van AI, en LeCun vindt dat overdreven. Zelfs de mensen die het bedachten, zijn het dus niet eens. Dat is geen reden om niet te luisteren, wel om naar de redenen te vragen.", "Since 2023 Hinton has been warning about the dangers of AI, while LeCun finds that exaggerated. So even the people who came up with it disagree. That is no reason not to listen, but it is a reason to ask for their arguments."],
      maker: ["Hinton en Terrence Sejnowski maakten in 1985 de Boltzmannmachine: een Hopfieldnet met toeval en verborgen knopen. Die leert welke patronen vaak voorkomen en kan er zelf nieuwe maken. Het is een vroege vorm van generatieve AI.", "In 1985 Hinton and Terrence Sejnowski made the Boltzmann machine: a Hopfield net with randomness and hidden nodes. It learns which patterns are common and can make new ones itself. It is an early form of generative AI."]
    }
  ],
  proef: {
    w: "ai-hist-wie-bleef-geloven-p",
    kop: ["Proefje: wie bedacht wat, en wanneer?", "Try it: who thought up what, and when?"],
    tekst: ["Vijf stappen op weg naar de netwerken van nu.", "Five steps on the way to today’s networks."],
    opdracht: ["Zet de vijf stappen op volgorde, van oud naar nieuw.", "Put the five steps in order, from old to new."]
  },
  vragen: [
    {
      q: ["Waarom braken neurale netwerken niet al rond 1990 door?", "Why did neural networks not break through around 1990 already?"],
      opts: [
        ["Er waren te weinig voorbeelden en te trage computers", "There were too few examples and computers were too slow"],
        ["Niemand wist nog hoe je een netwerk met lagen kon laten leren", "Nobody knew yet how you could make a network with layers learn"],
        ["Netwerken konden geen enkel cijfer lezen", "Networks could not read a single digit"],
        ["Het was verboden om ze te gebruiken", "It was forbidden to use them"]
      ],
      a: 0,
      why: ["De ideeën lagen er al. Pas met miljoenen foto’s en snelle chips kwamen ze tot hun recht.", "The ideas were already there. Only with millions of photos and fast chips did they come into their own."]
    },
    {
      q: ["Wat doet het netwerk van Hopfield met een vlekkerig plaatje?", "What does Hopfield’s network do with a smudged picture?"],
      opts: [
        ["Het komt vanzelf uit bij het best passende bewaarde plaatje", "It ends up by itself at the stored picture that fits best"],
        ["Het vraagt aan een mens welk plaatje er eigenlijk werd bedoeld", "It asks a person which picture was actually meant by it"],
        ["Het gooit het plaatje weg", "It throws the picture away"],
        ["Het zoekt het plaatje op internet", "It looks the picture up on the internet"]
      ],
      a: 0,
      why: ["Als een bal die naar het dichtstbijzijnde dal rolt.", "Like a ball rolling to the nearest valley."]
    },
    {
      q: ["Een laag in het netwerk van Fukushima let op kleine stukjes. Wat is het voordeel?", "A layer in Fukushima’s network attends to small pieces. What is the advantage?"],
      opts: [
        ["Een iets verschoven cijfer wordt nog steeds herkend", "A digit that is shifted a little is still recognised"],
        ["Het netwerk heeft geen voorbeelden meer nodig om te leren", "The network no longer needs any examples to learn"],
        ["Elk cijfer krijgt een eigen computer", "Every digit gets its own computer"],
        ["De foto wordt er scherper van", "It makes the photo sharper"]
      ],
      a: 0,
      why: ["Een streepje is een streepje, waar het ook staat. Latere lagen maken er een geheel van.", "A line is a line, wherever it is. Later layers turn it into a whole."]
    }
  ],
  kern: [
    ["Veel belangrijke ideeën voor netwerken zijn van voor 1998.", "Many important ideas for networks date from before 1998."],
    ["Terugrekenen vertelt elk gewicht welke kant het op moet.", "Backpropagation tells every weight which way to go."],
    ["Een goed idee kan tientallen jaren wachten op data en rekenkracht.", "A good idea can wait for decades for data and computing power."]
  ]
});
