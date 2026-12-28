import { les } from '../../les.ts';

export default les({
  slug: "idee-wat-een-computer-nooit-kan",
  titel: ["Wat een computer nooit kan uitrekenen", "What a computer can never work out"],
  doel: ["Ontdek dat er vragen zijn die geen enkele computer ooit kan beantwoorden, hoe snel hij ook wordt.", "Discover that there are questions no computer can ever answer, however fast it gets."],
  leer: ["Geen enkel programma kan voor elk programma voorspellen of het ooit stopt; dat bewees Alan Turing in 1936.", "No program can predict for every program whether it will ever stop; Alan Turing proved that in 1936."],
  kaarten: [
    {
      kop: ["Stopt het ooit?", "Will it ever stop?"],
      tekst: ["Sommige programma’s stoppen na een tel, andere lopen voor altijd door, soms per ongeluk. Zou het niet handig zijn als een programma vooraf kon zeggen: dit programma stopt, of: dit loopt eeuwig door? Dat heet het stopprobleem (halting problem). Gewoon proberen helpt maar half: stopt hij na een uur, dan weet je het. Maar loopt hij na een uur nog, dan kan het zijn dat hij over een minuut klaar is, of nooit.", "Some programs stop after a moment, others run forever, sometimes by accident. Would it not be handy if a program could say beforehand: this program stops, or: this one runs forever? That is called the halting problem. Simply trying only half helps: if it stops after an hour, you know. But if it is still running after an hour, it may be done in a minute, or never."],
      bouwer: ["Het stopprobleem vraagt: kan een programma voor elk programma met elke invoer beslissen of het stopt? Het antwoord is nee.", "The halting problem asks: can a program decide for every program with every input whether it stops? The answer is no."],
      maker: ["Een vraag waarvoor geen algoritme bestaat dat altijd stopt met het juiste ja of nee, heet onbeslisbaar. Het stopprobleem is het eerste bewezen voorbeeld, door Turing in 1936.", "A question for which no algorithm exists that always stops with the right yes or no is called undecidable. The halting problem is the first proven example, by Turing in 1936."]
    },
    {
      kop: ["Bij eenvoudige programma’s lukt het", "For simple programs it works"],
      tekst: ["Tel je van 1 tot 10, dan zie je meteen dat het stopt. Tel je in stappen van 2 en wacht je op precies 10, dan zie je dat je 10 overslaat. Maar bij ingewikkelde programma’s weet zelfs niemand of ze stoppen. Over “even delen door 2, oneven keer 3 plus 1” denken wiskundigen al tachtig jaar na. Een regel die soms werkt is er dus wel, een die altijd werkt niet.", "If you count from 1 to 10, you see at once that it stops. If you count in steps of 2 and wait for exactly 10, you see you skip 10. But for complicated programs nobody even knows whether they stop. Mathematicians have thought about “even divide by 2, odd times 3 plus 1” for eighty years. So there is a rule that sometimes works, but not one that always works."],
      bouwer: ["Voor specifieke programma’s kun je het vaak wel bewijzen. Het vermoeden van Collatz (3n + 1) is een beroemd geval waarvan niemand het weet.", "For specific programs you can often prove it. The Collatz conjecture (3n + 1) is a famous case nobody knows."],
      maker: ["Collatz is gecontroleerd voor alle startgetallen tot ruim 2⁶⁸ en stopt daar steeds bij 1, maar een bewijs voor alle getallen ontbreekt. Het laat zien dat zelfs drie regels genoeg zijn voor een onopgeloste vraag.", "Collatz has been checked for all starting numbers up to over 2⁶⁸ and always reaches 1 there, but a proof for all numbers is missing. It shows that even three rules are enough for an unsolved question."]
    },
    {
      kop: ["Het bewijs van Turing", "Turing’s proof"],
      tekst: ["Turing stelde zich voor dat zo’n voorspeller bestaat. Dan maak je een dwars programma dat de voorspeller over zichzelf vraagt en dan het tegenovergestelde doet: zegt de voorspeller “stopt”, dan loopt hij eeuwig door, en andersom. De voorspeller heeft dus altijd ongelijk. Zo’n voorspeller kan daarom niet bestaan. Het lijkt op de zin: deze zin is niet waar.", "Turing imagined that such a predictor exists. Then you make a contrary program that asks the predictor about itself and then does the opposite: if the predictor says “stops”, it runs forever, and the other way round. So the predictor is always wrong. That is why such a predictor cannot exist. It is like the sentence: this sentence is not true."],
      bouwer: ["Dit is een bewijs uit het ongerijmde: je neemt aan dat de voorspeller bestaat en laat zien dat dat tot een tegenspraak leidt.", "This is a proof by contradiction: you assume the predictor exists and show that this leads to a contradiction."],
      maker: ["Stel H(P, x) beslist of P stopt op x. Definieer D(P): als H(P, P) “stopt” zegt, loop eeuwig; anders stop. Dan stopt D(D) dan en slechts dan als D(D) niet stopt. Dit is diagonalisatie, hetzelfde trucje als bij Cantor.", "Suppose H(P, x) decides whether P halts on x. Define D(P): if H(P, P) says “halts”, loop forever; otherwise halt. Then D(D) halts if and only if D(D) does not halt. This is diagonalisation, the same trick as Cantor’s."]
    },
    {
      kop: ["Wat het betekent", "What it means"],
      tekst: ["Er is een grens aan wat uit te rekenen is, en die grens zit niet in de snelheid van de chip maar in de logica zelf. Daarom kan geen virusscanner elk kwaadaardig programma herkennen en kan geen testprogramma elke fout vinden. Je kunt het wel vaak goed genoeg doen, maar nooit altijd zeker. Dat klinkt somber, maar er blijft genoeg over: bijna alles wat je dagelijks gebruikt, valt ruim binnen die grens.", "There is a limit to what can be worked out, and that limit is not in the speed of the chip but in logic itself. That is why no virus scanner can recognise every harmful program and no test program can find every bug. You can often do it well enough, but never always for certain. That sounds gloomy, but enough remains: almost everything you use daily falls well within that limit."],
      bouwer: ["Daarom werken virusscanners en testtools met benaderingen: ze geven soms vals alarm of missen iets. Zo’n grens heet onbeslisbaar. Je kunt kiezen welke fout je liever maakt: te vaak waarschuwen of soms zwijgen. Allebei nul lukt niet voor elk programma.", "That is why virus scanners and test tools work with approximations: they sometimes give false alarms or miss something. Such a limit is called undecidable. You can choose which mistake you prefer: warning too often or staying silent sometimes. You cannot get both to zero for every program."],
      maker: ["De stelling van Rice zegt: elke niet-triviale eigenschap van wat een programma doet, is onbeslisbaar. Statische analyse kiest daarom bewust tussen niets missen (met vals alarm) en geen vals alarm (met missers).", "Rice’s theorem says: every non-trivial property of what a program does is undecidable. Static analysis therefore deliberately chooses between missing nothing (with false alarms) and no false alarms (with misses)."]
    },
    {
      kop: ["Een voorbeeld: 3 keer plus 1", "An example: 3 times plus 1"],
      tekst: ["Begin bij 6. Even, dus delen door 2: 3. Oneven, dus 3 × 3 + 1 = 10. Dan 5, 16, 8, 4, 2, 1. Na acht stappen ben je bij 1. Begin je bij 27, dan duurt het 111 stappen en kom je onderweg boven de 9000. Toch eindigt het ook dan bij 1. Of dat voor elk getal zo is, weet niemand. Computers hebben het nagekeken voor meer getallen dan je ooit kunt opschrijven, en steeds kwam er 1 uit. Toch is dat geen bewijs: het volgende getal kan anders zijn.", "Start at 6. Even, so divide by 2: 3. Odd, so 3 × 3 + 1 = 10. Then 5, 16, 8, 4, 2, 1. After eight steps you reach 1. Start at 27 and it takes 111 steps and goes above 9,000 on the way. Yet even then it ends at 1. Whether that is true for every number, nobody knows. Computers have checked it for more numbers than you could ever write down, and it always came out at 1. Yet that is no proof: the next number may be different."],
      bouwer: ["Computers hebben het voor alle getallen tot ver boven een miljoen miljoen nagerekend. Maar uitproberen is geen bewijs: het volgende getal kan altijd anders zijn.", "Computers have checked it for all numbers up to far beyond a million million. But trying is not proof: the next number could always be different."],
      maker: ["Dit heet het vermoeden van Collatz (1937). Het stopprobleem zegt niet dat dit vermoeden onbeslisbaar is, wel dat er geen algemeen programma kan bestaan dat zulke vragen voor elk programma beantwoordt.", "This is called the Collatz conjecture (1937). The halting problem does not say this conjecture is undecidable, but that no general program can exist that answers such questions for every program."]
    },
    {
      kop: ["Een wekker als vangnet", "An alarm clock as a safety net"],
      tekst: ["Omdat geen programma vooraf kan zien of een ander programma vastloopt, kiezen makers een eenvoudige oplossing: een wekker. Het programma moet de wekker steeds op tijd terugzetten. Loopt het vast, dan gaat de wekker af en start het apparaat opnieuw op. Je wasmachine, je router en ruimtesondes hebben zo’n wekker. Je voorspelt het vastlopen dus niet, je merkt het en herstelt het.", "Because no program can see in advance whether another program will hang, makers choose a simple solution: an alarm clock. The program must keep resetting the alarm in time. If it hangs, the alarm goes off and the device restarts. Your washing machine, your router and space probes have such an alarm. So you do not predict the hang, you notice it and recover."],
      bouwer: ["Zo’n wekker heet een waakhond (watchdog). Het is een teller in de chip die gewoon doortelt. Het programma zet hem op vaste momenten terug naar nul. Komt hij toch aan het eind, dan zet hij de chip terug op begin. Hetzelfde idee zie je als een website na een paar seconden zegt dat het te lang duurt: na een vaste tijd geeft de computer het op.", "Such an alarm is called a watchdog. It is a counter in the chip that just keeps counting. The program resets it to zero at fixed moments. If it still reaches the end, it resets the chip to the start. You see the same idea when a website says after a few seconds that it is taking too long: after a fixed time the computer gives up."],
      maker: ["Statische analyse benadert daarom: ze waarschuwt soms ten onrechte of mist iets. In de praktijk vangen een watchdog-timer, een time-out of een maximaal aantal stappen het vastlopen op; dat beslist niets, maar begrenst de schade.", "Static analysis therefore approximates: it sometimes warns wrongly or misses something. In practice a watchdog timer, a timeout or a maximum number of steps catches the hang; that decides nothing, but it limits the damage."]
    }
  ],
  proef: {
    w: "stopt",
    kop: ["Proefje: stopt dit stappenplan?", "Try it: does this plan stop?"],
    tekst: ["Lees elk stappenplan en beslis of het ooit stopt.", "Read each plan and decide whether it ever stops."],
    opdracht: ["Beoordeel alle vijf de stappenplannen goed.", "Judge all five plans correctly."]
  },
  vragen: [
    {
      q: ["Wat bewees Alan Turing over het stopprobleem?", "What did Alan Turing prove about the halting problem?"],
      opts: [
        ["Geen programma kan voor elk programma voorspellen of het stopt", "No program can predict for every program whether it stops"],
        ["Elk programma stopt uiteindelijk, als je maar lang genoeg wacht", "Every program stops in the end, if you just wait long enough"],
        ["Snellere computers lossen het op, het kost alleen tijd", "Faster computers solve it, it just takes time"],
        ["Alleen korte programma’s stoppen, lange gaan altijd door", "Only short programs stop, long ones always keep going"]
      ],
      a: 0,
      why: ["Een dwars programma maakt elke voorspeller ongelijk.", "A contrary program proves every predictor wrong."]
    },
    {
      q: ["Begin bij 1, tel steeds 2 op, stop als het getal 10 is. Wat gebeurt er?", "Start at 1, keep adding 2, stop when the number is 10. What happens?"],
      opts: [
        ["Het stopt nooit, want je slaat 10 over", "It never stops, because you skip 10"],
        ["Het stopt na vijf stappen, bij 10", "It stops after five steps, at 10"],
        ["Het stopt bij 11, want dat is meer dan 10", "It stops at 11, because that is more than 10"],
        ["Het stopt meteen, want 1 is al oneven", "It stops straight away, because 1 is odd"]
      ],
      a: 0,
      why: ["1, 3, 5, 7, 9, 11: het getal is nooit precies 10.", "1, 3, 5, 7, 9, 11: the number is never exactly 10."]
    },
    {
      q: ["Waarom kan geen virusscanner elk kwaadaardig programma herkennen?", "Why can no virus scanner recognise every harmful program?"],
      opts: [
        ["Voorspellen wat elk programma doet, is onmogelijk", "Predicting what every program does is impossible"],
        ["Virusscanners zijn te traag om alles te bekijken", "Virus scanners are too slow to check everything"],
        ["Kwaadaardige programma’s zijn onzichtbaar voor de computer", "Harmful programs are invisible to the computer"],
        ["Dat mag niet van de wet, want een scanner mag niet alles lezen", "The law does not allow it, as a scanner may not read everything"]
      ],
      a: 0,
      why: ["Het is dezelfde grens als bij het stopprobleem.", "It is the same limit as in the halting problem."]
    }
  ],
  kern: [
    ["Geen programma kan voor elk programma voorspellen of het ooit stopt.", "No program can predict for every program whether it ever stops."],
    ["Turing bewees dat met een dwars programma dat het tegenovergestelde doet.", "Turing proved it with a contrary program that does the opposite."],
    ["Daarom vindt geen virusscanner of testprogramma altijd alles.", "That is why no virus scanner or test program always finds everything."]
  ]
});
