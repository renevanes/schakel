import { les } from '../../les';

export default les({
  slug: "vak-meten-met-een-oscilloscoop",
  titel: ["Meten met een oscilloscoop", "Measuring with an oscilloscope"],
  doel: ["Ontdek hoe je met een oscilloscoop een spanning ziet veranderen in de tijd, en welke knoppen je daarvoor gebruikt.", "Discover how you see a voltage change over time with an oscilloscope, and which knobs you use for that."],
  leer: ["Een multimeter geeft één getal. Een oscilloscoop tekent hoe de spanning verandert, duizenden keren per seconde. Je stelt in hoeveel tijd en hoeveel volt één hokje is, en met de trigger laat je het beeld stilstaan.", "A multimeter gives one number. An oscilloscope draws how the voltage changes, thousands of times per second. You set how much time and how many volts one division is, and with the trigger you make the picture stand still."],
  kaarten: [
    {
      kop: ["Spanning als lijn", "Voltage as a line"],
      tekst: ["Een multimeter laat zien dat er 2,5 volt staat. Maar is dat een rustige 2,5 volt, of een spanning die duizend keer per seconde tussen 0 en 5 springt? Een oscilloscoop laat het zien: van links naar rechts loopt de tijd, van onder naar boven de spanning.", "A multimeter shows that there are 2.5 volts. But is that a calm 2.5 volts, or a voltage jumping between 0 and 5 a thousand times per second? An oscilloscope shows it: time runs from left to right, voltage from bottom to top."],
      bouwer: ["Het scherm is verdeeld in hokjes, meestal tien breed en acht hoog. Met de knoppen kies je hoeveel tijd een hokje breed is en hoeveel volt een hokje hoog is. Zo lees je af hoe lang een puls duurt en hoe hoog hij is.", "The screen is divided into divisions, usually ten wide and eight high. With the knobs you choose how much time one division is wide and how many volts one division is high. That way you read off how long a pulse lasts and how high it is."],
      maker: ["Een digitale scoop bemonstert met bijvoorbeeld 1 miljard metingen per seconde (1 GS/s) en heeft een bandbreedte van bijvoorbeeld 100 MHz: daarboven wordt een signaal zwakker afgebeeld. Vuistregel: de bandbreedte moet vijf keer de hoogste frequentie zijn die je wilt zien.", "A digital scope samples at for example 1 billion measurements per second (1 GS/s) and has a bandwidth of for example 100 MHz: above that a signal is shown weaker. Rule of thumb: the bandwidth must be five times the highest frequency you want to see."]
    },
    {
      kop: ["Tijd en volt per hokje", "Time and volts per division"],
      tekst: ["Staat de tijdknop op 1 milliseconde per hokje, dan past er 10 milliseconden op het scherm. Een golf die 100 keer per seconde gaat, duurt 10 milliseconden: je ziet er precies één. Staat de voltknop op 1 volt per hokje, dan is een golf van 5 volt vijf hokjes hoog.", "If the time knob is at 1 millisecond per division, 10 milliseconds fit on the screen. A wave that goes 100 times per second lasts 10 milliseconds: you see exactly one. If the volt knob is at 1 volt per division, a 5-volt wave is five divisions high."],
      bouwer: ["Periode = aantal hokjes × tijd per hokje, frequentie = 1 / periode. Zie je een vlakke streep, draai dan de voltknop kleiner; zie je één vlek van golven, draai de tijdknop kleiner.", "Period = number of divisions × time per division, frequency = 1 / period. If you see a flat line, turn the volt knob smaller; if you see a smear of waves, turn the time knob smaller."],
      maker: ["Met DC-koppeling zie je de hele spanning, met AC-koppeling haalt een condensator het vaste deel weg, zodat je een klein rimpeltje op 12 V groot kunt zien. Cursors en automatische metingen (frequentie, top-top, stijgtijd) lezen het voor je af.", "With DC coupling you see the whole voltage, with AC coupling a capacitor removes the fixed part, so you can see a small ripple on 12 V large. Cursors and automatic measurements (frequency, peak-to-peak, rise time) read it off for you."]
    },
    {
      kop: ["Het beeld laten stilstaan", "Making the picture stand still"],
      tekst: ["Een golf komt steeds opnieuw voorbij. Als de scoop op een willekeurig moment begint te tekenen, schuift het beeld steeds op. De trigger zegt: begin pas met tekenen als de spanning omhoog door deze grens gaat. Dan begint elke tekening op dezelfde plek en staat het beeld stil.", "A wave comes past again and again. If the scope starts drawing at a random moment, the picture keeps shifting. The trigger says: only start drawing when the voltage goes up through this limit. Then every drawing starts at the same place and the picture stands still."],
      bouwer: ["Je kiest het niveau (welke spanning) en de flank (omhoog of omlaag). Met de stand één keer wacht de scoop op één gebeurtenis en houdt het beeld vast, handig voor een knop die je één keer indrukt.", "You choose the level (which voltage) and the edge (up or down). With the single setting the scope waits for one event and holds the picture, handy for a button you press once."],
      maker: ["Normaal tekent alleen bij een trigger; auto tekent ook zonder, zodat je altijd iets ziet. Moderne scopes kunnen triggeren op een pulsbreedte, op een seriële byte (zoals een UART-teken) of op een glitch korter dan een paar nanoseconden.", "Normal only draws on a trigger; auto also draws without one, so you always see something. Modern scopes can trigger on a pulse width, on a serial byte (like a UART character) or on a glitch shorter than a few nanoseconds."]
    },
    {
      kop: ["De tastkop telt mee", "The probe counts too"],
      tekst: ["Meten verandert wat je meet: de draad naar de scoop is zelf ook een stroomrem en een condensatortje. Bij snelle signalen kan je schakeling daardoor anders gaan werken. Zet de tastkop daarom op 10×: dan belast hij de schakeling tien keer minder.", "Measuring changes what you measure: the wire to the scope is itself a resistor and a small capacitor. With fast signals your circuit can start working differently because of it. That is why you set the probe to 10×: then it loads the circuit ten times less."],
      bouwer: ["Op 10× deelt de tastkop de spanning door tien; de scoop rekent dat terug als je hem op 10× zet. Een schroefje op de tastkop stel je af met het blokgolfje van de scoop zelf, tot de hoeken recht zijn.", "At 10× the probe divides the voltage by ten; the scope calculates it back if you set it to 10×. You adjust a small screw on the probe with the scope’s own square wave, until the corners are straight."],
      maker: ["1× is ongeveer 1 MΩ parallel aan 100 pF of meer (de kabel); 10× is 10 MΩ parallel aan zo’n 10–15 pF. Dat afstellen heet compenseren. De lange aardklem vormt een lus die bij snelle flanken gaat rinkelen; een korte veeraarde vlak bij de punt voorkomt dat.", "1× is about 1 MΩ in parallel with 100 pF or more (the cable); 10× is 10 MΩ in parallel with about 10–15 pF. That adjustment is called compensating. The long ground clip forms a loop that starts ringing on fast edges; a short spring ground right next to the tip prevents that."]
    },
    {
      kop: ["Veilig meten", "Measuring safely"],
      tekst: ["De aardklem van een gewone scoop zit vast aan de aarde van het stopcontact. Klem je hem op een punt dat niet aan aarde mag, dan maak je kortsluiting. Meet daarom nooit aan schakelingen die direct aan het stopcontact hangen, en houd de aardklem op de min van je schakeling.", "The ground clip of an ordinary scope is connected to the earth of the wall socket. If you clip it onto a point that must not be connected to earth, you make a short circuit. So never measure on circuits that hang directly on the wall socket, and keep the ground clip on the minus of your circuit."],
      bouwer: ["Voor schakelingen met netspanning bestaan differentiële tastkoppen, die twee punten meten zonder aarde. Een goedkope USB-scoop zonder scheiding kan via de laptop dezelfde kortsluiting geven.", "For circuits with mains voltage there are differential probes, which measure two points without earth. A cheap USB scope without isolation can cause the same short circuit through the laptop."],
      maker: ["Meetinstrumenten hebben een overspanningscategorie (I tot IV). Elektronica op een prikbord valt in categorie I; voor alles achter het stopcontact heb je minstens categorie II en een geschoolde reden. Op een prikbord met 5 volt is een scoop volkomen veilig.", "Measuring instruments have an overvoltage category (I to IV). Electronics on a breadboard falls in category I; for anything behind the wall socket you need at least category II and a trained reason. On a breadboard with 5 volts a scope is completely safe."]
    },
    {
      kop: ["Een voorbeeld: een knop die stuitert", "An example: a button that bounces"],
      tekst: ["Druk je op een knop, dan veert het contact een paar keer, in een paar duizendste seconde. Met een oscilloscoop kun je dat zien. Zet hem zo dat hij één keer tekent zodra de spanning zakt, en druk dan op de knop. Op het scherm blijft één beeld staan: de lijn springt een paar keer op en neer voordat hij laag blijft. Zo zie je hoe lang je moet wachten.", "When you press a button, the contact springs back a few times, within a few thousandths of a second. With an oscilloscope you can see that. Set it to draw once as soon as the voltage drops, and then press the button. One image stays on the screen: the line jumps up and down a few times before it stays low. That way you see how long you have to wait."],
      bouwer: ["Dat heet een enkele opname (single shot). Je zet de trigger op een dalende flank, op de helft van de voeding, en de tijdbasis op 1 milliseconde per hokje. Zodra de spanning door die grens gaat, tekent de scoop één keer en stopt. Je ziet dan hoeveel stuitertjes er zijn en hoe lang het duurt, en kunt je wachttijd in het programma daarop kiezen.", "That is called a single shot. You set the trigger on a falling edge, at half the supply, and the timebase at 1 millisecond per division. As soon as the voltage crosses that level, the scope draws once and stops. You then see how many bounces there are and how long it lasts, and can choose your waiting time in the program accordingly."],
      maker: ["Een digitale scoop bemonstert continu in een ringbuffer en bevriest bij de trigger, met instelbare pre-trigger zodat je ook ziet wat ervoor gebeurde. Voor dender kies je een samplerate van minimaal enkele MS/s om korte pulsen niet te missen. Een geheugendiepte van 1 Mpunten bij 10 ms venster geeft 100 MS/s.", "A digital scope samples continuously into a ring buffer and freezes at the trigger, with adjustable pre-trigger so you also see what happened before. For bounce choose a sample rate of at least a few MS/s so you do not miss short pulses. A memory depth of 1 Mpoints over a 10 ms window gives 100 MS/s."]
    }
  ],
  proef: {
    w: "scoop",
    kop: ["Welke knop?", "Which knob?"],
    tekst: ["Kies bij elk probleem op het scherm welke knop je moet draaien.", "For each problem on the screen, choose which knob you have to turn."],
    opdracht: ["Koppel alle vijf goed.", "Match all five correctly."]
  },
  vragen: [
    {
      q: ["Wat laat een oscilloscoop zien wat een multimeter niet laat zien?", "What does an oscilloscope show that a multimeter does not?"],
      opts: [
        ["Hoe de spanning in de tijd verandert", "How the voltage changes over time"],
        ["Hoe zwaar een onderdeel is", "How heavy a part is"],
        ["Hoeveel stroom de batterij nog heeft", "How much charge the battery still has"],
        ["Welk merk chip er in de schakeling zit", "Which brand of chip is in the circuit"]
      ],
      a: 0,
      why: ["De scoop tekent de spanning als lijn over de tijd.", "The scope draws the voltage as a line over time."]
    },
    {
      q: ["De tijdknop staat op 1 ms per hokje en één golf is 4 hokjes breed. Hoe vaak per seconde gaat de golf?", "The time knob is at 1 ms per division and one wave is 4 divisions wide. How often per second does the wave go?"],
      opts: [
        ["250 keer", "250 times"],
        ["4 keer", "4 times"],
        ["1000 keer", "1000 times"],
        ["40 keer", "40 times"]
      ],
      a: 0,
      why: ["Periode 4 ms, dus 1 / 0,004 = 250 per seconde.", "Period 4 ms, so 1 / 0.004 = 250 per second."]
    },
    {
      q: ["Waarom zet je de tastkop op 10×?", "Why do you set the probe to 10×?"],
      opts: [
        ["Dan belast hij de schakeling veel minder", "Then it loads the circuit much less"],
        ["Dan wordt het signaal tien keer groter", "Then the signal becomes ten times bigger"],
        ["Dan meet hij tien keer zo snel", "Then it measures ten times as fast"],
        ["Dan kun je veilig netspanning meten", "Then you can safely measure mains voltage"]
      ],
      a: 0,
      why: ["Meten verandert wat je meet; 10× verandert het minder.", "Measuring changes what you measure; 10× changes it less."]
    }
  ],
  kern: [
    ["Een oscilloscoop tekent hoe een spanning in de tijd verandert.", "An oscilloscope draws how a voltage changes over time."],
    ["Je stelt in hoeveel tijd en hoeveel volt één hokje is.", "You set how much time and how many volts one division is."],
    ["De trigger laat het beeld stilstaan door steeds op hetzelfde punt van de golf te beginnen.", "The trigger makes the picture stand still by always starting at the same point of the wave."]
  ]
});
