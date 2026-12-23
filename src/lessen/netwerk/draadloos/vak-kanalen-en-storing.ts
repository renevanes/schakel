import { les } from '../../les';

export default les({
  slug: "net-vak-kanalen-en-storing",
  titel: ["Kanalen en storing", "Channels and interference"],
  doel: ["Ontdek hoe wifi de lucht in kanalen verdeelt, en waarom een half overlappend kanaal erger is dan hetzelfde kanaal.", "Discover how wifi divides the air into channels, and why a half-overlapping channel is worse than the same channel."],
  leer: ["Op 2,4 GHz liggen de wifi-kanalen zo dicht op elkaar dat ze overlappen. Alleen kanalen die minstens 5 nummers uit elkaar liggen, zitten elkaar niet in de weg, zoals 1, 6 en 11.", "At 2.4 GHz the wifi channels lie so close together that they overlap. Only channels at least 5 numbers apart stay out of each other’s way, such as 1, 6 and 11."],
  kaarten: [
    {
      kop: ["Een band vol kanalen", "A band full of channels"],
      tekst: ["Wifi op 2,4 GHz mag een strook frequenties gebruiken van 2400 tot 2483,5 megahertz. Die strook is verdeeld in genummerde wifi-kanalen, in Europa van 1 tot 13. Het midden van elk kanaal ligt 5 megahertz verder dan het vorige. Maar een wifi-signaal is zo’n 20 megahertz breed. Eén kanaal bedekt dus ook een stuk van zijn buren. Naast elkaar zenden stoort dus toch een beetje.", "Wifi at 2.4 GHz may use a strip of frequencies from 2400 to 2483.5 megahertz. That strip is divided into numbered wifi channels, in Europe from 1 to 13. The centre of each channel lies 5 megahertz further than the previous one. But a wifi signal is about 20 megahertz wide. So one channel also covers a piece of its neighbours. So sending next to each other still interferes a little."],
      bouwer: ["Het midden van een kanaal is 2407 + 5 × het kanaalnummer, in megahertz. Kanaal 1 zit op 2412, kanaal 6 op 2437 en kanaal 11 op 2462. Die drie liggen 25 megahertz uit elkaar, genoeg voor signalen van 20 tot 22 megahertz breed. Daarom is 1, 6 en 11 de klassieke keuze.", "The centre of a channel is 2407 + 5 × the channel number, in megahertz. Channel 1 is at 2412, channel 6 at 2437 and channel 11 at 2462. Those three are 25 megahertz apart, enough for signals 20 to 22 megahertz wide. That is why 1, 6 and 11 is the classic choice."],
      maker: ["De oudste wifi (802.11b) zond 22 megahertz breed, vandaar de regel van 5 nummers verschil. Zenden alle apparaten in de buurt met de nieuwere 20 megahertz, dan passen in Europa ook 1, 5, 9 en 13 naast elkaar: vier kanalen die elkaar net raken. Kanaal 14 bestond alleen in Japan, en alleen voor de oudste wifi.", "The oldest wifi (802.11b) sent 22 megahertz wide, hence the rule of 5 numbers apart. If all devices nearby send with the newer 20 megahertz, in Europe 1, 5, 9 and 13 also fit side by side: four channels that just touch. Channel 14 only existed in Japan, and only for the oldest wifi."]
    },
    {
      kop: ["Half overlappen is het ergst", "Half overlapping is the worst"],
      tekst: ["Staan twee routers op hetzelfde kanaal, dan horen ze elkaar en wachten ze netjes op hun beurt. Ze delen de lucht, en dat gaat eerlijk. Staan ze op kanalen die half overlappen, zoals 1 en 3, dan begrijpen ze elkaar niet. Ze horen alleen geruis en zenden er dwars doorheen. Dan botsen de signalen en moet alles opnieuw. Kies dus hetzelfde kanaal of een kanaal ver weg, nooit ertussenin.", "If two routers are on the same channel, they hear each other and wait politely for their turn. They share the air, and that goes fairly. If they are on channels that half overlap, such as 1 and 3, they do not understand each other. They only hear noise and send right through it. Then the signals collide and everything must be sent again. So choose the same channel or one far away, never in between."],
      bouwer: ["Hetzelfde kanaal delen heet storing op hetzelfde kanaal (co-channel); het kost tijd, maar er gaat weinig mis. Storing van een buurkanaal (adjacent channel) is erger: de ontvanger kan het andere signaal niet lezen, dus het telt als ruis bovenop je eigen signaal.", "Sharing the same channel is called co-channel interference; it costs time, but little goes wrong. Interference from a neighbouring channel (adjacent channel) is worse: the receiver cannot read the other signal, so it counts as noise on top of your own signal."],
      maker: ["Een wifi-chip wacht voor een signaal dat hij herkent al als het heel zwak is. Voor een signaal dat hij niet herkent, wacht hij pas als het ruim honderd keer zo sterk is. Een half overlappende buurman zendt dus vaak gewoon door, terwijl jouw router nog bezig is.", "A wifi chip already waits for a signal it recognises when that signal is very weak. For a signal it does not recognise, it only waits once it is well over a hundred times as strong. So a half-overlapping neighbour often just keeps sending while your router is still busy."]
    },
    {
      kop: ["Wie er nog meer op 2,4 GHz zit", "Who else is on 2.4 GHz"],
      tekst: ["Wifi is niet alleen op 2,4 GHz. Bluetooth zit er ook, net als draadloze muizen, babyfoons en sommige camera’s. Een magnetron werkt op dezelfde frequentie, en een beetje van zijn straling lekt naar buiten. Daarom kan wifi in de keuken haperen als de magnetron aanstaat, vooral op de hogere kanalen. Gebeurt dat bij jou, zet je apparaat dan op 5 GHz, want daar heeft de magnetron geen invloed.", "Wifi is not alone at 2.4 GHz. Bluetooth is there too, as are wireless mice, baby monitors and some cameras. A microwave oven works at the same frequency, and a little of its radiation leaks out. That is why wifi in the kitchen can stutter while the microwave is on, especially on the higher channels. If that happens to you, put your device on 5 GHz, because the microwave has no effect there."],
      bouwer: ["Bluetooth springt steeds van frequentie: de oudere soort gebruikt 79 smalle kanalen van 1 megahertz en springt 1600 keer per seconde. Hoort hij dat een kanaal druk is, dan slaat hij dat over. Zo stoort hij wifi weinig en wifi hem ook.", "Bluetooth keeps jumping frequency: the older kind uses 79 narrow channels of 1 megahertz and jumps 1600 times per second. If it hears that a channel is busy, it skips it. That way it hardly disturbs wifi, and wifi hardly disturbs it."],
      maker: ["De band van 2,4 GHz is vrij te gebruiken zonder vergunning, onder voorwaarden: in Europa mag een zender hooguit 100 milliwatt uitstralen. Een magnetron lekt het meest rond 2450 megahertz, dus rond de kanalen 7 tot 10, en alleen in de helft van elke trilling van het stroomnet.", "The 2.4 GHz band is free to use without a licence, under conditions: in Europe a transmitter may radiate at most 100 milliwatts. A microwave oven leaks most around 2450 megahertz, so around channels 7 to 10, and only in half of every cycle of the mains."]
    },
    {
      kop: ["Meer ruimte op 5 en 6 GHz", "More room at 5 and 6 GHz"],
      tekst: ["Op 5 GHz is veel meer ruimte: zo’n 19 wifi-kanalen van 20 megahertz die niet overlappen. Op 6 GHz komen er in Europa nog 24 bij. Een router kan ook een paar kanalen samenvoegen tot één breed kanaal, van 40, 80 of 160 megahertz. Breder is sneller, maar dan passen er minder naast elkaar. Het is als een weg met veel rijstroken: je kunt er een paar samen nemen voor één breed transport, maar dan blijft er minder over voor de rest.", "At 5 GHz there is much more room: about 19 wifi channels of 20 megahertz that do not overlap. At 6 GHz Europe adds another 24. A router can also merge a few channels into one wide channel, of 40, 80 or 160 megahertz. Wider is faster, but then fewer fit side by side. It is like a road with many lanes: you can take a few together for one wide load, but then less is left for the rest."],
      heel: ['bouwer', 'maker'], bouwer: ["Op 5 GHz liggen de kanaalnummers 4 uit elkaar, want daar zijn de kanalen meteen 20 megahertz breed: 36, 40, 44, 48 en verder. Samenvoegen heet channel bonding. Een kanaal van 80 megahertz gebruikt er vier tegelijk, zoals 36 tot en met 48.", "At 5 GHz the channel numbers are 4 apart, because there the channels are 20 megahertz wide straight away: 36, 40, 44, 48 and on. Merging is called channel bonding. An 80 megahertz channel uses four at once, such as 36 to 48."],
      maker: ["In Europa is van 6 GHz de strook van 5945 tot 6425 megahertz vrijgegeven: 480 megahertz, dus 24 kanalen van 20, of 6 van 80, of 3 van 160. Wifi 7 kan zelfs 320 megahertz breed; daarvan past er in Europa precies één in die strook. In een flatgebouw met veel buren is een smaller kanaal vaak sneller dan een breed kanaal dat steeds moet wachten.", "In Europe the strip from 5945 to 6425 megahertz of 6 GHz has been released: 480 megahertz, so 24 channels of 20, or 6 of 80, or 3 of 160. Wifi 7 can even go 320 megahertz wide; in Europe exactly one of those fits into that strip. In a block of flats with many neighbours a narrower channel is often faster than a wide one that keeps having to wait."]
    },
    {
      kop: ["Radar gaat voor", "Radar comes first"],
      tekst: ["Een deel van de 5 GHz-kanalen deelt wifi met radar, zoals de radar van het weerbericht. Radar gaat voor. Een router die zo’n kanaal wil gebruiken, moet eerst een minuut luisteren of er radar is. Hoort hij later toch radar, dan verhuist hij meteen naar een ander kanaal. Daarom duurt het soms even voordat je wifi na het opstarten verschijnt.", "Some of the 5 GHz channels are shared between wifi and radar, such as weather radar. Radar comes first. A router that wants to use such a channel must first listen for a minute whether there is radar. If it hears radar later after all, it moves to another channel straight away. That is why your wifi sometimes takes a while to appear after starting up."],
      bouwer: ["Dit heet DFS (dynamische keuze van frequentie): het geldt in Europa voor de kanalen 52 tot en met 140. Voor de kanalen rond 120 tot 128, waar de weerradar zit, moet een router zelfs 10 minuten luisteren.", "This is called DFS (dynamic frequency selection): in Europe it applies to channels 52 to 140. For the channels around 120 to 128, where the weather radar is, a router even has to listen for 10 minutes."],
      maker: ["Hoort een router radar, dan moet hij het kanaal binnen 10 seconden verlaten en mag hij er 30 minuten niet terugkomen. Daarom kiezen veel routers voor de eerste vier kanalen (36 tot 48), die geen DFS nodig hebben. Op 6 GHz is er geen radar en dus ook geen DFS.", "If a router hears radar, it must leave the channel within 10 seconds and may not come back for 30 minutes. That is why many routers choose the first four channels (36 to 48), which need no DFS. At 6 GHz there is no radar and so no DFS either."]
    },
    {
      kop: ["Kanalen samenvoegen", "Joining channels"],
      tekst: ["Een router kan twee, vier of acht kanalen naast elkaar samenvoegen tot één breed kanaal. Twee keer zo breed betekent ongeveer twee keer zoveel bits per seconde. Op 5 en 6 GHz is daar ruimte voor. Maar een breed kanaal botst ook met meer buren, en elk extra stuk ruis in die brede strook telt mee. In een flat met veel routers is een smaller kanaal daarom soms toch vlotter.", "A router can join two, four or eight channels side by side into one wide channel. Twice as wide means roughly twice as many bits per second. On 5 and 6 GHz there is room for that. But a wide channel also collides with more neighbours, and every extra bit of noise in that wide strip counts. In a block of flats with many routers a narrower channel is therefore sometimes faster after all."],
      bouwer: ["Er is nog een nadeel: het zendvermogen wordt over de hele breedte uitgesmeerd. Per stukje kanaal is het signaal dus zwakker. Dichtbij maakt dat niets uit, maar aan de rand van je huis kan een smaller kanaal juist sneller zijn, omdat het minder fouten geeft. In een flat vol routers werkt 40 of 80 megahertz vaak beter dan 160.", "There is another drawback: the transmit power is spread over the whole width. So per slice of channel the signal is weaker. Close by that makes no difference, but at the edge of your house a narrower channel can actually be faster, because it gives fewer errors. In a flat full of routers, 40 or 80 megahertz often works better than 160."],
      maker: ["Kanaalbreedtes zijn 20, 40, 80, 160 en bij wifi 7 ook 320 MHz. Een verdubbeling van de breedte verdubbelt de ruisvloer (plus 3 dB) en halveert de vermogensdichtheid per hertz, dus de SNR daalt met 3 dB. Op 2,4 GHz is 40 MHz in drukke omgevingen af te raden. Wifi 7 kan delen van een kanaal overslaan (puncturing).", "Channel widths are 20, 40, 80, 160 and with wifi 7 also 320 MHz. Doubling the width doubles the noise floor (plus 3 dB) and halves the power density per hertz, so the SNR drops by 3 dB. On 2.4 GHz, 40 MHz is not advisable in busy surroundings. Wifi 7 can skip parts of a channel (puncturing)."]
    }
  ],
  proef: {
    w: "kanalen",
    kop: ["Proefje: storen ze elkaar?", "Try it: do they interfere?"],
    tekst: ["Twee routers op 2,4 GHz, elk op een eigen kanaal. Kies of ze elkaar niet storen of half overlappen. Een wifi-signaal is zo’n 20 megahertz breed en de kanalen liggen 5 megahertz uit elkaar.", "Two routers at 2.4 GHz, each on its own channel. Choose whether they do not interfere or half overlap. A wifi signal is about 20 megahertz wide and the channels are 5 megahertz apart."],
    opdracht: ["Beoordeel alle zes de paren kanalen goed.", "Judge all six pairs of channels correctly."]
  },
  vragen: [
    {
      q: ["Welke drie kanalen op 2,4 GHz overlappen niet?", "Which three channels at 2.4 GHz do not overlap?"],
      opts: [
        ["1, 6 en 11", "1, 6 and 11"],
        ["1, 2 en 3", "1, 2 and 3"],
        ["1, 3 en 5", "1, 3 and 5"],
        ["2, 4 en 6", "2, 4 and 6"]
      ],
      a: 0,
      why: ["Ze liggen 25 megahertz uit elkaar, meer dan de breedte van een signaal.", "They are 25 megahertz apart, more than the width of a signal."]
    },
    {
      q: ["De router van de buren staat op kanaal 6. Welk kanaal is voor jou het slechtst?", "The neighbours’ router is on channel 6. Which channel is worst for you?"],
      opts: [
        ["Kanaal 4", "Channel 4"],
        ["Kanaal 6", "Channel 6"],
        ["Kanaal 11", "Channel 11"],
        ["Kanaal 1", "Channel 1"]
      ],
      a: 0,
      why: ["Kanaal 4 overlapt half: de routers begrijpen elkaar niet en wachten niet op elkaar.", "Channel 4 half overlaps: the routers do not understand each other and do not wait for each other."]
    },
    {
      q: ["Wat kan wifi op 2,4 GHz storen?", "What can disturb wifi at 2.4 GHz?"],
      opts: [
        ["Een magnetron die aanstaat", "A microwave oven that is on"],
        ["Een bluetooth-koptelefoon", "A Bluetooth headphone"],
        ["De router van de buren op een half overlappend kanaal", "The neighbours’ router on a half-overlapping channel"],
        ["Een lamp die uitstaat", "A lamp that is switched off"]
      ],
      a: [0, 1, 2],
      why: ["Alles wat op dezelfde frequenties zendt of lekt, kan storen.", "Anything that sends or leaks on the same frequencies can disturb."],
      kind: "multiple"
    },
    {
      q: ["Wat is het nadeel van een breed kanaal van 160 megahertz?", "What is the downside of a wide channel of 160 megahertz?"],
      opts: [
        ["Er passen er minder naast elkaar", "Fewer of them fit side by side"],
        ["Het is altijd trager dan een smal kanaal", "It is always slower than a narrow channel"],
        ["Het werkt alleen met een kabel", "It only works with a cable"],
        ["Bluetooth gaat dan uit", "Bluetooth then switches off"]
      ],
      a: 0,
      why: ["Breder is sneller, zolang je het kanaal niet steeds met anderen moet delen.", "Wider is faster, as long as you do not keep having to share the channel with others."]
    }
  ],
  kern: [
    ["Op 2,4 GHz overlappen wifi-kanalen; alleen kanalen die minstens 5 nummers uit elkaar liggen, zoals 1, 6 en 11, storen elkaar niet.", "At 2.4 GHz wifi channels overlap; only channels at least 5 numbers apart, such as 1, 6 and 11, do not interfere."],
    ["Hetzelfde kanaal delen gaat eerlijk, maar een half overlappend kanaal is alleen ruis en geeft botsingen.", "Sharing the same channel goes fairly, but a half-overlapping channel is just noise and causes collisions."],
    ["Op 5 en 6 GHz is veel meer ruimte, en daar kun je kanalen samenvoegen tot één breed kanaal.", "At 5 and 6 GHz there is much more room, and there you can merge channels into one wide channel."]
  ]
});
