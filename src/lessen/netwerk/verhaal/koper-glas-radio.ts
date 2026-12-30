import { les } from '../../les.ts';

export default les({
  slug: "verhaal-netwerk-koper-glas-radio",
  titel: ["Koper, glas en radio", "Copper, glass and radio"],
  doel: ["Ontdek hoe bits echt van plek naar plek gaan: als spanning door koper, als licht door glas en als radiogolven door de lucht.", "Discover how bits really travel from place to place: as voltage through copper, as light through glass and as radio waves through the air."],
  leer: ["Een bit reist als spanning in koper, als licht in glasvezel of als radiogolf. Elke manier heeft zijn eigen afstand, snelheid en storingen, en niets gaat sneller dan het licht.", "A bit travels as voltage in copper, as light in optical fibre or as a radio wave. Each way has its own distance, speed and interference, and nothing goes faster than light."],
  kaarten: [
    {
      kop: ["Koper: spanning in een draad", "Copper: voltage in a wire"],
      tekst: ["In een netwerkkabel zitten acht koperdraadjes, twee aan twee om elkaar heen gedraaid. Een bit is daar een spanning: even hoger of lager. Het draaien helpt tegen storing van buiten. Zo’n kabel mag tot 100 meter lang zijn en haalt thuis meestal 1 gigabit per seconde: een miljard bits. Je herkent hem aan het doorzichtige stekkertje met een klikje.", "A network cable has eight copper wires, twisted around each other in pairs. A bit there is a voltage: briefly higher or lower. The twisting helps against interference from outside. Such a cable can be up to 100 metres long and at home usually reaches 1 gigabit per second: a billion bits. You recognise it by the clear plug with a little clip."],
      bouwer: ["Bij gedraaide paren pikken beide draadjes van een paar dezelfde storing op. De ontvanger kijkt naar het verschil tussen de twee, en dan valt de storing weg. Hoe langer de kabel, hoe zwakker het signaal; daarom die 100 meter.", "With twisted pairs, both wires of a pair pick up the same interference. The receiver looks at the difference between the two, and then the interference cancels out. The longer the cable, the weaker the signal; hence the 100 metres."],
      maker: ["Gigabit-ethernet (1000BASE-T) gebruikt alle vier de paren tegelijk in beide richtingen, met vijf spanningsniveaus per symbool (PAM-5) op 125 miljoen symbolen per seconde. Differentiële signalen onderdrukken common-mode-storing.", "Gigabit Ethernet (1000BASE-T) uses all four pairs at once in both directions, with five voltage levels per symbol (PAM-5) at 125 million symbols per second. Differential signals suppress common-mode interference."]
    },
    {
      kop: ["Glas: licht in een vezel", "Glass: light in a fibre"],
      tekst: ["Glasvezel is een draad van glas, dunner dan een haar. Een laser flitst licht aan en uit: aan is een 1, uit is een 0. Het licht kaatst binnen de vezel heen en weer en gaat tientallen kilometers ver zonder veel zwakker te worden. Glasvezelkabels op de bodem van de oceaan verbinden de werelddelen. Eén zo’n kabel draagt het verkeer van miljoenen mensen tegelijk.", "Optical fibre is a thread of glass, thinner than a hair. A laser flashes light on and off: on is a 1, off is a 0. The light bounces back and forth inside the fibre and travels tens of kilometres without getting much weaker. Fibre cables on the ocean floor connect the continents. One such cable carries the traffic of millions of people at once."],
      bouwer: ["Het licht blijft in de kern omdat de mantel eromheen het licht terugkaatst (totale reflectie). Glas heeft geen last van elektrische storing. Eén vezel kan tegelijk licht van tientallen kleuren dragen, elk met een eigen gegevensstroom.", "The light stays in the core because the cladding around it reflects the light back (total internal reflection). Glass is not bothered by electrical interference. One fibre can carry light of dozens of colours at once, each with its own data stream."],
      maker: ["Lange verbindingen gebruiken infrarood licht van ongeveer 1550 nanometer, waar glas het minst dempt (circa 0,2 dB per kilometer). Met kleurmultiplexing (DWDM) en lichtversterkers om de 50 tot 100 km draagt één zeekabel honderden terabits per seconde.", "Long links use infrared light of about 1550 nanometres, where glass attenuates least (about 0.2 dB per kilometre). With colour multiplexing (DWDM) and optical amplifiers every 50 to 100 km, one submarine cable carries hundreds of terabits per second."]
    },
    {
      kop: ["Radio: golven door de lucht", "Radio: waves through the air"],
      tekst: ["Wifi, 4G en 5G sturen bits als radiogolven. Je router en je telefoon hebben een antenne die golven maakt en opvangt. Muren, water en andere apparaten maken het signaal zwakker of storen het. Daarom is wifi in de kamer naast de router sneller dan drie muren verderop. Het is net als praten: dichtbij versta je iemand prima, door een dichte deur hoor je alleen gemompel. Dan moet alles een paar keer herhaald worden.", "Wifi, 4G and 5G send bits as radio waves. Your router and your phone have an antenna that makes and catches waves. Walls, water and other devices weaken or disturb the signal. That is why wifi in the room next to the router is faster than three walls further. It is just like talking: close by you understand someone perfectly, through a closed door you only hear mumbling. Then everything has to be repeated a few times."],
      bouwer: ["Wifi gebruikt de frequenties 2,4 en 5 gigahertz, en nieuwe apparaten ook 6. Op 2,4 komt het signaal verder door muren, op 5 is het sneller maar met minder bereik. Alle apparaten in de buurt delen dezelfde lucht, dus ze moeten om de beurt zenden.", "Wifi uses the frequencies 2.4 and 5 gigahertz, and new devices 6 as well. On 2.4 the signal gets further through walls, on 5 it is faster but with less range. All devices nearby share the same air, so they have to take turns sending."],
      maker: ["Hogere frequenties worden sterker gedempt door muren, maar bieden bredere kanalen en dus meer bits per seconde. Wifi verpakt meerdere bits per symbool (tot 4096-QAM in wifi 7) en verdeelt het kanaal over vele draaggolven (OFDM).", "Higher frequencies are attenuated more by walls, but offer wider channels and therefore more bits per second. Wifi packs several bits per symbol (up to 4096-QAM in wifi 7) and spreads the channel over many carriers (OFDM)."]
    },
    {
      kop: ["Hoe snel is snel?", "How fast is fast?"],
      tekst: ["Licht gaat in glas zo’n 200 000 kilometer per seconde. Van Amsterdam naar New York is ongeveer 5900 kilometer. Een bit doet daar dus ongeveer 30 milliseconden over, en heen en terug 60. Sneller kan niet, hoe goed je verbinding ook is. Daarom staan grote websites op servers in veel landen, dicht bij de mensen die ze bezoeken. Zo is de weg korter en het wachten ook.", "Light travels about 200,000 kilometres per second in glass. From Amsterdam to New York is about 5900 kilometres. So a bit takes about 30 milliseconds there, and 60 there and back. It cannot be faster, however good your connection. That is why big websites are on servers in many countries, close to the people who visit them. That makes the way shorter and the wait too."],
      bouwer: ["Er zijn twee soorten snelheid. Hoeveel bits per seconde er door kunnen (bandbreedte), en hoe lang één bit onderweg is (vertraging, ping). Voor een film telt bandbreedte, voor een spel juist vertraging.", "There are two kinds of speed. How many bits per second can get through (bandwidth), and how long one bit is on its way (delay, ping). For a film bandwidth counts, for a game it is delay."],
      maker: ["Vertraging = afstand ÷ (c ÷ n), met brekingsindex n ≈ 1,47 voor glas. Daarbovenop komen wachtrijen in routers en de omweg die de kabel maakt. Netwerken met servers dichtbij (CDN’s) verkorten de afstand, niet de lichtsnelheid.", "Delay = distance ÷ (c ÷ n), with refractive index n ≈ 1.47 for glass. On top come queues in routers and the detour the cable takes. Networks with nearby servers (CDNs) shorten the distance, not the speed of light."]
    },
    {
      kop: ["Een voorbeeld: van je bank naar een filmpje", "An example: from your sofa to a video"],
      tekst: ["Kijk je een filmpje, dan gaan de bits vaak door alle drie. Van je telefoon naar de router via radio. Van de router via koper of glas naar de kast in je straat. Daarna door glasvezel naar een datacenter, soms heel ver weg. Je merkt er niets van: voor de bits is het één reis. Hapert het, dan zit het probleem meestal in één stukje van die reis, en heel vaak in het laatste stuk door de lucht.", "When you watch a video, the bits often go through all three. From your phone to the router by radio. From the router through copper or glass to the cabinet in your street. Then through glass fibre to a data centre, sometimes very far away. You notice none of it: for the bits it is one journey. If it stutters, the problem is usually in one part of that journey, and very often in the last bit through the air."],
      bouwer: ["Bij elke overgang zet een apparaat het signaal om. De router maakt van radiogolven spanning in koper; een kastje bij de glasvezel maakt van spanning licht. De bits blijven dezelfde, alleen de drager verandert.", "At every changeover a device converts the signal. The router turns radio waves into voltage in copper; a box at the glass fibre turns voltage into light. The bits stay the same, only the carrier changes."],
      maker: ["De traagste schakel bepaalt de snelheid, vaak de wifi of de lijn naar huis. De wachttijd stapelt wel op met elke stap. Met een kabel naar de router, of wifi op 5 gigahertz vlak bij de router, haal je meestal het meeste uit je abonnement.", "The slowest link sets the speed, often the wifi or the line to the house. The delay does add up with every step. With a cable to the router, or wifi at 5 gigahertz close to the router, you usually get the most out of your subscription."]
    }
  ],
  proef: {
    w: "pv-netwerk-kabel",
    kop: ["Koper, glas of radio?", "Copper, glass or radio?"],
    tekst: ["Kies bij elke verbinding of de bits als spanning door koper, als licht door glas of als radiogolf gaan.", "For each connection, choose whether the bits travel as voltage through copper, as light through glass or as a radio wave."],
    opdracht: ["Zet alle zes op de goede plek.", "Put all six in the right place."]
  },
  vragen: [
    {
      q: ["Waarom zijn de draadjes in een netwerkkabel om elkaar heen gedraaid?", "Why are the wires in a network cable twisted around each other?"],
      opts: [
        ["Storing komt op beide even hard binnen en valt dan weg", "Interference hits both equally and then cancels out"],
        ["Dan past de kabel beter door een buis in de muur", "Then the cable fits better through a pipe in the wall"],
        ["Dan gaat het signaal sneller, want de weg is korter", "Then the signal goes faster, as the path is shorter"],
        ["Dan is de kabel goedkoper, want er is minder koper nodig", "Then the cable is cheaper, as it needs less copper"]
      ],
      a: 0,
      why: ["De ontvanger kijkt naar het verschil tussen twee draadjes. Storing die op beide zit, telt dan niet mee.", "The receiver looks at the difference between two wires. Interference on both then does not count."]
    },
    {
      q: ["Waarom gebruiken kabels tussen werelddelen glas en geen koper?", "Why do cables between continents use glass and not copper?"],
      opts: [
        ["Licht in glas gaat veel verder zonder zwak te worden", "Light in glass goes much further without getting weak"],
        ["Glas is lichter dan water, dus de kabel blijft drijven", "Glass is lighter than water, so the cable stays afloat"],
        ["Koper roest in zeewater en is dan na een jaar kapot", "Copper rusts in seawater and breaks within a year"],
        ["In glas kan niemand onderweg de bits stelen", "In glass nobody on the way can steal the bits"]
      ],
      a: 0,
      why: ["Een koperkabel mag zo’n 100 meter lang zijn, licht in glas gaat tientallen kilometers.", "A copper cable can be about 100 metres long, light in glass travels tens of kilometres."]
    },
    {
      q: ["Op welke manieren reizen bits van de ene computer naar de andere?", "In what ways do bits travel from one computer to another?"],
      opts: [
        ["Als stroompjes door een koperdraad", "As currents through a copper wire"],
        ["Als licht door glasvezel", "As light through glass fibre"],
        ["Als radiogolf door de lucht", "As a radio wave through the air"],
        ["Als geluid door een buis", "As sound through a pipe"],
        ["Als warmte door een metalen plaat", "As heat through a metal plate"]
      ],
      a: [0, 1, 2],
      why: ["Koper, glas en radio dragen allemaal enen en nullen. Welke je kiest, hangt af van hoe ver en hoe snel het moet. Zelfs met lichtsnelheid duurt een reis naar de andere kant van de wereld even.", "Copper, glass and radio all carry ones and zeros. Which one you choose depends on how far and how fast it has to go. Even at the speed of light, a trip to the other side of the world takes a moment."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een bit reist als spanning in koper, als licht in glasvezel of als radiogolf door de lucht.", "A bit travels as voltage in copper, as light in optical fibre or as a radio wave through the air."],
    ["Elke manier heeft zijn eigen afstand, snelheid en storingen.", "Each way has its own distance, speed and interference."],
    ["Niets gaat sneller dan het licht, dus een verre verbinding heeft altijd wat vertraging.", "Nothing is faster than light, so a long-distance link always has some delay."]
  ]
});
