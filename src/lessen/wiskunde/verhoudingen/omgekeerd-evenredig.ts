import { les } from '../../les';

export default les({
  slug: "wis-omgekeerd-evenredig",
  titel: ["Omgekeerd evenredig", "Inversely proportional"],
  doel: ["Ontdek waarom twee keer zo snel half zo lang duurt, en waarom het stroomnet met hoge spanning werkt.", "Discover why twice as fast takes half as long, and why the power grid works with high voltage."],
  leer: ["Omgekeerd evenredig betekent: het ene twee keer zo groot, het andere half zo groot. Hun product blijft gelijk, zoals snelheid maal tijd bij dezelfde afstand, of spanning maal stroom bij hetzelfde vermogen. In een grafiek is het een kromme die steeds vlakker wordt.", "Inversely proportional means: one twice as big, the other half as big. Their product stays the same, like speed times time for the same distance, or voltage times current for the same power. In a graph it is a curve that keeps getting flatter."],
  kaarten: [
    {
      kop: ["Twee keer zo snel, half zo lang", "Twice as fast, half as long"],
      tekst: ["Een bestand van 600 megabyte downloaden duurt bij 10 megabyte per seconde een minuut. Bij 20 megabyte per seconde duurt het een halve minuut. Twee keer zo snel is half zo lang. Dat heet omgekeerd evenredig. Let op het verschil met evenredig. Daar gaan twee dingen samen omhoog. Hier gaat het ene omhoog en het andere precies evenveel keer omlaag: drie keer zo snel is een derde van de tijd, tien keer zo snel een tiende.", "Downloading a 600 megabyte file takes a minute at 10 megabytes per second. At 20 megabytes per second it takes half a minute. Twice as fast is half as long. That is called inversely proportional. Note the difference from proportional. There, two things go up together. Here one goes up and the other goes down by exactly the same number of times: three times as fast is a third of the time, ten times as fast a tenth."],
      bouwer: ["Bij omgekeerd evenredig blijft het product gelijk: snelheid maal tijd is steeds 600 megabyte. Wordt het ene drie keer zo groot, dan wordt het andere drie keer zo klein.", "With inversely proportional, the product stays the same: speed times time is always 600 megabytes. If one becomes three times as big, the other becomes three times as small."],
      maker: ["Je schrijft het als y = c ÷ x, met c het vaste product. In een grafiek is dat geen rechte lijn, maar een kromme die steeds vlakker wordt en de assen nooit raakt.", "You write it as y = c ÷ x, with c the fixed product. In a graph that is not a straight line, but a curve that keeps getting flatter and never touches the axes."]
    },
    {
      kop: ["Spanning en stroom bij hetzelfde vermogen", "Voltage and current at the same power"],
      tekst: ["Een lamp van 60 watt kan op 12 volt of op 230 volt werken. Op 12 volt loopt er 5 ampère door de draad, op 230 volt maar ongeveer een kwart ampère. Vermogen is spanning maal stroom, en dat blijft 60 watt. Dat merk je aan de draden. Veel stroom maakt een draad warm, dus voor 12 volt heb je dikkere draden nodig dan voor 230 volt, ook al geeft de lamp evenveel licht. Daarom zijn de kabels bij een autoaccu zo dik.", "A 60 watt lamp can work on 12 volts or on 230 volts. On 12 volts, 5 amps flow through the wire, on 230 volts only about a quarter of an amp. Power is voltage times current, and that stays 60 watts. You notice it in the wires. A lot of current makes a wire hot, so for 12 volts you need thicker wires than for 230 volts, even though the lamp gives the same light. That is why the cables on a car battery are so thick."],
      heel: ['bouwer'], bouwer: ["Watt is volt maal ampère. Bij een vast vermogen is de stroom dus omgekeerd evenredig met de spanning: hoe hoger de spanning, hoe kleiner de stroom.", "Watts are volts times amps. At a fixed power the current is therefore inversely proportional to the voltage: the higher the voltage, the smaller the current."],
      maker: ["Daarom werkt het hoogspanningsnet met 380 000 volt. Voor hetzelfde vermogen is de stroom dan zo’n 1650 keer kleiner dan op 230 volt, en het verlies in de draad groeit met het kwadraat van de stroom.", "That is why the high-voltage grid works at 380,000 volts. For the same power the current is then about 1650 times smaller than at 230 volts, and the loss in the wire grows with the square of the current."]
    },
    {
      kop: ["Snelheid en reistijd", "Speed and journey time"],
      tekst: ["Voor 120 kilometer doe je met 60 kilometer per uur twee uur, met 120 kilometer per uur één uur. Snelheid maal tijd is steeds de afstand. Wie de snelheid verdubbelt, halveert de reistijd, zolang de afstand gelijk blijft. Rijd je 100 in plaats van 120, dan doe je over dezelfde weg 72 minuten in plaats van 60. Dat scheelt twaalf minuten op een lange rit. Op een ritje van 10 kilometer is het maar één minuut.", "For 120 kilometres you take two hours at 60 kilometres per hour, and one hour at 120 kilometres per hour. Speed times time is always the distance. Anyone who doubles the speed halves the journey time, as long as the distance stays the same. If you drive at 100 instead of 120, the same road takes 72 minutes instead of 60. That is a difference of twelve minutes on a long trip. On a ride of 10 kilometres it is only one minute."],
      bouwer: ["Tijd is afstand gedeeld door snelheid. Bij 40 kilometer per uur duurt 10 kilometer een kwartier, bij 20 kilometer per uur een half uur.", "Time is distance divided by speed. At 40 kilometres per hour, 10 kilometres takes a quarter of an hour, at 20 kilometres per hour half an hour."],
      maker: ["Omgekeerd evenredig geldt alleen als het product echt vast is. Rijdt een auto harder, dan kost elke kilometer meer energie, omdat hij meer lucht opzij moet duwen. De reistijd daalt, maar het verbruik stijgt.", "Inversely proportional only holds if the product is really fixed. If a car drives faster, every kilometre costs more energy, because it has to push more air aside. The journey time falls, but the consumption rises."]
    },
    {
      kop: ["Een kromme die nooit nul wordt", "A curve that never reaches zero"],
      tekst: ["Teken je de reistijd bij elke snelheid, dan krijg je een kromme. Bij lage snelheid is hij hoog en steil, bij hoge snelheid laag en vlak. Hij komt steeds dichter bij nul, maar komt er nooit. Zo’n kromme heet een hyperbool. Je ziet hem ook bij het verdelen van een taart: met twee mensen krijg je de helft, met vier een kwart, met honderd nog maar een kruimeltje. Maar helemaal niets wordt het nooit.", "If you draw the journey time for every speed, you get a curve. At low speed it is high and steep, at high speed low and flat. It gets ever closer to zero, but never gets there. Such a curve is called a hyperbola. You also see it when sharing a cake: with two people you get half, with four a quarter, with a hundred just a crumb. But it never becomes nothing at all."],
      bouwer: ["Van 10 naar 20 kilometer per uur spaart op 10 kilometer een half uur. Van 110 naar 120 kilometer per uur spaart nog geen halve minuut: de hyperbool is daar al bijna vlak.", "Going from 10 to 20 kilometres per hour saves half an hour over 10 kilometres. Going from 110 to 120 kilometres per hour saves less than half a minute: the hyperbola is almost flat there."],
      maker: ["Elke verdubbeling van de snelheid halveert de tijd, maar spaart maar de helft van wat de vorige verdubbeling spaarde. Daarom heeft nog sneller rijden of nog sneller internet steeds minder zin.", "Every doubling of the speed halves the time, but saves only half of what the previous doubling saved. That is why driving even faster or even faster internet makes less and less sense."]
    },
    {
      kop: ["Meer handen, minder tijd?", "More hands, less time?"],
      tekst: ["Vier mensen schilderen een hek in een dag, met acht mensen kan het in een halve dag. Een processor met acht rekenkernen kan een klus ook verdelen. Maar alleen als het werk echt te verdelen is: wat stap voor stap moet, wordt niet sneller van meer kernen. Eén oven bakt een brood in 40 minuten, maar veertig ovens bakken dat ene brood niet in 1 minuut. Wel kunnen ze veertig broden tegelijk bakken. Zo is het bij rekenkernen ook.", "Four people paint a fence in a day, with eight people it can be done in half a day. A processor with eight cores can split a job too. But only if the work really can be split: what has to happen step by step does not get faster with more cores. One oven bakes a loaf in 40 minutes, but forty ovens will not bake that one loaf in 1 minute. They can bake forty loaves at once, though. It is the same with computing cores."],
      bouwer: ["Het product mensen maal dagen blijft gelijk, zolang iedereen even hard werkt en niemand op een ander wacht. In de praktijk gaat er altijd wat tijd op aan overleggen en verdelen.", "The product of people times days stays the same, as long as everyone works equally hard and nobody waits for anyone else. In practice some time always goes on agreeing and dividing up."],
      maker: ["Is een tiende van het werk niet te verdelen, dan wordt een klus nooit meer dan tien keer zo snel, hoeveel kernen je ook gebruikt. Het stuk dat niet te verdelen is, bepaalt dan de tijd.", "If a tenth of the work cannot be split, a job never gets more than ten times as fast, however many cores you use. The part that cannot be split then decides the time."]
    },
    {
      kop: ["Licht dat verder weg zwakker wordt", "Light that gets weaker further away"],
      tekst: ["Hou je een zaklamp twee keer zo ver van de muur, dan wordt de lichtvlek twee keer zo breed en twee keer zo hoog: vier keer zo groot. Hetzelfde licht wordt over vier keer zoveel muur verdeeld, dus elk stukje krijgt een kwart. Op drie keer de afstand is het een negende. Dat is niet gewoon omgekeerd evenredig, maar nog sterker: met het kwadraat van de afstand. Dicht bij de lamp lezen helpt dus meer dan je zou denken.", "If you hold a torch twice as far from the wall, the light spot becomes twice as wide and twice as high: four times as big. The same light is spread over four times as much wall, so each bit gets a quarter. At three times the distance it is a ninth. That is not simply inversely proportional, but even stronger: with the square of the distance. So reading close to the lamp helps more than you would think."],
      bouwer: ["Dit heet de kwadratenwet. Hij geldt voor licht, geluid, wifi en zonlicht in de ruimte. Daarom is een wifi-signaal twee kamers verder zoveel zwakker, en krijgt Mars veel minder zonlicht dan de aarde.", "This is called the inverse square law. It holds for light, sound, wifi and sunlight in space. That is why a wifi signal two rooms further is so much weaker, and Mars gets much less sunlight than the Earth."],
      maker: ["De intensiteit is I = P / (4π r²) voor een bron die gelijk naar alle kanten straalt. In decibel is elke verdubbeling van afstand 6 dB minder (10 · log₁₀ 4 ≈ 6). Binnenshuis dempen muren extra, waardoor wifi in de praktijk sneller afneemt dan de kwadratenwet alleen voorspelt.", "The intensity is I = P / (4π r²) for a source radiating equally in all directions. In decibels every doubling of distance is 6 dB less (10 · log₁₀ 4 ≈ 6). Indoors walls add damping, so wifi in practice decreases faster than the inverse square law alone predicts."]
    },
    {
      kop: ["Tandwielen", "Gears"],
      tekst: ["Twee tandwielen die in elkaar grijpen, laten evenveel tanden per seconde langs elkaar gaan. Heeft het grote wiel twee keer zoveel tanden als het kleine, dan draait het half zo snel. Zo werkt een fiets: met een groot tandwiel achter trap je makkelijk een helling op, maar je gaat langzaam. Snelheid en kracht ruil je tegen elkaar in. In een klok gebeurt hetzelfde: tandwielen zorgen dat de grote wijzer precies twaalf keer zo snel draait als de kleine.", "Two gears that mesh let the same number of teeth pass each other per second. If the big wheel has twice as many teeth as the small one, it turns half as fast. That is how a bike works: with a big gear at the back you pedal up a hill easily, but you go slowly. You trade speed and force against each other. The same happens in a clock: gears make the big hand turn exactly twelve times as fast as the small one."],
      bouwer: ["Het aantal tanden en het toerental zijn omgekeerd evenredig: tanden maal toeren is voor beide wielen gelijk. De kracht op de as gaat juist andersom: het langzame wiel draait met meer kracht.", "The number of teeth and the speed are inversely proportional: teeth times revolutions is the same for both wheels. The force on the axle goes the other way: the slow wheel turns with more force."],
      maker: ["De overbrengingsverhouding i = z₂/z₁ = n₁/n₂; het koppel neemt toe met dezelfde factor, minus wrijvingsverlies (bij een goede tandwieloverbrenging 1 tot 3 procent per trap). Vermogen = koppel × hoeksnelheid blijft dus vrijwel gelijk: een tandwiel maakt geen energie, het verdeelt hem anders.", "The gear ratio i = z₂/z₁ = n₁/n₂; the torque increases by the same factor, minus friction loss (1 to 3 percent per stage for a good gear train). Power = torque × angular speed therefore stays almost the same: a gear makes no energy, it divides it differently."]
    }
  ],
  proef: {
    w: "wisOmgekeerd",
    kop: ["Spanning omhoog, stroom omlaag", "Voltage up, current down"],
    tekst: ["Een lamp van 60 watt. Schuif de spanning tot er precies zoveel stroom loopt als gevraagd. Kijk hoe het punt over de kromme loopt: spanning maal stroom blijft 60 watt.", "A 60 watt lamp. Slide the voltage until exactly as much current flows as asked. Watch how the point moves along the curve: voltage times current stays 60 watts."],
    opdracht: ["Vind de spanning bij alle drie de stromen.", "Find the voltage for all three currents."]
  },
  vragen: [
    {
      q: ["Een download duurt bij 20 megabyte per seconde 30 seconden. Hoe lang duurt hij bij 60 megabyte per seconde?", "A download takes 30 seconds at 20 megabytes per second. How long does it take at 60 megabytes per second?"],
      opts: [["10 seconden", "10 seconds"], ["20 seconden", "20 seconds"], ["60 seconden", "60 seconds"], ["90 seconden", "90 seconds"]],
      a: 0,
      why: ["Drie keer zo snel is een derde van de tijd: 30 ÷ 3 = 10 seconden.", "Three times as fast is a third of the time: 30 ÷ 3 = 10 seconds."]
    },
    {
      q: ["Een apparaat van 1200 watt werkt op 230 volt. Wat gebeurt er met de stroom op 115 volt, bij hetzelfde vermogen?", "A 1200 watt appliance works on 230 volts. What happens to the current on 115 volts, at the same power?"],
      opts: [["Hij halveert", "It halves"], ["Hij blijft gelijk", "It stays the same"], ["Hij verdubbelt", "It doubles"], ["Hij wordt vier keer zo groot", "It becomes four times as big"]],
      a: 2,
      why: ["Watt is volt maal ampère. Halveer je de spanning bij hetzelfde vermogen, dan moet de stroom verdubbelen.", "Watts are volts times amps. If you halve the voltage at the same power, the current has to double."]
    },
    {
      q: ["Welke zijn omgekeerd evenredig?", "Which are inversely proportional?"],
      opts: [
        ["De snelheid en de reistijd voor dezelfde afstand", "The speed and the journey time for the same distance"],
        ["De downloadsnelheid en de tijd voor één bestand", "The download speed and the time for one file"],
        ["De prijs per kilowattuur en wat 10 kilowattuur kost", "The price per kilowatt-hour and what 10 kilowatt-hours cost"],
        ["Hoe lang je laadt en hoeveel energie je krijgt", "How long you charge and how much energy you get"]
      ],
      a: [0, 1],
      why: ["Bij snelheid en tijd blijft het product gelijk: de afstand of de grootte van het bestand. De andere twee zijn gewoon evenredig.", "For speed and time the product stays the same: the distance or the size of the file. The other two are simply proportional."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Omgekeerd evenredig: twee keer zoveel van het ene geeft de helft van het andere.", "Inversely proportional: twice as much of one gives half of the other."],
    ["Het product blijft gelijk, zoals snelheid maal tijd of spanning maal stroom bij hetzelfde vermogen.", "The product stays the same, like speed times time or voltage times current at the same power."],
    ["In een grafiek is het een kromme die steeds vlakker wordt en nul nooit raakt.", "In a graph it is a curve that keeps getting flatter and never touches zero."]
  ]
});
