import { les } from '../../les.ts';

export default les({
  slug: "pc-twee-keer-zoveel",
  titel: ["Waarom twee keer zoveel niet twee keer zo snel is", "Why twice as many is not twice as fast"],
  doel: ["Ontdek waarom acht kernen je computer zelden acht keer zo snel maken, en hoe je vindt wat hem echt afremt.", "Discover why eight cores rarely make your computer eight times as fast, and how to find what really holds it back."],
  leer: ["Een deel van elk karwei moet na elkaar. Dat deel wordt niet korter door meer kernen, en bepaalt op den duur alles. Ook overleg kost tijd. Kijk daarom eerst wat de rem is, en maak dat sneller. En soms is de winst niet sneller klaar zijn, maar meer doen in dezelfde tijd.", "Part of every job must go one after the other. That part does not get shorter with more cores, and in the long run it decides everything. Consulting takes time too. So first look at what is holding things back, and speed that up. And sometimes the gain is not finishing sooner, but doing more in the same time."],
  kaarten: [
    {
      kop: ["Het stuk dat blijft", "The part that remains"],
      tekst: ["Je kookt voor een feest. Boodschappen doen duurt 10 minuten, groente snijden 90 minuten. Met negen helpers is het snijden in 10 minuten klaar. Samen dus 20 minuten in plaats van 100. Met negentig helpers duurt het nog steeds 11 minuten, want de boodschappen blijven. Hoeveel helpers je er ook bij haalt, sneller dan 10 minuten wordt het nooit. Wil je echt winnen, dan moet je iets aan de boodschappen doen, bijvoorbeeld ze laten bezorgen.", "You are cooking for a party. Shopping takes 10 minutes, chopping vegetables 90 minutes. With nine helpers the chopping is done in 10 minutes. So 20 minutes together instead of 100. With ninety helpers it still takes 11 minutes, because the shopping remains. However many helpers you bring in, it never gets faster than 10 minutes. If you really want to win, you have to do something about the shopping, such as having it delivered."],
      bouwer: ["Hoe meer je het ene deel versnelt, hoe zwaarder het andere deel weegt. Eerst waren de boodschappen een tiende van de tijd, nu zijn ze bijna alles. Daarom helpt de honderdste helper bijna niets meer, terwijl de tweede nog enorm hielp.", "The more you speed up one part, the more the other part weighs. First the shopping was a tenth of the time, now it is almost everything. That is why the hundredth helper hardly helps any more, while the second still helped enormously."],
      maker: ["Hier is het deel dat na elkaar moet s = 10 ÷ 100 = 0,1. De beste tijd met oneindig veel helpers is 10 minuten, dus hooguit 100 ÷ 10 = 10 keer zo snel. De bovengrens is altijd 1 ÷ s. Bij s = 0,01 is dat 100, bij s = 0,5 maar 2.", "Here the part that must go one after the other is s = 10 ÷ 100 = 0.1. The best time with infinitely many helpers is 10 minutes, so at most 100 ÷ 10 = 10 times as fast. The upper limit is always 1 ÷ s. At s = 0.01 that is 100, at s = 0.5 only 2."]
    },
    {
      kop: ["Een regel met een naam", "A rule with a name"],
      tekst: ["In 1967 schreef Gene Amdahl dit op voor computers. Kan 90 procent van een programma tegelijk, dan maken acht kernen het geen acht keer, maar nog geen vijf keer zo snel. En duizend kernen? Nog geen tien keer. Die laatste 10 procent houdt alles tegen. Voor wie een computer uitzoekt is dat handig om te weten: meer kernen helpt alleen als de programma’s die je gebruikt het werk ook echt kunnen verdelen.", "In 1967 Gene Amdahl wrote this down for computers. If 90 percent of a program can go at once, eight cores do not make it eight times, but not even five times as fast. And a thousand cores? Not even ten times. That last 10 percent holds everything back. That is useful to know when you choose a computer: more cores only help if the programs you use can really share out the work."],
      bouwer: ["Het heet de wet van Amdahl. Hij legt uit waarom een laptop met 16 kernen in gewone programma’s nauwelijks sneller voelt dan een met 8. Veel programma’s hebben een groot stuk dat op één kern moet. Daar telt hoe snel één kern is.", "It is called Amdahl’s law. It explains why a laptop with 16 cores hardly feels faster in ordinary programs than one with 8. Many programs have a large part that must run on one core. What counts there is how fast one core is."],
      maker: ["Versnelling = 1 ÷ (s + (1 − s) ÷ n). Met s = 0,1 geeft n = 2 een factor 1,82, n = 8 een factor 4,71 en n = 1.000 een factor 9,91. Van 8 naar 1.000 kernen levert dus maar iets meer dan een verdubbeling op.", "Speed-up = 1 ÷ (s + (1 − s) ÷ n). With s = 0.1, n = 2 gives a factor of 1.82, n = 8 a factor of 4.71 and n = 1,000 a factor of 9.91. So going from 8 to 1,000 cores gives only a little more than a doubling."]
    },
    {
      kop: ["Overleg kost ook tijd", "Consulting takes time too"],
      tekst: ["Met drie mensen in de keuken gaat het lekker. Met dertig loop je elkaar in de weg, en ben je de halve tijd aan het overleggen. Bij kernen is dat net zo. Ze wachten op een slot, sturen elkaar gegevens en delen één deur naar het geheugen. Soms wordt een programma met zestien kernen zelfs trager dan met acht, omdat ze meer overleggen dan rekenen. Makers proberen daarom vooral uit waar het beste aantal ligt.", "With three people in the kitchen things go well. With thirty you get in each other’s way, and spend half the time consulting. It is the same with cores. They wait for a lock, send each other data and share one door to the memory. Sometimes a program even gets slower with sixteen cores than with eight, because they talk more than they calculate. So makers mainly test where the best number lies."],
      bouwer: ["Vanaf een zeker punt wordt het met meer kernen zelfs langzamer. Goede programma’s delen daarom grote stukken uit in plaats van kleine kruimels, en laten kernen zo weinig mogelijk op elkaar wachten. Ook warmte telt: werken alle kernen, dan zakt de klok.", "From a certain point it even gets slower with more cores. That is why good programs hand out big pieces instead of tiny crumbs, and let cores wait for each other as little as possible. Heat counts too: if all cores work, the clock slows down."],
      maker: ["Neem een karwei van 100 tijdstappen met per kern 1 stap overleg: T = 100 ÷ n + n. Bij 5 kernen is dat 25, bij 10 kernen 20 en bij 20 kernen weer 25. Het minimum ligt bij √100 = 10. In rekencentra is het netwerk tussen de computers daarom vaak zo duur als het rekenen.", "Take a job of 100 time steps with 1 step of consulting per core: T = 100 ÷ n + n. With 5 cores that is 25, with 10 cores 20 and with 20 cores 25 again. The minimum is at √100 = 10. That is why in data centres the network between computers is often as costly as the calculating."]
    },
    {
      kop: ["Meer doen in dezelfde tijd", "Doing more in the same time"],
      tekst: ["Is het dan allemaal zinloos? Nee. Met tien keer zoveel helpers maak je geen feestmaal in een tel, maar je kunt wel voor tien keer zoveel gasten koken. De boodschappen duren bijna even lang. Zo gebruiken weerdiensten hun grote computers ook. Ze maken de kaart niet sneller klaar, maar wel veel fijner, met kleinere vakjes. Het vaste deel wordt zo vanzelf een kleiner stuk van het geheel.", "Is it all pointless then? No. With ten times as many helpers you do not make a feast in a moment, but you can cook for ten times as many guests. The shopping takes almost as long. That is how weather services use their big computers too. They do not finish the map sooner, but make it much finer, with smaller squares. The fixed part then automatically becomes a smaller share of the whole."],
      bouwer: ["Ze maken de voorspelling niet eerder af, maar rekenen met kleinere blokjes lucht. Het deel dat na elkaar moet, blijft ongeveer gelijk, terwijl het deel dat tegelijk kan meegroeit. Dan loont elke extra kern gewoon weer.", "They do not finish the forecast sooner, but calculate with smaller blocks of air. The part that must go one after the other stays about the same, while the part that can go at once grows along. Then every extra core pays off again."],
      maker: ["Dit is de wet van Gustafson: versnelling = n − s × (n − 1). Met 8 kernen en s = 0,1 is dat 8 − 0,7 = 7,3, tegen 4,71 bij Amdahl. Ze spreken elkaar niet tegen: Amdahl houdt het karwei even groot, Gustafson de tijd.", "This is Gustafson’s law: speed-up = n − s × (n − 1). With 8 cores and s = 0.1 that is 8 − 0.7 = 7.3, against 4.71 for Amdahl. They do not contradict each other: Amdahl keeps the job the same size, Gustafson the time."]
    },
    {
      kop: ["Zoek eerst de rem", "First find the brake"],
      tekst: ["Is je computer traag? Koop dan niet meteen iets nieuws. Kijk eerst wat er vol of druk is. Is het geheugen vol, dan helpt een snellere processor niets. Staat één kern op volle kracht en doen de andere niets, dan helpen meer kernen ook niet. Op Windows zie je dat in Taakbeheer, op een Mac in Activiteitenweergave. Kijk terwijl het traag is, want een minuut later is de drukte vaak alweer voorbij.", "Is your computer slow? Then do not buy something new right away. First look at what is full or busy. If the memory is full, a faster processor does not help. If one core runs at full power and the others do nothing, more cores do not help either. On Windows you can see this in Task Manager, on a Mac in Activity Monitor. Look while it is slow, because a minute later the rush is often over again."],
      bouwer: ["Dat ene punt waar alles op wacht heet de flessenhals (bottleneck). In Taakbeheer of Activiteitenweergave zie je per onderdeel hoe druk het is. Maak je de flessenhals wijder, dan zit de volgende rem ergens anders. Zo werk je van rem naar rem.", "That one point where everything waits is called the bottleneck. In Task Manager or Activity Monitor you see how busy each part is. If you widen the bottleneck, the next brake is somewhere else. That way you work from brake to brake."],
      maker: ["Programmeurs meten met een profiler waar de tijd blijft. Een stuk dat 5 procent van de tijd kost, levert nooit meer op dan 1 ÷ 0,95 = 1,05 keer zo snel, zelfs als je het weghaalt. Een stuk van 80 procent dat vier keer zo snel wordt, geeft 1 ÷ (0,2 + 0,2) = 2,5 keer.", "Programmers use a profiler to measure where the time goes. A part that takes 5 percent of the time never gives more than 1 ÷ 0.95 = 1.05 times as fast, even if you remove it. A part of 80 percent that becomes four times as fast gives 1 ÷ (0.2 + 0.2) = 2.5 times."]
    }
  ],
  proef: {
    w: "pc-twee-keer-zoveel-p",
    kop: ["Proefje: helpt dit?", "Try it: does this help?"],
    tekst: ["Iemand wil een snellere computer. Je hebt gemeten wat er druk is. Helpt de aankoop?", "Someone wants a faster computer. You measured what is busy. Does the purchase help?"],
    opdracht: ["Kies of het plan de rem weghaalt of niet.", "Choose whether the plan removes the brake or not."]
  },
  vragen: [
    {
      q: ["Van een karwei moet de helft na elkaar. Hoeveel keer sneller kan het hooguit worden, met heel veel kernen?", "Half of a job must go one after the other. How many times faster can it get at most, with very many cores?"],
      opts: [
        ["2 keer", "2 times"],
        ["10 keer", "10 times"],
        ["50 keer", "50 times"],
        ["Zoveel als je wilt", "As much as you like"]
      ],
      a: 0,
      why: ["De ene helft blijft altijd staan, dus de tijd wordt nooit korter dan de helft.", "One half always remains, so the time never gets shorter than half."]
    },
    {
      q: ["Waarom kan een karwei met meer kernen weer langzamer worden?", "Why can a job get slower again with more cores?"],
      opts: [
        ["Overleggen en wachten kost dan meer dan het oplevert", "Consulting and waiting then cost more than they gain"],
        ["Een kern kan maar een vast aantal sommen in zijn leven", "A core can only do a fixed number of sums in its life"],
        ["De kernen gaan dan allemaal hetzelfde stuk rekenen", "The cores then all calculate the same piece"],
        ["Het geheugen wordt bij elke kern kleiner", "The memory gets smaller with each core"]
      ],
      a: 0,
      why: ["Kernen delen sloten en één deur naar het geheugen. Op een gegeven moment staan ze elkaar in de weg.", "Cores share locks and one door to the memory. At some point they get in each other’s way."]
    },
    {
      q: ["Je computer is traag. Zet op volgorde wat je doet.", "Your computer is slow. Put in order what you do."],
      opts: [
        ["Meet welk onderdeel druk of vol is", "Measure which part is busy or full"],
        ["Bepaal wat de rem is", "Decide what the brake is"],
        ["Maak dat ene onderdeel sneller of ruimer", "Make that one part faster or bigger"],
        ["Meet of het echt geholpen heeft", "Measure whether it really helped"],
        ["Zoek zo nodig de volgende rem", "Look for the next brake if needed"]
      ],
      why: ["Zonder meten koop je al snel het verkeerde.", "Without measuring you soon buy the wrong thing."],
      kind: "order"
    }
  ],
  kern: [
    ["Het deel dat na elkaar moet, bepaalt hoe snel het hooguit kan.", "The part that must go one after the other sets the maximum speed."],
    ["Meer kernen moeten meer overleggen, en dat kost tijd.", "More cores have to consult more, and that takes time."],
    ["Zoek eerst wat de rem is, voor je iets sneller maakt.", "First find out what the brake is, before you speed anything up."]
  ],
  plek: "cpu"
});
