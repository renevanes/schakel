import { les } from '../../les.ts';

export default les({
  slug: "pc-lopende-band",
  titel: ["De lopende band in de processor", "The assembly line in the processor"],
  doel: ["Ontdek hoe een processor aan vijf opdrachten tegelijk werkt, en wat er misgaat als hij verkeerd gokt.", "Discover how a processor works on five instructions at once, and what goes wrong when it guesses wrong."],
  leer: ["Een processor knipt elke opdracht in stapjes en heeft in elk stapje een andere opdracht. Eén opdracht wordt daar niet sneller van, maar er komt wel bij elke tik een klaar. Bij een splitsing in het programma gokt hij welke kant het op gaat, want wachten kost te veel tijd.", "A processor cuts each instruction into steps and has a different instruction in each step. That does not make one instruction faster, but one is finished at every tick. At a fork in the program it guesses which way it will go, because waiting costs too much time."],
  kaarten: [
    {
      kop: ["Broodjes voor honderd mensen", "Sandwiches for a hundred people"],
      tekst: ["Je maakt met drie mensen honderd broodjes. De een snijdt, de tweede belegt, de derde pakt in. Terwijl broodje één wordt ingepakt, ligt broodje drie al onder het mes. Elk broodje kost nog steeds drie stappen, maar er komt steeds één klaar. Een processor heeft ook zo’n lopende band. Het tempo wordt bepaald door de langzaamste stap. Doet het beleggen er twee keer zo lang over, dan staan de andere twee steeds te wachten.", "You make a hundred sandwiches with three people. One cuts, the second fills, the third wraps. While sandwich one is being wrapped, sandwich three is already under the knife. Each sandwich still takes three steps, but one is finished all the time. A processor has such an assembly line too. The pace is set by the slowest step. If the filling takes twice as long, the other two keep standing idle."],
      bouwer: ["Zo’n lopende band heet in een processor een pijplijn (pipeline). Twee dingen zijn verschillend: hoelang één opdracht onderweg is (latentie) en hoeveel er per seconde klaar zijn (doorvoer). De pijplijn verbetert alleen het tweede.", "In a processor such an assembly line is called a pipeline. Two things are different: how long one instruction is on its way (latency) and how many are finished per second (throughput). The pipeline only improves the second."],
      maker: ["Met k stappen en n opdrachten kost het k + (n − 1) tikken in plaats van k × n. Voor honderd opdrachten in vijf stappen is dat 104 tegen 500 tikken, dus 4,8 keer zo snel. Voor heel lange rijen nadert de winst k, zolang elke stap even lang duurt.", "With k steps and n instructions it takes k + (n − 1) ticks instead of k × n. For a hundred instructions in five steps that is 104 against 500 ticks, so 4.8 times as fast. For very long rows the gain approaches k, as long as each step takes equally long."]
    },
    {
      kop: ["Vijf stapjes per opdracht", "Five steps per instruction"],
      tekst: ["Een opdracht als ‘tel deze twee getallen op’ gaat in stapjes. De processor haalt de opdracht op, kijkt wat er staat, rekent, kijkt zo nodig in het geheugen, en schrijft het antwoord op. Elk stapje heeft zijn eigen hoekje op de chip. Terwijl de ene opdracht rekent, wordt de volgende dus al bekeken en de derde opgehaald. In een laptop zijn het geen vijf stapjes, maar vaak vijftien of meer, zodat elk stapje heel kort is.", "An instruction such as ‘add these two numbers’ goes in steps. The processor fetches the instruction, looks at what it says, calculates, looks in the memory if needed, and writes down the answer. Each step has its own corner on the chip. So while one instruction is calculating, the next is already being looked at and the third fetched. In a laptop it is not five steps, but often fifteen or more, so that each step is very short."],
      bouwer: ["Deze vijf heten ophalen (fetch), ontcijferen (decode), uitvoeren (execute), geheugen (memory) en wegschrijven (write back). Tussen de stapjes zitten rijtjes geheugenvakjes, die bij elke tik alles een plek doorgeven. Jouw eigen computer deed alleen halen en doen, na elkaar.", "These five are called fetch, decode, execute, memory and write back. Between the steps there are rows of memory cells, which pass everything on one place at every tick. Your own computer only did fetch and execute, one after the other."],
      maker: ["De langzaamste stap bepaalt de kloksnelheid. Duurt die 0,25 nanoseconde, dan kan de klok hooguit 1 ÷ 0,25 = 4 gigahertz halen. Kortere stapjes geven een snellere klok, en daarom hebben moderne kernen er 14 tot 20. Elk extra rijtje geheugenvakjes kost zelf ook tijd en stroom.", "The slowest step sets the clock speed. If it takes 0.25 nanoseconds, the clock can reach at most 1 ÷ 0.25 = 4 gigahertz. Shorter steps give a faster clock, and that is why modern cores have 14 to 20. Each extra row of memory cells costs time and power itself too."]
    },
    {
      kop: ["Wachten op een antwoord", "Waiting for an answer"],
      tekst: ["Soms heeft een opdracht het antwoord van de vorige nodig. Tel 3 en 4 op, en doe de uitkomst keer 2. De tweede kan niet beginnen voor de eerste klaar is. Dan valt er een gat op de band: een tik waarin niets gebeurt. Een slimme processor kijkt daarom vooruit in de rij en doet alvast een andere opdracht die nergens op wacht. Aan het eind zet hij de antwoorden weer in de goede volgorde, zodat jij er niets van merkt.", "Sometimes an instruction needs the answer of the previous one. Add 3 and 4, and double the result. The second cannot start before the first is finished. Then a gap appears on the line: a tick in which nothing happens. A clever processor therefore looks ahead in the row and already does another instruction that is not waiting for anything. At the end it puts the answers back in the right order, so that you notice nothing."],
      bouwer: ["De processor heeft daar trucs voor. Hij geeft het antwoord meteen door aan het rekenblok, zonder het eerst op te schrijven. Of hij schuift een andere opdracht naar voren die nergens op hoeft te wachten. Aan het eind klopt alles weer.", "The processor has tricks for that. It passes the answer straight on to the arithmetic unit, without writing it down first. Or it moves another instruction forward that does not have to wait for anything. At the end everything is right again."],
      maker: ["Meteen doorgeven heet forwarding. Uitvoeren in een andere volgorde heet out-of-order execution: een grote kern houdt daarvoor honderden opdrachten tegelijk in de gaten. Ze worden wel in de oude volgorde afgerond (retire), zodat een fout onderweg geen rommel achterlaat.", "Passing on directly is called forwarding. Running in a different order is called out-of-order execution: a big core keeps an eye on hundreds of instructions at once for that. They are still finished in the old order (retire), so that an error along the way leaves no mess."]
    },
    {
      kop: ["Gokken bij een splitsing", "Guessing at a fork"],
      tekst: ["In een programma staat vaak: ‘als dit zo is, ga dan daarheen’. Pas aan het eind van de band weet de processor of het zo is. Wachten duurt te lang. Dus gokt hij, en gaat alvast door. Meestal gokt hij goed, want programma’s herhalen zich. Gokt hij verkeerd, dan gooit hij het halve werk weg en begint opnieuw. Dat kost een tik of vijftien, maar omdat het maar zelden gebeurt, wint hij er toch veel mee.", "A program often says: ‘if this is so, go there’. Only at the end of the line does the processor know whether it is so. Waiting takes too long. So it guesses, and carries on already. It usually guesses right, because programs repeat themselves. If it guesses wrong, it throws away the half-done work and starts again. That costs fifteen ticks or so, but because it rarely happens, it still gains a lot."],
      bouwer: ["Dit heet sprongvoorspelling (branch prediction). De processor onthoudt per splitsing wat er de vorige keren gebeurde. Een lus die duizend keer rondgaat, is 999 keer goed te raden. Gokt hij fout, dan gooit hij alles wat al op de band lag weg en begint opnieuw.", "This is called branch prediction. The processor remembers for each fork what happened the previous times. A loop that goes round a thousand times can be guessed right 999 times. If it guesses wrong, it throws away everything already on the line and starts again."],
      maker: ["Stel: 1 op de 5 opdrachten is een sprong, 95 procent wordt goed voorspeld en een misser kost 15 tikken. Dan kost gokken gemiddeld 0,2 × 0,05 × 15 = 0,15 tik per opdracht. In 2018 bleek dat zulk vooruitwerken sporen achterlaat in de cache: het lek Spectre.", "Suppose 1 in 5 instructions is a jump, 95 percent is predicted correctly and a miss costs 15 ticks. Then guessing costs on average 0.2 × 0.05 × 15 = 0.15 ticks per instruction. In 2018 it turned out that such working ahead leaves traces in the cache: the Spectre leak."]
    },
    {
      kop: ["Meer banden naast elkaar", "More lines side by side"],
      tekst: ["Eén band is mooi, vier banden naast elkaar is beter. Een moderne kern heeft meer rekenblokken en begint bij elke tik aan een paar opdrachten tegelijk. Daar hoef je als maker van een programma niets voor te doen. De kern zoekt zelf uit wat er samen kan. Wel is er een grens: na een stuk of zes banden is er zelden nog werk dat echt los van elkaar kan. Daarom kwamen er later meer kernen bij, in plaats van nog meer banden.", "One line is nice, four lines side by side is better. A modern core has several arithmetic units and starts on a few instructions at once at every tick. As the maker of a program you do not have to do anything for that. The core itself works out what can go together. There is a limit, though: after about six belts there is rarely more work that can really be done separately. That is why more cores were added later, instead of even more belts."],
      bouwer: ["Zo’n kern heet superscalair. Hoeveel opdrachten hij echt per tik haalt, hangt van het programma af. Rekenen met losse getallen gaat goed. Een lange ketting waarin elke som op de vorige wacht, houdt alle banden behalve één leeg.", "Such a core is called superscalar. How many instructions it really manages per tick depends on the program. Calculating with separate numbers goes well. A long chain in which every sum waits for the previous one keeps all lines but one empty."],
      maker: ["De maat is IPC, opdrachten per tik. Snelheid = IPC × kloksnelheid. Een kern met IPC 4 op 4 gigahertz doet er 16 miljard per seconde; een met IPC 2 op 5 gigahertz maar 10 miljard. Daarom zegt gigahertz alleen niets over welke processor sneller is.", "The measure is IPC, instructions per clock tick. Speed = IPC × clock speed. A core with IPC 4 at 4 gigahertz does 16 billion per second; one with IPC 2 at 5 gigahertz only 10 billion. That is why gigahertz alone says nothing about which processor is faster."]
    }
  ],
  proef: {
    w: "pc-lopende-band-p",
    kop: ["Proefje: vijf stapjes", "Try it: five steps"],
    tekst: ["De processor krijgt de opdracht: haal het getal op plek 9 en zet het in vakje A. Wat gebeurt er na elkaar?", "The processor gets the instruction: fetch the number at place 9 and put it in cell A. What happens one after the other?"],
    opdracht: ["Zet de vijf stapjes in de goede volgorde.", "Put the five steps in the right order."]
  },
  vragen: [
    {
      q: ["Wat wordt er beter door een lopende band in de processor?", "What does an assembly line in the processor improve?"],
      opts: [
        ["Er zijn meer opdrachten per seconde klaar", "More instructions are finished per second"],
        ["Eén opdracht is in minder stapjes klaar", "One instruction is finished in fewer steps"],
        ["De klok hoeft niet meer te tikken", "The clock no longer has to tick"],
        ["Er past meer in het werkgeheugen", "More fits in the memory"]
      ],
      a: 0,
      why: ["Elke opdracht doorloopt nog steeds alle stapjes. Er zijn er alleen meer tegelijk onderweg.", "Each instruction still goes through all the steps. There are just more on their way at once."]
    },
    {
      q: ["Een opdracht heeft 5 stapjes. Na hoeveel tikken zijn 6 opdrachten klaar op één volle band?", "An instruction has 5 steps. After how many ticks are 6 instructions finished on one full line?"],
      opts: [
        ["10", "10"],
        ["30", "30"],
        ["11", "11"],
        ["6", "6"]
      ],
      a: 0,
      why: ["De eerste is na 5 tikken klaar, en daarna komt er elke tik één bij: 5 + 5 = 10.", "The first is finished after 5 ticks, and then one more comes at every tick: 5 + 5 = 10."]
    },
    {
      q: ["Waarom gokt een processor bij een splitsing?", "Why does a processor guess at a fork?"],
      opts: [
        ["Wachten tot het zeker is, kost meer tijd", "Waiting until it is certain takes more time"],
        ["Hij kan geen als-dan-opdrachten uitvoeren", "It cannot run if-then instructions"],
        ["Dan slijten alle kernen even hard", "Then all cores wear out equally"],
        ["Gokken gaat bij hem nooit mis", "Its guesses never go wrong"]
      ],
      a: 0,
      why: ["Meestal klopt de gok. Alleen bij een misser moet hij het werk op de band weggooien.", "The guess is usually right. Only after a miss must it throw away the work on the line."]
    }
  ],
  kern: [
    ["Een processor werkt aan meer opdrachten tegelijk, elk in een ander stapje.", "A processor works on several instructions at once, each in a different step."],
    ["Moet een opdracht op een antwoord wachten, dan ontstaat er een gat.", "If an instruction has to wait for an answer, a gap appears."],
    ["Bij een splitsing gokt hij, en begint opnieuw als het fout was.", "At a fork it guesses, and starts again if it was wrong."]
  ],
  plek: "cpu"
});
