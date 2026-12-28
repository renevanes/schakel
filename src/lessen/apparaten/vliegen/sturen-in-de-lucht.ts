import { les } from '../../les.ts';

export default les({
  slug: "app-sturen-in-de-lucht",
  titel: ["Sturen in de lucht", "Steering in the air"],
  doel: ["Ontdek hoe een vliegtuig zonder wielen op de weg toch draait, stijgt en daalt.", "Discover how an aeroplane turns, climbs and descends without wheels on a road."],
  leer: ["Een vliegtuig stuurt met kleine kleppen aan de vleugels en de staart. Elke klep buigt de lucht een beetje, en die duwt het toestel om zijn as. Een bocht maakt het door schuin te gaan hangen.", "An aeroplane steers with small flaps on the wings and the tail. Each one bends the air a little, and that pushes the aircraft around its axis. It makes a turn by leaning over."],
  kaarten: [
    {
      kop: ["Drie manieren om te draaien", "Three ways to turn"],
      tekst: ["Een auto draait alleen naar links of naar rechts. Een vliegtuig kan op drie manieren draaien. Het kan zijn neus op en neer doen, het kan opzij kantelen, en het kan met zijn neus naar links of rechts wijzen. Doe het na met je hand: vingers op en neer, je pols kantelen, en je hand opzij wijzen. Een piloot gebruikt ze vaak tegelijk. De knuppel doet de eerste twee, en met de voeten stuurt hij of zij de neus opzij.", "A car only turns left or right. An aeroplane can turn in three ways. It can move its nose up and down, it can tilt sideways, and it can point its nose left or right. Copy it with your hand: fingers up and down, tilt your wrist, and point your hand sideways. A pilot often uses them together. The stick does the first two, and the feet point the nose sideways."],
      bouwer: ["De drie bewegingen hebben een naam: stampen is de neus op en neer, rollen is opzij kantelen, en gieren is links of rechts wijzen. Dezelfde drie namen gebruik je voor een schip, een drone en een ruimteschip.", "The three movements have names: pitch is the nose up and down, roll is tilting sideways, and yaw is pointing left or right. You use the same three names for a ship, a drone and a spacecraft."],
      maker: ["De drie assen staan loodrecht op elkaar en gaan door het zwaartepunt. Met de drie hoeken (pitch, roll, yaw) ligt de stand van het toestel vast. Een roer ver van het zwaartepunt heeft een lange arm, dus een kleine kracht op de staart geeft al genoeg draaimoment.", "The three axes are at right angles and pass through the centre of gravity. The three angles (pitch, roll, yaw) fix the attitude of the aircraft. A control surface far from the centre of gravity has a long arm, so a small force on the tail already gives enough torque."]
    },
    {
      kop: ["Kleppen die lucht buigen", "Flaps that bend air"],
      tekst: ["Aan de achterrand van de vleugels en de staart zitten kleppen die kunnen draaien. Draait een klep omlaag, dan duwt hij lucht omlaag, en gaat dat stuk van het vliegtuig omhoog. Zulke kleppen heten roeren. De twee aan de vleugels zijn de rolroeren. De ene gaat omhoog als de andere omlaag gaat, en zo kantelt het toestel. Zit je bij het raam achter de vleugel, dan zie je ze in elke bocht bewegen.", "On the back edge of the wings and the tail there are flaps that can turn. If a flap turns down, it pushes air down, and that part of the aeroplane goes up. Such flaps are called control surfaces. The two on the wings are the ailerons. One goes up when the other goes down, and that is how the aircraft tilts. If you sit by the window behind the wing, you can see them move in every turn."],
      bouwer: ["Kantelen naar links of rechts heet rollen, en dat doen de rolroeren. De kleppen op de staart die de neus op en neer laten gaan zijn het hoogteroer. Dat heet stampen. Het staande richtingsroer laat de neus naar links of rechts draaien: gieren. In een bocht gebruikt de piloot ze samen.", "Tilting left or right is called roll, and the ailerons do that. The flaps on the tail that move the nose up and down are the elevator. That is called pitch. The upright rudder turns the nose left or right: yaw. In a turn the pilot uses them together."],
      maker: ["Een roer verandert de kromming van het vleugelprofiel, en daarmee de draagkracht op die plek. De kracht groeit met de snelheid in het kwadraat: op hoge snelheid is een paar graden genoeg, bij het landen moet de uitslag veel groter zijn. De computer past dat vanzelf aan.", "A control surface changes the curve of the wing profile, and so the lift at that spot. The force grows with the speed squared: at high speed a few degrees is enough, when landing the deflection must be much larger. The computer adjusts that by itself."]
    },
    {
      kop: ["Een bocht maak je schuin", "You turn by leaning"],
      tekst: ["Een fietser leunt in de bocht, en een vliegtuig ook. Het kantelt opzij, zodat de vleugels niet meer recht omhoog duwen maar een beetje naar de zijkant. Dat zijwaartse stukje trekt het toestel de bocht door. Er blijft dan minder over om het gewicht te dragen, dus trekt de piloot de neus een beetje omhoog. Dat is waarom jij in een scherpe bocht iets zwaarder in je stoel zit. Een kop thee blijft daarbij gewoon in het kopje.", "A cyclist leans into a bend, and so does an aeroplane. It tilts sideways, so the wings no longer push straight up but a little to the side. That sideways part pulls the aircraft round the bend. Less is then left to carry the weight, so the pilot pulls the nose up a little. That is why you feel slightly heavier in your seat in a tight turn. A cup of tea simply stays in its cup."],
      bouwer: ["Omdat een deel van de draagkracht opzij gaat, blijft er minder over om het gewicht te dragen. De piloot trekt de neus daarom iets op, zodat de vleugel meer lucht omlaag duwt. Anders zou het toestel in elke bocht zakken.", "Because part of the lift goes sideways, less is left to carry the weight. So the pilot raises the nose a little, to make the wing push more air down. Otherwise the aircraft would sink in every turn."],
      maker: ["In een vlakke bocht met hoek φ is de belasting 1 gedeeld door cos φ. Bij 30 graden voel je je 1,15 keer zo zwaar, bij 60 graden precies 2 keer. Verkeersvliegtuigen blijven meestal onder 30 graden, zodat je koffie gewoon in het kopje blijft.", "In a level turn with angle φ the load is 1 divided by cos φ. At 30 degrees you feel 1.15 times as heavy, at 60 degrees exactly 2 times. Airliners usually stay below 30 degrees, so your coffee stays in the cup."]
    },
    {
      kop: ["Van stuur naar roer", "From stick to control surface"],
      tekst: ["In een klein vliegtuig trekt de piloot met kabels aan de kleppen. Bij een groot toestel is de wind daar te sterk voor. Daar gaat een signaal door een draad naar een motor of een pomp, en die beweegt de klep. Zo sturen met signalen heet fly-by-wire. De computer ertussen let mee op: vraagt de piloot iets wat gevaarlijk is, dan houdt hij de klep op tijd tegen. Het signaal gaat wel langs meer wegen, voor als er één draad breekt.", "In a small aeroplane the pilot pulls the flaps with cables. In a big aircraft the wind is too strong for that. There a signal goes through a wire to a motor or a pump, and that moves the flap. Steering with signals like this is called fly-by-wire. The computer in between keeps watch: if the pilot asks for something dangerous, it stops the flap in time. The signal does travel along several routes, in case one wire breaks."],
      bouwer: ["Bij fly-by-wire zit er altijd een computer tussen. Die leest wat de piloot wil, kijkt hoe snel en hoe hoog het toestel vliegt, en rekent uit hoe ver elk roer moet. Zo kan hij ook een stand weigeren die gevaarlijk is.", "With fly-by-wire there is always a computer in between. It reads what the pilot wants, checks how fast and how high the aircraft is, and works out how far each surface must move. That way it can also refuse a dangerous attitude."],
      maker: ["De Airbus A320 was in 1988 het eerste verkeersvliegtuig met volledig digitale besturing. Meerdere computers van verschillende makers rekenen hetzelfde uit en controleren elkaar. De roeren bewegen op oliedruk van zo’n 200 bar, uit drie gescheiden systemen.", "The Airbus A320 was the first airliner with fully digital controls, in 1988. Several computers from different makers work out the same thing and check each other. The surfaces move on oil pressure of about 200 bar, from three separate systems."]
    },
    {
      kop: ["Stabiel als een pijl", "Stable as an arrow"],
      tekst: ["Een pijl met veren aan de achterkant vliegt recht. De staart van een vliegtuig doet hetzelfde. Waait de neus een beetje opzij, dan duwt de wind tegen de staart en draait het toestel vanzelf terug. Dat lukt alleen als het gewicht ver genoeg naar voren zit. Daarom rekent men voor elke vlucht uit waar de koffers en de passagiers komen. In een klein toestel vraagt de piloot soms zelfs of je ergens anders wilt gaan zitten.", "An arrow with feathers at the back flies straight. The tail of an aeroplane does the same. If the nose is blown aside a little, the wind pushes against the tail and the aircraft turns back by itself. This only works if the weight is far enough forward. That is why people work out before every flight where the bags and passengers go. In a small aircraft the pilot sometimes even asks you to sit somewhere else."],
      bouwer: ["Een toestel dat vanzelf terugkomt in zijn stand, heet stabiel. Dat vliegt rustig, maar draait minder graag. Een straaljager is expres bijna niet stabiel, zodat hij heel snel kan wenden. Zonder computer zou geen mens hem recht kunnen houden.", "An aircraft that returns to its attitude by itself is called stable. It flies calmly, but is less eager to turn. A fighter jet is deliberately almost unstable, so it can turn very quickly. Without a computer no human could keep it straight."],
      maker: ["Voor stabiliteit in de lengte ligt het zwaartepunt vóór het punt waar de draagkracht aangrijpt. Daarom rekent de bemanning voor elke vlucht uit waar passagiers, vracht en brandstof zitten. Een instabiele jager corrigeert tientallen keren per seconde met zijn regelcomputer.", "For stability along its length the centre of gravity lies ahead of the point where the lift acts. That is why the crew works out before each flight where passengers, cargo and fuel are. An unstable fighter corrects dozens of times per second with its control computer."]
    }
  ],
  proef: {
    w: "app-sturen-in-de-lucht-p",
    kop: ["Proefje: welk roer beweegt?", "Try it: which surface moves?"],
    tekst: ["De piloot wil iets doen. Kies met welke kleppen dat begint.", "The pilot wants to do something. Choose which flaps start it."],
    opdracht: ["Zet elke beweging bij het goede roer.", "Put each movement with the right control surface."]
  },
  vragen: [
    {
      q: ["Waarom kantelt een vliegtuig in een bocht?", "Why does an aeroplane tilt in a turn?"],
      opts: [
        ["Dan trekt een deel van de draagkracht het opzij", "Then part of the lift pulls it sideways"],
        ["Dan valt de wind van opzij minder hard aan", "Then the side wind hits it less hard"],
        ["Dan zien de passagiers de grond beter", "Then passengers can see the ground better"],
        ["Dan loopt de brandstof naar één kant", "Then the fuel runs to one side"]
      ],
      a: 0,
      why: ["De draagkracht wijst schuin. Het zijwaartse deel trekt het toestel de bocht door.", "The lift points at an angle. The sideways part pulls the aircraft round the turn."]
    },
    {
      q: ["Zet op volgorde wat er gebeurt bij fly-by-wire.", "Put in order what happens with fly-by-wire."],
      opts: [
        ["De piloot beweegt de stuurknuppel", "The pilot moves the control stick"],
        ["Een computer leest dat als signaal", "A computer reads that as a signal"],
        ["De computer rekent uit hoe ver elk roer moet", "The computer works out how far each surface must go"],
        ["Oliedruk beweegt de roeren", "Oil pressure moves the surfaces"],
        ["De lucht duwt het toestel in een andere stand", "The air pushes the aircraft into a new attitude"]
      ],
      why: ["Tussen de hand van de piloot en het roer zit altijd eerst een berekening.", "Between the pilot’s hand and the surface there is always a calculation first."],
      kind: "order"
    },
    {
      q: ["Wat doet de staart van een vliegtuig als de neus opzij waait?", "What does the tail of an aeroplane do when the nose is blown aside?"],
      opts: [
        ["Hij draait het toestel vanzelf terug", "It turns the aircraft back by itself"],
        ["Hij remt het toestel een stuk af", "It slows the aircraft down a lot"],
        ["Hij klapt in om wind te sparen", "It folds in to catch less wind"],
        ["Hij geeft de motoren extra lucht", "It gives the engines extra air"]
      ],
      a: 0,
      why: ["De wind duwt tegen de staart, net als tegen de veren van een pijl. Zo komt de neus weer recht.", "The wind pushes against the tail, just as against the feathers of an arrow. That brings the nose straight again."]
    }
  ],
  kern: [
    ["Een vliegtuig kan stampen, rollen en gieren, en heeft voor elke beweging een eigen roer.", "An aeroplane can pitch, roll and yaw, and has its own control surface for each movement."],
    ["Een bocht maakt het door te kantelen, zodat de draagkracht ook opzij trekt.", "It turns by tilting, so the lift also pulls sideways."],
    ["Bij fly-by-wire rekent een computer uit hoe ver elk roer moet.", "With fly-by-wire a computer works out how far each surface must move."]
  ]
});
