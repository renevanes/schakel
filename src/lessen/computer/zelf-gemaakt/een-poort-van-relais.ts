import { les } from '../../les.ts';

export default les({
  slug: "diep-een-poort-van-relais",
  titel: ["Een poort van relais", "A gate made of relays"],
  doel: ["Ontdek hoe je met relais EN (AND), OF (OR) en NIET (NOT) maakt, zoals in de eerste computers.", "Discover how to make AND, OR and NOT with relays, like in the first computers."],
  leer: ["Relais achter elkaar, naast elkaar of met een rustcontact geven dezelfde poorten als stroomdeurtjes.", "Relays in a row, side by side or with a resting contact give the same gates as valves."],
  kaarten: [
    {
      kop: ["Een relais is een poort met één ingang", "A relay is a gate with one input"],
      tekst: ["De spoel is de ingang. Het contact is de uitgang. Stroom op de spoel zet het contact dicht. Net als bij een stroomdeurtje. Alleen beweegt er in een relais echt iets: je hoort het klikken. Een zwak stroompje aan de ene kant kan zo een sterke stroom aan de andere kant aanzetten, en de twee raken elkaar nergens. Ruim honderd jaar geleden werkten hele telefooncentrales op dat klikken, met zalen vol relais.", "The coil is the input. The contact is the output. Current on the coil closes the contact. Just like with a valve. Only in a relay something really moves: you hear it click. This way a weak current on one side can switch on a strong current on the other, and the two never touch. Over a hundred years ago whole telephone exchanges ran on that clicking, with halls full of relays."],
      bouwer: ["In vaktaal: stroom op de spoel is een 1 op de ingang, en een gesloten contact is een 1 op de uitgang. Tussen spoel en contact zit geen elektrische verbinding. Dat heet galvanisch gescheiden. Zo kan een schakeling van 5 volt veilig een lamp op een veel hogere spanning bedienen.", "In technical terms: current through the coil is a 1 on the input, and a closed contact is a 1 on the output. There is no electrical connection between coil and contact. That is called galvanic isolation. It lets a 5 volt circuit safely control a lamp on a much higher voltage."],
      maker: ["Met het maakcontact (NO, normally open) is het relais een buffer: uitgang = ingang. Twee relaiscontacten in serie geven EN (AND), parallel OF (OR). Elke poort is zo met relais te bouwen.", "With the make contact (NO, normally open) the relay is a buffer: output = input. Two relay contacts in series give AND, in parallel OR. Every gate can be built with relays this way."]
    },
    {
      kop: ["Het rustcontact: NIET (NOT)", "The resting contact: NOT"],
      tekst: ["Veel relais hebben ook een contact dat dicht is als er géén stroom op de spoel staat. Gebruik je dat contact, dan heb je een NIET-poort (NOT): stroom op de ingang zet het lampje uit. Zet je er twee achter elkaar, dan krijg je een EN, en naast elkaar een OF. Meer heb je niet nodig om te rekenen. Een relais met beide contacten heeft vaak vijf pootjes: twee voor de spoel en drie voor het schakelen.", "Many relays also have a contact that is closed when there is no current on the coil. Use that contact and you have a NOT gate: current on the input switches the light off. If you put two in a row, you get an AND, and side by side an OR. You need nothing more to calculate. A relay with both contacts often has five legs: two for the coil and three for switching."],
      bouwer: ["Dat contact heet het rustcontact (NC, normally closed). Het andere heet het maakcontact (NO, normally open). Het pootje dat ze delen heet COM. Een relais met alle drie heet een wisselcontact. Zet je twee rustcontacten naast elkaar, dan krijg je een NEN-poort (NAND), en daarmee kun je alles bouwen.", "That contact is called the break contact (NC, normally closed). The other is called the make contact (NO, normally open). The pin they share is called COM. A relay with all three is called a changeover relay. Put two break contacts side by side and you get a NAND gate, and with that you can build everything."],
      maker: ["Het rustcontact (NC, normally closed) geeft uitgang = NIET ingang. Een omschakelcontact heeft beide: NO en NC. Met NIET en EN maak je NEN (NAND), en daarmee elke andere poort.", "The resting contact (NC, normally closed) gives output = NOT input. A changeover contact has both: NO and NC. With NOT and AND you make NAND, and with that every other gate."]
    },
    {
      kop: ["Computers van relais", "Computers made of relays"],
      tekst: ["In 1941 bouwde Konrad Zuse in Berlijn de Z3, een rekenmachine van ongeveer 2.600 relais. Hij klikte en ratelde, en deed ongeveer één optelling per seconde. Jouw stroomdeurtjes kunnen hetzelfde, alleen stil en veel sneller. Het programma stond op een strook met gaatjes, gemaakt van oude film. Raakte er een vuiltje tussen een contact, dan klopte het antwoord niet, en zocht iemand urenlang naar het juiste kastje.", "In 1941 Konrad Zuse built the Z3 in Berlin, a calculating machine of about 2,600 relays. It clicked and rattled, and did about one addition per second. Your valves can do the same, only silently and much faster. The program was on a strip with holes, made from old film. If a speck of dirt got between a contact, the answer was wrong, and someone searched for hours for the right unit."],
      bouwer: ["De Z3 rekende binair, met getallen van 22 bits, en zijn relais klikten zo’n vijf keer per seconde. Vermenigvuldigen duurde ongeveer drie seconden. Een relais moet echt bewegen en slijt na miljoenen keren. Een transistor heeft geen bewegende delen en schakelt gerust miljoenen keren per seconde.", "The Z3 calculated in binary, with numbers of 22 bits, and its relays clicked about five times a second. Multiplying took about three seconds. A relay really has to move and wears out after millions of times. A transistor has no moving parts and easily switches millions of times a second."],
      maker: ["De Z3 gebruikte binaire getallen met een drijvende komma en werd met ponsband geprogrammeerd. Een relais schakelt in circa 10 ms en slijt na miljoenen keren; een transistor schakelt in minder dan een miljardste seconde.", "The Z3 used binary floating-point numbers and was programmed with punched tape. A relay switches in about 10 ms and wears out after millions of operations; a transistor switches in under a billionth of a second."]
    },
    {
      kop: ["Een voorbeeld: NIET met een relais", "An example: NOT with a relay"],
      tekst: ["Zet je lampje op het rustcontact. Zonder stroom op de spoel valt het metalen plaatje terug en is het rustcontact dicht: het lampje brandt. Druk je op de knop voor de spoel, dan trekt de magneet het plaatje weg en gaat het lampje uit. Knop aan, lampje uit: dat is NIET (NOT). In veel gebouwen gaat zo het noodlicht aan: valt de stroom weg, dan laat de magneet los.", "Put your light on the rest contact. With no current on the coil, the metal plate falls back and the rest contact is closed: the light shines. Press the button for the coil and the magnet pulls the plate away and the light goes off. Button on, light off: that is NOT. In many buildings the emergency light comes on this way: if the power fails, the magnet lets go."],
      bouwer: ["Een relais met een gewoon contact en een rustcontact heet een wisselrelais. Het gewone contact geeft wat erin gaat (ingang is uitgang), het rustcontact geeft NIET (NOT).", "A relay with a normal contact and a rest contact is called a changeover relay. The normal contact gives what goes in (input is output), the rest contact gives NOT."],
      maker: ["In schema’s heten de contacten normaal open en normaal gesloten, met een gezamenlijk punt in het midden. Met het rustcontact van het ene relais achter het gewone contact van een tweede bouw je bijvoorbeeld A EN NIET B.", "In diagrams the contacts are called normally open and normally closed, with a common point in the middle. With the rest contact of one relay after the normal contact of a second you build, for example, A AND NOT B."]
    },
    {
      kop: ["Waarom relais langzaam zijn", "Why relays are slow"],
      tekst: ["Een relais moet echt bewegen: de magneet trekt het plaatje aan, en dat duurt een paar duizendste seconde. Daarna stuitert het contact nog even. Daarom kon een computer van relais maar een paar stappen per seconde doen, terwijl een stroomdeurtje miljarden keren per seconde schakelt. Bovendien slijt een contact: na een miljoen klikken werkt het vaak niet goed meer.", "A relay really has to move: the magnet pulls the plate in, and that takes a few thousandths of a second. After that the contact bounces for a moment. That is why a relay computer could only do a few steps a second, while a valve switches billions of times a second. A contact also wears out: after a million clicks it often no longer works well."],
      bouwer: ["Het stuiteren heet denderen: het contact gaat een paar keer open en dicht voordat het stil ligt. Een relaiscomputer moet daarop wachten voordat hij verder rekent.", "The bouncing is called contact bounce: the contact opens and closes a few times before it settles. A relay computer has to wait for that before it calculates any further."],
      maker: ["Een klein relais schakelt in 5 tot 10 milliseconden, een stroomdeurtje op een chip in een paar biljoenste seconde. Dat verschil van ongeveer een miljard keer verklaart waarom de Z3 ongeveer één optelling per seconde deed.", "A small relay switches in 5 to 10 milliseconds, a valve on a chip in a few trillionths of a second. That difference of about a billion times explains why the Z3 did about one addition per second."]
    },
    {
      kop: ["Een voorbeeld: optellen met relais", "An example: adding with relays"],
      tekst: ["Met twee relais die elk tussen twee contacten wisselen, maak je ANDERS (XOR): het lampje brandt als precies één van de twee spoelen stroom krijgt. Dat is dezelfde schakeling als het licht op de trap. Zet je er een EN (AND) van twee relais naast, dan heb je het cijfer en het doorgeven: een opteller voor één kolom. De Z3 deed dat met honderden relais.", "With two relays that each switch between two contacts, you make XOR: the light is on when exactly one of the two coils gets current. That is the same circuit as the light on the stairs. Put an AND of two relays next to it and you have the digit and the carry: an adder for one column. The Z3 did that with hundreds of relays."],
      bouwer: ["Een relais met een wisselcontact heeft een maakcontact en een rustcontact. Verbind je de twee wisselcontacten van twee relais kruiselings, dan krijg je ANDERS (XOR), zonder extra onderdelen. Samen met twee relais in serie voor EN (AND) is dat een halve opteller. Voor een hele opteller, met de doorgegeven 1 van rechts, zijn ongeveer zes relais nodig.", "A relay with a changeover contact has a make contact and a break contact. If you cross-connect the two changeover contacts of two relays, you get XOR, without extra parts. Together with two relays in series for AND that is a half adder. For a full adder, with the 1 passed on from the right, about six relays are needed."],
      maker: ["Relaislogica gebruikt wisselcontacten als 2-op-1-multiplexers; XOR is daarmee goedkoper dan in poortlogica. Shannon toonde in 1937 aan dat zulke contactnetwerken de Booleaanse algebra volgen. In de binaire volledige opteller van de Bell Labs-machines zaten circa zes tot acht relais per bit. Contacten in serie tellen hun overgangsweerstand op.", "Relay logic uses changeover contacts as 2-to-1 multiplexers; XOR is therefore cheaper than in gate logic. In 1937 Shannon showed that such contact networks follow Boolean algebra. The binary full adder of the Bell Labs machines used about six to eight relays per bit. Contacts in series add up their contact resistance."]
    }
  ],
  proef: {
    w: "relaygate",
    kop: ["Proefje: bedraad de relais", "Try it: wire the relays"],
    tekst: ["Twee relais, A en B. Kies hoe hun contacten zitten en kijk naar de waarheidstabel.", "Two relays, A and B. Choose how their contacts are connected and look at the truth table."],
    opdracht: ["Vind alle drie: EN (AND), OF (OR) en NIET (NOT).", "Find all three: AND, OR and NOT."]
  },
  vragen: [
    {
      q: ["Twee relaiscontacten achter elkaar. Welke poort is dat?", "Two relay contacts in a row. Which gate is that?"],
      opts: [
        ["EN (AND)", "AND"],
        ["OF (OR)", "OR"],
        ["NIET (NOT)", "NOT"],
        ["NEN (NAND)", "NAND"]
      ],
      a: 0,
      why: ["De stroom moet door allebei: beide spoelen moeten stroom krijgen.", "The current must go through both: both coils must get current."]
    },
    {
      q: ["Welk contact gebruik je voor NIET (NOT)?", "Which contact do you use for NOT?"],
      opts: [
        ["Het rustcontact, dat dicht is zonder stroom", "The resting contact, closed without current"],
        ["Het contact dat dicht gaat met stroom", "The contact that closes with current"],
        ["Geen contact", "No contact"],
        ["Het beweegbare contact losmaken van zijn aansluiting", "Disconnect the moving contact from its terminal"]
      ],
      a: 0,
      why: ["Zonder stroom op de spoel is het rustcontact dicht: lampje aan. Met stroom gaat het open: lampje uit.", "Without current on the coil the resting contact is closed: light on. With current it opens: light off."]
    },
    {
      q: ["Waarom zijn computers niet van relais gebleven?", "Why did computers not stay made of relays?"],
      opts: [
        ["Relais zijn traag, groot en slijten", "Relays are slow, big and wear out"],
        ["Relais kunnen niet rekenen", "Relays cannot calculate"],
        ["Relais werken alleen met batterijen", "Relays only work with batteries"],
        ["Met relais kun je geen schakelaars koppelen", "Relays cannot be combined as switches"]
      ],
      a: 0,
      why: ["Een relais moet echt bewegen. Een stroomdeurtje niet, en daardoor is het kleiner, sneller en gaat het veel langer mee.", "A relay really has to move. A valve does not, so it is smaller, faster and lasts much longer."]
    }
  ],
  kern: [
    ["Een relais is een poort met één ingang: de spoel is de ingang, het contact de uitgang.", "A relay is a gate with one input: the coil is the input, the contact the output."],
    ["Met het rustcontact maak je een NIET-poort (NOT).", "With the resting contact you make a NOT gate."],
    ["De eerste computers, zoals de Z3 uit 1941, waren van relais gemaakt.", "The first computers, such as the Z3 from 1941, were made of relays."]
  ]
});
