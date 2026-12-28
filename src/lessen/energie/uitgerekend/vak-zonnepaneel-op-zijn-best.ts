import { les } from '../../les.ts';

export default les({
  slug: "app-vak-zonnepaneel-op-zijn-best",
  titel: ["Het beste punt van een zonnepaneel", "The best point of a solar panel"],
  doel: ["Ontdek waarom een zonnepaneel bij één bepaalde spanning het meeste levert, en hoe de omvormer dat punt steeds opzoekt.", "Discover why a solar panel delivers the most at one particular voltage, and how the inverter keeps looking for that point."],
  leer: ["Een zonnepaneel levert bij lage spanning veel stroom en bij hoge spanning bijna geen. Het vermogen, spanning maal stroom, is het grootst op één punt ertussen, en de omvormer zoekt dat punt de hele dag op.", "A solar panel delivers a lot of current at low voltage and hardly any at high voltage. The power, voltage times current, is greatest at one point in between, and the inverter looks for that point all day."],
  kaarten: [
    {
      kop: ["Spanning of stroom", "Voltage or current"],
      tekst: ["Sluit je een zonnepaneel nergens op aan, dan geeft het zijn hoogste spanning, zo’n 45 volt, maar er loopt geen stroom. Sluit je het kort, dan loopt de meeste stroom, zo’n 10 ampère, maar is de spanning nul. In allebei de gevallen is het vermogen nul. Het nuttige werk zit ertussenin. Het is als fietsen in de verkeerde versnelling: te licht of te zwaar, allebei kom je niet vooruit.", "If you connect a solar panel to nothing, it gives its highest voltage, about 45 volts, but no current flows. If you short it, the most current flows, about 10 amps, but the voltage is zero. In both cases the power is zero. The useful work lies in between. It is like cycling in the wrong gear: too light or too heavy, either way you get nowhere."],
      bouwer: ["De hoogste spanning heet de openklemspanning, de grootste stroom de kortsluitstroom. Daartussen loopt een lijn: eerst blijft de stroom bijna gelijk, dan zakt hij snel naar nul. Vermogen is op elk punt spanning maal stroom.", "The highest voltage is called the open-circuit voltage, the largest current the short-circuit current. In between runs a line: first the current stays almost the same, then it drops quickly to zero. Power at every point is voltage times current."],
      maker: ["De stroom is evenredig met hoeveel licht er valt, de spanning groeit maar weinig met meer licht. Bij halve zon halveert de stroom ongeveer, terwijl de spanning bijna gelijk blijft.", "The current is proportional to how much light falls on it, the voltage grows only a little with more light. In half sun the current roughly halves, while the voltage stays almost the same."]
    },
    {
      kop: ["Het beste punt", "The best point"],
      tekst: ["Ergens op die lijn is spanning maal stroom het grootst. Bij een paneel van 300 watt ligt dat rond 34 volt en 9 ampère: 306 watt. Bij een hogere spanning zakt de stroom zo snel dat het vermogen weer kleiner wordt; bij een lagere spanning win je bijna geen stroom erbij. Je kunt het zien als de top van een heuvel: loop je van daaruit een stap naar links of naar rechts, dan ga je altijd omlaag.", "Somewhere on that line voltage times current is greatest. For a 300 watt panel that is around 34 volts and 9 amps: 306 watts. At a higher voltage the current drops so fast that the power gets smaller again; at a lower voltage you hardly gain any current. You can see it as the top of a hill: if you take a step left or right from there, you always go down."],
      bouwer: ["Dat punt heet het punt van maximaal vermogen (maximum power point). Het ligt meestal bij zo’n 75 tot 80 procent van de openklemspanning. Het vermogen dat op het etiket staat, is gemeten op dat punt, in fel licht en bij 25 graden.", "That point is called the maximum power point. It usually lies at about 75 to 80 percent of the open-circuit voltage. The power on the label is measured at that point, in bright light and at 25 degrees."],
      maker: ["Die meting heet de standaardtestconditie: 1000 watt licht per vierkante meter, 25 graden. Op een gewone zomerdag haalt een paneel dat zelden, omdat het in de zon veel warmer wordt dan 25 graden.", "That measurement is called the standard test condition: 1000 watts of light per square metre, 25 degrees. On an ordinary summer day a panel rarely reaches that, because it gets much warmer than 25 degrees in the sun."]
    },
    {
      kop: ["De omvormer zoekt mee", "The inverter keeps searching"],
      tekst: ["Het beste punt verschuift steeds: als er een wolk voorbij komt, als het paneel warm wordt, en in de loop van de dag. Daarom zoekt de omvormer het steeds opnieuw. Hij verandert de spanning een klein beetje en kijkt of het vermogen groter of kleiner wordt. Groter? Dan nog een stapje die kant op. Kleiner? Dan de andere kant op. Zo vindt hij de top zonder de weg te kennen.", "The best point keeps shifting: when a cloud passes, when the panel gets warm, and over the course of the day. That is why the inverter keeps looking for it. It changes the voltage a tiny bit and checks whether the power gets bigger or smaller. Bigger? Then another step that way. Smaller? Then the other way. That is how it finds the top without knowing the way."],
      bouwer: ["Dit heet MPPT: het punt van maximaal vermogen volgen. De eenvoudige manier heet verstoren en kijken (perturb and observe). De omvormer doet dat vele keren per seconde.", "This is called MPPT: maximum power point tracking. The simple way is called perturb and observe. The inverter does this many times per second."],
      maker: ["Zo’n zoeker kan vast komen te zitten op een kleiner bergje als een deel van de panelen in de schaduw ligt: dan heeft de lijn meerdere toppen. Goede omvormers vegen daarom af en toe de hele lijn af om de echte top te vinden.", "Such a searcher can get stuck on a smaller hill when some of the panels are in the shade: then the line has several peaks. Good inverters therefore sweep the whole line now and then to find the real peak."]
    },
    {
      kop: ["Warmte en schaduw", "Heat and shade"],
      tekst: ["Een paneel levert minder als het warm is: elke graad warmer kost zo’n 0,35 procent. Op een hete dag is een paneel al snel 60 graden, en levert het zo’n 12 procent minder dan op het etiket staat. Schaduw is nog erger: de cellen staan achter elkaar, dus één cel in de schaduw remt de hele rij. Een schoorsteen of een boom kan dus veel meer kosten dan je op het oog zou denken.", "A panel delivers less when it is warm: every degree warmer costs about 0.35 percent. On a hot day a panel easily reaches 60 degrees, and delivers about 12 percent less than the label says. Shade is even worse: the cells are in a row, so one cell in the shade holds back the whole row. So a chimney or a tree can cost much more than you would think at a glance."],
      bouwer: ["In elk paneel zitten daarom meestal drie omloopdiodes, elk over een derde van de cellen. Ligt een cel in de schaduw, dan stroomt de stroom via de diode om dat stuk heen, en verlies je een derde in plaats van alles.", "That is why every panel usually contains three bypass diodes, each across a third of the cells. If a cell is in the shade, the current flows around that part via the diode, and you lose a third instead of everything."],
      maker: ["Een cel in de schaduw die de stroom van de rest moet dragen, wordt zelf een weerstand en kan heel heet worden (hotspot). De omloopdiodes voorkomen dat. Bij veel schaduw helpen optimizers per paneel, die elk paneel apart op zijn beste punt houden.", "A shaded cell that has to carry the current of the rest becomes a resistor itself and can get very hot (hotspot). The bypass diodes prevent that. With a lot of shade, optimisers per panel help, keeping every panel at its own best point."]
    },
    {
      kop: ["Van gelijkstroom naar het net", "From direct current to the grid"],
      tekst: ["Panelen geven gelijkstroom, het stopcontact wisselstroom. De omvormer zet de ene om in de andere, precies in de maat met het net: 50 keer per seconde heen en weer. Valt het net weg, dan stopt de omvormer meteen. Anders zou er spanning staan op draden waar een monteur aan werkt. Je kunt een huis met panelen dus niet zomaar verlichten bij een stroomstoring, al schijnt de zon volop.", "Panels give direct current, the socket alternating current. The inverter turns one into the other, exactly in step with the grid: back and forth 50 times per second. If the grid goes down, the inverter stops straight away. Otherwise there would be voltage on wires a technician is working on. So you cannot simply light a house with panels during a power cut, even in full sun."],
      bouwer: ["De omvormer schakelt de gelijkspanning met PWM zo, dat er na een filter een nette sinus van 230 volt uitkomt. Hij meet het net voortdurend, en schakelt binnen een paar seconden af als het wegvalt.", "The inverter switches the direct voltage with PWM so that a neat 230 volt sine wave comes out after a filter. It measures the grid continuously, and switches off within a few seconds if it goes down."],
      maker: ["Als veel panelen in één straat tegelijk terugleveren, stijgt de spanning op het net. Komt hij boven 253 volt (10 procent boven 230), dan moet de omvormer afschakelen. Daarom valt een omvormer op een zonnige middag soms even uit.", "When many panels in one street feed back at the same time, the voltage on the grid rises. If it goes above 253 volts (10 percent above 230), the inverter has to switch off. That is why an inverter sometimes drops out briefly on a sunny afternoon."]
    },
    {
      kop: ["Elk paneel zijn eigen beste punt", "Each panel its own best point"],
      tekst: ["Panelen hangen meestal achter elkaar aan één omvormer, die voor de hele rij het beste punt zoekt. Maar ligt er schaduw op één paneel, of staan panelen op twee kanten van het dak, dan heeft niet elk paneel hetzelfde beste punt. Daarom kun je per paneel een klein kastje plaatsen dat voor dat ene paneel het beste punt zoekt, of zelfs per paneel een kleine omvormer.", "Panels usually hang in a row on one inverter, which looks for the best point for the whole row. But if there is shade on one panel, or panels are on two sides of the roof, not every panel has the same best point. That is why you can fit a small box per panel that finds the best point for that one panel, or even a small inverter per panel."],
      bouwer: ["Die kastjes heten optimizers, de kleine omvormers micro-omvormers. Ze laten ook per paneel zien wat het levert, zodat je een kapot paneel snel vindt. Zonder schaduw leveren ze weinig extra op en kosten ze meer.", "Those boxes are called optimisers, the small inverters micro-inverters. They also show per panel what it delivers, so you find a broken panel quickly. Without shade they add little and cost more."],
      maker: ["Een optimizer is een gelijkspanningsomzetter met eigen MPPT per paneel; de stringomvormer werkt dan op een vaste spanning. Micro-omvormers zetten per paneel direct om naar 230 volt wisselspanning. Bij gedeeltelijke schaduw kan het jaaropbrengstverschil 5 tot 25 procent zijn; zonder schaduw is het verschil vaak 1 tot 3 procent.", "An optimiser is a DC-DC converter with its own MPPT per panel; the string inverter then works at a fixed voltage. Micro-inverters convert each panel directly to 230 volts AC. With partial shade the difference in annual yield can be 5 to 25 percent; without shade it is often 1 to 3 percent."]
    }
  ],
  proef: {
    w: "paneelPunt",
    kop: ["Proefje: zoek het beste punt", "Try it: find the best point"],
    tekst: ["Vier punten op de lijn van een zonnepaneel. Reken bij elk punt uit hoeveel watt het paneel levert: spanning maal stroom.", "Four points on the line of a solar panel. At each point work out how many watts the panel delivers: voltage times current."],
    opdracht: ["Reken alle vier de punten goed uit.", "Work out all four points correctly."]
  },
  vragen: [
    {
      q: ["Hoeveel vermogen levert een zonnepaneel als je het kortsluit?", "How much power does a solar panel deliver if you short it?"],
      opts: [
        ["Niets, want de spanning is nul", "Nothing, because the voltage is zero"],
        ["Het meeste, want de stroom is het grootst", "The most, because the current is greatest"],
        ["Precies wat er op het etiket staat", "Exactly what is on the label"],
        ["De helft van het etiket", "Half of the label"]
      ],
      a: 0,
      why: ["Vermogen is spanning maal stroom, en nul maal iets is nul.", "Power is voltage times current, and zero times anything is zero."]
    },
    {
      q: ["Hoe vindt een omvormer het beste punt?", "How does an inverter find the best point?"],
      opts: [
        ["Met kleine stapjes in de spanning", "With small steps in the voltage"],
        ["Hij leest het van het etiket af", "It reads it off the label"],
        ["Hij kiest altijd de hoogste spanning", "It always picks the highest voltage"],
        ["Hij vraagt het steeds aan het net", "It keeps asking the grid"]
      ],
      a: 0,
      why: ["Steeds een stapje, en de kant op waar het vermogen groter wordt.", "One step at a time, in the direction where the power gets bigger."]
    },
    {
      q: ["Een paneel is 60 graden in plaats van 25. Hoeveel minder levert het ongeveer?", "A panel is at 60 degrees instead of 25. About how much less does it deliver?"],
      opts: [
        ["Zo’n 12 procent", "About 12 percent"],
        ["Zo’n 60 procent", "About 60 percent"],
        ["Niets minder", "Nothing less"],
        ["Zo’n 1 procent", "About 1 percent"]
      ],
      a: 0,
      why: ["35 graden warmer maal 0,35 procent per graad is ruim 12 procent.", "35 degrees warmer times 0.35 percent per degree is just over 12 percent."]
    },
    {
      q: ["Wat kost een zonnepaneel vermogen?", "What costs a solar panel power?"],
      opts: [
        ["Een heet paneel op een zomerdag", "A hot panel on a summer day"],
        ["Eén cel in de schaduw", "One cell in the shade"],
        ["Een omvormer die naast het beste punt zit", "An inverter that sits next to the best point"],
        ["Een koude, heldere winterochtend", "A cold, clear winter morning"]
      ],
      a: [0, 1, 2],
      why: ["Warmte, schaduw en een verkeerd punt kosten vermogen; kou juist niet: een koud paneel geeft iets meer spanning.", "Heat, shade and a wrong point cost power; cold does not: a cold panel gives a little more voltage."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een zonnepaneel levert het meeste op één punt, waar spanning maal stroom het grootst is.", "A solar panel delivers the most at one point, where voltage times current is greatest."],
    ["De omvormer zoekt dat punt steeds opnieuw met kleine stapjes.", "The inverter keeps looking for that point with small steps."],
    ["Warmte en schaduw kosten vermogen; omloopdiodes beperken het verlies door schaduw.", "Heat and shade cost power; bypass diodes limit the loss from shade."]
  ]
});
