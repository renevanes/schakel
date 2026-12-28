import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "een-neuron",
  titel: ["Een neuron", "A neuron"],
  sub: ["Tellen met gewichten en een drempel", "Counting with weights and a threshold"],
  icoon: "gates",
  les: "het-neuron",
  kaarten: [
    {
      kop: ["Tellen in plaats van eisen", "Counting instead of demanding"],
      tekst: ["Een EN-poort (AND) eist dat alle ingangen aan staan. Een neuron is losser: het telt hoeveel ingangen aan staan en zegt ja als het genoeg is. Genoeg heet de drempel. Een alarm mag bijvoorbeeld afgaan als twee van de drie sensoren iets zien. Met alleen poorten heb je daar een hele puzzel voor nodig, met een neuron zet je de drempel gewoon op 2.", "An AND gatekeeper demands that all inputs are on. A neuron is looser: it counts how many inputs are on and says yes when it is enough. Enough is called the threshold. An alarm may, for example, go off when two of the three sensors see something. With gates alone you need a whole puzzle for that, with a neuron you simply set the threshold to 2."]
    },
    {
      kop: ["Gewichten", "Weights"],
      tekst: ["Elke ingang heeft een gewicht. Het neuron rekent ingang keer gewicht en telt alles op. Een gewicht van 2 telt dubbel, 0 telt niet mee. Zo kan een belangrijke ingang de doorslag geven, zoals de stem van een scheidsrechter meer telt dan die van een toeschouwer. Een gewicht onder nul kan ook: dan gaat er iets van de som af als die ingang aan staat, en wordt een ja minder waarschijnlijk.", "Every input has a weight. The neuron calculates input times weight and adds everything up. A weight of 2 counts double, 0 does not count. That way an important input can decide, just as a referee’s voice counts for more than a spectator’s. A weight below zero is possible too: then something is taken off the sum when that input is on, and a yes becomes less likely."]
    },
    {
      kop: ["Van neuron naar AI", "From neuron to AI"],
      tekst: ["Een AI bestaat uit heel veel neuronen in lagen. De gewichten stelt niemand met de hand in: die leert de AI zelf van voorbeelden. Bij elke fout schuiven ze een klein beetje, net zolang tot de antwoorden kloppen. Eén neuron is dus heel simpel; het bijzondere ontstaat pas als er miljarden samenwerken.", "An AI consists of a great many neurons in layers. Nobody sets the weights by hand: the AI learns them itself from examples. With each mistake they shift a little, until the answers are right. So one neuron is very simple; the special part only arises when billions work together."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Reken mee", "Work it out"],
      tekst: ["Ingangen 1, 0 en 1, gewichten 2, 1 en 1, drempel 3. Reken: 1 × 2 + 0 × 1 + 1 × 1 = 3. Dat haalt de drempel, dus het neuron zegt ja. Zou de eerste ingang uitgaan, dan blijft er maar 1 over en zegt het nee. De derde ingang alleen redt het dus niet, terwijl hij samen met de eerste precies genoeg is.", "Inputs 1, 0 and 1, weights 2, 1 and 1, threshold 3. Work it out: 1 × 2 + 0 × 1 + 1 × 1 = 3. That reaches the threshold, so the neuron says yes. If the first input went off, only 1 would be left and it says no. So the third input alone does not make it, while together with the first it is exactly enough."]
    },
    {
      kop: ["Een neuron kan EN en OF zijn", "A neuron can be AND and OR"],
      tekst: ["Twee ingangen met gewicht 1. Met drempel 2 moeten ze allebei aan: dat is EN. Met drempel 1 is één genoeg: dat is OF. Alleen door de drempel te veranderen krijg je een andere poortwachter. Je hoeft dus niets om te bouwen: één draai aan een knop is genoeg. ANDERS lukt zo niet, daar heb je meer neuronen voor nodig.", "Two inputs with weight 1. With threshold 2 both must be on: that is AND. With threshold 1 one is enough: that is OR. Just by changing the threshold you get a different gatekeeper. So you do not have to rebuild anything: one turn of a knob is enough. XOR cannot be done this way; for that you need more neurons."]
    }
  ],
  vragen: [
    {
      q: ["Drie ingangen met gewicht 1 en drempel 2. Twee ingangen staan aan. Wat zegt het neuron?", "Three inputs with weight 1 and threshold 2. Two inputs are on. What does the neuron say?"],
      opts: [
        ["Ja", "Yes"],
        ["Nee", "No"],
        ["Dat hangt van de derde af", "That depends on the third"],
        ["Pas ja als je de drempel verlaagt", "Yes only after you lower the threshold"]
      ],
      a: 0,
      why: ["De som is 2, en dat is de drempel.", "The sum is 2, and that is the threshold."]
    },
    {
      q: ["Met welke drempel is een neuron met drie gewichten 1 een EN-poort?", "With which threshold is a neuron with three weights of 1 an AND gatekeeper?"],
      opts: [
        ["3", "3"],
        ["1", "1"],
        ["2", "2"],
        ["4", "4"]
      ],
      a: 0,
      why: ["Alleen met alle drie aan wordt de som 3.", "Only with all three on does the sum become 3."]
    },
    {
      q: ["Wie stelt de gewichten van een AI in?", "Who sets the weights of an AI?"],
      opts: [
        ["De AI leert ze zelf van voorbeelden", "The AI learns them itself from examples"],
        ["Een programmeur, één voor één", "A programmer, one by one"],
        ["Ze staan vast in de chip", "They are fixed in the chip"],
        ["Ze veranderen vanzelf telkens wanneer je het model opent", "They change by themselves every time you open the model"]
      ],
      a: 0,
      why: ["Met miljarden gewichten kan niemand dat met de hand.", "With billions of weights nobody can do that by hand."]
    }
  ],
  kern: [
    ["Een neuron telt hoeveel ingangen aan staan, elk met een gewicht.", "A neuron counts how many inputs are on, each with a weight."],
    ["Komt de som boven de drempel, dan zegt het ja.", "If the sum reaches the threshold, it says yes."],
    ["Met een andere drempel kan een neuron EN (AND) of OF (OR) zijn.", "With a different threshold a neuron can be AND or OR."]
  ]
});
