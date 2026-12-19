import { les } from '../../les';

export default les({
  slug: "net-zendmasten-en-cellen",
  titel: ["Zendmasten en cellen", "Phone masts and cells"],
  doel: ["Ontdek hoe het mobiele netwerk het land verdeelt in cellen, en hoe je telefoon van mast wisselt.", "Discover how the mobile network divides the country into cells, and how your phone switches between masts."],
  leer: ["Het mobiele netwerk bestaat uit duizenden zendmasten. Elke mast bedient een stukje land: een cel. Alle telefoons in een cel delen samen de snelheid van die mast. Loop of rijd je weg, dan geeft de mast je door aan de volgende, zonder dat je gesprek stopt. Achter de masten zit gewoon glasvezel.", "The mobile network consists of thousands of phone masts. Each mast serves a piece of land: a cell. All phones in a cell together share the speed of that mast. If you walk or drive away, the mast hands you over to the next one, without your call stopping. Behind the masts is ordinary fibre."],
  kaarten: [
    {
      kop: ["Het land in stukjes", "The country in pieces"],
      tekst: ["Eén grote zender voor het hele land zou niet werken: er zijn te veel telefoons en te weinig radiogolven. Daarom is het land verdeeld in duizenden kleine stukjes, cellen, elk met een eigen mast.", "One big transmitter for the whole country would not work: there are too many phones and too few radio waves. That is why the country is divided into thousands of small pieces, cells, each with its own mast."],
      bouwer: ["Een mast heeft meestal drie antennes, elk voor een derde van de cirkel. Zo bedient één mast drie cellen. In een stad staan de masten op een paar honderd meter, op het platteland op kilometers.", "A mast usually has three antennas, each for a third of the circle. That way one mast serves three cells. In a city the masts are a few hundred metres apart, in the countryside kilometres."],
      maker: ["Cellen die ver genoeg uit elkaar liggen, gebruiken dezelfde frequenties opnieuw. Zo kan een land met een beperkt stuk van de radiogolven miljoenen telefoons tegelijk bedienen.", "Cells far enough apart reuse the same frequencies. That way a country can serve millions of phones at once with a limited part of the radio waves."]
    },
    {
      kop: ["Delen met de buren", "Sharing with the neighbours"],
      tekst: ["Alle telefoons in één cel delen de snelheid van die mast. Ben je met weinig, dan is het snel. Sta je met duizenden mensen bij een concert, dan krijgt iedereen maar een klein stukje, en laadt alles traag.", "All phones in one cell share the speed of that mast. If there are few of you, it is fast. If you stand with thousands of people at a concert, everyone only gets a small piece, and everything loads slowly."],
      bouwer: ["Daarom zet een provider bij een groot festival soms een extra mast op een aanhanger neer. Meer masten betekent kleinere cellen, en dus minder mensen per cel.", "That is why a provider sometimes puts an extra mast on a trailer at a big festival. More masts mean smaller cells, and so fewer people per cell."],
      maker: ["5G gebruikt antennes met tientallen kleine antennetjes, die een bundel naar elke telefoon apart kunnen richten. Zo kunnen meer telefoons tegelijk dezelfde frequentie gebruiken.", "5G uses antennas with dozens of small antenna elements, which can aim a beam at each phone separately. That way more phones can use the same frequency at once."]
    },
    {
      kop: ["Doorgeven", "Handing over"],
      tekst: ["Je telefoon luistert steeds naar de masten om zich heen en meet hoe sterk ze zijn. Wordt een andere mast sterker, dan geeft het netwerk je door. Dat duurt een paar honderdste seconde, en je merkt er in een gesprek niets van.", "Your phone keeps listening to the masts around it and measures how strong they are. If another mast gets stronger, the network hands you over. That takes a few hundredths of a second, and you notice nothing during a call."],
      bouwer: ["In een trein gebeurt dat soms elke halve minuut. Daarom hebben treinen vaak versterkers in de ramen of op het dak.", "In a train that sometimes happens every half minute. That is why trains often have amplifiers in the windows or on the roof."],
      maker: ["Het netwerk houdt bij in welke groep cellen je telefoon zit. Komt er een gesprek binnen, dan roepen alleen de masten in die groep je telefoon op, niet die van het hele land.", "The network keeps track of which group of cells your phone is in. When a call comes in, only the masts in that group page your phone, not those of the whole country."]
    },
    {
      kop: ["Achter de mast", "Behind the mast"],
      tekst: ["Een mast is alleen het laatste stukje. Onderaan zit een kastje dat de radio omzet in bits, en die gaan via glasvezel naar het netwerk van de provider, en van daar naar de rest van het internet. Het meeste van de reis gaat dus gewoon door glas.", "A mast is only the last bit. At the bottom is a box that turns the radio into bits, and those go over fibre to the provider’s network, and from there to the rest of the internet. Most of the trip therefore simply goes through glass."],
      bouwer: ["Op afgelegen plekken gaat de verbinding van de mast verder via een straalverbinding: een schotel die op een andere mast gericht staat.", "In remote places the connection from the mast continues via a radio link: a dish pointed at another mast."],
      maker: ["In het netwerk van de provider staan computers die bijhouden wie je bent, of je mag bellen en waar je bent. Je simkaart bewijst met een geheime sleutel dat jij het bent.", "In the provider’s network are computers that keep track of who you are, whether you may call and where you are. The chip card in your phone proves with a secret key that it is you."]
    },
    {
      kop: ["Kleine cellen waar het druk is", "Small cells where it is busy"],
      tekst: ["In de stad staan de masten dicht bij elkaar, soms om de paar honderd meter, en elke mast bedient maar een klein stukje. Op het platteland kan één mast kilometers ver reiken. Waar veel mensen zijn, maak je de cellen klein, zodat iedereen meer van de snelheid krijgt.", "In the city the masts are close together, sometimes every few hundred metres, and each mast covers only a small patch. In the countryside one mast can reach for kilometres. Where there are many people, you make the cells small, so that everyone gets more of the speed."],
      bouwer: ["Bij een groot concert of een voetbalwedstrijd zet de provider soms een mast op een wagen neer, alleen voor die dag. Zo is de cel daar tijdelijk kleiner.", "At a big concert or a football match the provider sometimes puts a mast on a trailer, just for that day. That makes the cell there smaller for a while."],
      maker: ["Buren gebruiken een andere frequentie of richten hun antennes anders, zodat ze elkaar niet storen. Een mast heeft vaak drie antennes die elk een derde van de cirkel bedienen: drie sectoren.", "Neighbours use a different frequency or point their antennas differently, so they do not disturb each other. A mast often has three antennas that each serve a third of the circle: three sectors."]
    }
  ],
  proef: {
    w: "celDelen",
    kop: ["Hoeveel krijg jij?", "How much do you get?"],
    tekst: ["Een mast haalt 1000 megabit per seconde en deelt die eerlijk met iedereen in de cel. Kies hoeveel ieder krijgt.", "A mast gets 1000 megabits per second and shares it fairly with everyone in the cell. Choose how much each person gets."],
    opdracht: ["Reken alle drie de drukte goed uit.", "Work out all three crowds correctly."]
  },
  vragen: [
    {
      q: ["Waarom is het land verdeeld in cellen?", "Why is the country divided into cells?"],
      opts: [
        ["Zo kunnen veel telefoons dezelfde radiogolven delen", "That way many phones can share the same radio waves"],
        ["Omdat een mast niet hoger mag zijn dan de huizen eromheen", "Because a mast may not be taller than the houses around it"],
        ["Om de stroom voor de masten eerlijk te verdelen", "To share the power for the masts out fairly"],
        ["Zodat elke gemeente een eigen telefoonnummer heeft", "So that every town has its own phone number"]
      ],
      a: 0,
      why: ["Cellen ver uit elkaar gebruiken dezelfde frequenties opnieuw.", "Cells far apart reuse the same frequencies."]
    },
    {
      q: ["Waarom laadt alles traag op een druk concert?", "Why does everything load slowly at a busy concert?"],
      opts: [
        ["Iedereen in de cel deelt de snelheid van dezelfde mast", "Everyone in the cell shares the speed of the same mast"],
        ["De harde muziek stoort de radiogolven van de telefoons", "The loud music disturbs the radio waves of the phones"],
        ["De accu’s raken leeg, en dan zendt een telefoon zwakker", "The batteries run low, and then a phone sends more weakly"],
        ["De mast schakelt bij een concert over op een zuinige stand", "At a concert the mast switches to a power-saving mode"]
      ],
      a: 0,
      why: ["Meer mensen, kleiner stukje per persoon.", "More people, smaller piece per person."]
    },
    {
      q: ["Je stuurt een bericht met je telefoon. Zet de reis op volgorde.", "You send a message with your phone. Put the journey in order."],
      opts: [
        ["Je telefoon zendt het als radiogolf", "Your phone sends it as a radio wave"],
        ["De mast in jouw cel vangt het op", "The mast in your cell picks it up"],
        ["Een kastje bij de mast maakt er bits van", "A box at the mast turns it into bits"],
        ["Door glasvezel gaat het naar de rest van het internet", "Through glass fibre it goes to the rest of the internet"]
      ],
      why: ["Alleen het eerste stukje gaat door de lucht. Na de mast gaat het meeste van de reis gewoon door glas.", "Only the first part goes through the air. After the mast most of the journey just goes through glass."],
      kind: "order"
    }
  ],
  kern: [
    ["Het land is verdeeld in cellen, elk met een mast.", "The country is divided into cells, each with a mast."],
    ["Iedereen in een cel deelt de snelheid van de mast.", "Everyone in a cell shares the speed of the mast."],
    ["Achter de mast gaat je bericht gewoon door glasvezel.", "Behind the mast your message simply goes through fibre."]
  ]
});
