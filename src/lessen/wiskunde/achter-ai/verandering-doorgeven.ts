import { les } from '../../les.ts';

export default les({
  slug: "wis-ai-verandering-doorgeven",
  titel: ["Een verandering doorgeven", "Passing on a change"],
  doel: ["Ontdek hoe een kleine draai aan het begin van een ketting doorwerkt tot het eind, en hoe een netwerk daarmee leert.", "Discover how a small turn at the start of a chain works through to the end, and how a network learns with it."],
  leer: ["Hangt alles in een ketting aan elkaar, dan vermenigvuldig je de stappen: de trapper draait het wiel, en het wiel bepaalt de meters. Een netwerk is ook zo’n ketting. Zo rekent het uit hoeveel elk gewicht bijdroeg aan een fout, en welke kant het op moet.", "If everything hangs together in a chain, you multiply the steps: the pedal turns the wheel, and the wheel decides the metres. A network is such a chain too. That is how it works out how much every weight contributed to a mistake, and which way it must move."],
  kaarten: [
    {
      kop: ["Draai een beetje en kijk", "Turn a little and look"],
      tekst: ["Je staat onder een douche met een stroeve kraan. Je draait een klein stukje en voelt wat er gebeurt: 1 graad draaien maakt het water 3 graden warmer. Dat getal 3 is alles wat je nodig hebt. Wil je het water 6 graden warmer, dan draai je 2 graden. Bij elke knop kun je zo’n getal zoeken: hoeveel verandert de uitkomst als ik een klein beetje draai? Is het getal negatief, dan gaat de uitkomst juist omlaag.", "You are standing under a shower with a stiff tap. You turn it a little and feel what happens: turning 1 degree makes the water 3 degrees warmer. That number 3 is all you need. If you want the water 6 degrees warmer, you turn 2 degrees. For every knob you can look for such a number: how much does the result change if I turn a little? If the number is negative, the result goes down instead."],
      bouwer: ["Dat getal heet de helling of de afgeleide. In een grafiek zie je het als hoe steil de lijn loopt op de plek waar je bent. Hoe steiler, hoe harder een klein stapje doorwerkt.", "That number is called the slope or the derivative. In a graph you see it as how steep the line is at the place where you are. The steeper it is, the harder a small step works through."],
      maker: ["Precies wordt het met een steeds kleiner stapje h: (f(x + h) − f(x)) ÷ h. Neem f(x) = x² bij x = 3. Met h = 0,1 krijg je 6,1 en met h = 0,01 krijg je 6,01. Het kruipt naar 6, en dat is de afgeleide 2x op die plek.", "It becomes precise with an ever smaller step h: (f(x + h) − f(x)) ÷ h. Take f(x) = x² at x = 3. With h = 0.1 you get 6.1 and with h = 0.01 you get 6.01. It creeps towards 6, and that is the derivative 2x at that point."]
    },
    {
      kop: ["Tandwielen vermenigvuldigen", "Gears multiply"],
      tekst: ["Kijk naar een fiets. Draai je de trapper één keer rond, dan draait het achterwiel drie keer. Elke keer dat het wiel ronddraait, rol je 2 meter vooruit. Hoever kom je met één keer trappen? 3 keer 2 is 6 meter. Je telt de stappen dus niet op, je vermenigvuldigt ze. Dat geldt voor elke ketting waarin het een het ander aandrijft, hoe lang hij ook is. Zit er een schakel van 0 in, dan komt er aan het eind niets aan.", "Look at a bicycle. If you turn the pedal round once, the back wheel turns three times. Every time the wheel goes round, you roll 2 metres forward. How far do you get with one turn of the pedal? 3 times 2 is 6 metres. So you do not add the steps, you multiply them. That holds for every chain in which one thing drives the next, however long it is. If one link is 0, nothing arrives at the end."],
      bouwer: ["Deze regel heet de kettingregel. Hij werkt ook met tussenstappen die remmen: zit er een schakel van een half in, dan blijft de helft over. En een schakel onder nul draait de richting om.", "This rule is called the chain rule. It also works with links that slow things down: if there is a link of a half, half is left. And a link below zero reverses the direction."],
      maker: ["In formule: dz/dx = dz/dy × dy/dx. Hangt z via twee wegen van x af, dan reken je elke weg apart uit en tel je de wegen op. Een ketting vermenigvuldigen en wegen optellen: meer regels heeft een heel netwerk niet nodig.", "As a formula: dz/dx = dz/dy × dy/dx. If z depends on x along two routes, you work out each route separately and add the routes. Multiply along a chain and add the routes: a whole network needs no more rules than that."]
    },
    {
      kop: ["Een netwerk is ook een ketting", "A network is a chain too"],
      tekst: ["In een netwerk hangt ook alles aan elkaar. Het gewicht bepaalt de som, de som bepaalt het antwoord, en het antwoord bepaalt hoe groot de fout is. Zoek nu bij elke schakel het getal. Gaat het gewicht 1 omhoog, dan gaat de som 2 omhoog. Per 1 som gaat het antwoord een half omhoog. Per 1 antwoord gaat de fout 4 omlaag. Vermenigvuldig: 2 × 0,5 × −4 = −4. Meer gewicht maakt de fout hier dus kleiner.", "In a network everything hangs together too. The weight decides the sum, the sum decides the answer, and the answer decides how big the error is. Now find the number for every link. If the weight goes up by 1, the sum goes up by 2. For every 1 of sum the answer goes up by a half. For every 1 of answer the error goes down by 4. Multiply: 2 × 0.5 × −4 = −4. So here more weight makes the error smaller."],
      bouwer: ["Nu weet het netwerk twee dingen: de richting en de kracht. Het minteken zegt dat het gewicht omhoog moet, de 4 zegt dat deze knop flink meetelt. Een knop met uitkomst 0,01 doet er bijna niet toe, dus die laat je zo goed als met rust.", "Now the network knows two things: the direction and the strength. The minus sign says the weight must go up, the 4 says this knob counts a lot. A knob with result 0.01 hardly matters, so you leave it almost alone."],
      maker: ["Het netwerk neemt een klein deel van dat getal, want de helling klopt alleen vlak bij de plek waar je bent. Met leersnelheid 0,1 schuift het gewicht −0,1 × −4 = 0,4 omhoog. De eerste schakel is altijd de invoer zelf: hier was de invoer dus 2.", "The network takes a small part of that number, because the slope is only right close to where you are. With learning rate 0.1 the weight moves up by −0.1 × −4 = 0.4. The first link is always the input itself: so here the input was 2."]
    },
    {
      kop: ["Begin achteraan", "Start at the end"],
      tekst: ["Een groot netwerk heeft miljarden gewichten. Voor elk gewicht de hele ketting opnieuw uitrekenen duurt veel te lang. De truc: begin bij de fout en loop terug. Het laatste stuk van de ketting is voor bijna alle gewichten hetzelfde, dus dat reken je één keer uit en bewaar je. Zo hoeft elke laag alleen zijn eigen schakel toe te voegen. Net als een roddel uitzoeken: vraag aan de laatste van wie hij het had, en zo steeds verder terug.", "A large network has billions of weights. Working out the whole chain again for every weight takes far too long. The trick: start at the error and walk back. The last part of the chain is the same for almost all weights, so you work it out once and keep it. That way every layer only has to add its own link. It is like tracing a rumour: ask the last person who told them, and keep going back like that."],
      bouwer: ["Dit heet terugrekenen (backpropagation). In één keer teruglopen krijg je de helling van elk gewicht. Dat kost ongeveer net zoveel tijd als een paar keer vooruit rekenen, hoeveel gewichten er ook zijn.", "This is called backpropagation. In one walk back you get the slope of every weight. It takes about as much time as calculating forwards a few times, however many weights there are."],
      maker: ["Zonder deze truc zou je elk gewicht apart een duwtje moeten geven en het hele netwerk opnieuw moeten uitrekenen. Bij een miljard gewichten is dat een miljard keer vooruit rekenen voor één leerstap. De prijs van de truc is geheugen: alle tussenuitkomsten van de heenweg moet je bewaren.", "Without this trick you would have to nudge every weight separately and work out the whole network again. With a billion weights that is a billion forward passes for one learning step. The price of the trick is memory: you have to keep all the intermediate results of the way there."]
    },
    {
      kop: ["Als de ketting te lang wordt", "When the chain gets too long"],
      tekst: ["Vermenigvuldigen heeft een gevaarlijke kant. Stel, elke schakel is een half. Na één stap is er de helft over, na twee een kwart, en na tien nog maar een duizendste. De eerste lagen horen dan bijna niets van de fout en leren niet meer. Is elke schakel anderhalf, dan gebeurt het omgekeerde: na tien stappen is het bijna 58 keer zo groot. Het lijkt op een spelletje doorfluisteren waarbij iedereen zachter of juist harder praat.", "Multiplying has a dangerous side. Suppose every link is a half. After one step half is left, after two a quarter, and after ten only a thousandth. The first layers then hear almost nothing of the error and stop learning. If every link is one and a half, the opposite happens: after ten steps it is almost 58 times as large. It is like a whispering game in which everyone speaks more softly or more loudly."],
      bouwer: ["Makers van AI hebben daar iets op bedacht: een omweg die een paar lagen overslaat. De fout kan daardoor ook ongehinderd terug. Sindsdien kunnen netwerken honderden lagen diep zijn en toch vooraan nog leren.", "Makers of AI came up with something for that: a bypass that skips a few layers. That way the error can also travel back unhindered. Since then networks can be hundreds of layers deep and still learn at the front."],
      maker: ["Een blok met zo’n omweg rekent y = x + g(x). De helling is dan 1 + g′(x). Ook als g′(x) bijna 0 is, blijft er 1 over en verdwijnt het signaal niet. Zonder omweg is het 0,5¹⁰ = 0,00098 en 1,5¹⁰ = 57,7.", "A block with such a bypass calculates y = x + g(x). The slope is then 1 + g′(x). Even if g′(x) is almost 0, 1 is left over and the signal does not vanish. Without a bypass it is 0.5¹⁰ = 0.00098 and 1.5¹⁰ = 57.7."]
    }
  ],
  proef: {
    w: "wis-ai-verandering-doorgeven-p",
    kop: ["Proefje: omhoog of omlaag?", "Try it: up or down?"],
    tekst: ["Per ketting zie je de schakels. Vermenigvuldig ze. Je wilt een kleinere fout.", "For each chain you see the links. Multiply them. You want a smaller error."],
    opdracht: ["Kies wat er met het gewicht moet gebeuren.", "Choose what has to happen to the weight."]
  },
  vragen: [
    {
      q: ["Eén keer trappen draait het wiel 4 keer rond, en elke keer rol je 2 meter. Hoever kom je?", "One turn of the pedal turns the wheel 4 times, and each time you roll 2 metres. How far do you get?"],
      opts: [
        ["8 meter", "8 metres"],
        ["6 meter", "6 metres"],
        ["4 meter", "4 metres"],
        ["2 meter", "2 metres"]
      ],
      a: 0,
      why: ["In een ketting vermenigvuldig je de stappen: 4 × 2 = 8.", "In a chain you multiply the steps: 4 × 2 = 8."]
    },
    {
      q: ["De ketting van een gewicht naar de fout geeft samen +6. Wat doe je om de fout kleiner te maken?", "The chain from a weight to the error gives +6 in total. What do you do to make the error smaller?"],
      opts: [
        ["Het gewicht iets omlaag", "The weight down a little"],
        ["Het gewicht iets omhoog", "The weight up a little"],
        ["Het gewicht op precies 6 zetten", "Set the weight to exactly 6"],
        ["Niets, want 6 is een goede fout", "Nothing, because 6 is a good error"]
      ],
      a: 0,
      why: ["Plus betekent dat de fout meestijgt met het gewicht. Je gaat dus de andere kant op, met een klein stapje.", "Plus means the error rises with the weight. So you go the other way, with a small step."]
    },
    {
      q: ["Waarom begint een netwerk achteraan met rekenen als het leert?", "Why does a network start calculating at the end when it learns?"],
      opts: [
        ["Het laatste stuk is steeds hetzelfde en hoeft maar één keer", "The last part is always the same and is only needed once"],
        ["De eerste lagen hebben geen gewichten die kunnen veranderen in het netwerk", "The first layers have no weights that can change in the network"],
        ["De invoer is dan al weg uit het geheugen", "The input has already gone from memory then"],
        ["Achteraan zitten de grootste getallen", "The largest numbers are at the end"]
      ],
      a: 0,
      why: ["Door te bewaren wat je al uitrekende, krijg je in één keer teruglopen elke helling.", "By keeping what you already worked out, you get every slope in one walk back."]
    }
  ],
  kern: [
    ["De helling zegt hoeveel de uitkomst verandert als je een beetje draait.", "The slope says how much the result changes if you turn a little."],
    ["In een ketting vermenigvuldig je de stappen.", "In a chain you multiply the steps."],
    ["Een netwerk loopt van de fout terug en vindt zo elke helling in één keer.", "A network walks back from the error and so finds every slope in one go."]
  ]
});
