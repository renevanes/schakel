import { les } from '../../les.ts';

export default les({
  slug: "app-veilig-met-stroom-thuis",
  titel: ["Veilig met stroom thuis", "Safe with electricity at home"],
  doel: ["Ontdek waarom 9 volt veilig is en 230 volt niet, en wat de meterkast doet als er iets misgaat.", "Discover why 9 volts is safe and 230 volts is not, and what the fuse box does when something goes wrong."],
  leer: ["Je lichaam remt stroom af, maar niet genoeg voor 230 volt. Daarom zitten er in huis drie beschermingen. Een zekering schakelt uit als er te veel stroom loopt, een aardlekschakelaar als er stroom weglekt, en de aarde voert stroom weg van een metalen kast.", "Your body brakes current, but not enough for 230 volts. That is why a house has three protections. A fuse switches off when too much current flows, a residual current device when current leaks away, and the earth carries current away from a metal case."],
  kaarten: [
    {
      kop: ["Waarom 9 volt veilig is", "Why 9 volts is safe"],
      tekst: ["Je lichaam is een stroomrem. Een droge huid remt heel hard. Een batterij van 9 volt duwt daar zo weinig stroom doorheen dat je niets voelt. 230 volt duwt veel harder: dan loopt er genoeg stroom door je borst om je hart van slag te brengen. Het gaat dus om hoe hard er geduwd wordt én om hoe goed jij remt. Daarom is een stopcontact in de badkamer extra gevaarlijk, en mag je met een batterijtje gerust experimenteren.", "Your body is a brake. Dry skin brakes very hard. A 9-volt battery pushes so little current through it that you feel nothing. 230 volts pushes much harder: then enough current flows through your chest to throw your heart out of rhythm. So it is about how hard the push is and also how well you resist. That is why a socket in the bathroom is extra dangerous, while you can safely experiment with a small battery."],
      bouwer: ["Stroom is spanning gedeeld door hoe hard er geremd wordt. Natte handen remmen ongeveer 1000 ohm. 9 volt geeft dan 9 milliampère, 230 volt geeft 230 milliampère. Vanaf zo’n 30 milliampère door je borst wordt het gevaarlijk.", "Current is voltage divided by how hard it is braked. Wet hands brake about 1000 ohms. 9 volts then gives 9 milliamps, 230 volts gives 230 milliamps. From about 30 milliamps through your chest it becomes dangerous."],
      maker: ["Een droge huid remt wel 100 000 ohm; daar haalt 9 volt nog geen tiende milliampère. Daarom geldt wisselspanning tot 50 volt en gelijkspanning tot 120 volt als veilig om aan te raken. Alles wat je bij Schakel bouwt, werkt op 5 of 9 volt.", "Dry skin brakes as much as 100,000 ohms; 9 volts does not even reach a tenth of a milliamp through that. That is why alternating voltage up to 50 volts and direct voltage up to 120 volts count as safe to touch. Everything you build with Schakel works on 5 or 9 volts."]
    },
    {
      kop: ["De zekering", "The fuse"],
      tekst: ["In de meterkast zit voor elke groep stopcontacten een zekering: een schakelaartje dat uitklapt als er meer stroom loopt dan de draden in de muur aankunnen. Zo wordt een draad nooit zo heet dat hij brand kan maken. Klapt hij uit, dan is dat dus geen storing, maar een waarschuwing. Haal eerst een paar apparaten los en zet hem daarna weer aan. Springt hij meteen weer, dan is er iets kapot.", "In the fuse box there is a fuse for each group of sockets: a little switch that trips when more current flows than the wires in the wall can handle. That way a wire never gets so hot that it can start a fire. If it trips, that is not a fault but a warning. First unplug a few devices and then switch it back on. If it trips again at once, something is broken."],
      bouwer: ["Op elke zekering staat hoeveel ampère hij aankan. Een groep van 16 ampère houdt het tot 230 maal 16 is zo’n 3700 watt. Zet je de oven, de waterkoker en de wasmachine op één groep aan, dan wordt het te veel en springt de zekering.", "Every fuse says how many amps it can handle. A 16-amp group lasts up to 230 times 16, about 3700 watts. Switch on the oven, the kettle and the washing machine on one group, and it gets too much and the fuse trips."],
      maker: ["Een zekering van nu heeft twee manieren om uit te schakelen. Een strookje van twee metalen buigt langzaam als het warm wordt: dat is voor te lang te veel stroom. Een spoel trekt meteen als de stroom ineens enorm wordt, bij kortsluiting: twee draden die elkaar raken zonder iets ertussen. Vroeger was het een dun draadje dat doorsmolt.", "A fuse today has two ways to switch off. A strip of two metals slowly bends as it gets warm: that is for too much current for too long. A coil pulls straight away when the current suddenly becomes huge, in a short circuit: two wires touching with nothing in between. In the past it was a thin wire that melted through."]
    },
    {
      kop: ["De aardlekschakelaar", "The residual current device"],
      tekst: ["Alle stroom die door de ene draad naar een apparaat gaat, moet door de andere draad terugkomen. Komt er minder terug, dan lekt er stroom weg, misschien door iemand heen. De aardlekschakelaar in de meterkast merkt dat en zet binnen een fractie van een seconde alles uit. De zekering beschermt dus het huis, en deze schakelaar beschermt jou. Snel genoeg om erger te voorkomen.", "All the current that goes to a device through one wire must come back through the other wire. If less comes back, current is leaking away, perhaps through someone. The residual current device in the fuse box notices that and switches everything off within a fraction of a second. So the fuse protects the house, and this switch protects you. Fast enough to prevent worse."],
      bouwer: ["Hij springt al bij 30 milliampère verschil, ver voordat het gevaarlijk wordt. Er zit een testknop op: druk er twee keer per jaar op, dan hoor je of hij nog werkt.", "It trips at a difference of just 30 milliamps, long before it becomes dangerous. It has a test button: press it twice a year, and you hear whether it still works."],
      maker: ["De heen- en de terugdraad lopen samen door een ijzeren ring. Zijn de stromen gelijk, dan heffen hun magneetvelden elkaar op. Bij een verschil blijft er een veld over, en dat duwt stroom in een klein spoeltje dat de schakelaar laat vallen, in zo’n 30 milliseconde.", "The out and back wires run together through an iron ring. If the currents are equal, their magnetic fields cancel each other out. With a difference a field remains, and that pushes current in a small coil that drops the switch, in about 30 milliseconds."]
    },
    {
      kop: ["De aarde in een metalen kast", "The earth in a metal case"],
      tekst: ["Een wasmachine of een oven heeft een metalen kast. Raakt binnenin een kapotte draad die kast, dan zou je bij aanraken een schok krijgen. Daarom zit de kast vast aan de aarde: een extra draad die de stroom meteen wegvoert. Je kunt het zien als een vluchtroute: de stroom neemt liever de dikke, makkelijke draad dan de moeilijke weg door jouw lichaam. Gebruik daarom geen oud stopcontact zonder aarde voor zo’n apparaat.", "A washing machine or an oven has a metal case. If a broken wire inside touches that case, you would get a shock when you touch it. That is why the case is fixed to the earth: an extra wire that carries the current away at once. You can see it as an escape route: the current prefers the thick, easy wire to the difficult way through your body. So do not use an old unearthed socket for such a device."],
      bouwer: ["Zo’n apparaat heeft een stekker met metalen lipjes aan de zijkant, en die raken de lipjes in het stopcontact. Lekt er stroom naar de kast, dan gaat die door de aardedraad weg en springt de aardlekschakelaar.", "Such a device has a plug with metal clips on the side, and they touch the clips in the socket. If current leaks to the case, it goes away through the earth wire and the residual current device trips."],
      maker: ["Een apparaat met een kast van plastic en twee lagen isolatie heeft geen aarde nodig: je herkent het aan een vierkantje in een vierkantje op het typeplaatje. De aardedraad van het huis gaat naar een koperen pen diep in de grond, of naar de kabel van de netbeheerder.", "A device with a plastic case and two layers of insulation needs no earth: you recognise it by a square inside a square on the rating plate. The earth wire of the house goes to a copper rod deep in the ground, or to the grid operator’s cable."]
    },
    {
      kop: ["Zelf veilig blijven", "Staying safe yourself"],
      tekst: ["Water en stroom gaan slecht samen: natte huid remt veel minder. Gebruik geen snoer met een kapotte mantel, trek aan de stekker en niet aan het snoer, en zet niet te veel zware apparaten op één stekkerdoos. Gaat er toch iets mis, raak dan nooit iemand aan die vastzit aan de stroom. Zet eerst de stroom uit in de meterkast en bel 112. Raak hem pas aan als alles uit is.", "Water and electricity do not mix well: wet skin brakes much less. Do not use a cord with a broken sheath, pull the plug and not the cord, and do not put too many heavy devices on one power strip. If something does go wrong, never touch someone who is stuck to the current. First switch off the power at the fuse box and call 112. Only touch them once everything is off."],
      bouwer: ["Op een stekkerdoos staat hoeveel hij aankan, meestal 3680 watt. Een opgerold verlengsnoer wordt warmer dan een uitgerold, omdat de warmte niet weg kan. Leg een snoer ook niet onder een kleed.", "A power strip says how much it can handle, usually 3680 watts. A coiled extension cord gets warmer than an uncoiled one, because the heat cannot get away. Do not put a cord under a rug either."],
      maker: ["Werk je aan een lamp of een stopcontact, zet dan eerst de groep uit in de meterkast en meet of er echt geen spanning meer op staat. Een draad in de muur voor 16 ampère is 2,5 vierkante millimeter dik; een dunner snoer wordt bij die stroom te heet.", "If you work on a light or a socket, first switch off the group in the fuse box and measure whether there really is no voltage left. A wire in the wall for 16 amps is 2.5 square millimetres thick; a thinner cord gets too hot at that current."]
    },
    {
      kop: ["Hoeveel stroom gevaarlijk is", "How much current is dangerous"],
      tekst: ["Niet de spanning, maar de stroom door je lichaam doet de schade. Een heel klein beetje voel je als een kriebel. Een beetje meer laat je spieren samentrekken, zodat je een draad soms niet meer los kunt laten. Nog meer kan je hart uit zijn ritme brengen. Daarom springt een aardlekschakelaar er al bij een kleine lekstroom uit, ruim voordat het gevaarlijk wordt.", "Not the voltage but the current through your body does the damage. A tiny bit feels like a tingle. A bit more makes your muscles contract, so that you sometimes cannot let go of a wire. Even more can throw your heart out of rhythm. That is why a residual current device trips at a small leakage current, well before it becomes dangerous."],
      bouwer: ["De grens ligt bij een paar duizendste ampère voor voelen, rond 10 duizendste voor niet meer loslaten, en vanaf zo’n 50 duizendste kan het hart van slag raken. De aardlekschakelaar springt bij 30 duizendste, binnen een fractie van een seconde.", "The limit is a few thousandths of an ampere for feeling, around 10 thousandths for not being able to let go, and from about 50 thousandths the heart can lose its rhythm. The residual current device trips at 30 thousandths, within a fraction of a second."],
      maker: ["Volgens IEC 60479 is de waarneemgrens zo’n 0,5 milliampère, de loslaatgrens rond 10 milliampère en is ventrikelfibrillatie mogelijk vanaf ongeveer 50 milliampère gedurende één seconde. Een aardlekschakelaar van 30 milliampère schakelt bij volle lekstroom binnen 300 milliseconden, in de praktijk vaak binnen 40.", "According to IEC 60479 the threshold of perception is about 0.5 milliamperes, the let-go threshold around 10 milliamperes, and ventricular fibrillation is possible from about 50 milliamperes for one second. A 30 milliampere residual current device trips at full leakage current within 300 milliseconds, in practice often within 40."]
    },
    {
      kop: ["Brand door een los contact", "Fire from a loose contact"],
      tekst: ["De meeste brand door stroom ontstaat niet door een kortsluiting, maar door een slecht contact. Zit een draad los in een stekker, of is een stekkerdoos versleten, dan raken de metalen elkaar maar op een klein puntje. Door dat puntje moet alle stroom, en daar wordt het heet. Een zekering merkt dat niet, want er loopt niet te veel stroom. Een warme stekker is dus een waarschuwing.", "Most electrical fires are not caused by a short circuit, but by a bad contact. If a wire is loose in a plug, or a power strip is worn out, the metals only touch at a tiny point. All the current has to pass through that point, and it gets hot there. A fuse does not notice, because not too much current flows. So a warm plug is a warning."],
      bouwer: ["Ook een opgerolde haspel kan heet worden: de warmte van de draad kan nergens heen. Rol een verlengkabel daarom altijd helemaal af als er een kachel of waterkoker aan hangt.", "A wound-up cable reel can also get hot: the heat from the wire has nowhere to go. So always unroll an extension reel completely when a heater or kettle is plugged in."],
      maker: ["Een overgangsweerstand van 0,1 ohm bij 10 ampère geeft 10 watt warmte op een paar vierkante millimeter, genoeg om kunststof te laten verkolen. Vonkdetectoren in de meterkast (AFDD) herkennen het typische stroompatroon van zo’n vonkend contact. Een haspel draagt opgerold vaak maar 1000 watt, afgerold 3000.", "A contact resistance of 0.1 ohm at 10 amperes gives 10 watts of heat on a few square millimetres, enough to char plastic. Arc fault detection devices (AFDD) recognise the typical current pattern of such a sparking contact. A cable reel often carries only 1000 watts wound up, 3000 unrolled."]
    }
  ],
  proef: {
    w: "beveiliging",
    kop: ["Wat grijpt in?", "What steps in?"],
    tekst: ["Kies bij elk geval wat je beschermt: de zekering, de aardlekschakelaar of de aarde.", "For each case, choose what protects you: the fuse, the residual current device or the earth."],
    opdracht: ["Kies bij alle vijf de goede bescherming.", "Choose the right protection for all five."]
  },
  vragen: [
    {
      q: ["Wat beschermt je thuis tegen stroom?", "What protects you from electricity at home?"],
      opts: [
        ["De aardlekschakelaar in de meterkast", "The residual current device in the fuse box"],
        ["De zekering die bij te veel stroom afslaat", "The fuse that trips with too much current"],
        ["De randaarde in het stopcontact", "The earth pin in the socket"],
        ["Een verlengsnoer dat opgerold blijft", "An extension cord that stays rolled up"],
        ["Een stekker die half in het stopcontact zit", "A plug that sits halfway in the socket"]
      ],
      a: [0, 1, 2],
      why: ["De aardlekschakelaar slaat af als er stroom weglekt, de zekering als er te veel stroom loopt, en de randaarde voert lekstroom af. Een opgerold snoer kan juist warm worden.", "The residual current device trips when current leaks away, the fuse when too much current flows, and the earth pin carries leaking current away. A rolled-up cord can actually get hot."],
      kind: "multiple"
    },
    {
      q: ["Waarom voel je niets van een batterij van 9 volt, en is 230 volt wel gevaarlijk?", "Why do you feel nothing from a 9-volt battery, while 230 volts is dangerous?"],
      opts: [
        ["Je huid remt, en 9 volt duwt te weinig stroom door die rem", "Your skin brakes, and 9 volts pushes too little current through that brake"],
        ["Een batterij geeft gelijkstroom, en gelijkstroom kan nooit kwaad", "A battery gives direct current, and direct current can never do harm"],
        ["De stroom uit een batterij is te langzaam om je hart te bereiken", "The current from a battery is too slow to reach your heart"],
        ["230 volt zit in een dikkere draad, en dikke draden zijn gevaarlijk", "230 volts sits in a thicker wire, and thick wires are dangerous"]
      ],
      a: 0,
      why: ["Stroom is spanning gedeeld door de rem: hoe hoger de spanning, hoe meer stroom door je heen.", "Current is voltage divided by the brake: the higher the voltage, the more current through you."]
    },
    {
      q: ["Waarom springt de zekering als je de oven en de waterkoker op één groep aanzet?", "Why does the fuse trip if you switch on the oven and the kettle on one group?"],
      opts: [
        ["Samen trekken ze meer stroom dan de draad in de muur aankan", "Together they draw more current than the wire in the wall can handle"],
        ["Er lekt dan stroom weg door de metalen kast van de oven", "Current then leaks away through the metal case of the oven"],
        ["De spanning in het stopcontact zakt tot onder 230 volt", "The voltage in the socket drops below 230 volts"],
        ["Twee apparaten met warmte mogen niet tegelijk aan van de netbeheerder", "The grid operator does not allow two heating devices on at once"]
      ],
      a: 0,
      why: ["Te veel stroom maakt de draad heet; de zekering schakelt uit voor dat gevaarlijk wordt.", "Too much current makes the wire hot; the fuse switches off before that gets dangerous."]
    },
    {
      q: ["Hoe merkt de aardlekschakelaar dat er stroom door iemand heen gaat?", "How does the residual current device notice that current is going through someone?"],
      opts: [
        ["Er komt minder stroom terug dan er heen gaat", "Less current comes back than goes out"],
        ["De stroom wordt ineens veel groter dan bij een kortsluiting", "The current suddenly becomes much bigger than in a short circuit"],
        ["Hij voelt de warmte van een lichaam in de buurt van het snoer", "It feels the warmth of a body near the cord"],
        ["De spanning in de meterkast stijgt boven de 230 volt", "The voltage in the fuse box rises above 230 volts"]
      ],
      a: 0,
      why: ["Wat niet terugkomt, lekt ergens weg; bij 30 milliampère verschil springt hij.", "What does not come back leaks away somewhere; at a 30-milliamp difference it trips."]
    }
  ],
  kern: [
    ["Je lichaam remt stroom; 9 volt duwt er te weinig doorheen, 230 volt genoeg om je hart van slag te brengen.", "Your body brakes current; 9 volts pushes too little through, 230 volts enough to throw your heart out of rhythm."],
    ["Een zekering schakelt uit bij te veel stroom, zodat de draden in de muur niet te heet worden.", "A fuse switches off at too much current, so the wires in the wall do not get too hot."],
    ["De aardlekschakelaar schakelt uit als er stroom weglekt; de aarde voert stroom weg van een metalen kast.", "The residual current device switches off when current leaks away; the earth carries current away from a metal case."]
  ]
});
