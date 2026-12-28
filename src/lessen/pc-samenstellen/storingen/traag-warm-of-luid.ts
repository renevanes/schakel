import { les } from '../../les.ts';

export default les({
  slug: "pcb-traag-warm-of-luid",
  titel: ["Traag, warm of luid", "Slow, hot or loud"],
  doel: ["Ontdek hoe je met Taakbeheer en een temperatuurmeter ziet waarom een pc traag, warm of luid is, en wat dan het meest helpt.", "Discover how to see with Task Manager and a temperature meter why a PC is slow, hot or loud, and what helps most then."],
  leer: ["Een trage pc heeft één onderdeel dat de rest ophoudt. In Taakbeheer zie je welk: de processor, het geheugen, de schijf of de videokaart staat dan op of rond 100 procent. Eerst meten, dan pas iets veranderen. Vaak helpt opruimen of schoonmaken meer dan een nieuw onderdeel.", "A slow PC has one part holding the rest up. In Task Manager you see which: the processor, the memory, the disk or the graphics card is then at or near 100 percent. Measure first, only then change something. Tidying up or cleaning often helps more than a new part."],
  kaarten: [
    {
      kop: ["Meten in Taakbeheer", "Measuring in Task Manager"],
      tekst: ["Open Taakbeheer met Ctrl, Shift en Esc. Bij Prestaties zie je per onderdeel hoe druk het is. Doe iets wat traag voelt en kijk welk onderdeel op 100 procent staat. Dat onderdeel houdt de rest op; daar zit je winst. Zo raad je niet, maar kijk je. Staat er niets op 100 en voelt het toch traag, dan wacht de computer misschien op iets van buiten, zoals een langzame website of een trage wifiverbinding.", "Open Task Manager with Ctrl, Shift and Esc. Under Performance you see how busy each part is. Do something that feels slow and see which part is at 100 percent. That part holds up the rest; that is where your gain is. This way you do not guess, but look. If nothing is at 100 and it still feels slow, the computer may be waiting for something outside, such as a slow website or a poor wifi connection."],
      bouwer: ["Het onderdeel dat de rest ophoudt, heet de bottleneck, de flessenhals. Een snellere processor helpt niets als het geheugen vol is; meer geheugen helpt niets als de processor op 100 procent staat. Bij Processen zie je welk programma het meeste vraagt.", "The part that holds up the rest is called the bottleneck. A faster processor does not help if the memory is full; more memory does not help if the processor is at 100 percent. Under Processes you see which program asks the most."],
      maker: ["Een processor op 25 procent kan toch de flessenhals zijn: één kern van vier staat dan op vol en de klus is niet te verdelen. Bekijk daarom ook de grafiek per kern. Bij de videokaart toont Taakbeheer ook het eigen geheugen van de kaart; is dat vol, dan gaat het spel haperen.", "A processor at 25 percent can still be the bottleneck: one core of four is then at full and the job cannot be divided. So also look at the graph per core. For the graphics card Task Manager also shows the card’s own memory; if that is full, the game starts stuttering."]
    },
    {
      kop: ["Geheugen en schijf", "Memory and disk"],
      tekst: ["Is het werkgeheugen bijna vol, dan schuift het systeem stukken naar de schijf. Dat is veel trager, en dan staat ook de schijf op 100 procent. Meer werkgeheugen of minder tegelijk open helpt dan. Staat alleen de schijf vol aan, en is het een harde schijf, dan is een SSD de grootste verbetering die er is. Je hoort het bij een harde schijf vaak ook: hij blijft ratelen terwijl jij wacht.", "If working memory is almost full, the system moves pieces to the disk. That is much slower, and then the disk is at 100 percent too. More working memory or fewer things open at once helps then. If only the disk is fully busy, and it is a hard disk, an SSD is the biggest improvement there is. With a hard disk you can often hear it too: it keeps rattling while you wait."],
      bouwer: ["Een harde schijf zoekt met een armpje en doet zo’n honderd kleine stukjes per seconde; een SSD tienduizenden. Daarom start een oude pc met een SSD soms vier keer zo snel.", "A hard disk searches with a little arm and does about a hundred small pieces per second; an SSD tens of thousands. That is why an old PC with an SSD sometimes starts four times as fast."],
      maker: ["Een SSD die bijna vol is, wordt trager: hij heeft lege blokken nodig om snel te schrijven. Houd er een tiende vrij. Een SSD wordt ook trager als hij te warm wordt; een snelle SSD zonder koelplaatje onder een hete videokaart kan bij lang kopiëren terugschakelen.", "An SSD that is almost full gets slower: it needs empty blocks to write fast. Keep a tenth free. An SSD also gets slower when it gets too hot; a fast SSD without a heatsink under a hot graphics card can throttle during long copying."]
    },
    {
      kop: ["Meestarters opruimen", "Clearing start-up programs"],
      tekst: ["Veel programma’s zetten zichzelf bij het installeren in de lijst van wat er bij het aanzetten meestart. Na een paar jaar starten er tientallen mee. Bij Opstarten in Taakbeheer zet je uit wat je niet elke dag nodig hebt. De pc start dan sneller en heeft meer geheugen vrij. Uitzetten is niet weggooien: het programma blijft gewoon staan en start pas als jij het opent.", "Many programs add themselves during installation to the list of what starts along when switching on. After a few years dozens start along. Under Startup in Task Manager you switch off what you do not need every day. The PC then starts faster and has more memory free. Turning something off is not deleting it: the program stays put and only starts when you open it."],
      bouwer: ["Zet niets uit wat je niet kent zonder het eerst op te zoeken; je virusscanner en het stuurprogramma van je geluid moeten blijven. Taakbeheer toont per programma hoeveel het het opstarten vertraagt.", "Do not switch off anything you do not know without looking it up first; your virus scanner and your sound device driver must stay. Task Manager shows per program how much it slows down starting up."],
      maker: ["Naast de lijst in Taakbeheer starten er ook diensten en geplande taken mee. Een schone installatie is soms sneller dan alles los opruimen. Een tabblad in een browser is tegenwoordig een eigen programma; veertig tabbladen kosten zo een paar gigabyte.", "Besides the list in Task Manager, services and scheduled tasks also start along. A clean installation is sometimes faster than tidying everything up separately. A browser tab is its own program nowadays; forty tabs can cost a few gigabytes that way."]
    },
    {
      kop: ["Warm en luid", "Hot and loud"],
      tekst: ["Is de pc luid, kijk dan welke ventilator het is: die van de processor, de videokaart of de voeding. Een luide ventilator betekent meestal dat er iets te warm is. Stof is de bekendste oorzaak: maak de koelers en de filters van de kast schoon met perslucht, met de pc uit. Blijft hij luid na het schoonmaken, luister dan goed: een ruis is lucht, een tik of gerammel is iets dat los zit.", "If the PC is loud, see which fan it is: the processor’s, the graphics card’s or the power supply’s. A loud fan usually means something is too hot. Dust is the best-known cause: clean the coolers and the case filters with compressed air, with the PC off. If it stays loud after cleaning, listen closely: a rush is air, a tick or rattle is something loose."],
      bouwer: ["Houd een ventilator vast als je hem schoonblaast, anders gaat hij te hard draaien en kan hij stuk. Na drie tot vijf jaar kan nieuwe koelpasta tussen processor en koeler een paar graden schelen.", "Hold a fan still when you blow it clean, otherwise it spins too fast and can break. After three to five years new thermal paste between processor and cooler can make a few degrees of difference."],
      maker: ["Een kast heeft liever iets meer lucht die erin geblazen wordt dan eruit: dan komt er minder stof door kieren binnen. Een ratelend geluid is vaak een versleten lager, een hoge piep bij zwaar werk het zoemen van spoeltjes op de videokaart; dat is hinderlijk maar niet gevaarlijk.", "A case prefers slightly more air blown in than out: then less dust comes in through gaps. A rattling sound is often a worn bearing, a high whine under heavy work the buzzing of coils on the graphics card; that is annoying but not dangerous."]
    },
    {
      kop: ["Eerst meten, dan kopen", "First measure, then buy"],
      tekst: ["Een nieuw onderdeel kopen zonder te meten is gokken. Meet eerst wat de flessenhals is. Vaak is de oplossing gratis: meestarters uit, stof eruit, minder tabbladen. Pas als een onderdeel echt steeds op 100 procent staat, is een nieuw onderdeel de moeite waard. Schrijf je metingen op. Dan kun je na een verandering zien of het echt beter is, en niet alleen zo voelt omdat je iets nieuws hebt.", "Buying a new part without measuring is guessing. First measure what the bottleneck is. Often the solution is free: start-up programs off, dust out, fewer tabs. Only when a part really keeps being at 100 percent is a new part worth it. Write your measurements down. Then after a change you can see whether it really is better, and does not just feel that way because you have something new."],
      bouwer: ["De meeste winst voor je geld geven meestal een SSD in een oude pc en meer werkgeheugen bij te weinig. Een nieuwe processor betekent vaak ook een nieuw moederbord en geheugen; dat is bijna een nieuwe pc.", "The most gain for your money usually comes from an SSD in an old PC and more working memory when there is too little. A new processor often also means a new motherboard and memory; that is almost a new PC."],
      maker: ["Meet voor en na met hetzelfde werk: de opstarttijd met een stopwatch, of een spel met een teller van beelden per seconde. Zo zie je of een verandering echt hielp. Een verschil van een paar procent merk je zelf niet; onder de tien procent is het de moeite meestal niet waard.", "Measure before and after with the same work: the start-up time with a stopwatch, or a game with a frames-per-second counter. That way you see whether a change really helped. A difference of a few percent you do not notice yourself; below ten percent it is usually not worth the effort."]
    },
    {
      kop: ["Zuinig of snel", "Frugal or fast"],
      tekst: ["Windows en je laptop hebben een stand voor hoe hard de computer mag werken: zuinig, gebalanceerd of zo snel mogelijk. In de zuinige stand blijft de processor langzamer en gaan de ventilatoren minder vaak aan. In de snelle stand mag hij meer stroom gebruiken en warmer worden. Probeer allebei een dag. Voor mail en internet is zuinig vaak snel genoeg, en een stuk stiller.", "Windows and your laptop have a setting for how hard the computer may work: frugal, balanced or as fast as possible. In the frugal mode the processor stays slower and the fans come on less often. In the fast mode it may use more power and get warmer. Try both for a day. For email and the web, economical is often fast enough, and a lot quieter."],
      bouwer: ["Voelt een laptop traag terwijl hij koel en stil is, kijk dan of hij niet op zuinig staat, of op accu. Is hij juist te luid, dan kan zuinig of gebalanceerd hem rustiger maken, vaak zonder dat je het verschil merkt bij gewoon werk. Bij veel laptops zit er ook een eigen programma van de maker bij met zulke standen.", "If a laptop feels slow while it is cool and quiet, check whether it is set to frugal, or on battery. If it is too loud instead, frugal or balanced can make it calmer, often without you noticing the difference in ordinary work. Many laptops also have their own program from the maker with such modes."],
      maker: ["Windows kent energiestanden (power mode) als Beste energie-efficiëntie, Gebalanceerd en Beste prestaties, die onder meer de minimale processorstatus en turbogedrag bepalen. Fabrikanten voegen eigen profielen toe die de vermogenslimieten (PL1, PL2 bij Intel) en ventilatorcurves aanpassen.", "Windows has power modes such as Best power efficiency, Balanced and Best performance, which set among other things the minimum processor state and turbo behaviour. Makers add their own profiles that adjust power limits (PL1, PL2 at Intel) and fan curves."]
    }
  ],
  proef: {
    w: "pcb-traag",
    kop: ["Wat helpt het meest?", "What helps most?"],
    tekst: ["Je ziet wat Taakbeheer en de temperatuurmeter laten zien. Kies wat het meest helpt.", "You see what Task Manager and the temperature meter show. Choose what helps most."],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Wat zie je in Taakbeheer bij een trage pc?", "What do you see in Task Manager with a slow PC?"],
      opts: [
        ["Welk onderdeel op of rond 100 procent staat", "Which part is at or near 100 percent"],
        ["Welke onderdelen er volgend jaar beter op de markt komen", "Which parts will come on the market better next year"],
        ["Hoeveel stof er in de koeler van de processor zit", "How much dust is in the processor’s cooler"],
        ["Welke instelling in het BIOS verkeerd staat", "Which setting in the BIOS is wrong"]
      ],
      a: 0,
      why: ["Dat onderdeel is de flessenhals.", "That part is the bottleneck."]
    },
    {
      q: ["Het werkgeheugen staat op 97 procent en de schijf werkt de hele tijd. Wat helpt het meest?", "The working memory is at 97 percent and the disk works all the time. What helps most?"],
      opts: [
        ["Meer werkgeheugen, of minder tegelijk open", "More working memory, or fewer things open at once"],
        ["Een snellere processor met meer kernen", "A faster processor with more cores"],
        ["Een sterkere videokaart voor de beelden", "A stronger graphics card for the pictures"],
        ["Een stillere ventilator op de processor", "A quieter fan on the processor"]
      ],
      a: 0,
      why: ["Het systeem schuift geheugen naar de schijf; dat maakt alles traag.", "The system moves memory to the disk; that makes everything slow."]
    },
    {
      q: ["Wat kost niets en maakt een pc vaak sneller of stiller? Kies er twee.", "What costs nothing and often makes a PC faster or quieter? Choose two."],
      opts: [
        ["Meestarters uitzetten", "Switching off start-up programs"],
        ["Stof uit de koelers blazen", "Blowing dust out of the coolers"],
        ["Een nieuwe processor plaatsen", "Fitting a new processor"],
        ["De voeding openschroeven", "Unscrewing the power supply"]
      ],
      a: [0, 1],
      why: ["Eerst het gratis werk, dan pas kopen.", "First the free work, only then buy."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Taakbeheer laat zien welk onderdeel op 100 procent staat en de rest ophoudt.", "Task Manager shows which part is at 100 percent and holds up the rest."],
    ["Meestarters uitzetten en stof wegblazen kost niets en helpt vaak.", "Switching off start-up programs and blowing out dust costs nothing and often helps."],
    ["Meet voor en na, zodat je weet of een verandering echt hielp.", "Measure before and after, so you know whether a change really helped."]
  ]
});
