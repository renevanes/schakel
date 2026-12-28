import { les } from '../../les.ts';

export default les({
  slug: "vak-condensatoren-en-tijd",
  titel: ["Condensatoren en tijd", "Capacitors and time"],
  doel: ["Reken uit hoe snel een condensator vol loopt, en maak er een vertraging en een knipperklok mee.", "Work out how fast a capacitor fills up, and use it to make a delay and a blinking clock."],
  leer: ["Stroomrem keer emmertje geeft een tijd: de tijdconstante. Daarmee reken je elke vertraging en elke RC-klok uit.", "Brake times bucket gives a time: the time constant. With it you work out every delay and every RC clock."],
  kaarten: [
    {
      kop: ["Een emmertje voor lading", "A bucket for charge"],
      tekst: ["Een condensator is een emmertje voor lading. Hoeveel erin past bij een bepaalde spanning, heet de capaciteit, in farad. Een gewone condensator is veel kleiner: 100 microfarad is 0,0001 farad. Bij 5 volt bevat hij 5 × 0,0001 = 0,0005 coulomb lading. Hoe hoger de spanning, hoe meer erin gaat, net zoals er meer lucht in een band gaat als je harder pompt. Pomp je te hard, dan gaat hij stuk: op elke condensator staat daarom een hoogste spanning.", "A capacitor is a bucket for charge. How much fits in at a certain voltage is called the capacitance, in farads. An ordinary capacitor is much smaller: 100 microfarads is 0.0001 farads. At 5 volts it holds 5 × 0.0001 = 0.0005 coulombs of charge. The higher the voltage, the more goes in, just as more air goes into a tyre if you pump harder. Pump too hard, and it breaks: that is why a highest voltage is printed on every capacitor."],
      bouwer: ["Q = C × U: lading is capaciteit keer spanning. De stroom in of uit een condensator is I = C × (verandering van U per seconde). Een condensator laat dus alleen stroom door als de spanning verandert; bij een vaste spanning is hij een open draad.", "Q = C × U: charge is capacitance times voltage. The current into or out of a capacitor is I = C × (change of U per second). So a capacitor only passes current while the voltage changes; at a fixed voltage it is an open wire."],
      maker: ["C = ε × A ÷ d: groter oppervlak en dunnere isolatie geven meer capaciteit. Elco’s halen veel µF met een heel dunne oxidelaag, maar hebben een plus en een min en lekken wat. Keramische condensatoren zijn klein, snel en zonder richting, en worden gebruikt voor ontkoppelen.", "C = ε × A ÷ d: larger area and thinner insulation give more capacitance. Electrolytic capacitors reach many µF with a very thin oxide layer, but have a plus and a minus and leak a little. Ceramic capacitors are small, fast and without polarity, and are used for decoupling."]
    },
    {
      kop: ["Vullen door een stroomrem", "Filling through a brake"],
      tekst: ["Laad je een condensator op via een stroomrem, dan gaat het eerst snel en daarna steeds langzamer. Hoe voller het emmertje, hoe minder het duwt. Stroomrem keer capaciteit geeft een tijd: 10 000 ohm × 0,0001 farad = 1 seconde. Na die tijd is de condensator voor 63 procent vol. Na nog een seconde is hij niet voller dan 86 procent, en na vijf keer die tijd noemen we hem vol. Leeglopen gaat volgens precies hetzelfde patroon.", "If you charge a capacitor through a brake, it goes fast at first and then slower and slower. The fuller the bucket, the less it pushes. Brake times capacitance gives a time: 10,000 ohms × 0.0001 farads = 1 second. After that time the capacitor is 63 percent full. After another second it is no fuller than 86 per cent, and after five times that time we call it full. Emptying follows exactly the same pattern."],
      bouwer: ["τ = R × C heet de tijdconstante. Na 1τ is de spanning 63 %, na 2τ 86 %, na 3τ 95 % en na 5τ ruim 99 %: dan noem je hem vol. Leeglopen gaat net zo: na 1τ is er nog 37 % over.", "τ = R × C is called the time constant. After 1τ the voltage is 63 %, after 2τ 86 %, after 3τ 95 % and after 5τ over 99 %: then you call it full. Discharging works the same: after 1τ, 37 % is left."],
      maker: ["U(t) = U₀ × (1 − e^(−t/τ)). De helling aan het begin is U₀/τ: zou de stroom gelijk blijven, dan was hij na precies τ vol. Handig: kΩ × µF = ms. Dus 10 kΩ × 100 µF = 1000 ms.", "U(t) = U₀ × (1 − e^(−t/τ)). The slope at the start is U₀/τ: if the current stayed the same, it would be full after exactly τ. Handy: kΩ × µF = ms. So 10 kΩ × 100 µF = 1000 ms."]
    },
    {
      kop: ["Een vertraging maken", "Making a delay"],
      tekst: ["Een chip ziet een 1 vanaf ongeveer de helft van de voeding. Hoe lang duurt het tot een condensator half vol is? Ongeveer 0,7 keer de tijdconstante. Met 10 000 ohm en 68 microfarad is de tijdconstante 0,68 seconde, en duurt het 0,47 seconde voordat de chip een 1 ziet. Wil je het dubbele, neem dan een stroomrem die twee keer zo groot is. Heel precies is het niet, want een condensator zelf wijkt makkelijk 20 procent af van wat erop staat.", "A chip sees a 1 from about half the supply. How long does it take for a capacitor to be half full? About 0.7 times the time constant. With 10,000 ohms and 68 microfarads the time constant is 0.68 seconds, and it takes 0.47 seconds before the chip sees a 1. If you want double, take a brake twice as big. It is not very precise, because a capacitor itself easily differs by 20 per cent from what is printed on it."],
      bouwer: ["t = τ × ln(U₀ ÷ (U₀ − U_drempel)). Bij de helft is dat τ × ln 2 ≈ 0,69τ. Zo maak je een opstartvertraging (reset na het aanzetten) of het ontdenderen van een knop: een RC van 10 ms laat het stuiteren van de knop wegvallen.", "t = τ × ln(U₀ ÷ (U₀ − U_threshold)). At half that is τ × ln 2 ≈ 0.69τ. That is how you make a power-on delay (reset after switching on) or debounce a button: an RC of 10 ms smooths away the bouncing of the button."],
      maker: ["Een langzaam stijgende spanning op een gewone CMOS-ingang laat de poort lang in het onzekere gebied hangen; hij kan dan meerdere keren omklappen en extra stroom trekken. Zet daarom een Schmitt-trigger achter een RC: die heeft twee drempels (bijvoorbeeld 2,9 en 1,8 V bij 5 V) en klapt maar één keer om.", "A slowly rising voltage on an ordinary CMOS input leaves the gate in the uncertain zone for a long time; it may flip several times and draw extra current. So put a Schmitt trigger after an RC: it has two thresholds (for example 2.9 and 1.8 V at 5 V) and flips only once."]
    },
    {
      kop: ["Een klok uit een emmertje", "A clock from a bucket"],
      tekst: ["Laat een condensator steeds vol lopen en weer leeg, en zet bij het omkeerpunt een schakelaar om: dan heb je een klok. De bekende klokchip in je bouwset doet precies dat tussen een derde en twee derde van de voeding. Met twee stroomremmen en één condensator kies je hoe snel hij tikt. Voor een horloge is dat te onnauwkeurig; daar trilt een stukje kwarts. Voor een knipperlicht of een piepje is het prima.", "Let a capacitor keep filling and emptying, and flip a switch at the turning point: then you have a clock. The well-known clock chip in your kit does exactly that between a third and two thirds of the supply. With two brakes and one capacitor you choose how fast it ticks. For a watch that is too imprecise; there a piece of quartz vibrates. For a flashing light or a beep it is fine."],
      bouwer: ["Voor de 555 als klok: f ≈ 1,44 ÷ ((R1 + 2 × R2) × C). Met R1 = 1 kΩ, R2 = 10 kΩ en C = 10 µF: 1,44 ÷ (21 000 × 0,00001) ≈ 6,9 Hz. Opladen gaat via R1 + R2, ontladen alleen via R2, dus de aan-tijd is altijd iets langer dan de uit-tijd.", "For the 555 as a clock: f ≈ 1.44 ÷ ((R1 + 2 × R2) × C). With R1 = 1 kΩ, R2 = 10 kΩ and C = 10 µF: 1.44 ÷ (21,000 × 0.00001) ≈ 6.9 Hz. Charging goes through R1 + R2, discharging only through R2, so the on time is always slightly longer than the off time."],
      maker: ["Tussen ⅓ en ⅔ van U duurt opladen τ × ln 2, ontladen ook: vandaar 0,693 × (R1 + R2)C en 0,693 × R2 × C, samen 0,693 × (R1 + 2R2)C. Een RC-klok wijkt al gauw 5 tot 20 % af door toleranties en temperatuur; voor nauwkeurige tijd gebruik je een kristal (32 768 Hz in een klokje, 16 MHz in een microcontroller).", "Between ⅓ and ⅔ of U, charging takes τ × ln 2, and so does discharging: hence 0.693 × (R1 + R2)C and 0.693 × R2 × C, together 0.693 × (R1 + 2R2)C. An RC clock easily deviates 5 to 20 % due to tolerances and temperature; for accurate time you use a crystal (32,768 Hz in a watch, 16 MHz in a microcontroller)."]
    },
    {
      kop: ["Een emmertje bij elke chip", "A bucket at every chip"],
      tekst: ["Als een chip omschakelt, vraagt hij heel even veel stroom. De lange draad naar de batterij kan dat niet snel genoeg leveren, en de spanning zakt even in. Daarom zet je vlak bij elke chip een kleine condensator tussen plus en min. Die levert dat stootje stroom uit zijn eigen voorraad. Vergeet je ze, dan doet je schakeling het soms wel en soms niet, en dat is het lastigste soort fout om te vinden.", "When a chip switches, it briefly asks for a lot of current. The long wire to the battery cannot deliver that fast enough, and the voltage dips for a moment. That is why you put a small capacitor between plus and minus right next to every chip. It delivers that burst of current from its own supply. If you forget them, your circuit sometimes works and sometimes does not, and that is the hardest kind of fault to find."],
      bouwer: ["Dit heet een ontkoppelcondensator, meestal 100 nF keramisch, zo dicht mogelijk bij de voedingspootjes. Zonder ontkoppeling kunnen tellers dubbel tellen of geheugens omvallen door de korte dipjes in de voeding.", "This is called a decoupling capacitor, usually 100 nF ceramic, as close as possible to the power pins. Without decoupling, counters can count double or memories can flip because of the short dips in the supply."],
      maker: ["Een draad heeft zelfinductie, ongeveer 1 nH per mm. Bij een stroomstap van 100 mA in 5 ns geeft 50 nH al U = L × dI/dt = 50 nH × 20 MA/s = 1 V dip. De condensator moet dus dichtbij zitten om die lus kort te houden. Grote chips hebben tientallen condensatoren van verschillende waarden voor verschillende frequenties.", "A wire has self-inductance, about 1 nH per mm. With a current step of 100 mA in 5 ns, 50 nH already gives U = L × dI/dt = 50 nH × 20 MA/s = a 1 V dip. So the capacitor must sit close to keep that loop short. Large chips have dozens of capacitors of different values for different frequencies."]
    },
    {
      kop: ["Een filter voor snelle trillingen", "A filter for fast wiggles"],
      tekst: ["Een stroomrem met een condensator naar de min laat langzame veranderingen door, maar dempt snelle trillingen: de condensator heeft geen tijd om mee te gaan. Zo maak je een gelijkmatig signaal van een hobbelig signaal, bijvoorbeeld om een knipperend lampje te laten gloeien als een dimmer. Draai je ze om, dan houd je juist de snelle trillingen over. Zo scheidt een luidsprekerkast hoge en lage tonen.", "A brake with a capacitor to minus lets slow changes through, but damps fast wiggles: the capacitor has no time to follow. That is how you make a smooth signal from a bumpy one, for example to make a flickering light glow like a dimmer. Swap them round, and you keep the fast vibrations instead. That is how a loudspeaker box separates high and low notes."],
      bouwer: ["Dit is een laagdoorlaatfilter. De kantelfrequentie is f = 1 ÷ (2π × R × C). Met 10 kΩ en 100 nF is dat ongeveer 160 Hz: langzamer gaat er bijna ongehinderd door, veel sneller wordt sterk verzwakt.", "This is a low-pass filter. The cut-off frequency is f = 1 ÷ (2π × R × C). With 10 kΩ and 100 nF that is about 160 Hz: slower passes almost unhindered, much faster is strongly weakened."],
      maker: ["Boven de kantelfrequentie zakt de uitgang 20 dB per decade (een factor 10 per tien keer hogere frequentie). Een PWM-signaal van 20 kHz door een RC van 160 Hz houdt nog ongeveer 1 % rimpel over. Wissel R en C om en je hebt een hoogdoorlaatfilter, dat alleen veranderingen doorlaat.", "Above the cut-off frequency the output drops 20 dB per decade (a factor 10 per ten times higher frequency). A 20 kHz PWM signal through a 160 Hz RC keeps about 1 % ripple. Swap R and C and you have a high-pass filter, which only passes changes."]
    },
    {
      kop: ["Soorten emmertjes", "Kinds of buckets"],
      tekst: ["Er zijn grote en kleine emmertjes. De kleine zijn vaak blokjes van keramiek, zonder plus of min: je kunt ze allebei kanten op zetten. De grote zijn vaak buisjes met een streep langs één kant. Die streep is de min, en dat moet kloppen. Zet je zo’n buisje verkeerd om, dan kan het opzwellen of zelfs knallen. Kijk dus altijd eerst naar de streep.", "There are big and small buckets. The small ones are often little blocks of ceramic, without plus or minus: you can put them either way round. The big ones are often little tubes with a stripe along one side. That stripe is the minus, and it has to be right. If you put such a tube the wrong way round, it can swell up or even pop. So always look at the stripe first."],
      bouwer: ["Keramische condensatoren hebben kleine waarden, van picofarad tot enkele microfarad, en geen polariteit. Elektrolytische condensatoren hebben grote waarden, tot duizenden microfarad, maar een vaste plus en min. Verkeerd om loopt er stroom door het isolerende laagje, wordt het vocht erin heet en kan hij openbarsten. Ook de spanning op het buisje mag nooit boven de opgedrukte grens komen.", "Ceramic capacitors have small values, from picofarads to a few microfarads, and no polarity. Electrolytic capacitors have large values, up to thousands of microfarads, but a fixed plus and minus. The wrong way round current flows through the insulating layer, the liquid inside gets hot and it can burst open. The voltage on the tube must also never exceed the printed limit."],
      maker: ["MLCC’s (klasse 2, X7R of X5R) verliezen tot 80 procent van hun capaciteit bij hoge gelijkspanning en variëren met temperatuur; klasse 1 (C0G) is stabiel maar klein. Aluminium-elektrolyten hebben een oxidelaag als diëlektricum die bij omgekeerde spanning oplost; de ingeperste kruisgroef bovenop is een breekplaat. Hun levensduur halveert per 10 °C temperatuurstijging.", "MLCCs (class 2, X7R or X5R) lose up to 80 percent of their capacitance at high DC voltage and vary with temperature; class 1 (C0G) is stable but small. Aluminium electrolytics have an oxide layer as dielectric that dissolves under reverse voltage; the pressed cross groove on top is a vent. Their lifetime halves per 10 °C rise in temperature."]
    }
  ],
  proef: {
    w: "rc",
    kop: ["Proefje: maak een vertraging van een halve seconde", "Try it: make a half-second delay"],
    tekst: ["Kies een stroomrem en een condensator. Schakel tekent hoe de spanning stijgt en rekent uit wanneer hij de helft van 5 volt haalt: dan ziet een chip een 1.", "Choose a brake and a capacitor. Schakel draws how the voltage rises and works out when it reaches half of 5 volts: then a chip sees a 1."],
    opdracht: ["Zorg dat de chip na 0,45 tot 0,55 seconde een 1 ziet.", "Make the chip see a 1 after 0.45 to 0.55 seconds."]
  },
  vragen: [
    {
      q: ["Wat maakt het opladen van een condensator langzamer?", "What makes charging a capacitor slower?"],
      opts: [
        ["Een grotere stroomrem ervoor", "A bigger resistor in front of it"],
        ["Een condensator met meer capaciteit", "A capacitor with more capacitance"],
        ["Een grotere stroomrem én meer capaciteit", "A bigger resistor and more capacitance"],
        ["Een kleinere stroomrem ervoor", "A smaller resistor in front of it"],
        ["Een condensator met minder capaciteit", "A capacitor with less capacitance"]
      ],
      a: [0, 1, 2],
      why: ["De tijd is weerstand keer capaciteit. Maak je een van de twee groter, dan duurt opladen langer; maak je ze allebei groter, dan nog langer.", "The time is resistance times capacitance. Make one of the two bigger and charging takes longer; make both bigger and it takes longer still."],
      kind: "multiple"
    },
    {
      q: ["Een stroomrem van 100 000 ohm en een condensator van 10 microfarad. Hoe groot is de tijdconstante?", "A 100,000 ohm brake and a 10 microfarad capacitor. How big is the time constant?"],
      opts: [
        ["1 seconde", "1 second"],
        ["10 seconden", "10 seconds"],
        ["0,1 seconde", "0.1 seconds"],
        ["1000 seconden", "1000 seconds"]
      ],
      a: 0,
      why: ["100 000 × 0,00001 = 1 seconde.", "100,000 × 0.00001 = 1 second."]
    },
    {
      q: ["Hoe vol is een condensator na één tijdconstante opladen?", "How full is a capacitor after one time constant of charging?"],
      opts: [
        ["Ongeveer 63 procent", "About 63 percent"],
        ["Helemaal vol", "Completely full"],
        ["Precies de helft", "Exactly half"],
        ["Ongeveer 10 procent", "About 10 percent"]
      ],
      a: 0,
      why: ["Na één tijdconstante is het 1 − 1/e ≈ 63 procent.", "After one time constant it is 1 − 1/e ≈ 63 percent."]
    },
    {
      q: ["Waarom zet je een kleine condensator vlak bij elke chip?", "Why do you put a small capacitor right next to every chip?"],
      opts: [
        ["Hij levert de korte stootjes stroom als de chip omschakelt", "It delivers the short bursts of current when the chip switches"],
        ["Om de chip trager te maken, zodat hij niet te heet wordt", "To make the chip slower, so that it does not get too hot"],
        ["Om de batterij op te laden als de chip niets doet", "To charge the battery while the chip is doing nothing"],
        ["Om de klok te maken die de chip laat tikken", "To make the clock that keeps the chip ticking"]
      ],
      a: 0,
      why: ["Zo zakt de spanning niet in als de chip even veel stroom vraagt.", "That way the voltage does not dip when the chip briefly asks for a lot of current."]
    },
    {
      q: ["Wat doet een stroomrem met een condensator naar de min met snelle trillingen?", "What does a brake with a capacitor to minus do with fast wiggles?"],
      opts: [
        ["Hij dempt ze", "It damps them"],
        ["Hij maakt ze sterker", "It makes them stronger"],
        ["Hij laat alleen de trillingen door", "It only lets the wiggles through"],
        ["Niets", "Nothing"]
      ],
      a: 0,
      why: ["De condensator heeft geen tijd om snel mee te gaan, dus snelle trillingen worden afgevlakt.", "The capacitor has no time to follow quickly, so fast wiggles are smoothed out."]
    }
  ],
  kern: [
    ["Een condensator is een emmertje voor lading; de capaciteit meet je in farad.", "A capacitor is a bucket for charge; its capacity is measured in farads."],
    ["Stroomrem keer emmertje geeft een tijd: de tijdconstante (RC).", "Brake times bucket gives a time: the time constant (RC)."],
    ["Daarmee reken je vertragingen en klokken uit, en een condensator bij elke chip vangt stroompieken op.", "With it you work out delays and clocks, and a capacitor at each chip catches current spikes."]
  ],
  gebouwd: {
    slug: "het-lekkende-emmertje",
    wat: ["Bij het lekkende emmertje liep een condensator langzaam leeg. Nu reken je uit hoe lang dat duurt.", "With the leaking bucket a capacitor slowly emptied. Now you work out how long that takes."]
  }
});
