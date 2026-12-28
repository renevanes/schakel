import { les } from '../../les.ts';

export default les({
  slug: "app-oled-en-led",
  titel: ["OLED en ledschermen", "OLED and LED screens"],
  doel: ["Ontdek schermen waarin elk pixel zelf licht geeft, en waarom zwart daar echt zwart is.", "Discover screens in which each pixel gives off light itself, and why black is really black there."],
  leer: ["In een OLED-scherm is elk subpixel een piepkleine lichtgevende laag. Er is geen lamp achter: een zwart pixel is gewoon uit. Grote ledschermen en reclameborden doen hetzelfde met losse ledjes.", "In an OLED screen each subpixel is a tiny light-giving layer. There is no lamp behind it: a black pixel is simply off. Big LED screens and billboards do the same with separate LEDs."],
  kaarten: [
    {
      kop: ["Elk pixel een lampje", "Each pixel a light"],
      tekst: ["In een OLED-scherm is elk rood, groen en blauw puntje zelf een lampje. Stroom erdoor laat het oplichten; geen stroom en het is uit. Er hoeft geen lamp achter, en geen luikjes ervoor. Daardoor kan het scherm heel dun zijn. Je kunt het vergelijken met een stadion waarin elke bezoeker een eigen zaklamp heeft, in plaats van één grote schijnwerper met schermpjes ervoor.", "In an OLED screen each red, green and blue dot is itself a light. Current through it makes it light up; no current and it is off. No lamp is needed behind it, and no shutters in front. That is why the screen can be very thin. You can compare it with a stadium where every visitor has their own torch, instead of one big floodlight with little shutters in front."],
      bouwer: ["OLED betekent organische led: een led van koolstofverbindingen in plaats van een kristal. De lichtgevende laag is minder dan een duizendste millimeter dik en wordt op glas of plastic gedampt of gedrukt.", "OLED stands for organic LED: an LED made of carbon compounds instead of a crystal. The light-giving layer is less than a thousandth of a millimetre thick and is vapour-deposited or printed on glass or plastic."],
      maker: ["Elk subpixel heeft zijn eigen stroomdeurtjes die de stroom vasthouden tot de rij weer aan de beurt is. Omdat de helderheid van de stroom afhangt, moet die stroom heel precies zijn; kleine verschillen tussen stroomdeurtjes worden met een meting gecorrigeerd.", "Each subpixel has its own valves that hold the current until the row gets its turn again. Because the brightness depends on the current, that current must be very precise; small differences between valves are corrected with a measurement."]
    },
    {
      kop: ["Echt zwart", "Real black"],
      tekst: ["Bij een OLED is een zwart pixel helemaal uit. Een sterrenhemel in een film ziet er daardoor echt donker uit, met felle puntjes. Op een LCD schijnt de lamp overal een beetje door, en wordt de nacht grijzig. Dat grote verschil tussen licht en donker heet contrast, en je oog vindt dat belangrijker dan nog meer pixels. Zet twee toestellen in een donkere kamer naast elkaar, en je ziet het meteen.", "With an OLED a black pixel is completely off. A starry sky in a film therefore looks really dark, with bright dots. On an LCD the lamp shines through a little everywhere, and the night turns greyish. That big difference between light and dark is called contrast, and your eye finds it more important than even more pixels. Put two sets side by side in a dark room, and you see it at once."],
      bouwer: ["Het verschil tussen het felste wit en het donkerste zwart heet het contrast. Bij een OLED is dat bijna oneindig, omdat zwart nul licht is.", "The difference between the brightest white and the darkest black is called the contrast. With an OLED it is almost infinite, because black is zero light."],
      maker: ["Een OLED kan heel snel schakelen, in een miljoenste seconde in plaats van de paar duizendste van een LCD. Daarom ziet snelle beweging er scherper uit, zonder nasleep.", "An OLED can switch very fast, in a millionth of a second instead of the few thousandths of an LCD. That is why fast movement looks sharper, without a trail."]
    },
    {
      kop: ["Zuinig met donker", "Dark saves power"],
      tekst: ["Omdat een zwart pixel uit is, kost een donker beeld op een OLED weinig stroom. Een donkere stand op je telefoon spaart daardoor echt de accu. Een wit beeld kost juist veel: dan branden alle lampjes. Op een LCD maakt het bijna niets uit, omdat de lamp daar toch wel brandt. Zo kan een telefoon ook de hele dag een klok laten zien: er branden maar een paar puntjes, en de rest is uit.", "Because a black pixel is off, a dark picture on an OLED uses little power. A dark mode on your phone therefore really saves the battery. A white picture costs a lot: then all lights are on. On an LCD it makes hardly any difference, because the lamp there is on anyway. This is also how a phone can show a clock all day: only a few dots are lit, and the rest are off."],
      bouwer: ["Bij een LCD maakt de kleur van het beeld weinig uit voor het verbruik: de lamp brandt toch. Daar spaart alleen een lagere helderheid stroom.", "With an LCD the colour of the picture makes little difference to the consumption: the lamp is on anyway. There only a lower brightness saves power."],
      maker: ["Blauwe OLED-lampjes slijten het snelst. Staat lang hetzelfde beeld stil, zoals een logo, dan slijten die pixels meer, en zie je soms een schim van het logo. Telefoons schuiven vaste dingen daarom een paar pixels heen en weer.", "Blue OLED lights wear out fastest. If the same picture stands still for a long time, such as a logo, those pixels wear more, and you sometimes see a ghost of the logo. Phones therefore shift fixed things a few pixels back and forth."]
    },
    {
      kop: ["Buigen en oprollen", "Bending and rolling up"],
      tekst: ["Omdat er geen lamp en geen dikke glasplaat nodig is, kan een OLED op dun plastic. Zo bestaan er telefoons die dubbelvouwen en tv’s die oprollen in een kast. Een horloge kan een rond scherm hebben dat om je pols buigt. Buigen mag, maar vouwen blijft lastig: na heel veel keren zie je op de vouw een streepje. En het dunne plastic krast eerder dan glas, dus je moet er zuiniger op zijn.", "Because no lamp and no thick glass plate is needed, an OLED can go on thin plastic. That is how there are phones that fold in two and TVs that roll up into a cabinet. A watch can have a round screen that bends around your wrist. Bending is fine, but folding stays hard: after very many times you see a line at the fold. And the thin plastic scratches sooner than glass, so you have to be more careful with it."],
      bouwer: ["De lichtgevende laag gaat stuk door zuurstof en vocht. Een buigbaar scherm moet daarom worden afgesloten met heel dunne laagjes die buigen zonder te scheuren.", "The light-giving layer is damaged by oxygen and moisture. A bendable screen must therefore be sealed with very thin layers that bend without tearing."],
      maker: ["Bij een vouwtelefoon zit de vouw in een bocht van een paar millimeter. Het scherm moet honderdduizenden keren vouwen zonder dat de draadjes tussen de pixels breken.", "With a folding phone the fold sits in a bend of a few millimetres. The screen must fold hundreds of thousands of times without the wires between the pixels breaking."]
    },
    {
      kop: ["Grote schermen met losse ledjes", "Big screens with separate LEDs"],
      tekst: ["Een reclamebord langs de weg of een scherm in een stadion bestaat uit losse ledjes: rood, groen en blauw, centimeters groot. Ze geven zelf licht, net als een OLED, maar zijn veel feller, zodat je ze ook in de zon ziet. Van dichtbij zie je alleen gekleurde stippen, van ver smelten ze samen tot een beeld. Hoe verder het publiek staat, hoe groter de tussenruimte mag zijn.", "A billboard along the road or a screen in a stadium consists of separate LEDs: red, green and blue, centimetres big. They give off light themselves, just like an OLED, but are much brighter, so you see them even in the sun. Up close you only see coloured dots, from far away they melt into a picture. The further away the audience, the bigger the gaps may be."],
      bouwer: ["Van ver weg smelten de ledjes samen tot een beeld. Hoe verder de kijkers, hoe groter de afstand tussen de ledjes mag zijn. Fabrikanten maken steeds kleinere ledjes, tot je ze ook in een tv kunt stoppen.", "From far away the LEDs merge into a picture. The further away the viewers, the bigger the distance between the LEDs may be. Manufacturers make ever smaller LEDs, until you can put them in a TV too."],
      maker: ["Een scherm met piepkleine losse ledjes per subpixel heet microled. Het combineert het echte zwart van OLED met de felheid en levensduur van gewone leds, maar is nog lastig en duur om te maken.", "A screen with tiny separate LEDs per subpixel is called microLED. It combines the real black of OLED with the brightness and lifespan of ordinary LEDs, but is still hard and expensive to make."]
    },
    {
      kop: ["Blauw slijt het snelst", "Blue wears fastest"],
      tekst: ["Elk lampje in een OLED-scherm wordt in de loop der jaren een beetje zwakker. De blauwe lampjes slijten het snelst. Zou het scherm daar niets aan doen, dan wordt het beeld na een paar jaar geler. Daarom zijn de blauwe lampjes vaak groter gemaakt, zodat ze met minder stroom even fel kunnen branden en minder slijten. Laat ook niet dagenlang hetzelfde beeld staan.", "Every lamp in an OLED screen gets a little weaker over the years. The blue lamps wear fastest. If the screen did nothing about it, the picture would get more yellow after a few years. That is why the blue lamps are often made bigger, so they can burn just as brightly with less current and wear less. Do not leave the same picture on for days either."],
      bouwer: ["Ook houdt het scherm bij hoe lang elk lampje heeft gebrand en hoe fel. Als je de tv uitzet, draait hij soms nog even een controle, en geeft lampjes die veel gebruikt zijn een tikje meer stroom. Zo blijft het beeld gelijkmatig. Een telefoon die je een paar jaar gebruikt, merkt hier meestal niets van.", "The screen also keeps track of how long each lamp has burned and how brightly. When you switch the TV off, it sometimes still runs a check, and gives lamps that have been used a lot a little more current. That way the picture stays even. A phone you use for a few years usually shows nothing of this."],
      maker: ["Blauwe OLED-emitters (fluorescent of TADF) hebben de kortste levensduur (LT95) door hogere excitonenergie. Paneelontwerpen gebruiken grotere blauwe subpixels, tandemstructuren (twee gestapelde emissielagen) en per-subpixel-verouderingscompensatie via gebruikstellers en meting van TFT- en OLED-drift. Phosphorescent blauw komt sinds kort in productie.", "Blue OLED emitters (fluorescent or TADF) have the shortest lifetime (LT95) due to higher exciton energy. Panel designs use larger blue subpixels, tandem structures (two stacked emission layers) and per-subpixel ageing compensation via usage counters and measurement of TFT and OLED drift. Phosphorescent blue has recently entered production."]
    },
    {
      kop: ["Piepkleine losse ledjes", "Tiny separate LEDs"],
      tekst: ["Een nieuw soort scherm doet hetzelfde als een stadionbord, maar dan heel klein. Elk pixel bestaat uit drie piepkleine losse ledjes, dunner dan een haar. Ze zijn net zo fel en kleurrijk als gewone ledjes, slijten niet zoals OLED, en geven toch echt zwart, omdat een led die uit staat geen licht geeft. Ze zijn alleen lastig te maken, want er moeten er miljoenen precies goed komen te liggen.", "A new kind of screen does the same as a stadium board, but very small. Every pixel consists of three tiny separate LEDs, thinner than a hair. They are as bright and colourful as ordinary LEDs, do not wear like OLED, and still give true black, because an LED that is off gives no light. They are just hard to make, because millions have to land in exactly the right place."],
      bouwer: ["Het lastige is het maken. Een 4K-scherm heeft bijna vijfentwintig miljoen van zulke ledjes nodig, en elk moet op precies de goede plek terechtkomen en werken. Daarom zijn deze schermen nog heel duur, en vind je ze vooral in heel grote tv’s en in kleine horloges. Fabrieken werken aan manieren om miljoenen ledjes tegelijk te verplaatsen.", "The hard part is making them. A 4K screen needs almost twenty-five million such LEDs, and each must land in exactly the right place and work. That is why these screens are still very expensive, and you find them mainly in very large TVs and in small watches. Factories are working on ways to move millions of LEDs at once."],
      maker: ["MicroLED gebruikt anorganische InGaN- en AlGaInP-leds kleiner dan circa 50 µm per subpixel, elk direct aangestuurd. Mass transfer (stempels, laser-lift-off, fluidische assemblage) moet miljoenen chips met yields boven 99,999 procent plaatsen; defecte pixels vragen redundantie of reparatie. Efficiëntie daalt bij kleine leds door randrecombinatie.", "MicroLED uses inorganic InGaN and AlGaInP LEDs smaller than about 50 µm per subpixel, each driven directly. Mass transfer (stamps, laser lift-off, fluidic assembly) must place millions of chips with yields above 99.999 percent; defective pixels require redundancy or repair. Efficiency drops in small LEDs due to edge recombination."]
    }
  ],
  proef: {
    w: "oledLcd",
    kop: ["OLED of LCD?", "OLED or LCD?"],
    tekst: ["Kies bij elke zin of hij over een OLED-scherm of over een LCD-scherm gaat.", "For each sentence, choose whether it is about an OLED screen or an LCD screen."],
    opdracht: ["Sorteer alle zes de zinnen goed.", "Sort all six sentences correctly."]
  },
  vragen: [
    {
      q: ["Waarom is zwart op een OLED echt zwart?", "Why is black on an OLED really black?"],
      opts: [
        ["Een zwart pixel is helemaal uit", "A black pixel is completely off"],
        ["De lamp achter het scherm is extra donker", "The lamp behind the screen is extra dark"],
        ["OLED gebruikt zwarte inkt", "OLED uses black ink"],
        ["De kristallen staan dwars", "The crystals stand crosswise"]
      ],
      a: 0,
      why: ["Er is geen lamp: elk pixel geeft zelf licht of niets.", "There is no lamp: each pixel gives off light itself or nothing."]
    },
    {
      q: ["Waarom spaart een donkere stand de accu van een telefoon met OLED?", "Why does a dark mode save the battery of a phone with OLED?"],
      opts: [
        ["Donkere pixels branden minder of niet", "Dark pixels burn less or not at all"],
        ["De telefoon rekent dan minder", "The phone calculates less then"],
        ["De lamp achter het scherm gaat uit", "The lamp behind the screen goes off"],
        ["Donker licht is lichter", "Dark light is lighter"]
      ],
      a: 0,
      why: ["Bij een LCD zou het weinig uitmaken: daar brandt de lamp altijd.", "With an LCD it would make little difference: there the lamp is always on."]
    },
    {
      q: ["Waarom kan een OLED buigen en een LCD bijna niet?", "Why can an OLED bend while an LCD hardly can?"],
      opts: [
        ["Een OLED heeft geen lamp en geen dikke glasplaat nodig", "An OLED needs no lamp and no thick glass plate"],
        ["De lichtlaag van een OLED is gemaakt van zacht rubber", "The light layer of an OLED is made of soft rubber"],
        ["LCD-kristallen zijn hard en breken als je ze buigt", "LCD crystals are hard and snap when you bend them"],
        ["Een OLED heeft geen pixels die kunnen scheuren", "An OLED has no pixels that could tear"]
      ],
      a: 0,
      why: ["De lichtlaag kan op dun plastic, zolang hij goed is afgesloten.", "The light layer can go on thin plastic, as long as it is well sealed."]
    }
  ],
  kern: [
    ["In een OLED-scherm geeft elk subpixel zelf licht.", "In an OLED screen each subpixel gives off light itself."],
    ["Een zwart pixel is uit, dus zwart is echt zwart en kost geen stroom.", "A black pixel is off, so black is really black and uses no power."],
    ["Grote ledschermen doen hetzelfde met losse ledjes in tegels.", "Big LED screens do the same with separate LEDs in tiles."]
  ]
});
