import { les } from '../../les.ts';

export default les({
  slug: "app-het-zonnepaneel",
  titel: ["Het zonnepaneel", "The solar panel"],
  doel: ["Ontdek hoe licht in een plaatje silicium elektronen losslaat, en waarom de hoek van het paneel uitmaakt.", "Discover how light knocks electrons loose in a slice of silicon, and why the angle of the panel matters."],
  leer: ["Een zonnepaneel is een rij plaatjes silicium. Licht slaat er elektronen los, en een grenslaag in het plaatje duwt ze allemaal één kant op. Zo maakt licht direct stroom, zonder iets dat draait. Het paneel geeft het meest als de zon er recht op schijnt.", "A solar panel is a row of silicon slices. Light knocks electrons loose in them, and a boundary layer in the slice pushes them all one way. That way light makes current directly, without anything turning. The panel gives the most when the sun shines straight onto it."],
  kaarten: [
    {
      kop: ["Licht slaat elektronen los", "Light knocks electrons loose"],
      tekst: ["Licht bestaat uit piepkleine pakketjes energie. Valt zo’n pakketje op silicium, dan kan het een elektron losslaan. Dat elektron kan dan bewegen. Zonder hulp valt het meteen weer terug, maar in een zonnecel wordt het weggeduwd. Vergelijk het met een regenbui op een bak knikkers: elke druppel kan er één een zetje geven. Hoe feller het licht, hoe meer pakketjes er vallen, en hoe meer elektronen er in beweging komen.", "Light consists of tiny packets of energy. If such a packet falls on silicon, it can knock an electron loose. That electron can then move. Without help it falls straight back, but in a solar cell it is pushed away. Compare it with a shower of rain on a tray of marbles: each drop can give one a push. The brighter the light, the more packets fall, and the more electrons start moving."],
      bouwer: ["De pakketjes licht heten fotonen. Silicium is een halfgeleider: de elektronen zitten er net los genoeg in dat zichtbaar licht ze kan losmaken.", "The packets of light are called photons. Silicon is a semiconductor: the electrons sit in it just loosely enough that visible light can free them."],
      maker: ["Een foton moet minstens 1,1 elektronvolt hebben om in silicium een elektron los te maken. Onzichtbaar licht net voorbij rood heeft er net genoeg, rood en blauw ruim; wat te veel is wordt warmte. Ook daarom haalt silicium hooguit zo’n 30 procent.", "A photon needs at least 1.1 electron volts to free an electron in silicon. Invisible light just beyond red has just enough, red and blue plenty; whatever is too much becomes heat. That is also why silicon reaches at most about 30 percent."]
    },
    {
      kop: ["Een grens die duwt", "A boundary that pushes"],
      tekst: ["Een zonnecel bestaat uit twee lagen silicium met een klein beetje andere stof erin. Waar ze elkaar raken, ontstaat een grens die losgeslagen elektronen één kant op duwt. Zo komt er aan de ene kant min en aan de andere kant plus. Verbind je de twee kanten met een draad, dan lopen de elektronen daar doorheen terug. En stroom die door een draad loopt, kun je gebruiken.", "A solar cell consists of two layers of silicon with a little bit of another material in them. Where they meet, a boundary forms that pushes loosened electrons one way. That gives minus on one side and plus on the other. If you connect the two sides with a wire, the electrons run back through it. And current running through a wire is something you can use."],
      bouwer: ["De ene laag heeft een beetje fosfor (extra elektronen), de andere een beetje boor (te weinig). Die grens is dezelfde als in een diode of ledje. Een ledje maakt licht van stroom; een zonnecel maakt stroom van licht.", "One layer has a little phosphorus (extra electrons), the other a little boron (too few). That boundary is the same as in a diode or LED. An LED makes light from current; a solar cell makes current from light."],
      maker: ["Zo’n grens heet een pn-overgang. Eén cel geeft ongeveer een halve volt. Een paneel zet er 60 tot 120 in serie, zodat het samen 30 tot 40 volt geeft.", "Such a boundary is called a pn junction. One cell gives about half a volt. A panel puts 60 to 120 of them in series, so together they give 30 to 40 volts."]
    },
    {
      kop: ["Recht op de zon", "Straight at the sun"],
      tekst: ["Een paneel geeft het meest als de zon er recht op schijnt. Schuin licht verdeelt zich over meer paneel, dus valt er per plekje minder. In Nederland liggen panelen daarom schuin op het zuiden. Je ziet het met een zaklamp op een vel papier: recht erop is de vlek klein en fel, schuin wordt hij groot en flauw. Het is evenveel licht, maar uitgesmeerd. Ook oost en west kan goed, dan krijg je meer in de ochtend en avond.", "A panel gives the most when the sun shines straight onto it. Slanted light spreads over more panel, so less falls on each spot. That is why panels in the Netherlands lie at an angle facing south. You can see it with a torch on a sheet of paper: straight on, the spot is small and bright, at an angle it gets big and faint. It is the same light, but spread out. East and west work well too, then you get more in the morning and evening."],
      bouwer: ["Hoeveel er valt, hangt af van de hoek tussen het licht en het paneel. Bij 60 graden scheef valt er nog maar de helft. ’s Winters staat de zon laag, ’s zomers hoog: de beste hoek verschilt dus per seizoen.", "How much falls depends on the angle between the light and the panel. At 60 degrees off, only half falls. In winter the sun is low, in summer high: the best angle therefore differs per season."],
      maker: ["Het licht dat valt gaat met de cosinus van de hoek. Een paneel van 400 watt-piek geeft dat alleen bij volle zon van 1000 watt per vierkante meter, recht erop, bij 25 graden. In Nederland levert het per jaar zo’n 350 kilowattuur.", "The light that falls goes with the cosine of the angle. A 400 watt-peak panel gives that only in full sun of 1000 watts per square metre, straight on, at 25 degrees. In the Netherlands it delivers about 350 kilowatt-hours per year."]
    },
    {
      kop: ["Van paneel naar stopcontact", "From panel to socket"],
      tekst: ["Een paneel maakt gelijkstroom. Het huis werkt op wisselstroom. Daarom hangt er een kastje tussen dat de gelijkstroom omzet naar wisselstroom van precies 50 hertz, in de pas met het net. Meestal hangt dat op zolder of in de garage. Op een schermpje of in een app zie je hoeveel er op dat moment binnenkomt. Wat je niet meteen zelf gebruikt, stroomt vanzelf naar de buren.", "A panel makes direct current. The house works on alternating current. That is why a box hangs in between that converts the direct current into alternating current of exactly 50 hertz, in step with the grid. It usually hangs in the attic or the garage. On a small display or in an app you see how much is coming in at that moment. What you do not use yourself straight away flows to the neighbours by itself."],
      bouwer: ["Dat kastje heet een omvormer. Hij zoekt ook steeds de spanning waarbij het paneel het meeste vermogen geeft, want dat verandert met het licht en de warmte.", "That box is called an inverter. It also keeps looking for the voltage at which the panel gives the most power, because that changes with the light and the heat."],
      maker: ["Valt het net weg, dan schakelt een omvormer zichzelf binnen een fractie van een seconde uit. Anders zou hij stroom op een draad zetten waar een monteur net aan werkt.", "If the grid fails, an inverter switches itself off within a fraction of a second. Otherwise it would put current on a wire that a technician is just working on."]
    },
    {
      kop: ["Schaduw en warmte", "Shade and heat"],
      tekst: ["Een klein stukje schaduw kan een heel paneel veel minder laten geven. De cellen zitten namelijk achter elkaar: de zwakste remt de rest. En een warm paneel geeft minder dan een koel paneel. Het is als een rij mensen die emmers doorgeven: als er één treuzelt, wacht iedereen. Daarom zoek je een plek zonder boom of schoorsteen ervoor, en laat je onder de panelen ruimte voor wind.", "A small patch of shade can make a whole panel give much less. The cells are in a row: the weakest one brakes the rest. And a warm panel gives less than a cool one. It is like a line of people passing buckets: if one dawdles, everyone waits. That is why you look for a spot without a tree or chimney in front, and leave room for wind under the panels."],
      bouwer: ["Daarom zitten er kleine omleidingen in een paneel die een beschaduwde groep cellen overslaan. Een zonnige koude lentedag levert soms meer dan een hete zomerdag.", "That is why a panel has small bypasses that skip a shaded group of cells. A sunny cold spring day sometimes delivers more than a hot summer day."],
      maker: ["Die omleidingen zijn bypassdiodes. Per graad boven 25 °C verliest een siliciumpaneel ongeveer 0,4 procent vermogen; op een dak in de zomer wordt het paneel makkelijk 60 graden.", "Those bypasses are bypass diodes. For every degree above 25 °C a silicon panel loses about 0.4 percent of its power; on a roof in summer the panel easily reaches 60 degrees."]
    },
    {
      kop: ["Wattpiek: een getal uit het lab", "Watt-peak: a number from the lab"],
      tekst: ["Op een zonnepaneel staat bijvoorbeeld 430 wattpiek. Dat haalt hij alleen in het lab: met heel fel licht, recht van voren, bij een koele 25 graden. Op je dak haalt hij dat bijna nooit. Op een zonnige zomerdag is het paneel veel warmer, en in Nederland staat de zon zelden hoog genoeg. Het getal is vooral handig om panelen met elkaar te vergelijken.", "A solar panel says for example 430 watt-peak. It only reaches that in the lab: with very bright light, straight on, at a cool 25 degrees. On your roof it almost never reaches that. On a sunny summer day the panel is much warmer, and in the Netherlands the sun is rarely high enough. The number is mainly useful to compare panels with each other."],
      bouwer: ["In het lab valt er 1000 watt licht op elke vierkante meter. Een paneel van bijna twee vierkante meter dat 430 watt geeft, zet dus ongeveer 22 procent van het licht om in stroom.", "In the lab 1000 watts of light fall on every square metre. A panel of almost two square metres that gives 430 watts therefore converts about 22 percent of the light into electricity."],
      maker: ["De standaardtestcondities (STC) zijn 1000 W/m², celtemperatuur 25 °C en een lichtspectrum AM1,5. Realistischer is de NOCT- of NMOT-waarde, bij 800 W/m² en zo’n 45 °C celtemperatuur, die doorgaans 70 tot 75 procent van de piekwaarde geeft.", "The standard test conditions (STC) are 1000 W/m², cell temperature 25 °C and a light spectrum AM1.5. More realistic is the NOCT or NMOT value, at 800 W/m² and about 45 °C cell temperature, which usually gives 70 to 75 percent of the peak value."]
    },
    {
      kop: ["Hoe lang een paneel meegaat", "How long a panel lasts"],
      tekst: ["Een zonnepaneel heeft geen bewegende delen en kan dertig jaar of langer meegaan. Wel wordt hij elk jaar een klein beetje zwakker, ongeveer een halve procent. Na vijfentwintig jaar levert hij zo nog ongeveer negen tiende van wat hij nieuw deed. De omvormer gaat meestal minder lang mee: die moet je vaak na tien tot vijftien jaar vervangen. Schoonmaken doet de regen meestal.", "A solar panel has no moving parts and can last thirty years or more. It does get a little weaker every year, about half a percent. After twenty-five years it still delivers about nine tenths of what it did new. The inverter usually lasts less long: it often has to be replaced after ten to fifteen years. The rain usually does the cleaning."],
      bouwer: ["Fabrikanten geven een garantie op hoeveel het paneel na een aantal jaar nog levert. Een kapot glas, vocht dat binnendringt of een losse verbinding kan een paneel sneller zwakker maken.", "Manufacturers give a guarantee on how much the panel still delivers after a number of years. Broken glass, moisture getting in or a loose connection can make a panel weaken faster."],
      maker: ["Typische vermogensgaranties zijn 25 tot 30 jaar op minstens 84 tot 90 procent. De degradatie is in het eerste jaar wat groter (licht-geïnduceerde degradatie, 1 tot 2 procent). De omvormer heeft elektrolytische condensatoren en ventilatoren die het eerst slijten.", "Typical power warranties are 25 to 30 years at at least 84 to 90 percent. Degradation is somewhat larger in the first year (light-induced degradation, 1 to 2 percent). The inverter has electrolytic capacitors and fans that wear first."]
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
