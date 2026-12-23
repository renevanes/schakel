import { les } from '../../les';

export default les({
  slug: "app-beweging-uit-beeldjes",
  titel: ["Beweging uit stilstaande beeldjes", "Movement from still pictures"],
  doel: ["Ontdek hoe een rij stilstaande plaatjes een vloeiende beweging wordt, en hoeveel plaatjes per seconde daarvoor nodig zijn.", "Discover how a row of still pictures becomes a smooth movement, and how many pictures per second that takes."],
  leer: ["Film en video zijn snel achter elkaar getoonde stilstaande beelden. Vanaf zo’n twaalf per seconde zien je hersenen beweging; 24 tot 60 per seconde ziet er vloeiend uit.", "Film and video are still pictures shown quickly one after another. From about twelve per second your brain sees movement; 24 to 60 per second looks smooth."],
  kaarten: [
    {
      kop: ["Een flipboekje", "A flip book"],
      tekst: ["Teken op elke bladzij van een boekje een poppetje, steeds een tikje verder bewogen. Blader je snel, dan loopt het poppetje. Er beweegt niets op het papier: je hersenen maken van de losse plaatjes een beweging. Film en tv werken precies zo. Dat kunnen ze doordat elk plaatje een fractie van een seconde in je oog blijft hangen, en doordat ze zelf invullen wat er tussenin gebeurde.", "Draw a little figure on each page of a booklet, each time moved a tiny bit further. Flip quickly and the figure walks. Nothing moves on the paper: your brain turns the separate pictures into a movement. Film and TV work exactly like that. They can do that because each picture lingers in your eye for a fraction of a second, and because they fill in themselves what happened in between."],
      bouwer: ["Elk stilstaand plaatje heet een beeldje (frame). Hoeveel beeldjes er per seconde komen, heet de beeldsnelheid, in beeldjes per seconde.", "Each still picture is called a frame. How many frames come per second is called the frame rate, in frames per second."],
      maker: ["Je hersenen zien beweging doordat ze een voorwerp op twee plekken na elkaar als hetzelfde voorwerp herkennen en het pad ertussen invullen. Is de sprong tussen twee beeldjes te groot, dan lukt dat niet meer en zie je losse plaatjes.", "Your brain sees movement because it recognises an object in two places one after another as the same object and fills in the path between them. If the jump between two frames is too big, that no longer works and you see separate pictures."]
    },
    {
      kop: ["Hoeveel per seconde?", "How many per second?"],
      tekst: ["Onder de tien beeldjes per seconde zie je losse plaatjes. Vanaf zo’n twaalf zie je beweging, maar schokkerig. Een bioscoopfilm heeft 24 beeldjes per seconde, tv in Europa 25 of 50, en spelletjes vaak 60 of meer. Bij een spel gaat het niet alleen om mooi: met meer beeldjes zie je iets eerder gebeuren en reageer je dus sneller. Een film voelt met 24 juist goed, omdat we er al bijna honderd jaar aan gewend zijn.", "Under ten frames per second you see separate pictures. From about twelve you see movement, but jerky. A cinema film has 24 frames per second, TV in Europe 25 or 50, and games often 60 or more. With a game it is not only about looks: with more frames you see something happen sooner and so react faster. A film feels right with 24, because we have been used to it for almost a hundred years."],
      bouwer: ["Bij snelle beweging, zoals sport of een spel, zie je het verschil tussen 30 en 60 beeldjes per seconde duidelijk. Bij een rustig gesprek nauwelijks.", "With fast movement, such as sports or a game, you clearly see the difference between 30 and 60 frames per second. With a calm conversation hardly at all."],
      maker: ["Een camera met een sluitertijd die zo lang is als een half beeldje, laat een bewegend voorwerp een beetje uitgesmeerd zien. Die vegen maken 24 beeldjes per seconde vloeiend. Een spel tekent scherpe beeldjes zonder vegen en heeft er daarom meer nodig.", "A camera with a shutter time as long as half a frame shows a moving object slightly smeared. Those smears make 24 frames per second smooth. A game draws sharp frames without smears and therefore needs more of them."]
    },
    {
      kop: ["Flikkeren", "Flickering"],
      tekst: ["Een bioscoopprojector liet elk beeldje twee of drie keer zien, met steeds even donker ertussen. Zo zag je 48 of 72 flitsen per seconde in plaats van 24. Bij minder flitsen zie je het licht flikkeren, en dat is vermoeiend. Uit je ooghoek zie je het nog beter dan recht vooruit, want daar is je oog extra gevoelig voor beweging. Sommige ledlampen flikkeren ook. Zwaai er eens snel met je hand voorlangs: dan zie je losse handen.", "A cinema projector showed each frame two or three times, each time with a moment of dark in between. That way you saw 48 or 72 flashes per second instead of 24. With fewer flashes you see the light flicker, and that is tiring. You see it even better from the corner of your eye than straight ahead, because there your eye is extra sensitive to movement. Some LED lamps flicker too. Wave your hand quickly in front of one: you see separate hands."],
      bouwer: ["Beweging zien en flikkeren zien zijn twee verschillende grenzen. Beweging is al vloeiend bij 24 beeldjes per seconde, maar flikkeren zie je tot zo’n 60 tot 90 flitsen per seconde, vooral uit je ooghoek.", "Seeing movement and seeing flicker are two different limits. Movement is already smooth at 24 frames per second, but you see flicker up to about 60 to 90 flashes per second, especially from the corner of your eye."],
      maker: ["Een led-lamp of scherm dat met PWM wordt gedimd, flikkert ook. Ligt de frequentie onder een paar honderd hertz, dan zien sommige mensen dat of krijgen ze er hoofdpijn van; goede schermen schakelen daarom duizenden keren per seconde.", "An LED lamp or screen dimmed with PWM also flickers. If the frequency is below a few hundred hertz, some people see it or get a headache from it; good screens therefore switch thousands of times per second."]
    },
    {
      kop: ["Tekenfilm en animatie", "Cartoons and animation"],
      tekst: ["Een tekenfilm van een uur met 24 beeldjes per seconde vraagt 86 400 tekeningen. Vroeger tekenden tekenaars die allemaal met de hand. Vaak maakten ze maar één tekening per twee beeldjes, dus twaalf per seconde, en lieten ze elke tekening twee keer zien. Nu rekent een computer veel tussenstappen uit, maar iemand bepaalt nog steeds hoe een figuur beweegt. Dat blijft het echte vak.", "An hour-long cartoon at 24 frames per second takes 86,400 drawings. Animators used to draw them all by hand. They often made only one drawing for every two frames, so twelve per second, and showed each drawing twice. Nowadays a computer works out many of the steps in between, but someone still decides how a figure moves. That remains the real craft."],
      bouwer: ["Nu tekent een computer de tussenbeeldjes. De maker legt alleen de belangrijke houdingen vast, en de computer rekent de stappen ertussen uit. Dat heet tussenbeelden berekenen.", "Now a computer draws the in-between frames. The maker only sets the important poses, and the computer works out the steps in between. That is called calculating in-betweens."],
      maker: ["Bij een 3D-film rekent de computer voor elk beeldje uit hoe het licht door een hele nagebouwde wereld kaatst. Eén beeldje kan uren rekenwerk kosten; een studio gebruikt daarom duizenden computers tegelijk.", "For a 3D film the computer works out for each frame how the light bounces through a whole rebuilt world. One frame can take hours of computing; a studio therefore uses thousands of computers at once."]
    },
    {
      kop: ["Spelletjes en snelle schermen", "Games and fast screens"],
      tekst: ["In een spel tekent de computer elk beeldje pas als je het nodig hebt, want hij weet niet waar je naartoe gaat. Hoe meer beeldjes per seconde hij haalt, hoe sneller het spel reageert als je op een knop drukt. Een VR-bril moet het snelst: hij toont elk oog een eigen beeldje en tekent opnieuw zodra je je hoofd draait. Loopt het beeld achter, dan word je misselijk.", "In a game the computer draws each frame only when you need it, because it does not know where you are going. The more frames per second it manages, the faster the game responds when you press a button. A VR headset has to be fastest: it shows each eye its own picture and draws again as soon as you turn your head. If the picture lags behind, you feel sick."],
      bouwer: ["Bij 60 beeldjes per seconde heeft de computer 16 duizendste seconde per beeldje. Lukt dat niet, dan zakt de beeldsnelheid en voelt het spel stroperig. Een videokaart doet het meeste tekenwerk.", "At 60 frames per second the computer has 16 thousandths of a second per frame. If it cannot manage that, the frame rate drops and the game feels sluggish. A graphics card does most of the drawing."],
      maker: ["Schermen voor spellen verversen 120 tot 240 keer per seconde. Als het scherm ververst terwijl de videokaart halverwege een beeldje is, zie je een scheur in het beeld; daarom wacht het scherm tegenwoordig op de videokaart.", "Screens for games refresh 120 to 240 times per second. If the screen refreshes while the graphics card is halfway through a frame, you see a tear in the picture; that is why the screen nowadays waits for the graphics card."]
    },
    {
      kop: ["Beeldjes erbij verzinnen", "Inventing extra frames"],
      tekst: ["Een film heeft vierentwintig beeldjes per seconde, maar een tv kan er honderd of meer laten zien. Veel tv’s verzinnen daarom beeldjes tussen de echte in. Ze kijken hoe elk stukje van het beeld van het ene beeldje naar het volgende beweegt, en tekenen een beeldje halverwege. Zo lijkt beweging vloeiender. Niet iedereen vindt dat mooi, en daarom kun je het meestal uitzetten.", "A film has twenty-four frames per second, but a TV can show a hundred or more. So many TVs invent frames between the real ones. They look at how every part of the picture moves from one frame to the next, and draw a frame halfway. That makes movement look smoother. Not everyone likes that, and so you can usually switch it off."],
      bouwer: ["Niet iedereen vindt dat mooi. Een bioscoopfilm gaat er soms uitzien als een goedkope soapserie, omdat we dat vloeiende beeld gewend zijn van tv-opnames. En bij snelle beweging maakt de tv weleens fouten, zoals rare randjes rond een bal. Daarom kun je dit op de meeste tv’s uitzetten, en hebben veel tv’s een filmstand die het vanzelf doet.", "Not everyone likes it. A cinema film sometimes starts to look like a cheap soap series, because we are used to that smooth picture from TV recordings. And with fast movement the TV sometimes makes mistakes, such as strange edges around a ball. That is why you can switch this off on most TVs, and many TVs have a film mode that does it for you."],
      maker: ["Motion-compensated frame interpolation (MCFI) schat per blok bewegingsvectoren tussen opeenvolgende frames en synthetiseert tussenframes langs die vectoren. Fouten bij occlusie en snelle beweging geven halo-artefacten. Het soap opera effect komt door het wegvallen van 24p-judder. Filmmaker Mode zet interpolatie en nabewerking standaard uit.", "Motion-compensated frame interpolation (MCFI) estimates motion vectors per block between successive frames and synthesises intermediate frames along those vectors. Errors with occlusion and fast motion give halo artefacts. The soap opera effect comes from the loss of 24p judder. Filmmaker Mode switches interpolation and post-processing off by default."]
    },
    {
      kop: ["Een beeld dat scheurt", "A picture that tears"],
      tekst: ["Een scherm ververst zijn beeld een vast aantal keer per seconde, bijvoorbeeld zestig. Een computerspel tekent beeldjes zo snel als het kan, en dat is niet altijd precies op hetzelfde moment. Komt een nieuw beeldje binnen terwijl het scherm halverwege is, dan zie je boven het oude beeldje en onder het nieuwe: een scheur dwars door het beeld.", "A screen refreshes its picture a fixed number of times per second, for example sixty. A computer game draws frames as fast as it can, and that is not always at exactly the same moment. If a new frame arrives while the screen is halfway, you see the old frame at the top and the new one below: a tear right across the picture."],
      heel: ['bouwer'], bouwer: ["De oude oplossing is wachten: het spel wacht met een nieuw beeldje tot het scherm klaar is. Dan is de scheur weg, maar soms hapert het spel. Nieuwere schermen doen het omgekeerd: zij wachten op de computer. Het scherm ververst pas als er een nieuw beeldje klaar is. Zo is het beeld vloeiend én zonder scheur.", "The old solution is waiting: the game waits with a new frame until the screen is ready. Then the tear is gone, but sometimes the game stutters. Newer screens do the opposite: they wait for the computer. The screen only refreshes when a new frame is ready. That way the picture is smooth and without a tear."],
      maker: ["Screen tearing ontstaat als de framebuffer-swap niet samenvalt met de verticale blanking interval. V-Sync synchroniseert de swap met VBlank, wat bij gemiste deadlines frametijden verdubbelt (stutter) en latency toevoegt. Variable refresh rate (VESA Adaptive-Sync, FreeSync, G-SYNC, HDMI VRR) laat het display de VBlank rekken tot het volgende frame klaar is.", "Screen tearing happens when the framebuffer swap does not coincide with the vertical blanking interval. V-Sync synchronises the swap with VBlank, which doubles frame times on missed deadlines (stutter) and adds latency. Variable refresh rate (VESA Adaptive-Sync, FreeSync, G-SYNC, HDMI VRR) lets the display stretch VBlank until the next frame is ready."]
    }
  ],
  proef: {
    w: "beeldjes",
    kop: ["Hoe vloeiend?", "How smooth?"],
    tekst: ["Een bal stuitert. Schuif aan het aantal beeldjes per seconde en kijk wanneer de bal springt en wanneer hij vloeiend beweegt.", "A ball bounces. Slide the number of frames per second and see when the ball jumps and when it moves smoothly."],
    opdracht: ["Probeer minder dan 10 en minstens 24 beeldjes per seconde.", "Try fewer than 10 and at least 24 frames per second."]
  },
  vragen: [
    {
      q: ["Wat zie je eigenlijk bij een film?", "What do you actually see in a film?"],
      opts: [
        ["Snelle stilstaande beeldjes, waar je hersenen beweging van maken", "Fast still pictures that your brain turns into movement"],
        ["Eén beeld dat echt beweegt, net als een raam naar buiten", "One picture that really moves, just like a window to the outside"],
        ["Lampjes die heel snel rondrijden achter het scherm", "Little lights that race around behind the screen"],
        ["Een opname die de beweging zelf bewaart, zonder losse beeldjes", "A recording that stores the movement itself, without separate frames"]
      ],
      a: 0,
      why: ["Net als een flipboekje: elk beeldje staat stil.", "Just like a flip book: each frame stands still."]
    },
    {
      q: ["Waarom liet een projector elk beeldje twee of drie keer zien?", "Why did a projector show each frame two or three times?"],
      opts: [
        ["Om het flikkeren tegen te gaan", "To prevent flickering"],
        ["Om de film langer te maken", "To make the film longer"],
        ["Om de beweging sneller te maken", "To make the movement faster"],
        ["Omdat er te weinig beeldjes waren", "Because there were too few frames"]
      ],
      a: 0,
      why: ["Flikkeren zie je tot hogere snelheden dan beweging.", "You see flicker up to higher rates than movement."]
    },
    {
      q: ["Waarom wil een spel 60 beeldjes per seconde of meer?", "Why does a game want 60 frames per second or more?"],
      opts: [
        ["Scherpe beeldjes zonder vegen hebben er meer nodig, en het spel reageert sneller", "Sharp frames without smears need more of them, and the game responds faster"],
        ["Omdat spellen langer duren dan films, en je ogen daar sneller moe van worden", "Because games last longer than films, and that makes your eyes tired sooner"],
        ["Om minder stroom te gebruiken, want snelle beeldjes zijn kleiner", "To use less power, because faster frames each take less work"],
        ["Omdat je oog bij minder dan 60 beeldjes per seconde geen beweging ziet", "Because below 60 frames per second your eye sees no movement at all"]
      ],
      a: 0,
      why: ["Een film heeft vegen die beweging gladstrijken; een spel niet.", "A film has smears that smooth the movement; a game does not."]
    }
  ],
  kern: [
    ["Film en video zijn stilstaande beeldjes snel na elkaar.", "Film and video are still pictures quickly one after another."],
    ["Vanaf zo’n twaalf per seconde zie je beweging, vanaf 24 is het vloeiend.", "From about twelve per second you see movement, from 24 it is smooth."],
    ["Flikkeren zie je tot hogere snelheden dan beweging.", "You see flicker up to higher rates than movement."]
  ]
});
