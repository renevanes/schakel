import { les } from '../../les.ts';

export default les({
  slug: "app-watt-en-kilowattuur",
  titel: ["Watt en kilowattuur", "Watts and kilowatt-hours"],
  doel: ["Ontdek wat watt en kilowattuur zeggen, en reken uit wat een apparaat per dag gebruikt.", "Discover what watts and kilowatt-hours say, and work out what a device uses per day."],
  leer: ["Watt zegt hoe snel een apparaat energie gebruikt. Kilowattuur zegt hoeveel energie het samen is: watt maal uren. Een waterkoker gebruikt veel per seconde maar staat kort aan; een koelkast gebruikt weinig maar staat altijd aan.", "Watts say how fast a device uses energy. Kilowatt-hours say how much energy it is in total: watts times hours. A kettle uses a lot per second but is on briefly; a fridge uses little but is always on."],
  kaarten: [
    {
      kop: ["Hoe snel", "How fast"],
      tekst: ["Op elk apparaat staat een getal in watt. Dat zegt hoe snel het energie gebruikt. Een ledlamp gebruikt zo’n 8 watt, een laptop 50, een waterkoker 2000. Hoe meer watt, hoe meer energie per seconde. Het is als de kraan van een bad: een groot getal is een kraan die ver openstaat. Zoek maar eens naar het plaatje op de onderkant van een apparaat, vlak bij het snoer. Meestal staat daar het aantal watt, met een W erachter.", "Every device has a number in watts. It says how fast it uses energy. An LED lamp uses about 8 watts, a laptop 50, a kettle 2000. The more watts, the more energy per second. It is like the tap of a bath: a big number is a tap that is wide open. Have a look for the label on the bottom of a device, near the cord. It usually gives the number of watts, followed by a W."],
      bouwer: ["Watt is spanning maal stroom. Een waterkoker op 230 volt die 8,7 ampère trekt gebruikt 2000 watt. Dat heet het vermogen.", "Watts are voltage times current. A kettle on 230 volts drawing 8.7 amps uses 2000 watts. That is called the power."],
      maker: ["Een watt is één joule per seconde. Een mens in rust maakt ongeveer 100 watt warmte; een kamer vol mensen verwarmt zichzelf dus een beetje.", "A watt is one joule per second. A person at rest makes about 100 watts of heat; a room full of people therefore heats itself a little."]
    },
    {
      kop: ["Hoeveel samen", "How much in total"],
      tekst: ["Hoeveel energie je gebruikt hangt ook af van hoe lang iets aanstaat. 1000 watt een uur lang is één kilowattuur. Op je energierekening betaal je per kilowattuur. Je kunt er op veel manieren aankomen: een kachel van 1000 watt doet er een uur over, een lamp van 10 watt honderd uur. Allebei hebben ze dan precies evenveel gebruikt, en kosten ze dus evenveel.", "How much energy you use also depends on how long something is on. 1000 watts for one hour is one kilowatt-hour. On your energy bill you pay per kilowatt-hour. You can get there in many ways: a 1000 watt heater takes an hour, a 10 watt lamp a hundred hours. Both have then used exactly the same, so they cost the same."],
      bouwer: ["Kilowattuur is kilowatt maal uren. Een waterkoker van 2000 watt die zes minuten aanstaat gebruikt 2 maal 0,1 is 0,2 kilowattuur. Een ledlamp van 8 watt doet daar 25 uur over.", "Kilowatt-hours are kilowatts times hours. A 2000-watt kettle on for six minutes uses 2 times 0.1 is 0.2 kilowatt-hours. An 8-watt LED lamp takes 25 hours for that."],
      maker: ["Een kilowattuur is 3,6 miljoen joule. Daarmee til je een auto van een ton zo’n 360 meter omhoog, of kook je ruim tien liter water.", "A kilowatt-hour is 3.6 million joules. With it you lift a one-tonne car about 360 metres up, or boil over ten litres of water."]
    },
    {
      kop: ["Wat veel gebruikt", "What uses a lot"],
      tekst: ["Apparaten die warmte maken gebruiken het meest: de waterkoker, de oven, de wasdroger, verwarming. Licht en elektronica gebruiken veel minder. Een telefoon een jaar lang opladen kost ongeveer evenveel als de oven twee uur aanzetten. Loop eens door het huis en raad bij elk apparaat of het warmte maakt. Dan heb je de grote verbruikers zo gevonden, zonder één getal te lezen.", "Devices that make heat use the most: the kettle, the oven, the tumble dryer, heating. Light and electronics use much less. Charging a phone for a whole year costs about as much as running the oven for two hours. Walk through the house and guess for each device whether it makes heat. You will find the big users in no time, without reading a single number."],
      bouwer: ["Warmte maken met een draad die gloeit is duur, want elke watt warmte kost een watt stroom. Een warmtepomp haalt warmte uit de lucht en levert drie tot vier keer zoveel warmte als hij aan stroom gebruikt.", "Making heat with a glowing wire is expensive, because every watt of heat costs a watt of electricity. A heat pump takes heat from the air and delivers three to four times as much heat as it uses in electricity."],
      maker: ["Een telefoonaccu van 15 wattuur dagelijks opladen is per jaar zo’n 5,5 kilowattuur. Een oven op 2,5 kilowatt doet daar ruim twee uur over.", "Charging a 15 watt-hour phone battery daily is about 5.5 kilowatt-hours per year. An oven at 2.5 kilowatts takes just over two hours for that."]
    },
    {
      kop: ["Sluipverbruik", "Standby use"],
      tekst: ["Veel apparaten gebruiken ook stroom als ze uit lijken: de tv op stand-by, een lader zonder telefoon, een router. Elk apart is dat weinig, maar ze staan dag en nacht aan. Dat heet zo omdat je het niet merkt: er brandt geen lamp en je hoort niets. Een stekkerdoos met een knop helpt, want daarmee zet je een hele hoek van de kamer in één keer echt uit.", "Many devices also use power when they seem off: the TV on standby, a charger without a phone, a router. Each one separately is little, but they are on day and night. It is easy to miss: no light is on and you hear nothing. A power strip with a switch helps, because it really turns off a whole corner of the room in one go."],
      bouwer: ["Een apparaat dat 2 watt sluipt, gebruikt per jaar 2 maal 8760 uur is ruim 17 kilowattuur. Tien van die apparaten samen zijn zo veel als een koelkast.", "A device that uses 2 watts on standby uses 2 times 8760 hours per year, just over 17 kilowatt-hours. Ten of those devices together are as much as a fridge."],
      maker: ["In Europa mag een nieuw apparaat op stand-by hooguit een halve tot één watt gebruiken. Een stekkerdoos met schakelaar zet alles echt uit.", "In Europe a new device on standby may use at most half a watt to one watt. A power strip with a switch turns everything off for real."]
    },
    {
      kop: ["Meten", "Measuring"],
      tekst: ["Je kunt meten wat een apparaat gebruikt met een meetstekker tussen stopcontact en apparaat. In de meterkast telt een meter alle kilowatturen van het hele huis. Probeer het eens met iets wat je elke dag gebruikt. Eerst raden en dan pas kijken is het leukst, want bijna iedereen zit ernaast. Bij een koelkast meet je het best een hele dag, omdat die steeds aan en uit gaat.", "You can measure what a device uses with a meter plug between socket and device. In the fuse box a meter counts all the kilowatt-hours of the whole house. Try it with something you use every day. Guessing first and only then looking is the most fun, because almost everyone is wrong. With a fridge it is best to measure for a whole day, because it keeps switching on and off."],
      bouwer: ["Een slimme meter geeft elke paar seconden door hoeveel het huis op dat moment gebruikt. Zet je de waterkoker aan, dan zie je het getal meteen 2000 watt omhoog springen.", "A smart meter reports every few seconds how much the house uses at that moment. Switch on the kettle, and you see the number jump up by 2000 watts straight away."],
      maker: ["De meter meet tegelijk spanning en stroom en vermenigvuldigt die duizenden keren per seconde. Bij een huis met zonnepanelen kan hij ook terugtellen, als het huis meer levert dan het gebruikt.", "The meter measures voltage and current at the same time and multiplies them thousands of times per second. In a house with solar panels it can also count back, when the house delivers more than it uses."]
    },
    {
      kop: ["Reken mee: waterkoker of koelkast?", "Work it out: kettle or fridge?"],
      tekst: ["De waterkoker gebruikt 2000 watt, maar staat op een dag samen zo’n drie minuten aan. Dat is 2000 watt maal een twintigste uur: 100 wattuur. De koelkast gebruikt gemiddeld maar 40 watt, maar dan wel 24 uur lang: 960 wattuur. De zuinige koelkast gebruikt per dag bijna tien keer zoveel. Een klein getal dat nooit stopt, wint het dus van een groot getal dat even langskomt.", "The kettle uses 2000 watts, but is on for only about three minutes a day in total. That is 2000 watts times a twentieth of an hour: 100 watt-hours. The fridge uses only 40 watts on average, but for 24 hours: 960 watt-hours. The thrifty fridge uses almost ten times as much per day. So a small number that never stops beats a big number that only drops by."],
      bouwer: ["Watt zegt hoe snel, uren zeggen hoe lang. 2 kilowatt × 0,05 uur = 0,1 kilowattuur. 0,04 kilowatt × 24 uur = 0,96 kilowattuur. Wie wil besparen, kijkt dus niet alleen naar het grootste getal op het plaatje.", "Watts say how fast, hours say how long. 2 kilowatts × 0.05 hours = 0.1 kilowatt-hours. 0.04 kilowatts × 24 hours = 0.96 kilowatt-hours. So if you want to save, do not just look at the biggest number on the label."],
      maker: ["Een koelkast slaat aan en uit: de compressor trekt zo’n 100 watt, maar draait maar een deel van de tijd. Die 40 watt is het gemiddelde. Op het energielabel staat daarom een jaarverbruik in kilowattuur, bijvoorbeeld 150, en geen vermogen.", "A fridge switches on and off: the compressor draws about 100 watts, but runs only part of the time. The 40 watts is the average. That is why the energy label gives a yearly use in kilowatt-hours, for example 150, and not a power."]
    },
    {
      kop: ["Wat een kilowattuur kost", "What a kilowatt-hour costs"],
      tekst: ["Op je rekening betaal je per kilowattuur. Stel dat een kilowattuur 30 cent kost. De koelkast van net gebruikt bijna 1 kilowattuur per dag, dus zo’n 30 cent per dag en ruim 100 euro per jaar. De waterkoker kost 3 cent per dag. Zo zie je waar je geld heen gaat. Bij een apparaat dat twintig jaar meegaat, telt dat op tot veel meer dan je denkt.", "On your bill you pay per kilowatt-hour. Suppose a kilowatt-hour costs 30 cents. The fridge from before uses almost 1 kilowatt-hour a day, so about 30 cents a day and over 100 euros a year. The kettle costs 3 cents a day. That way you see where your money goes. With a device that lasts twenty years, that adds up to much more than you think."],
      bouwer: ["Kosten = kilowattuur × prijs per kilowattuur. Een oude koelkast van 400 kilowattuur per jaar kost bij 30 cent 120 euro; een nieuwe van 150 kilowattuur 45 euro. Na een paar jaar heeft de nieuwe zichzelf deels terugverdiend.", "Cost = kilowatt-hours × price per kilowatt-hour. An old fridge of 400 kilowatt-hours a year costs 120 euros at 30 cents; a new one of 150 kilowatt-hours costs 45 euros. After a few years the new one has partly paid for itself."],
      maker: ["De prijs bestaat uit de stroom zelf, netkosten en belasting. Met een dynamisch contract verschilt de prijs per uur: midden op een zonnige dag is stroom goedkoop, rond etenstijd duur. Dan loont het om de wasmachine te laten wachten.", "The price is made up of the electricity itself, grid costs and tax. With a dynamic contract the price differs per hour: in the middle of a sunny day electricity is cheap, around dinner time expensive. Then it pays to let the washing machine wait."]
    },
    {
      kop: ["Te veel tegelijk", "Too much at once"],
      tekst: ["Watt telt ook op. Zet je de waterkoker, de oven en de magnetron tegelijk aan op hetzelfde stopcontact of dezelfde groep, dan vragen ze samen meer dan de draad in de muur aankan. Dan springt de stop eruit en is de stroom weg. Dat beschermt de draad tegen te heet worden. Het is dus geen storing. Zet één van de drie uit en alles doet het weer.", "Watts add up too. If you switch on the kettle, the oven and the microwave at once on the same socket or the same circuit, together they ask for more than the wire in the wall can handle. Then the breaker trips and the power is gone. That protects the wire from getting too hot. So it is not a fault. Switch off one of the three and everything works again."],
      bouwer: ["Een groep in de meterkast mag meestal 16 ampère dragen. Bij 230 volt is dat 230 × 16 = 3680 watt. Waterkoker 2000 plus oven 2500 is 4500 watt: te veel, dus de stop slaat af.", "A circuit in the fuse box can usually carry 16 amps. At 230 volts that is 230 × 16 = 3680 watts. Kettle 2000 plus oven 2500 is 4500 watts: too much, so the breaker trips."],
      maker: ["Een stop in de meterkast reageert traag op een kleine overbelasting en direct op kortsluiting. Daarom krijgen een inductiekookplaat en een wasmachine vaak een eigen groep, en kookt een inductieplaat op twee groepen of op 400 volt.", "A circuit breaker reacts slowly to a small overload and at once to a short circuit. That is why an induction hob and a washing machine often get their own circuit, and an induction hob cooks on two circuits or on 400 volts."]
    }
  ],
  proef: {
    w: "kwhRekenen",
    kop: ["Reken het verbruik uit", "Work out the use"],
    tekst: ["Kies bij elk apparaat hoeveel kilowattuur het op een dag gebruikt: watt maal uren, gedeeld door duizend.", "For each device, choose how many kilowatt-hours it uses in a day: watts times hours, divided by a thousand."],
    opdracht: ["Reken alle vier de apparaten goed uit.", "Work out all four devices correctly."]
  },
  vragen: [
    {
      q: ["Wat zegt het aantal watt van een apparaat?", "What does the number of watts of a device say?"],
      opts: [
        ["Hoe snel het energie gebruikt", "How fast it uses energy"],
        ["Hoeveel energie het in een jaar gebruikt", "How much energy it uses in a year"],
        ["Hoe zwaar het is", "How heavy it is"],
        ["Hoe lang het meegaat", "How long it lasts"]
      ],
      a: 0,
      why: ["Hoeveel het samen is, hangt ook af van hoe lang het aanstaat.", "How much it is in total also depends on how long it is on."]
    },
    {
      q: ["Een apparaat van 500 watt staat 2 uur aan. Hoeveel kilowattuur is dat?", "A 500-watt device is on for 2 hours. How many kilowatt-hours is that?"],
      opts: [
        ["1 kilowattuur", "1 kilowatt-hour"],
        ["250 kilowattuur", "250 kilowatt-hours"],
        ["0,1 kilowattuur", "0.1 kilowatt-hours"],
        ["1000 kilowattuur", "1000 kilowatt-hours"]
      ],
      a: 0,
      why: ["500 maal 2 is 1000 wattuur, en dat is 1 kilowattuur.", "500 times 2 is 1000 watt-hours, and that is 1 kilowatt-hour."]
    },
    {
      q: ["Welke apparaten gebruiken in huis meestal het meest?", "Which devices usually use the most at home?"],
      opts: [
        ["Apparaten die warmte maken", "Devices that make heat"],
        ["Ledlampen, want die branden lang", "LED lamps, because they are on for hours"],
        ["Telefoonladers die in het stopcontact blijven", "Phone chargers left in the socket"],
        ["De wifi-router, want die staat altijd aan", "The wifi router, because it is always on"]
      ],
      a: 0,
      why: ["Warmte maken met een gloeiende draad kost evenveel stroom als het warmte geeft.", "Making heat with a glowing wire costs as much electricity as it gives in heat."]
    },
    {
      q: ["Op een powerbank staat 20 wattuur. Wat zegt dat?", "A power bank says 20 watt-hours. What does that tell you?"],
      opts: [
        ["Hoeveel energie erin zit", "How much energy is stored in it"],
        ["Hoeveel watt hij tegelijk kan geven", "How many watts it can give at once"],
        ["Hoeveel ampère er altijd uit komt", "How many amps always come out"],
        ["Hoe lang het opladen duurt", "How long charging takes"]
      ],
      a: 0,
      why: ["Wattuur telt energie: watt maal uren. Hoeveel watt hij tegelijk kan geven staat er apart op.", "Watt-hours count energy: watts times hours. How many watts it can give at once is listed separately."]
    }
  ],
  kern: [
    ["Watt zegt hoe snel een apparaat energie gebruikt.", "Watts say how fast a device uses energy."],
    ["Kilowattuur is watt maal uren, gedeeld door duizend.", "Kilowatt-hours are watts times hours, divided by a thousand."],
    ["Apparaten die warmte maken gebruiken het meest.", "Devices that make heat use the most."]
  ]
});
