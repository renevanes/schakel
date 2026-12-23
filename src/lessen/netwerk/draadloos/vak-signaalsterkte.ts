import { les } from '../../les';

export default les({
  slug: "net-vak-signaalsterkte",
  titel: ["Signaal over afstand", "Signal over distance"],
  doel: ["Reken uit hoeveel zwakker een wifi-signaal wordt door afstand en muren, in dBm.", "Work out how much weaker a wifi signal gets through distance and walls, in dBm."],
  leer: ["Signaalsterkte tel je in dBm: elke 10 erbij is tien keer zoveel. Twee keer zo ver kost 6 dB, en elke muur kost er nog meer af.", "You count signal strength in dBm: every 10 more is ten times as much. Twice as far costs 6 dB, and every wall takes off more."],
  kaarten: [
    {
      kop: ["Rekenen met heel kleine getallen", "Doing sums with very small numbers"],
      tekst: ["Een router zendt met zo’n 100 milliwatt, minder dan een fietslampje. Bij je laptop komt daar maar een heel klein beetje van aan, soms een miljoenste van een milliwatt of nog veel minder. Zulke getallen schrijf je makkelijker als een stapje: elke 10 erbij is tien keer zoveel. 0 is 1 milliwatt, 10 is 10 milliwatt, 20 is 100 milliwatt. Onder nul reken je gewoon verder: 10 eraf is tien keer zo weinig.", "A router sends with about 100 milliwatts, less than a bike light. Only a tiny bit of that reaches your laptop, sometimes a millionth of a milliwatt or far less. Numbers like that are easier to write as steps: every 10 more is ten times as much. 0 is 1 milliwatt, 10 is 10 milliwatts, 20 is 100 milliwatts. Below zero you simply carry on: 10 less is ten times as little."],
      heel: ['bouwer'], bouwer: ["Die maat heet dBm: decibel ten opzichte van 1 milliwatt. Een router zendt met 20 dBm. −60 dBm is een miljoenste milliwatt, en dat is nog een prima signaal. Elke 3 dB erbij is ongeveer twee keer zoveel vermogen.", "That measure is called dBm: decibels relative to 1 milliwatt. A router sends at 20 dBm. −60 dBm is a millionth of a milliwatt, and that is still a fine signal. Every 3 dB more is about twice the power."],
      maker: ["dBm = 10 × log₁₀(vermogen in milliwatt). Doordat het een logaritme is, wordt vermenigvuldigen optellen: 20 dBm zenden en 80 dB verlies geeft 20 − 80 = −60 dBm. −90 dBm is 10⁻¹² watt, een picowatt. Een gewone wifi-chip kan nog iets lezen tot ongeveer −90 dBm.", "dBm = 10 × log₁₀(power in milliwatts). Because it is a logarithm, multiplying becomes adding: sending at 20 dBm with 80 dB of loss gives 20 − 80 = −60 dBm. −90 dBm is 10⁻¹² watts, a picowatt. An ordinary wifi chip can still read something down to about −90 dBm."]
    },
    {
      kop: ["Twee keer zo ver, vier keer zo zwak", "Twice as far, four times as weak"],
      tekst: ["Een antenne zendt naar alle kanten. Het signaal spreidt zich uit over een steeds grotere bol. Twee keer zo ver is die bol vier keer zo groot, dus komt er per stukje maar een kwart aan. Vier keer zo zwak is 6 stapjes minder. Elke keer dat de afstand verdubbelt, gaat er dus 6 af. Daarom maakt een paar meter dichterbij schuiven zoveel uit, en maakt een paar meter op grote afstand bijna niets uit.", "An antenna sends in all directions. The signal spreads out over an ever bigger sphere. Twice as far the sphere is four times as big, so only a quarter arrives per piece. Four times as weak is 6 steps less. So every time the distance doubles, 6 comes off. That is why moving a few metres closer matters so much, while a few metres at a great distance hardly matter."],
      bouwer: ["Dit heet het verlies in de vrije ruimte. Bij 2,4 GHz is dat op 1 meter al zo’n 40 dB. Zendt de router met 20 dBm, dan meet je op 1 meter −20 dBm, op 2 meter −26 en op 4 meter −32. Tien keer zo ver kost 20 dB.", "This is called free-space loss. At 2.4 GHz it is already about 40 dB at 1 metre. If the router sends at 20 dBm, you measure −20 dBm at 1 metre, −26 at 2 metres and −32 at 4 metres. Ten times as far costs 20 dB."],
      maker: ["Verlies = 20 × log₁₀(4π × afstand ÷ golflengte). Bij 5 GHz is de golflengte 6 centimeter in plaats van 12,5, dus is het verlies 6 dB groter: een kleinere antenne vangt minder op. Dat is één reden dat 5 GHz minder ver komt; de andere is dat muren hoge frequenties meer tegenhouden.", "Loss = 20 × log₁₀(4π × distance ÷ wavelength). At 5 GHz the wavelength is 6 centimetres instead of 12.5, so the loss is 6 dB bigger: a smaller antenna catches less. That is one reason 5 GHz does not reach as far; the other is that walls stop high frequencies more."]
    },
    {
      kop: ["Muren, vloeren en mensen", "Walls, floors and people"],
      tekst: ["Binnen komt er nog meer verlies bij. Een glazen ruit of een houten deur kost maar een beetje. Een bakstenen muur kost veel meer, en een betonnen vloer met ijzer erin het meest. Metaal, zoals een lift of een koelkast, houdt bijna alles tegen. Ook mensen slorpen wat op, want ze zitten vol water. Een vol concert is daarom lastiger dan een lege zaal. Je merkt het thuis ook: in de kelder of achter de lift heb je vaak niets.", "Indoors more loss is added. A pane of glass or a wooden door costs only a little. A brick wall costs much more, and a concrete floor with iron inside the most. Metal, such as a lift or a fridge, stops almost everything. People absorb some too, because they are full of water. So a packed concert is harder than an empty hall. You notice it at home too: in the basement or behind the lift there is often nothing."],
      bouwer: ["Ruwe getallen bij 2,4 GHz: een binnenmuur van gips zo’n 3 dB, een bakstenen muur zo’n 10 dB, een betonnen vloer 15 tot 25 dB. Op 5 GHz is elk verlies een stuk groter. Daarom is een router midden in huis, een beetje hoog, veel beter dan in de meterkast.", "Rough numbers at 2.4 GHz: a plasterboard inner wall about 3 dB, a brick wall about 10 dB, a concrete floor 15 to 25 dB. At 5 GHz every loss is quite a bit bigger. That is why a router in the middle of the house, a bit high up, is much better than in the meter cupboard."],
      maker: ["Het signaal komt ook via weerkaatsingen aan, langs muren en meubels. Die golven komen net iets later en kunnen elkaar versterken of uitdoven: een paar centimeter verschuiven kan dan 10 dB schelen. Met meerdere antennes kiest een wifi-chip steeds de beste, of zet hij de weerkaatsingen juist in voor extra bits.", "The signal also arrives via reflections, off walls and furniture. Those waves arrive slightly later and can strengthen or cancel each other: moving a few centimetres can make a 10 dB difference. With several antennas a wifi chip keeps picking the best one, or even puts the reflections to work for extra bits."]
    },
    {
      kop: ["Ruis: het geruis eronder", "Noise: the hiss underneath"],
      tekst: ["Een ontvanger hoort nooit alleen het signaal. Er is altijd wat geruis: van de warmte in de onderdelen zelf, en van andere apparaten in de verte. Hoe sterk het signaal is, zegt dus niet alles. Het gaat erom hoeveel sterker het is dan het geruis eronder. Een zacht signaal in een stille kamer kan beter zijn dan een hard signaal naast een lawaaimaker.", "A receiver never hears only the signal. There is always some hiss: from the warmth in the parts themselves, and from other devices in the distance. So how strong the signal is does not say everything. What matters is how much stronger it is than the hiss underneath. A quiet signal in a silent room can be better than a loud signal next to a noisemaker."],
      bouwer: ["Het verschil heet de signaal-ruisverhouding, in dB. Signaal −60 dBm en ruis −90 dBm geeft 30 dB. Bij wifi ligt de ruis meestal rond −90 tot −95 dBm. Onder de 10 dB wordt het lastig, boven de 30 dB is het uitstekend.", "The difference is called the signal-to-noise ratio, in dB. Signal −60 dBm and noise −90 dBm gives 30 dB. With wifi the noise is usually around −90 to −95 dBm. Below 10 dB it gets hard, above 30 dB it is excellent."],
      maker: ["Warmte alleen geeft al −174 dBm per hertz. Een kanaal van 20 megahertz is 73 dB breder (10 × log₁₀ van 20 miljoen), dus −101 dBm. De ontvanger zelf voegt er nog zo’n 5 tot 7 dB aan toe. Een twee keer zo breed kanaal heeft 3 dB meer ruis: breder is sneller, maar ook iets gevoeliger.", "Heat alone already gives −174 dBm per hertz. A 20 megahertz channel is 73 dB wider (10 × log₁₀ of 20 million), so −101 dBm. The receiver itself adds about 5 to 7 dB. A channel twice as wide has 3 dB more noise: wider is faster, but also a bit more sensitive."]
    },
    {
      kop: ["Het moet twee kanten op", "It has to go both ways"],
      tekst: ["Een verbinding gaat heen en terug. Je router zendt misschien sterk genoeg, maar je telefoon moet ook terug kunnen praten, met een kleine antenne en een zuinige batterij. De zwakste kant bepaalt hoe goed het gaat. Daarom helpt een router die harder zendt vaak weinig. Een tweede zender dichterbij helpt wel. Het is als roepen over een veld: jij hoort de luidspreker prima, maar die hoort jou niet.", "A connection goes there and back. Your router may send strongly enough, but your phone must also be able to talk back, with a small antenna and a frugal battery. The weakest side decides how well it goes. That is why a router that sends louder often helps little. A second transmitter closer by does help. It is like shouting across a field: you hear the loudspeaker fine, but it does not hear you."],
      bouwer: ["In Europa mag wifi op 2,4 GHz hooguit 20 dBm uitstralen, op het grootste deel van 5 GHz 23 tot 30 dBm. Een telefoon zendt meestal met zo’n 15 dBm. Meerdere zenders in huis die samenwerken heet een mesh-netwerk.", "In Europe wifi at 2.4 GHz may radiate at most 20 dBm, on most of 5 GHz 23 to 30 dBm. A phone usually sends at about 15 dBm. Several transmitters in a house working together is called a mesh network."],
      maker: ["Een richtantenne of bundelvorming (beamforming) brengt een paar dB winst in één richting, zonder dat er meer stroom in gaat. De grens geldt voor wat er in totaal uitgestraald wordt (EIRP), dus een sterkere antenne betekent zachter zenden.", "A directional antenna or beamforming gives a few dB of gain in one direction, without putting in more power. The limit applies to what is radiated in total (EIRP), so a stronger antenna means sending more quietly."]
    },
    {
      kop: ["Reken mee: van router tot laptop", "Work it out: from router to laptop"],
      tekst: ["Laten we een hele weg uitrekenen. De router zendt met 100 milliwatt. Na tien meter door de lucht is daar nog maar een miljoenste deel van over. Een binnenmuur haalt er nog eens negen tiende af. Wat je laptop opvangt, is zo klein dat je het alleen in decibel goed kunt opschrijven. Toch is het genoeg, omdat een goede ontvanger ook een fluistering nog verstaat, zolang het om hem heen maar stil is.", "Let us work out a whole route. The router transmits at 100 milliwatts. After ten metres through the air only a millionth part of that is left. An inside wall takes off another nine tenths. What your laptop picks up is so small that you can only write it down properly in decibels. Yet it is enough, because a good receiver can still make out a whisper, as long as it is quiet around it."],
      bouwer: ["In decibel wordt het een simpele aftreksom: 20 erin, 60 eraf voor de lucht, 10 eraf voor de muur, dus min 50. Het geruis ligt rond min 95. Het signaal ligt dus 45 decibel boven het geruis: ruim genoeg voor de snelste stand. Achter nog twee muren zakt dat naar 25, en kiest je laptop een tragere stand.", "In decibels it becomes a simple subtraction: 20 in, 60 off for the air, 10 off for the wall, so minus 50. The noise is around minus 95. So the signal is 45 decibels above the noise: plenty for the fastest setting. Behind two more walls that drops to 25, and your laptop picks a slower setting."],
      maker: ["Linkbudget: 20 dBm zendvermogen, vrije-ruimteverlies op 2,4 GHz is ongeveer 40 dB op 1 meter plus 20 dB per tienvoud afstand, dus 60 dB op 10 meter. Een binnenmuur kost ongeveer 10 dB. Ontvangen: minus 50 dBm. Met een ruisvloer van minus 95 dBm is de SNR 45 dB; de hoogste MCS-standen vragen ongeveer 30 tot 35 dB.", "Link budget: 20 dBm transmit power, free-space loss at 2.4 GHz is about 40 dB at 1 metre plus 20 dB per tenfold distance, so 60 dB at 10 metres. An inside wall costs about 10 dB. Received: minus 50 dBm. With a noise floor of minus 95 dBm the SNR is 45 dB; the highest MCS settings need about 30 to 35 dB."]
    }
  ],
  proef: {
    w: "dbm",
    kop: ["Proefje: hoe sterk is het daar?", "Try it: how strong is it there?"],
    tekst: ["Op 1 meter van de router meet je −20 dBm. Reken uit wat je verderop meet. Elke keer twee keer zo ver kost 6 dB, en een muur trek je er ook af.", "At 1 metre from the router you measure −20 dBm. Work out what you measure further away. Every time twice as far costs 6 dB, and you subtract a wall too."],
    opdracht: ["Reken alle vier de plekken goed uit.", "Work out all four places correctly."]
  },
  vragen: [
    {
      q: ["Een router zendt met 20 dBm. Hoeveel milliwatt is dat?", "A router sends at 20 dBm. How many milliwatts is that?"],
      opts: [
        ["100", "100"],
        ["20", "20"],
        ["10", "10"],
        ["1000", "1000"]
      ],
      a: 0,
      why: ["0 dBm is 1 milliwatt, en elke 10 erbij is tien keer zoveel: 1, 10, 100.", "0 dBm is 1 milliwatt, and every 10 more is ten times as much: 1, 10, 100."]
    },
    {
      q: ["Je gaat twee keer zo ver van de router zitten, zonder muren ertussen. Hoeveel zwakker wordt het signaal?", "You sit twice as far from the router, with no walls in between. How much weaker does the signal get?"],
      opts: [
        ["6 dB", "6 dB"],
        ["2 dB", "2 dB"],
        ["20 dB", "20 dB"],
        ["Niets", "Nothing"]
      ],
      a: 0,
      why: ["De bol is vier keer zo groot, en een kwart is 6 dB minder.", "The sphere is four times as big, and a quarter is 6 dB less."]
    },
    {
      q: ["Welk signaal is sterker, −50 dBm of −70 dBm?", "Which signal is stronger, −50 dBm or −70 dBm?"],
      opts: [
        ["−50 dBm, honderd keer zo sterk", "−50 dBm, a hundred times as strong"],
        ["−70 dBm, want het getal is groter", "−70 dBm, because the number is bigger"],
        ["Ze zijn even sterk", "They are equally strong"],
        ["−50 dBm, twee keer zo sterk", "−50 dBm, twice as strong"]
      ],
      a: 0,
      why: ["20 dB verschil is twee keer tien keer: honderd keer zoveel vermogen.", "A difference of 20 dB is ten times ten: a hundred times as much power."]
    },
    {
      q: ["Waarom zegt de signaalsterkte alleen niet hoe goed de verbinding is?", "Why does the signal strength alone not say how good the connection is?"],
      opts: [
        ["Het gaat om hoeveel het boven de ruis uitkomt", "What matters is how far it rises above the noise"],
        ["Omdat dBm geen echte maat is voor vermogen", "Because dBm is not a real measure of power"],
        ["Omdat wifi helemaal geen last heeft van ruis", "Because wifi is not troubled by noise at all"],
        ["Omdat alleen de sterkte bij de router telt", "Because only the strength at the router counts"]
      ],
      a: 0,
      why: ["Een sterk signaal naast een lawaaimaker kan slechter zijn dan een zwak signaal in de stilte.", "A strong signal next to a noisemaker can be worse than a weak signal in silence."]
    }
  ],
  kern: [
    ["In dBm is 0 gelijk aan 1 milliwatt en is elke 10 erbij tien keer zoveel.", "In dBm, 0 equals 1 milliwatt and every 10 more is ten times as much."],
    ["Elke keer dat de afstand verdubbelt, wordt het signaal 6 dB zwakker; muren kosten er nog meer af.", "Every time the distance doubles, the signal gets 6 dB weaker; walls take off more."],
    ["Wat telt is hoeveel sterker het signaal is dan de ruis eronder.", "What counts is how much stronger the signal is than the noise underneath."]
  ]
});
