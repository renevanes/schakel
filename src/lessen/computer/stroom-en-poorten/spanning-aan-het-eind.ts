import { les } from '../../les';

export default les({
  slug: "vak-spanning-aan-het-eind",
  titel: ["Spanning aan het eind van een kabel", "Voltage at the end of a cable"],
  doel: ["Verklaar waarom een apparaat soms uitvalt zodra het harder werkt.", "Explain why a device can shut off when it works harder."],
  leer: ["In een echte kabel gaat spanning verloren zodra er stroom door loopt.", "In a real cable, voltage drops when current flows through it."],
  kaarten: [
    {
      kop: ["De heen- en terugweg", "The way there and back"],
      tekst: ["Stroom gaat via de ene draad naar het apparaat en via de andere terug. Beide draden remmen de stroom een klein beetje. Een draad is geen perfecte geleider: hoe langer en dunner, hoe meer hij remt. Een deel van de spanning blijft zo onderweg hangen.", "Current travels to the device on one wire and returns on the other. Both wires resist it a little. A wire is not a perfect conductor: the longer and thinner, the more it resists. Part of the voltage is lost on the way."],
      bouwer: ["Tel de weerstand van beide draden mee. Contacten in stekkers kunnen daar nog weerstand aan toevoegen.", "Count resistance in both wires. Plug contacts can add resistance too."],
      maker: ["Voor hetzelfde soort draad geldt: weerstand wordt groter bij meer lengte en kleiner bij een grotere doorsnede. Laat de voeding dicht.", "With the same wire material, resistance increases with length and gets smaller for thicker wires. Leave the power supply closed."]
    },
    {
      kop: ["Meer stroom, grotere val", "More current, bigger drop"],
      tekst: ["Is het apparaat uit, dan verliest de kabel in ons model niets. Vraagt het apparaat ineens veel stroom, dan zakt de spanning aan zijn kant. Het verlies is de stroom maal de weerstand van de draden. Twee keer zoveel stroom geeft twee keer zoveel val.", "When the device is off, the cable loses nothing in our model. If the device suddenly draws a lot of current, the voltage at its end drops. The loss is the current times the resistance of the wires. Twice the current gives twice the drop."],
      bouwer: ["Spanningsval is stroom × weerstand. Bij 2 ampère door samen 0,5 ohm valt 1 volt over de kabel.", "Voltage drop is current × resistance. At 2 amps through 0.5 ohms in total, the cable drops 1 volt."],
      maker: ["De warmte in de kabel in watt is stroom × stroom × weerstand. Bij twee keer zoveel stroom geeft de kabel vier keer zoveel warmte af.", "Heat in the cable in watts is current × current × resistance. With twice the current, the cable gives off four times as much heat."]
    },
    {
      kop: ["Onder belasting meten", "Measure under load"],
      tekst: ["Een goede waarde zonder apparaat zegt niet alles. Vergelijk op het scherm de spanning bij rust en bij een piek. Een kabel die in rust prima lijkt, kan bij een piek zoveel spanning verliezen dat het apparaat opnieuw opstart.", "A good reading without a device does not tell the whole story. Compare the voltage at idle and at peak on the screen. A cable that looks fine at rest can lose so much voltage at a peak that the device restarts."],
      bouwer: ["Meet aan de kant van het apparaat terwijl het werkt. Een kortere kabel met lagere weerstand kan de spanningsval verkleinen.", "Measure at the device while it is working. A shorter cable with lower resistance can reduce voltage drop."],
      maker: ["In dit model blijft de bron op 5 V en verandert alleen de val over de kabel. In het echt kan ook de spanning van de voeding zakken; vergelijk daarom beide uiteinden.", "In this model the source stays at 5 V and only the cable drop changes. A real supply can drop too, so compare both ends."]
    },
    {
      kop: ["Een kortere kabel kiezen", "Choose a shorter cable"],
      tekst: ["Stel dat de kabel nu nog maar half zoveel weerstand heeft. Voorspel wat er bij dezelfde stroom overblijft aan de kant van het apparaat. Een dikkere of kortere draad is de gewone oplossing als een apparaat te weinig spanning krijgt.", "Suppose the cable now has half as much resistance. Predict how much voltage is left at the device with the same current. A thicker or shorter wire is the usual fix when a device gets too little voltage."],
      bouwer: ["In het voorbeeld halveert de val van 1 V naar 0,5 V. Dan haalt het apparaat bij 2 A precies zijn grens van 4,5 V.", "In the example, the drop halves from 1 V to 0.5 V. At 2 A the device then just meets its 4.5 V limit."],
      maker: ["Ontwerp met een marge: weerstand en stroom zijn niet altijd exact gelijk. Een uitkomst precies op de grens is in een echt ontwerp geen garantie.", "Design with a margin: resistance and current are not always exact. A result right at the limit is no guarantee in a real design."]
    },
    {
      kop: ["Hoe dik moet de kabel zijn?", "How thick must the cable be?"],
      tekst: ["Het apparaat werkt vanaf 4,5 volt en vraagt hooguit 2 ampère. Van de 5 volt mag de kabel dus 0,5 volt kosten. Hoeveel weerstand mag de kabel dan hebben, heen en terug samen?", "The device works from 4.5 volts and draws at most 2 amps. So the cable may cost 0.5 volts of the 5 volts. How much resistance may the cable have, there and back together?"],
      bouwer: ["Deel de toegestane val door de grootste stroom: 0,5 V ÷ 2 A = 0,25 ohm. Meer weerstand mag de kabel samen niet hebben, anders valt het apparaat bij de piek uit.", "Divide the allowed drop by the largest current: 0.5 V ÷ 2 A = 0.25 ohms. The cable may not have more resistance in total, or the device shuts off at the peak."],
      maker: ["Een koperdraad van 1 meter en 0,5 vierkante millimeter dik heeft ongeveer 0,035 ohm. Heen en terug is dat 0,07 ohm. Bij 2 A valt er dan 0,14 V over en wordt de kabel 2 × 2 × 0,07 = 0,28 W warm.", "A copper wire 1 metre long and 0.5 square millimetres thick has about 0.035 ohms. There and back that is 0.07 ohms. At 2 A it then drops 0.14 V and the cable gets 2 × 2 × 0.07 = 0.28 W warm."]
    }
  ],
  proef: {
    w: "spanningsval",
    kop: ["Laat de spanning zakken", "Make the voltage fall"],
    tekst: ["De bron is 5 V. De kabel is samen 0,5 ohm. Het apparaat werkt vanaf 4,5 V. Kies de belasting waarbij het uitvalt.", "The supply is 5 V. Total cable resistance is 0.5 ohms. The device works from 4.5 V upwards. Select the load that makes it shut off."],
    opdracht: ["Vind de stand onder 4,5 V.", "Find the setting below 4.5 V."]
  },
  vragen: [
    {
      q: ["Waar meet je of het apparaat bij een stroompiek nog genoeg spanning krijgt?", "Where do you check that the device still gets enough voltage at peak current?"],
      opts: [
        ["Op de aansluiting van het werkende apparaat", "At the connection on the running device"],
        ["Alleen aan de bron, zonder apparaat", "Only at the source, without the device"],
        ["In het midden van één losse draad", "In the middle of one disconnected wire"],
        ["Op het label van de kabel", "On the cable label"]
      ],
      a: 0,
      why: ["Meet waar de spanning telt, terwijl er echt stroom loopt.", "Measure where voltage matters while current is flowing."]
    },
    {
      q: ["Hoe verandert de spanningsval als de stroom verdubbelt bij dezelfde weerstand?", "How does the voltage drop change if current doubles at the same resistance?"],
      opts: [
        ["Hij verdubbelt", "It doubles"],
        ["Hij halveert", "It halves"],
        ["Hij stijgt met 2 V", "It rises by 2 V"],
        ["Hij blijft gelijk", "It stays the same"]
      ],
      a: 0,
      why: ["Stroom × weerstand geeft de spanningsval.", "Current × resistance gives voltage drop."]
    },
    {
      q: ["Wat is de spanningsval over 0,5 ohm bij 1 A?", "What is the voltage drop across 0.5 ohms at 1 A?"],
      opts: [
        ["0,5 V", "0.5 V"],
        ["1 V", "1 V"],
        ["2 V", "2 V"],
        ["4,5 V", "4.5 V"]
      ],
      a: 0,
      why: ["4,5 V is de spanning die bij de bron van 5 V overblijft, niet de val.", "4.5 V is the voltage remaining from a 5 V source, not the drop."]
    }
  ],
  kern: [
    ["De weerstand van de heen- en terugdraad telt mee.", "Resistance in both the outbound and return wires matters."],
    ["Bij meer stroom valt er meer spanning over dezelfde kabel.", "With more current, more voltage drops across the same cable."],
    ["Meet spanning bij het apparaat terwijl het werkt.", "Measure voltage at the device while it operates."]
  ],
  gebouwd: {
    slug: "je-eerste-lampje",
    wat: ["Bij je eerste lampje kwam de stroom over draadjes van de voeding naar het lampje. Nu reken je uit hoeveel spanning zulke draden kosten.", "With your first light the current came over wires from the supply to the light. Now you work out how much voltage such wires cost."]
  }
});
