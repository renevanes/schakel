import { les } from '../../les.ts';

export default les({
  slug: "app-vak-verlies-in-de-draad",
  titel: ["Verlies in de draad", "Loss in the wire"],
  doel: ["Reken uit hoeveel energie een kabel opwarmt, en waarom stroom over grote afstand met een hoge spanning gaat.", "Work out how much energy a cable turns into heat, and why power travels over long distances at a high voltage."],
  leer: ["Vermogen is spanning maal stroom, en het verlies in een draad is de stroom in het kwadraat maal de weerstand. Tien keer zoveel spanning geeft tien keer minder stroom en honderd keer minder verlies.", "Power is voltage times current, and the loss in a wire is the current squared times the resistance. Ten times the voltage gives ten times less current and a hundred times less loss."],
  kaarten: [
    {
      kop: ["Spanning maal stroom", "Voltage times current"],
      tekst: ["Hoeveel vermogen er door een draad gaat, is spanning maal stroom. Een waterkoker van 2300 watt op 230 volt trekt 10 ampère. Hetzelfde vermogen kan ook met een hogere spanning en minder stroom, of met een lagere spanning en meer stroom. Vergelijk het met water dat een rad laat draaien: een dun straaltje van grote hoogte doet evenveel als een brede stroom van dichtbij. Wat telt is de twee samen.", "How much power goes through a wire is voltage times current. A 2300 watt kettle on 230 volts draws 10 amps. The same power can also go with a higher voltage and less current, or with a lower voltage and more current. Compare it with water turning a wheel: a thin jet from a great height does as much as a broad stream from close by. What counts is the two together."],
      bouwer: ["Vermogen P = U × I, in watt. Dus I = P ÷ U. Dezelfde 2300 watt bij 23 volt zou 100 ampère vragen, en bij 2300 volt maar 1 ampère.", "Power P = U × I, in watts. So I = P ÷ U. The same 2300 watts at 23 volts would need 100 amps, and at 2300 volts just 1 amp."],
      maker: ["Bij wisselstroom tellen de effectieve waarden. Bij een motor of een lader lopen spanning en stroom niet precies gelijk op; dan is het echte vermogen kleiner dan U × I. De verhouding heet de arbeidsfactor (cos φ).", "With alternating current the effective values count. With a motor or a charger voltage and current do not run exactly in step; then the real power is smaller than U × I. The ratio is called the power factor (cos φ)."]
    },
    {
      kop: ["De draad wordt warm", "The wire gets warm"],
      tekst: ["Elke draad heeft een beetje weerstand. De stroom die erdoor gaat, maakt hem warm. Twee keer zoveel stroom maakt de draad niet twee, maar vier keer zo warm. Tien keer zoveel stroom geeft honderd keer zoveel warmte. Dat is precies wat er in een broodrooster met opzet gebeurt: een dunne draad met zoveel stroom dat hij rood gloeit. In een kabel wil je dat juist niet, want elke graad warmte is verspilde energie.", "Every wire has a little resistance. The current going through it makes it warm. Twice the current makes the wire not twice, but four times as warm. Ten times the current gives a hundred times the heat. That is exactly what happens on purpose in a toaster: a thin wire with so much current that it glows red. In a cable you do not want that, because every degree of heat is wasted energy."],
      bouwer: ["Het verlies is I² × R: de stroom in het kwadraat maal de weerstand. 10 ampère door 0,5 ohm geeft 10 × 10 × 0,5 = 50 watt warmte, 100 ampère geeft 5000 watt.", "The loss is I² × R: the current squared times the resistance. 10 amps through 0.5 ohms gives 10 × 10 × 0.5 = 50 watts of heat, 100 amps gives 5000 watts."],
      maker: ["Dat komt doordat zowel de spanning over de draad (I × R) als de stroom zelf meegroeit: U × I = I × R × I. Daarom is een draad in een apparaat altijd dikker naarmate er meer stroom door moet.", "That is because both the voltage across the wire (I × R) and the current itself grow: U × I = I × R × I. That is why a wire in a device is always thicker the more current it has to carry."]
    },
    {
      kop: ["Daarom hoogspanning", "That is why high voltage"],
      tekst: ["Over een lange afstand zou een gewone kabel heet worden en veel energie kwijtraken. Daarom maakt een transformator de spanning eerst heel hoog. Dan is de stroom klein en blijft het verlies klein. Dichtbij huis maakt een andere transformator de spanning weer laag. Je ziet dat onderweg: hoge masten met dikke draden tussen de steden, en een klein groen huisje in je eigen buurt.", "Over a long distance an ordinary cable would get hot and lose a lot of energy. That is why a transformer first makes the voltage very high. Then the current is small and the loss stays small. Close to home another transformer makes the voltage low again. You can see it along the way: tall pylons with thick wires between the cities, and a small green substation in your own neighbourhood."],
      bouwer: ["Het Nederlandse net gebruikt 380 000 en 150 000 volt voor grote afstanden, 10 000 volt in de wijk en 230 volt in huis. Duizend keer zoveel spanning is duizend keer minder stroom en een miljoen keer minder verlies, bij dezelfde kabel.", "The Dutch grid uses 380,000 and 150,000 volts for long distances, 10,000 volts in the neighbourhood and 230 volts at home. A thousand times the voltage is a thousand times less current and a million times less loss, with the same cable."],
      maker: ["Toch gaat er onderweg een paar procent verloren, vooral in de lagere spanningen dicht bij huis en in de transformatoren zelf. Een hogere spanning vraagt wel betere isolatie en grotere afstand tot de grond, daarom hangen hoogspanningsdraden zo hoog.", "Even so a few percent is lost along the way, mostly at the lower voltages close to home and in the transformers themselves. A higher voltage does need better insulation and more distance from the ground, which is why high-voltage wires hang so high."]
    },
    {
      kop: ["Dikke en dunne kabels", "Thick and thin cables"],
      tekst: ["Een dikke kabel heeft minder weerstand dan een dunne, en een korte minder dan een lange. Daarom is een verlengsnoer voor een kachel dikker dan een snoertje voor een lamp. Een opgerold verlengsnoer kan zijn warmte niet kwijt: rol hem bij een groot apparaat altijd helemaal af. Voel gerust eens aan het snoer van een kachel die een tijdje aanstaat: lauw is gewoon, heet niet.", "A thick cable has less resistance than a thin one, and a short one less than a long one. That is why an extension cord for a heater is thicker than a little lamp cord. A coiled-up extension cord cannot get rid of its heat: always unroll it fully for a big appliance. Feel free to touch the cord of a heater that has been on for a while: lukewarm is normal, hot is not."],
      bouwer: ["Weerstand R = ρ × lengte ÷ doorsnede. Koper heeft ρ = 0,0175 ohm per meter bij 1 vierkante millimeter. Een draad van 10 meter en 2,5 vierkante millimeter heeft 0,0175 × 10 ÷ 2,5 = 0,07 ohm.", "Resistance R = ρ × length ÷ cross-section. Copper has ρ = 0.0175 ohms per metre at 1 square millimetre. A wire of 10 metres and 2.5 square millimetres has 0.0175 × 10 ÷ 2.5 = 0.07 ohms."],
      maker: ["Een groep in huis met draad van 2,5 vierkante millimeter krijgt een zekering van 16 ampère. Over heen en terug, 20 meter draad, is het verlies dan 16 × 16 × 0,14 ≈ 36 watt, verspreid over de hele lengte. Een dunnere draad zou te warm worden voordat de zekering springt.", "A circuit in a house with 2.5 square millimetre wire gets a 16 amp fuse. Over there and back, 20 metres of wire, the loss is then 16 × 16 × 0.14 ≈ 36 watts, spread along the whole length. A thinner wire would get too warm before the fuse blows."]
    },
    {
      kop: ["Gelijkstroom onder de zee", "Direct current under the sea"],
      tekst: ["Voor heel lange kabels onder water gebruiken netbeheerders gelijkstroom met een hoge spanning. Een kabel in het water werkt bij wisselstroom ook als een emmertje dat steeds geladen en geleegd moet worden, en dat kost energie. Bij gelijkstroom valt dat weg. Zo kan Nederland stroom ruilen met landen aan de andere kant van de zee: als het hier hard waait, gaat er stroom heen, en bij windstil weer komt er stroom terug.", "For very long cables under water, grid operators use direct current at a high voltage. With alternating current a cable in water also acts like a bucket that has to be filled and emptied all the time, and that costs energy. With direct current that goes away. This lets the Netherlands swap electricity with countries across the sea: when the wind blows hard here, power goes out, and in calm weather power comes back."],
      bouwer: ["Dit heet HVDC: gelijkstroom met hoge spanning. De NorNed-kabel tussen Nederland en Noorwegen is 580 kilometer lang en werkt met 450 000 volt gelijkspanning. Aan beide kanten zet een groot station het om naar wisselstroom.", "This is called HVDC: high-voltage direct current. The NorNed cable between the Netherlands and Norway is 580 kilometres long and runs on 450,000 volts direct voltage. At both ends a big station converts it to alternating current."],
      maker: ["De omzetting kost zelf ook een paar procent, dus HVDC is pas zuiniger boven een paar honderd kilometer over land, of zo’n 50 tot 100 kilometer onder water. Windparken ver op zee worden daarom met HVDC aangesloten.", "The conversion itself also costs a few percent, so HVDC only becomes cheaper above a few hundred kilometres over land, or about 50 to 100 kilometres under water. Wind farms far out at sea are therefore connected with HVDC."]
    },
    {
      kop: ["Spanning die onderweg wegvalt", "Voltage lost on the way"],
      tekst: ["Een lange kabel kost niet alleen warmte, er valt ook spanning weg. Hang je een kachel aan een verlengsnoer van vijftig meter, dan komt er aan het eind geen 230 volt meer aan, maar minder. Hoe meer stroom en hoe langer en dunner de kabel, hoe meer er wegvalt. Daarom moet een laadpaal ver van de meterkast een dikkere kabel hebben dan een dichtbij.", "A long cable does not only cost heat, voltage is also lost. If you plug a heater into an extension lead of fifty metres, no longer 230 volts arrive at the end, but less. The more current and the longer and thinner the cable, the more is lost. That is why a charger far from the fuse box needs a thicker cable than one close by."],
      bouwer: ["De spanning die wegvalt is stroom maal de weerstand van de kabel, heen en terug. Installateurs houden het meestal onder een paar procent. Bij gelijkstroom op lage spanning, zoals 12 volt in een caravan, is een paar volt verlies al heel veel.", "The voltage lost is current times the resistance of the cable, there and back. Installers usually keep it below a few percent. With low-voltage direct current, like 12 volts in a caravan, losing a few volts is already a lot."],
      maker: ["ΔU = I · 2 · ρ · L / A, met ρ voor koper 0,0175 ohm·mm²/m. Voor 16 ampère over 30 meter kabel van 2,5 mm² is dat ongeveer 6,7 volt, bijna 3 procent. De NEN 1010 raadt voor eindgroepen een maximale spanningsval van zo’n 3 tot 5 procent aan. Bij 12 volt geeft dezelfde kabel al 56 procent verlies.", "ΔU = I · 2 · ρ · L / A, with ρ for copper 0.0175 ohm·mm²/m. For 16 amperes over 30 metres of 2.5 mm² cable that is about 6.7 volts, almost 3 percent. The Dutch wiring standard NEN 1010 recommends a maximum voltage drop of about 3 to 5 percent for final circuits. At 12 volts the same cable already loses 56 percent."]
    }
  ],
  proef: {
    w: "draadVerlies",
    kop: ["Proefje: hoeveel gaat verloren?", "Try it: how much is lost?"],
    tekst: ["Je stuurt 23 000 watt door een kabel van 0,5 ohm, eerst bij 230 volt en dan bij 2300 volt. Reken de stroom en het verlies uit.", "You send 23,000 watts through a cable of 0.5 ohms, first at 230 volts and then at 2300 volts. Work out the current and the loss."],
    opdracht: ["Reken alle vier de vragen goed uit.", "Work out all four questions correctly."]
  },
  vragen: [
    {
      q: ["Een apparaat van 1150 watt op 230 volt. Hoeveel ampère trekt het?", "A 1150 watt appliance on 230 volts. How many amps does it draw?"],
      opts: [
        ["5 ampère", "5 amps"],
        ["50 ampère", "50 amps"],
        ["0,2 ampère", "0.2 amps"],
        ["1380 ampère", "1380 amps"]
      ],
      a: 0,
      why: ["Stroom is vermogen gedeeld door spanning: 1150 ÷ 230 = 5.", "Current is power divided by voltage: 1150 ÷ 230 = 5."]
    },
    {
      q: ["De stroom door een kabel wordt twee keer zo groot. Hoeveel meer warmte geeft de kabel?", "The current through a cable becomes twice as large. How much more heat does the cable give?"],
      opts: [
        ["Vier keer zoveel", "Four times"],
        ["Twee keer zoveel", "Twice as much"],
        ["Precies evenveel", "Exactly the same"],
        ["De helft minder", "Half as much"]
      ],
      a: 0,
      why: ["Het verlies gaat met de stroom in het kwadraat: 2 × 2 = 4.", "The loss goes with the current squared: 2 × 2 = 4."]
    },
    {
      q: ["Waarom vervoert het net stroom met een heel hoge spanning?", "Why does the grid carry power at a very high voltage?"],
      opts: [
        ["Dan is de stroom klein, en het verlies ook", "Then the current and the loss are small"],
        ["Hoge spanning reist veel sneller dan lage", "High voltage travels much faster than low"],
        ["Zo kunnen vogels niet op de draden zitten", "That way birds cannot sit on the wires"],
        ["Huizen hebben zelf hoogspanning nodig", "Houses need high voltage themselves"]
      ],
      a: 0,
      why: ["Hetzelfde vermogen bij tien keer de spanning geeft honderd keer minder verlies.", "The same power at ten times the voltage gives a hundred times less loss."]
    },
    {
      q: ["Waarom rol je een verlengsnoer helemaal af voor een kachel?", "Why do you fully unroll an extension cord for a heater?"],
      opts: [
        ["Opgerold kan het snoer zijn warmte niet kwijt", "Coiled up the cord cannot get rid of its heat"],
        ["Opgerold gaat de stroom de verkeerde kant op", "Coiled up the current goes the wrong way"],
        ["Een rol maakt de spanning hoger", "A coil makes the voltage higher"],
        ["Anders doet de kachel het niet", "Otherwise the heater does not work"]
      ],
      a: 0,
      why: ["Bij veel stroom wordt het snoer warm; op een rol stapelt die warmte zich op.", "With a lot of current the cord gets warm; on a reel that heat builds up."]
    }
  ],
  kern: [
    ["Vermogen is spanning maal stroom.", "Power is voltage times current."],
    ["Het verlies in een draad is de stroom in het kwadraat maal de weerstand.", "The loss in a wire is the current squared times the resistance."],
    ["Daarom gaat stroom over grote afstand met een hoge spanning: tien keer de spanning is honderd keer minder verlies.", "That is why power travels long distances at a high voltage: ten times the voltage is a hundred times less loss."]
  ]
});
