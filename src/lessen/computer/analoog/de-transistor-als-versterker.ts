import { les } from '../../les';

export default les({
  slug: "vak-de-transistor-als-versterker",
  titel: ["De transistor als versterker", "The transistor as an amplifier"],
  doel: ["Ontdek hoe een transistor niet alleen aan en uit kan, maar een zwak signaal ook groter maakt.", "Discover how a transistor can not only switch on and off, but also make a weak signal bigger."],
  leer: ["Tussen helemaal dicht en helemaal open zit een gebied waarin de transistor als een kraan meebeweegt: een kleine stroom in de basis geeft een stroom die honderd keer zo groot is. Zo maak je van het zwakke signaal van een microfoon een sterk signaal.", "Between fully closed and fully open there is a region where the transistor moves along like a tap: a small current into the base gives a current a hundred times as big. That way you turn the weak signal of a microphone into a strong one."],
  kaarten: [
    {
      kop: ["Meer dan aan en uit", "More than on and off"],
      tekst: ["In de lessen over poorten was een transistor een schakelaar: dicht of open. Maar daartussen zit een gebied waarin hij half open staat. Geef je de basis een beetje meer stroom, dan laat hij een beetje meer door. Hij volgt het signaal, alleen veel groter. Vergelijk het met een kraan: een schakelaar kent alleen open en dicht, maar een kraan kun je ook op een straaltje zetten. Het grote vermogen komt uit de voeding, niet uit het kleine signaal.", "In the lessons about gates a transistor was a switch: closed or open. But in between there is a region where it is half open. Give the base a little more current, and it lets a little more through. It follows the signal, only much bigger. Compare it with a tap: a switch only knows open and closed, but a tap you can also set to a trickle. The large power comes from the supply, not from the small signal."],
      bouwer: ["Het gebied tussen dicht (sper) en helemaal open (verzadiging) heet het lineaire gebied. Daar is de collectorstroom een vast aantal keer de basisstroom. Dat aantal heet de stroomversterking.", "The region between closed (cut-off) and fully open (saturation) is called the linear region. There the collector current is a fixed number of times the base current. That number is called the current gain."],
      maker: ["De stroomversterking β is voor een BC547 zo’n 110 tot 800, afhankelijk van de uitvoering en de temperatuur. Omdat β zo wisselt, ontwerp je een versterker zo dat de uitkomst niet van β afhangt, maar van stroomremmen.", "The current gain β for a BC547 is about 110 to 800, depending on the version and the temperature. Because β varies so much, you design an amplifier so that the result does not depend on β, but on resistors."]
    },
    {
      kop: ["Een kleine stroom stuurt een grote", "A small current steers a big one"],
      tekst: ["Stel dat de versterking 100 is. Loopt er 10 microampère in de basis, dan loopt er 1 milliampère door de collector. Gaat de basisstroom een beetje op en neer met je stem, dan gaat de collectorstroom honderd keer zo hard op en neer. Dat getal heet de stroomversterking. Vertrouw er niet te veel op: twee transistors met hetzelfde typenummer kunnen 100 en 300 hebben, dus een goede schakeling werkt met allebei.", "Suppose the gain is 100. If 10 microamps flows into the base, 1 milliamp flows through the collector. If the base current goes up and down a little with your voice, the collector current goes up and down a hundred times as much. That number is called the current gain. Do not trust it too much: two transistors with the same type number can have 100 and 300, so a good circuit works with both."],
      bouwer: ["De energie voor dat grotere signaal komt niet uit de microfoon, maar uit de voeding. De transistor maakt geen energie; hij doseert de stroom uit de voeding op het ritme van het kleine signaal.", "The energy for that bigger signal does not come from the microphone, but from the supply. The transistor makes no energy; it doses the current from the supply to the rhythm of the small signal."],
      maker: ["I_C = β · I_B, zolang U_CE groter blijft dan zo’n 0,2 V. Wordt de collectorstroom zo groot dat de stroomrem in de collector alle spanning opeet, dan zit de transistor vast in verzadiging en volgt hij niet meer: het signaal wordt afgekapt.", "I_C = β · I_B, as long as U_CE stays above about 0.2 V. If the collector current gets so big that the collector resistor eats all the voltage, the transistor is stuck in saturation and no longer follows: the signal is clipped."]
    },
    {
      kop: ["Een goed beginpunt", "A good starting point"],
      tekst: ["Een geluid gaat op en neer, maar een transistor kan alleen stroom één kant op doorlaten. Daarom zet je hem eerst half open, ook als er geen geluid is. Het geluid duwt hem dan een beetje verder open of dicht, rond dat midden. Zet je hem te ver open of te ver dicht, dan worden de toppen van het geluid eraf geknipt, en klinkt het scherp en vervormd. Gitaristen doen dat soms juist met opzet.", "A sound goes up and down, but a transistor can only let current through one way. That is why you first set it half open, even when there is no sound. The sound then pushes it a little further open or closed, around that middle. If you set it too far open or too far closed, the peaks of the sound are cut off, and it sounds harsh and distorted. Guitarists sometimes do exactly that on purpose."],
      bouwer: ["Dat vaste beginpunt heet het instelpunt. Twee stroomremmen op de basis maken een spanningsdeler die de transistor half opendoet. Een condensator laat het geluid erbij, maar houdt de vaste spanning van de microfoon tegen.", "That fixed starting point is called the bias point. Two resistors on the base make a voltage divider that sets the transistor half open. A capacitor lets the sound in, but blocks the fixed voltage of the microphone."],
      maker: ["Kies het instelpunt zo dat U_CE ongeveer de helft van de voeding is: dan kan het signaal evenveel omhoog als omlaag. Een stroomrem in de emitter (R_E) maakt het instelpunt stabiel: wordt de transistor warmer en gaat hij meer geleiden, dan stijgt de emitterspanning en remt hij zichzelf af.", "Choose the bias point so that U_CE is about half the supply: then the signal can go up as much as down. A resistor in the emitter (R_E) makes the bias point stable: if the transistor gets warmer and conducts more, the emitter voltage rises and it slows itself down."]
    },
    {
      kop: ["Hoeveel groter wordt het?", "How much bigger does it get?"],
      tekst: ["De spanningsversterking van zo’n schakeling hangt vooral af van twee stroomremmen: die in de collector en die in de emitter. Is de ene tien keer zo groot als de andere, dan wordt het signaal ongeveer tien keer zo groot, en op zijn kop. Op zijn kop betekent: gaat het erin omhoog, dan komt het er omlaag uit. Dat hoor je niet. Het mooie is dat de transistor zelf bijna niet meetelt, en een warme of koude dag dus ook niet.", "The voltage gain of such a circuit depends mainly on two resistors: the one in the collector and the one in the emitter. If one is ten times as big as the other, the signal gets about ten times as big, and upside down. Upside down means: if it goes up at the input, it comes out going down. You cannot hear that. The nice thing is that the transistor itself hardly counts, and so neither does a warm or cold day."],
      heel: ['bouwer'], bouwer: ["Op zijn kop, omdat meer stroom door de collectorrem meer spanningsval geeft, dus een lagere spanning op de collector. Deze schakeling heet de gemeenschappelijke-emitterversterker, de bekendste met één transistor.", "Upside down, because more current through the collector resistor gives more voltage drop, so a lower voltage on the collector. This circuit is called the common-emitter amplifier, the best known with one transistor."],
      maker: ["A_u ≈ −R_C / R_E. Met R_C = 4,7 kΩ en R_E = 470 Ω is dat −10. Zonder R_E is de versterking veel groter (−R_C / r_e, met r_e ≈ 25 mV / I_C), maar ook veel minder voorspelbaar en vervormender. Ruil versterking in voor nauwkeurigheid: dat is het hele idee achter terugkoppeling.", "A_u ≈ −R_C / R_E. With R_C = 4.7 kΩ and R_E = 470 Ω that is −10. Without R_E the gain is much bigger (−R_C / r_e, with r_e ≈ 25 mV / I_C), but also much less predictable and more distorting. Trading gain for accuracy: that is the whole idea behind feedback."]
    },
    {
      kop: ["Waar je hem tegenkomt", "Where you meet it"],
      tekst: ["Elke radio en telefoon heeft versterkers. Vroeger deed een radiobuis dit werk; de transistor maakte apparaten klein en zuinig. In een chip zitten nu duizenden van zulke versterkers, bijvoorbeeld om de zwakke signalen van een antenne op te pakken. Vaak staan er een paar achter elkaar: elke stap maakt het tien keer zo groot, en na drie stappen is een fluistering luid genoeg voor een luidspreker.", "Every radio and phone has amplifiers. In the past a radio valve did this job; the transistor made devices small and economical. A chip now contains thousands of such amplifiers, for example to pick up the weak signals of an antenna. Often there are a few in a row: each stage makes it ten times as big, and after three stages a whisper is loud enough for a loudspeaker."],
      bouwer: ["Een versterker voor een luidspreker bestaat uit trappen: eerst een die de spanning vergroot, dan een die veel stroom kan leveren. De laatste trap gebruikt vaak twee transistors die om de beurt de plus en de min van de golf doen.", "An amplifier for a speaker consists of stages: first one that makes the voltage bigger, then one that can deliver a lot of current. The last stage often uses two transistors that take turns doing the plus and the minus of the wave."],
      maker: ["Die eindtrap heet push-pull (klasse AB). Moderne versterkers in telefoons en luidsprekers werken vaak in klasse D: ze schakelen snel aan en uit (PWM) en filteren dat glad. Dat haalt meer dan 90 procent rendement, tegen zo’n 50 tot 70 procent voor klasse AB.", "That output stage is called push-pull (class AB). Modern amplifiers in phones and speakers often work in class D: they switch on and off fast (PWM) and smooth it with a filter. That reaches more than 90 percent efficiency, against about 50 to 70 percent for class AB."]
    },
    {
      kop: ["Waarom versterkers warm worden", "Why amplifiers get warm"],
      tekst: ["De versterker die je zag, laat altijd een flinke stroom lopen, ook als het stil is. Die stroom wordt warmte. Voor een koptelefoon is dat niet erg. Voor grote luidsprekers wel. Daarom gebruiken die versterkers twee transistors: de ene duwt als het geluid omhoog gaat, de andere trekt als het omlaag gaat. Als het stil is, doen ze allebei bijna niets.", "The amplifier you saw always lets a decent current flow, even when it is quiet. That current becomes heat. For headphones that does not matter. For big speakers it does. That is why those amplifiers use two transistors: one pushes when the sound goes up, the other pulls when it goes down. When it is quiet, they both do almost nothing."],
      bouwer: ["Een versterker met één transistor en een vast beginpunt heet klasse A: er loopt altijd stroom, en hooguit een kwart tot de helft van de energie komt bij de luidspreker. Een balansversterker (klasse AB) zet een NPN- en een PNP-transistor tegenover elkaar. Elk neemt een halve golf. Zo haalt hij rond 70 procent.", "An amplifier with one transistor and a fixed operating point is called class A: current always flows, and at most a quarter to half of the energy reaches the speaker. A push-pull amplifier (class AB) puts an NPN and a PNP transistor opposite each other. Each takes half a wave. That way it reaches around 70 percent."],
      maker: ["Klasse A met resistieve collectorbelasting haalt maximaal 25 procent, met transformatorkoppeling 50 procent. Klasse B haalt theoretisch π/4 ≈ 78,5 procent, maar geeft overnamevervorming rond nul; klasse AB voorkomt dat met een kleine ruststroom. Klasse D schakelt met PWM en haalt meer dan 90 procent, daarom zit die in telefoons en actieve speakers.", "Class A with a resistive collector load reaches at most 25 percent, with transformer coupling 50 percent. Class B theoretically reaches π/4 ≈ 78.5 percent, but gives crossover distortion around zero; class AB prevents that with a small quiescent current. Class D switches with PWM and reaches over 90 percent, which is why it is in phones and active speakers."]
    }
  ],
  proef: {
    w: "versterken",
    kop: ["Hoeveel stroom in de collector?", "How much current in the collector?"],
    tekst: ["De versterking is 100. Kies hoeveel milliampère er door de collector loopt.", "The gain is 100. Choose how many milliamps flow through the collector."],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Waar komt de energie van het versterkte signaal vandaan?", "Where does the energy of the amplified signal come from?"],
      opts: [
        ["Uit de voeding; de transistor doseert die", "From the supply; the transistor doses it"],
        ["Uit de microfoon, die harder gaat werken", "From the microphone, which starts working harder"],
        ["De transistor maakt zelf extra energie aan", "The transistor makes extra energy itself"],
        ["Uit de stroomremmen rond de transistor", "From the resistors around the transistor"]
      ],
      a: 0,
      why: ["Een transistor maakt geen energie, hij stuurt die.", "A transistor makes no energy, it steers it."]
    },
    {
      q: ["Waarom zet je de transistor eerst half open?", "Why do you first set the transistor half open?"],
      opts: [
        ["Zodat het signaal omhoog en omlaag kan bewegen", "So the signal can move both up and down around it"],
        ["Zodat hij minder snel slijt als er een hard geluid binnenkomt", "So it wears out less quickly when a loud sound comes in"],
        ["Omdat een dichte transistor geen spanning heeft", "Because a closed transistor has no voltage"],
        ["Om de microfoon alvast op te laden voordat je gaat praten", "To charge the microphone in advance before you start talking"]
      ],
      a: 0,
      why: ["Rond een goed instelpunt wordt niets afgekapt.", "Around a good bias point nothing gets clipped."]
    },
    {
      q: ["Met R_C = 4,7 kΩ en R_E = 470 Ω, ongeveer hoe groot is de spanningsversterking?", "With R_C = 4.7 kΩ and R_E = 470 Ω, about how big is the voltage gain?"],
      opts: [
        ["Ongeveer 10, en op zijn kop", "About 10, and upside down"],
        ["Ongeveer 100, met dezelfde kant op", "About 100, the same way up"],
        ["Ongeveer 0,1, dus kleiner", "About 0.1, so smaller"],
        ["Ongeveer 5170, de som van beide", "About 5170, the sum of both"]
      ],
      a: 0,
      why: ["−R_C / R_E = −4700 / 470 = −10.", "−R_C / R_E = −4700 / 470 = −10."]
    }
  ],
  kern: [
    ["Tussen dicht en helemaal open volgt een transistor het signaal, alleen veel groter.", "Between closed and fully open a transistor follows the signal, only much bigger."],
    ["De collectorstroom is ongeveer honderd keer de basisstroom.", "The collector current is about a hundred times the base current."],
    ["Een vaste rustspanning zorgt dat het signaal heen en terug kan zwaaien zonder te worden afgeknipt.", "A fixed resting voltage lets the signal swing up and down without being clipped."]
  ]
});
