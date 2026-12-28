import { les } from '../../les.ts';

export default les({
  slug: "net-koper-en-glasvezel",
  titel: ["Koper en glasvezel", "Copper and fibre"],
  doel: ["Ontdek hoe internet je huis binnenkomt, en waarom glasvezel zoveel sneller is dan een koperdraad.", "Discover how the internet enters your home, and why fibre is so much faster than a copper wire."],
  leer: ["Internet komt je huis binnen over een koperdraad of over een glasdraad. Door koper gaan elektrische signalen, die verzwakken en storen. Door glasvezel gaan flitsjes licht, die tientallen kilometers ver komen en heel snel kunnen knipperen. Daarom kan over glasvezel veel meer tegelijk.", "The internet enters your home over a copper wire or over a glass wire. Through copper go electrical signals, which weaken and pick up interference. Through fibre go flashes of light, which travel tens of kilometres and can blink very fast. That is why much more can go over fibre at once."],
  kaarten: [
    {
      kop: ["De oude telefoondraad", "The old telephone wire"],
      tekst: ["Veel huizen hebben nog een koperen telefoondraad naar een kastje in de straat. Vroeger ging daar alleen je stem over. Nu gaat er ook internet over, met golven die veel hoger zijn dan geluid. Hoe verder het kastje, hoe trager het internet. Hoeveel bits per seconde er door een lijn passen, heet de bandbreedte. Iets ophalen heet downloaden, iets versturen uploaden; over koper gaat uploaden vaak veel trager.", "Many homes still have a copper telephone wire to a box in the street. It used to carry only your voice. Now it also carries internet, with waves much higher than sound. The further away the box, the slower the internet. How many bits per second fit through a line is called the bandwidth. Fetching something is called downloading, sending something uploading; over copper uploading is often much slower."],
      bouwer: ["Hoge golven verzwakken in koper sneller dan lage. Op een paar honderd meter haal je honderden megabit per seconde, op twee kilometer nog maar een tiental.", "High waves weaken faster in copper than low ones. Over a few hundred metres you get hundreds of megabits per second, over two kilometres only about ten."],
      maker: ["De twee draadjes zijn om elkaar heen gedraaid. Storing van buiten komt dan op beide draadjes even hard binnen, en valt weg als je het verschil meet.", "The two wires are twisted around each other. Interference from outside then arrives equally strongly on both wires, and drops away when you measure the difference."]
    },
    {
      kop: ["Licht door glas", "Light through glass"],
      tekst: ["Een glasvezel is een draad van superhelder glas, zo dun als een haar. Aan het begin knippert een lampje, aan het eind meet een lichtcel het licht. Licht aan is een 1, licht uit een 0. Het knippert miljarden keren per seconde, veel te snel voor je ogen. En anders dan stroom in koper heeft licht geen last van onweer of van een motor in de buurt. Daarom komt het tientallen kilometers ver zonder hulp.", "A fibre is a thread of super-clear glass, as thin as a hair. At the start a light blinks, at the end a light cell measures the light. Light on is a 1, light off a 0. It flickers billions of times per second, far too fast for your eyes. And unlike current in copper, light is not bothered by thunderstorms or a motor nearby. That is why it travels tens of kilometres without help."],
      bouwer: ["Het licht blijft in de draad, ook als hij een bocht maakt. Om de kern zit een laagje glas dat het licht net anders breekt, zodat het steeds terugkaatst naar binnen.", "The light stays in the thread, even when it bends. Around the core is a layer of glass that bends the light slightly differently, so it keeps bouncing back inwards."],
      maker: ["Het lampje is een kleine laser die miljarden keren per seconde aan en uit kan. Het licht is infrarood, met een golflengte waarbij glas het minst licht tegenhoudt: na 100 kilometer is er nog genoeg over.", "The light is a small laser that can switch on and off billions of times per second. The light is infrared, at a wavelength where glass blocks the least light: after 100 kilometres there is still enough left."]
    },
    {
      kop: ["Veel kleuren tegelijk", "Many colours at once"],
      tekst: ["Door één glasvezel kunnen tientallen kleuren licht tegelijk, elk met hun eigen bits. Aan het eind splitst een soort prisma de kleuren weer uit elkaar. Zo past er nog veel meer door één draad. Je hebt het zelf gezien als de zon door een glas water schijnt en er een regenboog op tafel valt. Een provider kan zo een drukke lijn uitbreiden zonder ook maar één straat open te breken.", "Dozens of colours of light can go through one fibre at once, each with its own bits. At the end a kind of prism splits the colours apart again. That way much more fits through one thread. You have seen it yourself when the sun shines through a glass of water and a rainbow falls on the table. This lets a provider expand a busy line without digging up a single street."],
      bouwer: ["Het is hetzelfde idee als zenders op de radio: elke zender heeft zijn eigen frequentie, en de ontvanger kiest er één uit.", "It is the same idea as stations on the radio: each station has its own frequency, and the receiver picks one out."],
      maker: ["Met tachtig kleuren van elk 400 gigabit per seconde gaat er over één vezel meer dan 30 terabit per seconde: genoeg voor miljoenen films tegelijk.", "With eighty colours of 400 gigabits per second each, more than 30 terabits per second goes over one fibre: enough for millions of films at once."]
    },
    {
      kop: ["Van straat tot kastje", "From street to box"],
      tekst: ["Bij glasvezel loopt de draad tot in je huis, naar een klein kastje aan de muur. Daar wordt licht weer elektriciteit, en die gaat naar je router. Op de weg ernaartoe delen tientallen huizen samen één vezel. Het kastje aan de muur is een modem. De lijn zelf krijg je van een internetprovider, die je elke maand betaalt. Daarna volgt pas de wifi in huis.", "With fibre the thread runs right into your home, to a small box on the wall. There light becomes electricity again, and that goes to your router. On the way there dozens of homes share one fibre. The box on the wall is a modem. You get the line itself from an internet provider, which you pay every month. Only after that comes the wifi in your home."],
      bouwer: ["Een splitter van glas verdeelt het licht over 32 of 64 huizen. Elk huis krijgt alles, maar leest alleen wat voor hem bedoeld is; de rest is versleuteld.", "A glass splitter shares the light over 32 or 64 homes. Every home gets everything, but only reads what is meant for it; the rest is encrypted."],
      maker: ["Terug naar de wijkcentrale praten de huizen om de beurt, in tijdvakjes die de centrale uitdeelt. Zo botsen hun flitsjes niet. Naar de huizen toe gaat alles juist naar iedereen, versleuteld per kastje. De splitser onderweg heeft geen stroom nodig; daarom heet dit een passief netwerk (PON).", "Back to the local exchange the homes take turns, in time slots handed out by the exchange. That way their flashes do not collide. Towards the homes everything goes to everyone, encrypted per box. The splitter on the way needs no power; that is why this is called a passive network (PON)."]
    },
    {
      kop: ["Reken het na: een film downloaden", "Work it out: downloading a film"],
      tekst: ["Een film is ongeveer 4 gigabyte: 32 000 megabit. Over koper met 50 megabit per seconde duurt dat 640 seconden, ruim tien minuten. Over glasvezel met 1000 megabit per seconde is het 32 seconden. Dezelfde film, twintig keer zo snel binnen. Of je die snelheid haalt, hangt ook af van de rest: van je wifi, je laptop en de server aan de andere kant. De traagste schakel bepaalt het tempo.", "A film is about 4 gigabytes: 32,000 megabits. Over copper at 50 megabits per second that takes 640 seconds, over ten minutes. Over fibre at 1,000 megabits per second it is 32 seconds. The same film, twenty times as fast. Whether you reach that speed also depends on the rest: on your wifi, your laptop and the server at the other end. The slowest link sets the pace."],
      bouwer: ["Let op: snelheid staat in bits, bestanden in bytes. Een byte is 8 bits. Deel dus door 8 om te zien hoeveel megabyte per seconde je binnenhaalt.", "Note: speed is given in bits, files in bytes. A byte is 8 bits. So divide by 8 to see how many megabytes per second you download."],
      maker: ["In de praktijk haal je wat minder dan de beloofde snelheid: een deel gaat op aan adressen en controles in elk pakketje, en de wifi in huis is vaak trager dan de lijn zelf.", "In practice you get a little less than the promised speed: part of it goes on addresses and checks in each packet, and the wifi at home is often slower than the line itself."]
    },
    {
      kop: ["Hoe verder, hoe trager", "The further, the slower"],
      tekst: ["Over een koperdraad gaan de bits als snelle trillingen. Hoe sneller de trilling, hoe meer er onderweg verloren gaat. Woon je vlak bij het kastje in de straat, dan komen ook de snelle trillingen aan en haal je een hoge snelheid. Woon je een kilometer verder, dan blijven alleen de langzame over. Twee buren met hetzelfde abonnement kunnen dus toch een heel andere snelheid hebben.", "Over a copper wire the bits travel as fast vibrations. The faster the vibration, the more is lost along the way. If you live right next to the box in the street, the fast vibrations arrive too and you get a high speed. If you live a kilometre further on, only the slow ones remain. So two neighbours with the same subscription can still have very different speeds."],
      bouwer: ["Daarom zetten providers die kastjes steeds dichter bij de huizen, met glasvezel tot aan het kastje. Ook storen de draden van buren elkaar, omdat ze naast elkaar in dezelfde kabel liggen. Een slim kastje rekent die storing uit en trekt hem af. Bij glasvezel speelt dit allemaal veel minder: licht in glas komt kilometers ver zonder veel verlies.", "That is why providers put those boxes closer and closer to the houses, with fibre up to the box. The neighbours’ wires also disturb each other, because they lie side by side in the same cable. A smart box calculates that interference and subtracts it. With fibre this matters much less: light in glass travels kilometres without much loss."],
      maker: ["VDSL2 gebruikt frequenties tot 17 of 35 MHz; demping stijgt met frequentie en lengte, dus boven ongeveer een kilometer valt de snelheid sterk terug. Vectoring meet overspraak tussen paren in de kabelbundel en stuurt een tegengesteld signaal mee. Glasvezel verliest ongeveer 0,2 tot 0,35 dB per kilometer.", "VDSL2 uses frequencies up to 17 or 35 MHz; attenuation rises with frequency and length, so beyond about one kilometre the speed drops sharply. Vectoring measures crosstalk between pairs in the cable bundle and sends an opposite signal along. Fibre loses about 0.2 to 0.35 dB per kilometre."]
    },
    {
      kop: ["Licht dat binnen blijft", "Light that stays inside"],
      tekst: ["Een glasvezel heeft een kern van heel helder glas, met daaromheen een laagje glas dat net iets anders is. Licht dat schuin tegen dat laagje komt, kaatst terug naar binnen, zoals een steentje dat over het water ketst. Zo blijft het licht in de kern, ook als de vezel een flauwe bocht maakt. Knik je hem te scherp, dan schiet het licht er toch uit, en valt de verbinding weg.", "A glass fibre has a core of very clear glass, with a layer of slightly different glass around it. Light that hits that layer at a slant bounces back inside, like a pebble skipping across water. That way the light stays in the core, even when the fibre makes a gentle bend. If you bend it too sharply, the light does escape, and the connection drops."],
      bouwer: ["Buig je de vezel te scherp, dan komt het licht te steil tegen de rand en lekt het eruit. Daarom zit er een stevige mantel om, en mag een glasvezelkabeltje thuis niet geknikt worden. Een geknikt kabeltje kan je hele verbinding traag maken of laten wegvallen, terwijl je er van buiten niets aan ziet.", "If you bend the fibre too sharply, the light hits the edge too steeply and leaks out. That is why it has a sturdy jacket, and why a fibre cable at home must not be kinked. A kinked cable can make your whole connection slow or drop it, while you see nothing from the outside."],
      maker: ["De kern heeft een iets hogere brekingsindex dan de mantel (cladding); boven de kritieke hoek treedt totale interne reflectie op. Thuisvezel is singlemode met een kern van ongeveer 9 micrometer. Kabels volgens G.657 verdragen kleinere buigstralen, tot enkele millimeters, met beperkt buigverlies.", "The core has a slightly higher refractive index than the cladding; beyond the critical angle total internal reflection occurs. Home fibre is single-mode with a core of about 9 micrometres. Cables to G.657 tolerate smaller bend radii, down to a few millimetres, with limited bending loss."]
    }
  ],
  proef: {
    w: "download",
    kop: ["Hoe lang duurt de download?", "How long does the download take?"],
    tekst: ["Een film van 1 gigabyte is 8000 megabit. Kies hoeveel seconden de download duurt.", "A film of 1 gigabyte is 8000 megabits. Choose how many seconds the download takes."],
    opdracht: ["Reken alle drie de verbindingen goed uit.", "Work out all three connections correctly."]
  },
  vragen: [
    {
      q: ["Wat gaat er door een glasvezel?", "What goes through a fibre?"],
      opts: [
        ["Flitsjes licht", "Flashes of light"],
        ["Elektrische stroom", "Electric current"],
        ["Geluid", "Sound"],
        ["Water", "Water"]
      ],
      a: 0,
      why: ["Licht aan is 1, licht uit is 0.", "Light on is 1, light off is 0."]
    },
    {
      q: ["Waarom is internet over een koperdraad trager als het kastje verder weg staat?", "Why is internet over a copper wire slower when the box is further away?"],
      opts: [
        ["Hoge golven verzwakken in koper, hoe langer de draad hoe meer", "High waves weaken in copper, the longer the wire the more"],
        ["Het kastje verder weg is ouder en kan daarom minder aan", "The box further away is older and so handles less"],
        ["Aan een lange draad wonen meer mensen, en die delen hem", "More people live along a long wire, and they share it"],
        ["Een lange koperdraad wordt warm, en warm koper is trager", "A long copper wire gets warm, and warm copper is slower"]
      ],
      a: 0,
      why: ["Glas houdt licht veel minder tegen.", "Glass blocks light much less."]
    },
    {
      q: ["Hoe past er nog meer door één glasvezel?", "How does even more fit through one fibre?"],
      opts: [
        ["Door veel kleuren licht tegelijk te sturen", "By sending many colours of light at once"],
        ["Door de vezel dikker te maken, zodat er meer licht in past", "By making the fibre thicker, so more light fits in"],
        ["Door het licht feller te maken, zodat het verder komt", "By making the light brighter, so it travels further"],
        ["Door de vezel te verwarmen, zodat het glas helderder wordt", "By heating the fibre, so the glass becomes clearer"]
      ],
      a: 0,
      why: ["Elke kleur draagt zijn eigen bits.", "Each colour carries its own bits."]
    }
  ],
  kern: [
    ["Door koper gaan elektrische signalen die verzwakken met de afstand.", "Electrical signals that weaken with distance go through copper."],
    ["Door glasvezel gaan flitsjes licht die ver komen.", "Flashes of light that travel far go through fibre."],
    ["Veel kleuren licht tegelijk maken één vezel nog sneller.", "Many colours of light at once make one fibre even faster."]
  ]
});
