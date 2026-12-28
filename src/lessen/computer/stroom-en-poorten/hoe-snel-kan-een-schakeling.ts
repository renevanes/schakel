import { les } from '../../les.ts';

export default les({
  slug: "vak-hoe-snel-kan-een-schakeling",
  titel: ["Hoe snel kan een schakeling?", "How fast can a circuit go?"],
  doel: ["Reken uit hoe snel de klok van een schakeling mag tikken, en maak hem sneller door hem in stukken te hakken.", "Work out how fast the clock of a circuit may tick, and make it faster by chopping it into pieces."],
  leer: ["Het langste pad van poorten tussen twee geheugenvakjes bepaalt hoe snel de klok mag.", "The longest path of gates between two memory cells decides how fast the clock may go."],
  kaarten: [
    {
      kop: ["Niets is meteen", "Nothing is instant"],
      tekst: ["Als je een ingang van een poort omzet, verandert de uitgang niet meteen. De stroomdeurtjes erin moeten eerst open of dicht. Bij de poortchips uit je bouwset duurt dat ongeveer 10 nanoseconden: 10 miljardste van een seconde. Licht komt in die tijd 3 meter ver. Dat lijkt niets, maar een signaal gaat vaak door tientallen poorten na elkaar, en dan telt het op. Een laptop heeft voor een hele tik minder dan een halve nanoseconde.", "When you switch an input of a gate, the output does not change straight away. The valves inside must open or close first. With the gate chips from your kit that takes about 10 nanoseconds: 10 billionths of a second. Light travels 3 metres in that time. That seems nothing, but a signal often passes through dozens of gates in a row, and then it adds up. A laptop has less than half a nanosecond for a whole tick."],
      bouwer: ["Dit heet de poortvertraging. In het gegevensblad van een chip staat hij als t_pd (propagation delay). Bij de 74HC-reeks op 5 V is dat typisch 7 tot 10 ns, bij 2 V eerder 40 ns: een lagere spanning maakt de transistors trager.", "This is called gate delay. In a chip’s datasheet it is listed as t_pd (propagation delay). For the 74HC family at 5 V it is typically 7 to 10 ns, at 2 V more like 40 ns: a lower voltage makes the transistors slower."],
      maker: ["De vertraging komt doordat elke uitgang de capaciteit van de draden en ingangen erachter moet op- of ontladen. Meer ingangen aan één uitgang (fan-out) of een langer spoor betekent meer lading en dus meer tijd. Daarom staat bij t_pd altijd de belasting waarbij hij gemeten is, zoals 50 pF.", "The delay is because every output must charge or discharge the capacitance of the wires and inputs behind it. More inputs on one output (fan-out) or a longer track means more charge and so more time. That is why t_pd always comes with the load it was measured at, such as 50 pF."]
    },
    {
      kop: ["Het langste pad wint", "The longest path wins"],
      tekst: ["Een opteller heeft poorten achter elkaar. Het antwoord is pas goed als het signaal door de langste rij is gekomen. Gaat de snelste weg door 2 poorten en de langste door 5, dan moet je 5 keer 10 is 50 nanoseconden wachten. Tot die tijd kan de uitgang nog even verkeerde waarden laten zien. Bij een groep wandelaars is het net zo: je vertrekt pas weer als de laatste er is.", "An adder has gates in a row. The answer is only right once the signal has passed through the longest row. If the fastest path goes through 2 gates and the longest through 5, you have to wait 5 times 10 is 50 nanoseconds. Until then the output may briefly show wrong values. It is the same with a group of walkers: you only set off again when the last one has arrived."],
      bouwer: ["Het langste pad heet het kritieke pad. Bij een opteller van 4 bits loopt de carry door alle vier de volle optellers: elk twee poorten, samen 8 poorten, dus ongeveer 80 ns. De korte verkeerde pieken onderweg heten glitches.", "The longest path is called the critical path. In a 4-bit adder the carry runs through all four full adders: two gates each, 8 gates together, so about 80 ns. The short wrong spikes along the way are called glitches."],
      maker: ["Timinganalyse zoekt het kritieke pad automatisch: per pad tel je de vertragingen op, inclusief de draden. Een ripple-carry-opteller van n bits groeit lineair met n; een carry-lookahead-opteller rekent de carries parallel uit en groeit met log n. Meer poorten, maar een korter pad.", "Timing analysis finds the critical path automatically: per path you add up the delays, including the wires. An n-bit ripple-carry adder grows linearly with n; a carry-lookahead adder calculates the carries in parallel and grows with log n. More gates, but a shorter path."]
    },
    {
      kop: ["De klok zet alles op één moment vast", "The clock fixes everything at one moment"],
      tekst: ["Omdat de uitgangen onderweg even verkeerd kunnen zijn, laat een computer niet elke poort zijn gang gaan. Tussen de stukken zitten geheugenvakjes. Die nemen pas een nieuwe waarde over als de klok tikt. Zo wacht iedereen netjes tot het antwoord klaar is. Het lijkt op een foto maken van een groep: je drukt pas af als iedereen stilstaat. Druk je te vroeg, dan staat er iemand bewogen op, en rekent de computer verder met een verkeerd getal.", "Because outputs may briefly be wrong along the way, a computer does not let every gate do as it pleases. Between the pieces there are memory cells. They only take a new value when the clock ticks. That way everyone waits neatly until the answer is ready. It is like taking a group photo: you only press the button when everyone stands still. Press too early, and someone is blurred, and the computer carries on with a wrong number."],
      bouwer: ["Die geheugenvakjes zijn flipflops; een rij ervan heet een register. De ingang moet even stil staan vóór de tik: de setuptijd, bij de 74HC74 ongeveer 20 ns. En ook nog even erna: de houdtijd, een paar ns. Na de tik duurt het nog clock-to-Q, ongeveer 20 ns, voor de uitgang verandert.", "Those memory cells are flip-flops; a row of them is called a register. The input must stay still for a moment before the tick: the setup time, about 20 ns for the 74HC74. And briefly after it too: the hold time, a few ns. After the tick it still takes clock-to-Q, about 20 ns, before the output changes."],
      maker: ["Wordt de setuptijd geschonden, dan kan een flipflop metastabiel worden: hij blijft even tussen 0 en 1 hangen en kiest willekeurig. Bij signalen van buiten, zoals een knop, zet je daarom twee flipflops achter elkaar (een synchronisator), zodat de kans daarop verwaarloosbaar wordt.", "If the setup time is violated, a flip-flop can become metastable: it hangs between 0 and 1 for a while and picks at random. For signals from outside, such as a button, you therefore put two flip-flops in a row (a synchroniser), so the chance of that becomes negligible."]
    },
    {
      kop: ["De kloktijd uitrekenen", "Working out the clock period"],
      tekst: ["Tel drie stukken op: de tijd tot het geheugenvakje zijn nieuwe waarde laat zien (20), de tijd door de langste rij poorten (50) en de tijd die het volgende vakje vooraf nodig heeft (20). Samen 90 nanoseconden. De klok mag dus hooguit elke 90 nanoseconden tikken: ongeveer 11 miljoen keer per seconde. Doe je het toch sneller, dan gaat het soms goed en soms niet, vooral als het warm is.", "Add up three pieces: the time until the memory cell shows its new value (20), the time through the longest row of gates (50) and the time the next cell needs in advance (20). Together 90 nanoseconds. So the clock may tick at most every 90 nanoseconds: about 11 million times per second. If you go faster anyway, it sometimes works and sometimes not, especially when it is warm."],
      bouwer: ["De formule: T_min = t_clk→Q + t_logica + t_setup = 20 + 50 + 20 = 90 ns. De kloksnelheid is 1 ÷ T: 1 ÷ 90 ns ≈ 11 MHz. Megahertz (MHz) betekent miljoen tikken per seconde.", "The formula: T_min = t_clk→Q + t_logic + t_setup = 20 + 50 + 20 = 90 ns. The clock speed is 1 ÷ T: 1 ÷ 90 ns ≈ 11 MHz. Megahertz (MHz) means a million ticks per second."],
      maker: ["In het echt komt er nog marge bij: de klok komt niet overal tegelijk aan (clock skew) en tikt niet precies regelmatig (jitter). Ontwerpers reken met het slechtste geval van spanning en temperatuur. Daarom halen sommige chips met extra koeling en spanning meer dan op de doos staat.", "In practice there is extra margin: the clock does not arrive everywhere at once (clock skew) and does not tick perfectly regularly (jitter). Designers calculate with the worst case of voltage and temperature. That is why some chips reach more than the box says with extra cooling and voltage."]
    },
    {
      kop: ["Sneller door in stukken te hakken", "Faster by chopping into pieces"],
      tekst: ["Is de rij poorten te lang, zet dan in het midden een extra rij geheugenvakjes. Elk stuk is nu maar half zo lang: 20 + 25 + 20 = 65 nanoseconden. De klok mag sneller. Eén antwoord duurt wel twee tikken, maar elke tik komt er een nieuw antwoord uit, net als bij een lopende band. Te veel stukken helpt weer niet: elk extra vakje kost zelf ook 40 nanoseconden.", "If the row of gates is too long, put an extra row of memory cells in the middle. Each piece is now only half as long: 20 + 25 + 20 = 65 nanoseconds. The clock may go faster. One answer does take two ticks, but every tick a new answer comes out, just like on a conveyor belt. Too many pieces does not help either: each extra box itself costs 40 nanoseconds too."],
      bouwer: ["Dit heet een pipeline. De latentie (tijd voor één antwoord) wordt iets langer: 2 × 65 = 130 ns in plaats van 90. Maar de doorvoer (antwoorden per seconde) stijgt van 11 naar 15 miljoen. Processors hebben pipelines van 10 tot 20 stappen.", "This is called a pipeline. The latency (time for one answer) gets slightly longer: 2 × 65 = 130 ns instead of 90. But the throughput (answers per second) rises from 11 to 15 million. Processors have pipelines of 10 to 20 stages."],
      maker: ["Elke extra trap kost een register met eigen clock-to-Q en setup, dus de winst neemt af naarmate je meer hakt. Bovendien ontstaan hazards: een opdracht die het antwoord van de vorige nodig heeft, moet wachten (stall) of krijgt het via een omweg (forwarding). Een verkeerd voorspelde sprong gooit de hele band leeg.", "Each extra stage costs a register with its own clock-to-Q and setup, so the speed-up shrinks the more you chop. Hazards also appear: an instruction that needs the answer of the previous one must wait (stall) or gets it via a shortcut (forwarding). A mispredicted jump empties the whole belt."]
    },
    {
      kop: ["Waarom niet oneindig snel?", "Why not infinitely fast?"],
      tekst: ["Kleinere stroomdeurtjes schakelen sneller, daarom werden chips elk jaar vlugger. Maar elke tik kost energie, en die wordt warmte. Rond 2005 werden processors zo heet dat de klok bleef steken rond 3 tot 5 miljard tikken per seconde. Sindsdien krijgt een chip vooral meer kernen naast elkaar. Een laptop tikt daarom zachter als hij niets te doen heeft, en alleen even sneller als het moet.", "Smaller valves switch faster, which is why chips got quicker every year. But every tick costs energy, and that becomes heat. Around 2005 processors got so hot that the clock got stuck around 3 to 5 billion ticks per second. Since then a chip mainly gets more cores side by side. That is why a laptop ticks more slowly when it has nothing to do, and only briefly faster when it must."],
      bouwer: ["Het schakelvermogen van een chip is ongeveer P = C × U² × f: capaciteit keer spanning in het kwadraat keer kloksnelheid. Twee keer sneller tikken is twee keer zoveel warmte. Een lagere spanning helpt het meest, omdat die in het kwadraat meetelt.", "The switching power of a chip is about P = C × U² × f: capacitance times voltage squared times clock speed. Ticking twice as fast is twice as much heat. A lower voltage helps most, because it counts squared."],
      maker: ["Tot ongeveer 2005 gold Dennard-schaling: kleinere transistors kregen een lagere spanning, zodat het vermogen per mm² gelijk bleef. Toen de spanning niet verder omlaag kon vanwege lekstroom, liep dat vast. Nu wint men snelheid met meer kernen, slimmere pipelines en klokken die per deel worden uitgezet.", "Until about 2005 Dennard scaling held: smaller transistors got a lower voltage, so power per mm² stayed the same. When the voltage could not go lower because of leakage current, that stopped. Now speed is gained with more cores, smarter pipelines and clocks switched off per section."]
    },
    {
      kop: ["Warm is trager", "Warm is slower"],
      tekst: ["Een poort is niet altijd even snel. Is de chip warm, of is de spanning een beetje laag, dan schakelen de stroomdeurtjes trager. Daarom kiest een maker de kloksnelheid voor het slechtste geval: heet, lage spanning, een trage chip uit de fabriek. Wie zijn computer sneller laat tikken dan dat, gokt dat zijn chip beter is. Soms gaat dat goed, soms rekent hij fout.", "A gate is not always equally fast. If the chip is warm, or the voltage a little low, the transistors switch more slowly. That is why a maker chooses the clock speed for the worst case: hot, low voltage, a slow chip from the factory. Whoever makes their computer tick faster than that is betting their chip is better. Sometimes that works, sometimes it calculates wrong."],
      bouwer: ["De vertraging door een poort hangt af van drie dingen: hoe het fabriceren uitviel, de voedingsspanning en de temperatuur. Gegevensbladen geven daarom een minimum, typisch en maximum. Een ontwerp moet ook bij de maximale vertraging nog voor de volgende tik klaar zijn. Overklokken gebruikt de marge tussen typisch en maximum; vaak gaat de spanning dan omhoog om het te halen.", "The delay through a gate depends on three things: how manufacturing turned out, the supply voltage and the temperature. Data sheets therefore give a minimum, typical and maximum. A design must still be ready before the next tick at the maximum delay. Overclocking uses the margin between typical and maximum; often the voltage then goes up to make it."],
      maker: ["Statische timinganalyse rekent over procescorners (SS, TT, FF), voedingsspanning en temperatuur (PVT). Voor een 74HC08 is de vertraging bij 4,5 V circa 7 ns typisch en 15 ns maximaal bij 25 °C, en loopt op tot circa 23 ns bij 125 °C. Moderne processors meten hun marge op de chip en passen spanning en frequentie dynamisch aan (DVFS).", "Static timing analysis computes across process corners (SS, TT, FF), supply voltage and temperature (PVT). For a 74HC08 the delay at 4.5 V is about 7 ns typical and 15 ns maximum at 25 °C, rising to about 23 ns at 125 °C. Modern processors measure their margin on the chip and adjust voltage and frequency dynamically (DVFS)."]
    }
  ],
  proef: {
    w: "timing",
    kop: ["Proefje: hoe snel mag de klok?", "Try it: how fast may the clock go?"],
    tekst: ["Kies hoeveel poorten er achter elkaar staan tussen twee geheugenvakjes, en of je de rij in het midden in twee stukken hakt. Schakel rekent de kortste kloktijd en de kloksnelheid uit.", "Choose how many gates are in a row between two memory cells, and whether you chop the row into two pieces in the middle. Schakel works out the shortest clock period and the clock speed."],
    opdracht: ["Je schakeling heeft 8 poorten achter elkaar nodig. Haal toch minstens 12 MHz.", "Your circuit needs 8 gates in a row. Still reach at least 12 MHz."]
  },
  vragen: [
    {
      q: ["De langste rij poorten heeft 5 poorten van elk 10 nanoseconden. Hoe lang moet je op het antwoord wachten?", "The longest row of gates has 5 gates of 10 nanoseconds each. How long must you wait for the answer?"],
      opts: [
        ["50 nanoseconden", "50 nanoseconds"],
        ["10 nanoseconden", "10 nanoseconds"],
        ["15 nanoseconden", "15 nanoseconds"],
        ["2 nanoseconden", "2 nanoseconds"]
      ],
      a: 0,
      why: ["De vertragingen achter elkaar tel je op: 5 × 10 = 50 nanoseconden.", "Delays in a row add up: 5 × 10 = 50 nanoseconds."]
    },
    {
      q: ["Waarom moet de ingang van een geheugenvakje al vóór de tik stil staan?", "Why must the input of a memory cell be still before the tick?"],
      opts: [
        ["Anders weet het vakje niet zeker of het een 0 of 1 moet onthouden", "Otherwise the cell does not know for sure whether to store a 0 or 1"],
        ["Anders gaat de klok kapot door de stroom die er dan tegelijk loopt", "Otherwise the clock breaks from the current that flows at the same moment"],
        ["Zodat de stroom in de draadjes eerst kan afkoelen voor de tik", "So the current in the wires can cool down before the tick"],
        ["Dat hoeft niet, alleen erna moet hij stil staan tot de volgende tik", "It does not need to, it only has to stay still after it until the next tick"]
      ],
      a: 0,
      why: ["Verandert de ingang vlak voor de tik, dan kan het vakje tussen 0 en 1 blijven hangen.", "If the input changes just before the tick, the cell can hang between 0 and 1."]
    },
    {
      q: ["De kortste kloktijd is 100 nanoseconden. Hoe snel mag de klok tikken?", "The shortest clock period is 100 nanoseconds. How fast may the clock tick?"],
      opts: [
        ["10 miljoen keer per seconde", "10 million times per second"],
        ["100 miljoen keer per seconde", "100 million times per second"],
        ["1 miljoen keer per seconde", "1 million times per second"],
        ["1 miljard keer per seconde", "1 billion times per second"]
      ],
      a: 0,
      why: ["Een seconde is een miljard nanoseconden; gedeeld door 100 geeft 10 miljoen tikken.", "A second is a billion nanoseconds; divided by 100 gives 10 million ticks."]
    },
    {
      q: ["Wat levert een extra rij geheugenvakjes in het midden van een lange rij poorten op?", "What does an extra row of memory cells in the middle of a long row of gates give you?"],
      opts: [
        ["Kortere stukken, dus een snellere klok en meer antwoorden per seconde", "Shorter pieces, so a faster clock and more answers per second"],
        ["Minder poorten, dus de schakeling wordt kleiner en goedkoper", "Fewer gates, so the circuit becomes smaller and cheaper"],
        ["Elk antwoord is dan in één tik klaar, hoe lang de rij ook is", "Every answer is then ready in one tick, however long the row is"],
        ["Minder stroom bij dezelfde klok, want de vakjes houden de stroom tegen", "Less current at the same clock, because the cells hold the current back"]
      ],
      a: 0,
      why: ["Elk stuk is korter, dus de klok mag sneller; één antwoord duurt wel meer tikken.", "Each piece is shorter, so the clock may go faster; one answer does take more ticks."]
    }
  ],
  kern: [
    ["Een poort reageert nooit meteen: elk stroomdeurtje heeft even tijd nodig.", "A gate never responds instantly: each valve needs a moment."],
    ["Het langste pad van poorten tussen twee geheugenvakjes bepaalt hoe snel de klok mag.", "The longest path of gates between two memory cells decides how fast the clock may go."],
    ["Extra geheugenvakjes halverwege hakken het pad in stukken, zodat de klok sneller kan.", "Extra memory cells halfway chop the path into pieces, so the clock can go faster."]
  ],
  gebouwd: {
    slug: "het-geheugenvakje",
    wat: ["Bij het geheugenvakje nam een vakje pas bij een tik een nieuwe waarde over. Nu reken je uit hoe snel die tikken mogen komen.", "With the memory cell, a cell only took a new value at a tick. Now you work out how fast those ticks may come."]
  }
});
