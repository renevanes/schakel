import { les } from '../../les.ts';

export default les({
  slug: "verhaal-van-rekenkamer-tot-telefoon",
  titel: ["Van rekenkamer tot telefoon", "From computer room to phone"],
  doel: ["Ontdek hoe een computer van een kamer vol buizen kromp tot een chip in je zak, en waarom de schakelaartjes steeds kleiner werden.", "Discover how a computer shrank from a room full of tubes to a chip in your pocket, and why the tiny switches kept getting smaller."],
  leer: ["Computers zijn altijd van schakelaars gemaakt: eerst relais en buizen, toen transistors, toen miljarden transistors op één chip. Kleiner betekent sneller, zuiniger en goedkoper.", "Computers have always been made of switches: first relays and tubes, then transistors, then billions of transistors on one chip. Smaller means faster, more economical and cheaper."],
  kaarten: [
    {
      kop: ["Een kamer vol buizen", "A room full of tubes"],
      tekst: ["Een van de eerste elektronische computers, de ENIAC uit 1945, vulde een grote zaal. Hij woog 27 000 kilo en had bijna 18 000 radiobuizen als schakelaars. Hij kon 5000 sommen per seconde optellen. Een telefoon doet nu miljarden sommen per seconde. Om de paar dagen brandde er een buis door, en dan ging iemand met een karretje langs om hem te zoeken. Een ander programma betekende dagenlang snoeren omsteken.", "One of the first electronic computers, the ENIAC of 1945, filled a large hall. It weighed 27,000 kilos and had almost 18,000 radio tubes as switches. It could do 5000 additions per second. A phone now does billions of sums per second. Every few days a tube burnt out, and someone went round with a trolley to find it. A different program meant days of moving cables."],
      bouwer: ["Een radiobuis (elektronenbuis) is een glazen buisje zonder lucht, waarin een gloeiend draadje stroom laat lopen of niet. Dat werkt als schakelaar, maar het wordt heet en gaat snel kapot. De ENIAC verbruikte 150 000 watt, zoveel als honderd waterkokers.", "A radio tube (vacuum tube) is a glass tube without air, in which a glowing wire lets current flow or not. That works as a switch, but it gets hot and breaks quickly. The ENIAC used 150,000 watts, as much as a hundred kettles."],
      maker: ["Eerder bouwde Konrad Zuse in 1941 de Z3 met ongeveer 2600 relais: schakelaars met een elektromagneet, traag maar betrouwbaar. Buizen schakelen duizenden keren sneller dan relais, maar in de ENIAC brandde gemiddeld om de paar dagen een buis door.", "Earlier, Konrad Zuse built the Z3 in 1941 with about 2600 relays: switches with an electromagnet, slow but reliable. Tubes switch thousands of times faster than relays, but in the ENIAC a tube burned out every few days on average."]
    },
    {
      kop: ["De transistor", "The transistor"],
      tekst: ["In 1947 vonden drie onderzoekers bij Bell Labs in Amerika de transistor uit: een schakelaar zonder glas, zonder gloeidraad en zonder bewegende delen. Hij was kleiner, zuiniger en ging bijna nooit kapot. Een stroomdeurtje (transistor) is precies het schakelaartje uit de vorige proef. Eerst kwam hij in gehoorapparaten en kleine radio’s, waarmee je muziek voor het eerst mee naar buiten nam.", "In 1947 three researchers at Bell Labs in America invented the transistor: a switch without glass, without a glowing wire and without moving parts. It was smaller, more economical and almost never broke. A valve (transistor) is exactly the tiny switch from the previous experiment. First it went into hearing aids and small radios, which let people take music outside for the first time."],
      bouwer: ["De uitvinders, Bardeen, Brattain en Shockley, kregen er de Nobelprijs voor. De eerste transistor was van germanium; later werd silicium het standaardmateriaal, omdat het beter tegen warmte kan en uit gewoon zand gemaakt wordt.", "The inventors, Bardeen, Brattain and Shockley, received the Nobel Prize for it. The first transistor was made of germanium; later silicon became the standard material, because it handles heat better and is made from ordinary sand."],
      maker: ["In 1959 kwam de MOSFET: een transistor waarbij een spanning op het stuurpootje (gate) een kanaal opent, zonder dat er stroom in de gate loopt. Bijna alle chips gebruiken nu MOSFET’s, in paren als CMOS, zoals in de 74HC-chips op je prikbord.", "In 1959 came the MOSFET: a transistor in which a voltage on the control leg (gate) opens a channel, without current flowing into the gate. Almost all chips now use MOSFETs, in pairs as CMOS, as in the 74HC chips on your board."]
    },
    {
      kop: ["Alles op één chip", "Everything on one chip"],
      tekst: ["In 1958 en 1959 bedachten Jack Kilby en Robert Noyce los van elkaar hoe je transistors en draadjes samen op één plaatje maakt: de chip. In 1971 paste een hele processor op één chip, de Intel 4004, met 2300 transistors. Hij was bedoeld voor een rekenmachine. Wat eerst een kast vol was, lag nu op een vingertop. Soldeerfouten tussen losse onderdelen waren meteen ook verdwenen.", "In 1958 and 1959 Jack Kilby and Robert Noyce separately worked out how to make transistors and wires together on one slice: the chip. In 1971 a whole processor fitted on one chip, the Intel 4004, with 2300 transistors. It was meant for a calculator. What used to fill a cabinet now lay on a fingertip. Soldering mistakes between separate parts had disappeared at once too."],
      bouwer: ["Een chip wordt gemaakt door patronen met licht op een plak silicium te zetten, laag voor laag, een beetje zoals een foto afdrukken. Zo maak je in één keer duizenden transistors tegelijk, in plaats van ze los te solderen.", "A chip is made by putting patterns onto a slice of silicon with light, layer by layer, a bit like printing a photo. That way you make thousands of transistors at once, instead of soldering them one by one."],
      maker: ["In 1965 zag Gordon Moore dat het aantal transistors op een chip elk jaar verdubbelde; later werd dat ongeveer elke twee jaar. Die regel, de wet van Moore, hield zo’n vijftig jaar stand. De 4004 draaide op 740 kilohertz en rekende met 4 bits tegelijk.", "In 1965 Gordon Moore saw that the number of transistors on a chip doubled every year; later that became about every two years. That rule, Moore’s law, held for about fifty years. The 4004 ran at 740 kilohertz and calculated with 4 bits at a time."]
    },
    {
      kop: ["Miljarden in je zak", "Billions in your pocket"],
      tekst: ["De chip in een nieuwe telefoon heeft zo’n 15 tot 20 miljard transistors, op een plaatje zo groot als een vingernagel. Elke transistor is duizenden keren dunner dan een haar. Toch doet hij hetzelfde als de schakelaartjes in de ENIAC: stroom doorlaten of tegenhouden. Tel er elke seconde één, dan ben je er ruim vijfhonderd jaar mee bezig. En dat past op een vingernagel.", "The chip in a new phone has about 15 to 20 billion transistors, on a slice the size of a fingernail. Every transistor is thousands of times thinner than a hair. Yet it does the same as the switches in the ENIAC: let current through or stop it. If you counted one every second, it would take you over five hundred years. And that fits on a fingernail."],
      bouwer: ["Kleinere transistors schakelen sneller en verbruiken minder stroom per keer. Daarom is je telefoon miljoenen keren sneller dan de ENIAC en werkt hij op een batterij. De schakeling op je prikbord werkt op precies dezelfde manier, alleen met veel minder transistors.", "Smaller transistors switch faster and use less power each time. That is why your phone is millions of times faster than the ENIAC and runs on a battery. The circuit on your board works in exactly the same way, just with far fewer transistors."],
      maker: ["De kleinste patronen worden gemaakt met extreem ultraviolet licht van 13,5 nanometer, met machines van ASML uit Veldhoven. Transistors zijn nu driedimensionaal (FinFET en gate-all-around), zodat de gate het kanaal van meer kanten tegelijk bestuurt en er minder stroom weglekt.", "The smallest patterns are made with extreme ultraviolet light of 13.5 nanometres, using machines from ASML in Veldhoven. Transistors are now three-dimensional (FinFET and gate-all-around), so the gate controls the channel from more sides at once and less current leaks away."]
    },
    {
      kop: ["Steeds kleiner, steeds sneller", "Ever smaller, ever faster"],
      tekst: ["Vanaf de eerste chips werden de stroomdeurtjes ongeveer elke twee jaar twee keer zo klein, zodat er twee keer zoveel op een chip pasten. Van 2300 in 1971 naar miljarden nu. Kleinere stroomdeurtjes zijn ook sneller en zuiniger. Daarom past de rekenkracht van een hele zaal nu in je broekzak. Het gaat wel steeds langzamer, want veel kleiner past er haast niet meer.", "From the first chips onwards, the valves became about twice as small every two years, so twice as many fitted on a chip. From 2300 in 1971 to billions now. Smaller valves are also faster and more frugal. That is why the computing power of a whole hall now fits in your pocket. It is getting slower, though, because much smaller hardly fits any more."],
      bouwer: ["Die verdubbeling heet de wet van Moore, naar Gordon Moore, die het in 1965 voorspelde. Het is geen natuurwet, maar een doel waar de chipindustrie tientallen jaren naartoe werkte.", "That doubling is called Moore’s law, after Gordon Moore, who predicted it in 1965. It is not a law of nature, but a goal the chip industry worked towards for decades."],
      maker: ["Van 2300 transistors in 1971 naar ongeveer 20 miljard nu is bijna tien miljoen keer zoveel in 55 jaar: ongeveer 23 keer verdubbelen, dus één keer per 2,4 jaar. Nu de kleinste delen nog maar een paar nanometer zijn, gaat het trager, en stapelt men chips ook in de hoogte.", "From 2300 transistors in 1971 to about 20 billion now is almost ten million times as many in 55 years: about 23 doublings, so one every 2.4 years. Now that the smallest parts are only a few nanometres, it is slowing down, and chips are also stacked in height."]
    }
  ],
  proef: {
    w: "tijdlijn",
    kop: ["Zet de geschiedenis op volgorde", "Put the history in order"],
    tekst: ["Tik de stappen aan, van de oudste naar de nieuwste computer.", "Tap the steps, from the oldest to the newest computer."],
    opdracht: ["Zet alle vijf op volgorde.", "Put all five in order."]
  },
  vragen: [
    {
      q: ["Wat hebben de ENIAC en je telefoon gemeen?", "What do the ENIAC and your phone have in common?"],
      opts: [
        ["Allebei zijn ze gemaakt van schakelaars die stroom doorlaten of tegenhouden", "Both are made of switches that let current through or stop it"],
        ["Allebei werken ze op radiobuizen, die warm worden en gloeien als ze aan staan", "Both work on radio tubes, which get warm and glow when they are on"],
        ["Allebei passen ze in je zak, want ze zijn gebouwd met dezelfde kleine chips", "Both fit in your pocket, because they are built from the same small chips"],
        ["Allebei hebben ze precies 2300 transistors in hun rekendeel", "Both have exactly 2300 transistors in their calculating part"]
      ],
      a: 0,
      why: ["Of het nu een buis, een transistor of een chip is, het blijft een schakelaar. Alleen het aantal en de grootte veranderden.", "Whether it is a tube, a transistor or a chip, it remains a switch. Only the number and the size changed."]
    },
    {
      q: ["Waarom verving de transistor de radiobuis?", "Why did the transistor replace the radio tube?"],
      opts: [
        ["Hij is kleiner, zuiniger en gaat bijna nooit kapot", "It is smaller, more economical and almost never breaks"],
        ["Hij geeft meer licht, zodat je ziet of hij aan staat", "It gives more light, so you can see whether it is on"],
        ["Hij kan meer standen dan alleen aan en uit", "It can switch to more positions than just on and off"],
        ["Hij werkt zonder stroom, dus de batterij gaat langer mee", "It works without current, so the battery lasts longer"]
      ],
      a: 0,
      why: ["Een buis heeft een gloeidraad die heet wordt en doorbrandt. Een transistor heeft dat niet.", "A tube has a glowing wire that gets hot and burns out. A transistor does not."]
    },
    {
      q: ["Waarom maakt men transistors steeds kleiner?", "Why are transistors made ever smaller?"],
      opts: [
        ["Kleiner schakelt sneller en kost minder stroom, en er passen er meer op een chip", "Smaller switches faster and uses less power, and more fit on a chip"],
        ["Zodat ze makkelijker te solderen zijn, want dan hoeven er minder draadjes aan", "So they are easier to solder, because then fewer wires have to be attached"],
        ["Omdat silicium bijna op is, dus er moet met minder worden gedaan", "Because silicon has nearly run out, so less of it has to go a long way"],
        ["Zodat je ze met het blote oog kunt zien", "So you can see them with the naked eye"]
      ],
      a: 0,
      why: ["Meer en kleinere schakelaars betekent meer rekenwerk per seconde, met dezelfde batterij.", "More and smaller switches means more calculation per second, on the same battery."]
    }
  ],
  kern: [
    ["De eerste computers gebruikten relais en radiobuizen als schakelaars en vulden een hele zaal.", "The first computers used relays and vacuum tubes as switches and filled a whole room."],
    ["De transistor (1947) was kleiner, zuiniger en ging bijna nooit kapot.", "The transistor (1947) was smaller, used less power and hardly ever broke."],
    ["Op één chip passen nu miljarden transistors: kleiner betekent sneller, zuiniger en goedkoper.", "Billions of transistors now fit on one chip: smaller means faster, more efficient and cheaper."]
  ]
});
