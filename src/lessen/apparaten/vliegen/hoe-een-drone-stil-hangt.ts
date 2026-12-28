import { les } from '../../les.ts';

export default les({
  slug: "app-hoe-een-drone-stil-hangt",
  titel: ["Hoe een drone stil hangt", "How a drone hovers"],
  doel: ["Ontdek hoe een drone met vier propellers recht blijft, draait en vooruit vliegt, zonder één roer.", "Discover how a drone with four propellers stays level, turns and flies forwards, without a single control surface."],
  leer: ["Een drone heeft geen roeren. Hij stuurt door elke propeller iets sneller of langzamer te laten draaien. Een klein computertje meet honderden keren per seconde hoe scheef hij hangt en stelt de motoren bij.", "A drone has no control surfaces. It steers by making each propeller turn a little faster or slower. A small computer measures hundreds of times per second how tilted it is and adjusts the motors."],
  kaarten: [
    {
      kop: ["Vier propellers duwen lucht omlaag", "Four propellers push air down"],
      tekst: ["Een propeller is een vleugel die ronddraait. Hij duwt lucht omlaag en wordt zelf omhoog geduwd. Duwen de vier propellers samen precies zo hard als de drone zwaar is, dan blijft hij stil hangen. Iets sneller, en hij stijgt. Zo’n drone met vier propellers heet een quadcopter. Voel maar eens onder een draaiende ventilator: die wind is de lucht die wordt weggeduwd. Een zware accu betekent dus dat de propellers de hele vlucht harder moeten werken.", "A propeller is a wing that spins. It pushes air down and is pushed up itself. If the four propellers together push exactly as hard as the drone is heavy, it hovers. A bit faster, and it climbs. A drone with four propellers is called a quadcopter. Feel the wind of a running fan: that is the air being pushed away. So a heavy battery means the propellers have to work harder for the whole flight."],
      bouwer: ["Een vliegtuig heeft vaart nodig om te vliegen, een drone niet: hij maakt zijn eigen wind. Dat is handig, maar het kost veel stroom. De motoren moeten het hele gewicht dragen, zolang hij in de lucht is. Daarom is de accu vaak na een half uur leeg.", "An aeroplane needs speed to fly, a drone does not: it makes its own wind. That is handy, but it uses a lot of power. The motors must carry the whole weight for as long as it is in the air. That is why the battery is often empty after half an hour."],
      maker: ["Het ideale vermogen om te zweven is het gewicht tot de macht 1,5, gedeeld door de wortel van 2 × ρ × het oppervlak dat de propellers bestrijken. Voor een drone van 0,9 kilo met propellers van 24 centimeter is dat zo’n 40 watt; in het echt is het ongeveer het dubbele.", "The ideal power for hovering is the weight to the power 1.5, divided by the square root of 2 × ρ × the area swept by the propellers. For a 0.9 kilo drone with 24 centimetre propellers that is about 40 watts; in reality it is roughly double."]
    },
    {
      kop: ["Twee linksom, twee rechtsom", "Two one way, two the other"],
      tekst: ["Draait een propeller rechtsom, dan wil de drone zelf linksom gaan tollen. Daarom draaien twee propellers rechtsom en twee linksom. Hun neiging om te tollen heft elkaar precies op, en de drone blijft met zijn neus dezelfde kant op kijken. Wil je dat hij wel draait, dan laat je één paar iets sneller gaan en het andere iets langzamer. Een helikopter heeft daar een kleine propeller op de staart voor.", "If a propeller turns clockwise, the drone itself wants to spin anticlockwise. That is why two propellers turn clockwise and two anticlockwise. Their urge to spin cancels out exactly, and the drone keeps facing the same way. If you do want it to turn, you let one pair go slightly faster and the other slightly slower. A helicopter has a small propeller on its tail for this."],
      bouwer: ["Die neiging om te tollen heet het reactiemoment: duwt de motor de propeller de ene kant op, dan duwt de propeller de drone even hard de andere kant op. Bij het draaien gaat het ene paar 5 procent sneller en het andere 5 procent langzamer. Zo blijft de duw omhoog ongeveer gelijk en zakt hij niet.", "That tendency to spin is called reaction torque: if the motor pushes the propeller one way, the propeller pushes the drone just as hard the other way. To turn, one pair goes 5 per cent faster and the other 5 per cent slower. That way the upward push stays about the same and the drone does not sink."],
      maker: ["De motor oefent een koppel uit op de propeller, en die een even groot tegenkoppel op het frame. Propellers die tegenover elkaar zitten, draaien dezelfde kant op. De som van de vier tegenkoppels is het koppel om de verticale as, de som van de vier krachten de lift.", "The motor exerts a torque on the propeller, and the propeller an equal counter-torque on the frame. Propellers diagonally opposite turn the same way. The sum of the four counter-torques is the torque about the vertical axis, the sum of the four forces the lift."]
    },
    {
      kop: ["Vooruit door te kantelen", "Forwards by tilting"],
      tekst: ["Wil een drone vooruit, dan gaan de achterste propellers iets sneller. De achterkant komt omhoog en de drone hangt schuin. Hij duwt de lucht dan een beetje naar achteren, en vliegt dus naar voren. Opzij en achteruit gaat precies zo, met een ander paar. Doordat hij schuin hangt, duwt hij wat minder recht omhoog. Alle vier de motoren moeten dus een tikje harder, anders zakt hij onderweg. Bij harde wind zie je een drone schuin hangen terwijl hij toch op zijn plek blijft.", "If a drone wants to go forwards, the rear propellers speed up a little. The back rises and the drone hangs at an angle. It then pushes the air slightly backwards, and so it flies forwards. Sideways and backwards work the same way, with a different pair. Because it is tilted, it pushes a little less straight up. So all four motors have to work slightly harder, or it sinks on the way. In a strong wind you see a drone tilt while it still stays in place."],
      bouwer: ["Remmen doet hij door de andere kant op te kantelen. Alles gebeurt dus met vier toerentallen: stijgen, draaien, vooruit en opzij. Omdat er geen bewegende roeren zijn, kan er weinig stukgaan. Daardoor zijn drones zo goedkoop geworden.", "It brakes by tilting the other way. So everything happens with four speeds: climbing, turning, forwards and sideways. With no moving control surfaces, little can break. That is why drones have become so cheap."],
      maker: ["Een quadcopter heeft vier motoren, maar zes vrijheidsgraden. Hij kan dus niet elke beweging los maken: vooruit gaat alleen samen met kantelen. Bij een hoek van 20 graden moet de totale kracht 1 gedeeld door cos 20°, ofwel 6 procent, groter worden om op hoogte te blijven.", "A quadcopter has four motors, but six degrees of freedom. So it cannot make every movement separately: going forwards always comes with tilting. At an angle of 20 degrees the total force must grow by 1 divided by cos 20°, or 6 percent, to stay at the same height."]
    },
    {
      kop: ["Voelen of je scheef hangt", "Feeling whether you are tilted"],
      tekst: ["Een drone valt uit zichzelf meteen om, net als een bezem op je vingertop. Een sensor voelt elke kleine kanteling. Het computertje aan boord geeft dan de lage kant iets meer kracht. Dat gebeurt honderden keren per seconde, zo snel dat jij er niets van ziet. Probeer het zelf met die bezem: jij kijkt naar de top en schuift je hand steeds onder het zwaartepunt. De drone doet hetzelfde, alleen met toeren in plaats van met een hand.", "Left alone a drone topples at once, like a broom on your fingertip. A sensor feels every small tilt. The small computer on board then gives the low side a bit more power. That happens hundreds of times per second, so fast that you see nothing of it. Try it with that broom: you look at the top and keep moving your hand underneath it. The drone does the same, only with motor speed instead of a hand."],
      bouwer: ["Zo steeds opnieuw meten, vergelijken en bijsturen heet een regelkring. In een drone zitten er meer in elkaar. De snelste houdt de stand recht, een langzamere houdt de hoogte vast met een luchtdrukmeter, en de langzaamste houdt de plek vast met GPS.", "Measuring, comparing and adjusting, over and over: that is called a control loop. A drone has several inside each other. The fastest keeps it level, a slower one holds the height with an air pressure sensor, and the slowest holds the position with GPS."],
      maker: ["De binnenste lus regelt de draaisnelheid met de gyroscoop, vaak meer dan 1000 keer per seconde, met een PID-regelaar per as. Daaromheen zitten lussen voor de hoek, de snelheid en de positie. De gyroscoop loopt langzaam weg, dus de versnellingsmeter geeft steeds aan waar beneden is.", "The inner loop controls the rate of turn with the gyroscope, often over 1000 times per second, with a PID controller per axis. Around it are loops for angle, speed and position. The gyroscope slowly drifts, so the accelerometer keeps showing which way is down."]
    },
    {
      kop: ["Regels in de lucht", "Rules in the air"],
      tekst: ["Je mag een drone niet overal laten vliegen. In Europa blijf je onder de 120 meter en moet je hem altijd zelf kunnen zien. Rond vliegvelden is vliegen verboden. Kijk dus eerst op een kaart waar het wel mag. Boven groepen mensen vliegen mag met een gewone drone ook niet, want als er iets misgaat valt er een flink gewicht naar beneden. En heeft hij een camera, dan film je al snel iemands tuin. Vraag het dus gewoon even.", "You are not allowed to fly a drone everywhere. In Europe you stay below 120 metres and must always be able to see it yourself. Flying near airports is forbidden. So first check a map to see where it is allowed. Flying over crowds is not allowed with an ordinary drone either, because if something goes wrong a fair weight comes down. And if it has a camera, you are soon filming someone’s garden. So simply ask first."],
      bouwer: ["Met een camera aan boord of een gewicht vanaf 250 gram moet je je als eigenaar registreren, en voor de meeste drones ook een examen doen. Boven mensen vliegen mag vaak niet. Een camera ziet bovendien snel iets van een ander: vraag toestemming.", "With a camera on board or a weight from 250 grams you must register as the owner, and for most drones also take an exam. Flying over people is often not allowed. A camera also easily sees something of others: ask permission."],
      maker: ["De grens van 120 meter houdt drones onder het gewone vliegverkeer, dat meestal boven 150 meter blijft. Nieuwe drones zenden een herkenningsnummer uit, met hun plek en die van de bestuurder. Met een geofence weigert de drone zelf om een verboden gebied in te vliegen.", "The 120 metre limit keeps drones below ordinary air traffic, which usually stays above 150 metres. New drones broadcast an identification number, with their own position and that of the pilot. With a geofence the drone itself refuses to enter a forbidden area."]
    }
  ],
  proef: {
    w: "app-hoe-een-drone-stil-hangt-p",
    kop: ["Proefje: wat doen de motoren?", "Try it: what do the motors do?"],
    tekst: ["De drone wil iets doen. Kies wat de motoren daarvoor doen.", "The drone wants to do something. Choose what the motors do for it."],
    opdracht: ["Zet elke beweging bij de goede verandering.", "Put each movement with the right change."]
  },
  vragen: [
    {
      q: ["Waarom draaien de propellers van een drone niet allemaal dezelfde kant op?", "Why do a drone’s propellers not all turn the same way?"],
      opts: [
        ["Dan zou de drone zelf gaan tollen", "Then the drone itself would start spinning"],
        ["Dan zou de accu sneller opladen", "Then the battery would charge faster"],
        ["Dan zouden ze elkaar gaan raken", "Then they would hit each other"],
        ["Dan zou hij te veel lawaai maken", "Then it would make too much noise"]
      ],
      a: 0,
      why: ["Elke propeller duwt het frame de andere kant op. Twee aan twee heffen ze dat op.", "Each propeller pushes the frame the other way. In pairs they cancel that out."]
    },
    {
      q: ["Hoe vliegt een drone vooruit?", "How does a drone fly forwards?"],
      opts: [
        ["De achterste propellers draaien sneller en hij kantelt", "The rear propellers turn faster and it tilts"],
        ["Een vijfde propeller achterop duwt hem naar voren", "A fifth propeller at the back pushes it forwards"],
        ["Een roer op de staart buigt de lucht naar achteren", "A rudder on the tail bends the air backwards"],
        ["De voorste propellers stoppen en trekken hem mee", "The front propellers stop and pull it along"]
      ],
      a: 0,
      why: ["Schuin hangend duwt hij de lucht ook wat naar achteren, en gaat hij dus naar voren.", "Hanging at an angle it also pushes air backwards a little, and so it goes forwards."]
    },
    {
      q: ["Waardoor blijft een drone recht hangen als er een windvlaag komt?", "What keeps a drone level when a gust of wind comes?"],
      opts: [
        ["Een computer meet de kanteling en stelt de motoren bij", "A computer measures the tilt and adjusts the motors"],
        ["Het zware frame houdt hem vanzelf recht in de lucht", "The heavy frame keeps it level in the air by itself"],
        ["De propellers klappen in tot de wind weer gaat liggen", "The propellers fold in until the wind drops again"],
        ["De bestuurder drukt honderden keren op een knop", "The pilot presses a button hundreds of times"]
      ],
      a: 0,
      why: ["Honderden keren per seconde meet hij hoe scheef hij hangt en geeft hij de lage kant meer kracht.", "Hundreds of times per second it measures how tilted it is and gives the low side more power."]
    }
  ],
  kern: [
    ["Een drone hangt stil als vier propellers samen precies zijn gewicht dragen.", "A drone hovers when four propellers together carry exactly its weight."],
    ["Hij stuurt alleen door propellers sneller of langzamer te laten draaien.", "It steers only by making propellers turn faster or slower."],
    ["Een regelkring meet honderden keren per seconde de stand en stelt de motoren bij.", "A control loop measures the tilt hundreds of times per second and adjusts the motors."]
  ]
});
