import { les } from '../../les.ts';

export default les({
  slug: "verhaal-pico-half-aan",
  titel: ["Een lampje half aan", "A light half on"],
  doel: ["Ontdek hoe een pin die alleen aan of uit kan toch een lampje kan dimmen, een motor langzamer kan laten draaien en een toon kan maken.", "Discover how a pin that can only be on or off can still dim a light, make a motor turn more slowly and make a tone."],
  leer: ["Door een pin heel snel aan en uit te zetten, telt alleen het gemiddelde: het deel van de tijd dat hij aan is bepaalt hoe fel, hoe snel of welke toon.", "By switching a pin on and off very quickly, only the average counts: the share of the time it is on decides how bright, how fast or which tone."],
  kaarten: [
    {
      kop: ["Een pin kent twee standen", "A pin has two states"],
      tekst: ["Een pin van de Pico staat aan (3,3 volt) of uit (0 volt). Er zit niets tussen. Toch wil je een lampje soms half laten branden, of een motor rustig laten draaien. Hoe doe je dat met iets dat alleen aan of uit kan? Een dimmer aan de muur knijpt de stroom af, maar dat kan zo’n pin niet. Toch zie je in bijna elk apparaat lampjes die langzaam opkomen en weer wegzakken. Er moet dus een truc zijn.", "A pin of the Pico is on (3.3 volts) or off (0 volts). There is nothing in between. Yet you sometimes want a light to glow half, or a motor to turn gently. How do you do that with something that can only be on or off? A dimmer on the wall holds back the current, but such a pin cannot do that. Yet in almost every device you see lights that slowly come up and fade away again. So there must be a trick."],
      bouwer: ["Een gewone uitgang is digitaal: 1 of 0. Een echte tussenspanning maken kan met een DAC (digitaal-analoogomzetter), maar de RP2040 op de Pico heeft er geen.", "An ordinary output is digital: 1 or 0. Making a real in-between voltage is possible with a DAC (digital-to-analogue converter), but the RP2040 on the Pico does not have one."],
      maker: ["Een DAC is duur in chipoppervlak en stroom. Daarom gebruiken microcontrollers bijna altijd het trucje van de volgende kaart, eventueel met een condensator erachter om het signaal glad te maken.", "A DAC is costly in chip area and power. That is why microcontrollers almost always use the trick of the next card, possibly with a capacitor behind it to smooth the signal."]
    },
    {
      kop: ["Heel snel aan en uit", "On and off very quickly"],
      tekst: ["De truc: zet de pin duizend keer per seconde aan en uit. Zo snel zien je ogen het knipperen niet meer; ze zien alleen het gemiddelde. Is het lampje een kwart van de tijd aan, dan lijkt het een kwart zo fel. Is het steeds de helft van de tijd aan, dan lijkt het half zo fel. Je kent het van een propeller: draait die snel, dan zie je geen losse bladen meer, maar een doorzichtige schijf.", "The trick: switch the pin on and off a thousand times per second. That fast, your eyes no longer see the blinking; they only see the average. If the light is on a quarter of the time, it looks a quarter as bright. If it is on half of the time, it looks half as bright. You know it from a propeller: when it turns fast, you no longer see separate blades but a see-through disc."],
      bouwer: ["Dit heet pulsbreedtemodulatie (PWM). Het deel van de tijd dat de pin aan is, heet de duty cycle: 25 procent, 50 procent of 100 procent.", "This is called pulse width modulation (PWM). The share of the time the pin is on is called the duty cycle: 25 percent, 50 percent or 100 percent."],
      maker: ["De RP2040 heeft 8 PWM-blokken met elk 2 uitgangen. Een teller loopt steeds van 0 tot een bovengrens; de pin is aan zolang de teller onder een tweede getal ligt. Dat tweede getal bepaalt de duty cycle.", "The RP2040 has 8 PWM blocks with 2 outputs each. A counter keeps running from 0 to an upper limit; the pin is on as long as the counter is below a second number. That second number sets the duty cycle."]
    },
    {
      kop: ["Reken het gemiddelde uit", "Work out the average"],
      tekst: ["De gemiddelde spanning is 3,3 volt keer het deel van de tijd dat de pin aan is. De helft van de tijd aan geeft 3,3 × 0,5 = 1,65 volt gemiddeld. Een kwart geeft ongeveer 0,8 volt. Een motor reageert op dat gemiddelde: hoe meer aan, hoe sneller hij draait. Het deel van de tijd dat de pin aan is, geef je in het programma op als een getal. Zo maak je met één regel een lampje dat langzaam feller wordt.", "The average voltage is 3.3 volts times the share of the time the pin is on. Half of the time on gives 3.3 × 0.5 = 1.65 volts on average. A quarter gives about 0.8 volts. A motor responds to that average: the more on, the faster it turns. The part of the time that the pin is on is a number you give in the program. With one line you can make a light that slowly gets brighter."],
      bouwer: ["Gemiddelde spanning = 3,3 V × duty cycle. Een motor of de warmte van een verwarmingselement volgt het gemiddelde, omdat ze traag reageren ten opzichte van 1000 keer per seconde.", "Average voltage = 3.3 V × duty cycle. A motor or the heat of a heating element follows the average, because they respond slowly compared with 1000 times per second."],
      maker: ["Een lampje (LED) is niet traag: het knippert echt, maar je oog middelt. Bij lage frequenties of snel bewegen zie je soms streepjes. Een condensator met een stroomrem ervoor maakt van PWM een echte gladde spanning (een RC-filter).", "A light (LED) is not slow: it really blinks, but your eye averages. At low frequencies or with fast movement you sometimes see stripes. A capacitor with a brake in front turns PWM into a really smooth voltage (an RC filter)."]
    },
    {
      kop: ["Ook voor geluid", "Also for sound"],
      tekst: ["Zet je een pin 440 keer per seconde aan en uit, met een luidsprekertje eraan, dan hoor je een toon: de la waarop een orkest stemt. Twee keer zo snel, 880 keer, klinkt dezelfde toon een octaaf hoger. Bij geluid bepaalt dus hoe vaak het knippert welke toon je hoort. Zet je een paar van die tonen na elkaar met een korte pauze ertussen, dan speelt je bordje een liedje.", "If you switch a pin on and off 440 times per second, with a small speaker attached, you hear a tone: the A an orchestra tunes to. Twice as fast, 880 times, sounds the same tone an octave higher. So with sound, how often it blinks decides which tone you hear. Put a few of those tones after each other with a short pause in between, and your board plays a tune."],
      bouwer: ["Bij geluid kies je met PWM de frequentie, in hertz. Bij het dimmen houd je de frequentie vast en verander je de duty cycle.", "With sound you choose the frequency with PWM, in hertz. When dimming you keep the frequency fixed and change the duty cycle."],
      maker: ["Een blokgolf van 440 Hz bevat naast 440 Hz ook boventonen van 1320, 2200 Hz enzovoort, daarom klinkt hij scherper dan een fluit. Een servo gebruikt PWM van 50 Hz waarbij de lengte van de puls (1 tot 2 ms) de stand kiest.", "A 440 Hz square wave contains not only 440 Hz but also overtones at 1320, 2200 Hz and so on, which is why it sounds sharper than a flute. A servo uses 50 Hz PWM where the pulse length (1 to 2 ms) chooses the position."]
    },
    {
      kop: ["Een voorbeeld: een ventilator op halve kracht", "An example: a fan at half power"],
      tekst: ["Een ventilator op een batterij van 5 volt draait op volle snelheid. Wil je hem rustiger, dan zet je hem met de Pico heel snel aan en uit, bijvoorbeeld 60 procent van de tijd aan. De motor is te traag om telkens stil te vallen, en draait gewoon op ongeveer 60 procent. Zo regel je de snelheid zonder stroom te verspillen. De batterij gaat er ook langer mee.", "A fan on a 5 volt battery runs at full speed. If you want it calmer, you switch it on and off very fast with the Pico, for example on for 60 per cent of the time. The motor is too slow to stop each time, and simply runs at about 60 per cent. That way you control the speed without wasting power. The battery lasts longer too."],
      bouwer: ["De Pico kan zelf geen motor aandrijven; een stroomdeurtje (transistor) schakelt de stroom van de batterij op het ritme van de pin. Over de motor zet je een eenrichtingsklepje (diode), dat de stroomstoot opvangt als de transistor uitschakelt.", "The Pico cannot drive a motor itself; a valve (transistor) switches the current from the battery to the rhythm of the pin. Across the motor you put a one-way valve (diode), which catches the current surge when the transistor switches off."],
      maker: ["Een stroomrem in serie zou de snelheid ook verlagen, maar zet het verschil om in warmte. Met PWM is de transistor óf helemaal aan óf helemaal uit, en verliest hij weinig. Kies een frequentie boven 20 kilohertz, anders hoor je de motor zacht piepen.", "A brake in series would also lower the speed, but turns the difference into heat. With PWM the transistor is either fully on or fully off, and loses little. Choose a frequency above 20 kilohertz, or you hear the motor whine softly."]
    }
  ],
  proef: {
    w: "pv-pico-helderheid",
    kop: ["Hoe fel brandt het lampje?", "How bright is the light?"],
    tekst: ["De pin gaat heel snel aan en uit. Kies bij elke instelling hoe fel het lampje lijkt.", "The pin switches on and off very quickly. For each setting, choose how bright the light looks."],
    opdracht: ["Zet alle zes op de goede plek.", "Put all six in the right place."]
  },
  vragen: [
    {
      q: ["Een pin is de helft van de tijd aan, heel snel afwisselend. Wat is de gemiddelde spanning bij 3,3 volt?", "A pin is on half of the time, alternating very quickly. What is the average voltage at 3.3 volts?"],
      opts: [
        ["1,65 volt", "1.65 volts"],
        ["3,3 volt", "3.3 volts"],
        ["0 volt", "0 volts"],
        ["6,6 volt", "6.6 volts"]
      ],
      a: 0,
      why: ["3,3 × 0,5 = 1,65 volt.", "3.3 × 0.5 = 1.65 volts."]
    },
    {
      q: ["Waarom zie je een lampje dat duizend keer per seconde knippert niet knipperen?", "Why do you not see a light that blinks a thousand times per second blink?"],
      opts: [
        ["Je ogen zien alleen het gemiddelde", "Your eyes only see the average"],
        ["Het lampje knippert dan niet echt", "The light does not really blink then"],
        ["De pin staat dan half aan", "The pin is then half on"],
        ["Het lampje wordt dan warm", "The light then gets warm"]
      ],
      a: 0,
      why: ["Zo snel kan je oog het aan en uit niet volgen. Je ziet een lampje dat minder fel brandt.", "Your eye cannot follow the on and off that fast. You see a light that glows less brightly."]
    },
    {
      q: ["Een toon klinkt bij 440 keer per seconde aan en uit. Wat hoor je bij 880 keer?", "A tone sounds at 440 times per second on and off. What do you hear at 880 times?"],
      opts: [
        ["Dezelfde toon, een octaaf hoger", "The same tone, an octave higher"],
        ["Een toon die een octaaf lager klinkt", "A tone that sounds an octave lower"],
        ["Dezelfde toon, maar twee keer zo hard", "The same tone, but twice as loud"],
        ["Niets, dat is te hoog om te horen", "Nothing, that is too high to hear"]
      ],
      a: 0,
      why: ["Twee keer zo vaak per seconde is twee keer de frequentie: een octaaf hoger.", "Twice as often per second is twice the frequency: an octave higher."]
    }
  ],
  kern: [
    ["Een pin staat aan of uit, er zit niets tussen.", "A pin is on or off; there is nothing in between."],
    ["Zet je hem heel snel aan en uit, dan telt alleen het gemiddelde: dat heet PWM.", "If you switch it on and off very fast, only the average counts: that is called PWM."],
    ["Het deel van de tijd dat hij aan is bepaalt hoe fel een lampje is, of welke toon je hoort.", "The share of time it is on decides how bright a light is, or which tone you hear."]
  ]
});
