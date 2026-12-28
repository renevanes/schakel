import { les } from '../../les.ts';

export default les({
  slug: "wis-hoeken-en-draaien",
  titel: ["Hoeken en draaien", "Angles and turning"],
  doel: ["Ontdek hoe je een draai in een getal vangt, hoe ver een wiel rolt en waarom een robot na een paar bochten verkeerd kan staan.", "Discover how to capture a turn in a number, how far a wheel rolls and why a robot can end up wrong after a few bends."],
  leer: ["Een hele draai is 360 graden. Een wiel rolt per draai zijn omtrek af, en dat is iets meer dan drie keer zijn breedte. Met die twee feiten kan een robot zonder ogen toch weten hoe ver hij is en hoe hij staat.", "A full turn is 360 degrees. Per turn a wheel rolls its circumference, and that is a little over three times its width. With those two facts a robot without eyes can still know how far it has gone and which way it faces."],
  kaarten: [
    {
      kop: ["Waarom 360 graden?", "Why 360 degrees?"],
      tekst: ["Een hele draai is 360 graden, een halve 180 en een kwart 90. Dat getal is geen natuurwet, maar een keuze van duizenden jaren oud uit Babylonië. Het is wel een handige keuze, want 360 kun je eerlijk delen door 2, 3, 4, 5, 6, 8, 9 en 10. Bij 100 lukt dat veel minder goed. Op een klok zie je het ook terug: de grote wijzer gaat per minuut 6 graden verder, en na zestig minuten is hij rond.", "A full turn is 360 degrees, a half 180 and a quarter 90. That number is not a law of nature, but a choice thousands of years old, from Babylonia. It is a handy choice though, because you can divide 360 evenly by 2, 3, 4, 5, 6, 8, 9 and 10. With 100 that works much less well. You see it on a clock too: the minute hand moves on 6 degrees every minute, and after sixty minutes it has gone all the way round."],
      bouwer: ["Draai je door, dan begin je opnieuw: 370 graden staat op dezelfde plek als 10. Een kompas telt zo vanaf het noorden, met de klok mee. Oost is 90, zuid is 180 en west is 270.", "If you keep turning, you start again: 370 degrees is in the same place as 10. A compass counts like this from the north, clockwise. East is 90, south is 180 and west is 270."],
      maker: ["Opnieuw beginnen is rekenen met de rest: 370 mod 360 = 10. Een draaiknop met een sensor van 12 bits verdeelt de cirkel in 4.096 stappen. Elke stap is 360 ÷ 4.096 = 0,088 graden.", "Starting again is calculating with the remainder: 370 mod 360 = 10. A knob with a 12-bit sensor divides the circle into 4,096 steps. Each step is 360 ÷ 4,096 = 0.088 degrees."]
    },
    {
      kop: ["Hoe ver rolt een wiel?", "How far does a wheel roll?"],
      tekst: ["Zet een krijtstreep op een band en rol hem tot de streep weer onderaan staat. Meet nu de afstand. Wat je meet is de omtrek, en die is altijd iets meer dan drie keer de breedte van het wiel. Bij een fietswiel, een muntje en een reuzenrad is dat precies hetzelfde getal: ongeveer 3,14. Het heet pi. Een wiel van 10 centimeter breed komt per draai dus ruim 31 centimeter ver, ook zonder dat iemand meet.", "Put a chalk line on a tyre and roll it until the line is at the bottom again. Now measure the distance. What you measure is the circumference, and it is always a little over three times the width of the wheel. For a bicycle wheel, a coin and a Ferris wheel that is exactly the same number: about 3.14. It is called pi. So a wheel 10 centimetres wide travels a good 31 centimetres per turn, without anyone measuring."],
      bouwer: ["Zo werkt een kilometerteller. Een magneetje op het wiel tikt bij elke draai langs een sensor, en de computer telt. Een zachte band is iets kleiner, en dan klopt de teller een paar procent niet.", "That is how a distance counter works. A little magnet on the wheel passes a sensor every turn, and the computer counts. A soft tyre is slightly smaller, and then the counter is off by a few percent."],
      maker: ["Omtrek = π × d. Met d = 10 centimeter is dat 31,4 centimeter. Telt een sensor 20 tikken per draai, dan is elke tik 31,4 ÷ 20 = 1,57 centimeter. Fijner dan dat kan de robot zijn weg niet meten.", "Circumference = π × d. With d = 10 centimetres that is 31.4 centimetres. If a sensor counts 20 ticks per turn, each tick is 31.4 ÷ 20 = 1.57 centimetres. The robot cannot measure its path more finely than that."]
    },
    {
      kop: ["Draaien met twee wielen", "Turning with two wheels"],
      tekst: ["Een robotje met twee wielen heeft geen stuur. Draaien beide wielen even snel, dan gaat hij rechtdoor. Draait het ene vooruit en het andere achteruit, dan tolt hij op zijn plek. Elk wiel loopt daarbij een stukje van een cirkel af, en de afstand tussen de wielen is de breedte van die cirkel. Zitten ze 10 centimeter uit elkaar, dan is de hele cirkel 31 centimeter. Voor een kwartdraai rolt elk wiel dus een kwart daarvan: bijna 8 centimeter.", "A little robot with two wheels has no steering wheel. If both wheels turn equally fast, it goes straight. If one goes forwards and the other backwards, it spins on the spot. Each wheel then follows part of a circle, and the distance between the wheels is the width of that circle. If they are 10 centimetres apart, the whole circle is 31 centimetres. So for a quarter turn each wheel rolls a quarter of that: almost 8 centimetres."],
      bouwer: ["Een stofzuigerrobot en een rolstoel met motoren sturen zo ook. Zet je één wiel stil en laat je het andere rijden, dan draait hij om het stilstaande wiel, en moet het andere twee keer zo ver.", "A robot vacuum cleaner and a motorised wheelchair steer like this too. If you stop one wheel and let the other drive, it turns around the stationary wheel, and the other has to go twice as far."],
      maker: ["Voor een hoek h op de plek rolt elk wiel π × b × h ÷ 360, met b de wielafstand. Voor b = 10 en h = 90 is dat 7,85 centimeter. Met wielen van 6 centimeter (omtrek 18,85) is dat 7,85 ÷ 18,85 = 0,42 draai.", "For an angle h on the spot each wheel rolls π × b × h ÷ 360, with b the distance between the wheels. For b = 10 and h = 90 that is 7.85 centimetres. With 6-centimetre wheels (circumference 18.85) that is 7.85 ÷ 18.85 = 0.42 turns."]
    },
    {
      kop: ["Kleine fout, grote afwijking", "Small error, big deviation"],
      tekst: ["Een robot denkt dat hij recht naar voren rijdt, maar staat 1 graad scheef. Dat zie je niet eens. Na één meter zit hij er minder dan 2 centimeter naast. Na honderd meter is het al bijna 2 meter, en dan rijdt hij langs de deur in plaats van erdoor. Een hoekfout groeit dus met de afstand mee. Daarom kijkt een robot onderweg steeds opnieuw om zich heen: naar een muur, een lijn op de vloer of een baken.", "A robot thinks it is driving straight ahead, but it is 1 degree off. You cannot even see that. After one metre it is less than 2 centimetres out. After a hundred metres it is almost 2 metres, and then it drives past the door instead of through it. So an angle error grows with the distance. That is why a robot keeps looking around again on the way: at a wall, a line on the floor or a beacon."],
      bouwer: ["Alleen op je wielen vertrouwen heet gegist bestek. Zeelui deden het al met een kompas en een klok. Kleine foutjes tellen daarbij op, en daarom combineert een robot het met een sensor die de omgeving ziet.", "Relying only on your wheels is called dead reckoning. Sailors already did it with a compass and a clock. Small errors add up, and that is why a robot combines it with a sensor that sees its surroundings."],
      maker: ["De vuistregel is: 1 graad is 1 op 57, want 360 ÷ (2 × 3,14) = 57,3. Op 100 meter is de afwijking 100 ÷ 57,3 = 1,75 meter. Bij een laser naar de Maan zou 1 graad al 6.700 kilometer schelen.", "The rule of thumb is: 1 degree is 1 in 57, because 360 ÷ (2 × 3.14) = 57.3. At 100 metres the deviation is 100 ÷ 57.3 = 1.75 metres. For a laser aimed at the Moon 1 degree would already make 6,700 kilometres’ difference."]
    },
    {
      kop: ["De hoek van een servo", "The angle of a servo"],
      tekst: ["Een robotarm bestaat uit stokken met een draaipunt ertussen. In elk draaipunt zit een servo, een motor die naar een vaste hoek draait. Jij wilt de hand op een bepaalde plek hebben, maar de motoren begrijpen alleen hoeken. Dus rekent de robot terug: welke twee hoeken brengen de hand precies daar? Vaak zijn er twee goede antwoorden, met de elleboog omhoog of omlaag. Je eigen arm lost dit elke dag op zonder dat je erover nadenkt.", "A robot arm consists of rods with a pivot in between. Each pivot holds a servo, a motor that turns to a set angle. You want the hand in a certain place, but the motors only understand angles. So the robot calculates backwards: which two angles bring the hand exactly there? Often there are two right answers, with the elbow up or down. Your own arm solves this every day without you thinking about it."],
      bouwer: ["Van hoeken naar een plek rekenen is makkelijk en heeft altijd één antwoord. Terug is lastiger: er zijn er twee, één of geen. Ligt het doel verder weg dan de arm lang is, dan kan het gewoon niet.", "Calculating from angles to a place is easy and always has one answer. Going back is harder: there are two, one or none. If the target is further away than the arm is long, it simply cannot be done."],
      maker: ["Met twee stukken van 10 en een doel op afstand d volgt de elleboog uit de cosinusregel: cos(hoek) = (10² + 10² − d²) ÷ (2 × 10 × 10). Voor d = 10 is dat 0,5, dus 60 graden. Voor d = 20 is het 180: de arm is dan gestrekt.", "With two parts of 10 and a target at distance d, the elbow follows from the cosine rule: cos(angle) = (10² + 10² − d²) ÷ (2 × 10 × 10). For d = 10 that is 0.5, so 60 degrees. For d = 20 it is 180: the arm is then stretched."]
    }
  ],
  proef: {
    w: "wis-hoeken-en-draaien-p",
    kop: ["Proefje: een robot maakt een vierkant", "Try it: a robot drives a square"],
    tekst: ["De robot heeft twee wielen en geen ogen. Wat moet hij doen?", "The robot has two wheels and no eyes. What must it do?"],
    opdracht: ["Zet op volgorde hoe de robot van één zijde naar de volgende komt.", "Put in order how the robot gets from one side to the next."]
  },
  vragen: [
    {
      q: ["Een wiel is 20 centimeter breed. Hoe ver komt het ongeveer in één draai?", "A wheel is 20 centimetres wide. Roughly how far does it go in one turn?"],
      opts: [
        ["63 centimeter", "63 centimetres"],
        ["20 centimeter", "20 centimetres"],
        ["40 centimeter", "40 centimetres"],
        ["360 centimeter", "360 centimetres"]
      ],
      a: 0,
      why: ["De omtrek is pi keer de breedte: 3,14 × 20 = 62,8.", "The circumference is pi times the width: 3.14 × 20 = 62.8."]
    },
    {
      q: ["Waarom kijkt een robot onderweg steeds om zich heen?", "Why does a robot keep looking around on the way?"],
      opts: [
        ["Een kleine hoekfout wordt over afstand steeds groter", "A small angle error gets larger and larger with distance"],
        ["Zijn wielen worden door het rijden steeds een stuk breder", "Its wheels get quite a bit wider from driving"],
        ["Een cirkel heeft niet altijd 360 graden", "A circle does not always have 360 degrees"],
        ["De motoren begrijpen geen getallen", "The motors do not understand numbers"]
      ],
      a: 0,
      why: ["Eén graad scheef is op 100 meter al bijna 2 meter ernaast.", "One degree off is already almost 2 metres out at 100 metres."]
    },
    {
      q: ["Een kompas wijst 350 graden aan. Je draait 20 graden met de klok mee. Wat staat er nu?", "A compass shows 350 degrees. You turn 20 degrees clockwise. What does it say now?"],
      opts: [
        ["10 graden", "10 degrees"],
        ["370 graden", "370 degrees"],
        ["330 graden", "330 degrees"],
        ["20 graden", "20 degrees"]
      ],
      a: 0,
      why: ["Bij 360 begin je opnieuw bij nul: 350 + 20 − 360 = 10.", "At 360 you start again at zero: 350 + 20 − 360 = 10."]
    }
  ],
  kern: [
    ["Een hele draai is 360 graden, en daarna begin je opnieuw.", "A full turn is 360 degrees, and then you start again."],
    ["Een wiel rolt per draai pi keer zijn breedte af.", "A wheel rolls pi times its width per turn."],
    ["Een kleine hoekfout wordt groot over een lange afstand.", "A small angle error becomes large over a long distance."]
  ]
});
