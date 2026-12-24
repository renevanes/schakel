import { les } from '../../les';

export default les({
  slug: "ruimte-reken-het-snelheidsbudget",
  titel: ["Het snelheidsbudget", "The speed budget"],
  doel: ["Reken uit hoeveel snelheid een reis kost, en waarom een raket vooral uit brandstof bestaat.", "Work out how much speed a journey costs, and why a rocket consists mostly of fuel."],
  leer: ["Ruimtevaarders rekenen een reis niet in kilometers, maar in snelheid: hoeveel sneller of langzamer moet je onderweg in totaal worden? Dat is het snelheidsbudget. Een raket haalt die snelheid uit brandstof, en elke stap extra kost meer dan de vorige. Daarom is een raket bij de start voor bijna 90 procent brandstof.", "Space engineers do not count a journey in kilometres, but in speed: how much faster or slower do you have to become in total along the way? That is the speed budget. A rocket gets that speed from fuel, and every extra step costs more than the last. That is why a rocket at launch is almost 90 percent fuel."],
  kaarten: [
    {
      kop: ["Reizen in snelheid", "Travelling in speed"],
      tekst: ["In de ruimte rem je niet af door lucht of wrijving. Een sonde die eenmaal vliegt, vliegt door. Brandstof gebruik je alleen om je snelheid te veranderen: sneller, langzamer of een andere kant op. Daarom tellen ruimtevaarders bij elke reis hoeveel snelheidsverandering hij in totaal kost: de delta-v. Het werkt als reisgeld: je begint met een vast bedrag en elke bocht of remstoot kost er iets van. Is het op, dan kun je nog wel verder vliegen, maar niet meer sturen.", "In space you do not slow down through air or friction. A probe that is flying keeps flying. You only use fuel to change your speed: faster, slower or in another direction. That is why space engineers count for every journey how much change of speed it costs in total: the delta-v. It works like travel money: you start with a fixed amount and every turn or braking burn costs some of it. When it is gone you can still fly on, but no longer steer."],
      bouwer: ["Dat totaal heet het snelheidsbudget, in het Engels delta-v. Van de grond naar een lage baan om de aarde kost ongeveer 9,4 kilometer per seconde: 7,8 voor de baan zelf, de rest gaat verloren aan zwaartekracht en lucht tijdens het opstijgen.", "That total is called the speed budget, delta-v in English. From the ground to a low orbit around Earth costs about 9.4 kilometres per second: 7.8 for the orbit itself, the rest is lost to gravity and air during the climb."],
      maker: ["Een budget telt optelbaar: lage baan 9,4, daarna naar de baan van de maan nog 3,2, en naar Mars vanaf een lage baan ongeveer 3,6. Een kaart van zulke stappen heet een delta-v-kaart en laat zien waarom het grootste stuk altijd het opstijgen is.", "A budget adds up: low orbit 9.4, then to the Moon’s orbit another 3.2, and to Mars from a low orbit about 3.6. A map of such steps is called a delta-v map and shows why the biggest piece is always the climb."]
    },
    {
      kop: ["Gas dat achteruit gaat", "Gas going backwards"],
      tekst: ["Een raketmotor gooit heel snel heet gas naar achteren. Hoe sneller dat gas gaat, hoe meer snelheid je uit elke kilo brandstof haalt. Goede motoren met zuurstof en waterstof halen ruim 4 kilometer per seconde; motoren met kerosine ongeveer 3. Sneller gas is dus zuiniger, maar niet altijd beter. Waterstof is zo licht dat er een enorme tank voor nodig is. Daarom gebruiken veel raketten onderaan kerosine en pas hoger, waar elke kilo telt, waterstof.", "A rocket engine throws hot gas backwards very fast. The faster that gas goes, the more speed you get out of every kilo of fuel. Good engines with oxygen and hydrogen reach over 4 kilometres per second; engines with kerosene about 3. So faster gas is more economical, but not always better. Hydrogen is so light that it needs an enormous tank. That is why many rockets use kerosene at the bottom and only higher up, where every kilo counts, hydrogen."],
      bouwer: ["De snelheid van het gas heet de uitstroomsnelheid. Een elektrische motor, die geladen deeltjes wegschiet, haalt wel 30 kilometer per seconde, maar duwt zo zacht dat hij maanden nodig heeft. Hij is goed voor lange reizen, niet om op te stijgen.", "The speed of the gas is called the exhaust speed. An electric engine, which shoots out charged particles, reaches up to 30 kilometres per second, but pushes so gently that it needs months. It is good for long journeys, not for lifting off."],
      maker: ["Motoren worden vaak vergeleken met de specifieke impuls: de uitstroomsnelheid gedeeld door 9,81, in seconden. Kerosine haalt zo’n 300 seconden, waterstof 450, een ionenmotor 3000. Een hoge waarde betekent zuinig, niet krachtig.", "Engines are often compared by specific impulse: the exhaust speed divided by 9.81, in seconds. Kerosene reaches about 300 seconds, hydrogen 450, an ion engine 3000. A high value means efficient, not powerful."]
    },
    {
      kop: ["De raketvergelijking", "The rocket equation"],
      tekst: ["Hoeveel snelheid haal je uit een raket? Dat hangt af van twee dingen: hoe snel het gas gaat, en hoeveel keer zo zwaar de raket vol is als leeg. Is hij vol 2,7 keer zo zwaar, dan krijg je precies één keer de gassnelheid erbij. Voor twee keer de gassnelheid moet hij al 7,4 keer zo zwaar zijn. Dat voelt oneerlijk, maar het heeft een simpele reden: de eerste kilo’s brandstof moeten alle andere kilo’s mee omhoog duwen.", "How much speed do you get out of a rocket? That depends on two things: how fast the gas goes, and how many times heavier the rocket is full than empty. If it is 2.7 times as heavy full, you gain exactly one times the gas speed. For two times the gas speed it already has to be 7.4 times as heavy. That feels unfair, but the reason is simple: the first kilos of fuel have to push all the other kilos up as well."],
      heel: ['bouwer'], bouwer: ["Dat getal 2,7 komt steeds terug: elke keer de gassnelheid erbij vraagt dat de raket nog eens 2,7 keer zo zwaar is. Drie keer is dus 2,7 × 2,7 × 2,7 = 20 keer zo zwaar. Zo groeit de brandstof veel harder dan de snelheid.", "That number 2.7 keeps coming back: every extra gas speed requires the rocket to be another 2.7 times as heavy. Three times is therefore 2.7 × 2.7 × 2.7 = 20 times as heavy. That way the fuel grows much faster than the speed."],
      maker: ["De vergelijking van Tsiolkovski: snelheid erbij = uitstroomsnelheid × ln(vol ÷ leeg), met ln de natuurlijke logaritme en 2,718 het getal e. Voor 9,4 kilometer per seconde met gas van 3,3 kilometer per seconde moet vol ÷ leeg e tot de macht 2,85 zijn: ruim 17. Daarom bestaat een raket voor 94 procent uit brandstof.", "Tsiolkovsky’s equation: speed gained = exhaust speed × ln(full ÷ empty), with ln the natural logarithm and 2.718 the number e. For 9.4 kilometres per second with gas at 3.3 kilometres per second, full ÷ empty has to be e to the power 2.85: over 17. That is why a rocket is 94 percent fuel."]
    },
    {
      kop: ["Waarom trappen helpen", "Why stages help"],
      tekst: ["Een lege tank is dood gewicht. Een raket in trappen gooit de eerste tank met zijn motoren weg zodra die leeg is. Daarna hoeft de rest niet meer al dat lege metaal mee te sleuren. Elke trap begint zo weer met een goede verhouding van vol tegen leeg. Stel je een wandelaar voor met tien flessen water. Hij drinkt er een leeg en draagt daarna de lege fles niet verder mee. Hoe eerder je kwijt bent wat je niet meer nodig hebt, hoe makkelijker de rest gaat.", "An empty tank is dead weight. A rocket in stages throws away the first tank with its engines as soon as it is empty. After that the rest no longer has to drag all that empty metal along. That way each stage starts again with a good ratio of full to empty. Picture a hiker with ten bottles of water, who empties one and then does not carry the empty bottle any further. The sooner you get rid of what you no longer need, the easier the rest goes."],
      bouwer: ["Met één trap haal je een baan om de aarde bijna niet: je zou meer dan 17 keer zo zwaar vol als leeg moeten zijn, en zo licht kun je een tank met motoren niet bouwen. Met twee trappen lukt het wel, met ruimte over voor een lading.", "With one stage you can hardly reach an orbit around Earth: you would need to be over 17 times as heavy full as empty, and you cannot build a tank with engines that light. With two stages it does work, with room left for a payload."],
      maker: ["De budgetten van de trappen tel je op. Bij een raket van 550 ton komt maar zo’n 20 ton in een lage baan: nog geen 4 procent. Een herbruikbare eerste trap houdt brandstof over om terug te keren en te landen; dat kost lading, maar de dure trap blijft heel.", "You add up the budgets of the stages. With a rocket of 550 tonnes only about 20 tonnes reaches a low orbit: not even 4 percent. A reusable first stage keeps fuel back to return and land; that costs payload, but the expensive stage stays intact."]
    },
    {
      kop: ["Slim besparen", "Saving cleverly"],
      tekst: ["Omdat elke snelheid zo duur is, zoeken ruimtevaarders gratis snelheid. Een raket die naar het oosten opstijgt, krijgt de draaiing van de aarde mee. Een sonde die langs een planeet scheert, kan snelheid lenen van die planeet, zonder brandstof. Zo kwam Voyager langs Jupiter, Saturnus, Uranus en Neptunus: elke planeet gaf hem een zwieper naar de volgende. Zonder die hulp had de reis tientallen jaren langer geduurd, of was hij helemaal niet gelukt.", "Because every bit of speed is so expensive, space engineers look for free speed. A rocket climbing towards the east gets the rotation of the Earth for free. A probe that skims past a planet can borrow speed from that planet, without fuel. That is how Voyager got past Jupiter, Saturn, Uranus and Neptune: each planet swung it on to the next. Without that help the trip would have taken decades longer, or not worked at all."],
      bouwer: ["Op de evenaar draait de grond met 465 meter per seconde mee naar het oosten. Daarom liggen lanceerplaatsen het liefst dicht bij de evenaar, met zee in het oosten voor de vallende trappen. Een langsvlucht heet ook een zwaartekrachtslinger.", "At the equator the ground moves east at 465 metres per second. That is why launch sites are preferably close to the equator, with sea to the east for the falling stages. A fly-by is also called a gravity assist."],
      maker: ["Bij een zwaartekrachtslinger blijft de snelheid ten opzichte van de planeet gelijk, maar de richting draait. Omdat de planeet zelf om de zon beweegt, verandert je snelheid ten opzichte van de zon wel. Voyager 2 kreeg zo bij Jupiter, Saturnus en Uranus samen ruim 10 kilometer per seconde extra.", "In a gravity assist the speed relative to the planet stays the same, but the direction turns. Because the planet itself moves around the Sun, your speed relative to the Sun does change. That way Voyager 2 gained over 10 kilometres per second in total at Jupiter, Saturn and Uranus."]
    },
    {
      kop: ["Een motor die zacht duwt, maar heel lang", "An engine that pushes gently, but for very long"],
      tekst: ["Een gewone raketmotor duwt hard, maar zijn brandstof is in een paar minuten op. Een ionenmotor doet het andersom. Hij duwt zo zacht als het gewicht van een vel papier op je hand, maar hij kan jaren achter elkaar aanstaan. Zijn gas spuit tien keer zo snel naar achteren als bij een gewone motor. Daardoor haalt hij uit dezelfde kilo brandstof veel meer snelheid.", "An ordinary rocket engine pushes hard, but its fuel is used up in a few minutes. An ion engine does the opposite. It pushes as gently as the weight of a sheet of paper on your hand, but it can stay on for years. Its gas sprays backwards ten times as fast as with an ordinary engine. Because of that it gets much more speed out of the same kilo of fuel."],
      bouwer: ["De motor maakt gas elektrisch geladen en schiet het met een sterke elektrische spanning naar achteren. Daar is veel stroom voor nodig, uit zonnepanelen. Om van de grond op te stijgen is hij veel te zwak, maar in de ruimte telt elk duwtje op.", "The engine makes gas electrically charged and shoots it backwards with a strong electric voltage. That needs a lot of power, from solar panels. It is far too weak to lift off from the ground, but in space every little push adds up."],
      maker: ["Ionenmotoren gebruiken meestal xenon en halen uitstroomsnelheden van 20 tot 50 kilometer per seconde (specifieke impuls 2000 tot 5000 seconden), bij een stuwkracht van tientallen tot honderden millinewton. De sonde Dawn haalde zo ruim 11 kilometer per seconde aan snelheidsverandering, meer dan elke sonde met chemische motoren op eigen kracht.", "Ion engines usually use xenon and reach exhaust speeds of 20 to 50 kilometres per second (specific impulse 2000 to 5000 seconds), at a thrust of tens to hundreds of millinewtons. The probe Dawn achieved more than 11 kilometres per second of speed change this way, more than any probe with chemical engines on its own power."]
    }
  ],
  proef: {
    w: "ruimte-budget",
    kop: ["Hoeveel snelheid erbij?", "How much extra speed?"],
    tekst: ["Het gas komt met 3 kilometer per seconde uit de motor. Je ziet hoeveel keer zo zwaar de raket vol is als leeg. Hoeveel kilometer per seconde krijgt hij erbij?", "The gas leaves the engine at 3 kilometres per second. You see how many times heavier the rocket is full than empty. How many kilometres per second does it gain?"],
    opdracht: ["Reken alle vier goed uit.", "Work out all four correctly."]
  },
  vragen: [
    {
      q: ["Waarom rekenen ruimtevaarders een reis in snelheid en niet in kilometers?", "Why do space engineers count a journey in speed and not in kilometres?"],
      opts: [
        ["In de ruimte kost alleen het veranderen van snelheid brandstof", "In space only changing speed costs fuel"],
        ["Kilometers zijn in de ruimte niet te meten met instrumenten", "Kilometres cannot be measured in space with instruments"],
        ["Een sonde vliegt altijd met dezelfde snelheid als het licht", "A probe always flies at the same speed as light"],
        ["Snelheid is makkelijker om uit te leggen aan bezoekers", "Speed is easier to explain to visitors"]
      ],
      a: 0,
      why: ["Zonder lucht vlieg je vanzelf door; alleen sneller, langzamer of opzij kost iets.", "Without air you keep flying by yourself; only faster, slower or sideways costs something."]
    },
    {
      q: ["Een raket is vol 2,7 keer zo zwaar als leeg, en het gas gaat 4 kilometer per seconde. Hoeveel snelheid krijgt hij erbij?", "A rocket is 2.7 times as heavy full as empty, and the gas goes 4 kilometres per second. How much speed does it gain?"],
      opts: [
        ["4 kilometer per seconde", "4 kilometres per second"],
        ["2,7 kilometer per seconde", "2.7 kilometres per second"],
        ["11 kilometer per seconde", "11 kilometres per second"],
        ["1,5 kilometer per seconde", "1.5 kilometres per second"]
      ],
      a: 0,
      why: ["Bij 2,7 keer zo zwaar krijg je precies één keer de gassnelheid erbij.", "At 2.7 times as heavy you gain exactly one times the gas speed."]
    },
    {
      q: ["Hoe krijgt een sonde snelheid zonder extra brandstof? Kies er twee.", "How does a probe get speed without extra fuel? Choose two."],
      opts: [
        ["Naar het oosten opstijgen, met de draaiing van de aarde mee", "Climbing towards the east, with the rotation of the Earth"],
        ["Langs een planeet scheren die om de zon beweegt", "Skimming past a planet that moves around the Sun"],
        ["De motor langer laten branden met dezelfde tank", "Letting the engine burn longer with the same tank"],
        ["Een zwaardere lading meenemen voor meer vaart", "Taking a heavier payload for more momentum"]
      ],
      a: [
        0,
        1
      ],
      why: ["De aarde en de planeten geven snelheid mee.", "The Earth and the planets give speed along the way."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een reis in de ruimte reken je in snelheid: het snelheidsbudget.", "A journey in space is counted in speed: the speed budget."],
    ["Elke keer de gassnelheid erbij vraagt een raket die vol 2,7 keer zo zwaar is als leeg.", "Every extra gas speed asks for a rocket that is 2.7 times as heavy full as empty."],
    ["Trappen, de draaiing van de aarde en langsvluchten maken het budget haalbaar.", "Stages, the rotation of the Earth and fly-bys make the budget achievable."]
  ]
});
