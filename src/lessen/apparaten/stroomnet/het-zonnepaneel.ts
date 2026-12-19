import { les } from '../../les';

export default les({
  slug: "app-het-zonnepaneel",
  titel: ["Het zonnepaneel", "The solar panel"],
  doel: ["Ontdek hoe licht in een plaatje silicium elektronen losslaat, en waarom de hoek van het paneel uitmaakt.", "Discover how light knocks electrons loose in a slice of silicon, and why the angle of the panel matters."],
  leer: ["Een zonnepaneel is een rij plaatjes silicium. Licht slaat er elektronen los, en een grenslaag in het plaatje duwt ze allemaal één kant op. Zo maakt licht direct stroom, zonder iets dat draait. Het paneel geeft het meest als de zon er recht op schijnt.", "A solar panel is a row of silicon slices. Light knocks electrons loose in them, and a boundary layer in the slice pushes them all one way. That way light makes current directly, without anything turning. The panel gives the most when the sun shines straight onto it."],
  kaarten: [
    {
      kop: ["Licht slaat elektronen los", "Light knocks electrons loose"],
      tekst: ["Licht bestaat uit piepkleine pakketjes energie. Valt zo’n pakketje op silicium, dan kan het een elektron losslaan. Dat elektron kan dan bewegen. Zonder hulp valt het meteen weer terug, maar in een zonnecel wordt het weggeduwd.", "Light consists of tiny packets of energy. If such a packet falls on silicon, it can knock an electron loose. That electron can then move. Without help it falls straight back, but in a solar cell it is pushed away."],
      bouwer: ["De pakketjes licht heten fotonen. Silicium is een halfgeleider: de elektronen zitten er net los genoeg in dat zichtbaar licht ze kan losmaken.", "The packets of light are called photons. Silicon is a semiconductor: the electrons sit in it just loosely enough that visible light can free them."],
      maker: ["Een foton moet minstens 1,1 elektronvolt hebben om in silicium een elektron los te maken. Onzichtbaar licht net voorbij rood heeft er net genoeg, rood en blauw ruim; wat te veel is wordt warmte. Ook daarom haalt silicium hooguit zo’n 30 procent.", "A photon needs at least 1.1 electron volts to free an electron in silicon. Invisible light just beyond red has just enough, red and blue plenty; whatever is too much becomes heat. That is also why silicon reaches at most about 30 percent."]
    },
    {
      kop: ["Een grens die duwt", "A boundary that pushes"],
      tekst: ["Een zonnecel bestaat uit twee lagen silicium met een klein beetje andere stof erin. Waar ze elkaar raken, ontstaat een grens die losgeslagen elektronen één kant op duwt. Zo komt er aan de ene kant min en aan de andere kant plus.", "A solar cell consists of two layers of silicon with a little bit of another material in them. Where they meet, a boundary forms that pushes loosened electrons one way. That gives minus on one side and plus on the other."],
      bouwer: ["De ene laag heeft een beetje fosfor (extra elektronen), de andere een beetje boor (te weinig). Die grens is dezelfde als in een diode of ledje. Een ledje maakt licht van stroom; een zonnecel maakt stroom van licht.", "One layer has a little phosphorus (extra electrons), the other a little boron (too few). That boundary is the same as in a diode or LED. An LED makes light from current; a solar cell makes current from light."],
      maker: ["Zo’n grens heet een pn-overgang. Eén cel geeft ongeveer een halve volt. Een paneel zet er 60 tot 120 in serie, zodat het samen 30 tot 40 volt geeft.", "Such a boundary is called a pn junction. One cell gives about half a volt. A panel puts 60 to 120 of them in series, so together they give 30 to 40 volts."]
    },
    {
      kop: ["Recht op de zon", "Straight at the sun"],
      tekst: ["Een paneel geeft het meest als de zon er recht op schijnt. Schuin licht verdeelt zich over meer paneel, dus valt er per plekje minder. In Nederland liggen panelen daarom schuin op het zuiden.", "A panel gives the most when the sun shines straight onto it. Slanted light spreads over more panel, so less falls on each spot. That is why panels in the Netherlands lie at an angle facing south."],
      bouwer: ["Hoeveel er valt, hangt af van de hoek tussen het licht en het paneel. Bij 60 graden scheef valt er nog maar de helft. ’s Winters staat de zon laag, ’s zomers hoog: de beste hoek verschilt dus per seizoen.", "How much falls depends on the angle between the light and the panel. At 60 degrees off, only half falls. In winter the sun is low, in summer high: the best angle therefore differs per season."],
      maker: ["Het licht dat valt gaat met de cosinus van de hoek. Een paneel van 400 watt-piek geeft dat alleen bij volle zon van 1000 watt per vierkante meter, recht erop, bij 25 graden. In Nederland levert het per jaar zo’n 350 kilowattuur.", "The light that falls goes with the cosine of the angle. A 400 watt-peak panel gives that only in full sun of 1000 watts per square metre, straight on, at 25 degrees. In the Netherlands it delivers about 350 kilowatt-hours per year."]
    },
    {
      kop: ["Van paneel naar stopcontact", "From panel to socket"],
      tekst: ["Een paneel maakt gelijkstroom. Het huis werkt op wisselstroom. Daarom hangt er een kastje tussen dat de gelijkstroom omzet naar wisselstroom van precies 50 hertz, in de pas met het net.", "A panel makes direct current. The house works on alternating current. That is why a box hangs in between that converts the direct current into alternating current of exactly 50 hertz, in step with the grid."],
      bouwer: ["Dat kastje heet een omvormer. Hij zoekt ook steeds de spanning waarbij het paneel het meeste vermogen geeft, want dat verandert met het licht en de warmte.", "That box is called an inverter. It also keeps looking for the voltage at which the panel gives the most power, because that changes with the light and the heat."],
      maker: ["Valt het net weg, dan schakelt een omvormer zichzelf binnen een fractie van een seconde uit. Anders zou hij stroom op een draad zetten waar een monteur net aan werkt.", "If the grid fails, an inverter switches itself off within a fraction of a second. Otherwise it would put current on a wire that a technician is just working on."]
    },
    {
      kop: ["Schaduw en warmte", "Shade and heat"],
      tekst: ["Een klein stukje schaduw kan een heel paneel veel minder laten geven. De cellen zitten namelijk achter elkaar: de zwakste remt de rest. En een warm paneel geeft minder dan een koel paneel.", "A small patch of shade can make a whole panel give much less. The cells are in a row: the weakest one brakes the rest. And a warm panel gives less than a cool one."],
      bouwer: ["Daarom zitten er kleine omleidingen in een paneel die een beschaduwde groep cellen overslaan. Een zonnige koude lentedag levert soms meer dan een hete zomerdag.", "That is why a panel has small bypasses that skip a shaded group of cells. A sunny cold spring day sometimes delivers more than a hot summer day."],
      maker: ["Die omleidingen zijn bypassdiodes. Per graad boven 25 °C verliest een siliciumpaneel ongeveer 0,4 procent vermogen; op een dak in de zomer wordt het paneel makkelijk 60 graden.", "Those bypasses are bypass diodes. For every degree above 25 °C a silicon panel loses about 0.4 percent of its power; on a roof in summer the panel easily reaches 60 degrees."]
    }
  ],
  proef: {
    w: "zonHoek",
    kop: ["Richt het paneel", "Aim the panel"],
    tekst: ["Kantel het paneel tot de zon er recht op schijnt. Eerst staat de zon hoog, daarna laag.", "Tilt the panel until the sun shines straight onto it. First the sun is high, then low."],
    opdracht: ["Vang de zomerzon en de winterzon.", "Catch the summer sun and the winter sun."]
  },
  vragen: [
    {
      q: ["Wat doet licht in een zonnecel?", "What does light do in a solar cell?"],
      opts: [
        ["Het slaat elektronen los, die een grens één kant op duwt", "It knocks electrons loose, which a boundary pushes one way"],
        ["Het verwarmt water in het paneel, en de stoom maakt stroom", "It heats water in the panel, and the steam makes current"],
        ["Het laat een klein wieltje in de cel ronddraaien", "It makes a little wheel inside the cell spin round"],
        ["Het laadt een batterij die onder in het paneel zit", "It charges a battery that sits at the bottom of the panel"]
      ],
      a: 0,
      why: ["Zo maakt licht direct stroom, zonder iets dat draait.", "That way light makes current directly, without anything turning."]
    },
    {
      q: ["Waarom liggen zonnepanelen in Nederland schuin?", "Why do solar panels in the Netherlands lie at an angle?"],
      opts: [
        ["Zodat de zon er zo recht mogelijk op schijnt", "So the sun shines on them as straight as possible"],
        ["Zodat er minder licht op valt en ze koel blijven", "So less light falls on them and they stay cool"],
        ["Omdat alle daken in Nederland schuin zijn", "Because all roofs in the Netherlands are slanted"],
        ["Omdat ze plat te heet worden en dan stukgaan", "Because lying flat they get too hot and break"]
      ],
      a: 0,
      why: ["Schuin licht verdeelt zich over meer paneel.", "Slanted light spreads over more panel."]
    },
    {
      q: ["Van zonlicht tot stopcontact. Zet op volgorde.", "From sunlight to socket. Put in order."],
      opts: [
        ["Licht slaat een elektron los in het silicium", "Light knocks an electron loose in the silicon"],
        ["De grens tussen de twee lagen duwt het één kant op", "The boundary between the two layers pushes it one way"],
        ["Het paneel geeft gelijkstroom", "The panel gives direct current"],
        ["Een kastje maakt er wisselstroom van voor het huis", "A box turns it into alternating current for the house"]
      ],
      why: ["Het kastje heet de omvormer: het maakt van de gelijkstroom van het paneel wisselstroom van 50 hertz, net als die uit het stopcontact.", "The box is called the inverter: it turns the panel’s direct current into alternating current of 50 hertz, just like that from the socket."],
      kind: "order"
    }
  ],
  kern: [
    ["Licht slaat in silicium elektronen los, en een grens duwt ze één kant op.", "Light knocks electrons loose in silicon, and a boundary pushes them one way."],
    ["Een paneel vangt het meest als de zon er recht op schijnt.", "A panel catches the most when the sun shines straight onto it."],
    ["Een omvormer maakt van de gelijkstroom wisselstroom voor het huis.", "An inverter turns the direct current into alternating current for the house."]
  ]
});
