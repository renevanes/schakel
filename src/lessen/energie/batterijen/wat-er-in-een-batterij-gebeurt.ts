import { les } from '../../les.ts';

export default les({
  slug: "app-wat-er-in-een-batterij-gebeurt",
  titel: ["Wat er in een batterij gebeurt", "What happens inside a battery"],
  doel: ["Ontdek hoe een batterij stroom maakt uit twee stoffen die elektronen willen ruilen.", "Discover how a battery makes current from two materials that want to swap electrons."],
  leer: ["In een batterij zitten twee stoffen: de ene wil graag elektronen kwijt, de andere wil ze graag hebben. Binnenin kunnen ze niet bij elkaar. Pas als je er een draad tussen legt, lopen de elektronen door je apparaat van min naar plus.", "A battery holds two materials: one is keen to get rid of electrons, the other is keen to have them. Inside they cannot reach each other. Only when you put a wire between them do the electrons run through your device from minus to plus."],
  kaarten: [
    {
      kop: ["Twee stoffen die willen ruilen", "Two materials that want to swap"],
      tekst: ["Een batterij is een doosje met twee stoffen erin. De ene stof geeft graag elektronen weg, de andere neemt ze graag aan. Binnen in de batterij zit een laag die de elektronen tegenhoudt. De enige weg is naar buiten: door de draad en door je apparaat. Dat is de slimme truc: de elektronen willen naar de overkant, en onderweg laat je ze even voor je werken. Zonder die laag zouden de stoffen meteen ruilen en werd de batterij alleen maar warm.", "A battery is a little box with two materials in it. One material likes to give electrons away, the other likes to take them. Inside the battery sits a layer that stops the electrons. The only way is outside: through the wire and through your device. That is the clever trick: the electrons want to get to the other side, and on the way you let them work for you. Without that layer the substances would swap at once and the battery would only get warm."],
      bouwer: ["De kant die elektronen weggeeft is de min, de kant die ze opneemt de plus. Het verschil in hoe graag ze willen ruilen is de spanning, in volt. Hoe groter dat verschil, hoe harder de elektronen duwen.", "The side that gives away electrons is the minus, the side that takes them is the plus. The difference in how much they want to swap is the voltage, in volts. The bigger that difference, the harder the electrons push."],
      maker: ["Een gewone penlite heeft zink aan de min-kant en mangaandioxide aan de plus-kant, met een pasta ertussen die geladen deeltjes doorlaat maar geen elektronen. Die deeltjes heten ionen; zij sluiten de kring binnen in de batterij.", "An ordinary AA battery has zinc on the minus side and manganese dioxide on the plus side, with a paste in between that lets charged particles through but not electrons. Those particles are called ions; they close the circuit inside the battery."]
    },
    {
      kop: ["Stroom alleen als de kring dicht is", "Current only when the circuit is closed"],
      tekst: ["Een batterij in de la doet bijna niets: de elektronen kunnen nergens heen. Pas als je een lampje aansluit, gaat het ruilen beginnen. Dan loopt er stroom, en raakt de batterij langzaam op. Je hoeft een zaklamp dus alleen uit te zetten om de batterij te sparen: de schakelaar maakt een gat in het rondje. Toch loopt een batterij heel langzaam leeg, ook als hij jaren blijft liggen. Daarom staat er een datum op.", "A battery in a drawer does almost nothing: the electrons have nowhere to go. Only when you connect a lamp does the swapping begin. Then current flows, and the battery slowly runs down. So you only have to switch off a torch to save the battery: the switch makes a gap in the circle. Even so, a battery very slowly runs down, even if it lies unused for years. That is why there is a date on it."],
      bouwer: ["De stroom loopt in een rondje: door de draad van min naar plus, en binnenin de batterij gaan geladen deeltjes terug. Zonder dat rondje stopt alles. Zo’n rondje heet een kring.", "The current goes in a loop: through the wire from minus to plus, and inside the battery charged particles go back. Without that loop everything stops. Such a loop is called a circuit."],
      maker: ["Toch loopt een batterij in de la heel langzaam leeg, een paar procent per jaar, omdat er binnenin toch een beetje gerommel is. Lithiumbatterijen doen dat het minst; daarom zitten ze in rookmelders.", "Still, a battery in a drawer slowly runs down, a few percent per year, because there is a little leakage inside after all. Lithium batteries do this least; that is why they are in smoke detectors."]
    },
    {
      kop: ["Waarom 1,5 volt", "Why 1.5 volts"],
      tekst: ["Elke combinatie van stoffen geeft een eigen spanning. Zink en mangaan geven samen ongeveer 1,5 volt. Daarom zijn een penlite, een kleine AAA en een dikke babycel allemaal 1,5 volt: dezelfde stoffen, alleen meer of minder ervan. De dikke is dus niet sterker, maar hij gaat langer mee. Het is als een grote en een kleine waterfles met dezelfde opening: het water komt er even hard uit, alleen is de kleine eerder leeg.", "Every combination of materials gives its own voltage. Zinc and manganese together give about 1.5 volts. That is why an AA, a small AAA and a fat C cell are all 1.5 volts: the same materials, just more or less of them. So the fat one is not stronger, but it lasts longer. It is like a big and a small water bottle with the same opening: the water comes out just as fast, only the small one is empty sooner."],
      bouwer: ["Een grotere batterij heeft niet meer spanning, maar houdt het langer vol: er zit meer stof in om te ruilen. Een lithiumcel geeft ongeveer 3 tot 3,7 volt, omdat lithium heel graag elektronen kwijt wil.", "A bigger battery does not have more voltage, but lasts longer: there is more material in it to swap. A lithium cell gives about 3 to 3.7 volts, because lithium is very keen to get rid of electrons."],
      maker: ["De spanning volgt uit de scheikunde: hoeveel energie het kost om een elektron van de ene stof naar de andere te verplaatsen. Lithium staat bovenaan de lijst van stoffen die elektronen weggeven, en is ook nog heel licht.", "The voltage follows from the chemistry: how much energy it costs to move an electron from one material to the other. Lithium tops the list of materials that give away electrons, and is also very light."]
    },
    {
      kop: ["Achter elkaar voor meer spanning", "In a row for more voltage"],
      tekst: ["Wil je meer spanning, dan zet je batterijen achter elkaar: de plus van de ene tegen de min van de volgende. Twee penlites geven dan 3 volt, vier geven 6 volt. Een blokbatterij van 9 volt heeft zes kleine cellen binnenin. Kijk in een zaklamp maar eens hoe ze liggen. Draai je er één om, dan werkt die de andere tegen en gaat de lamp niet aan. Daarom staan er altijd een plusje en een minnetje in het vakje.", "If you want more voltage, put batteries in a row: the plus of one against the minus of the next. Two AAs then give 3 volts, four give 6 volts. A 9-volt block battery has six small cells inside. Have a look at how they lie in a torch. If you turn one round, it works against the others and the light does not come on. That is why there is always a small plus and minus in the compartment."],
      bouwer: ["Achter elkaar heet in serie: de spanningen tellen op, de stroom blijft hetzelfde. Naast elkaar heet parallel: de spanning blijft gelijk, maar ze houden het samen langer vol.", "In a row is called in series: the voltages add up, the current stays the same. Side by side is called parallel: the voltage stays the same, but together they last longer."],
      maker: ["Een accu van een elektrische auto bestaat uit duizenden cellen van rond de 3,7 volt, in serie en parallel, samen zo’n 400 volt. Een chip bewaakt elke groep cellen, zodat er geen enkele te vol of te leeg raakt.", "An electric car battery consists of thousands of cells of around 3.7 volts, in series and parallel, together about 400 volts. A chip watches each group of cells, so none gets too full or too empty."]
    },
    {
      kop: ["Een batterij uit een citroen", "A battery from a lemon"],
      tekst: ["Steek een koperen en een verzinkte spijker in een citroen, en je meet een klein beetje spanning. Het sap laat geladen deeltjes door, net als de pasta in een batterij. Met een paar citroenen achter elkaar brandt er zelfs een ledje. Eet de citroen daarna niet meer op, want er is wat metaal in het sap gekomen. Veel stroom krijg je niet: voor een telefoon zou je er honderden nodig hebben.", "Stick a copper and a galvanised nail into a lemon, and you measure a little voltage. The juice lets charged particles through, just like the paste in a battery. With a few lemons in a row even an LED lights up. Do not eat the lemon afterwards, because some metal has got into the juice. You do not get much current: for a phone you would need hundreds."],
      bouwer: ["Het werkt door het zink van de spijker en het koper, niet door de citroen zelf. Het sap is alleen de weg voor de geladen deeltjes. Een aardappel of een glas zeewater werkt ook.", "It works because of the zinc of the nail and the copper, not because of the lemon itself. The juice is only the path for the charged particles. A potato or a glass of seawater works too."],
      maker: ["Alessandro Volta stapelde rond 1800 schijfjes zink en koper met natte doekjes ertussen. Dat was de eerste batterij, en naar hem heet de volt.", "Around 1800 Alessandro Volta stacked discs of zinc and copper with wet cloths in between. That was the first battery, and the volt is named after him."]
    },
    {
      kop: ["Naast elkaar voor langer", "Side by side for longer"],
      tekst: ["Batterijen achter elkaar geven meer spanning. Je kunt ze ook naast elkaar zetten: alle plussen aan elkaar en alle minnen aan elkaar. Dan blijft de spanning hetzelfde, maar kunnen ze samen meer stroom geven, en gaan ze langer mee. Twee penlites naast elkaar geven nog steeds 1,5 volt, maar dubbel zo lang. Een accu van een elektrische fiets combineert allebei: rijtjes achter elkaar, en die rijtjes weer naast elkaar.", "Batteries in a row give more voltage. You can also put them side by side: all pluses together and all minuses together. Then the voltage stays the same, but together they can give more current, and they last longer. Two AA batteries side by side still give 1.5 volts, but twice as long. An e-bike battery combines both: rows in series, and those rows side by side."],
      bouwer: ["Achter elkaar heet in serie, naast elkaar parallel. Bij parallel moeten de cellen even vol zijn, anders loopt er stroom van de ene naar de andere. Zet daarom nooit een oude en een nieuwe batterij samen.", "In a row is called in series, side by side in parallel. In parallel the cells have to be equally full, otherwise current runs from one to the other. So never put an old and a new battery together."],
      maker: ["Een pakket wordt beschreven als bijvoorbeeld 10s4p: 10 cellen in serie (36 volt nominaal bij 3,6 volt per cel) en 4 parallel (4 × 3,5 ampère-uur = 14 ampère-uur), samen ongeveer 500 wattuur. Een batterijbeheerssysteem (BMS) bewaakt elke seriegroep en laat ze gelijk lopen (balanceren).", "A pack is described as for example 10s4p: 10 cells in series (36 volts nominal at 3.6 volts per cell) and 4 in parallel (4 × 3.5 amp-hours = 14 amp-hours), together about 500 watt-hours. A battery management system (BMS) monitors every series group and keeps them equal (balancing)."]
    },
    {
      kop: ["Leeg in de la", "Empty in the drawer"],
      tekst: ["Ook een batterij die niets doet, verliest langzaam lading. Binnenin gaan de stoffen toch een klein beetje met elkaar om, ook zonder dat de kring dicht is. Een gewone wegwerpbatterij verliest zo maar een paar procent per jaar en kan jaren in de la blijven liggen. Oudere oplaadbare penlites liepen in een paar maanden half leeg. Nieuwere soorten houden hun lading veel beter vast.", "Even a battery doing nothing slowly loses charge. Inside, the substances still interact a tiny bit, even when the circuit is not closed. An ordinary disposable battery loses only a few percent a year that way and can stay in the drawer for years. Older rechargeable AA batteries ran half empty in a few months. Newer kinds hold their charge much better."],
      bouwer: ["Dit heet zelfontlading. Warmte versnelt het, kou remt het. Daarom bewaar je batterijen het best koel en droog. Op een verpakking staat soms klaar voor gebruik: dat zijn oplaadbare cellen met weinig zelfontlading.", "This is called self-discharge. Heat speeds it up, cold slows it down. That is why batteries are best stored cool and dry. A package sometimes says ready to use: those are rechargeable cells with low self-discharge."],
      maker: ["Zelfontlading per jaar bij kamertemperatuur: alkaline 2 tot 3 procent, lithium-primair (zoals een lithium-penlite) onder 1 procent, gewone NiMH 20 tot 30 procent per maand, NiMH met lage zelfontlading (LSD) zo’n 15 procent per jaar, lithium-ion 2 tot 3 procent per maand plus wat de beveiligingschip zelf verbruikt.", "Self-discharge per year at room temperature: alkaline 2 to 3 percent, primary lithium (like a lithium AA) under 1 percent, ordinary NiMH 20 to 30 percent per month, low self-discharge NiMH (LSD) about 15 percent per year, lithium-ion 2 to 3 percent per month plus what the protection chip itself uses."]
    }
  ],
  proef: {
    w: "batterijSerie",
    kop: ["Stapel de cellen", "Stack the cells"],
    tekst: ["Elke cel geeft 1,5 volt. Zet er zoveel achter elkaar als nodig is voor het apparaat.", "Each cell gives 1.5 volts. Put as many in a row as the device needs."],
    opdracht: ["Geef alle drie de apparaten de goede spanning.", "Give all three devices the right voltage."]
  },
  vragen: [
    {
      q: ["Waarom lopen de elektronen pas als je een draad aansluit?", "Why do the electrons only flow once you connect a wire?"],
      opts: [
        ["Binnen in de batterij kunnen ze niet van min naar plus", "Inside the battery they cannot get from minus to plus"],
        ["De draad maakt de elektronen die door het lampje gaan", "The wire makes the electrons that go through the lamp"],
        ["De batterij moet eerst warm worden voordat hij werkt", "The battery first has to warm up before it works"],
        ["De draad trekt de twee stoffen in de batterij naar elkaar", "The wire pulls the two materials in the battery together"]
      ],
      a: 0,
      why: ["Een laag binnenin houdt de elektronen tegen; de enige weg is buitenom.", "A layer inside stops the electrons; the only way is round the outside."]
    },
    {
      q: ["Hoeveel volt geven drie penlites van 1,5 volt achter elkaar?", "How many volts do three 1.5-volt AAs give in a row?"],
      opts: [
        ["4,5 volt", "4.5 volts"],
        ["1,5 volt", "1.5 volts"],
        ["3 volt", "3 volts"],
        ["9 volt", "9 volts"]
      ],
      a: 0,
      why: ["In serie tellen de spanningen op.", "In series the voltages add up."]
    },
    {
      q: ["Waarom heeft een grote batterij niet meer spanning dan een kleine?", "Why does a big battery not have more voltage than a small one?"],
      opts: [
        ["De spanning hangt af van de stoffen, niet van hoeveel ervan", "The voltage depends on the materials, not on how much of them"],
        ["Een grote batterij duwt zwakker, omdat de weg langer is", "A big battery pushes more weakly, because the path is longer"],
        ["De fabriek zet er een rem in, zodat apparaten niet stukgaan", "The factory puts a brake in it so devices do not break"],
        ["Grote batterijen hebben wel meer spanning, al staat er 1,5 op", "Big batteries do have more voltage, even though they say 1.5"]
      ],
      a: 0,
      why: ["Meer stof betekent langer volhouden, niet harder duwen.", "More material means lasting longer, not pushing harder."]
    }
  ],
  kern: [
    ["In een batterij wil de ene stof elektronen kwijt en de andere ze hebben.", "In a battery one material wants to get rid of electrons and the other wants to have them."],
    ["De elektronen kunnen alleen buitenom, door je apparaat.", "The electrons can only go round the outside, through your device."],
    ["Achter elkaar tellen de spanningen van cellen op.", "In a row the voltages of cells add up."]
  ]
});
