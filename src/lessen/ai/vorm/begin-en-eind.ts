import { les } from '../../les.ts';

export default les({
  slug: "ai-vorm-begin-en-eind",
  titel: ["Het begin en het eind", "The start and the end"],
  doel: ["Bepaal zelf hoeveel ingangen en uitgangen een netwerk krijgt bij verschillende vragen.", "Decide yourself how many inputs and outputs a network gets for different questions."],
  leer: ["Elk getal dat je over een voorbeeld weet, krijgt een eigen ingang. Elk getal dat je als antwoord wilt, krijgt een eigen uitgang. Bij een keuze tussen soorten is dat meestal één uitgang per soort.", "Every number you know about an example gets its own input. Every number you want as an answer gets its own output. When choosing between kinds that is usually one output per kind."],
  kaarten: [
    {
      kop: ["Tel wat je weet", "Count what you know"],
      tekst: ["Een netwerk rekent met getallen. Dus de eerste vraag is: hoeveel getallen heb ik over elk voorbeeld? Voor een huis zijn dat misschien de grootte, het bouwjaar en het aantal kamers. Dat zijn drie ingangen. Elk voorbeeld moet precies evenveel getallen hebben, anders weet het netwerk niet welk getal bij welke ingang hoort. Ontbreekt er een, dan moet je daar iets voor bedenken.", "A network calculates with numbers. So the first question is: how many numbers do I have about each example? For a house that may be the size, the year it was built and the number of rooms. That is three inputs. Every example must have exactly the same number of numbers, otherwise the network does not know which number belongs to which input. If one is missing, you have to come up with something for it."],
      bouwer: ["Mist er een getal, dan moet je iets kiezen. Je kunt dat voorbeeld weglaten, het gemiddelde invullen of een extra ingang maken die zegt: dit wist ik niet. Dat laatste is eerlijk, want dan kan het netwerk er rekening mee houden.", "If a number is missing, you have to choose something. You can leave out that example, fill in the average or make an extra input that says: I did not know this. That last one is honest, because then the network can take it into account."],
      maker: ["Breng de kenmerken eerst op dezelfde schaal, bijvoorbeeld (x − gemiddelde)/standaardafwijking. Een bouwjaar van 1985 naast 3 kamers geeft anders hellingen die honderden keren verschillen, en dan past geen enkel leertempo bij allebei.", "First bring the features to the same scale, for example (x − mean)/standard deviation. A building year of 1985 next to 3 rooms otherwise gives slopes that differ hundreds of times, and then no learning rate suits both."]
    },
    {
      kop: ["Een plaatje heeft veel ingangen", "A picture has many inputs"],
      tekst: ["Een plaatje bestaat uit puntjes, en elk puntje is een getal. Een tekening van 5 bij 5 puntjes geeft 25 ingangen. Een cijfer van 28 bij 28 puntjes geeft er al 784. En een kleurenfoto heeft drie getallen per puntje, voor rood, groen en blauw. Een foto van 200 bij 200 komt zo op 120.000 ingangen. Daarom maken mensen een foto vaak eerst kleiner voor ze hem erin stoppen.", "A picture consists of dots, and every dot is a number. A drawing of 5 by 5 dots gives 25 inputs. A digit of 28 by 28 dots already gives 784. And a colour photo has three numbers per dot, for red, green and blue. A photo of 200 by 200 comes to 120,000 inputs that way. That is why people often make a photo smaller before putting it in."],
      bouwer: ["Reken mee: 200 × 200 = 40.000 puntjes, keer 3 kleuren is 120.000. Halveer je de breedte en de hoogte, dan houd je een kwart van de ingangen over: 100 × 100 × 3 = 30.000. Zo scheelt kleiner maken meteen heel veel gewichten.", "Work it out: 200 × 200 = 40,000 dots, times 3 colours is 120,000. If you halve the width and the height, you keep a quarter of the inputs: 100 × 100 × 3 = 30,000. So making it smaller saves a great many weights at once."],
      maker: ["Een beeld is een blok H × B × 3. Voor een gewone volledig verbonden laag vouw je het uit tot een vector van 3·H·B getallen. De plek van een puntje raak je daarmee kwijt: het netwerk weet niet meer dat ingang 1 en 201 onder elkaar lagen.", "An image is a block H × W × 3. For an ordinary fully connected layer you unfold it into a vector of 3·H·W numbers. You lose the place of a dot that way: the network no longer knows that inputs 1 and 201 were above each other."]
    },
    {
      kop: ["Kleuren, dagen en andere woorden", "Colours, days and other words"],
      tekst: ["Wat doe je met iets dat geen getal is, zoals de dag van de week? Maandag 1 noemen en zondag 7 klinkt handig, maar dan denkt het netwerk dat zondag zeven keer zoveel is als maandag. Beter is een ingang per dag. Op dinsdag staat die van dinsdag op 1 en de andere zes staan op 0. Zo kost de dag zeven ingangen. Elke dag is dan even ver van elke andere, en dat is precies wat je bedoelt.", "What do you do with something that is not a number, such as the day of the week? Calling Monday 1 and Sunday 7 sounds handy, but then the network thinks Sunday is seven times as much as Monday. One input per day is better. On Tuesday the one for Tuesday is 1 and the other six are 0. That way the day costs seven inputs. Each day is then equally far from every other, which is exactly what you mean."],
      bouwer: ["Deze manier heet één-aan (one-hot): precies één van de ingangen staat op 1. Bij zeven dagen is dat prima. Bij vijftigduizend woorden wordt het onhandig. Dan krijgt elk woord liever een kort rijtje getallen dat het netwerk zelf leert.", "This way is called one-hot: exactly one of the inputs is 1. For seven days that is fine. For fifty thousand words it becomes awkward. Then each word rather gets a short row of numbers that the network learns itself."],
      maker: ["Bij woorden vervang je de één-aan-vector van lengte V door een rij uit een tabel E van V × d, een inbedding (embedding). Rekenkundig is dat hetzelfde als E vermenigvuldigen met de één-aan-vector, maar opzoeken is veel goedkoper. Die V × d getallen tellen mee als parameters.", "For words you replace the one-hot vector of length V by a row from a table E of V × d, an embedding. Mathematically that is the same as multiplying E by the one-hot vector, but looking it up is much cheaper. Those V × d numbers count as parameters."]
    },
    {
      kop: ["Tel wat je wilt weten", "Count what you want to know"],
      tekst: ["Nu het eind. Wil je één getal, zoals een prijs? Dan is er één uitgang. Wil je ja of nee? Ook één: de kans op ja. Kies je uit meer soorten, dan krijgt elke soort een eigen uitgang. Een netwerk dat cijfers leest, heeft er tien. De uitgang met het hoogste getal wint. Je mag ook een extra uitgang maken voor ‘geen van alle’. Zonder die uitgang moet het netwerk altijd iets kiezen, ook als je er een foto van een schoen in stopt.", "Now the end. Do you want one number, such as a price? Then there is one output. Do you want yes or no? Also one: the chance of yes. If you choose from more kinds, each kind gets its own output. A network that reads digits has ten. The output with the highest number wins. You may also add an extra output for ‘none of these’. Without it the network always has to choose something, even if you put in a photo of a shoe."],
      bouwer: ["Een taalmodel doet dit ook, alleen veel groter. Het kiest elke keer het volgende woordstukje, dus het heeft een uitgang voor elk stukje dat het kent. Bij GPT-2 waren dat er 50.257. Schrijven is voor zo’n model dus steeds opnieuw kiezen uit vijftigduizend soorten.", "A language model does this too, only much bigger. It chooses the next word piece every time, so it has an output for every piece it knows. For GPT-2 that was 50,257. So for such a model writing is choosing from fifty thousand kinds over and over again."],
      maker: ["Eén getal: lineaire uitgang met kwadratische fout. Ja of nee: sigmoïde met logverlies. Eén uit k soorten: k uitgangen met softmax. Meer antwoorden tegelijk, zoals zowel hond als bal op de foto: k uitgangen met elk een eigen sigmoïde.", "One number: linear output with squared error. Yes or no: sigmoid with log loss. One of k kinds: k outputs with softmax. Several answers at once, such as both dog and ball in the photo: k outputs each with its own sigmoid."]
    },
    {
      kop: ["Als de vraag verandert", "When the question changes"],
      tekst: ["Je netwerk kent tien cijfers en je wilt er ook letters bij. Dan heb je meer uitgangen nodig: 36 in plaats van 10. Hier komt er dus echt iets bij. De nieuwe uitgangen beginnen met toevallige getallen en moeten nog trainen. De lagen ervoor kunnen vaak blijven, want streepjes en rondjes herkennen is voor letters net zo nuttig. Dat heet verder leren op wat er al is.", "Your network knows ten digits and you want letters too. Then you need more outputs: 36 instead of 10. So here something really is added. The new outputs start with random numbers and still have to train. The layers before them can often stay, because recognising strokes and circles is just as useful for letters. That is called building on what is already there."],
      bouwer: ["Dit doen makers heel vaak. Ze pakken een netwerk dat al veel foto’s zag, halen de laatste laag eraf en zetten er een nieuwe op voor hun eigen soorten. Dan zijn een paar honderd eigen foto’s soms genoeg. Dat heet overdragen (transfer learning).", "Makers do this very often. They take a network that has already seen many photos, take off the last layer and put on a new one for their own kinds. Then a few hundred photos of their own are sometimes enough. That is called transfer learning."],
      maker: ["Had de laatste verborgen laag h neuronen, dan gaat de uitgangslaag van 10(h + 1) naar 36(h + 1) parameters. Bij h = 32 is dat van 330 naar 1188. Vaak bevries je eerst de oude lagen, train je alleen de nieuwe, en maak je daarna alles los met een klein leertempo.", "If the last hidden layer had h neurons, the output layer goes from 10(h + 1) to 36(h + 1) parameters. For h = 32 that is from 330 to 1188. Often you first freeze the old layers, train only the new one, and then release everything with a small learning rate."]
    }
  ],
  proef: {
    w: "vormstekkers",
    kop: ["Proefje: zet de stekkers erop", "Try it: fit the plugs"],
    tekst: ["Je krijgt vier vragen. Stel bij elke vraag in hoeveel ingangen en hoeveel uitgangen het netwerk nodig heeft.", "You get four questions. For each question set how many inputs and how many outputs the network needs."],
    opdracht: ["Los alle vier de vragen op. Let bij de derde goed op de kleuren.", "Solve all four questions. Watch the colours in the third one."]
  },
  vragen: [
    {
      q: ["Een foto van 10 bij 10 puntjes in kleur gaat een netwerk in. Hoeveel ingangen zijn er?", "A colour photo of 10 by 10 dots goes into a network. How many inputs are there?"],
      opts: [
        ["300", "300"],
        ["100", "100"],
        ["30", "30"],
        ["10", "10"]
      ],
      a: 0,
      why: ["Er zijn 100 puntjes, en elk puntje heeft drie getallen: rood, groen en blauw.", "There are 100 dots, and each dot has three numbers: red, green and blue."]
    },
    {
      q: ["Waarom geef je de dag van de week zeven ingangen en niet één getal van 1 tot 7?", "Why do you give the day of the week seven inputs and not one number from 1 to 7?"],
      opts: [
        ["Zondag is niet meer waard dan maandag", "Sunday is not worth more than Monday"],
        ["Een netwerk kan niet verder tellen dan drie", "A network cannot count further than three"],
        ["Met één ingang kan een netwerk nooit trainen", "With one input a network can never train"],
        ["Zeven ingangen rekenen altijd sneller dan één", "Seven inputs always calculate faster than one"]
      ],
      a: 0,
      why: ["Met één getal lijkt het of de dagen een volgorde en een grootte hebben. Met een ingang per dag niet.", "With one number it looks as if the days have an order and a size. With one input per day it does not."]
    },
    {
      q: ["Een model kent vier soorten vogels en je wilt er een vijfde bij. Wat verandert er zeker?", "A model knows four kinds of birds and you want a fifth. What certainly changes?"],
      opts: [
        ["De uitgangslaag krijgt een neuron erbij", "The output layer gets an extra neuron"],
        ["Alle foto’s moeten een puntje groter worden", "All photos must become one dot bigger"],
        ["Het aantal ingangen gaat van vier naar vijf", "The number of inputs goes from four to five"],
        ["Er verandert niets, het leert dat vanzelf", "Nothing changes, it learns that by itself"]
      ],
      a: 0,
      why: ["Elke soort heeft een eigen uitgang nodig. Dat nieuwe neuron moet daarna nog getraind worden.", "Each kind needs its own output. That new neuron still has to be trained afterwards."]
    }
  ],
  kern: [
    ["Elk getal over een voorbeeld is een ingang.", "Every number about an example is an input."],
    ["Elke soort die je wilt kiezen, krijgt een uitgang.", "Every kind you want to choose gets an output."],
    ["Een nieuwe soort erbij betekent een nieuwe uitgang, en opnieuw trainen.", "A new kind means a new output, and training again."]
  ]
});
