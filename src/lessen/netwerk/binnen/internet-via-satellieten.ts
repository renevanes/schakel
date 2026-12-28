import { les } from '../../les.ts';

export default les({
  slug: "net-internet-via-satellieten",
  titel: ["Internet via satellieten", "Internet via satellites"],
  doel: ["Ontdek wanneer internet via een satelliet handig is, en waarom de hoogte van de satelliet zoveel uitmaakt.", "Discover when internet via a satellite is useful, and why the height of the satellite matters so much."],
  leer: ["Op zee, in de bergen of in een vliegtuig is geen kabel. Daar kan internet via een satelliet. Een satelliet die stil boven de evenaar hangt, staat zo ver weg dat elk bericht er een halve seconde over doet, heen en terug. Satellieten in een lage baan staan veel dichterbij en zijn snel, maar je hebt er duizenden van nodig.", "At sea, in the mountains or in a plane there is no cable. There internet can come via a satellite. A satellite that hangs still above the equator is so far away that every message takes half a second, there and back. Satellites in a low orbit are much closer and fast, but you need thousands of them."],
  kaarten: [
    {
      kop: ["Waar geen kabel komt", "Where no cable reaches"],
      tekst: ["Een satelliet ziet een groot stuk van de aarde tegelijk. Daarom is hij handig waar geen kabel of mast is: op een schip, op een boerderij ver weg, in een vliegtuig of na een ramp waarbij masten zijn omgevallen. Je hebt er wel een schotel of plat paneel voor nodig, met vrij zicht op de lucht. Een boom of een dak ervoor is al genoeg om het signaal te verliezen, en bij zware regen wordt het ook minder.", "A satellite sees a big part of the earth at once. That is why it is useful where there is no cable or mast: on a ship, on a remote farm, in a plane or after a disaster in which masts have fallen. You do need a dish or a flat panel for it, with a clear view of the sky. A tree or a roof in the way is enough to lose the signal, and heavy rain weakens it too."],
      bouwer: ["Je hebt een schotel of een platte antenne nodig die naar de satelliet kijkt. De satelliet geeft je bericht door aan een grondstation, en dat zit wel gewoon aan het glasvezelnet.", "You need a dish or a flat antenna that looks at the satellite. The satellite passes your message to a ground station, and that is connected to the ordinary fibre network."],
      maker: ["Nieuwere satellieten sturen berichten ook met laserstralen naar elkaar door, zodat een bericht over de oceaan kan zonder grondstation in de buurt.", "Newer satellites also pass messages to each other with laser beams, so a message can cross the ocean without a ground station nearby."]
    },
    {
      kop: ["Hoog en traag", "High and slow"],
      tekst: ["Een satelliet op 36 000 kilometer hoogte draait even snel rond als de aarde, en hangt dus stil boven één plek. Je schotel kan vast blijven staan. Maar het bericht moet heen naar de satelliet, naar het grondstation, en het antwoord weer terug: vier keer 36 000 kilometer. Een website laadt dan nog wel, maar bij bellen praat je steeds door elkaar heen, omdat het antwoord te laat komt.", "A satellite at 36,000 kilometres up goes round as fast as the earth turns, and so hangs still above one spot. Your dish can stay fixed. But the message has to go up to the satellite, down to the ground station, and the answer back again: four times 36,000 kilometres. A website still loads, but in a call you keep talking over each other, because the answer comes too late."],
      bouwer: ["Radio gaat 300 kilometer per milliseconde. 144 000 kilometer duurt dus bijna een halve seconde. Voor e-mail is dat prima, voor bellen of een spel is het lastig.", "Radio travels 300 kilometres per millisecond. 144,000 kilometres therefore takes almost half a second. For email that is fine, for calling or a game it is awkward."],
      maker: ["Zo’n baan heet geostationair. Daar hangen ook de satellieten voor tv en weerbeelden. Reken na: 4 × 36 000 = 144 000 kilometer. Bij 300 000 kilometer per seconde is dat 480 milliseconden, bijna een halve seconde per vraag.", "Such an orbit is called geostationary. The satellites for TV and weather pictures hang there too. Do the sum: 4 × 36,000 = 144,000 kilometres. At 300,000 kilometres per second that is 480 milliseconds, almost half a second per question."]
    },
    {
      kop: ["Laag en snel", "Low and fast"],
      tekst: ["Satellieten op 550 kilometer hoogte zijn zestig keer dichterbij. Een bericht is er in een paar milliseconden. Maar zo laag vliegt een satelliet in anderhalf uur om de aarde, en is hij na een paar minuten weer achter de horizon. Daarom zijn er duizenden nodig. Zodra de ene wegvliegt, neemt de volgende het over, zonder dat het gesprek stopt. Op een donkere avond zie je ze soms als een rijtje bewegende puntjes.", "Satellites at 550 kilometres up are sixty times closer. A message is there in a few milliseconds. But that low, a satellite flies round the earth in an hour and a half, and is behind the horizon again after a few minutes. That is why thousands are needed. As soon as one flies off, the next takes over, without the call stopping. On a dark evening you sometimes see them as a row of moving dots."],
      bouwer: ["Je antenne kijkt daarom niet naar één satelliet, maar stuurt zijn bundel steeds naar de volgende. Dat gebeurt zonder bewegende delen, met honderden antennetjes die samen een bundel richten.", "That is why your antenna does not look at one satellite, but keeps steering its beam to the next one. That happens without moving parts, with hundreds of small antennas that aim a beam together."],
      maker: ["Duizenden satellieten maken het wel druk in de ruimte. Na zo’n vijf jaar remt de dunne lucht ze af en verbranden ze in de dampkring. Sterrenkundigen klagen dat de strepen van satellieten hun foto’s verstoren.", "Thousands of satellites do make space crowded. After about five years the thin air slows them down and they burn up in the atmosphere. Astronomers complain that the streaks of satellites spoil their photos."]
    },
    {
      kop: ["Delen met een heel gebied", "Sharing with a whole area"],
      tekst: ["Eén satelliet bedient een gebied zo groot als een provincie of een land. Iedereen daarin deelt zijn snelheid. Daarom is satellietinternet goed voor plekken waar weinig mensen wonen, en een kabel beter waar het druk is. Vergelijk het met één kraan voor een heel dorp: loopt er bij drie mensen water, dan merkt niemand iets, maar willen ze allemaal tegelijk douchen, dan blijft er een straaltje over.", "One satellite serves an area as big as a province or a country. Everyone in it shares its speed. That is why satellite internet is good for places where few people live, and a cable better where it is busy. Compare it with one tap for a whole village: if three people run water nobody notices, but if they all want to shower at once, only a trickle is left."],
      bouwer: ["Regen en sneeuw houden de hoge radiogolven van satellieten een beetje tegen. Bij een flinke bui kan de verbinding daarom even trager worden.", "Rain and snow block the high radio waves of satellites a little. That is why the connection can slow down for a moment in a heavy shower."],
      maker: ["Alle satellieten samen dragen maar een klein deel van het internetverkeer van de wereld. Het meeste gaat nog altijd door de kabels op de zeebodem.", "All the satellites together carry only a small part of the world’s internet traffic. Most of it still goes through the cables on the seabed."]
    },
    {
      kop: ["Reken het na: hoog of laag", "Work it out: high or low"],
      tekst: ["Licht gaat 300 000 kilometer per seconde, dus 300 kilometer per milliseconde. Via een hoge satelliet is de weg vier keer 36 000 kilometer: 144 000 kilometer, bijna een halve seconde. Via een lage satelliet op 550 kilometer is het vier keer 550: 2200 kilometer, ongeveer 7 milliseconden. Je ziet: niet de computers maken het traag, maar de afstand zelf.", "Light travels 300,000 kilometres per second, so 300 kilometres per millisecond. Via a high satellite the path is four times 36,000 kilometres: 144,000 kilometres, almost half a second. Via a low satellite at 550 kilometres it is four times 550: 2,200 kilometres, about 7 milliseconds. As you see: it is not the computers that make it slow, but the distance itself."],
      bouwer: ["Een halve seconde merk je bij bellen en spelletjes meteen. Daarom zijn lage satellieten beter voor gesprekken, ook al heb je er veel meer nodig.", "You notice half a second straight away when calling and gaming. That is why low satellites are better for calls, even though you need many more of them."],
      maker: ["In de praktijk komt er bij lage satellieten nog tijd bij voor de weg via het grondstation en het internet daarachter, zodat je op 25 tot 50 milliseconden uitkomt. Nieuwere satellieten sturen berichten met laserlicht ook naar elkaar door.", "In practice, low satellites add time for the route via the ground station and the internet behind it, so you end up at 25 to 50 milliseconds. Newer satellites also pass messages to each other with laser light."]
    },
    {
      kop: ["Satellieten die met licht praten", "Satellites that talk with light"],
      tekst: ["Een satelliet boven de oceaan heeft geen grondstation in de buurt. Toch kan een schip daar internet hebben. De nieuwste satellieten sturen het verkeer dan met laserlicht door naar een andere satelliet, en die weer naar de volgende, tot er één boven land met een grondstation hangt. Licht gaat in de lege ruimte bovendien sneller dan door glas, dus op lange afstanden kan die weg zelfs winnen van een kabel.", "A satellite above the ocean has no ground station nearby. Still a ship there can have internet. The newest satellites then pass the traffic on with laser light to another satellite, and that one to the next, until one hangs above land with a ground station. Light also travels faster in empty space than through glass, so over long distances that route can even beat a cable."],
      bouwer: ["In de lege ruimte gaat licht sneller dan in glas. Over een lange afstand kan een weg langs satellieten daardoor zelfs sneller zijn dan een zeekabel, ondanks de omweg omhoog en omlaag. De satellieten moeten elkaar wel heel precies blijven aanmikken, terwijl ze met duizenden kilometers per uur bewegen.", "In empty space light travels faster than in glass. Over a long distance a route via satellites can therefore even be faster than an undersea cable, despite the detour up and down. The satellites do have to keep aiming at each other very precisely, while moving at thousands of kilometres per hour."],
      maker: ["Starlink gebruikt optische inter-satellite links van tientallen tot honderden Gbit/s per verbinding, met meerdere lasers per satelliet. Licht in vacuüm gaat ongeveer 300 000 km/s, in glasvezel ongeveer 200 000 km/s, ruwweg een derde langzamer. Het voordeel geldt vooral voor afstanden van duizenden kilometers.", "Starlink uses optical inter-satellite links of tens to hundreds of Gbit/s per link, with several lasers per satellite. Light in vacuum travels about 300,000 km/s, in fibre about 200,000 km/s, roughly a third slower. The advantage mainly applies to distances of thousands of kilometres."]
    },
    {
      kop: ["Een schotel die niet draait", "A dish that does not turn"],
      tekst: ["Lage satellieten vliegen in een paar minuten over je hoofd. Een gewone schotel zou ze nooit snel genoeg kunnen volgen. Daarom is de ontvanger een plat paneel vol piepkleine antennes. Door die net iets eerder of later te laten zenden, wijst de bundel een andere kant op, zonder dat er iets beweegt. Zo springt hij in een oogwenk van de ene satelliet naar de volgende.", "Low satellites fly over your head in a few minutes. An ordinary dish could never follow them fast enough. That is why the receiver is a flat panel full of tiny antennas. By letting them transmit slightly earlier or later, the beam points in another direction, without anything moving. That way it jumps from one satellite to the next in the blink of an eye."],
      bouwer: ["Zo springt het paneel binnen een fractie van een seconde van de ene satelliet naar de volgende. Het heeft wel een vrij uitzicht op de lucht nodig: een boom of een schoorsteen in de weg geeft korte onderbrekingen. In de app zie je daarom een kaart van de lucht met de plekken waar iets in de weg staat.", "That way the panel jumps from one satellite to the next within a fraction of a second. It does need a clear view of the sky: a tree or chimney in the way gives short interruptions. That is why the app shows a map of the sky with the places where something is in the way."],
      maker: ["Dit is een phased-array-antenne met honderden elementen; per element wordt de fase ingesteld om de bundel elektronisch te sturen. Starlink-terminals gebruiken de Ku-band (ongeveer 10,7 tot 12,7 GHz naar beneden, 14 tot 14,5 GHz omhoog). Overdracht tussen satellieten gebeurt in vaste tijdvakken van ongeveer 15 seconden.", "This is a phased array antenna with hundreds of elements; the phase is set per element to steer the beam electronically. Starlink terminals use the Ku band (about 10.7 to 12.7 GHz down, 14 to 14.5 GHz up). Handover between satellites happens in fixed slots of about 15 seconds."]
    }
  ],
  proef: {
    w: "satelliet",
    kop: ["Hoe lang duurt heen en terug?", "How long does there and back take?"],
    tekst: ["Het bericht gaat vier keer de hoogte: heen naar de satelliet en het grondstation, en terug. Radio gaat 300 kilometer per milliseconde.", "The message goes four times the height: there to the satellite and the ground station, and back. Radio travels 300 kilometres per millisecond."],
    opdracht: ["Reken alle drie de satellieten goed uit.", "Work out all three satellites correctly."]
  },
  vragen: [
    {
      q: ["Waarom is internet via een satelliet op 36 000 kilometer traag bij bellen?", "Why is internet via a satellite at 36,000 kilometres slow for calling?"],
      opts: [
        ["Heen en terug duurt bijna een halve seconde", "There and back takes almost half a second"],
        ["De satelliet is oud en rekent daarom langzaam", "The satellite is old and so computes slowly"],
        ["Er past maar weinig van je stem in één bericht", "Only a little of your voice fits in one message"],
        ["Radio gaat door de ruimte veel trager dan licht", "Radio goes much slower than light through space"]
      ],
      a: 0,
      why: ["Vier keer 36 000 kilometer.", "Four times 36,000 kilometres."]
    },
    {
      q: ["Waarom zijn er duizenden satellieten nodig in een lage baan?", "Why are thousands of satellites needed in a low orbit?"],
      opts: [
        ["Elke satelliet zakt na een paar minuten achter de horizon", "Each one drops below the horizon after a few minutes"],
        ["Ze gaan na een paar weken kapot door de kou in de ruimte", "They break after a few weeks from the cold in space"],
        ["Elke satelliet bedient maar één huis tegelijk", "Each satellite only serves one house at a time"],
        ["Ze zijn zo klein dat er maar weinig bits in passen", "They are so small that only a few bits fit inside"]
      ],
      a: 0,
      why: ["Zo laag gaan ze in anderhalf uur om de aarde.", "That low they go round the earth in an hour and a half."]
    },
    {
      q: ["Waar is satellietinternet het handigst?", "Where is satellite internet most useful?"],
      opts: [
        ["Waar geen kabel of mast is, zoals op zee", "Where there is no cable or mast, such as at sea"],
        ["In een drukke stad, waar veel mensen tegelijk internetten", "In a busy city, where many people are online at once"],
        ["In een datacenter, waar de servers het snelst moeten zijn", "In a data centre, where the servers must be fastest"],
        ["Onder de grond, waar de radio van masten niet komt", "Underground, where the radio from masts cannot reach"]
      ],
      a: 0,
      why: ["Waar het druk is, is een kabel beter.", "Where it is busy, a cable is better."]
    }
  ],
  kern: [
    ["Satellieten brengen internet waar geen kabel of mast is.", "Satellites bring internet where there is no cable or mast."],
    ["Heen en terug is vier keer de hoogte van de satelliet.", "There and back is four times the height of the satellite."],
    ["Lage satellieten zijn snel, maar je hebt er duizenden nodig.", "Low satellites are fast, but you need thousands of them."]
  ]
});
