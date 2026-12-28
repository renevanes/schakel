import { les } from '../../les.ts';

export default les({
  slug: "ai-verhaal-van-schakelaar-tot-neuron",
  titel: ["Van schakelaartje tot neuron", "From tiny switch to neuron"],
  doel: ["Zie dat AI draait op dezelfde schakelaartjes als elke computer, en dat een neuron een poortwachter is die stemmen telt.", "See that AI runs on the same tiny switches as any computer, and that a neuron is a gatekeeper that counts votes."],
  leer: ["Een neuron telt zijn ingangen op, elk met een gewicht, en zegt ja boven een drempel. Leren is die gewichten schuiven.", "A neuron adds up its inputs, each with a weight, and says yes above a threshold. Learning is moving those weights."],
  kaarten: [
    {
      kop: ["Dezelfde chips", "The same chips"],
      tekst: ["AI draait niet op een speciaal brein, maar op gewone computers: chips vol stroomdeurtjes (transistors) die aan en uit gaan. Precies wat je in Computer bouwen zelf maakt. Alleen gebruikt AI er miljarden tegelijk, en rekent het met heel veel getallen. Er zit dus geen geheim onderdeel in dat denkt. Alles wat knap lijkt, komt uit de hoeveelheid en uit de getallen die erin staan.", "AI does not run on a special brain, but on ordinary computers: chips full of valves (transistors) that switch on and off. Exactly what you make yourself in Build a computer. AI just uses billions at once, and calculates with a great many numbers. So there is no secret part inside that thinks. Everything that seems clever comes from the quantity and from the numbers in it."],
      bouwer: ["AI draait op processors (CPU) en videokaarten (GPU): chips met miljarden transistors die poorten en rekenblokken vormen. Elk getal is een rij bits. Dat is dezelfde techniek als in een rekenmachine of een stoplicht, alleen veel groter.", "AI runs on processors (CPU) and graphics cards (GPU): chips with billions of transistors forming gates and arithmetic blocks. Every number is a row of bits. That is the same technology as in a calculator or a traffic light, only much bigger."],
      maker: ["Een moderne GPU heeft tientallen miljarden transistors en duizenden rekenkernen die vermenigvuldigen-en-optellen in één tik doen. De gewichten staan als 16- of 8-bits getallen in het geheugen naast de chip.", "A modern GPU has tens of billions of transistors and thousands of compute cores that multiply-and-add in one tick. The weights are stored as 16- or 8-bit numbers in the memory beside the chip."]
    },
    {
      kop: ["Een poortwachter die stemmen telt", "A gatekeeper that counts votes"],
      tekst: ["Een EN-poort (AND) zegt alleen ja als alle ingangen aan staan. Een neuron is soepeler: het telt hoeveel ingangen aan staan en zegt ja als het genoeg is. Elke ingang kan ook zwaarder of lichter tellen: dat is zijn gewicht. Zo kan één ingang de doorslag geven, terwijl een andere er bijna niet toe doet. Een gewicht kan ook onder nul zijn: dan gaat er iets van de telling af als die ingang aan staat, en wordt een ja minder waarschijnlijk. Eén bouwsteen kan zo heel veel verschillende regels zijn.", "An AND gate only says yes when all inputs are on. A neuron is more flexible: it counts how many inputs are on and says yes when it is enough. Each input can also count heavier or lighter: that is its weight. That way one input can be decisive, while another hardly matters. A weight can also be below zero: then something is taken off the count when that input is on, and a yes becomes less likely. So one building block can be a great many different rules."],
      bouwer: ["Een neuron rekent een gewogen som: elke ingang keer zijn gewicht, opgeteld. Is de som minstens de drempel, dan geeft het 1. Met gewicht 1 en drempel 2 van de 3 krijg je een meerderheidspoort.", "A neuron calculates a weighted sum: each input times its weight, added up. If the sum is at least the threshold, it gives 1. With weight 1 and threshold 2 out of 3 you get a majority gate."],
      maker: ["y = 1 als Σ wᵢ · xᵢ ≥ θ. Met w = (1, 1, 1) en θ = 2 is dit de meerderheidsfunctie. Met θ = 3 is het EN (AND), met θ = 1 OF (OR). Een poort is dus een neuron met vaste gewichten.", "y = 1 if Σ wᵢ · xᵢ ≥ θ. With w = (1, 1, 1) and θ = 2 this is the majority function. With θ = 3 it is AND, with θ = 1 OR. So a gate is a neuron with fixed weights."]
    },
    {
      kop: ["Leren is gewichten schuiven", "Learning is moving weights"],
      tekst: ["Bij een poort liggen de regels vast. Bij een neuron niet: na elke fout schuiven de gewichten een klein stukje, tot de antwoorden kloppen. Een groot model heeft miljarden gewichten, en niemand stelt ze met de hand in. Het lijkt op leren fietsen: niemand geeft je de hoek van je stuur door, je valt en je past je aan. Na genoeg keren gaat het goed, zonder dat je kunt opschrijven wat je precies veranderd hebt.", "In a gate the rules are fixed. Not in a neuron: after every mistake the weights move a little, until the answers are right. A large model has billions of weights, and nobody sets them by hand. It is like learning to ride a bicycle: nobody tells you the angle of your handlebars, you fall and you adjust. After enough tries it works, without your being able to write down what exactly you changed."],
      bouwer: ["Training past de gewichten aan met voorbeelden: na een fout schuift elk gewicht een stapje de goede kant op. Bij een groot model gaat dat over miljarden parameters, miljoenen keren.", "Training adjusts the weights with examples: after a mistake every weight moves a step in the right direction. In a large model that covers billions of parameters, millions of times."],
      maker: ["Elke trainingsstap rekent de helling van de fout naar elk gewicht uit (terugrekenen) en zet w ← w − η · ∂L/∂w. Hoe dat gaat, zie je in de lessen over neuronen en in het hoofdstuk Onder de motorkap van AI.", "Each training step calculates the slope of the error with respect to every weight (backpropagation) and sets w ← w − η · ∂L/∂w. How that works, you see in the lessons on neurons and in the chapter Under the hood of AI."]
    },
    {
      kop: ["Een rekenvoorbeeld", "A worked example"],
      tekst: ["Stel, een neuron moet zeggen of je een jas aan moet. Het heeft drie ingangen: is het koud, regent het en waait het? Elke ingang telt 1, en het neuron zegt ja vanaf 2. Het is koud en het waait, maar het regent niet: 1 + 0 + 1 = 2. Dat is genoeg, dus: jas aan. Is het alleen koud, dan is de som 1, en zegt het nee. Haat je regen, geef die dan gewicht 2.", "Say a neuron has to tell you whether to wear a coat. It has three inputs: is it cold, is it raining and is it windy? Each input counts 1, and the neuron says yes from 2. It is cold and windy, but not raining: 1 + 0 + 1 = 2. That is enough, so: coat on. If it is only cold, the sum is 1, and it says no. If you hate rain, give it weight 2."],
      bouwer: ["Invoer (koud, regen, wind) = (1, 0, 1), alle gewichten 1, drempel 2. Gewogen som 2 ≥ 2, dus uitgang 1. Met invoer (1, 0, 0) is de som 1 en de uitgang 0.", "Input (cold, rain, wind) = (1, 0, 1), all weights 1, threshold 2. Weighted sum 2 ≥ 2, so output 1. With input (1, 0, 0) the sum is 1 and the output 0."],
      maker: ["Met gewichten 1 en drempel 2 is dit een meerderheidsfunctie van drie bits. Met drempel 1 wordt het een OF, met drempel 3 een EN. Eén drempelneuron kan zo elke poort maken die je met tellen kunt beschrijven.", "With weights 1 and threshold 2 this is a majority function of three bits. With threshold 1 it becomes an OR, with threshold 3 an AND. One threshold neuron can make any gatekeeper you can describe by counting."]
    },
    {
      kop: ["Van neuron naar chatbot", "From neuron to chatbot"],
      tekst: ["Een chatbot is gebouwd uit precies zulke sommetjes. Alleen staan er geen drie neuronen, maar miljoenen, in lagen achter elkaar. De ingangen zijn geen koud of warm, maar getallen die voor stukjes tekst staan. En de gewichten zijn niet allemaal 1, maar geleerd uit enorm veel tekst. Het idee is hetzelfde als bij jouw jasneuron. Alleen kun je het niet meer natellen.", "A chatbot is built from exactly such little sums. Only there are not three neurons but millions, in layers one after another. The inputs are not cold or warm, but numbers that stand for pieces of text. And the weights are not all 1, but learned from an enormous amount of text. The idea is the same as with your coat neuron. Only you can no longer check it by hand."],
      bouwer: ["Een taalmodel is een neuraal netwerk met tientallen lagen. Elke laag doet hetzelfde als een neuron, maar voor duizenden neuronen tegelijk: vermenigvuldigen, optellen en een zachte drempel. Het verschil met jouw neuron zit in de schaal en in het leren.", "A language model is a neural network with dozens of layers. Each layer does the same as a neuron, but for thousands of neurons at once: multiply, add and a soft threshold. The difference with your neuron is in the scale and in the learning."],
      maker: ["Een groot taalmodel heeft tientallen tot honderden lagen met elk een aandachtsdeel en een deel met gewone neuronen (feed-forward). Samen zijn dat miljarden gewichten. Een antwoord van één token vraagt ongeveer twee rekenstappen per gewicht.", "A large language model has dozens to hundreds of layers, each with an attention part and a part with ordinary neurons (feed-forward). Together that is billions of weights. An answer of one token takes about two calculation steps per weight."]
    },
    {
      kop: ["Heel veel en heel snel", "Very many and very fast"],
      tekst: ["Jouw jasneuron reken je met de hand uit in een paar seconden: drie keer vermenigvuldigen, optellen, vergelijken. Een videokaart in een datacenter doet zulke sommetjes ook, maar dan ongeveer duizend biljoen per seconde. Daarom kan een chatbot in een tel een antwoord schrijven waar miljarden gewichten aan te pas komen. Met jouw tempo ben je aan één woord duizenden jaren bezig.", "You can work out your coat neuron by hand in a few seconds: multiply three times, add up, compare. A graphics card in a data centre also does such little sums, but about a thousand million million per second. That is why a chatbot can write an answer in a moment that involves billions of weights. At your pace one word would take you thousands of years."],
      bouwer: ["Een videokaart heeft duizenden kleine rekenkernen die allemaal tegelijk vermenigvuldigen en optellen. Een neuron is precies dat soort werk, dus een hele laag past in één klap op de chip.", "A graphics card has thousands of small compute cores that all multiply and add at the same time. A neuron is exactly that kind of work, so a whole layer fits on the chip in one go."],
      maker: ["Een moderne datacenter-GPU haalt rond 10¹⁵ bewerkingen per seconde met 16-bits getallen. Vaak is niet het rekenen de grens, maar het ophalen van de gewichten uit het geheugen: een paar terabyte per seconde.", "A modern data-centre GPU reaches around 10¹⁵ operations per second with 16-bit numbers. Often the limit is not the calculating, but fetching the weights from memory: a few terabytes per second."]
    },
    {
      kop: ["Een zachte drempel", "A soft threshold"],
      tekst: ["Het jasneuron zegt alleen ja of nee. Om te leren is dat lastig: schuif je een gewicht een klein beetje, dan verandert het antwoord vaak helemaal niet, of ineens helemaal. Daarom zeggen neuronen in AI liever iets als 0,7: best wel ja. Dan zie je bij elk klein schuifje of het beter of slechter wordt. Het is het verschil tussen een lichtknop en een dimmer: aan een dimmer voel je of je de goede kant op draait.", "The coat neuron only says yes or no. That makes learning hard: shift a weight a little, and the answer often does not change at all, or suddenly changes completely. That is why neurons in AI prefer to say something like 0.7: fairly yes. Then you see with every small shift whether it gets better or worse. It is the difference between a light switch and a dimmer: with a dimmer you feel whether you are turning the right way."],
      bouwer: ["In plaats van een harde drempel gebruikt een neuron een vloeiende kromme: ver onder de drempel bijna 0, ver erboven bijna 1, en ertussen geleidelijk. Zo kan het netwerk met kleine stapjes leren.", "Instead of a hard threshold a neuron uses a smooth curve: far below the threshold almost 0, far above it almost 1, and gradually in between. That way the network can learn in small steps."],
      maker: ["Zo’n activatiefunctie moet een helling hebben, anders werkt terugrekenen niet. Vroeger was dat de S-kromme (sigmoïde); nu meestal ReLU: max(0, x). Die is goedkoop te rekenen en laat de helling in diepe netwerken minder snel verdwijnen.", "Such an activation function has to have a slope, otherwise backpropagation does not work. In the past that was the S-curve (sigmoid); now usually ReLU: max(0, x). It is cheap to compute and lets the slope fade less quickly in deep networks."]
    }
  ],
  proef: {
    w: "stem",
    kop: ["Een neuron dat stemmen telt", "A neuron that counts votes"],
    tekst: ["Elke ingang telt 1. Het neuron zegt ja vanaf 2. Tik op de ingangen.", "Each input counts 1. The neuron says yes from 2. Tap the inputs."],
    opdracht: ["Laat het neuron ja zeggen, en daarna nee terwijl er nog één ingang aan staat.", "Make the neuron say yes, and then no while one input is still on."]
  },
  vragen: [
    {
      q: ["Waar draait AI op?", "What does AI run on?"],
      opts: [
        ["Op gewone chips met heel veel transistors", "On ordinary chips with a great many transistors"],
        ["Op een echt brein in een pot", "On a real brain in a jar"],
        ["Alleen op internet, dus niet op gewone chips", "Only on the internet, so not on ordinary chips"],
        ["Op een speciale denkchip die anders werkt dan een computer", "On a special thinking chip that works unlike a computer"]
      ],
      a: 0,
      why: ["Het zijn dezelfde schakelaartjes als in Computer bouwen, alleen heel veel meer.", "They are the same tiny switches as in Build a computer, only many more."]
    },
    {
      q: ["Wat doet een neuron?", "What does a neuron do?"],
      opts: [
        ["Het telt ingangen met gewichten op en zegt ja vanaf een drempel", "It adds up inputs with weights and says yes from a threshold"],
        ["Het onthoudt een hele zin en zegt die later weer op", "It remembers a whole sentence and repeats it later"],
        ["Het zegt alleen ja als al zijn ingangen tegelijk aan staan", "It only says yes when all of its inputs are on at the same time"],
        ["Het maakt zelf stroom, net als een batterij", "It makes its own electricity, like a battery"]
      ],
      a: 0,
      why: ["Een EN-poort (AND) wil alles aan; een neuron telt stemmen.", "An AND gate wants everything on; a neuron counts votes."]
    },
    {
      q: ["Hoe leert een neuron?", "How does a neuron learn?"],
      opts: [
        ["Na een fout schuiven de gewichten een stukje", "After a mistake the weights move a little"],
        ["Iemand typt na elke fout de goede gewichten in", "After each mistake someone types in the right weights"],
        ["Het krijgt bij elke fout een paar extra draadjes", "It gets a few extra wires after every mistake"],
        ["Het leert niet, want het weet alles al", "It does not learn, because it already knows everything"]
      ],
      a: 0,
      why: ["Met miljarden gewichten kan niemand het met de hand doen.", "With billions of weights nobody can do it by hand."]
    }
  ],
  kern: [
    ["AI draait op gewone chips vol stroomdeurtjes (transistors).", "AI runs on ordinary chips full of valves (transistors)."],
    ["Een neuron telt zijn ingangen op, elk met een gewicht, en zegt ja boven een drempel.", "A neuron adds up its inputs, each with a weight, and says yes above a threshold."],
    ["Leren is die gewichten na elke fout een stukje schuiven.", "Learning is shifting those weights a little after each mistake."]
  ]
});
