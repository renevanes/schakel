import { les } from '../../les.ts';

export default les({
  slug: "app-het-stroomnet",
  titel: ["Het stroomnet", "The power grid"],
  doel: ["Volg de stroom van de centrale tot je stopcontact, en ontdek waarom hij onderweg op heel hoge spanning gaat.", "Follow the current from the power station to your socket, and discover why it travels at very high voltage on the way."],
  leer: ["Een centrale of windpark maakt stroom. Een transformator zet die op honderdduizenden volt, zodat er weinig verloren gaat in de lange draden. Dichter bij huis zetten andere transformatoren de spanning stap voor stap terug tot 230 volt.", "A power station or wind farm makes electricity. A power transformer puts it at hundreds of thousands of volts, so little is lost in the long wires. Closer to home other power transformers step the voltage back down to 230 volts."],
  kaarten: [
    {
      kop: ["Het grote net", "The big grid"],
      tekst: ["Alle centrales, windparken en zonneparken van een land hangen aan één groot net van draden. Ook alle huizen, fabrieken en treinen. Het net van Nederland is verbonden met de buurlanden, zodat ze elkaar kunnen helpen. Waar jouw stroom precies vandaan komt, kun je dus niet zeggen. Het is als water in een groot meer waar tientallen rivieren op uitkomen: wat je eruit schept, is van allemaal een beetje.", "All the power stations, wind farms and solar parks of a country hang on one big network of wires. So do all the houses, factories and trains. The Dutch grid is connected to the neighbouring countries, so they can help each other. So you cannot say where exactly your electricity comes from. It is like water in a big lake fed by dozens of rivers: what you scoop out is a bit of all of them."],
      bouwer: ["Het hoogspanningsnet is de snelweg, het middenspanningsnet de provinciale weg en het laagspanningsnet de straat. Voor elk deel zorgt een netbeheerder voor het onderhoud.", "The high-voltage grid is the motorway, the medium-voltage grid the regional road and the low-voltage grid the street. A grid operator takes care of the maintenance of each part."],
      maker: ["Heel continentaal Europa draait in de pas op dezelfde 50 hertz, van Portugal tot Turkije. Elke generator op het net draait precies even snel mee.", "All of continental Europe runs in step on the same 50 hertz, from Portugal to Turkey. Every generator on the grid turns along at exactly the same speed."]
    },
    {
      kop: ["Waarom zo hoog", "Why so high"],
      tekst: ["Elke draad remt de stroom een beetje af, en dat wordt warmte die verloren gaat. Hoe meer stroom, hoe meer verlies. Daarom stuurt het net de energie met heel hoge spanning en weinig stroom: dan blijft er meer over. Daarom hangen die draden zo hoog en aan lange glazen of stenen schijven: bij zo’n spanning kan de stroom overspringen als je te dichtbij komt. Blijf er dus altijd ver vandaan, ook met een vlieger.", "Every wire brakes the current a little, and that becomes heat that is lost. The more current, the more loss. That is why the grid sends the energy with very high voltage and little current: then more is left over. That is why those wires hang so high, on long glass or ceramic discs: at such a voltage the current can jump across if you come too close. So always stay well away, with a kite too."],
      bouwer: ["Vermogen is spanning maal stroom. Tien keer hogere spanning betekent tien keer minder stroom voor hetzelfde vermogen. Het verlies in de draad gaat met de stroom in het kwadraat: honderd keer minder.", "Power is voltage times current. Ten times higher voltage means ten times less current for the same power. The loss in the wire goes with the current squared: a hundred times less."],
      maker: ["De grote lijnen in Nederland werken op 380 000 en 220 000 volt. Toch gaat van alle stroom nog een paar procent onderweg verloren, vooral in de laatste kilometers naar huis.", "The big lines in the Netherlands work at 380,000 and 220,000 volts. Still, a few percent of all electricity is lost on the way, mostly in the last kilometres to the home."]
    },
    {
      kop: ["Stap voor stap omlaag", "Step by step down"],
      tekst: ["In een hoogspanningsstation zet een grote transformator de spanning omlaag voor de regio. In een groen huisje in je wijk zet een kleinere transformator hem nog verder omlaag. Uit dat huisje lopen kabels onder de stoep naar de huizen. Loop je er langs, dan hoor je het soms zacht zoemen. Zo wordt de spanning in een paar trappen kleiner, tot hij geschikt is voor je stopcontact.", "In a high-voltage substation a big power transformer steps the voltage down for the region. In a small green building in your neighbourhood a smaller power transformer steps it down further. From that building cables run under the pavement to the houses. If you walk past, you sometimes hear it humming softly. So the voltage gets lower in a few steps, until it suits your socket."],
      bouwer: ["Zo’n wijkstation zet ongeveer 10 000 volt om naar 400 volt tussen de fasen en 230 volt per fase. Eén station voedt een paar honderd huizen.", "Such a neighbourhood station converts about 10,000 volts to 400 volts between the phases and 230 volts per phase. One station feeds a few hundred houses."],
      maker: ["Het net heeft drie fasen, elk een derde golf verschoven. Een huis krijgt er meestal één; een fornuis of laadpaal kan er drie gebruiken voor meer vermogen.", "The grid has three phases, each shifted by a third of a wave. A house usually gets one; a cooker or charging point can use three for more power."]
    },
    {
      kop: ["Waar de stroom vandaan komt", "Where the electricity comes from"],
      tekst: ["Vroeger kwam bijna alle stroom uit centrales die kolen of gas verbrandden. Nu komt steeds meer uit wind en zon. In Nederland komt inmiddels ongeveer de helft van alle stroom uit wind en zon. Dat wisselt wel sterk: op een winderige zonnige dag is het soms bijna alles, op een donkere windstille avond bijna niets. Dan springen gascentrales bij, of komt er stroom uit een buurland.", "In the past almost all electricity came from power stations that burned coal or gas. Now more and more comes from wind and sun. In the Netherlands about half of all electricity now comes from wind and sun. It does vary a lot: on a windy sunny day it is sometimes almost everything, on a dark still evening almost nothing. Then gas power stations step in, or power comes from a neighbouring country."],
      bouwer: ["Een gascentrale verbrandt gas om water te koken; de stoom laat een turbine draaien, en die een generator. Een windmolen laat de wind de generator direct draaien. Een zonnepaneel heeft geen draaiend deel.", "A gas power station burns gas to boil water; the steam turns a turbine, and that turns a generator. A wind turbine lets the wind turn the generator directly. A solar panel has no turning part."],
      maker: ["Een kerncentrale doet hetzelfde als een gascentrale, maar maakt de warmte door atomen te splijten. Bij een gas- of kolencentrale gaat meer dan de helft van de warmte verloren in koelwater en lucht.", "A nuclear power station does the same as a gas power station, but makes the heat by splitting atoms. In a gas or coal power station more than half of the heat is lost in cooling water and air."]
    },
    {
      kop: ["Een vol net", "A full grid"],
      tekst: ["Op sommige plekken in Nederland is het net vol: de draden en stations kunnen niet meer stroom aan. Dan moet een nieuw bedrijf of zonnepark wachten tot er dikkere kabels liggen. Dat duurt jaren. Het is als een snelweg in de spits: de weg is er, maar er kan niemand meer bij. Buiten de spits is er vaak nog wel ruimte, dus het helpt als niet iedereen op hetzelfde moment stroom wil.", "In some places in the Netherlands the grid is full: the wires and stations cannot handle more current. Then a new company or solar park has to wait until thicker cables are laid. That takes years. It is like a motorway at rush hour: the road is there, but nobody else fits on. Outside rush hour there is often still room, so it helps if not everyone wants power at the same moment."],
      bouwer: ["Dat komt doordat iedereen tegelijk meer stroom wil gebruiken en leveren: laadpalen, warmtepompen, zonnepanelen. Het net is gebouwd voor minder.", "That is because everyone wants to use and deliver more electricity at the same time: charging points, heat pumps, solar panels. The grid was built for less."],
      maker: ["Het probleem is vooral de piek: op een zonnige middag of een koude avond. Wie zijn gebruik naar een rustiger moment schuift, helpt het net zonder dat er nieuwe kabels nodig zijn.", "The problem is mainly the peak: on a sunny afternoon or a cold evening. Whoever shifts their use to a quieter moment helps the grid without new cables being needed."]
    },
    {
      kop: ["Wie wat doet", "Who does what"],
      tekst: ["Het stroomnet heeft verschillende eigenaars. Eén bedrijf beheert de grote hoogspanningslijnen door het hele land en houdt het hele net in balans. Regionale bedrijven beheren de kabels naar wijken en huizen. Dan zijn er nog de leveranciers: die verkopen je de stroom en sturen de rekening, maar bezitten geen kabels. Wissel je van leverancier, dan blijft je kabel gewoon dezelfde.", "The power grid has different owners. One company manages the large high-voltage lines across the whole country and keeps the whole grid in balance. Regional companies manage the cables to neighbourhoods and homes. Then there are the suppliers: they sell you the electricity and send the bill, but own no cables. If you switch supplier, your cable simply stays the same."],
      bouwer: ["In Nederland is TenneT de landelijke netbeheerder. Regionale netbeheerders zijn onder andere Liander, Stedin en Enexis. Omdat er maar één net per plek is, mogen zij geen winst maken zoals een gewoon bedrijf: een toezichthouder bepaalt wat ze mogen rekenen.", "In the Netherlands TenneT is the national grid operator. Regional grid operators include Liander, Stedin and Enexis. Because there is only one grid per place, they may not make a profit like an ordinary company: a regulator decides what they may charge."],
      maker: ["TenneT is transmissiesysteembeheerder (TSO) voor 110 kilovolt en hoger en balanceringsverantwoordelijk voor het hele land; regionale netbeheerders (DSO’s) beheren tot 50 kilovolt. De ACM stelt de tarieven vast. Leveranciers en grote gebruikers zijn programmaverantwoordelijk: ze moeten vooraf melden hoeveel ze afnemen en invoeden, en betalen voor afwijkingen.", "TenneT is transmission system operator (TSO) for 110 kilovolts and above and responsible for balancing the whole country; regional grid operators (DSOs) manage up to 50 kilovolts. The ACM regulator sets the tariffs. Suppliers and large users are balance responsible: they must announce in advance how much they take and feed in, and pay for deviations."]
    },
    {
      kop: ["Als de stroom uitvalt", "When the power fails"],
      tekst: ["Meestal valt de stroom uit doordat ergens een kabel kapot gaat, bijvoorbeeld door een graafmachine. Dan zit alleen een wijk zonder stroom, tot monteurs de stroom via een andere weg hebben omgeleid, vaak binnen een uur of twee. Heel zelden valt een groot deel van het net tegelijk uit. Dan moet het stap voor stap weer worden opgestart, omdat alles tegelijk aanzetten te veel vraagt.", "Usually the power fails because a cable breaks somewhere, for example because of an excavator. Then only a neighbourhood is without power, until technicians have rerouted the power another way, often within an hour or two. Very rarely a large part of the grid fails at once. Then it has to be restarted step by step, because switching everything on at once asks too much."],
      bouwer: ["Een paar centrales kunnen zonder stroom van buiten opstarten, bijvoorbeeld met een eigen dieselmotor. Die zetten eerst een klein eiland onder spanning, waarna steeds meer centrales en wijken worden bijgeschakeld.", "A few power stations can start without power from outside, for example with their own diesel engine. They first energise a small island, after which more and more power stations and neighbourhoods are connected."],
      maker: ["Dit heet een zwartstart; netbeheerders hebben contracten met centrales die het kunnen. Nederlandse huishoudens zaten gemiddeld zo’n 20 tot 25 minuten per jaar zonder stroom, een van de laagste waarden in Europa, doordat bijna alle kabels ondergronds liggen. In april 2025 viel het net op het Iberisch schiereiland een groot deel van de dag uit.", "This is called a black start; grid operators have contracts with power stations that can do it. Dutch households were without power on average about 20 to 25 minutes a year, one of the lowest values in Europe, because almost all cables are underground. In April 2025 the grid on the Iberian Peninsula failed for much of the day."]
    }
  ],
  proef: {
    w: "netKeten",
    kop: ["Volg de stroom", "Follow the electricity"],
    tekst: ["Zet de stappen in de volgorde waarin de stroom van de centrale naar je stopcontact gaat.", "Put the steps in the order in which the electricity goes from the power station to your socket."],
    opdracht: ["Zet alle zes de stappen in de goede volgorde.", "Put all six steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom gaat stroom over lange afstand op heel hoge spanning?", "Why does electricity travel long distances at very high voltage?"],
      opts: [
        ["Dan is er minder stroom nodig en gaat er minder verloren", "Then less current is needed and less is lost"],
        ["Dan gaat de stroom sneller en is hij eerder bij je huis", "Then the current goes faster and reaches your house sooner"],
        ["Dan is hij veiliger voor wie onder de draden loopt", "Then it is safer for people walking under the wires"],
        ["Dan kunnen vogels niet meer op de draden zitten", "Then birds can no longer sit on the wires"]
      ],
      a: 0,
      why: ["Het verlies in de draad groeit met de stroom.", "The loss in the wire grows with the current."]
    },
    {
      q: ["Wat doet het groene huisje in je wijk?", "What does the small green building in your neighbourhood do?"],
      opts: [
        ["Het zet de spanning omlaag voor de huizen", "It steps the voltage down for the houses"],
        ["Het maakt stroom", "It makes electricity"],
        ["Het bewaart stroom voor de nacht", "It stores electricity for the night"],
        ["Het telt wat elk huis gebruikt", "It counts what each house uses"]
      ],
      a: 0,
      why: ["Er staat een transformator in.", "There is a power transformer in it."]
    },
    {
      q: ["Waarom moeten sommige nieuwe bedrijven wachten op een aansluiting?", "Why do some new companies have to wait for a connection?"],
      opts: [
        ["Het net kan daar niet meer stroom aan", "The grid there cannot handle more current"],
        ["Er is te weinig stroom in het land", "There is too little electricity in the country"],
        ["Stroom is te duur", "Electricity is too expensive"],
        ["Ze hebben geen stopcontact", "They have no socket"]
      ],
      a: 0,
      why: ["Dikkere kabels en nieuwe stations leggen duurt jaren.", "Laying thicker cables and new stations takes years."]
    }
  ],
  kern: [
    ["Over lange afstand gaat stroom op heel hoge spanning, zodat er weinig verloren gaat.", "Over long distances electricity travels at very high voltage, so little is lost."],
    ["Transformatoren zetten de spanning stap voor stap omlaag tot 230 volt.", "Power transformers step the voltage down step by step to 230 volts."],
    ["Een vol net kan niet meer stroom aan tot er dikkere kabels liggen.", "A full grid cannot handle more current until thicker cables are laid."]
  ]
});
