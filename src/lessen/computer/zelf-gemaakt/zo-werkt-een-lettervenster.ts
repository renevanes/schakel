import { les } from '../../les.ts';

export default les({
  slug: "diep-zo-werkt-een-lettervenster",
  titel: ["Zo werkt het glas van het lettervenster", "How the glass of the letter window works"],
  doel: ["Zie hoe vloeibaar kristal en twee lichtfilters puntjes donker of licht maken, en waarom je dat glas niet zelf maakt.", "See how liquid crystal and two light filters make dots dark or light, and why you do not make that glass yourself."],
  leer: ["Een puntje van het lettervenster (LCD) is licht zonder spanning en donker met spanning, omdat het kristal het licht wel of niet meedraait.", "A dot of the letter window (LCD) is light without voltage and dark with voltage, because the crystal does or does not turn the light along."],
  kaarten: [
    {
      kop: ["Licht dat golft in één richting", "Light that waves in one direction"],
      tekst: ["Een lichtfilter (polarisatiefilter) laat alleen licht door dat in één richting golft, zoals een hek met staande latten. Zet je een tweede filter er dwars op, dan komt er niets meer door: zwart. Met twee zonnebrillen met zo’n filter kun je dit zelf zien: houd ze achter elkaar en draai er één een kwartslag. Het bijzondere is dus niet het filter zelf, maar wat je ertussen zet.", "A light filter (polarising filter) only lets through light that waves in one direction, like a fence with upright slats. Put a second filter across it and nothing gets through: black. You can see this yourself with two pairs of sunglasses with such a filter: hold one behind the other and turn one a quarter turn. So the special thing is not the filter itself, but what you put in between."],
      bouwer: ["De richting waarin licht trilt heet de polarisatie. Gewoon licht trilt alle kanten op, en daarvan laat het eerste filter ongeveer de helft door. Staat het tweede filter er 90 graden op, dan blijft er niets over. Bij 45 graden komt nog de helft door, dus je kunt het licht ook regelen in plaats van alleen aan en uit zetten.", "The direction in which light vibrates is called its polarisation. Ordinary light vibrates in all directions, and the first filter lets about half of it through. If the second filter is at 90 degrees, nothing is left. At 45 degrees half still gets through, so you can also regulate the light instead of only switching it on and off."],
      maker: ["Licht is een golf die in een bepaalde richting trilt. Een polarisatiefilter laat alleen één richting door; hoe schuiner het tweede filter staat, hoe minder licht erdoor komt. Bij 90° is dat niets.", "Light is a wave that vibrates in a certain direction. A polarising filter only passes one direction; the more the second filter is turned, the less light gets through. At 90° that is nothing."]
    },
    {
      kop: ["Vloeibaar kristal draait het licht", "Liquid crystal turns the light"],
      tekst: ["Tussen de twee filters zit een dun laagje vloeibaar kristal: staafjes die als een wenteltrap liggen. Ze draaien het licht een kwartslag mee, zodat het toch door het tweede filter kan. Het puntje is licht. In rust is het glas dus overal helder. Druk maar eens heel zacht met je vinger op een oud venster: de kleur verandert, omdat je de staafjes even scheef duwt. Als het vriest, bewegen ze traag en veegt de tekst een beetje uit.", "Between the two filters there is a thin layer of liquid crystal: little rods lying like a spiral staircase. They turn the light a quarter turn, so it can get through the second filter after all. The dot is light. So at rest the glass is clear everywhere. Press very gently on an old display with your finger: the colour changes, because you push the rods askew for a moment. When it freezes, they move slowly and the text smears a little."],
      bouwer: ["Zo’n scherm heet een LCD, van liquid crystal display. De staafjes zijn langgerekte moleculen. Vloeibaar kristal zit tussen vast en vloeibaar in: de moleculen kunnen bewegen, maar liggen wel netjes in dezelfde richting. Een draai van 90 graden heet twisted nematic (TN), en die zit in de meeste eenvoudige schermpjes.", "Such a screen is called an LCD, short for liquid crystal display. The rods are long molecules. Liquid crystal is between solid and liquid: the molecules can move, but they lie neatly in the same direction. A twist of 90 degrees is called twisted nematic (TN), and it is used in most simple displays."],
      maker: ["In een gewoon LCD-scherm liggen de moleculen bovenaan 90° gedraaid ten opzichte van onderaan. Het licht draait mee met die wenteltrap en past daardoor precies door het tweede, gekruiste filter.", "In an ordinary LCD screen the molecules at the top are turned 90° relative to the bottom. The light turns along with that spiral staircase and so fits exactly through the second, crossed filter."]
    },
    {
      kop: ["Spanning zet de staafjes recht", "Voltage straightens the rods"],
      tekst: ["Op het glas zitten doorzichtige draadjes. Zet je er spanning op, dan gaan de staafjes rechtop staan en draaien ze het licht niet meer. Het tweede filter houdt het tegen: het puntje wordt donker. Zo’n puntje maakt zelf geen licht, en daarom kost het bijna geen stroom. Een rekenmachine doet er jaren mee op een klein batterijtje. Haal je de spanning weg, dan draaien de staafjes vanzelf weer terug.", "There are see-through wires on the glass. Put voltage on them and the rods stand up straight and no longer turn the light. The second filter stops it: the dot turns dark. Such a dot makes no light itself, and so it costs hardly any power. A calculator runs for years on a small battery this way. Take the voltage away, and the rods turn back by themselves."],
      bouwer: ["De doorzichtige draadjes heten elektroden en zijn vaak van indiumtinoxide (ITO), een stof die stroom geleidt en toch licht doorlaat. De chip draait de spanning tientallen keren per seconde om. Zou de spanning steeds dezelfde kant op staan, dan gaat het kristal langzaam kapot.", "The transparent wires are called electrodes and are often made of indium tin oxide (ITO), a material that conducts and still lets light through. The chip reverses the voltage dozens of times a second. If the voltage always pointed the same way, the crystal would slowly be damaged."],
      maker: ["De elektroden zijn van indiumtinoxide, dat geleidt en toch doorzichtig is. Een paar volt wisselspanning richt de moleculen langs het veld; gelijkspanning zou het kristal op den duur beschadigen.", "The electrodes are made of indium tin oxide, which conducts and is still transparent. A few volts of alternating voltage line the molecules up along the field; direct voltage would damage the crystal over time."]
    },
    {
      kop: ["Waarom niet thuis?", "Why not at home?"],
      tekst: ["Het laagje kristal is dunner dan een haar en moet tussen twee glasplaten met doorzichtige draadjes, zonder stofje ertussen. Dat gebeurt in een fabriek. De chip achter het glas (HD44780) zet voor elke letter de juiste puntjes onder spanning. Zie je alleen zwarte blokjes of helemaal niets, dan is dat meestal niet het glas, maar de draaiknop voor het contrast. Draai daar eerst aan.", "The crystal layer is thinner than a hair and has to sit between two glass plates with see-through wires, without a speck of dust. That happens in a factory. The chip behind the glass (HD44780) puts the right dots under voltage for each letter. If you only see black blocks or nothing at all, it is usually not the glass, but the knob for the contrast. Turn that first."],
      bouwer: ["De HD44780 heeft een klein geheugen met de vorm van elke letter, meestal 5 puntjes breed en 8 hoog. Stuur je hem het getal 65, dan zoekt hij de vorm van de A op en zet die op de plek van de cursor. Hij stuurt de rijen om de beurt aan. Dat heet multiplexen en scheelt heel veel draadjes.", "The HD44780 has a small memory with the shape of every letter, usually 5 dots wide and 8 high. If you send it the number 65, it looks up the shape of the A and puts it at the place of the cursor. It drives the rows in turn. That is called multiplexing and saves a great many wires."],
      maker: ["De afstand tussen de glasplaten is enkele micrometers en moet overal gelijk zijn. De HD44780 heeft een vaste tabel in de chip met de puntjes van elke letter (5 × 8) en stuurt de rijen en kolommen van het scherm om de beurt aan.", "The gap between the glass plates is a few micrometres and must be the same everywhere. The HD44780 has a fixed table inside the chip with the dots of every letter (5 × 8) and drives the rows and columns of the screen in turn."]
    },
    {
      kop: ["Een voorbeeld: de letter A", "An example: the letter A"],
      tekst: ["Een letter op je lettervenster is een vakje van 5 bij 8 puntjes. Voor een A zet de chip spanning op de puntjes die samen een A vormen: een punt bovenaan, twee schuine lijnen en een streep in het midden. De andere puntjes laat hij met rust. Zo verschijnt elke letter, puntje voor puntje. Je kunt er zelfs acht eigen tekens bij maken, zoals een hartje.", "A letter on your letter window is a box of 5 by 8 dots. For an A the chip puts voltage on the dots that together form an A: a point at the top, two slanted lines and a bar in the middle. It leaves the other dots alone. That is how every letter appears, dot by dot. You can even add eight characters of your own, such as a heart."],
      bouwer: ["De stuurchip van het lettervenster (HD44780) heeft een tabel in zijn geheugen met de vorm van elke letter: voor elk teken acht rijtjes van vijf bits. Stuur je de code van A, dan zoekt hij de vorm op en zet hij de juiste puntjes aan.", "The letter window’s control chip (HD44780) has a table in its memory with the shape of every letter: for every character eight rows of five bits. Send the code for A and it looks up the shape and switches on the right dots."],
      maker: ["De tekentabel bevat patronen van 5 bij 8 voor elk teken; acht eigen tekens kun je er zelf bij zetten. De chip stuurt de puntjes rij voor rij aan met een spanning die steeds omkeert, omdat een spanning die altijd dezelfde kant op staat het vloeibaar kristal na een tijd beschadigt.", "The character table holds 5 by 8 patterns for every character; you can add eight characters of your own. The chip drives the dots row by row with a voltage that keeps reversing, because a voltage always in the same direction damages the liquid crystal over time."]
    },
    {
      kop: ["Kleur op een scherm", "Colour on a screen"],
      tekst: ["Je lettervenster kent alleen licht en donker. Een kleurenscherm werkt net zo, maar elk puntje bestaat uit drie kleine vakjes achter een rood, een groen en een blauw filtertje. Elk vakje laat meer of minder licht door. Samen maken ze elke kleur. Veel telefoons hebben een ander soort scherm: daar geeft elk vakje zelf licht, zonder lamp erachter.", "Your character display only knows light and dark. A colour screen works the same way, but every dot consists of three small cells behind a red, a green and a blue filter. Each cell lets more or less light through. Together they make every colour. Many phones have another kind of screen: there each cell gives its own light, without a lamp behind it."],
      bouwer: ["Een kleurenscherm met vloeibaar kristal (LCD) heeft achter het glas een lamp die altijd brandt. Per pixel zijn er drie subpixels met een kleurfilter, en per subpixel een stroomdeurtje dat de spanning op het kristal vasthoudt. Een OLED-scherm heeft geen lamp: elk subpixel is een lampje van organisch materiaal. Zwart is daar echt uit.", "A liquid crystal colour screen (LCD) has a lamp behind the glass that is always on. Per pixel there are three subpixels with a colour filter, and per subpixel a transistor that holds the voltage on the crystal. An OLED screen has no lamp: every subpixel is a small light of organic material. Black really is off there."],
      maker: ["Een TFT-LCD gebruikt een actieve matrix: per subpixel een dunnefilmtransistor en een opslagcondensator, rij voor rij aangestuurd. Contrast wordt begrensd door lekkend achtergrondlicht, circa 1000:1 bij IPS. OLED stuurt per subpixel een stroom via twee of meer transistors; contrast is nagenoeg oneindig, maar organische lagen verouderen, blauw het snelst.", "A TFT LCD uses an active matrix: per subpixel a thin-film transistor and a storage capacitor, driven row by row. Contrast is limited by leaking backlight, about 1000:1 for IPS. OLED drives a current per subpixel via two or more transistors; contrast is nearly infinite, but organic layers age, blue the fastest."]
    }
  ],
  proef: {
    w: "lcd",
    kop: ["Proefje: teken een letter met spanning", "Try it: draw a letter with voltage"],
    tekst: ["Tik op een puntje om er spanning op te zetten. Haal ook eens het bovenste filter weg en kijk wat er gebeurt.", "Tap a dot to put voltage on it. Also try taking away the top filter and see what happens."],
    opdracht: ["Maak de letter L, met het bovenste filter erop.", "Make the letter L, with the top filter on."]
  },
  vragen: [
    {
      q: ["Wat gebeurt er met een puntje als je er spanning op zet?", "What happens to a dot when you put voltage on it?"],
      opts: [
        ["Het wordt donker", "It turns dark"],
        ["Het gaat zelf licht geven", "It starts giving off light itself"],
        ["Er gebeurt niets", "Nothing happens"],
        ["Het krijgt dezelfde kleur als de letters ernaast", "It takes on the same colour as the letters next to it"]
      ],
      a: 0,
      why: ["De staafjes gaan rechtop staan, draaien het licht niet meer, en het tweede filter houdt het tegen.", "The rods stand up, no longer turn the light, and the second filter stops it."]
    },
    {
      q: ["Waarom heeft het lettervenster een lampje achter het glas?", "Why does the letter window have a light behind the glass?"],
      opts: [
        ["Het kristal geeft zelf geen licht, het laat het alleen door of niet", "The crystal gives no light itself, it only lets it through or not"],
        ["Om het kristal warm te houden, anders wordt het stijf en traag", "To keep the crystal warm, because otherwise it goes stiff and slow"],
        ["Om te laten zien dat het venster stroom krijgt, net als een aan-lampje", "To show that the display is getting power, just like an on light"],
        ["Om de spanning van elk puntje te meten en door te geven", "To measure the voltage of each dot and pass it on"]
      ],
      a: 0,
      why: ["Een LCD is als een raam met luikjes: het licht komt van achteren (of van buiten).", "An LCD is like a window with shutters: the light comes from behind (or from outside)."]
    },
    {
      q: ["Wat zie je als het bovenste filter er niet op zit?", "What do you see when the top filter is missing?"],
      opts: [
        ["Niets: alle puntjes zijn even licht", "Nothing: all dots are equally light"],
        ["Alles is zwart", "Everything is black"],
        ["De letters in kleur", "The letters in colour"],
        ["Je ziet precies de omgekeerde letters", "You see the exact inverse of the letters"]
      ],
      a: 0,
      why: ["Het kristal draait het licht wel of niet, maar zonder tweede filter merk je dat niet.", "The crystal does or does not turn the light, but without the second filter you cannot tell."]
    }
  ],
  kern: [
    ["Een lichtfilter laat alleen licht door dat in één richting golft.", "A light filter only lets through light that waves in one direction."],
    ["Vloeibaar kristal tussen twee filters draait het licht mee, zodat het toch doorkomt.", "Liquid crystal between two filters turns the light, so it still gets through."],
    ["Spanning zet de kristalstaafjes recht: dan blijft het puntje donker.", "Voltage straightens the crystal rods: then the dot stays dark."]
  ],
  gebouwd: {
    slug: "het-lettervenster",
    wat: ["Je LCD1602 liet letters zien. Elke letter is een vakje van 5 bij 8 puntjes, en elk puntje werkt zo.", "Your LCD1602 showed letters. Each letter is a box of 5 by 8 dots, and each dot works like this."]
  }
});
