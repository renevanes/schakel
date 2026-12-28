import { les } from '../../les.ts';

export default les({
  slug: "vak-de-wetten-van-stroom",
  titel: ["De wetten van stroom", "The laws of current"],
  doel: ["Reken zelf uit hoeveel stroom er loopt, hoeveel spanning er overblijft en hoe warm een stroomrem wordt.", "Work out for yourself how much current flows, how much voltage is left and how warm a brake gets."],
  leer: ["Met drie regels reken je elke eenvoudige schakeling na: de wet van Ohm, de stroomwet en de spanningswet.", "With three rules you can work out any simple circuit: Ohm’s law, the current law and the voltage law."],
  kaarten: [
    {
      kop: ["Spanning, stroom en rem hangen samen", "Voltage, current and brake belong together"],
      tekst: ["Spanning duwt, stroom stroomt en een stroomrem remt af. Die drie hangen vast aan elkaar: spanning is stroom keer rem. Met 5 volt over een stroomrem van 1000 ohm loopt er dus 5 gedeeld door 1000 is 0,005 ampère, dat is 5 milliampère. Kennen je er twee, dan reken je de derde altijd uit. Maak je de stroomrem twee keer zo groot, dan halveert de stroom. Dit heet de wet van Ohm, en bijna alles in deze les volgt eruit.", "Voltage pushes, current flows and a brake slows it down. The three are tied together: voltage is current times brake. With 5 volts across a 1000 ohm brake, 5 divided by 1000 is 0.005 amps flows, which is 5 milliamps. If you know two of them, you can always work out the third. Make the brake twice as big, and the current halves. This is called Ohm’s law, and almost everything in this lesson follows from it."],
      bouwer: ["Als formule: U = I × R, met U in volt, I in ampère en R in ohm. Omgebouwd: I = U ÷ R en R = U ÷ I. Een voorbeeld: een lampje houdt zelf 2 volt over en mag 10 milliampère hebben. Van 5 volt blijft dan 3 volt voor de stroomrem, dus R = 3 ÷ 0,01 = 300 ohm.", "As a formula: U = I × R, with U in volts, I in amps and R in ohms. Rearranged: I = U ÷ R and R = U ÷ I. An example: a light takes 2 volts itself and may have 10 milliamps. Of 5 volts, 3 volts are left for the brake, so R = 3 ÷ 0.01 = 300 ohms."],
      maker: ["U = I × R geldt voor een lineaire weerstand. Handig rekenen: volt gedeeld door kΩ geeft mA. Een lampje (LED) of transistor is niet lineair; daar gebruik je de spanning die over het onderdeel valt en reken je alleen de weerstand met Ohm.", "U = I × R holds for a linear resistor. Handy: volts divided by kΩ gives mA. A light (LED) or valve (transistor) is not linear; there you use the voltage across the part and only work out the resistor with Ohm."]
    },
    {
      kop: ["Waarom 220 ohm voor je lampje", "Why 220 ohms for your light"],
      tekst: ["Een rood lampje neemt ongeveer 2 volt voor zichzelf. Van de 5 volt blijft dan 3 volt over voor de stroomrem. Met 220 ohm loopt er 3 gedeeld door 220 is ongeveer 0,014 ampère: 14 milliampère. Dat is genoeg om fel te branden en niet zo veel dat het lampje stukgaat. Een blauw of wit lampje neemt ongeveer 3 volt. Dan blijft er minder over voor de stroomrem, en brandt het bij dezelfde rem dus wat zwakker.", "A red light takes about 2 volts for itself. Of the 5 volts, 3 volts are left for the brake. With 220 ohms, 3 divided by 220 is about 0.014 amps: 14 milliamps. That is enough to shine brightly and not so much that the light breaks. A blue or white light takes about 3 volts. Then less is left for the brake, so with the same brake it glows a bit weaker."],
      bouwer: ["Een LED heeft een vaste doorlaatspanning, bij rood ongeveer 2 V. Over de serieweerstand staat de rest: 5 − 2 = 3 V. Dan I = 3 ÷ 220 ≈ 13,6 mA. Een gewone LED mag tot 20 mA. Wil je 10 mA, dan kies je R = 3 ÷ 0,010 = 300 Ω, en neem je de standaardwaarde 330 Ω.", "An LED has a fixed forward voltage, about 2 V for red. The rest is across the series resistor: 5 − 2 = 3 V. Then I = 3 ÷ 220 ≈ 13.6 mA. An ordinary LED may take up to 20 mA. If you want 10 mA, choose R = 3 ÷ 0.010 = 300 Ω, and take the standard value 330 Ω."],
      maker: ["R = (U − U_F) ÷ I_F. Weerstanden bestaan in vaste reeksen (E12: 100, 120, 150, 180, 220, 270, 330 …); kies de eerstvolgende hogere waarde. Let ook op de tolerantie van 5 % en dat U_F van blauw en wit rond 3 V ligt, waardoor 3,3 V voeding bijna niets overlaat.", "R = (U − U_F) ÷ I_F. Resistors come in fixed series (E12: 100, 120, 150, 180, 220, 270, 330 …); pick the next higher value. Also mind the 5 % tolerance, and that U_F of blue and white is around 3 V, so a 3.3 V supply leaves almost nothing."]
    },
    {
      kop: ["Hoe warm wordt een stroomrem?", "How warm does a brake get?"],
      tekst: ["Een stroomrem zet de energie die hij afremt om in warmte. Hoeveel, reken je uit met spanning keer stroom. Bij je lampje is dat 3 volt keer 0,014 ampère: ongeveer 0,04 watt. Een gewone kleine stroomrem kan 0,25 watt aan, dus hij blijft koel. Sluit je dezelfde stroomrem zonder lampje op 12 volt aan, dan wordt het ruim 0,6 watt en brandt je vinger eraan. Reken dus eerst, en raak dan pas aan.", "A brake turns the energy it slows down into heat. How much, you work out with voltage times current. For your light that is 3 volts times 0.014 amps: about 0.04 watts. An ordinary small brake can handle 0.25 watts, so it stays cool. Connect the same brake to 12 volts without a light, and it becomes over 0.6 watts and burns your finger. So calculate first, and only then touch."],
      bouwer: ["Vermogen P = U × I, in watt. Met de wet van Ohm kun je ook P = I² × R of P = U² ÷ R gebruiken. Bij de LED: P = 3 × 0,0136 ≈ 41 mW. Een weerstand van ¼ W heeft dus ruim zes keer marge.", "Power P = U × I, in watts. With Ohm’s law you can also use P = I² × R or P = U² ÷ R. For the LED: P = 3 × 0.0136 ≈ 41 mW. So a ¼ W resistor has more than six times the margin."],
      maker: ["Vuistregel: belast een weerstand tot hooguit de helft van zijn vermogen, want het vermogen geldt bij 70 °C omgeving. Zet je 5 V rechtstreeks over 100 Ω, dan is P = 25 ÷ 100 = 0,25 W: precies de grens, en het onderdeel wordt heet. Kies dan 0,5 W of een hogere waarde.", "Rule of thumb: load a resistor to at most half its power rating, because the rating applies at 70 °C ambient. Put 5 V directly across 100 Ω and P = 25 ÷ 100 = 0.25 W: exactly the limit, and the part gets hot. Then choose 0.5 W or a higher value."]
    },
    {
      kop: ["Wat erin gaat, komt eruit", "What goes in comes out"],
      tekst: ["Stroom verdwijnt nergens. Splitst een draad zich in twee, dan verdeelt de stroom zich, maar samen blijft het evenveel. Komt er 10 milliampère bij een splitsing aan en gaat er 6 naar het ene lampje, dan gaat er 4 naar het andere. Het is als water in een buis die zich splitst: er verdwijnt geen druppel. Klopt je som niet, dan loopt er ergens nog stroom langs een weg die je niet gezien hebt.", "Current never disappears. If a wire splits in two, the current divides, but together it stays the same. If 10 milliamps arrives at a split and 6 go to one light, then 4 go to the other. It is like water in a pipe that splits: not a drop disappears. If your sum does not add up, current is flowing somewhere along a route you did not see."],
      bouwer: ["De stroomwet van Kirchhoff: bij elk knooppunt is de stroom die erin gaat gelijk aan de stroom die eruit gaat. 10 mA in = 6 mA + 4 mA uit. Zo vind je een onbekende stroom zonder te meten.", "Kirchhoff’s current law: at every node the current going in equals the current going out. 10 mA in = 6 mA + 4 mA out. That way you find an unknown current without measuring."],
      maker: ["Stroomwet (KCL): Σ I = 0 in elk knooppunt, met stromen erin positief en eruit negatief. Hij volgt uit behoud van lading. Bij een voeding met tien lampjes van 14 mA moet de voeding dus 140 mA kunnen leveren, plus wat de chips gebruiken.", "Current law (KCL): Σ I = 0 at every node, with currents in positive and out negative. It follows from conservation of charge. So a supply feeding ten lights of 14 mA must deliver 140 mA, plus what the chips use."]
    },
    {
      kop: ["Rondom telt de spanning op", "Around a loop the voltage adds up"],
      tekst: ["Loop in gedachten één rondje door de schakeling, van de plus van de batterij terug naar de min. Alle spanningen onderweg samen zijn precies de spanning van de batterij. Bij je lampje: 3 volt over de stroomrem en 2 volt over het lampje is samen 5 volt. Het is als een wandeling over heuvels: kom je terug waar je begon, dan ben je evenveel gestegen als gedaald. Mist er een volt, dan zit die in een draad of een slecht contact.", "Walk one loop through the circuit in your head, from the plus of the battery back to the minus. All the voltages along the way together are exactly the battery voltage. For your light: 3 volts across the brake and 2 volts across the light is 5 volts together. It is like a walk over hills: if you come back to where you started, you have climbed as much as you have descended. If a volt is missing, it is in a wire or a bad contact."],
      bouwer: ["De spanningswet van Kirchhoff: in elke gesloten kring is de som van de spanningen nul, of anders gezegd: de bron levert precies wat de onderdelen samen verbruiken. Twee weerstanden in serie krijgen elk een deel, naar verhouding van hun waarde.", "Kirchhoff’s voltage law: in every closed loop the sum of the voltages is zero; in other words, the source delivers exactly what the parts use together. Two resistors in series each get a share, in proportion to their value."],
      maker: ["Spanningswet (KVL): Σ U = 0 rond elke lus. Samen met KCL en de wet van Ohm geeft dat genoeg vergelijkingen voor elk netwerk van weerstanden; simulators zoals SPICE lossen precies die vergelijkingen op, ook met duizenden knooppunten.", "Voltage law (KVL): Σ U = 0 around every loop. Together with KCL and Ohm’s law that gives enough equations for any network of resistors; simulators such as SPICE solve exactly those equations, even with thousands of nodes."]
    },
    {
      kop: ["Achter elkaar en naast elkaar", "In a row and side by side"],
      tekst: ["Zet je twee stroomremmen achter elkaar, dan tel je ze op: 1000 en 2000 ohm is samen 3000 ohm. Naast elkaar is het juist minder, want de stroom krijgt twee wegen. Twee keer 1000 ohm naast elkaar remt als 500 ohm. Vergelijk het met kassa’s: twee rijen naast elkaar gaan sneller, twee controles na elkaar duren langer. Heb je dus geen rem van 500 ohm, dan maak je hem gewoon van twee grotere.", "Put two brakes in a row and you add them up: 1000 and 2000 ohms is 3000 ohms together. Side by side it is actually less, because the current gets two paths. Two times 1000 ohms side by side brake like 500 ohms. Compare it with checkouts: two queues side by side go faster, two checks in a row take longer. So if you have no 500 ohm brake, you simply make one from two bigger ones."],
      bouwer: ["In serie: R = R1 + R2. Parallel: 1/R = 1/R1 + 1/R2, of korter voor twee: R = R1 × R2 ÷ (R1 + R2). Twee gelijke weerstanden parallel geven de helft: 1 kΩ // 1 kΩ = 500 Ω.", "In series: R = R1 + R2. In parallel: 1/R = 1/R1 + 1/R2, or shorter for two: R = R1 × R2 ÷ (R1 + R2). Two equal resistors in parallel give half: 1 kΩ // 1 kΩ = 500 Ω."],
      maker: ["Parallel is altijd kleiner dan de kleinste. Met geleiding G = 1/R wordt parallel optellen: G = G1 + G2. Zo zie je ook waarom één weerstand van 1 Ω parallel aan 10 kΩ de hele combinatie bepaalt: ongeveer 0,9999 Ω.", "Parallel is always smaller than the smallest. With conductance G = 1/R, parallel becomes adding: G = G1 + G2. That also shows why one 1 Ω resistor in parallel with 10 kΩ decides the whole combination: about 0.9999 Ω."]
    },
    {
      kop: ["De spanningsdeler", "The voltage divider"],
      tekst: ["Twee stroomremmen achter elkaar tussen 5 volt en min verdelen de spanning. Zijn ze even groot, dan zit er in het midden precies de helft: 2,5 volt. Is de bovenste twee keer zo groot als de onderste, dan krijgt de onderste een derde: ongeveer 1,7 volt. Zo maakte je bij het neuron met stroomremmen de drempel. Ook een draaiknop voor het volume werkt zo: die verschuift gewoon het midden.", "Two brakes in a row between 5 volts and minus divide the voltage. If they are equal, the middle has exactly half: 2.5 volts. If the top one is twice as big as the bottom one, the bottom one gets a third: about 1.7 volts. That is how you made the threshold in the neuron with brakes. A volume knob works this way too: it simply shifts the middle."],
      bouwer: ["Spanningsdeler: U_uit = U × R2 ÷ (R1 + R2), met R2 de onderste weerstand. 5 V met 10 kΩ en 10 kΩ geeft 2,5 V; met 20 kΩ boven en 10 kΩ onder 1,67 V. Een draaiknop (potmeter) is een spanningsdeler die je kunt verschuiven.", "Voltage divider: U_out = U × R2 ÷ (R1 + R2), with R2 the bottom resistor. 5 V with 10 kΩ and 10 kΩ gives 2.5 V; with 20 kΩ on top and 10 kΩ below 1.67 V. A turning knob (potentiometer) is a voltage divider you can slide."],
      maker: ["Een deler is geen voeding: hang je er een belasting aan, dan staat die parallel aan R2 en zakt de spanning. Met 10k/10k en 10 kΩ belasting wordt R2 effectief 5 kΩ en U_uit 1,67 V. Vuistregel: belasting minstens tien keer groter dan de deler; anders reken je met de vervangingsschakeling van Thévenin.", "A divider is not a power supply: connect a load and it sits in parallel with R2, so the voltage drops. With 10k/10k and a 10 kΩ load, R2 effectively becomes 5 kΩ and U_out 1.67 V. Rule of thumb: load at least ten times larger than the divider; otherwise calculate with the Thévenin equivalent circuit."]
    },
    {
      kop: ["Twee lampjes, één stroomrem?", "Two lights, one resistor?"],
      tekst: ["Zet je twee lampjes naast elkaar achter één stroomrem, dan lijkt dat zuinig. Maar twee lampjes zijn nooit precies gelijk. Het lampje dat net iets makkelijker stroom doorlaat, pakt het meeste. Dat lampje brandt fel en wordt warm, het andere blijft zwak. Geef daarom elk lampje zijn eigen stroomrem. Dan krijgt elk lampje zijn eigen deel. Dat scheelt zoeken.", "If you put two lights side by side behind one resistor, that looks thrifty. But two lights are never exactly the same. The light that lets current through just a little more easily takes most of it. That light burns bright and gets warm, the other stays weak. So give every light its own resistor. Then each light gets its own share. That saves searching."],
      bouwer: ["Een lampje (LED) heeft een drempelspanning, en vlak daarboven stijgt de stroom heel snel. Twee lampjes van dezelfde soort kunnen 0,1 volt verschillen. Naast elkaar staat er op allebei dezelfde spanning, dus het lampje met de laagste drempel krijgt veel meer stroom. Met een eigen stroomrem per lampje bepaalt die rem de stroom, en valt het verschil weg.", "An LED has a threshold voltage, and just above it the current rises very fast. Two LEDs of the same type can differ by 0.1 volts. Side by side they both get the same voltage, so the LED with the lowest threshold gets much more current. With its own resistor per LED that resistor determines the current, and the difference disappears."],
      maker: ["De diodekarakteristiek is exponentieel: I ≈ I(s) · e^(U/(n·U(T))). Bij n·U(T) ≈ 50 mV geeft 0,1 V verschil in voorwaartse spanning een stroomverhouding van circa e² ≈ 7. Parallelle LED’s zonder serieweerstand vertonen bovendien thermische ontsporing: de warmere LED krijgt een lagere drempel en trekt nog meer stroom. Serieweerstanden of een stroombron per tak voorkomen dat.", "The diode characteristic is exponential: I ≈ I(s) · e^(U/(n·U(T))). At n·U(T) ≈ 50 mV a difference of 0.1 V in forward voltage gives a current ratio of about e² ≈ 7. Parallel LEDs without a series resistor also show thermal runaway: the warmer LED gets a lower threshold and draws even more current. Series resistors or a current source per branch prevent that."]
    }
  ],
  proef: {
    w: "deler",
    kop: ["Proefje: maak 3,3 volt uit 5 volt", "Try it: make 3.3 volts from 5 volts"],
    tekst: ["Veel chips werken op 3,3 volt. Kies de bovenste en de onderste stroomrem en kijk welke spanning er in het midden overblijft, hoeveel stroom er loopt en hoeveel warmte het kost.", "Many chips run on 3.3 volts. Choose the top and the bottom brake and see what voltage is left in the middle, how much current flows and how much heat it costs."],
    opdracht: ["Zorg dat er tussen 3,2 en 3,4 volt in het midden staat.", "Make sure there are between 3.2 and 3.4 volts in the middle."]
  },
  vragen: [
    {
      q: ["Er loopt 2 milliampère door een stroomrem van 3000 ohm. Hoeveel spanning staat erover?", "2 milliamps flow through a 3000 ohm brake. How much voltage is across it?"],
      opts: [
        ["6 volt", "6 volts"],
        ["1,5 volt", "1.5 volts"],
        ["1500 volt", "1500 volts"],
        ["0,67 volt", "0.67 volts"]
      ],
      a: 0,
      why: ["Spanning is stroom keer rem: 0,002 × 3000 = 6 volt.", "Voltage is current times brake: 0.002 × 3000 = 6 volts."]
    },
    {
      q: ["Bij een splitsing komt 10 milliampère aan. Eén tak krijgt 3 milliampère. Hoeveel krijgt de andere tak?", "10 milliamps arrive at a split. One branch gets 3 milliamps. How much does the other branch get?"],
      opts: [
        ["7 milliampère", "7 milliamps"],
        ["13 milliampère", "13 milliamps"],
        ["10 milliampère", "10 milliamps"],
        ["3 milliampère", "3 milliamps"]
      ],
      a: 0,
      why: ["Wat erin gaat, komt eruit: 10 − 3 = 7 milliampère.", "What goes in comes out: 10 − 3 = 7 milliamps."]
    },
    {
      q: ["5 volt, bovenaan 30 000 ohm en onderaan 10 000 ohm. Welke spanning staat in het midden?", "5 volts, 30,000 ohms on top and 10,000 ohms below. What voltage is in the middle?"],
      opts: [
        ["1,25 volt", "1.25 volts"],
        ["3,75 volt", "3.75 volts"],
        ["2,5 volt", "2.5 volts"],
        ["1,67 volt", "1.67 volts"]
      ],
      a: 0,
      why: ["De onderste krijgt 10 000 van de 40 000 ohm, een kwart: 5 ÷ 4 = 1,25 volt.", "The bottom one gets 10,000 of the 40,000 ohms, a quarter: 5 ÷ 4 = 1.25 volts."]
    },
    {
      q: ["Twee stroomremmen van 4000 ohm staan naast elkaar. Hoe sterk remmen ze samen?", "Two 4000 ohm brakes are side by side. How strongly do they brake together?"],
      opts: [
        ["2000 ohm", "2000 ohms"],
        ["8000 ohm", "8000 ohms"],
        ["4000 ohm", "4000 ohms"],
        ["16 000 ohm", "16,000 ohms"]
      ],
      a: 0,
      why: ["Twee gelijke wegen naast elkaar halveren de rem: 4000 ÷ 2 = 2000 ohm.", "Two equal paths side by side halve the brake: 4000 ÷ 2 = 2000 ohms."]
    }
  ],
  kern: [
    ["De wet van Ohm: spanning is stroom keer weerstand.", "Ohm’s law: voltage is current times resistance."],
    ["Stroom verdwijnt nergens: bij een splitsing is wat erin gaat samen wat eruit komt.", "Current never disappears: at a junction what goes in equals what comes out."],
    ["Rondom een rondje tellen alle spanningen op tot de spanning van de batterij.", "Around a loop all voltages add up to the battery voltage."]
  ],
  gebouwd: {
    slug: "je-eerste-lampje",
    wat: ["Bij je eerste lampje koos je een stroomrem van 220 Ω. Nu reken je uit waarom die waarde werkt.", "With your first light you chose a 220 Ω brake. Now you work out why that value works."]
  }
});
