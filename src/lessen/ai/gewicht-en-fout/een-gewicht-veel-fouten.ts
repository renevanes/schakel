import { les } from '../../les.ts';

export default les({
  slug: "ai-een-gewicht-veel-fouten",
  titel: ["Eén gewicht, veel fouten", "One weight, many errors"],
  doel: ["Reken bij elk gewicht de fout uit en ontdek waarom er een dal ontstaat.", "Work out the error for every weight and discover why a valley appears."],
  leer: ["Bij elk gewicht hoort een fout. Zet je ze naast elkaar, dan krijg je een dal met het beste gewicht op de bodem.", "Every weight has its error. Put them side by side and you get a valley with the best weight at the bottom."],
  kaarten: [
    {
      kop: ["Wat kan er nog veranderen?", "What can still change?"],
      tekst: ["Je fietste 2 kilometer in 8 minuten. Dat is gebeurd en dat verander je niet meer. Het model rekent kilometers keer gewicht, en staat op gewicht 6. Het zegt dus 12 minuten: 4 ernaast. De fout is dat verschil keer zichzelf, dus 4 × 4 = 16. Wil je die fout kleiner maken, dan kun je niet aan de kilometers komen en ook niet aan de 8 minuten. Er is maar één ding waar je aan kunt draaien, en dat is het gewicht.", "You cycled 2 kilometres in 8 minutes. That has happened and you cannot change it any more. The model calculates kilometres times weight, and is set to weight 6. So it says 12 minutes: 4 off. The error is that difference times itself, so 4 × 4 = 16. If you want to make that error smaller, you cannot touch the kilometres, nor the 8 minutes. There is only one thing you can turn, and that is the weight."],
      bouwer: ["De voorbeelden staan vast en de gewichten bewegen: zo werkt al het trainen. Verander je het goede antwoord om de fout klein te krijgen, dan heeft het model niets geleerd over echte ritten.", "The examples are fixed and the weights move: that is how all training works. If you change the right answer to get a small error, the model has learned nothing about real rides."],
      maker: ["Vul de vaste getallen in en de fout wordt een functie van w alleen: L(w) = (2w − 8)². Dat is geen eigenschap van het model alleen, maar van het model samen met deze voorbeelden. Andere voorbeelden geven een andere L.", "Fill in the fixed numbers and the error becomes a function of w alone: L(w) = (2w − 8)². That is not a property of the model alone, but of the model together with these examples. Other examples give a different L."]
    },
    {
      kop: ["Reken het na: elk gewicht zijn fout", "Work it out: every weight its error"],
      tekst: ["Probeer de gewichten één voor één, steeds met dezelfde rit van 2 kilometer in 8 minuten. Gewicht 2 zegt 4 minuten: 4 ernaast, fout 16. Gewicht 3 zegt 6: 2 ernaast, fout 4. Gewicht 4 zegt 8: precies goed, fout 0. Gewicht 5 zegt 10: weer 2 ernaast, fout 4. Gewicht 6 zegt 12: 4 ernaast, fout 16. Bij elk gewicht hoort dus één fout. Zo krijg je een lijstje met paren: dit gewicht, die fout.", "Try the weights one by one, always with the same ride of 2 kilometres in 8 minutes. Weight 2 says 4 minutes: 4 off, error 16. Weight 3 says 6: 2 off, error 4. Weight 4 says 8: exactly right, error 0. Weight 5 says 10: 2 off again, error 4. Weight 6 says 12: 4 off, error 16. So every weight has one error. That gives you a list of pairs: this weight, that error."],
      bouwer: ["Gewicht 3 en gewicht 5 hebben dezelfde fout, maar om een andere reden: 3 geeft een te korte tijd en 5 een te lange. Door het kwadraat zie je dat verschil in de fout zelf niet meer.", "Weight 3 and weight 5 have the same error, but for a different reason: 3 gives a time that is too short and 5 one that is too long. Because of the square you can no longer see that difference in the error itself."],
      maker: ["L(w) = (2w − 8)² = 4 · (w − 4)². De factor 4 is de invoer in het kwadraat. Een langere rit maakt het dal dus steiler: bij 5 kilometer in 20 minuten geldt L(w) = 25 · (w − 4)². Daarom schaalt men invoer vaak naar ongeveer dezelfde grootte.", "L(w) = (2w − 8)² = 4 · (w − 4)². The factor 4 is the input squared. So a longer ride makes the valley steeper: for 5 kilometres in 20 minutes L(w) = 25 · (w − 4)². That is why inputs are often scaled to roughly the same size."]
    },
    {
      kop: ["Van lijstje naar tekening", "From list to drawing"],
      tekst: ["Zet elk paar als een punt in een tekening. Hoe verder naar rechts, hoe groter het gewicht. Hoe hoger, hoe groter de fout. Verbind de punten en je ziet een dal: links hoog, in het midden laag, rechts weer hoog. Let op wat je hier ziet. Het is geen kaart van je fietsrit, en er staan geen kilometers of minuten in. Elk punt is een andere stand van het model, en de hoogte zegt hoe slecht die stand het doet.", "Put every pair as a point in a drawing. Further to the right means a bigger weight. Higher means a bigger error. Connect the points and you see a valley: high on the left, low in the middle, high again on the right. Notice what you are looking at. It is not a map of your ride, and there are no kilometres or minutes in it. Every point is a different setting of the model, and the height says how badly that setting does."],
      bouwer: ["Er zijn dus twee tekeningen die je niet moet verwarren. In de ene staan de ritten: kilometers tegen minuten. In de andere staan de gewichten tegen de fout. Eén lijn in de eerste tekening is één punt in de tweede.", "So there are two drawings you should not mix up. One shows the rides: kilometres against minutes. The other shows the weights against the error. One line in the first drawing is one point in the second."],
      maker: ["De eerste tekening heeft de assen x en y, de tweede de assen w en L. Trainen is een wandeling door de tweede tekening. Bij elke stap hoort in de eerste tekening een iets andere lijn door de punten.", "The first drawing has the axes x and y, the second the axes w and L. Training is a walk through the second drawing. With each step comes a slightly different line through the points in the first drawing."]
    },
    {
      kop: ["Waarom is het een dal?", "Why is it a valley?"],
      tekst: ["Is het gewicht te klein, dan zegt het model steeds een te korte tijd. Is het te groot, dan zegt het een te lange tijd. Allebei is fout, dus aan twee kanten loopt de fout op. Ergens ertussen ligt het gewicht dat het beste past. En hoe verder je van dat beste gewicht af zit, hoe harder het stijgt. Bij 1 ernaast in het gewicht is de fout 4, bij 2 al 16 en bij 3 is hij 36. Daarom wordt het dal naar de randen toe steeds steiler.", "If the weight is too small, the model always says too short a time. If it is too big, it says too long a time. Both are wrong, so the error rises on both sides. Somewhere in between is the weight that fits best. And the further you are from that best weight, the faster it rises. With the weight 1 off the error is 4, with 2 it is already 16 and with 3 it is 36. That is why the valley gets steeper and steeper towards the edges."],
      bouwer: ["Die vorm komt van het kwadraat en heet een parabool. Zou je de gewone afstand nemen in plaats van het kwadraat, dan kreeg je een V: overal even steil, met een scherpe punt onderaan.", "That shape comes from the square and is called a parabola. If you took the plain distance instead of the square, you would get a V: equally steep everywhere, with a sharp point at the bottom."],
      maker: ["Een som van kwadraten van een lineair model is convex: er is één dal en geen valse bodems. Zodra er lagen met bochten tussen zitten, geldt dat niet meer. Dan kan het verlieslandschap meerdere dalen en vlakke stukken hebben.", "A sum of squares of a linear model is convex: there is one valley and there are no false bottoms. As soon as there are layers with bends in between, that no longer holds. Then the loss landscape can have several valleys and flat stretches."]
    },
    {
      kop: ["Twee ritten, één dal", "Two rides, one valley"],
      tekst: ["Met één rit kan de fout nul worden. Neem er een tweede bij: 1 kilometer in 3 minuten. Die rit wil gewicht 3, terwijl de andere gewicht 4 wil. Je neemt nu het gemiddelde van de twee fouten. Bij gewicht 3 is dat (0 + 4) ÷ 2 = 2, en bij gewicht 4 is het (1 + 0) ÷ 2 = 0,5. Je krijgt weer één dal, maar de bodem ligt niet meer op nul. Geen enkel gewicht past precies bij allebei. Het beste gewicht is dan het beste compromis.", "With one ride the error can become zero. Add a second one: 1 kilometre in 3 minutes. That ride wants weight 3, while the other wants weight 4. You now take the average of the two errors. At weight 3 that is (0 + 4) ÷ 2 = 2, and at weight 4 it is (1 + 0) ÷ 2 = 0.5. You get one valley again, but the bottom is no longer at zero. No single weight fits both exactly. The best weight is then the best compromise."],
      bouwer: ["De bodem ligt hier bij gewicht 3,8, met een fout van 0,4. Dat is dichter bij 4 dan bij 3, omdat de rit van 2 kilometer sterker reageert op het gewicht en dus zwaarder meetelt.", "The bottom here is at weight 3.8, with an error of 0.4. That is closer to 4 than to 3, because the ride of 2 kilometres reacts more strongly to the weight and so counts more heavily."],
      maker: ["De bodem van de gemiddelde kwadratische fout ligt bij w = Σxy ÷ Σx² = (2 · 8 + 1 · 3) ÷ (4 + 1) = 3,8. Voor een lineair model kun je hem dus rechtstreeks uitrekenen. Voor een netwerk met lagen bestaat zo’n formule niet, en moet je zoeken.", "The bottom of the mean squared error is at w = Σxy ÷ Σx² = (2 · 8 + 1 · 3) ÷ (4 + 1) = 3.8. So for a linear model you can work it out directly. For a network with layers no such formula exists, and you have to search."]
    },
    {
      kop: ["Alles uitproberen lukt niet", "Trying everything does not work"],
      tekst: ["Met één gewicht kun je zeven standen proberen en de laagste kiezen. Met twee gewichten van elk zeven standen zijn het er al 7 × 7 = 49. Met tien gewichten zijn het er ruim 282 miljoen, en een echt netwerk heeft er miljoenen of miljarden. Je kunt het hele dal dus nooit tekenen. Een netwerk kent alleen het punt waar het nu staat. Het heeft een slimmere manier nodig om te weten welke kant het op moet.", "With one weight you can try seven settings and pick the lowest. With two weights of seven settings each there are already 7 × 7 = 49. With ten weights there are over 282 million, and a real network has millions or billions. So you can never draw the whole valley. A network only knows the point where it is now. It needs a smarter way to know which way to go."],
      bouwer: ["Makers proberen wel alle combinaties van een paar instellingen, zoals de leersnelheid en het aantal lagen. Dat zijn er tientallen of honderden. Voor de gewichten zelf doen ze dat nooit.", "Makers do try all combinations of a few settings, such as the learning rate and the number of layers. That is dozens or hundreds. They never do that for the weights themselves."],
      maker: ["Het aantal combinaties groeit exponentieel: k standen voor n gewichten geeft kⁿ. Dat heet de vloek van de dimensies. De helling uitrekenen kost daarentegen ongeveer evenveel als een paar keer vooruit rekenen, hoe groot n ook is.", "The number of combinations grows exponentially: k settings for n weights gives kⁿ. That is called the curse of dimensionality. Working out the slope, by contrast, costs about as much as a few forward calculations, however large n is."]
    }
  ],
  proef: {
    w: "dalTekenen",
    kop: ["Proefje: teken zelf het dal", "Try it: draw the valley yourself"],
    tekst: ["De rit was 2 kilometer en duurde 8 minuten. Kies een gewicht. Je ziet wat het model zegt, hoeveel het ernaast zit en hoe groot de fout is. Elk gewicht dat je probeert, wordt een punt in de tekening.", "The ride was 2 kilometres and took 8 minutes. Choose a weight. You see what the model says, how far off it is and how big the error is. Every weight you try becomes a point in the drawing."],
    opdracht: ["Probeer alle zeven gewichten, tot het hele dal er staat.", "Try all seven weights, until the whole valley is there."]
  },
  vragen: [
    {
      q: ["Een rit van 2 kilometer duurde 8 minuten. Het gewicht staat op 1. Hoe groot is de fout?", "A ride of 2 kilometres took 8 minutes. The weight is set to 1. How big is the error?"],
      opts: [["6", "6"], ["36", "36"], ["12", "12"], ["49", "49"]],
      a: 1,
      why: ["Het model zegt 2 × 1 = 2 minuten. Dat is 6 ernaast, en 6 × 6 = 36.", "The model says 2 × 1 = 2 minutes. That is 6 off, and 6 × 6 = 36."]
    },
    {
      q: ["Wat betekent één punt in de tekening van het dal?", "What does one point in the drawing of the valley mean?"],
      opts: [["Eén rit, met zijn kilometers en minuten", "One ride, with its kilometres and minutes"], ["Eén plek op de kaart waar je fietste", "One place on the map where you cycled"], ["Eén gewicht, met zijn fout", "One weight, with its error"], ["Eén neuron in het netwerk", "One neuron in the network"]],
      a: 2,
      why: ["Naar rechts staat het gewicht en omhoog de fout. De ritten zelf staan er niet in.", "To the right is the weight and upwards is the error. The rides themselves are not in it."]
    },
    {
      q: ["Zet deze stappen op volgorde om één punt van het dal te vinden.", "Put these steps in order to find one point of the valley."],
      opts: [["Kies een gewicht", "Choose a weight"], ["Reken uit wat het model bij de rit zegt", "Work out what the model says for the ride"], ["Kijk hoeveel dat scheelt met de echte tijd", "See how much that differs from the real time"], ["Doe dat verschil keer zichzelf", "Multiply that difference by itself"], ["Zet een punt op die hoogte", "Put a point at that height"]],
      kind: "order",
      why: ["Van gewicht naar antwoord, van antwoord naar verschil, van verschil naar fout. Die fout is de hoogte van het punt.", "From weight to answer, from answer to difference, from difference to error. That error is the height of the point."]
    }
  ],
  kern: [
    ["De voorbeelden staan vast. Alleen aan het gewicht kun je draaien.", "The examples are fixed. Only the weight can be turned."],
    ["Te klein en te groot zijn allebei fout, dus de fout loopt aan twee kanten op: een dal.", "Too small and too big are both wrong, so the error rises on both sides: a valley."],
    ["Bij veel gewichten kun je het dal niet tekenen, dus moet een netwerk slim zoeken.", "With many weights you cannot draw the valley, so a network has to search cleverly."]
  ]
});
