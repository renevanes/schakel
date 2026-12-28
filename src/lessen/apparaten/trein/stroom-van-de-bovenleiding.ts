import { les } from '../../les.ts';

export default les({
  slug: "app-stroom-van-de-bovenleiding",
  titel: ["Stroom van de bovenleiding", "Power from the overhead line"],
  doel: ["Ontdek hoe een rijdende trein stroom pakt van een draad, en hoe die stroom weer terug naar huis komt.", "Discover how a moving train takes power from a wire, and how that current gets back home."],
  leer: ["Een elektrische trein heeft geen volle accu nodig: hij pakt onderweg stroom van een draad boven het spoor. Een beugel op het dak glijdt daarlangs. De stroom gaat door de motoren en via de wielen en de rails terug. Remt de trein, dan werken de motoren als dynamo.", "An electric train does not need a full battery: it takes power along the way from a wire above the track. An arm on the roof slides along it. The current goes through the motors and back through the wheels and the rails. When the train brakes, the motors work as dynamos."],
  kaarten: [
    {
      kop: ["Een stopcontact van honderden kilometers", "A socket hundreds of kilometres long"],
      tekst: ["Een auto neemt zijn energie mee, een elektrische trein niet. Boven het spoor hangt een koperen draad waar altijd spanning op staat: de bovenleiding. De trein duwt er een beugel tegenaan en rijdt eronderdoor. Zo scheelt hij een heleboel gewicht en hoeft hij nooit te laden. Eén elektrische trein trekt al snel zoveel stroom als honderden huizen samen, dus een accu daarvoor zou enorm zijn. Voor korte zijlijntjes bestaan er wel treinen met een accu.", "A car takes its energy along, an electric train does not. Above the track hangs a copper wire that always has voltage on it: the overhead line. The train pushes an arm against it and drives along underneath. That saves a lot of weight, and it never has to charge. One electric train easily draws as much power as hundreds of homes together, so a battery for that would be enormous. For short branch lines there are trains with a battery, though."],
      bouwer: ["Die beugel heet een stroomafnemer (pantograaf). Bovenop ligt een strip van koolstof, want dat glijdt goed en slijt zelf in plaats van de draad. In Nederland staat er meestal 1.500 volt gelijkstroom op. De hogesnelheidslijn en de Betuweroute hebben 25.000 volt wisselstroom.", "That arm is called a pantograph. On top lies a strip of carbon, because it slides well and wears itself instead of the wire. In the Netherlands there is usually 1,500 volts of direct current on it. The high-speed line and the freight line to Germany have 25,000 volts of alternating current."],
      maker: ["Een lange trein die optrekt, vraagt zo’n 6 megawatt. Bij 1.500 volt is dat 4.000 ampère, bij 25.000 volt maar 240. Het verlies in de draad gaat met de stroom in het kwadraat, dus bij dezelfde draad bijna 280 keer zo weinig. Daarom kan de 25.000-voltdraad dunner en mogen de voedingspunten veel verder uit elkaar.", "A long train pulling away asks for about 6 megawatts. At 1,500 volts that is 4,000 amperes, at 25,000 volts only 240. The loss in the wire goes with the square of the current, so with the same wire almost 280 times less. That is why the 25,000-volt wire can be thinner and the feeding points much further apart."]
    },
    {
      kop: ["De weg terug", "The way back"],
      tekst: ["Stroom loopt altijd in een kring. Hij komt binnen via de draad, gaat door de motor en moet dan terug. Dat doet hij door de stalen wielen naar de rails. Langs het spoor staan gebouwtjes die de draad voeden. Daar komt de stroom ook weer aan. Eén draad en één spoor zijn dus genoeg. Daarom hebben trams dezelfde opzet. Een bus op rubberen banden kan het niet zo doen, en heeft dus twee draden nodig.", "Current always runs in a loop. It comes in through the wire, goes through the motor and then has to return. It does that through the steel wheels to the rails. Along the track stand small buildings that feed the wire. That is where the current arrives again too. So one wire and one track are enough. That is why trams use the same set-up. A bus on rubber tyres cannot do it like this, and so needs two wires."],
      bouwer: ["Zo’n gebouwtje heet een onderstation. Het maakt van de hoge wisselspanning van het gewone stroomnet 1.500 volt gelijkstroom. Er staat er om de paar kilometer één. Een trein krijgt meestal stroom van twee kanten tegelijk: van het station voor hem en van dat achter hem.", "Such a building is called a substation. It turns the high alternating voltage of the ordinary grid into 1,500 volts of direct current. There is one every few kilometres. A train usually gets power from two sides at once: from the station ahead and from the one behind."],
      maker: ["Een deel van de terugstroom lekt vanuit de rails de grond in en zoekt een pad door buizen en wapening. Waar gelijkstroom zo’n buis weer verlaat, lost het metaal langzaam op. Eén ampère haalt in een jaar ruim 9 kilo ijzer weg. Daarom liggen rails op isolerende kussentjes en krijgen buizen vlak bij het spoor extra bescherming.", "Part of the return current leaks from the rails into the ground and finds a path through pipes and reinforcement. Where direct current leaves such a pipe again, the metal slowly dissolves. One ampere removes over 9 kilos of iron in a year. That is why rails lie on insulating pads and pipes near the track get extra protection."]
    },
    {
      kop: ["Waarom de draad zigzagt", "Why the wire zigzags"],
      tekst: ["Kijk eens langs een lang recht stuk spoor omhoog. De draad hangt niet recht boven het midden: hij gaat een beetje heen en weer. Zou hij recht hangen, dan slijt er een diepe gleuf in de beugel. Nu veegt de draad over de hele strip en slijt die netjes gelijk af. Je ziet het goed als je in de trein zit en naar de draad van het spoor naast je kijkt: hij lijkt rustig van links naar rechts te schuiven.", "Look up along a long straight piece of track. The wire does not hang straight above the middle: it goes back and forth a little. If it hung straight, it would wear a deep groove in the arm. Now the wire sweeps across the whole strip, which wears down evenly. You can see it well if you sit in a train and look at the wire of the track next to you: it seems to slide calmly from left to right."],
      bouwer: ["De draad moet ook strak en vlak hangen. Daarom draagt een tweede kabel erboven hem met kleine hangertjes, en trekken gewichten bij de masten hem strak. Koper zet uit als het warm wordt. Dan zakken de gewichten iets, en blijft de draad toch gespannen.", "The wire must also hang tight and level. So a second cable above carries it with small hangers, and weights at the masts pull it tight. Copper expands when it gets warm. The weights then drop a little, and the wire still stays taut."],
      maker: ["Koper zet 17 miljoenste deel uit per graad. Een stuk van 750 meter wordt tussen −10 en 40 graden dus bijna 64 centimeter langer. Een duw tegen de draad loopt als golf vooruit met √(spankracht gedeeld door massa per meter). Rijdt de trein bijna zo snel als die golf, dan danst de draad en springen er vonken over.", "Copper expands by 17 millionths per degree. So a piece of 750 metres gets almost 64 centimetres longer between −10 and 40 degrees. A push against the wire runs ahead as a wave at √(tension divided by mass per metre). If the train goes almost as fast as that wave, the wire dances and sparks jump across."]
    },
    {
      kop: ["Remmen geeft stroom terug", "Braking gives power back"],
      tekst: ["Een trein die remt, hoeft zijn vaart niet weg te gooien. De motoren gaan dan als dynamo werken. Ze maken stroom en remmen de wielen af. Die stroom gaat terug de draad in, en een andere trein in de buurt gebruikt hem om op te trekken. Zo rijdt de een op de rem van de ander. Is er niemand in de buurt die trekt, dan gaat de energie toch verloren, als warmte. Daarom helpt het als treinen op een druk traject tegelijk vertrekken en aankomen.", "A train that brakes does not have to throw its speed away. The motors then start working as dynamos. They make power and slow the wheels. That power goes back into the wire, and another train nearby uses it to pull away. So one train runs on the brakes of the other. If there is nobody nearby pulling away, the energy is lost after all, as heat. That is why it helps if trains on a busy line leave and arrive at the same time."],
      bouwer: ["Is er geen andere trein dichtbij, dan kan de stroom nergens heen en gaat hij in weerstanden op het dak op aan warmte. Een tweede manier om te sparen is uitrollen: ruim voor het station de motor uit. Een trein op stalen wielen verliest zo weinig vaart dat hij kilometers doorrolt.", "If no other train is nearby, the power has nowhere to go and is turned into heat in resistors on the roof. A second way to save is coasting: switching the motor off well before the station. A train on steel wheels loses so little speed that it rolls on for kilometres."],
      maker: ["De treinen van NS gebruiken ongeveer 4,6 miljoen gigajoule per jaar, zo’n 1 procent van alle stroom in Nederland. Een trein van 400 ton bij 140 kilometer per uur heeft ½ × 400.000 × 38,9² = 302 megajoule bewegingsenergie: 84 kilowattuur. Komt daar twee derde van terug, dan is dat 56 kilowattuur per keer stoppen.", "The trains of the Dutch railway company NS use about 4.6 million gigajoules a year, around 1 percent of all power in the Netherlands. A train of 400 tonnes at 140 kilometres per hour has ½ × 400,000 × 38.9² = 302 megajoules of kinetic energy: 84 kilowatt-hours. If two thirds of that comes back, it is 56 kilowatt-hours per stop."]
    },
    {
      kop: ["Blijf er ver vandaan", "Stay far away from it"],
      tekst: ["Op de draad staat altijd spanning, ook als er geen trein te zien is. Je hoeft hem niet eens aan te raken. Kom je te dichtbij, dan kan de stroom door de lucht overspringen. Klim dus nooit op een stilstaande wagon, en laat een vlieger bij het spoor altijd thuis. Zie je een draad hangen of liggen, blijf er dan ver vandaan en bel meteen het alarmnummer. Ook de brandweer wacht tot de stroom er zeker af is.", "There is always voltage on the wire, even when no train is in sight. You do not even have to touch it. If you get too close, the current can jump through the air. So never climb on a parked wagon, and always leave a kite at home near the track. If you see a wire hanging or lying down, stay far away and call the emergency number at once. Even the fire brigade waits until the power is definitely off."],
      bouwer: ["Waarom krijgt een vogel op de draad dan niets? Zijn twee pootjes staan op dezelfde draad, dus er is geen spanningsverschil tussen. Jij staat via de wagon of de grond wel in verbinding met de rails. Ligt er iets op de draad, bel dan 112 en blijf er weg.", "Then why does a bird on the wire feel nothing? Its two feet are on the same wire, so there is no voltage difference between them. You, however, are connected to the rails through the wagon or the ground. If something is lying on the wire, call 112 and stay away."],
      maker: ["Droge lucht slaat door bij ongeveer 3.000 volt per millimeter tussen vlakke platen. Voor 25.000 volt lijkt een centimeter dus genoeg, maar punten, vocht en pieken maken de afstand veel groter. Daarom hoort er minstens anderhalve meter tussen te blijven. Een lichaam van zo’n 1.000 ohm krijgt bij 1.500 volt 1,5 ampère: tientallen keren meer dan dodelijk is.", "Dry air breaks down at about 3,000 volts per millimetre between flat plates. So for 25,000 volts a centimetre seems enough, but points, damp and peaks make the distance much larger. That is why at least one and a half metres must stay in between. A body of about 1,000 ohms gets 1.5 amperes at 1,500 volts: dozens of times more than is deadly."]
    }
  ],
  proef: {
    w: "app-stroom-van-de-bovenleiding-p",
    kop: ["Proefje: volg de stroom", "Try it: follow the current"],
    tekst: ["De trein trekt op. Waar komt de stroom na elkaar langs?", "The train pulls away. Where does the current pass, one after the other?"],
    opdracht: ["Zet de plekken in de goede volgorde.", "Put the places in the right order."]
  },
  vragen: [
    {
      q: ["Hoe komt de stroom terug als er maar één draad hangt?", "How does the current get back if there is only one wire?"],
      opts: [
        ["Door de wielen en de rails", "Through the wheels and the rails"],
        ["Door de lucht tussen de wagons", "Through the air between the carriages"],
        ["Hij blijft in de motor zitten", "It stays inside the motor"],
        ["Door dezelfde draad, maar dan later", "Through the same wire, but later"]
      ],
      a: 0,
      why: ["De rails zijn de tweede draad van de kring.", "The rails are the second wire of the loop."]
    },
    {
      q: ["Waarom hangt de draad een beetje zigzag?", "Why does the wire hang in a slight zigzag?"],
      opts: [
        ["Dan slijt de strip op de beugel gelijk af", "Then the strip on the arm wears evenly"],
        ["Dan kan de trein makkelijker een bocht maken", "Then the train can take a bend more easily"],
        ["Dan past er meer stroom in dezelfde draad", "Then more current fits in the same wire"],
        ["Dan zien vogels de draad op tijd hangen", "Then birds see the wire hanging in time"]
      ],
      a: 0,
      why: ["Een rechte draad zou steeds op dezelfde plek schuren en een gleuf maken.", "A straight wire would keep rubbing in the same spot and make a groove."]
    },
    {
      q: ["Welke twee dingen kloppen over remmen met de motoren?", "Which two things are true about braking with the motors?"],
      opts: [
        ["De motoren werken dan als dynamo", "The motors then work as dynamos"],
        ["Een andere trein kan de stroom gebruiken", "Another train can use the power"],
        ["De bovenleiding moet er eerst voor uit", "The overhead line must be switched off first"],
        ["De rails worden er een stuk korter van", "The rails get a lot shorter from it"]
      ],
      a: [0, 1],
      why: ["Is er geen trein in de buurt, dan wordt de stroom warmte op het dak.", "If there is no train nearby, the power becomes heat on the roof."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een beugel op het dak pakt stroom van de draad boven het spoor.", "An arm on the roof takes power from the wire above the track."],
    ["De stroom gaat terug door de wielen en de rails.", "The current returns through the wheels and the rails."],
    ["Op de draad staat altijd spanning: blijf er ver vandaan.", "There is always voltage on the wire: stay far away from it."]
  ]
});
