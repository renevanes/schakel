import { les } from '../../les.ts';

export default les({
  slug: "ai-van-gewicht-naar-antwoord",
  titel: ["Van gewicht naar antwoord", "From weight to answer"],
  doel: ["Draai zelf aan een gewicht en zie hoe het antwoord van een model meebeweegt.", "Turn a weight yourself and see how the answer of a model moves along."],
  leer: ["Een model rekent zijn invoer keer een gewicht. Verander je het gewicht, dan verandert elk antwoord.", "A model multiplies its input by a weight. Change the weight and every answer changes."],
  kaarten: [
    {
      kop: ["Een gewicht is een getal waar je aan draait", "A weight is a number you can turn"],
      tekst: ["Je wilt weten hoe lang een fietsrit duurt. Een heel klein model doet dat met één som: kilometers keer een getal. Neem je 4 als getal, dan zegt het bij 2 kilometer: 2 × 4 = 8 minuten. Dat getal is het gewicht. Het lijkt op de knop van een kookplaat: de pan blijft dezelfde, maar de stand bepaalt wat er gebeurt. Een model bestaat uit zulke knoppen. Dit model heeft er één, een chatbot heeft er miljarden.", "You want to know how long a bike ride takes. A tiny model does that with one sum: kilometres times a number. If you take 4 as the number, it says for 2 kilometres: 2 × 4 = 8 minutes. That number is the weight. It is like the knob of a cooker: the pan stays the same, but the setting decides what happens. A model is made of such knobs. This model has one, a chatbot has billions."],
      bouwer: ["De getallen waar een model mee rekent, heten samen de parameters. Bij dit fietsmodel is er één parameter, en die kun je nog begrijpen: 4 betekent dat elke kilometer 4 minuten kost.", "The numbers a model calculates with are together called the parameters. This cycling model has one parameter, and you can still understand it: 4 means that every kilometre takes 4 minutes."],
      maker: ["Als formule: ŷ = w · x, met x de invoer in kilometers, w het gewicht en ŷ de voorspelling. Het gewicht heeft hier zelfs een eenheid, minuten per kilometer. In een groot netwerk is die betekenis per gewicht meestal niet meer terug te vinden.", "As a formula: ŷ = w · x, with x the input in kilometres, w the weight and ŷ the prediction. Here the weight even has a unit, minutes per kilometre. In a large network that meaning per weight can usually no longer be found."]
    },
    {
      kop: ["Zelfde rit, ander gewicht", "Same ride, different weight"],
      tekst: ["Houd de rit gelijk: 2 kilometer. Draai nu alleen aan het gewicht. Bij gewicht 3 zegt het model 6 minuten, bij gewicht 4 zegt het 8 en bij gewicht 5 zegt het 10. Elke stap van 1 omhoog geeft hier 2 minuten meer, omdat het gewicht keer 2 kilometer gaat. Er is niets nieuws gemeten en de weg is niet langer geworden. Alleen het getal in het model is anders, en daardoor geeft het een ander antwoord.", "Keep the ride the same: 2 kilometres. Now turn only the weight. With weight 3 the model says 6 minutes, with weight 4 it says 8 and with weight 5 it says 10. Every step of 1 up gives 2 minutes more here, because the weight is multiplied by 2 kilometres. Nothing new was measured and the road did not get longer. Only the number in the model is different, and that is why it gives a different answer."],
      bouwer: ["Een klein stapje werkt net zo. Zet je het gewicht van 4 op 4,1, dan gaat het antwoord van 8 naar 8,2 minuten. Het antwoord verandert dus met de verandering van het gewicht, keer de invoer.", "A small step works the same way. If you move the weight from 4 to 4.1, the answer goes from 8 to 8.2 minutes. So the answer changes by the change in the weight, times the input."],
      maker: ["In formule: Δŷ = x · Δw. De invoer x is dus precies hoe gevoelig het antwoord is voor dit gewicht. Bij een invoer van 0 maakt draaien aan het gewicht helemaal niets uit, en valt er van dat voorbeeld ook niets te leren.", "As a formula: Δŷ = x · Δw. So the input x is exactly how sensitive the answer is to this weight. With an input of 0, turning the weight makes no difference at all, and nothing can be learned from that example either."]
    },
    {
      kop: ["De invoer wisselt, het gewicht blijft", "The input changes, the weight stays"],
      tekst: ["Invoer en gewicht zijn allebei getallen, dus je haalt ze snel door elkaar. De invoer komt van buiten: vandaag fiets je 2 kilometer, morgen 5. Het gewicht zit in het model en blijft bij elke rit hetzelfde. Met gewicht 4 zegt het model 8 minuten voor 2 kilometer en 20 voor 5 kilometer. Draai je het gewicht naar 5, dan veranderen al die antwoorden tegelijk: 10 en 25. Eén knop werkt dus door in alles wat het model zegt.", "Input and weight are both numbers, so they are easily mixed up. The input comes from outside: today you cycle 2 kilometres, tomorrow 5. The weight is inside the model and stays the same for every ride. With weight 4 the model says 8 minutes for 2 kilometres and 20 for 5 kilometres. Turn the weight to 5, and all those answers change at once: 10 and 25. So one knob affects everything the model says."],
      bouwer: ["Tijdens het gebruik staan de gewichten stil. Alleen tijdens het trainen worden ze aangepast. Daarom geeft jouw vraag aan een chatbot hem geen nieuwe gewichten: je vraag is invoer.", "While a model is being used, the weights stand still. They are only adjusted during training. That is why your question does not give a chatbot new weights: your question is input."],
      maker: ["Alleen antwoord geven met vaste gewichten heet inferentie. Bij het trainen draai je het om: dan houd je de voorbeelden vast en is het gewicht de variabele. Dezelfde som, w · x, maar je kijkt ernaar vanuit de andere letter.", "Only giving answers with fixed weights is called inference. In training you turn it around: then you hold the examples fixed and treat the weight as the variable. The same sum, w · x, but seen from the other letter."]
    },
    {
      kop: ["Twee gewichten samen", "Two weights together"],
      tekst: ["Fiets je door de stad, dan kosten stoplichten ook tijd. Geef het model een tweede invoer: het aantal stoplichten, met een eigen gewicht. Stel, een kilometer telt voor 4 en een stoplicht voor 1. Een rit van 3 kilometer met 2 stoplichten duurt dan 3 × 4 + 2 × 1 = 14 minuten. De kilometers tellen zwaarder mee dan de stoplichten. Daar komt de naam vandaan: een gewicht zegt hoe zwaar iets meetelt in het antwoord.", "If you cycle through town, traffic lights take time too. Give the model a second input: the number of traffic lights, with its own weight. Say a kilometre counts for 4 and a traffic light for 1. A ride of 3 kilometres with 2 traffic lights then takes 3 × 4 + 2 × 1 = 14 minutes. The kilometres count more heavily than the traffic lights. That is where the name comes from: a weight says how heavily something counts in the answer."],
      bouwer: ["Dit heet een gewogen som: elke invoer keer zijn eigen gewicht, en alles opgeteld. Een neuron doet precies dit. Er komt meestal nog een vast getal bij, en daarna volgt een drempel of een bocht.", "This is called a weighted sum: every input times its own weight, all added up. A neuron does exactly this. Usually a fixed number is added too, and then a threshold or a bend follows."],
      maker: ["In formule: ŷ = w₁x₁ + w₂x₂. Draai je alleen aan w₂, dan verandert het antwoord met x₂ · Δw₂, los van wat w₁ is. Daardoor kun je voor elk gewicht apart nagaan wat het doet. Met lagen achter elkaar geldt dat niet meer zo eenvoudig.", "As a formula: ŷ = w₁x₁ + w₂x₂. If you turn only w₂, the answer changes by x₂ · Δw₂, whatever w₁ is. That is why you can check for each weight separately what it does. With layers one after another it is no longer that simple."]
    },
    {
      kop: ["Welk gewicht is goed?", "Which weight is right?"],
      tekst: ["Aan het gewicht zelf zie je niet of het goed is. Is 5 beter dan 4? Dat weet je pas als je een echte rit hebt gereden. Duurde 2 kilometer in het echt 8 minuten, dan klopt gewicht 4 precies, en zit gewicht 5 er 2 minuten naast. Je hebt dus een voorbeeld nodig waarbij je het goede antwoord kent. Een model begint meestal met een toevallig gewicht. Daarna vergelijkt het zijn antwoord steeds met het echte antwoord.", "You cannot tell from the weight itself whether it is right. Is 5 better than 4? You only know that once you have really done a ride. If 2 kilometres really took 8 minutes, weight 4 is exactly right, and weight 5 is 2 minutes off. So you need an example for which you know the right answer. A model usually starts with a random weight. After that it keeps comparing its answer with the real answer."],
      bouwer: ["Het goede antwoord bij een voorbeeld heet het label. Een voorbeeld is hier dus een paar: 2 kilometer als invoer, en 8 minuten als label. Zonder labels weet het model niet hoe ver het ernaast zit.", "The right answer that goes with an example is called the label. So an example here is a pair: 2 kilometres as the input, and 8 minutes as the label. Without labels the model does not know how far off it is."],
      maker: ["Leren met labels heet begeleid leren (supervised learning). Je zoekt de w waarbij ŷ = w · x zo goed mogelijk past bij alle paren (x, y). Hoe goed het past, vat je samen in één getal: de verliesfunctie.", "Learning with labels is called supervised learning. You look for the w for which ŷ = w · x fits all pairs (x, y) as well as possible. How well it fits is summed up in one number: the loss function."]
    }
  ],
  proef: {
    w: "gewichtDraaien",
    kop: ["Proefje: draai aan het gewicht", "Try it: turn the weight"],
    tekst: ["Dit model rekent kilometers keer het gewicht. Maak het gewicht groter of kleiner en kijk hoe de drie antwoorden tegelijk veranderen. De ritten zelf blijven gelijk.", "This model calculates kilometres times the weight. Make the weight bigger or smaller and watch the three answers change at the same time. The rides themselves stay the same."],
    opdracht: ["Zorg dat het model 20 minuten zegt bij de rit van 5 kilometer.", "Make the model say 20 minutes for the ride of 5 kilometres."]
  },
  vragen: [
    {
      q: ["Het model rekent kilometers keer gewicht. Het gewicht is 5. Wat zegt het bij 3 kilometer?", "The model calculates kilometres times weight. The weight is 5. What does it say for 3 kilometres?"],
      opts: [["15 minuten", "15 minutes"], ["8 minuten", "8 minutes"], ["5 minuten", "5 minutes"], ["3 minuten", "3 minutes"]],
      a: 0,
      why: ["3 × 5 = 15. Je vermenigvuldigt de invoer met het gewicht.", "3 × 5 = 15. You multiply the input by the weight."]
    },
    {
      q: ["Je draait het gewicht van 4 naar 5. Bij welke rit verandert het antwoord het meest?", "You turn the weight from 4 to 5. For which ride does the answer change the most?"],
      opts: [["De rit van 1 kilometer", "The ride of 1 kilometre"], ["De rit van 6 kilometer", "The ride of 6 kilometres"], ["De rit van 2 kilometer", "The ride of 2 kilometres"], ["Bij alle ritten evenveel", "The same for all rides"]],
      a: 1,
      why: ["Het gewicht gaat keer de kilometers. Bij 6 kilometer komen er 6 minuten bij, bij 1 kilometer maar 1.", "The weight is multiplied by the kilometres. For 6 kilometres 6 minutes are added, for 1 kilometre only 1."]
    },
    {
      q: ["Wat hoort bij het gewicht, en niet bij de invoer? Kies alles wat klopt.", "What belongs to the weight, and not to the input? Choose everything that is right."],
      opts: [["Het zit in het model zelf", "It is inside the model itself"], ["Het blijft bij elke rit hetzelfde", "It stays the same for every ride"], ["Het is hoeveel kilometer je vandaag fietst", "It is how many kilometres you cycle today"], ["Je meet het onderweg met een kilometerteller", "You measure it on the way with an odometer"]],
      kind: "multiple",
      a: [0, 1],
      why: ["Het gewicht zit in het model en geldt voor alle ritten. De kilometers komen van buiten: dat is de invoer.", "The weight is inside the model and applies to all rides. The kilometres come from outside: that is the input."]
    }
  ],
  kern: [
    ["Een model rekent zijn invoer keer een gewicht.", "A model multiplies its input by a weight."],
    ["De invoer verschilt per voorbeeld, het gewicht blijft voor alle voorbeelden gelijk.", "The input differs per example, the weight stays the same for all examples."],
    ["Of een gewicht goed is, zie je pas als je het antwoord met het echte antwoord vergelijkt.", "You only see whether a weight is right when you compare the answer with the real answer."]
  ]
});
