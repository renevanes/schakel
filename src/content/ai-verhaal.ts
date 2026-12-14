/**
 * Het verhaal van het AI-pad (keuze Rene, 13 dec 2026): drie korte kijklessen zonder spullen vooraan, net als bij Computer bouwen.
 * Wat AI om je heen doet, waar het op draait en de reis door het pad. Proefjes in src/ai-verhaal.ts, teksten als [Nederlands, Engels].
 */
import type { PcLesson, Words } from './pc-lessen';

const q = (qq: Words, opts: Words[], why: Words) => ({ q: qq, opts, a: 0, why });

/** De eerste les van het AI-pad. */
export const AI_START = 'ai-verhaal-overal';

/** Proefje les 1: wat raadt de AI in elk apparaat? */
export const GUESS_KINDS: Words[] = [['Wie is dit?', 'Who is this?'], ['Welk woord hoor ik?', 'Which word do I hear?'], ['Wat wil je hierna zien?', 'What do you want to see next?'], ['Welk woord past hier?', 'Which word fits here?']];
export const GUESS_CASES: { what: Words; right: number }[] = [
  { what: ['Je telefoon gaat open als hij je gezicht ziet', 'Your phone unlocks when it sees your face'], right: 0 },
  { what: ['Onder een filmpje verschijnen vanzelf ondertitels', 'Subtitles appear by themselves under a video'], right: 1 },
  { what: ['Na een filmpje staat het volgende al klaar', 'After a video the next one is already waiting'], right: 2 },
  { what: ['Een chatbot schrijft een antwoord op je vraag', 'A chatbot writes an answer to your question'], right: 3 },
];

/** Proefje les 2: een neuron met drie ingangen van gewicht 1 en drempel 2. */
export const STEM_WEIGHTS = [1, 1, 1];
export const STEM_THRESHOLD = 2;
export const stemSum = (x: boolean[]): number => x.reduce((s, on, i) => s + (on ? STEM_WEIGHTS[i] : 0), 0);
export const stemYes = (x: boolean[]): boolean => stemSum(x) >= STEM_THRESHOLD;

export const AI_VERHAAL_LESSONS: PcLesson[] = [
  {
    slug: AI_START,
    title: ['AI is overal om je heen', 'AI is all around you'],
    goal: ['Ontdek waar je AI elke dag tegenkomt, en wat al die apparaten gemeen hebben: ze raden.', 'Discover where you meet AI every day, and what all those devices have in common: they guess.'],
    learn: ['AI geeft bij iets nieuws het antwoord dat het meest waarschijnlijk is, op grond van heel veel voorbeelden. Daaronder zit gewoon rekenen.', 'AI gives the most likely answer for something new, based on a great many examples. Underneath it is just calculation.'],
    cards: [
      {
        h: ['Je gebruikt het elke dag', 'You use it every day'],
        p: ['Je telefoon gaat open als hij je gezicht ziet. Onder een filmpje staan vanzelf ondertitels. Na een filmpje staat het volgende al klaar. Een vertaalapp maakt van jouw zin een Engelse. En een chatbot schrijft een antwoord. In al die dingen zit AI.', 'Your phone unlocks when it sees your face. Subtitles appear under a video by themselves. After a video, the next one is already waiting. A translation app turns your sentence into another language. And a chatbot writes an answer. All of those things contain AI.'],
        levels: {
          bouwer: ['Gezichtsherkenning op je telefoon, automatische ondertitels (spraakherkenning), aanbevelingen voor de volgende video, een vertaalapp en een chatbot (een taalmodel) gebruiken allemaal AI: kunstmatige intelligentie.', 'Face recognition on your phone, automatic subtitles (speech recognition), recommendations for the next video, a translation app and a chatbot (a language model) all use AI: artificial intelligence.'],
          maker: ['Al deze toepassingen gebruiken neurale netwerken: beeldherkenning voor gezichten, spraakherkenning die geluid omzet in tokens, aanbevelingssystemen die voorspellen waar je op klikt, en transformers voor vertalen en chatten.', 'All these applications use neural networks: image recognition for faces, speech recognition that turns sound into tokens, recommender systems that predict what you will click, and transformers for translating and chatting.'],
        },
      },
      {
        h: ['Ze raden allemaal', 'They all guess'],
        p: ['Wat hebben ze gemeen? Ze krijgen iets nieuws: een gezicht, een geluid, een zin. En ze raden het antwoord dat het best past. Dat kunnen ze omdat ze eerst heel veel voorbeelden hebben gezien. Een gok is goed vaak, maar niet altijd.', 'What do they have in common? They get something new: a face, a sound, a sentence. And they guess the answer that fits best. They can do that because they first saw a great many examples. A guess is often right, but not always.'],
        levels: {
          bouwer: ['Een AI-model krijgt nieuwe invoer en voorspelt het meest waarschijnlijke antwoord. Dat leerde het van trainingsdata: heel veel voorbeelden met het goede antwoord. Een voorspelling is een kans, geen zekerheid.', 'An AI model gets new input and predicts the most likely answer. It learned that from training data: a great many examples with the right answer. A prediction is a probability, not a certainty.'],
          maker: ['Elk van deze modellen schat een kansverdeling: P(antwoord | invoer). Het kiest het antwoord met de hoogste kans of trekt er een uit. De kansen komen uit training op voorbeelden, dus fouten zijn altijd mogelijk.', 'Each of these models estimates a probability distribution: P(answer | input). It picks the answer with the highest probability or samples one. The probabilities come from training on examples, so mistakes are always possible.'],
        },
      },
      {
        h: ['Geen tovenarij', 'No magic'],
        p: ['Achter elke AI zit gewoon rekenen. Getallen keer gewichten, alles bij elkaar opgeteld, miljarden keren per seconde, op dezelfde soort chips als in elke computer. In dit pad ontdek je stap voor stap hoe dat rekenen kan raden, en waarom het soms misgaat.', 'Behind every AI is just calculation. Numbers times weights, all added up, billions of times per second, on the same kind of chips as in any computer. In this path you discover step by step how that calculation can guess, and why it sometimes goes wrong.'],
        levels: {
          bouwer: ['Een neuraal netwerk rekent met gewichten: invoer keer gewicht, opgeteld, en dan een drempel. Dat gebeurt miljarden keren per seconde op een processor of videokaart (GPU). In dit pad leer je hoe dat werkt.', 'A neural network calculates with weights: input times weight, added up, then a threshold. That happens billions of times per second on a processor or graphics card (GPU). In this path you learn how that works.'],
          maker: ['Een neuraal netwerk is een reeks matrixvermenigvuldigingen met een niet-lineaire functie ertussen. Een groot taalmodel doet per token honderden miljarden bewerkingen, verdeeld over duizenden rekenkernen.', 'A neural network is a series of matrix multiplications with a non-linear function in between. A large language model does hundreds of billions of operations per token, spread over thousands of compute cores.'],
        },
      },
    ],
    widget: { w: 'raden', h: ['Wat raadt het?', 'What does it guess?'], p: ['Kies bij elk apparaat wat het steeds moet raden.', 'For each device, choose what it keeps having to guess.'], goal: ['Koppel alle vier de apparaten aan wat ze raden.', 'Match all four devices to what they guess.'] },
    quiz: [
      q(['Wat hebben gezichtsherkenning, ondertitels en een chatbot gemeen?', 'What do face recognition, subtitles and a chatbot have in common?'], [['Ze raden het antwoord dat het best past', 'They guess the answer that fits best'], ['Ze volgen een lijstje regels dat een mens schreef', 'They follow a list of rules a person wrote'], ['Ze zijn nooit fout', 'They are never wrong'], ['Ze werken zonder stroom', 'They work without electricity']], ['Ze kregen veel voorbeelden en raden nu bij iets nieuws.', 'They got many examples and now guess for something new.']),
      q(['Waar komt de kennis van een AI vandaan?', 'Where does the knowledge of an AI come from?'], [['Uit heel veel voorbeelden', 'From a great many examples'], ['Uit een woordenboek in de chip', 'From a dictionary inside the chip'], ['Het weet het vanzelf', 'It knows it by itself'], ['Uit de vragen die jij net stelde', 'From the questions you just asked']], ['Een model leert patronen uit voorbeelden. Zonder voorbeelden kan het niets raden.', 'A model learns patterns from examples. Without examples it cannot guess anything.']),
      q(['Wat zit er onder een AI?', 'What is underneath an AI?'], [['Rekenen: getallen keer gewichten, opgeteld', 'Calculation: numbers times weights, added up'], ['Een klein mensje dat meedenkt', 'A tiny person thinking along'], ['Toverspreuken in de software', 'Magic spells in the software'], ['Een opname van alle antwoorden', 'A recording of all answers']], ['Het is rekenen, heel veel en heel snel. Daarom kan het ook fouten maken.', 'It is calculation, a lot of it and very fast. That is why it can also make mistakes.']),
    ],
  },
  {
    slug: 'ai-verhaal-van-schakelaar-tot-neuron',
    title: ['Van schakelaartje tot neuron', 'From tiny switch to neuron'],
    goal: ['Zie dat AI draait op dezelfde schakelaartjes als elke computer, en dat een neuron een poortwachter is die stemmen telt.', 'See that AI runs on the same tiny switches as any computer, and that a neuron is a gatekeeper that counts votes.'],
    learn: ['Een neuron telt zijn ingangen op, elk met een gewicht, en zegt ja boven een drempel. Leren is die gewichten schuiven.', 'A neuron adds up its inputs, each with a weight, and says yes above a threshold. Learning is moving those weights.'],
    cards: [
      {
        h: ['Dezelfde chips', 'The same chips'],
        p: ['AI draait niet op een speciaal brein, maar op gewone computers: chips vol stroomdeurtjes (transistors) die aan en uit gaan. Precies wat je in Computer bouwen zelf maakt. Alleen gebruikt AI er miljarden tegelijk, en rekent het met heel veel getallen.', 'AI does not run on a special brain, but on ordinary computers: chips full of valves (transistors) that switch on and off. Exactly what you make yourself in Build a computer. AI just uses billions at once, and calculates with a great many numbers.'],
        levels: {
          bouwer: ['AI draait op processors (CPU) en videokaarten (GPU): chips met miljarden transistors die poorten en rekenblokken vormen. Elk getal is een rij bits. Dat is dezelfde techniek als in jouw computer van Schakel, alleen veel groter.', 'AI runs on processors (CPU) and graphics cards (GPU): chips with billions of transistors forming gates and arithmetic blocks. Every number is a row of bits. That is the same technology as in your Schakel computer, only much bigger.'],
          maker: ['Een moderne GPU heeft tientallen miljarden transistors en duizenden rekenkernen die vermenigvuldigen-en-optellen in één tik doen. De gewichten staan als 16- of 8-bits getallen in het geheugen naast de chip.', 'A modern GPU has tens of billions of transistors and thousands of compute cores that multiply-and-add in one tick. The weights are stored as 16- or 8-bit numbers in the memory beside the chip.'],
        },
      },
      {
        h: ['Een poortwachter die stemmen telt', 'A gatekeeper that counts votes'],
        p: ['Een EN-poort (AND) zegt alleen ja als alle ingangen aan staan. Een neuron is soepeler: het telt hoeveel ingangen aan staan en zegt ja als het genoeg is. Elke ingang kan ook zwaarder of lichter tellen: dat is zijn gewicht.', 'An AND gate only says yes when all inputs are on. A neuron is more flexible: it counts how many inputs are on and says yes when it is enough. Each input can also count heavier or lighter: that is its weight.'],
        levels: {
          bouwer: ['Een neuron rekent een gewogen som: elke ingang keer zijn gewicht, opgeteld. Is de som minstens de drempel, dan geeft het 1. Met gewicht 1 en drempel 2 van de 3 krijg je een meerderheidspoort.', 'A neuron calculates a weighted sum: each input times its weight, added up. If the sum is at least the threshold, it gives 1. With weight 1 and threshold 2 out of 3 you get a majority gate.'],
          maker: ['y = 1 als Σ wᵢ · xᵢ ≥ θ. Met w = (1, 1, 1) en θ = 2 is dit de meerderheidsfunctie. Met θ = 3 is het EN (AND), met θ = 1 OF (OR). Een poort is dus een neuron met vaste gewichten.', 'y = 1 if Σ wᵢ · xᵢ ≥ θ. With w = (1, 1, 1) and θ = 2 this is the majority function. With θ = 3 it is AND, with θ = 1 OR. So a gate is a neuron with fixed weights.'],
        },
      },
      {
        h: ['Leren is gewichten schuiven', 'Learning is moving weights'],
        p: ['Bij een poort liggen de regels vast. Bij een neuron niet: na elke fout schuiven de gewichten een klein stukje, tot de antwoorden kloppen. Een groot model heeft miljarden gewichten, en niemand stelt ze met de hand in.', 'In a gate the rules are fixed. Not in a neuron: after every mistake the weights move a little, until the answers are right. A large model has billions of weights, and nobody sets them by hand.'],
        levels: {
          bouwer: ['Training past de gewichten aan met voorbeelden: na een fout schuift elk gewicht een stapje de goede kant op. Bij een groot model gaat dat over miljarden parameters, miljoenen keren.', 'Training adjusts the weights with examples: after a mistake every weight moves a step in the right direction. In a large model that covers billions of parameters, millions of times.'],
          maker: ['Elke trainingsstap rekent de helling van de fout naar elk gewicht uit (terugrekenen) en zet w ← w − η · ∂L/∂w. Hoe dat gaat, zie je in de lessen over neuronen en in de extra route Onder de motorkap.', 'Each training step calculates the slope of the error with respect to every weight (backpropagation) and sets w ← w − η · ∂L/∂w. How that works, you see in the lessons on neurons and in the extension Under the hood.'],
        },
      },
    ],
    widget: { w: 'stem', h: ['Een neuron dat stemmen telt', 'A neuron that counts votes'], p: ['Elke ingang telt 1. Het neuron zegt ja vanaf 2. Tik op de ingangen.', 'Each input counts 1. The neuron says yes from 2. Tap the inputs.'], goal: ['Laat het neuron ja zeggen, en daarna nee terwijl er nog één ingang aan staat.', 'Make the neuron say yes, and then no while one input is still on.'] },
    quiz: [
      q(['Waar draait AI op?', 'What does AI run on?'], [['Op chips met heel veel transistors, net als elke computer', 'On chips with a great many transistors, like any computer'], ['Op een echt brein in een pot', 'On a real brain in a jar'], ['Alleen op internet, zonder chips', 'Only on the internet, without chips'], ['Op een speciale stof die zelf denkt', 'On a special material that thinks by itself']], ['Het zijn dezelfde schakelaartjes als in Computer bouwen, alleen heel veel meer.', 'They are the same tiny switches as in Build a computer, only many more.']),
      q(['Wat doet een neuron?', 'What does a neuron do?'], [['Het telt zijn ingangen op, met gewichten, en zegt ja boven een drempel', 'It adds up its inputs, with weights, and says yes above a threshold'], ['Het onthoudt een hele zin', 'It remembers a whole sentence'], ['Het zegt alleen ja als alles aan staat', 'It only says yes when everything is on'], ['Het maakt zelf stroom', 'It makes its own electricity']], ['Een EN-poort (AND) wil alles aan; een neuron telt stemmen.', 'An AND gate wants everything on; a neuron counts votes.']),
      q(['Hoe leert een neuron?', 'How does a neuron learn?'], [['Na een fout schuiven de gewichten een stukje', 'After a mistake the weights move a little'], ['Iemand typt de goede gewichten in', 'Someone types in the right weights'], ['Het krijgt extra draadjes', 'It gets extra wires'], ['Het leert niet, het weet alles al', 'It does not learn, it already knows everything']], ['Met miljarden gewichten kan niemand het met de hand doen.', 'With billions of weights nobody can do it by hand.']),
    ],
  },
  {
    slug: 'ai-verhaal-jouw-reis',
    title: ['Jouw reis: van tekening tot taalmodel', 'Your journey: from drawing to language model'],
    goal: ['Bekijk wat je in elk hoofdstuk van dit pad maakt en welke vraag je daarna kunt beantwoorden.', 'See what you make in each chapter of this path and which question you can answer afterwards.'],
    learn: ['Je gaat van een model dat twee cijfers leert, via neuronen en beeldherkenning, naar taalmodellen en je eigen getrainde netwerk.', 'You go from a model that learns two digits, through neurons and image recognition, to language models and your own trained network.'],
    cards: [
      {
        h: ['Stap voor stap', 'Step by step'],
        p: ['Je begint klein: een model dat een 0 en een 1 leert herkennen. Daarna ontdek je hoe een neuron leert, hoe een netwerk plaatjes herkent en hoe een chatbot tekst schrijft. Daarna kijk je naar de AI om je heen: je tijdlijn, je spraakassistent en assistenten die zelf iets doen. Je eindigt met een netwerk dat jij zelf traint.', 'You start small: a model that learns to recognise a 0 and a 1. Then you discover how a neuron learns, how a network recognises pictures and how a chatbot writes text. Then you look at the AI around you: your feed, your voice assistant and assistants that act by themselves. You end with a network you train yourself.'],
        levels: {
          bouwer: ['De route: een eerste model trainen en toetsen, neuronen en lagen, beeldherkenning, taalmodellen, AI in je dagelijks leven, en een eindproject waarin je zelf een netwerk traint en toetst.', 'The route: train and test a first model, neurons and layers, image recognition, language models, AI in your daily life, and a final project in which you train and test a network yourself.'],
          maker: ['Je bouwt op van een classificatie met twee klassen, via de perceptron en een netwerk met een verborgen laag, naar convoluties en transformers. Wie de wiskunde wil zien, kiest het niveau Technisch of de extra route Onder de motorkap.', 'You build up from classification with two classes, through the perceptron and a network with a hidden layer, to convolutions and transformers. If you want to see the maths, choose the Technical level or the extension Under the hood.'],
        },
      },
      {
        h: ['Alles op je scherm', 'Everything on your screen'],
        p: ['Je hebt geen spullen nodig. Elke les heeft een proefje op je scherm, en je kunt niets kapotmaken. Wil je een neuron echt in je handen hebben, dan bouw je er later een op een prikbord, met lampjes en knoppen.', 'You need no parts. Every lesson has an experiment on your screen, and you cannot break anything. If you want to hold a neuron in your hands, you build one later on a board, with lights and buttons.'],
        levels: {
          bouwer: ['Alle proefjes rekenen in je browser, ook zonder internet. Twee bouwlessen zijn optioneel: Het neuron (met poorten) en Het neuron met stroomremmen (weerstanden en een vergelijker) op een prikbord (breadboard).', 'All experiments calculate in your browser, also without internet. Two building lessons are optional: The neuron (with gates) and The neuron with brakes (resistors and a comparator) on a board (breadboard).'],
          maker: ['De netwerken in de proefjes zijn klein genoeg om in een paar milliseconden te trainen op je telefoon. Bij Het neuron met stroomremmen telt een spanningsdeler de ingangen op en vergelijkt een LM393 de som met de drempel.', 'The networks in the experiments are small enough to train in a few milliseconds on your phone. In The neuron with brakes a voltage divider adds up the inputs and an LM393 compares the sum with the threshold.'],
        },
      },
      {
        h: ['Zo gaat een les', 'How a lesson goes'],
        p: ['Elke les heeft dezelfde stappen: uitleg, proberen, testen en klaar. Met Aa kies je hoeveel uitleg je wilt, van gewone woorden tot formules. Met het vraagteken vraag je Sam om hulp. Schakel onthoudt waar je was.', 'Every lesson has the same steps: explanation, try, test and done. With Aa you choose how much explanation you want, from ordinary words to formulas. With the question mark you ask Sam for help. Schakel remembers where you were.'],
        levels: {
          bouwer: ['Elke les heeft vier fasen: uitleg, proberen, testen en klaar. Met Aa wissel je tussen Gewone woorden, Met vakwoorden en Technisch. Je voortgang blijft op dit apparaat bewaard.', 'Every lesson has four phases: explanation, try, test and done. With Aa you switch between Ordinary words, With technical words and Technical. Your progress is kept on this device.'],
          maker: ['Op niveau Technisch zie je de formules achter elk proefje. Voortgang staat lokaal in je browser; met een Schakel-account zet je hem over naar een ander apparaat.', 'At the Technical level you see the formulas behind each experiment. Progress is stored locally in your browser; with a Schakel account you move it to another device.'],
        },
      },
    ],
    widget: { w: 'aireis', h: ['Wat je per hoofdstuk maakt', 'What you make in each chapter'], p: ['Tik op een hoofdstuk. Je ziet wat je dan kunt en welke vraag je daarna kunt beantwoorden.', 'Tap a chapter. You see what you can do then and which question you can answer afterwards.'], goal: ['Bekijk alle hoofdstukken.', 'Look at all the chapters.'] },
    quiz: [
      q(['Een model leert een 0 en een 1 uit elkaar houden. Waar leert het dat van?', 'A model learns to tell a 0 from a 1. What does it learn that from?'], [['Van voorbeelden: tekeningen waarbij het goede antwoord staat', 'From examples: drawings that come with the right answer'], ['Van regels die iemand voor elk cijfer opschreef', 'From rules someone wrote down for each digit'], ['Het weet het al voordat het iets ziet', 'It already knows before it sees anything'], ['Van een videokaart die cijfers kent', 'From a graphics card that knows digits']], ['Een model zoekt zelf het patroon in voorbeelden met het goede antwoord erbij. Dat heet trainen.', 'A model finds the pattern itself in examples that come with the right answer. That is called training.']),
      q(['Hoe zie je eerlijk of een getraind model het echt kan?', 'How do you fairly see whether a trained model can really do it?'], [['Je toetst het met tekeningen die het bij het trainen niet zag', 'You test it with drawings it did not see during training'], ['Je toetst het met dezelfde tekeningen als bij het trainen', 'You test it with the same drawings as in training'], ['Je vraagt het model of het zeker is', 'You ask the model whether it is sure'], ['Je kijkt hoe snel het rekent', 'You look at how fast it calculates']], ['Tekeningen die het al kent, kan het uit het hoofd hebben geleerd. Alleen nieuwe tekeningen laten zien of het echt het patroon snapt.', 'Drawings it already knows it may have learned by heart. Only new drawings show whether it really gets the pattern.']),
      q(['Wat doet een chatbot als hij een antwoord schrijft?', 'What does a chatbot do when it writes an answer?'], [['Hij kiest steeds een woord dat waarschijnlijk volgt', 'It keeps choosing a word that is likely to come next'], ['Hij zoekt het hele antwoord op in één boek', 'It looks up the whole answer in one book'], ['Hij begrijpt alles precies zoals een mens', 'It understands everything exactly like a person'], ['Hij kopieert altijd een antwoord van een website', 'It always copies an answer from a website']], ['Een taalmodel voorspelt woord voor woord wat er waarschijnlijk komt. Daarom klinkt het vloeiend, maar kan het ook iets verzinnen.', 'A language model predicts word by word what is likely to come. That is why it sounds fluent, but it can also make something up.']),
    ],
  },
];
