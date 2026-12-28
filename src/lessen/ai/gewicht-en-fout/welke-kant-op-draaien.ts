import { les } from '../../les.ts';

export default les({
  slug: "ai-welke-kant-op-draaien",
  titel: ["Welke kant op draaien?", "Which way to turn?"],
  doel: ["Ontdek met een heel klein duwtje of een gewicht groter of kleiner moet worden.", "Discover with a tiny nudge whether a weight should get bigger or smaller."],
  leer: ["Draai een klein beetje en kijk naar de fout. Stijgt hij, dan moet je de andere kant op.", "Turn a little and look at the error. If it rises, you have to go the other way."],
  kaarten: [
    {
      kop: ["Je kent maar één punt", "You only know one point"],
      tekst: ["Het model staat op gewicht 5. De rit van 2 kilometer duurde 8 minuten en het model zegt 10. De fout is 2 × 2 = 4. Meer weet je niet: het dal eromheen heb je niet getekend. Moet het gewicht nu omhoog of omlaag? Aan de fout van 4 zie je dat niet, want bij gewicht 3 is hij ook 4. Je hebt dus nog iets nodig. Gelukkig is er een simpele truc, en die ken je van een oude radio: draai een klein beetje en luister of het beter wordt.", "The model is set to weight 5. The ride of 2 kilometres took 8 minutes and the model says 10. The error is 2 × 2 = 4. That is all you know: you have not drawn the valley around it. Should the weight go up or down now? The error of 4 does not tell you, because at weight 3 it is 4 as well. So you need something more. Luckily there is a simple trick, and you know it from an old radio: turn it a little and listen whether it gets better."],
      bouwer: ["De fout zelf zegt hoe slecht het gaat, niet waarom. Voor leren heb je de verandering van de fout nodig: wat gebeurt ermee als dit ene gewicht een beetje verschuift?", "The error itself says how badly it is going, not why. For learning you need the change of the error: what happens to it when this one weight shifts a little?"],
      maker: ["De waarde L(w) in één punt zegt niets over de richting. Daarvoor heb je de afgeleide dL/dw nodig, of een tweede meting vlakbij. Hier geldt L(3) = L(5) = 4, terwijl de afgeleiden daar −8 en +8 zijn.", "The value L(w) at one point says nothing about the direction. For that you need the derivative dL/dw, or a second measurement nearby. Here L(3) = L(5) = 4, while the derivatives there are −8 and +8."]
    },
    {
      kop: ["Een klein duwtje", "A small nudge"],
      tekst: ["Draai het gewicht een klein beetje omhoog, van 5 naar 5,1. Het model zegt nu 2 × 5,1 = 10,2 minuten en zit er 2,2 naast. De fout wordt 2,2 × 2,2 = 4,84. Dat is meer dan 4, dus omhoog is de verkeerde kant. Het gewicht moet kleiner. Begin je bij gewicht 3, dan gaat het andersom. Van 3 naar 3,1 zegt het model 6,2 minuten, nog 1,8 ernaast. De fout zakt van 4 naar 3,24, dus daar is omhoog juist goed.", "Turn the weight up a little, from 5 to 5.1. The model now says 2 × 5.1 = 10.2 minutes and is 2.2 off. The error becomes 2.2 × 2.2 = 4.84. That is more than 4, so up is the wrong way. The weight must get smaller. If you start at weight 3, it is the other way round. From 3 to 3.1 the model says 6.2 minutes, still 1.8 off. The error drops from 4 to 3.24, so there up is the right way."],
      bouwer: ["Je hoeft maar één kant te proberen. Wordt de fout groter als je omhoog gaat, dan wordt hij kleiner als je omlaag gaat. Alleen precies op de bodem klopt dat niet: daar stijgt hij aan beide kanten.", "You only need to try one side. If the error gets bigger when you go up, it gets smaller when you go down. Only exactly at the bottom that does not hold: there it rises on both sides."],
      maker: ["Voor een gladde functie geldt dicht bij een punt: L(w + h) ≈ L(w) + h · L′(w). Bij een kleine h bepaalt het teken van L′ dus of een stap helpt. Neem je h te groot, dan tel je de kromming mee en kan de uitkomst misleiden.", "For a smooth function, close to a point: L(w + h) ≈ L(w) + h · L′(w). So for a small h the sign of L′ decides whether a step helps. If you take h too large, you include the curvature and the outcome can mislead you."]
    },
    {
      kop: ["Hoe hard verandert de fout?", "How fast does the error change?"],
      tekst: ["Het duwtje zegt nog meer. Het gewicht ging 0,1 omhoog en de fout 0,84. Dat is 8,4 keer zoveel. Maak het duwtje kleiner, dan wordt dat getal preciezer. Van 5 naar 5,01 gaat de fout van 4 naar 4,0804: dat is 8,04 keer zoveel. Hoe kleiner het duwtje, hoe dichter je bij 8 komt. Dat getal heet de helling: hoeveel de fout verandert als het gewicht verandert. Een grote helling betekent dat draaien hier veel uitmaakt.", "The nudge tells you more. The weight went up 0.1 and the error 0.84. That is 8.4 times as much. Make the nudge smaller, and that number gets more precise. From 5 to 5.01 the error goes from 4 to 4.0804: that is 8.04 times as much. The smaller the nudge, the closer you get to 8. That number is called the slope: how much the error changes when the weight changes. A big slope means that turning makes a big difference here."],
      bouwer: ["Helling = verandering van de fout gedeeld door de verandering van het gewicht. Hier is dat 0,84 ÷ 0,1 = 8,4. Het getal waar je steeds dichter bij komt als het duwtje kleiner wordt, heet de afgeleide.", "Slope = change of the error divided by the change of the weight. Here that is 0.84 ÷ 0.1 = 8.4. The number you get closer and closer to as the nudge gets smaller is called the derivative."],
      maker: ["Je rekent hier (L(w + h) − L(w)) ÷ h uit, met h het duwtje. Voor L(w) = (2w − 8)² is de afgeleide 2 · (2w − 8) · 2 = 8 · (w − 4), dus precies 8 bij w = 5. Bij h = 0,1 zit er nog 4h = 0,4 kromming bij.", "Here you work out (L(w + h) − L(w)) ÷ h, with h the nudge. For L(w) = (2w − 8)² the derivative is 2 · (2w − 8) · 2 = 8 · (w − 4), so exactly 8 at w = 5. With h = 0.1 there is still 4h = 0.4 of curvature in it."]
    },
    {
      kop: ["Plus, min of nul", "Plus, minus or zero"],
      tekst: ["Aan het teken van de helling zie je de richting. Is de helling plus, zoals +8 bij gewicht 5, dan stijgt de fout als je het gewicht groter maakt. Dus maak je het kleiner. Is de helling min, zoals −8 bij gewicht 3, dan daalt de fout als je het gewicht groter maakt. Dus maak je het groter. Is de helling nul, dan maakt een klein duwtje bijna niets uit, en laat je het gewicht staan. Je draait dus altijd tegen het teken in.", "The sign of the slope shows you the direction. If the slope is plus, like +8 at weight 5, the error rises when you make the weight bigger. So you make it smaller. If the slope is minus, like −8 at weight 3, the error falls when you make the weight bigger. So you make it bigger. If the slope is zero, a small nudge makes almost no difference, and you leave the weight alone. So you always turn against the sign."],
      bouwer: ["In één regel: nieuw gewicht = oud gewicht − een stukje van de helling. Het minteken doet het werk. Bij +8 gaat er iets af, en bij −8 komt er iets bij, want min een negatief getal is plus.", "In one line: new weight = old weight − a piece of the slope. The minus sign does the work. With +8 something is taken off, and with −8 something is added, because minus a negative number is plus."],
      maker: ["Dit is w ← w − η · dL/dw. Met η = 0,1 gaat w = 5 naar 5 − 0,8 = 4,2 en w = 3 naar 3 + 0,8 = 3,8. Allebei komen ze dichter bij 4. Een helling van nul is nodig voor een bodem, maar ook een top of een zadelpunt heeft helling nul.", "This is w ← w − η · dL/dw. With η = 0.1, w = 5 goes to 5 − 0.8 = 4.2 and w = 3 to 3 + 0.8 = 3.8. Both get closer to 4. A slope of zero is needed for a bottom, but a top or a saddle point has slope zero too."]
    },
    {
      kop: ["Elk gewicht krijgt zijn eigen helling", "Every weight gets its own slope"],
      tekst: ["Heeft het model meer gewichten, dan geef je ze om de beurt een duwtje en houd je de rest stil. Zo vind je voor elk gewicht een eigen helling. De ene kan +8 zijn en de andere −0,2. Het eerste gewicht moet dan flink omlaag, het tweede een klein beetje omhoog. Bij miljoenen gewichten is duwtje voor duwtje veel te traag, want je moet het model voor elk gewicht opnieuw laten rekenen. Netwerken rekenen alle hellingen daarom in één keer uit, van achter naar voren.", "If the model has more weights, you nudge them one at a time and keep the rest still. That way you find a separate slope for each weight. One may be +8 and another −0.2. The first weight then has to go down quite a bit, the second up a little. With millions of weights, nudge by nudge is far too slow, because the model has to calculate again for every weight. That is why networks work out all slopes in one go, from back to front."],
      bouwer: ["Alle hellingen van achter naar voren uitrekenen heet terugrekenen (backpropagation). De uitkomst is dezelfde als met duwtjes, alleen preciezer en veel sneller. Makers gebruiken duwtjes nog wel om hun rekenwerk te controleren.", "Working out all slopes from back to front is called backpropagation. The result is the same as with nudges, only more precise and much faster. Makers do still use nudges to check their calculations."],
      maker: ["Een duwtje voor één gewicht en stilhouden van de rest geeft de partiële afgeleide ∂L/∂wᵢ. Met n gewichten kosten duwtjes n + 1 voorwaartse berekeningen. Terugrekenen kost er ongeveer twee tot drie, hoeveel gewichten er ook zijn.", "Nudging one weight and keeping the rest still gives the partial derivative ∂L/∂wᵢ. With n weights, nudges cost n + 1 forward calculations. Backpropagation costs about two to three, however many weights there are."]
    }
  ],
  proef: {
    w: "duwtje",
    kop: ["Proefje: geef het gewicht een duwtje", "Try it: give the weight a nudge"],
    tekst: ["De rit was 2 kilometer en duurde 8 minuten. Het dal zie je niet. Geef het gewicht een duwtje van 0,1 omhoog en kijk wat de fout doet. Kies dan of het gewicht kleiner of groter moet worden.", "The ride was 2 kilometres and took 8 minutes. You do not see the valley. Nudge the weight up by 0.1 and see what the error does. Then choose whether the weight should get smaller or bigger."],
    opdracht: ["Kies bij vier gewichten de goede kant.", "Choose the right way for four weights."]
  },
  vragen: [
    {
      q: ["Je maakt een gewicht een klein beetje groter, en de fout gaat van 9 naar 8,4. Wat doe je?", "You make a weight a little bigger, and the error goes from 9 to 8.4. What do you do?"],
      opts: [["Het gewicht verder kleiner maken dan het was", "Make the weight smaller than it was"], ["Het gewicht groter maken", "Make the weight bigger"], ["Het gewicht laten staan", "Leave the weight as it is"], ["Een andere rit kiezen", "Choose a different ride"]],
      a: 1,
      why: ["De fout daalde toen het gewicht groter werd, dus groter is de goede kant.", "The error fell when the weight got bigger, so bigger is the right way."]
    },
    {
      q: ["Het gewicht gaat 0,1 omhoog en de fout 0,5. Hoe groot is de helling ongeveer?", "The weight goes up 0.1 and the error 0.5. Roughly how big is the slope?"],
      opts: [["0,05", "0.05"], ["0,6", "0.6"], ["5", "5"], ["50", "50"]],
      a: 2,
      why: ["0,5 ÷ 0,1 = 5: de fout verandert vijf keer zoveel als het gewicht.", "0.5 ÷ 0.1 = 5: the error changes five times as much as the weight."]
    },
    {
      q: ["Een netwerk heeft een miljoen gewichten. Waarom geeft het niet elk gewicht apart een duwtje?", "A network has a million weights. Why does it not nudge each weight separately?"],
      opts: [["Een duwtje maakt het gewicht voorgoed kapot", "A nudge breaks the weight for good"], ["Dan verandert het goede antwoord", "Then the right answer changes"], ["De helling is voor elk gewicht even groot", "The slope is equally big for every weight"], ["Dan moet het voor elk gewicht opnieuw rekenen", "Then it has to calculate again for every weight"]],
      a: 3,
      why: ["Een miljoen duwtjes is een miljoen keer rekenen voor één stap. Terugrekenen vindt alle hellingen in één keer.", "A million nudges means calculating a million times for one step. Backpropagation finds all slopes in one go."]
    }
  ],
  kern: [
    ["De fout alleen zegt niet welke kant je op moet. Een klein duwtje wel.", "The error alone does not say which way to go. A small nudge does."],
    ["De helling is hoeveel de fout verandert als het gewicht verandert.", "The slope is how much the error changes when the weight changes."],
    ["Is de helling plus, maak het gewicht kleiner. Is hij min, maak het groter.", "If the slope is plus, make the weight smaller. If it is minus, make it bigger."]
  ]
});
