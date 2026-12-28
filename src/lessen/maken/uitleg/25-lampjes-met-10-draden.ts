import { les } from '../../les.ts';

export default les({
  slug: "maak-25-lampjes-met-10-draden",
  titel: ["25 lampjes met 10 draden", "25 lights with 10 wires"],
  doel: ["Ontdek hoe een bordje 25 lampjes aanstuurt met maar 10 draden, en waarom je dat knipperen niet ziet.", "Discover how a board drives 25 lights with only 10 wires, and why you do not see the blinking."],
  leer: ["De lampjes zitten in rijen en kolommen. Het bordje zet steeds één rij tegelijk aan, heel snel na elkaar. Je oog is te traag om dat te zien en ziet een stilstaand plaatje. Zo heb je maar 10 draden nodig in plaats van 25.", "The lights sit in rows and columns. The board switches on one row at a time, very quickly one after another. Your eye is too slow to see that and sees a still picture. That way you need only 10 wires instead of 25."],
  kaarten: [
    {
      kop: ["Te weinig pinnen", "Too few pins"],
      tekst: ["Elk lampje apart aansluiten kost 25 draden naar 25 pinnen. Zoveel pinnen heeft een klein chipje niet over. Daarom zitten de lampjes in een raster: elk lampje hangt tussen een rijdraad en een kolomdraad. Vijf rijen en vijf kolommen zijn samen tien draden. Je wijst een lampje dus aan zoals een vakje op een schaakbord: met een rij en een kolom. Hoe groter het raster, hoe meer het scheelt.", "Connecting each light separately takes 25 wires to 25 pins. A small chip does not have that many pins to spare. That is why the lights sit in a grid: each light hangs between a row wire and a column wire. Five rows and five columns are ten wires together. So you point to a light like a square on a chessboard: with a row and a column. The bigger the grid, the more it saves."],
      bouwer: ["Een lampje gaat alleen aan als zijn rijdraad stroom geeft en zijn kolomdraad stroom afvoert. Zet je rij 2 en kolom 3 aan, dan brandt precies het lampje op die kruising.", "A light only switches on when its row wire gives current and its column wire takes it away. Switch on row 2 and column 3, and exactly the light at that crossing lights up."],
      maker: ["Een raster van r rijen en k kolommen kost r + k pinnen voor r × k lampjes. Bij 8 × 8 is dat 16 pinnen voor 64 lampjes. Een lampje laat stroom maar één kant op door, zodat er geen stroom via andere lampjes terug kan lopen.", "A grid of r rows and k columns costs r + k pins for r × k lights. For 8 × 8 that is 16 pins for 64 lights. A light only lets current through one way, so no current can flow back through other lights."]
    },
    {
      kop: ["Eén rij tegelijk", "One row at a time"],
      tekst: ["Wil je een plaatje laten zien, dan gaat dat niet in één keer. Zet je twee rijen tegelijk aan, dan gaan ook lampjes aan die uit moeten. Daarom laat het bordje eerst rij 1 zien, dan rij 2, dan rij 3, en zo door, steeds weer opnieuw. Per keer is dus maar een vijfde van de lampjes aan de beurt. Je kunt het zien als vijf mensen die om de beurt één regel van een gedicht voorlezen, maar dan zo snel dat het klinkt als één stem.", "If you want to show a picture, it cannot be done in one go. If you switch on two rows at once, lights that should be off also come on. That is why the board shows row 1 first, then row 2, then row 3, and so on, again and again. So only a fifth of the lights have their turn at any time. You can see it as five people taking turns to read one line of a poem, but so fast that it sounds like one voice."],
      bouwer: ["Dat om de beurt aanzetten heet multiplexen. Een stukje van het programma op de achtergrond doet het voor je: jij zegt welk plaatje je wilt, en het bordje loopt de rijen zelf af.", "Switching on in turns like that is called multiplexing. A part of the program in the background does it for you: you say which picture you want, and the board goes through the rows by itself."],
      maker: ["Op de micro:bit loopt een timer die zo’n paar honderd keer per seconde een onderbreking geeft om de volgende rij te tonen. Elk lampje brandt dus maar een vijfde van de tijd; daarom stuurt het bordje er per keer wat meer stroom door.", "On the micro:bit a timer runs that gives an interruption a few hundred times per second to show the next row. So each light only burns a fifth of the time; that is why the board sends a bit more current through it each time."]
    },
    {
      kop: ["Je oog is te traag", "Your eye is too slow"],
      tekst: ["Een lampje dat heel snel aan en uit gaat, zie je als een lampje dat gewoon brandt. Je oog en hersenen middelen het licht uit over een fractie van een seconde. Een film werkt net zo: losse plaatjes die snel na elkaar komen. Zwaai eens met een fietslampje in het donker, dan trek je een streep licht. Het lampje is steeds op één plek, maar je oog onthoudt waar het net was.", "A light that switches on and off very fast looks like a light that is simply on. Your eye and brain average the light over a fraction of a second. A film works the same way: separate pictures that come quickly one after another. Wave a bike light in the dark, and you draw a streak of light. The light is only ever in one place, but your eye remembers where it just was."],
      bouwer: ["Boven ongeveer 60 keer per seconde zie je bijna geen flikkering meer. Beweeg je het bordje snel of film je het met een telefoon, dan zie je soms wel strepen: dan valt het knipperen op.", "Above about 60 times per second you hardly see any flicker. If you move the board fast or film it with a phone, you sometimes do see stripes: then the blinking shows."],
      maker: ["De grens waarboven flikkeren verdwijnt, heet de flikkerfusiefrequentie; voor het midden van je blikveld ligt die rond 50 tot 90 Hz. Ook de helderheid kan zo: door een lampje een deel van de tijd uit te laten, lijkt het zwakker. De micro:bit kent zo negen standen van helderheid.", "The limit above which flickering disappears is called the flicker fusion frequency; for the centre of your view it is around 50 to 90 Hz. Brightness works the same way: by leaving a light off part of the time, it looks dimmer. The micro:bit has nine brightness levels this way."]
    },
    {
      kop: ["Overal om je heen", "All around you"],
      tekst: ["Hetzelfde trucje zit in klokken, scoreborden en wekkers met cijfers van lampjes, en in grote lichtkranten. Ook een toetsenbord gebruikt een raster: het kijkt rij voor rij welke toets is ingedrukt, zodat honderd toetsen niet honderd draden nodig hebben. Film je zo’n klok met je telefoon, dan zie je soms strepen of ontbrekende cijfers. De camera is dan te snel en betrapt het trucje.", "The same trick is in clocks, scoreboards and alarm clocks with digits made of lights, and in large scrolling signs. A keyboard also uses a grid: it checks row by row which key is pressed, so a hundred keys do not need a hundred wires. If you film such a clock with your phone, you sometimes see stripes or missing digits. The camera is then too fast and catches the trick."],
      bouwer: ["Bij een toetsenbord zet de chip één rij onder spanning en leest dan alle kolommen. Twee toetsen tegelijk is geen probleem, maar bij drie kan er een spooktoets verschijnen. Dure toetsenborden hebben daarom een diode per toets.", "With a keyboard the chip puts one row under voltage and then reads all the columns. Two keys at once is no problem, but with three a ghost key can appear. Expensive keyboards therefore have a diode per key."],
      maker: ["Een spooktoets (ghosting) ontstaat doordat stroom via drie ingedrukte toetsen een omweg vindt naar een vierde kruising. Een diode per toets laat stroom maar één kant op en voorkomt dat. Grote ledschermen combineren multiplexen met schuifregisters die rijen bits doorschuiven.", "A ghost key (ghosting) happens because current finds a detour through three pressed keys to a fourth crossing. A diode per key lets current only one way and prevents that. Large LED screens combine multiplexing with shift registers that shift rows of bits along."]
    },
    {
      kop: ["Plaatjes en letters in het geheugen", "Pictures and letters in memory"],
      tekst: ["Een plaatje op de lampjes is voor het bordje een rij van 25 getallen: voor elk lampje hoe fel het moet zijn. Een letter haalt het uit een tabel waarin voor elke letter een plaatje van 5 bij 5 staat. Laat je tekst lopen, dan schuift het bordje steeds één kolom op. Je kunt dus ook zelf een plaatje maken: teken het op ruitjespapier en schrijf bij elk hokje een getal.", "A picture on the lights is, for the board, a row of 25 numbers: for each light how bright it should be. A letter comes from a table holding a 5-by-5 picture for every letter. If you make text scroll, the board shifts one column at a time. So you can make a picture yourself too: draw it on squared paper and write a number in each box."],
      bouwer: ["Zo’n tabel met plaatjes van letters heet een lettertype (font). Omdat het raster maar 5 lampjes breed is, past er maar één letter tegelijk op; daarom loopt tekst van rechts naar links voorbij.", "Such a table of letter pictures is called a font. Because the grid is only 5 lights wide, only one letter fits at a time; that is why text runs past from right to left."],
      maker: ["Elke letter kost 5 bytes: per kolom 5 bits voor aan of uit. Een heel alfabet met cijfers en tekens past in een paar honderd bytes. Bij lopende tekst schuift het bordje ongeveer elke 150 ms een kolom op; dat getal kun je zelf kiezen.", "Each letter costs 5 bytes: per column 5 bits for on or off. A whole alphabet with digits and symbols fits in a few hundred bytes. With scrolling text the board shifts a column about every 150 ms; you can choose that number yourself."]
    },
    {
      kop: ["Feller en zachter", "Brighter and dimmer"],
      tekst: ["Een lampje is aan of uit. Toch kun je op het bordje elk lampje negen standen geven, van zacht tot fel. Dat komt doordat elke rij toch al snel aan en uit gaat. Het bordje laat een lampje dat zacht moet, maar een klein deel van zijn beurt aan. Je oog ziet dat als minder fel. Zo kun je een hartje rustig laten kloppen, zonder er één onderdeel bij te kopen.", "A light is on or off. Yet on the board you can give every light nine settings, from dim to bright. That is because each row already goes on and off quickly anyway. The board keeps a light that should be dim on for only a small part of its turn. Your eye sees that as less bright. That way you can make a heart beat gently, without buying a single extra part."],
      bouwer: ["Zo werkt het in veel apparaten: het schermpje van een wekker, het lampje van een oplader, en de achtergrond van je telefoonscherm bij zacht licht. Je kunt het zelf zien: zwaai het bordje snel heen en weer in het donker. Dan zie je de lampjes als stippellijntjes, omdat ze in werkelijkheid steeds even uit zijn.", "That is how it works in many devices: the display of an alarm clock, the light of a charger, and the background of your phone screen in dim light. You can see it yourself: swing the board quickly back and forth in the dark. Then you see the lights as dotted lines, because in reality they keep going off briefly."],
      maker: ["Helderheid wordt geregeld met pulsbreedtemodulatie (PWM) binnen de multiplexcyclus: per rijbeurt bepaalt de duty cycle de gemiddelde stroom. De micro:bit kent standen 0 tot 9 (in MakeCode 0 tot 255). Waargenomen helderheid is niet lineair met duty cycle; vaak wordt een gammacorrectie toegepast.", "Brightness is controlled with pulse width modulation (PWM) within the multiplexing cycle: per row turn the duty cycle sets the average current. The micro:bit has levels 0 to 9 (in MakeCode 0 to 255). Perceived brightness is not linear with duty cycle; gamma correction is often applied."]
    },
    {
      kop: ["Spookjes tussen de rijen", "Ghosts between the rows"],
      tekst: ["Soms gloeit er een lampje zwak mee dat eigenlijk uit moet zijn. Dat heet een spooklampje. Het gebeurt als het bordje naar de volgende rij springt, terwijl de draadjes van de vorige rij nog niet helemaal leeg zijn. Even komt er dan een klein beetje stroom door het verkeerde lampje. De oplossing is simpel: alles even helemaal uit, en dan pas de volgende rij aan.", "Sometimes a light glows faintly that should actually be off. That is called a ghost light. It happens when the board jumps to the next row while the wires of the previous row are not quite empty yet. For a moment a little current then goes through the wrong light. The solution is simple: everything off for a moment, and only then the next row on."],
      bouwer: ["De oplossing is simpel: tussen twee rijen alles heel even uit zetten, zodat de draadjes kunnen leeglopen. Dat kost een fractie van de tijd en je ziet het niet. Bij grote lichtkranten met duizenden lampjes rekenen de makers dit precies uit, anders zie je zwakke strepen naast de letters.", "The solution is simple: switch everything off very briefly between two rows, so the wires can drain. That costs a fraction of the time and you do not see it. With big light signs with thousands of lights, the makers calculate this exactly, otherwise you see faint stripes next to the letters."],
      maker: ["Ghosting ontstaat door parasitaire capaciteit van de rij- en kolomlijnen en de schakeltijd van de drivers. Een korte blanking-periode tussen rijen (dead time), of het actief ontladen van de lijnen, voorkomt het. Led-drivers voor grote matrices hebben ingebouwde ghost-onderdrukking (pre-charge, discharge).", "Ghosting is caused by parasitic capacitance of the row and column lines and the switching time of the drivers. A short blanking period between rows (dead time), or actively discharging the lines, prevents it. LED drivers for big matrices have built-in ghost suppression (pre-charge, discharge)."]
    }
  ],
  proef: {
    w: "maak-draden",
    kop: ["Hoeveel draden?", "How many wires?"],
    tekst: ["Een raster heeft evenveel rijen als kolommen. Kies hoeveel draden je nodig hebt.", "A grid has as many rows as columns. Choose how many wires you need."],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Waarom zitten de lampjes in een raster van rijen en kolommen?", "Why are the lights in a grid of rows and columns?"],
      opts: [
        ["Zo heb je veel minder draden en pinnen nodig", "That way you need far fewer wires and pins"],
        ["Zo branden ze allemaal tegelijk feller", "That way they all burn brighter at once"],
        ["Zo kunnen ze ook geluid maken", "That way they can also make sound"],
        ["Zo gaan de batterijen nooit leeg", "That way the batteries never run out"]
      ],
      a: 0,
      why: ["Tien draden voor 25 lampjes in plaats van 25.", "Ten wires for 25 lights instead of 25."]
    },
    {
      q: ["Waarom zie je de rijen niet om de beurt aangaan?", "Why do you not see the rows switching on in turns?"],
      opts: [
        ["Het gaat sneller dan je oog kan volgen", "It goes faster than your eye can follow"],
        ["De rijen gaan echt allemaal tegelijk aan", "The rows really do all switch on at once"],
        ["Het bordje doet het alleen als je niet kijkt", "The board only does it when you are not looking"],
        ["De lampjes onthouden zelf hun licht", "The lights remember their own light"]
      ],
      a: 0,
      why: ["Honderden keren per seconde is te snel voor je oog.", "Hundreds of times per second is too fast for your eye."]
    },
    {
      q: ["Hoeveel draden heeft een raster van 8 bij 8 lampjes nodig?", "How many wires does a grid of 8 by 8 lights need?"],
      opts: [
        ["16", "16"],
        ["64", "64"],
        ["8", "8"],
        ["32", "32"]
      ],
      a: 0,
      why: ["8 rijen plus 8 kolommen.", "8 rows plus 8 columns."]
    }
  ],
  kern: [
    ["In een raster hangt elk lampje tussen een rijdraad en een kolomdraad: 25 lampjes met 10 draden.", "In a grid each light hangs between a row wire and a column wire: 25 lights with 10 wires."],
    ["Het bordje zet steeds één rij tegelijk aan, honderden keren per seconde.", "The board switches on one row at a time, hundreds of times per second."],
    ["Je oog is te traag om dat knipperen te zien en ziet een stilstaand plaatje.", "Your eye is too slow to see that blinking and sees a still picture."]
  ]
});
