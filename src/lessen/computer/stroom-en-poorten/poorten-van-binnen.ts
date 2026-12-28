import { les } from '../../les.ts';

export default les({
  slug: "vak-poorten-van-binnen",
  titel: ["Poorten van binnen", "Gates on the inside"],
  doel: ["Ontdek hoe een poort in een chip is opgebouwd uit twee soorten stroomdeurtjes, en waarom hij bijna geen stroom gebruikt.", "Discover how a gate in a chip is built from two kinds of valves, and why it uses almost no current."],
  leer: ["Elke poort in een chip is een paar stroomdeurtjes naar plus en een paar naar min; er is er altijd maar één kant open.", "Every gate in a chip is a pair of valves to plus and a pair to minus; only one side is ever open."],
  kaarten: [
    {
      kop: ["Twee soorten stroomdeurtjes", "Two kinds of valves"],
      tekst: ["In een chip zitten twee soorten stroomdeurtjes. De ene soort gaat open als de stuurdraad 1 is; die zit aan de kant van de min. De andere soort gaat juist open als de stuurdraad 0 is; die zit aan de kant van de plus. Samen vormen ze elke poort. Het voordeel van zo’n stel: ze doen altijd precies het tegenovergestelde. Gaat de een open, dan gaat de ander dicht, en is de uitgang dus altijd duidelijk verbonden met één van de twee kanten.", "A chip has two kinds of valves. One kind opens when the control wire is 1; it sits on the minus side. The other kind opens exactly when the control wire is 0; it sits on the plus side. Together they form every gate. The advantage of such a pair: they always do exactly the opposite. If one opens, the other closes, so the output is always clearly connected to one of the two sides."],
      bouwer: ["Dit zijn MOSFET’s: n-kanaal (nMOS) geleidt bij een hoge spanning op de poort (gate), p-kanaal (pMOS) bij een lage. Een schakeling met beide soorten heet CMOS: complementaire MOS. Bijna elke chip van nu is CMOS.", "These are MOSFETs: n-channel (nMOS) conducts with a high voltage on the gate, p-channel (pMOS) with a low one. A circuit with both kinds is called CMOS: complementary MOS. Almost every chip today is CMOS."],
      maker: ["Een nMOS geleidt als U_GS boven de drempelspanning U_th komt (bij moderne chips 0,2 tot 0,4 V). Een pMOS geleidt als U_GS onder −U_th komt. De poort is van het kanaal gescheiden door een dun laagje oxide, dus er loopt geen stroom in de stuurdraad: alleen lading op een kleine condensator.", "An nMOS conducts when U_GS rises above the threshold voltage U_th (0.2 to 0.4 V in modern chips). A pMOS conducts when U_GS falls below −U_th. The gate is separated from the channel by a thin oxide layer, so no current flows into the control wire: only charge on a small capacitor."]
    },
    {
      kop: ["Een NIET-poort van twee", "A NOT gate from two"],
      tekst: ["Zet één deurtje van elke soort onder elkaar, met de uitgang in het midden en de ingang op allebei. Is de ingang 1, dan gaat het onderste open en het bovenste dicht: de uitgang wordt 0. Is de ingang 0, dan juist andersom: de uitgang wordt 1. Er is altijd één deurtje dicht, dus er loopt geen stroom van plus naar min. Alleen tijdens het omzetten staan ze heel even allebei half open, en juist dat kost stroom.", "Put one valve of each kind above each other, with the output in the middle and the input on both. If the input is 1, the bottom one opens and the top one closes: the output becomes 0. If the input is 0, it is the other way round: the output becomes 1. One valve is always closed, so no current flows from plus to minus. Only while switching are both briefly half open, and that is exactly what costs power."],
      bouwer: ["Dit is de CMOS-inverter: pMOS boven, nMOS onder, ingangen aan elkaar. Een NIET-poort met één transistor en een weerstand laat stroom lopen zolang de uitgang 0 is. Bij CMOS niet: in rust gebruikt de poort bijna niets.", "This is the CMOS inverter: pMOS on top, nMOS below, inputs tied together. A NOT gate with one transistor and a resistor lets current flow as long as the output is 0. Not with CMOS: at rest the gate uses almost nothing."],
      maker: ["Alleen tijdens het omschakelen staan beide even half open en loopt er een kortsluitstroompje. Verder lekt er een kleine stroom (lekstroom), die bij heel kleine transistors flink oploopt. Een modern ontwerp zet daarom hele blokken van de chip helemaal uit (power gating).", "Only while switching are both briefly half open, so a small short-circuit current flows. Apart from that a small current leaks (leakage current), which rises sharply in very small transistors. Modern designs therefore switch whole blocks of the chip off completely (power gating)."]
    },
    {
      kop: ["Een NEN-poort van vier", "A NAND gate from four"],
      tekst: ["Voor een NEN-poort zet je twee deurtjes naar de plus naast elkaar en twee deurtjes naar de min achter elkaar. De weg naar de min is alleen open als A en B allebei 1 zijn: dan wordt de uitgang 0. In alle andere gevallen staat minstens één weg naar de plus open, en is de uitgang 1. Loop de vier gevallen eens na met je vinger op de tekening. Voor een NOF-poort draai je het om: naast elkaar naar de min, achter elkaar naar de plus.", "For a NAND gate you put two valves to plus side by side and two valves to minus in a row. The path to minus is only open when A and B are both 1: then the output becomes 0. In all other cases at least one path to plus is open, and the output is 1. Go through the four cases with your finger on the drawing. For a NOR gate you turn it round: side by side to the minus, one after the other to the plus."],
      bouwer: ["NEN (NAND) in CMOS: twee pMOS parallel naar U_DD, twee nMOS in serie naar massa. Voor NOF (NOR) is het precies andersom: pMOS in serie, nMOS parallel. Bovenkant en onderkant zijn elkaars spiegelbeeld volgens De Morgan.", "NAND in CMOS: two pMOS in parallel to U_DD, two nMOS in series to ground. For NOR it is exactly the other way round: pMOS in series, nMOS in parallel. The top and bottom are each other’s mirror image by De Morgan."],
      maker: ["pMOS geleidt slechter dan nMOS (gaten bewegen trager dan elektronen), dus pMOS in serie is traag. Daarom heeft NAND de voorkeur boven NOR, en maakt men pMOS vaak twee keer zo breed. Poorten met meer dan vier ingangen worden opgesplitst, omdat lange series te veel weerstand hebben.", "pMOS conducts worse than nMOS (holes move more slowly than electrons), so pMOS in series is slow. That is why NAND is preferred over NOR, and pMOS are often made twice as wide. Gates with more than four inputs are split up, because long series chains have too much resistance."]
    },
    {
      kop: ["Waarom EN duurder is dan NEN", "Why AND costs more than NAND"],
      tekst: ["Een EN-poort kun je niet in één keer bouwen met deze deurtjes: ze keren altijd om. Een EN-poort is dus een NEN-poort met een NIET-poort erachter: 4 + 2 = 6 deurtjes, en twee poorten achter elkaar. Daarom bouwen chipontwerpers zo veel mogelijk met NEN en NOF. Dat klinkt omslachtig, maar twee keer omdraaien heft elkaar op. Met een beetje schuiven verdwijnen de meeste losse NIET-poorten vanzelf, en houd je een kleinere en snellere schakeling over.", "You cannot build an AND gate in one go with these valves: they always invert. So an AND gate is a NAND gate with a NOT gate behind it: 4 + 2 = 6 valves, and two gates in a row. That is why chip designers build as much as possible with NAND and NOR. That sounds roundabout, but inverting twice cancels out. With a little shuffling most separate NOT gates disappear by themselves, and you are left with a smaller and faster circuit."],
      bouwer: ["Een CMOS-poort is altijd omkerend (inverterend). EN = NEN + NIET (6 transistors), OF = NOF + NIET (6). Een opteller wordt daarom vaak in NEN-vorm getekend: minder transistors en minder poortvertraging.", "A CMOS gate is always inverting. AND = NAND + NOT (6 transistors), OR = NOR + NOT (6). That is why an adder is often drawn in NAND form: fewer transistors and less gate delay."],
      maker: ["Ontwerpers werken met een cellenbibliotheek: honderden kant-en-klare cellen zoals NAND2, NOR3, AOI21 (EN-OF-NIET in één cel) en flipflops, elk in meerdere sterktes. Het synthese-programma kiest per plek de cel die past bij oppervlak, snelheid en stroom.", "Designers work with a cell library: hundreds of ready-made cells such as NAND2, NOR3, AOI21 (AND-OR-INVERT in one cell) and flip-flops, each in several strengths. The synthesis program picks the cell for each spot that fits area, speed and power."]
    },
    {
      kop: ["Wanneer is een 1 een 1?", "When is a 1 a 1?"],
      tekst: ["Een draad heeft nooit precies 0 of 5 volt. Daarom spreken chips grenzen af. Bij de poortchips uit je bouwset op 5 volt telt alles vanaf 3,5 volt als 1 en alles tot 1,5 volt als 0. Daartussen is het onzeker. Een chip die op 3,3 volt werkt, geeft dus geen zekere 1 aan zo’n poortchip. Een los pootje dat rond 2,5 volt hangt, geeft daarom een antwoord dat per keer kan verschillen.", "A wire never has exactly 0 or 5 volts. That is why chips agree on limits. With the gate chips from your kit at 5 volts, everything from 3.5 volts counts as 1 and everything up to 1.5 volts as 0. In between is uncertain. So a chip that runs on 3.3 volts does not give such a gate chip a reliable 1. A loose leg hanging around 2.5 volts therefore gives an answer that can differ each time."],
      bouwer: ["De grenzen staan in het gegevensblad: U_IH (vanaf hier hoog) en U_IL (tot hier laag). De uitgang haalt U_OH ≈ 4,9 V en U_OL ≈ 0,1 V. Het verschil tussen wat een uitgang geeft en wat een ingang vraagt heet de ruismarge.", "The limits are in the datasheet: U_IH (high from here) and U_IL (low up to here). The output reaches U_OH ≈ 4.9 V and U_OL ≈ 0.1 V. The difference between what an output gives and what an input needs is called the noise margin."],
      maker: ["74HC op 5 V: U_IH = 0,7 × U_DD = 3,5 V. Een uitgang van 3,3 V haalt dat niet. Oplossingen: een 74HCT-chip (U_IH = 2,0 V, voor oude TTL-niveaus), een niveauomzetter, of de 74HC zelf op 3,3 V voeden. Andersom kan 5 V een ingang van een 3,3-V-chip beschadigen.", "74HC at 5 V: U_IH = 0.7 × U_DD = 3.5 V. An output of 3.3 V does not reach that. Solutions: a 74HCT chip (U_IH = 2.0 V, for old TTL levels), a level shifter, or powering the 74HC itself at 3.3 V. The other way round, 5 V can damage an input of a 3.3 V chip."]
    },
    {
      kop: ["Een ingang mag nooit los", "An input must never float"],
      tekst: ["Een ingang van een poort is een heel klein condensatortje zonder stroomrem. Laat je hem los, dan pikt hij elke storing op en springt hij heen en weer. Soms staan dan beide deurtjes half open en wordt de chip warm. Daarom zet je elke ingang die je niet gebruikt vast aan plus of min. Beweeg je hand maar eens langs een losse ingang: het lampje erachter gaat vaak vanzelf flikkeren.", "An input of a gate is a tiny capacitor without a brake. If you leave it loose, it picks up every disturbance and flips back and forth. Sometimes both valves are then half open and the chip gets warm. That is why you tie every input you do not use firmly to plus or minus. Just move your hand past a loose input: the light behind it often starts to flicker by itself."],
      bouwer: ["Een zwevende ingang (floating input) heeft een onbepaalde spanning. Gebruik een pull-up- of pull-downweerstand, bijvoorbeeld 10 kΩ, of verbind ongebruikte ingangen direct met U_DD of massa. Bij je knopjes deed de stroomrem naar min precies dit.", "A floating input has an undefined voltage. Use a pull-up or pull-down resistor, for example 10 kΩ, or connect unused inputs directly to U_DD or ground. With your buttons, the brake to minus did exactly this."],
      maker: ["De ingangsimpedantie van CMOS is groter dan 10¹² Ω, dus een vinger of een lange draad bepaalt de spanning al. Ingangen hebben beschermdiodes naar U_DD en massa tegen statische ontlading; stroom door die diodes (bijvoorbeeld 5 V op een 3,3-V-chip) kan latch-up veroorzaken: een vaste kortsluiting in de chip.", "The input impedance of CMOS is above 10¹² Ω, so a finger or a long wire already decides the voltage. Inputs have protection diodes to U_DD and ground against static discharge; current through those diodes (for example 5 V on a 3.3 V chip) can cause latch-up: a lasting short circuit inside the chip."]
    },
    {
      kop: ["Stroom alleen bij omschakelen", "Current only when switching"],
      tekst: ["Staat een poort stil, dan is altijd één van de twee soorten deurtjes dicht. Er loopt dan bijna geen stroom. Alleen op het moment dat hij omschakelt, loopt er even stroom om de draad erachter te vullen of te legen. Daarom gebruikt een chip meer stroom naarmate hij sneller tikt. En met een lagere spanning wordt hij veel zuiniger: de helft van de spanning kost maar een kwart van de energie.", "When a gate is still, one of the two kinds of gates is always closed. Almost no current flows then. Only at the moment it switches does current flow briefly to fill or empty the wire behind it. That is why a chip uses more current the faster it ticks. And with a lower voltage it becomes much thriftier: half the voltage costs only a quarter of the energy."],
      bouwer: ["Elke uitgang moet de draden en ingangen erachter opladen: samen werken ze als een klein emmertje (condensator). Het vermogen is dat emmertje keer de spanning in het kwadraat keer hoe vaak hij per seconde schakelt. Twee keer zo snel tikken is twee keer zoveel vermogen; de spanning halveren geeft een kwart. Daarom draaien snelle chips op ongeveer 1 volt in plaats van 5.", "Every output has to charge the wires and inputs behind it: together they act as a small capacitor. The power is that capacitor times the voltage squared times how often it switches per second. Ticking twice as fast is twice the power; halving the voltage gives a quarter. That is why fast chips run at about 1 volt instead of 5."],
      maker: ["Dynamisch vermogen P = α · C · U² · f, met activiteitsfactor α. Daarnaast is er kortsluitstroom tijdens de overgang en lekstroom in rust. Bij 74HC-logica op 5 V met 50 pF belasting op 1 MHz is dat circa 1,25 mW per uitgang. Omdat f ruwweg evenredig is met U, schaalt het vermogen bij spanningsverlaging grofweg met U tot de derde macht: de basis van DVFS.", "Dynamic power P = α · C · U² · f, with activity factor α. On top of that there is short-circuit current during the transition and leakage current at rest. For 74HC logic at 5 V with a 50 pF load at 1 MHz that is about 1.25 mW per output. Because f is roughly proportional to U, power scales roughly with U to the third power when lowering voltage: the basis of DVFS."]
    }
  ],
  proef: {
    w: "cmos",
    kop: ["Proefje: kijk in een NEN-poort", "Try it: look inside a NAND gate"],
    tekst: ["Zet A en B aan of uit. Je ziet welke deurtjes naar de plus en welke naar de min open staan, en wat er op de uitgang komt.", "Switch A and B on or off. You see which valves to plus and which to minus are open, and what appears on the output."],
    opdracht: ["Probeer alle vier de standen van A en B.", "Try all four settings of A and B."]
  },
  vragen: [
    {
      q: ["Het deurtje aan de kant van de min krijgt een 1 op zijn stuurdraad. Wat doet het?", "The valve on the minus side gets a 1 on its control wire. What does it do?"],
      opts: [
        ["Het gaat open", "It opens"],
        ["Het gaat dicht", "It closes"],
        ["Het wordt warm", "It gets warm"],
        ["Het keert de stroom om", "It reverses the current"]
      ],
      a: 0,
      why: ["Het deurtje aan de kant van de min gaat open bij een 1 (n-type).", "The valve on the minus side opens with a 1 (n-type)."]
    },
    {
      q: ["In een NEN-poort is A = 1 en B = 0. Wat is de uitgang?", "In a NAND gate A = 1 and B = 0. What is the output?"],
      opts: [
        ["1", "1"],
        ["0", "0"],
        ["Onzeker", "Uncertain"],
        ["Half", "Half"]
      ],
      a: 0,
      why: ["De weg naar de min is dicht, want B = 0. Het deurtje van B naar de plus staat open.", "The path to minus is closed, because B = 0. B’s valve to plus is open."]
    },
    {
      q: ["Hoeveel stroomdeurtjes heeft een EN-poort in een chip?", "How many valves does an AND gate in a chip have?"],
      opts: [
        ["6", "6"],
        ["4", "4"],
        ["2", "2"],
        ["8", "8"]
      ],
      a: 0,
      why: ["Een NEN-poort van 4 met een NIET-poort van 2 erachter.", "A NAND gate of 4 with a NOT gate of 2 behind it."]
    },
    {
      q: ["Een chip op 3,3 volt stuurt een poortchip op 5 volt aan, die vanaf 3,5 volt een 1 ziet. Wat gebeurt er?", "A 3.3 volt chip drives a 5 volt gate chip that sees a 1 from 3.5 volts. What happens?"],
      opts: [
        ["De poortchip ziet geen zekere 1", "The gate chip does not see a reliable 1"],
        ["Het werkt goed, want 3,3 volt is meer dan de helft", "It works fine, because 3.3 volts is more than half"],
        ["De 3,3-volt-chip gaat kapot door de 5 volt", "The 3.3 volt chip is damaged by the 5 volts"],
        ["De poortchip ziet zeker een 0", "The gate chip surely sees a 0"]
      ],
      a: 0,
      why: ["3,3 volt valt tussen 1,5 en 3,5 volt: het onzekere gebied.", "3.3 volts falls between 1.5 and 3.5 volts: the uncertain zone."]
    }
  ],
  kern: [
    ["In een chip zitten twee soorten stroomdeurtjes: één soort naar plus, één soort naar min.", "A chip has two kinds of valves: one kind to plus, one kind to minus."],
    ["Er is altijd maar één kant open, dus de uitgang is 0 of 1.", "Only one side is ever open, so the output is 0 or 1."],
    ["Een NEN-poort (NAND) is vier deurtjes; een EN-poort (AND) heeft er zes nodig.", "A NAND gate is four valves; an AND gate needs six."]
  ],
  gebouwd: {
    slug: "de-omkeerder",
    wat: ["Bij de omkeerder gebruikte je een NIET-poort: het lampje ging uit als je drukte. Nu kijk je in zo’n poort.", "With the inverter you used a NOT gate: the light went out when you pressed. Now you look inside such a gate."]
  }
});
