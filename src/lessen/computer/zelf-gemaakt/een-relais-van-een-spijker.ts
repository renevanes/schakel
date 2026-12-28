import { les } from '../../les.ts';

export default les({
  slug: "diep-een-relais-van-een-spijker",
  titel: ["Een relais van een spijker", "A relay made of a nail"],
  doel: ["Wikkel draad om een spijker en maak een magneet die je met stroom aan en uit zet. Hij trekt een paperclip aan: een schakelaar die je met stroom bedient.", "Wind wire around a nail and make a magnet you switch on and off with current. It pulls a paperclip: a switch you work with current."],
  leer: ["Een relais is een schakelaar die door een elektromagneet wordt omgezet. Zo werkten de eerste computers.", "A relay is a switch that is flipped by an electromagnet. That is how the first computers worked."],
  kaarten: [
    {
      kop: ["Stroom maakt een magneet", "Current makes a magnet"],
      tekst: ["Loopt er stroom door een draad, dan wordt die draad een zwakke magneet. Wikkel je de draad vaak om een ijzeren spijker, dan worden al die windingen samen een sterke magneet. Alle ijzerdeeltjes in de spijker gaan namelijk dezelfde kant op wijzen, en helpen zo mee. Haal je de stroom weg, dan wijzen ze weer alle kanten op en laat hij los. Test het met een paar paperclips.", "When current flows through a wire, the wire becomes a weak magnet. Wind the wire many times around an iron nail and all those turns together become a strong magnet. All the iron particles in the nail start pointing the same way, and so help along. Take the current away, and they point every way again and it lets go. Test it with a few paper clips."],
      bouwer: ["Zo’n magneet die je aan en uit kunt zetten heet een elektromagneet. De opgerolde draad heet een spoel en de spijker de kern. IJzer in de kern maakt het veld honderden keren sterker dan met alleen lucht. Zacht ijzer is het best: staal blijft na het uitzetten zelf een beetje magnetisch.", "A magnet that you can switch on and off like this is called an electromagnet. The wound wire is called a coil and the nail the core. Iron in the core makes the field hundreds of times stronger than with only air. Soft iron is best: steel stays a little magnetic itself after switching off."],
      maker: ["Een spoel met N windingen en stroom I geeft een veld dat evenredig is met N × I. De ijzeren kern maakt het veld honderden keren sterker. Een relais gebruikt precies zo’n spoel.", "A coil with N turns and current I gives a field proportional to N × I. The iron core makes the field hundreds of times stronger. A relay uses exactly such a coil."]
    },
    {
      kop: ["Meer windingen, minder stroom", "More turns, less current"],
      tekst: ["De kracht hangt af van windingen keer stroom. Met weinig windingen heb je veel stroom nodig, en dan wordt de draad heet. Met veel windingen is minder stroom genoeg. Je mag ze gewoon over elkaar heen wikkelen, zolang je maar steeds dezelfde kant op draait. Gebruik wel draad met een laagje lak of plastic, anders neemt de stroom de kortste weg en doet de rest niet mee.", "The strength depends on turns times current. With few turns you need a lot of current, and then the wire gets hot. With many turns, less current is enough. You can simply wind them on top of each other, as long as you keep turning the same way. Do use wire with a coat of varnish or plastic, or the current takes the shortest route and the rest does not join in."],
      bouwer: ["Reken maar mee: 100 windingen met 0,5 ampère is 50, en 500 windingen met 0,1 ampère is ook 50. De magneet is dus even sterk. Die maat heet ampèrewindingen. De warmte hangt af van de stroom in het kwadraat, en daarom kiezen makers van relais voor veel windingen van dunne draad.", "Do the sum: 100 turns with 0.5 amps is 50, and 500 turns with 0.1 amps is also 50. So the magnet is equally strong. That measure is called ampere-turns. The heat depends on the current squared, and that is why relay makers choose many turns of thin wire."],
      maker: ["Veldsterkte ∝ N × I (ampèrewindingen). Een langere draad heeft wel meer weerstand, en het vermogen in de draad is I × I × R. Daarom gebruikt een relaisspoel veel windingen dun draad bij een kleine stroom.", "Field strength ∝ N × I (ampere-turns). A longer wire does have more resistance, and the power in the wire is I × I × R. That is why a relay coil uses many turns of thin wire at a small current."]
    },
    {
      kop: ["Een schakelaar met een magneet", "A switch with a magnet"],
      tekst: ["Zet de magneet onder een paperclip die tussen twee punaises kan bewegen. Stroom aan: de magneet trekt de clip naar beneden en het rondje van een lampje gaat dicht. Dat heet een relais. Een klein stroompje in de ene kring zet nu de andere kring aan, zonder dat je vinger iets doet. Haal je de batterij van de magneet, dan veert de clip terug. Werkt het niet, maak de afstand dan kleiner: een paar millimeter scheelt veel.", "Put the magnet under a paperclip that can move between two pins. Current on: the magnet pulls the clip down and a light’s loop closes. That is called a relay. A small current in one circuit now switches on the other, without your finger doing anything. If you take the battery off the magnet, the clip springs back. If it does not work, make the gap smaller: a few millimetres make a big difference."],
      bouwer: ["Een relais is een schakelaar die door een elektromagneet wordt bediend. Stroom door de spoel trekt een contact aan, en dat sluit een tweede kring. Zo bestuurt een kleine stroom een andere kring.", "A relay is a switch operated by an electromagnet. Current through the coil pulls a contact, and that closes a second circuit. That way a small current controls another circuit."],
      maker: ["Een relais scheidt de stuurkring (spoel) en de lastkring (contacten) helemaal van elkaar. Het schakelt in circa 5 tot 10 ms. Over de spoel hoort een diode, want bij uitschakelen geeft de spoel een spanningspiek.", "A relay completely separates the control circuit (coil) from the load circuit (contacts). It switches in about 5 to 10 ms. A diode belongs across the coil, because the coil gives a voltage spike when switched off."]
    },
    {
      kop: ["Reken het na: meer windingen", "Work it out: more turns"],
      tekst: ["Met 50 windingen en 0,4 ampère heb je 50 × 0,4 = 20 ampèrewindingen. Wil je hetzelfde met maar 0,2 ampère, dan heb je 100 windingen nodig. Zo spaar je je batterij, en wordt de draad niet heet. Er is wel een grens: een langere draad remt de stroom zelf ook iets af. Meer dan een paar lagen helpt daarom steeds minder, en maakt je spijker vooral dik. Bij een echt relais zit er haarfijn draad op, met duizenden windingen.", "With 50 turns and 0.4 amps you have 50 × 0.4 = 20 ampere-turns. If you want the same with only 0.2 amps, you need 100 turns. That saves your battery, and the wire does not get hot. There is a limit, though: a longer wire also slows the current a little itself. So more than a few layers helps less and less, and mostly makes your nail thick. A real relay has hair-thin wire on it, with thousands of turns."],
      bouwer: ["De kracht van de magneet hangt af van windingen keer stroom. De stroom zelf hangt af van de spanning en de stroomrem (weerstand) van de draad: meer windingen is meer draad, en dus ook meer rem.", "The strength of the magnet depends on turns times current. The current itself depends on the voltage and the brake (resistance) of the wire: more turns is more wire, and so also more braking."],
      maker: ["Twee keer zoveel windingen geeft bij dezelfde spanning twee keer zoveel weerstand, dus de halve stroom: de ampèrewindingen blijven gelijk, maar de warmte in de draad halveert. Daarom hebben spoelen van relais veel windingen van dun draad.", "Twice as many turns gives twice the resistance at the same voltage, so half the current: the ampere-turns stay the same, but the heat in the wire halves. That is why relay coils have many turns of thin wire."]
    },
    {
      kop: ["Waar relais nu nog zitten", "Where relays still are today"],
      tekst: ["Relais zijn niet verdwenen. In een auto schakelt een klein stroompje van een knopje via een relais de grote stroom voor de koplampen of de startmotor. In een wasmachine en in de verwarming zitten ze ook. Je hoort ze soms klikken. Draai je de autosleutel om en hoor je alleen een klik, dan doet het relais het nog wel, maar geeft de accu te weinig voor de motor.", "Relays have not disappeared. In a car a small current from a button switches the big current for the headlights or the starter motor through a relay. They are in washing machines and heating systems too. You sometimes hear them click. If you turn the car key and only hear a click, the relay still works, but the battery gives too little for the motor."],
      bouwer: ["Een relais scheidt twee stroomkringen: een kleine stroom die stuurt, en een grote stroom die geschakeld wordt. Daardoor kan een zwakke chip toch veilig een zwaar apparaat aanzetten.", "A relay separates two circuits: a small current that controls, and a big current that is switched. That way a weak chip can still safely switch on a heavy device."],
      maker: ["Relaiscontacten slijten door vonkjes bij het schakelen; een gewoon relais haalt ongeveer honderdduizend keer schakelen met volle stroom. Wie vaak of geruisloos wil schakelen, gebruikt een relais zonder bewegende delen, met een stroomdeurtje erin.", "Relay contacts wear out from small sparks when switching; an ordinary relay manages about a hundred thousand switchings at full current. If you want to switch often or silently, you use a relay without moving parts, with a valve inside."]
    },
    {
      kop: ["Een vonkje bij uitzetten", "A little spark when switching off"],
      tekst: ["Zet je de stroom door een spoel uit, dan wil de magneet de stroom nog heel even laten doorlopen. Dat geeft een korte, hoge spanning, soms honderden volt. Bij een schakelaar zie je dan een vonkje. Stuur je de spoel met een stroomdeurtje, dan kan die piek het deurtje kapotmaken. Daarom zet je een eenrichtingsklepje (diode) over de spoel. Normaal houdt dat tegen.", "When you switch off the current through a coil, the magnet wants to keep the current flowing for a moment. That gives a short, high voltage, sometimes hundreds of volts. With a switch you then see a little spark. If you drive the coil with a transistor, that spike can break the transistor. That is why you put a diode across the coil. Normally that blocks."],
      bouwer: ["Een spoel slaat energie op in zijn magneetveld. Wordt de stroom plots onderbroken, dan maakt de spoel zelf een spanning die de stroom wil laten doorlopen. Zonder uitweg wordt die spanning zo hoog dat er een vonk overslaat. Een eenrichtingsklepje (diode) andersom over de spoel geeft de stroom een rondje om rustig uit te doven.", "A coil stores energy in its magnetic field. If the current is suddenly interrupted, the coil makes a voltage of its own that wants to keep the current going. Without a way out that voltage gets so high that a spark jumps across. A diode placed the wrong way round across the coil gives the current a loop to die out quietly."],
      maker: ["U = −L · dI/dt: bij snelle onderbreking wordt dI/dt groot en de inductiespanning hoog. De vrijloopdiode (flyback) klemt de spanning op circa 0,7 V boven de voeding; de stroom daalt dan met een tijdconstante L/R, waardoor het relais iets later afvalt. Een zenerdiode in serie laat een hogere klemspanning toe en versnelt het afvallen.", "U = −L · dI/dt: with a fast interruption dI/dt gets large and the induced voltage high. The freewheeling diode (flyback) clamps the voltage at about 0.7 V above the supply; the current then decays with a time constant L/R, so the relay releases slightly later. A zener diode in series allows a higher clamping voltage and speeds up the release."]
    }
  ],
  proef: {
    w: "relay",
    kop: ["Proefje: wikkel je spoel", "Try it: wind your coil"],
    tekst: ["Kies het aantal windingen en batterijen. Kijk hoeveel stroom er loopt, hoe sterk de magneet is en of de draad te warm wordt.", "Choose the number of turns and batteries. See how much current flows, how strong the magnet is and whether the wire gets too hot."],
    opdracht: ["Trek de paperclip aan zonder dat de draad te warm wordt.", "Pull the paperclip without the wire getting too hot."]
  },
  vragen: [
    {
      q: ["Wat gebeurt er met de magneet als je de stroom uitzet?", "What happens to the magnet when you switch the current off?"],
      opts: [
        ["Hij is weg en laat de paperclip los", "It is gone and lets go of the paperclip"],
        ["Hij wordt sterker", "It gets stronger"],
        ["Hij blijft voor altijd", "It stays forever"],
        ["Hij trekt de paperclip juist helemaal tegen de spijker aan", "It pulls the paperclip even tighter against the nail"]
      ],
      a: 0,
      why: ["Een elektromagneet werkt alleen zolang er stroom loopt. Daarom kun je hem als schakelaar gebruiken.", "An electromagnet only works while current flows. That is why you can use it as a switch."]
    },
    {
      q: ["Je spoel wordt heet. Wat helpt?", "Your coil gets hot. What helps?"],
      opts: [
        ["Meer windingen nemen", "Use more turns"],
        ["Meer batterijen nemen", "Use more batteries"],
        ["De knop langer indrukken", "Press the button longer"],
        ["Minder windingen nemen", "Use fewer turns"]
      ],
      a: 0,
      why: ["Meer windingen is meer draad: meer ohm en dus minder stroom, terwijl de magneet even sterk blijft.", "More turns is more wire: more ohms and so less current, while the magnet stays just as strong."]
    },
    {
      q: ["Wat is het verschil tussen een relais en een stroomdeurtje?", "What is the difference between a relay and a valve?"],
      opts: [
        ["Een relais beweegt echt; een stroomdeurtje heeft geen bewegende delen", "A relay really moves; a valve has no moving parts"],
        ["Een relais kan geen lampje aanzetten", "A relay cannot switch on a light"],
        ["Er is geen verschil", "There is no difference"],
        ["Een relais heeft geen stuurstroom nodig en een stroomdeurtje wel", "A relay needs no control current, but a tiny electronic switch does"]
      ],
      a: 0,
      why: ["Allebei zijn schakelaars die je met stroom bedient. Een relais klikt, en dat is langzaam. Een stroomdeurtje is miljoenen keren sneller.", "Both are switches you work with current. A relay clicks, and that is slow. A valve is millions of times faster."]
    }
  ],
  kern: [
    ["Stroom door een draad maakt een magneet; om een spijker gewikkeld wordt die sterk.", "Current through a wire makes a magnet; wound around a nail it becomes strong."],
    ["De kracht hangt af van het aantal windingen keer de stroom.", "The strength depends on the number of turns times the current."],
    ["Een relais is een schakelaar die door zo’n elektromagneet wordt omgezet.", "A relay is a switch that such an electromagnet turns over."]
  ],
  gebouwd: {
    slug: "de-onzichtbare-vinger",
    wat: ["De onzichtbare vinger was een stroomdeurtje: een schakelaar die je met een stroompje bedient. Een relais doet hetzelfde, met een magneet.", "The invisible finger was a valve: a switch you work with a small current. A relay does the same, with a magnet."]
  },
  maak: {
    nodig: [
      ["Een ijzeren spijker van 6 tot 8 cm", "An iron nail of 6 to 8 cm"],
      ["Ongeveer 6 meter gelakt koperdraad van 0,2 tot 0,3 mm", "About 6 metres of enamelled copper wire of 0.2 to 0.3 mm"],
      ["Een batterijhouder met 3 AA-batterijen, een drukknop en een paperclip", "A battery holder with 3 AA batteries, a push button and a paperclip"],
      ["Schuurpapiertje", "A bit of sandpaper"]
    ],
    stappen: [
      ["Laat 15 cm draad vrij en wikkel de rest strak om de spijker, laag over laag, steeds dezelfde kant op. Laat weer 15 cm vrij.", "Leave 15 cm of wire free and wind the rest tightly around the nail, layer over layer, always in the same direction. Leave 15 cm free again."],
      ["Schuur van beide uiteinden 1 cm de lak af, tot het koper glanst.", "Sand 1 cm of the lacquer off both ends, until the copper shines."],
      ["Maak een rondje: batterijen, drukknop en spoel. Druk even op de knop en houd de spijker bij een paperclip.", "Make a loop: batteries, push button and coil. Press the button briefly and hold the nail near a paperclip."],
      ["Zet de spijker onder je paperclipschakelaar uit Een schakelaar van een paperclip. Druk op de knop: de clip klapt naar de punaise en het lampje gaat aan.", "Put the nail under your paperclip switch from A switch made of a paperclip. Press the button: the clip snaps to the pin and the light comes on."]
    ],
    veilig: ["Gebruik batterijen, niet de USB van een laptop of telefoon. De spoel trekt veel stroom: druk alleen kort en laat los als de draad warm wordt. Laat nooit een batterij aangesloten zonder knop.", "Use batteries, not the USB of a laptop or phone. The coil draws a lot of current: press only briefly and let go if the wire gets warm. Never leave a battery connected without a button."]
  }
});
