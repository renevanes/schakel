import { les } from '../../les';

export default les({
  slug: "verhaal-samenstellen-passen",
  titel: ["Waarom niet alles past", "Why not everything fits"],
  doel: ["Ontdek waarom onderdelen bij elkaar moeten passen: het voetje, het soort geheugen, genoeg stroom en genoeg ruimte.", "Discover why parts have to fit together: the socket, the kind of memory, enough power and enough room."],
  leer: ["Een processor past alleen in het voetje waarvoor hij gemaakt is, geheugen alleen in de goede sleuf, en de voeding en kast moeten groot genoeg zijn.", "A processor only fits in the socket it was made for, memory only in the right slot, and the power supply and case must be big enough."],
  kaarten: [
    {
      kop: ["Het voetje van de processor", "The processor socket"],
      tekst: ["Een processor zit in een voetje op het moederbord, met ruim duizend contactjes. Elk soort processor heeft een eigen voetje met een eigen naam, zoals AM5 of LGA1700. Kies je een moederbord, dan kijk je eerst of het voetje klopt. Druk nooit door als het niet past. Een processor valt vanzelf op zijn plek, zonder kracht. Moet je duwen, dan ligt hij gedraaid of is het de verkeerde, en een verbogen contactje is bijna niet te herstellen.", "A processor sits in a socket on the motherboard, with well over a thousand little contacts. Every kind of processor has its own socket with its own name, like AM5 or LGA1700. When you choose a motherboard, you first check whether the socket matches. Never force it if it does not fit. A processor drops into place by itself, without force. If you have to push, it is turned the wrong way or it is the wrong one, and a bent contact is almost impossible to repair."],
      bouwer: ["Het voetje (socket) bepaalt welke processors op een moederbord passen. AMD gebruikt nu AM5, Intel gebruikt LGA1700 en LGA1851. Een processor voor het ene voetje past letterlijk niet in het andere: de contactjes zitten anders.", "The socket determines which processors fit on a motherboard. AMD now uses AM5, Intel uses LGA1700 and LGA1851. A processor for one socket literally does not fit in the other: the contacts are placed differently."],
      maker: ["Naast het voetje moet ook de chipset en de BIOS-versie de processor ondersteunen. Een nieuw model in een bestaand voetje vraagt soms eerst een BIOS-update; de lijst met ondersteunde processors van de fabrikant van het moederbord is leidend.", "Besides the socket, the chipset and the BIOS version must also support the processor. A new model in an existing socket sometimes needs a BIOS update first; the motherboard maker’s list of supported processors is the authority."]
    },
    {
      kop: ["Het goede geheugen", "The right memory"],
      tekst: ["Werkgeheugen komt in reepjes. Er zijn verschillende soorten, zoals DDR4 en DDR5. Elke soort heeft een inkeping op een andere plek, zodat je de verkeerde niet in de sleuf kunt duwen. Het moederbord bepaalt welke soort je nodig hebt. Let ook op of het voor een pc of een laptop is, want een laptoplatje is veel korter. Verder is het vooral een kwestie van genoeg: te weinig geheugen maakt een snelle pc alsnog traag.", "Working memory comes in sticks. There are different kinds, like DDR4 and DDR5. Each kind has a notch in a different place, so you cannot push the wrong one into the slot. The motherboard decides which kind you need. Also check whether it is for a PC or a laptop, because a laptop stick is much shorter. Apart from that it is mainly a matter of enough: too little memory makes a fast PC slow after all."],
      heel: ['bouwer'], bouwer: ["DDR4 en DDR5 zijn generaties werkgeheugen. Ze werken op een andere spanning en snelheid, dus een moederbord ondersteunt er maar één. De inkeping in het reepje voorkomt dat je de verkeerde soort plaatst. Twee reepjes tegelijk zijn sneller dan één.", "DDR4 and DDR5 are generations of working memory. They run at a different voltage and speed, so a motherboard supports only one. The notch in the stick prevents you from fitting the wrong kind. Two sticks at once are faster than one."],
      maker: ["DDR5 werkt op 1,1 volt tegenover 1,2 volt bij DDR4 en heeft de spanningsregeling op het reepje zelf. Met twee reepjes in de goede sleuven werkt het geheugen in tweekanaalsmodus, met twee keer de bandbreedte. Welke sleuven dat zijn, staat in de handleiding.", "DDR5 runs at 1.1 volts versus 1.2 volts for DDR4 and has its voltage regulation on the stick itself. With two sticks in the right slots the memory runs in dual-channel mode, with twice the bandwidth. Which slots those are is in the manual."]
    },
    {
      kop: ["Genoeg stroom en genoeg ruimte", "Enough power and enough room"],
      tekst: ["Elk onderdeel vraagt stroom. Tel je alles op, dan moet de voeding wat meer kunnen geven dan nodig, niet minder. En alles moet in de kast passen: een lange videokaart of een hoge koeler past niet in elke kast. Meet dus voordat je kiest. Op de site van de kast staat hoe lang een videokaart mag zijn en hoe hoog een koeler. Een paar millimeter te veel is genoeg om de zijkant niet meer dicht te krijgen.", "Every part needs power. If you add it all up, the power supply must be able to give a bit more than needed, not less. And everything has to fit in the case: a long graphics card or a tall cooler does not fit in every case. So measure before you choose. The website of the case says how long a graphics card may be and how tall a cooler. A few millimetres too many is enough to stop the side panel closing."],
      bouwer: ["Het vermogen van een voeding staat in watt. Tel het verbruik van de processor en de videokaart op, met wat extra voor de rest, en kies een voeding met ruimte over. Bij de kast kijk je naar de grootste lengte van een videokaart en de hoogte van een koeler.", "The power of a power supply is given in watts. Add up the use of the processor and the graphics card, with some extra for the rest, and choose a power supply with room to spare. For the case you look at the maximum length of a graphics card and the height of a cooler."],
      maker: ["Kies een voeding van ongeveer anderhalf keer het verwachte verbruik. Dan is er ruimte voor de korte pieken die een videokaart soms vraagt, en werkt hij in het zuinige midden van zijn bereik. De maten (moederbordformaat, kaartlengte, koelerhoogte) staan in de specificaties van de kast.", "Choose a power supply of about one and a half times the expected use. Then there is room for the short peaks a graphics card sometimes draws, and it works in the efficient middle of its range. The sizes (motherboard format, card length, cooler height) are in the case specifications."]
    },
    {
      kop: ["Een voorbeeld: een pc die net niet past", "An example: a PC that just does not fit"],
      tekst: ["Stel: je koopt een processor met voetje AM5, een moederbord met voetje AM5, en geheugen van de soort DDR4. Het voetje klopt, maar het geheugen niet: borden met AM5 gebruiken DDR5. Het reepje past niet in de sleuf. Daarom kijk je bij elk onderdeel wat het moederbord ondersteunt, en niet alleen naar de prijs. Beter een kwartier zoeken vooraf dan een week wachten op een ander reepje.", "Suppose you buy a processor with socket AM5, a motherboard with socket AM5, and memory of the DDR4 kind. The socket matches, but the memory does not: AM5 boards use DDR5. The stick does not fit in the slot. That is why you check for every part what the motherboard supports, and not just the price. Better to spend a quarter of an hour checking beforehand than a week waiting for another stick."],
      bouwer: ["Het moederbord is het middelpunt van de controle. Zijn voetje, zijn soort geheugen, zijn aansluitingen voor opslag en zijn formaat bepalen wat erbij past. Keuzehulpen op internet zetten die regels voor je naast elkaar.", "The motherboard is the centre of the check. Its socket, its kind of memory, its connections for storage and its size decide what fits with it. Online helpers put those rules side by side for you."],
      maker: ["Let ook op het opstartprogramma van het bord: een nieuwe processor in een ouder bord met hetzelfde voetje werkt soms pas na een update daarvan. Sommige borden kunnen die update zelfs uitvoeren zonder processor, met een knopje op de achterkant.", "Also watch the board’s start-up program: a new processor in an older board with the same socket sometimes only works after an update of it. Some boards can even do that update without a processor, with a button on the back."]
    },
    {
      kop: ["Het formaat van bord en kast", "The size of board and case"],
      tekst: ["Moederborden komen in vaste maten. De gewone grote maat heet ATX, kleiner zijn micro-ATX en mini-ITX. In een grote kast passen al die maten, in een kleine kast alleen kleine borden. Een kleiner bord heeft minder sleuven voor geheugen en kaarten, maar je pc wordt wel een stuk kleiner. Bedenk dus eerst waar de pc komt te staan: onder een bureau is er plaats genoeg, naast een televisie vaak niet.", "Motherboards come in fixed sizes. The usual big size is called ATX, smaller ones are micro-ATX and mini-ITX. A big case fits all those sizes, a small case only small boards. A smaller board has fewer slots for memory and cards, but your PC gets a lot smaller. So first think about where the PC will stand: there is plenty of room under a desk, but often not beside a television."],
      bouwer: ["ATX is 30,5 bij 24,4 centimeter, micro-ATX 24,4 bij 24,4 en mini-ITX 17 bij 17. De schroefgaten zitten op vaste plekken, zodat een kleiner bord ook in een grotere kast past.", "ATX is 30.5 by 24.4 centimetres, micro-ATX 24.4 by 24.4 and mini-ITX 17 by 17. The screw holes are in fixed places, so a smaller board also fits in a bigger case."],
      maker: ["Een mini-ITX-bord heeft meestal één sleuf voor een videokaart en twee voor geheugen. In kleine kasten zijn warmte, de lengte van de videokaart en de hoogte van de koeler de maten die tellen. Fabrikanten geven die op in millimeters.", "A mini-ITX board usually has one slot for a graphics card and two for memory. In small cases heat, the length of the graphics card and the height of the cooler are the measurements that count. Manufacturers give them in millimetres."]
    }
  ],
  proef: {
    w: "pv-past",
    kop: ["Past het?", "Does it fit?"],
    tekst: ["Hier zie je zes keuzes bij het samenstellen van een pc. Kies bij elke keuze of het past.", "Here you see six choices when putting a PC together. For each choice, decide whether it fits."],
    opdracht: ["Beoordeel alle zes de keuzes goed.", "Judge all six choices correctly."]
  },
  vragen: [
    {
      q: ["Waarom past niet elke processor op elk moederbord?", "Why does not every processor fit on every motherboard?"],
      opts: [
        ["Elk soort processor heeft een eigen voetje", "Every kind of processor has its own socket"],
        ["Processors zijn allemaal te groot", "Processors are all too big"],
        ["Een moederbord heeft geen plek voor een processor", "A motherboard has no place for a processor"],
        ["De voeding bepaalt welke processor past", "The power supply decides which processor fits"]
      ],
      a: 0,
      why: ["De contactjes van een voetje zitten op een eigen manier. Een processor voor een ander voetje past er niet in.", "The contacts of a socket are arranged in their own way. A processor for another socket does not fit."]
    },
    {
      q: ["Waarom heeft een geheugenreepje een inkeping?", "Why does a memory stick have a notch?"],
      opts: [
        ["Zodat je de verkeerde soort niet in de sleuf kunt duwen", "So you cannot push the wrong kind into the slot"],
        ["Om het reepje te koelen, want lucht stroomt erdoor", "To cool the stick, as air flows through it"],
        ["Om het reepje lichter te maken voor in een laptop", "To make the stick lighter for use in a laptop"],
        ["Zodat er aan beide kanten meer geheugen op past", "So more memory fits on both sides"]
      ],
      a: 0,
      why: ["DDR4 en DDR5 hebben de inkeping op een andere plek. Zo voorkom je een vergissing.", "DDR4 and DDR5 have the notch in a different place. That prevents a mistake."]
    },
    {
      q: ["Je pc vraagt 450 watt. Welke voeding kies je?", "Your PC needs 450 watts. Which power supply do you choose?"],
      opts: [
        ["Een van ongeveer 650 watt", "One of about 650 watts"],
        ["Een van 300 watt", "One of 300 watts"],
        ["Een van precies 450 watt", "One of exactly 450 watts"],
        ["Het maakt niet uit", "It does not matter"]
      ],
      a: 0,
      why: ["Met ruimte over werkt de voeding rustig en vangt hij pieken op. Te weinig laat de pc uitvallen.", "With room to spare the power supply runs calmly and handles peaks. Too little makes the PC shut down."]
    }
  ],
  kern: [
    ["Een processor past alleen in het voetje (socket) waarvoor hij gemaakt is.", "A processor only fits the socket it was made for."],
    ["Werkgeheugen moet de goede soort zijn, zoals DDR4 of DDR5.", "Working memory must be the right kind, such as DDR4 or DDR5."],
    ["De voeding moet wat meer kunnen geven dan nodig, en de kast moet groot genoeg zijn.", "The power supply must deliver a bit more than needed, and the case must be big enough."]
  ]
});
