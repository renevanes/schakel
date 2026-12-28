import { les } from '../../les.ts';

export default les({
  slug: "maak-een-servo-draait-tot-een-hoek",
  titel: ["Een servo draait tot een hoek", "A servo turns to an angle"],
  doel: ["Ontdek hoe een servo weet hoe ver hij moet draaien, en hoe het bordje dat met korte pulsjes zegt.", "Discover how a servo knows how far to turn, and how the board says that with short pulses."],
  leer: ["Een servo is een motortje met tandwielen, een draaiknop die de stand meet en een chipje dat bijstuurt. Het bordje stuurt elke 20 milliseconden een pulsje. Hoe lang het pulsje duurt, zegt de hoek: 1 milliseconde is 0 graden, 2 milliseconden is 180 graden.", "A servo is a small motor with gears, a rotary knob that measures the position and a small chip that corrects. The board sends a pulse every 20 milliseconds. How long the pulse lasts says the angle: 1 millisecond is 0 degrees, 2 milliseconds is 180 degrees."],
  kaarten: [
    {
      kop: ["Draaien en blijven staan", "Turning and staying put"],
      tekst: ["Een gewone motor draait rond zolang er stroom is. Een servo draait naar een hoek en blijft daar staan, ook als je er tegen duwt. Daarom zit hij in de slagboom en het codeslot: open is 90 graden, dicht is 0. Je arm doet dat ook: houd je hem naar voren en duwt iemand er zachtjes tegen, dan duwen je spieren vanzelf terug. Voor een deurtje, een vlag of een wijzer is dat precies wat je wilt.", "An ordinary motor turns round as long as there is power. A servo turns to an angle and stays there, even if you push against it. That is why it is in the barrier and the code lock: open is 90 degrees, closed is 0. Your arm does this too: if you hold it out and someone pushes gently, your muscles push back by themselves. For a small door, a flag or a pointer that is exactly what you want."],
      bouwer: ["In het kastje zitten een klein motortje, een rij tandwielen die het traag maar sterk maken, en een draaiknopje (potmeter) op de as. Dat knopje meet steeds hoe ver de as staat.", "In the casing there are a small motor, a row of gears that make it slow but strong, and a small rotary knob (potentiometer) on the shaft. That knob keeps measuring how far the shaft is."],
      maker: ["De SG90 haalt zo’n 1,8 kg·cm kracht met een overbrenging van rond 1:300 en draait 60 graden in ongeveer 0,1 s. De potmeter is een spanningsdeler: de spanning in het midden zegt de hoek.", "The SG90 reaches about 1.8 kg·cm of force with a gear ratio of around 1:300 and turns 60 degrees in about 0.1 s. The potentiometer is a voltage divider: the voltage in the middle says the angle."]
    },
    {
      kop: ["Bijsturen tot het klopt", "Correcting until it is right"],
      tekst: ["Het chipje in de servo vergelijkt de hoek die hij moet hebben met de hoek die het knopje meet. Is er verschil, dan draait het motortje die kant op. Hoe kleiner het verschil, hoe zachter. Staat hij goed, dan stopt hij. Dat gaat zo vlot dat je alleen één vloeiende beweging ziet. Hoor je hem zacht brommen terwijl hij stilstaat, dan is hij nog aan het duwen, omdat er iets in de weg zit.", "The small chip in the servo compares the angle it should have with the angle the knob measures. If there is a difference, the motor turns that way. The smaller the difference, the softer. When it is right, it stops. It goes so smoothly that you only see one flowing movement. If you hear it humming softly while standing still, it is still pushing, because something is in the way."],
      bouwer: ["Zo’n kring van meten, vergelijken en bijsturen heet een regelkring of terugkoppeling. Een thermostaat in huis doet hetzelfde met warmte, een robotauto die een lijn volgt met richting.", "Such a loop of measuring, comparing and correcting is called a control loop or feedback. A thermostat at home does the same with warmth, a robot car following a line with direction."],
      maker: ["De servo gebruikt een eenvoudige regelaar die evenredig met het verschil stuurt (P-regelaar). Te sterk sturen geeft heen-en-weer trillen rond de hoek; te zwak maakt hem traag. Dat afstemmen heet tunen, en komt bij elke regelkring terug.", "The servo uses a simple controller that steers in proportion to the difference (P controller). Steering too hard gives back-and-forth jittering around the angle; too softly makes it slow. That adjusting is called tuning, and comes back in every control loop."]
    },
    {
      kop: ["Een pulsje zegt de hoek", "A pulse says the angle"],
      tekst: ["Het bordje vertelt de servo welke hoek met een pulsje: de draad gaat heel even aan. Dat gebeurt 50 keer per seconde. Duurt het pulsje 1 milliseconde, dan wil het bordje 0 graden. 1,5 milliseconde is 90 graden, 2 milliseconden is 180 graden. Je hoeft dat niet zelf uit te rekenen: in het programma geef je gewoon de hoek op. Toch is het handig om te weten als een servo niet ver genoeg draait.", "The board tells the servo the angle with a pulse: the wire switches on very briefly. That happens 50 times per second. If the pulse lasts 1 millisecond, the board wants 0 degrees. 1.5 milliseconds is 90 degrees, 2 milliseconds is 180 degrees. You do not have to work that out yourself: in the program you simply give the angle. Still, it is handy to know when a servo does not turn far enough."],
      bouwer: ["Een signaal dat steeds aan en uit gaat, waarbij de lengte van het aan-stuk iets betekent, heet PWM (pulsbreedtemodulatie). De micro:bit maakt dat zelf; jij geeft alleen de hoek op.", "A signal that keeps switching on and off, where the length of the on part means something, is called PWM (pulse width modulation). The micro:bit makes it itself; you only give the angle."],
      maker: ["Periode 20 ms (50 Hz), pulsbreedte 1 tot 2 ms, dus een werkcyclus van 5 tot 10 procent. Veel servo’s accepteren 0,5 tot 2,5 ms voor een groter bereik. De hoek is lineair: hoek = (puls − 1 ms) × 180°.", "Period 20 ms (50 Hz), pulse width 1 to 2 ms, so a duty cycle of 5 to 10 percent. Many servos accept 0.5 to 2.5 ms for a larger range. The angle is linear: angle = (pulse − 1 ms) × 180°."]
    },
    {
      kop: ["Een eigen batterij", "Its own battery"],
      tekst: ["Als een servo draait, vraagt hij ineens veel stroom. Haalt hij die uit het bordje, dan kan de spanning even zakken en start het bordje opnieuw op. Daarom krijgt de servo stroom uit een eigen batterijhouder, en geeft het bordje alleen het pulsje. Verbind wel de min van die batterij met de min van het bordje. Vergeet je dat, dan snapt de servo het pulsje niet en trilt hij alleen maar.", "When a servo turns, it suddenly asks for a lot of current. If it takes that from the board, the voltage can drop briefly and the board restarts. That is why the servo gets power from its own battery holder, and the board only gives the pulse. Do connect the minus of that battery to the minus of the board. If you forget, the servo does not understand the pulse and only twitches."],
      bouwer: ["Een servo heeft drie draden: plus (rood), min (bruin of zwart) en het signaal (oranje of geel). De plus gaat naar de batterij van 4,8 tot 6 V, het signaal naar een pin, en beide minnen aan elkaar.", "A servo has three wires: plus (red), minus (brown or black) and the signal (orange or yellow). The plus goes to the 4.8 to 6 V battery, the signal to a pin, and both minuses together."],
      maker: ["Een SG90 trekt zo’n 100 tot 250 mA tijdens draaien en tot 650 mA als hij geblokkeerd is. Een condensator van een paar honderd microfarad over de servovoeding vangt de pieken op. Het signaal van 3,3 V is hoog genoeg voor de meeste servo’s.", "An SG90 draws about 100 to 250 mA while turning and up to 650 mA when blocked. A capacitor of a few hundred microfarads across the servo supply catches the peaks. The 3.3 V signal is high enough for most servos."]
    },
    {
      kop: ["Een servo die rond blijft draaien", "A servo that keeps turning"],
      tekst: ["Er bestaan ook servo’s die rond blijven draaien. Daar zegt het pulsje niet de hoek, maar hoe hard en welke kant op. 1,5 milliseconde is stilstaan, korter draait de ene kant op en langer de andere. Zulke servo’s gebruik je als wielen van een kleine robot. Kijk dus goed welke soort je koopt, want van buiten zien ze er precies hetzelfde uit.", "There are also servos that keep turning. There the pulse does not say the angle, but how fast and which way. 1.5 milliseconds is standing still, shorter turns one way and longer the other. You use such servos as wheels of a small robot. So check carefully which kind you buy, because from the outside they look exactly the same."],
      bouwer: ["In zo’n servo is het draaiknopje vastgezet in het midden, of vervangen door twee vaste stroomremmen. De servo denkt dus altijd dat hij op 90 graden staat. Vraag je 0 graden, dan blijft hij proberen daarheen te draaien.", "In such a servo the small rotary knob is fixed in the middle, or replaced by two fixed brakes. So the servo always thinks it is at 90 degrees. If you ask for 0 degrees, it keeps trying to turn there."],
      maker: ["Door de vaste terugkoppeling is de snelheid evenredig met het verschil tussen de gevraagde puls en 1,5 ms, tot het maximum. Precies stilstaan lukt vaak niet bij 1,5 ms; een schroefje of een kleine correctie in het programma stelt het nulpunt bij.", "Because of the fixed feedback the speed is proportional to the difference between the requested pulse and 1.5 ms, up to the maximum. Standing exactly still often does not work at 1.5 ms; a small screw or a small correction in the program adjusts the zero point."]
    },
    {
      kop: ["Hoe sterk is een servo?", "How strong is a servo?"],
      tekst: ["Op een servo staat hoeveel kracht hij heeft, vaak als kilogram bij een centimeter. Een kleine servo van 1,8 kilogram per centimeter kan een gewichtje van 1,8 kilo optillen aan een armpje van één centimeter. Maak je het armpje twee keer zo lang, dan kan hij nog maar de helft tillen. Je kent het van een zware tas: dicht bij je lijf gaat het, met gestrekte arm niet.", "A servo states how much force it has, often as kilograms at one centimetre. A small servo of 1.8 kilograms per centimetre can lift a weight of 1.8 kilos on an arm of one centimetre. If you make the arm twice as long, it can lift only half. You know it from a heavy bag: close to your body it is fine, with your arm stretched it is not."],
      bouwer: ["Bij een robotarm tel je dat op: de servo bij de schouder moet de hele arm met alles erop tillen, de servo bij de hand alleen de grijper. Daarom zit bij de schouder vaak een grotere servo. Te zwaar belast gaat een servo zoemen, warm worden en uiteindelijk stuk. Zijn tandwieltjes van plastic, dan breken die het eerst.", "In a robot arm you add that up: the servo at the shoulder has to lift the whole arm with everything on it, the servo at the hand only the gripper. That is why there is often a bigger servo at the shoulder. Overloaded, a servo starts humming, gets warm and eventually breaks. If its gears are plastic, those break first."],
      maker: ["Het koppel (torque) wordt opgegeven in kg·cm; 1 kg·cm is ongeveer 0,098 newtonmeter. Een SG90 haalt ongeveer 1,8 kg·cm bij 4,8 volt, een MG996R ongeveer 10 kg·cm. Benodigd koppel is kracht maal arm, opgeteld over alle massa’s voorbij het gewricht. Metalen tandwielen (MG) verdragen schokken beter.", "Torque is given in kg·cm; 1 kg·cm is about 0.098 newton metres. An SG90 reaches about 1.8 kg·cm at 4.8 volts, an MG996R about 10 kg·cm. Required torque is force times arm, added up over all masses beyond the joint. Metal gears (MG) handle shocks better."]
    },
    {
      kop: ["Een servo die trilt", "A servo that jitters"],
      tekst: ["Soms staat een servo niet stil maar trilt hij een beetje heen en weer. Dat komt vaak doordat het pulsje van het bordje niet steeds precies even lang is, bijvoorbeeld omdat het bordje net iets anders aan het doen is. De servo denkt dan elke keer dat hij een heel klein beetje moet bijsturen. Zet het pulsje gerust uit als hij er is, dan wordt het stil.", "Sometimes a servo does not stand still but jitters back and forth a little. That often happens because the pulse from the board is not always exactly the same length, for example because the board is busy doing something else. The servo then thinks each time that it has to correct a tiny bit. Feel free to stop the pulse once it is there, and it goes quiet."],
      bouwer: ["Het helpt om het pulsje door een speciaal onderdeel van de chip te laten maken, dat precies blijft lopen wat het programma ook doet. Ook een wankele stroom geeft trillen: geef de servo een eigen batterij en verbind de min met die van het bordje. Moet hij niets vasthouden, dan kun je het pulsje ook stoppen; dan staat hij stil en rustig.", "It helps to let a special part of the chip make the pulse, one that keeps running precisely whatever the program does. Shaky power also causes jitter: give the servo its own battery and connect its minus to the board’s. If it does not have to hold anything, you can also stop the pulse; then it stands still and quiet."],
      maker: ["Jitter in de pulsbreedte van een paar microseconden is al zichtbaar, omdat 1000 microseconden ongeveer 180 graden is. Hardware-PWM via een timer of een driver als de PCA9685 geeft een stabiele puls. Een gemeenschappelijke massa en een ontkoppelcondensator van een paar honderd microfarad bij de servo dempen spanningsdips.", "Jitter in the pulse width of a few microseconds is already visible, because 1000 microseconds is about 180 degrees. Hardware PWM via a timer or a driver such as the PCA9685 gives a stable pulse. A common ground and a decoupling capacitor of a few hundred microfarads at the servo damp voltage dips."]
    }
  ],
  proef: {
    w: "maak-servo",
    kop: ["Welke hoek?", "Which angle?"],
    tekst: ["Het bordje stuurt een pulsje. Kies welke hoek de servo dan maakt.", "The board sends a pulse. Choose which angle the servo then makes."],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Hoe weet een servo hoe ver hij gedraaid is?", "How does a servo know how far it has turned?"],
      opts: [
        ["Een draaiknopje op de as meet steeds de stand", "A small rotary knob on the shaft keeps measuring the position"],
        ["Hij telt de seconden dat zijn motortje draait", "It counts the seconds its small motor keeps turning"],
        ["Het bordje kijkt de hele tijd mee met een camera", "The board watches all the time with a camera"],
        ["Hij gokt het aan de hand van het zoemende geluid", "It guesses it from the humming sound it makes"]
      ],
      a: 0,
      why: ["Meten, vergelijken en bijsturen.", "Measuring, comparing and correcting."]
    },
    {
      q: ["Het pulsje duurt 1,5 milliseconde. Welke hoek is dat?", "The pulse lasts 1.5 milliseconds. Which angle is that?"],
      opts: [
        ["90 graden", "90 degrees"],
        ["15 graden", "15 degrees"],
        ["150 graden", "150 degrees"],
        ["180 graden", "180 degrees"]
      ],
      a: 0,
      why: ["Precies halverwege 1 en 2 milliseconden, dus halverwege 0 en 180 graden.", "Exactly halfway between 1 and 2 milliseconds, so halfway between 0 and 180 degrees."]
    },
    {
      q: ["Waarom krijgt de servo een eigen batterij?", "Why does the servo get its own battery?"],
      opts: [
        ["Zijn stroompieken kunnen anders het bordje laten herstarten", "Its current peaks could otherwise make the board restart"],
        ["Het pulsje werkt alleen als er een batterij bij zit", "The pulse only works if there is a battery with it"],
        ["Zo draait hij voortaan de andere kant op", "That way it turns the other way from now on"],
        ["De batterij onthoudt de laatste hoek voor hem", "The battery remembers the last angle for it"]
      ],
      a: 0,
      why: ["De servo vraagt ineens veel stroom.", "The servo suddenly asks for a lot of current."]
    }
  ],
  kern: [
    ["Een servo meet zijn eigen stand en stuurt bij tot hij op de gevraagde hoek staat.", "A servo measures its own position and corrects until it is at the requested angle."],
    ["De lengte van een pulsje zegt de hoek: 1 milliseconde is 0 graden, 2 milliseconden 180 graden.", "The length of a pulse says the angle: 1 millisecond is 0 degrees, 2 milliseconds 180 degrees."],
    ["Een servo krijgt stroom uit een eigen batterij, zodat het bordje niet herstart.", "A servo gets power from its own battery, so the board does not restart."]
  ]
});
