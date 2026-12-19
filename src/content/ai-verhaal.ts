/**
 * Het verhaal van het AI-pad (keuze Rene, 13 dec 2026): drie korte kijklessen zonder spullen vooraan, net als bij Computer bouwen.
 * Wat AI om je heen doet, waar het op draait en hoe het in zeventig jaar veranderde. Proefjes in src/ai-verhaal.ts, teksten als [Nederlands, Engels].
 */
import type { PcLesson, Words } from './pc-lessen';
import { multi } from './kijk-vragen';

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
        p: ['Achter elke AI zit gewoon rekenen. Getallen keer gewichten, alles bij elkaar opgeteld, miljarden keren per seconde, op dezelfde soort chips als in elke computer. Dat rekenen kan raden, en daarom gaat het soms ook mis.', 'Behind every AI is just calculation. Numbers times weights, all added up, billions of times per second, on the same kind of chips as in any computer. That calculation can guess, and that is why it sometimes goes wrong.'],
        levels: {
          bouwer: ['Een neuraal netwerk rekent met gewichten: invoer keer gewicht, opgeteld, en dan een drempel. Dat gebeurt miljarden keren per seconde op een processor of videokaart (GPU). Het netwerk zelf begrijpt niets: het rekent alleen.', 'A neural network calculates with weights: input times weight, added up, then a threshold. That happens billions of times per second on a processor or graphics card (GPU). The network itself understands nothing: it only calculates.'],
          maker: ['Een neuraal netwerk is een reeks matrixvermenigvuldigingen met een niet-lineaire functie ertussen. Een groot taalmodel doet per token honderden miljarden bewerkingen, verdeeld over duizenden rekenkernen.', 'A neural network is a series of matrix multiplications with a non-linear function in between. A large language model does hundreds of billions of operations per token, spread over thousands of compute cores.'],
        },
      },
    ],
    widget: { w: 'raden', h: ['Wat raadt het?', 'What does it guess?'], p: ['Kies bij elk apparaat wat het steeds moet raden.', 'For each device, choose what it keeps having to guess.'], goal: ['Koppel alle vier de apparaten aan wat ze raden.', 'Match all four devices to what they guess.'] },
    quiz: [
      q(['Wat hebben gezichtsherkenning, ondertitels en een chatbot gemeen?', 'What do face recognition, subtitles and a chatbot have in common?'], [['Ze raden het antwoord dat het best past', 'They guess the answer that fits best'], ['Ze volgen een lijstje regels dat een mens schreef', 'They follow a list of rules a person wrote'], ['Ze zijn nooit fout', 'They are never wrong'], ['Ze werken zonder stroom', 'They work without electricity']], ['Ze kregen veel voorbeelden en raden nu bij iets nieuws.', 'They got many examples and now guess for something new.']),
      q(['Waar komt de kennis van een AI vandaan?', 'Where does the knowledge of an AI come from?'], [['Uit heel veel voorbeelden', 'From a great many examples'], ['Uit een woordenboek in de chip', 'From a dictionary inside the chip'], ['Het weet het vanzelf', 'It knows it by itself'], ['Uit de vragen die jij net stelde', 'From the questions you just asked']], ['Een model leert patronen uit voorbeelden. Zonder voorbeelden kan het niets raden.', 'A model learns patterns from examples. Without examples it cannot guess anything.']),
      q(['Wat zit er onder een AI?', 'What is underneath an AI?'], [['Rekenen: getallen keer gewichten, opgeteld', 'Calculation: numbers times weights, added up'], ['Een klein mensje dat meedenkt', 'A tiny person thinking along'], ['Een slim brein dat echt snapt wat je zegt', 'A clever brain that truly understands what you say'], ['Een grote lijst met alle vragen en antwoorden', 'A big list of every question and its answer']], ['Het is rekenen, heel veel en heel snel. Daarom kan het ook fouten maken.', 'It is calculation, a lot of it and very fast. That is why it can also make mistakes.']),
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
          bouwer: ['AI draait op processors (CPU) en videokaarten (GPU): chips met miljarden transistors die poorten en rekenblokken vormen. Elk getal is een rij bits. Dat is dezelfde techniek als in een rekenmachine of een stoplicht, alleen veel groter.', 'AI runs on processors (CPU) and graphics cards (GPU): chips with billions of transistors forming gates and arithmetic blocks. Every number is a row of bits. That is the same technology as in a calculator or a traffic light, only much bigger.'],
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
          maker: ['Elke trainingsstap rekent de helling van de fout naar elk gewicht uit (terugrekenen) en zet w ← w − η · ∂L/∂w. Hoe dat gaat, zie je in de lessen over neuronen en in het hoofdstuk Onder de motorkap van AI.', 'Each training step calculates the slope of the error with respect to every weight (backpropagation) and sets w ← w − η · ∂L/∂w. How that works, you see in the lessons on neurons and in the chapter Under the hood of AI.'],
        },
      },
    ],
    widget: { w: 'stem', h: ['Een neuron dat stemmen telt', 'A neuron that counts votes'], p: ['Elke ingang telt 1. Het neuron zegt ja vanaf 2. Tik op de ingangen.', 'Each input counts 1. The neuron says yes from 2. Tap the inputs.'], goal: ['Laat het neuron ja zeggen, en daarna nee terwijl er nog één ingang aan staat.', 'Make the neuron say yes, and then no while one input is still on.'] },
    quiz: [
      q(['Waar draait AI op?', 'What does AI run on?'], [['Op gewone chips met heel veel transistors', 'On ordinary chips with a great many transistors'], ['Op een echt brein in een pot', 'On a real brain in a jar'], ['Alleen op internet, dus niet op gewone chips', 'Only on the internet, so not on ordinary chips'], ['Op een speciale denkchip die anders werkt dan een computer', 'On a special thinking chip that works unlike a computer']], ['Het zijn dezelfde schakelaartjes als in Computer bouwen, alleen heel veel meer.', 'They are the same tiny switches as in Build a computer, only many more.']),
      q(['Wat doet een neuron?', 'What does a neuron do?'], [['Het telt ingangen met gewichten op en zegt ja vanaf een drempel', 'It adds up inputs with weights and says yes from a threshold'], ['Het onthoudt een hele zin en zegt die later weer op', 'It remembers a whole sentence and repeats it later'], ['Het zegt alleen ja als al zijn ingangen tegelijk aan staan', 'It only says yes when all of its inputs are on at the same time'], ['Het maakt zelf stroom, net als een batterij', 'It makes its own electricity, like a battery']], ['Een EN-poort (AND) wil alles aan; een neuron telt stemmen.', 'An AND gate wants everything on; a neuron counts votes.']),
      q(['Hoe leert een neuron?', 'How does a neuron learn?'], [['Na een fout schuiven de gewichten een stukje', 'After a mistake the weights move a little'], ['Iemand typt na elke fout de goede gewichten in', 'After each mistake someone types in the right weights'], ['Het krijgt bij elke fout een paar extra draadjes', 'It gets a few extra wires after every mistake'], ['Het leert niet, want het weet alles al', 'It does not learn, because it already knows everything']], ['Met miljarden gewichten kan niemand het met de hand doen.', 'With billions of weights nobody can do it by hand.']),
    ],
  },
  {
    slug: 'ai-verhaal-van-schaakcomputer-tot-chatbot',
    title: ['Van schaakcomputer tot chatbot', 'From chess computer to chatbot'],
    goal: ['Ontdek hoe AI in zeventig jaar veranderde: van regels die mensen opschreven naar modellen die zelf leren van miljoenen voorbeelden.', 'Discover how AI changed in seventy years: from rules people wrote down to models that learn by themselves from millions of examples.'],
    learn: ['Vroege AI volgde regels die mensen bedachten. Moderne AI leert patronen uit voorbeelden. Dat werkt pas sinds er genoeg voorbeelden en genoeg rekenkracht zijn.', 'Early AI followed rules that people thought up. Modern AI learns patterns from examples. That has only worked since there have been enough examples and enough computing power.'],
    cards: [
      {
        h: ['Kan een machine denken?', 'Can a machine think?'],
        p: ['In 1950 vroeg de Britse wiskundige Alan Turing zich af of een machine kan denken. Hij stelde een proef voor: als je via een scherm praat en niet merkt of het een mens of een machine is, wat is dan het verschil? In 1956 kreeg het onderzoek een naam: kunstmatige intelligentie, of AI.', 'In 1950 the British mathematician Alan Turing wondered whether a machine can think. He proposed a test: if you chat through a screen and cannot tell whether it is a person or a machine, what is the difference? In 1956 the research got a name: artificial intelligence, or AI.'],
        levels: {
          bouwer: ['De naam AI komt van een zomerbijeenkomst in Dartmouth in Amerika. De onderzoekers dachten dat het in een paar jaar zou lukken. Dat viel tegen: computers waren te traag en er waren te weinig voorbeelden. Er volgden periodes met weinig geld, de AI-winters.', 'The name AI comes from a summer meeting at Dartmouth in America. The researchers thought it would work within a few years. That was disappointing: computers were too slow and there were too few examples. Periods with little money followed, the AI winters.'],
          maker: ['In 1958 bouwde Frank Rosenblatt de perceptron: één neuron dat zijn gewichten bijstelt na een fout. In 1969 lieten Minsky en Papert zien dat één neuron geen ANDERS (XOR) kan leren. Pas met meerdere lagen en terugrekenen (backpropagation, bekend vanaf 1986) kon dat wel.', 'In 1958 Frank Rosenblatt built the perceptron: one neuron that adjusts its weights after a mistake. In 1969 Minsky and Papert showed that one neuron cannot learn XOR. Only with several layers and backpropagation (known from 1986) could it.'],
        },
      },
      {
        h: ['Schaken met regels', 'Chess with rules'],
        p: ['In 1997 versloeg de schaakcomputer Deep Blue wereldkampioen Garri Kasparov. Deep Blue leerde niet zelf. Hij rekende 200 miljoen stellingen per seconde door en beoordeelde ze met regels die schakers en programmeurs hadden opgeschreven: een toren is meer waard dan een paard.', 'In 1997 the chess computer Deep Blue beat world champion Garry Kasparov. Deep Blue did not learn by itself. It calculated 200 million positions per second and judged them with rules that chess players and programmers had written down: a rook is worth more than a knight.'],
        levels: {
          bouwer: ['Zo’n systeem met regels werkt goed als je de regels kunt opschrijven. Maar probeer eens op te schrijven hoe je een kat herkent op een foto. Dat lukt niet: er zijn te veel soorten katten, houdingen en lichtval.', 'Such a system with rules works well if you can write the rules down. But try writing down how you recognise a cat in a photo. That does not work: there are too many kinds of cats, poses and lighting.'],
          maker: ['Deep Blue gebruikte zoeken in een boom van zetten (minimax met alfa-bètasnoei) op speciale schaakchips, met een evaluatiefunctie van duizenden met de hand afgestelde kenmerken. Dat heet symbolische AI: kennis staat er expliciet in, niet in geleerde gewichten.', 'Deep Blue used search in a tree of moves (minimax with alpha-beta pruning) on special chess chips, with an evaluation function of thousands of hand-tuned features. That is called symbolic AI: knowledge is explicit, not in learned weights.'],
        },
      },
      {
        h: ['Leren van miljoenen voorbeelden', 'Learning from millions of examples'],
        p: ['In 2012 won een neuraal netwerk met grote voorsprong een wedstrijd in het herkennen van foto’s. Het had geleerd van 1,2 miljoen foto’s met het goede antwoord erbij, en rekende op videokaarten. In 2016 versloeg AlphaGo de beste go-spelers. Go heeft zoveel stellingen dat doorrekenen zoals Deep Blue onmogelijk is: AlphaGo had geleerd welke zetten goed voelen.', 'In 2012 a neural network won a photo recognition contest by a wide margin. It had learned from 1.2 million photos with the right answer, and calculated on graphics cards. In 2016 AlphaGo beat the best go players. Go has so many positions that calculating ahead like Deep Blue is impossible: AlphaGo had learned which moves feel good.'],
        levels: {
          bouwer: ['Drie dingen kwamen samen: veel voorbeelden van internet, snelle videokaarten die duizenden sommen tegelijk doen, en betere manieren om netwerken met veel lagen te trainen. Daarom heet dit deep learning: leren met diepe netwerken.', 'Three things came together: many examples from the internet, fast graphics cards that do thousands of sums at once, and better ways to train networks with many layers. That is why this is called deep learning: learning with deep networks.'],
          maker: ['AlexNet (2012) was een convolutienetwerk met 60 miljoen gewichten, getraind op ImageNet. Go heeft ongeveer 10¹⁷⁰ geldige stellingen, schaak ongeveer 10⁴⁴. AlphaGo combineerde een beleidsnetwerk en een waardenetwerk met boomzoeken, en verbeterde door tegen zichzelf te spelen.', 'AlexNet (2012) was a convolutional network with 60 million weights, trained on ImageNet. Go has about 10¹⁷⁰ legal positions, chess about 10⁴⁴. AlphaGo combined a policy network and a value network with tree search, and improved by playing against itself.'],
        },
      },
      {
        h: ['Taalmodellen', 'Language models'],
        p: ['In 2017 bedachten onderzoekers een nieuw soort netwerk, de transformer, dat goed is in letten op welke woorden bij elkaar horen. Getraind op enorme hoeveelheden tekst leerde zo’n model het volgende woord voorspellen. Eind 2022 kwam ChatGPT: binnen twee maanden gebruikten 100 miljoen mensen het.', 'In 2017 researchers came up with a new kind of network, the transformer, which is good at paying attention to which words belong together. Trained on enormous amounts of text, such a model learned to predict the next word. At the end of 2022 ChatGPT arrived: within two months 100 million people were using it.'],
        levels: {
          bouwer: ['Een taalmodel weet niet wat waar is. Het heeft geleerd welke woorden waarschijnlijk volgen. Daarom schrijft het vloeiend, maar kan het ook iets verzinnen. Na het voorspellen leert het nog van mensen welke antwoorden behulpzaam zijn.', 'A language model does not know what is true. It has learned which words are likely to follow. That is why it writes fluently, but can also make things up. After predicting, it also learns from people which answers are helpful.'],
          maker: ['Het artikel heette Attention Is All You Need. Een transformer verwerkt alle woorden van een tekst tegelijk en laat elk woord met aandacht (attention) kijken naar de andere. Daardoor kan training goed verdeeld worden over duizenden chips, en groeiden modellen naar honderden miljarden gewichten.', 'The paper was called Attention Is All You Need. A transformer processes all words of a text at once and lets each word look at the others with attention. That allows training to be spread well over thousands of chips, and models grew to hundreds of billions of weights.'],
        },
      },
    ],
    widget: { w: 'aigeschiedenis', h: ['Zet de geschiedenis op volgorde', 'Put the history in order'], p: ['Zet de stappen in de geschiedenis van AI op volgorde, van de oudste naar de nieuwste. Schuif met de pijltjes en kijk na.', 'Put the steps in the history of AI in order, from the oldest to the newest. Move them with the arrows and check.'], goal: ['Zet alle vijf op volgorde.', 'Put all five in order.'] },
    quiz: [
      q(['Wat is het grote verschil tussen Deep Blue en AlphaGo?', 'What is the big difference between Deep Blue and AlphaGo?'], [['Deep Blue volgde regels, AlphaGo leerde van voorbeelden', 'Deep Blue followed rules, AlphaGo learned from examples'], ['Deep Blue leerde van voorbeelden, AlphaGo volgde regels', 'Deep Blue learned from examples, AlphaGo followed rules'], ['AlphaGo rekende zonder chips, gewoon via internet', 'AlphaGo calculated without chips, just over the internet'], ['Er is geen verschil, ze rekenen allebei alles door', 'There is no difference, both calculate everything ahead']], ['Bij go zijn te veel stellingen om door te rekenen. AlphaGo leerde zelf welke zetten goed zijn.', 'In go there are too many positions to calculate ahead. AlphaGo learned by itself which moves are good.']),
      q(['Waarom is het moeilijk om met regels een kat op een foto te herkennen?', 'Why is it hard to recognise a cat in a photo with rules?'], [['Er zijn te veel soorten katten, houdingen en lichtval', 'There are too many kinds of cats, poses and lighting'], ['Katten bewegen te snel, dus elke foto is wazig', 'Cats move too fast, so every photo is blurry'], ['Een computer kan geen kleuren zien, alleen zwart en wit', 'A computer cannot see colours, only black and white'], ['Er bestaan te weinig foto’s van katten om regels te maken', 'There are too few photos of cats to make rules from']], ['Wat mensen zonder nadenken herkennen, is bijna niet in regels te vangen. Leren van voorbeelden lukt wel.', 'What people recognise without thinking can hardly be captured in rules. Learning from examples does work.']),
      multi(['Welke twee dingen maakten dat leren van voorbeelden vanaf 2012 ineens goed werkte?', 'Which two things made learning from examples suddenly work well from 2012 on?'], [['Er waren genoeg voorbeelden, zoals 1,2 miljoen foto’s', 'There were enough examples, such as 1.2 million photos'], ['Er was genoeg rekenkracht, op videokaarten', 'There was enough computing power, on graphics cards'], ['Het idee van een neuron werd toen pas bedacht', 'The idea of a neuron was only thought up then'], ['Computers konden toen zelf gaan denken', 'Computers could then start to think for themselves']], [0, 1], ['Het netwerk van 2012 leerde van 1,2 miljoen foto’s en rekende op videokaarten. Het idee van een neuron is veel ouder, en denken doet een computer nog steeds niet.', 'The 2012 network learned from 1.2 million photos and computed on graphics cards. The idea of a neuron is much older, and a computer still does not think.']),
    ],
  },
];

/** Het proefje Van schaakcomputer tot chatbot: de geschiedenis van AI op volgorde, en een vaste husseling om mee te beginnen. */
export const AI_TIJDLIJN: Words[] = [
  ['1950: Turing vraagt of een machine kan denken', '1950: Turing asks whether a machine can think'],
  ['1958: de perceptron, één neuron dat leert', '1958: the perceptron, one neuron that learns'],
  ['1997: Deep Blue wint met regels en rekenkracht', '1997: Deep Blue wins with rules and computing power'],
  ['2012: een netwerk leert foto’s herkennen', '2012: a network learns to recognise photos'],
  ['2022: een chatbot voor iedereen', '2022: a chatbot for everyone'],
];
export const AI_TIJDLIJN_START = [3, 0, 4, 2, 1];
