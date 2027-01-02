import { les } from '../../les.ts';

export default les({
  slug: "app-bijregelen-tot-het-klopt",
  titel: ["Bijregelen tot het klopt", "Adjusting until it is right"],
  doel: ["Ontdek hoe een fabriek melk op de graad precies verwarmt, en waarom te fel bijsturen juist slingert.", "Discover how a factory heats milk to exactly the right degree, and why correcting too hard makes it swing."],
  leer: ["Een regelaar kijkt naar het verschil tussen wat je wilt en wat hij meet. Ver ernaast, dan stuurt hij hard bij. Blijft er een klein verschil hangen, dan telt hij dat op tot het weg is. Komt het doel snel dichterbij, dan remt hij alvast af.", "A controller looks at the difference between what you want and what it measures. Far off, and it corrects strongly. If a small difference remains, it adds that up until it is gone. If the target comes closer quickly, it slows down in advance."],
  kaarten: [
    {
      kop: ["Wat je wilt en wat je meet", "What you want and what you measure"],
      tekst: ["Melk voor in de winkel wordt kort verhit tot 72 graden, zodat ziekmakers doodgaan. Is hij te koud, dan is de melk niet veilig. Is hij te heet, dan smaakt hij gekookt. Een klep laat hete stoom langs de melk, en een meter meet de temperatuur. Wat je wilt heet de gewenste waarde (setpoint). De regelaar trekt daar de meting van af. Meet hij 62, dan zit hij er 10 graden naast. Dat verschil is alles wat hij nodig heeft. Hij weet niets van melk, alleen hoe ver het nog is.", "Milk for the shops is heated briefly to 72 degrees, so that germs die. If it is too cold, the milk is not safe. If it is too hot, it tastes boiled. A valve lets hot steam pass the milk, and a meter measures the temperature. What you want is called the wanted value (setpoint). The controller subtracts the measurement from it. If it measures 62, it is 10 degrees off. That difference is all it needs. It knows nothing about milk, only how far there is still to go."],
      bouwer: ["Het verschil heet de fout of afwijking. Kort verhitten bij 72 graden gedurende 15 seconden heet pasteuriseren. Te koude melk stuurt een aparte klep automatisch terug om nog een keer te gaan.", "The difference is called the error or deviation. Heating briefly at 72 degrees for 15 seconds is called pasteurising. A separate valve automatically sends milk that is too cold back to go round again."],
      maker: ["Als formule: e = setpoint − meting. De uitgang noem je u: hier hoe ver de klep open staat, van 0 tot 100 procent. Dezelfde drie getallen staan op elk bedieningsscherm, of het nu om druk, niveau of snelheid gaat. Wie ze kan lezen, kan elke regelaar volgen.", "As a formula: e = setpoint − measurement. The output is called u: here how far the valve is open, from 0 to 100 percent. The same three numbers are on every operator screen, whether it is about pressure, level or speed. Whoever can read them can follow any controller."]
    },
    {
      kop: ["Ver ernaast, hard bijsturen", "Far off, correct strongly"],
      tekst: ["De eenvoudigste regel is: hoe groter het verschil, hoe verder de klep open. Neem 5 procent per graad. Zit de melk er 10 graden naast, dan gaat de klep 50 procent open. Bij 2 graden is het nog maar 10 procent. Zo gaat het eerst snel en daarna steeds rustiger. Dat getal 5 mag je zelf kiezen, en daar zit de kunst. Kies je het te klein, dan duurt het eindeloos. Kies je het te groot, dan schiet hij er telkens overheen en blijft de temperatuur slingeren.", "The simplest rule is: the larger the difference, the further the valve opens. Take 5 percent per degree. If the milk is 10 degrees off, the valve opens 50 percent. At 2 degrees it is only 10 percent. So it goes quickly at first and then more and more gently. You may choose that number 5 yourself, and that is where the skill lies. Choose it too small, and it takes forever. Choose it too large, and it overshoots every time and the temperature keeps swinging."],
      bouwer: ["Dit is het P-deel van een PID-regelaar: P van proportioneel, dus evenredig. Het getal 5 heet de versterking. Een mengkraan onder de douche leer je net zo kennen: een te grote draai, en je springt van koud naar heet.", "This is the P part of a PID controller: P for proportional. The number 5 is called the gain. You get to know a mixer tap in the shower in the same way: turn it too far, and you jump from cold to hot."],
      maker: ["u = Kp × e, hier met Kp = 5 procent per graad. Vanaf 20 graden afwijking staat de klep helemaal open en kan hij niet verder: hij zit vol (verzadiging). Te veel versterking samen met vertraging in de leiding geeft trillen dat niet meer uitdooft.", "u = Kp × e, here with Kp = 5 percent per degree. From a deviation of 20 degrees the valve is fully open and can go no further: it is saturated. Too much gain together with delay in the pipe gives swinging that no longer dies out."]
    },
    {
      kop: ["Het laatste restje", "The last little bit"],
      tekst: ["Er klopt nog iets niet. Om de melk op 72 graden te houden, moet de klep altijd een beetje open blijven, bijvoorbeeld 20 procent. Maar bij een verschil van nul geeft de regel: klep dicht. Dus zakt de temperatuur, tot de klep weer op 20 procent staat. Met 5 procent per graad is dat bij 4 graden te koud. Hij blijft hangen op 68! De oplossing: tel het verschil elke seconde op. Zolang er iets overblijft, groeit die optelsom en gaat de klep verder open, tot het verschil echt nul is.", "Something is still not right. To keep the milk at 72 degrees, the valve always has to stay open a little, for example 20 percent. But at a difference of zero the rule says: valve closed. So the temperature drops, until the valve is at 20 percent again. With 5 percent per degree that is when it is 4 degrees too cold. It gets stuck at 68! The solution: add up the difference every second. As long as something remains, that sum grows and the valve opens further, until the difference really is zero."],
      bouwer: ["Dit is het I-deel: I van integreren, optellen over de tijd. Het onthoudt hoeveel er blijvend nodig is. Als de melk kouder binnenkomt dan gisteren, past het zich vanzelf aan, zonder dat iemand aan een knop draait.", "This is the I part: I for integrating, adding up over time. It remembers how much is needed permanently. If the milk comes in colder than yesterday, it adapts by itself, without anyone turning a knob."],
      maker: ["De blijvende afwijking is 20 ÷ 5 = 4 graden. Het I-deel heeft een valkuil: staat de klep al helemaal open, dan blijft de som groeien en schiet hij straks ver door. Daarom stopt een goede regelaar met optellen zodra de klep vol zit (anti-windup).", "The steady error is 20 ÷ 5 = 4 degrees. The I part has a pitfall: if the valve is already fully open, the sum keeps growing and it will overshoot a long way later. That is why a good controller stops adding up as soon as the valve is saturated (anti-windup)."]
    },
    {
      kop: ["Op tijd afremmen", "Slowing down in time"],
      tekst: ["Als je naar een stoplicht rijdt, rem je niet pas op de streep. Je ziet hoe snel hij dichterbij komt en haalt op tijd je voet van het gas. Een regelaar kan dat ook. Hij vergelijkt het verschil van nu met dat van net. Loopt het snel terug, dan doet hij de klep alvast wat dicht, ook al is hij er nog niet. Zo komt hij aan zonder door te schieten. Er is een nadeel: een meter die een beetje trilt, lijkt steeds snel te veranderen. Dan gaat de klep voor niets zenuwachtig heen en weer.", "When you drive towards a traffic light, you do not wait to brake until the line. You see how fast it is coming closer and lift your foot in time. A controller can do that too. It compares the difference now with that of a moment ago. If it shrinks quickly, it already closes the valve a little, even though it is not there yet. So it arrives without overshooting. There is a drawback: a meter that jitters a little always seems to change quickly. Then the valve nervously goes to and fro for nothing."],
      bouwer: ["Dit is het D-deel. Samen heten ze PID: P kijkt naar nu, I naar wat er al te lang blijft, en D naar waar het heen gaat. Voor stroming en druk laten veel fabrieken de D weg, omdat die metingen te veel trillen.", "This is the D part. Together they are called PID: P looks at now, I at what has remained too long, and D at where it is heading. For flow and pressure many factories leave out the D, because those measurements jitter too much."],
      maker: ["u = Kp·e + Ki·∫e dt + Kd·de/dt. Een PLC rekent het uit met vaste stapjes: de som wordt optellen, de helling wordt (e nu − e vorige) ÷ Δt. Meet je elke 0,1 seconde, dan maakt een trilling van 0,1 graad al een helling van 1 graad per seconde.", "u = Kp·e + Ki·∫e dt + Kd·de/dt. A PLC works it out in fixed steps: the integral becomes adding up, the slope becomes (e now − e previous) ÷ Δt. If you measure every 0.1 seconds, a jitter of 0.1 degrees already makes a slope of 1 degree per second."]
    },
    {
      kop: ["De juiste knoppen vinden", "Finding the right settings"],
      tekst: ["Drie regels samen, dus ook drie knoppen: hoe fel, hoe snel optellen en hoeveel vooruitkijken. Er is geen stand die overal goed is. Een grote ketel reageert traag, een dunne leiding meteen. Een monteur verandert daarom de wens een klein stukje, van 70 naar 72, en kijkt naar de lijn op het scherm. Kruipt hij, dan mag het feller. Slingert hij, dan moet het rustiger. Ook de plek van de meter telt. Zit die tien meter verderop, dan stuurt de regelaar bij op oud nieuws.", "Three rules together, so three settings too: how hard, how fast to add up and how much to look ahead. There is no setting that is right everywhere. A large boiler responds slowly, a thin pipe at once. So a technician changes the target a little, from 70 to 72, and watches the line on the screen. If it creeps, it may be stronger. If it swings, it has to be gentler. The position of the meter counts too. If it is ten metres further on, the controller corrects on old news."],
      bouwer: ["Dit heet afstellen of tunen. De tijd tussen bijsturen en iets zien heet de dode tijd. Lopen melk en meter 5 seconden uit elkaar, dan helpt geen enkele knop zo goed als de meter dichterbij zetten.", "This is called tuning. The time between correcting and seeing something is called the dead time. If milk and meter are 5 seconds apart, no setting helps as well as moving the meter closer."],
      maker: ["Een bekend recept komt van Ziegler en Nichols (1942): zet I en D uit, draai Kp op tot het net blijft slingeren, en meet die Ku en de slingertijd Tu. Voor PI kies je Kp = 0,45 × Ku en de integratietijd Tu ÷ 1,2. Daarna stel je het met de hand rustiger.", "A well-known recipe is from Ziegler and Nichols (1942): switch off I and D, turn up Kp until it just keeps swinging, and measure that Ku and the swing time Tu. For PI you choose Kp = 0.45 × Ku and an integral time of Tu ÷ 1.2. Then you make it gentler by hand."]
    }
  ],
  proef: {
    w: "app-bijregelen-tot-het-klopt-p",
    kop: ["Proefje: wat zie je gebeuren?", "Try it: what do you see happening?"],
    tekst: ["Een monteur kijkt naar de temperatuur op het scherm. Moet de regelaar feller of rustiger?", "A technician watches the temperature on the screen. Should the controller be stronger or gentler?"],
    opdracht: ["Sorteer wat je ziet.", "Sort what you see."]
  },
  vragen: [
    {
      q: ["Een regelaar geeft 5 procent klep per graad. Hij meet 66 en wil 72. Hoe ver gaat de klep open?", "A controller gives 5 percent valve per degree. It measures 66 and wants 72. How far does the valve open?"],
      opts: [
        ["30 procent", "30 percent"],
        ["5 procent", "5 percent"],
        ["11 procent", "11 percent"],
        ["72 procent", "72 percent"]
      ],
      a: 0,
      why: ["Het verschil is 6 graden, en 6 × 5 = 30.", "The difference is 6 degrees, and 6 × 5 = 30."]
    },
    {
      q: ["De temperatuur blijft steeds 4 graden te laag hangen. Wat ontbreekt er?", "The temperature keeps getting stuck 4 degrees too low. What is missing?"],
      opts: [
        ["Het verschil optellen over de tijd", "Adding up the difference over time"],
        ["Een meter die in een andere ruimte hangt", "A meter that hangs in another room"],
        ["Een kleinere klep", "A smaller valve"],
        ["Sneller afremmen bij het doel", "Slowing down faster near the target"]
      ],
      a: 0,
      why: ["Het optellen maakt de klep verder open zolang er iets overblijft.", "Adding up opens the valve further as long as something remains."]
    },
    {
      q: ["De lijn op het scherm blijft slingeren. Wat is een goede eerste stap?", "The line on the screen keeps swinging. What is a good first step?"],
      opts: [
        ["Minder fel bijsturen", "Correct less strongly"],
        ["Het doel hoger zetten", "Set the target higher"],
        ["De meter verder weg hangen", "Move the meter further away"],
        ["Veel feller bijsturen", "Correct much more strongly"]
      ],
      a: 0,
      why: ["Te fel bijsturen schiet telkens over het doel heen.", "Correcting too hard overshoots the target every time."]
    },
    {
      q: ["Waarom is een meter tien meter verderop in de leiding lastig?", "Why is a meter ten metres further along the pipe awkward?"],
      opts: [
        ["De regelaar reageert dan op oud nieuws", "The controller then responds to old news"],
        ["De melk wordt onderweg steeds heter", "The milk gets hotter and hotter on the way"],
        ["De meter kan dan geen getallen meer sturen", "The meter can then no longer send numbers"],
        ["Het doel verandert dan vanzelf", "The target then changes by itself"]
      ],
      a: 0,
      why: ["Wat hij meet, gebeurde al een tijdje eerder.", "What it measures happened a while earlier."]
    }
  ],
  kern: [
    ["Een regelaar stuurt op het verschil tussen wens en meting.", "A controller acts on the difference between wish and measurement."],
    ["Optellen over de tijd haalt het laatste restje weg.", "Adding up over time removes the last little bit."],
    ["Te fel bijsturen of te laat meten geeft slingeren.", "Correcting too hard or measuring too late makes it swing."]
  ]
});
