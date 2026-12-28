import { les } from '../../les.ts';

export default les({
  slug: "app-wifi-bluetooth-en-5g",
  titel: ["Wifi, bluetooth en 5G zijn ook radio", "Wifi, Bluetooth and 5G are radio too"],
  doel: ["Ontdek dat je telefoon vol radio’s zit, en waarom elke verbinding een andere frequentie kiest.", "Discover that your phone is full of radios, and why each connection chooses a different frequency."],
  leer: ["Wifi, bluetooth, 4G, 5G en GPS zijn allemaal radio: een draaggolf met bits erop. Lage frequenties gaan ver en door muren, hoge frequenties dragen meer bits maar komen minder ver.", "Wifi, Bluetooth, 4G, 5G and GPS are all radio: a carrier with bits on it. Low frequencies travel far and through walls, high frequencies carry more bits but get less far."],
  kaarten: [
    {
      kop: ["Je telefoon zit vol radio’s", "Your phone is full of radios"],
      tekst: ["In je telefoon zitten wel vijf radio’s: één voor de zendmast, één voor wifi, één voor bluetooth, één voor plaatsbepaling en één om te betalen met een tik. Ze werken allemaal zoals een radio: een antenne, afstemmen, versterken en de bits eraf halen. De kleinste is NFC: een radio die maar een paar centimeter ver komt. Zo betaal je met een tik, en zo opent een pasje een deur, zonder eigen batterij.", "Your phone has as many as five radios: one for the mast, one for wifi, one for Bluetooth, one for finding your position and one for paying with a tap. They all work like a radio: an antenna, tuning, amplifying and taking the bits off. The smallest is NFC: a radio that reaches only a few centimetres. That is how you pay with a tap, and how a card opens a door, without a battery of its own."],
      bouwer: ["Elke radio gebruikt zijn eigen frequenties: de zendmast 700 MHz tot 3,5 GHz, wifi 2,4 en 5 GHz, bluetooth 2,4 GHz, plaatsbepaling rond 1,6 GHz en betalen met een tik 13,56 MHz over een paar centimeter.", "Each radio uses its own frequencies: the mast 700 MHz to 3.5 GHz, wifi 2.4 and 5 GHz, Bluetooth 2.4 GHz, positioning around 1.6 GHz and tap-to-pay 13.56 MHz over a few centimetres."],
      maker: ["Veel van die radio’s delen één chip en een paar antennes, verstopt in de rand. Een slimme schakeling zorgt dat wifi en bluetooth op 2,4 GHz elkaar niet in de weg zitten, door om beurten te zenden.", "Many of those radios share one chip and a few antennas, hidden in the edge. A clever circuit makes sure wifi and Bluetooth at 2.4 GHz do not get in each other’s way, by taking turns to transmit."]
    },
    {
      kop: ["Laag gaat ver", "Low goes far"],
      tekst: ["Lage frequenties hebben lange golven. Die buigen om gebouwen heen en gaan door muren. Daarom gebruikt een zendmast op het platteland een lage frequentie: één mast bereikt dan kilometers in het rond, ook binnen in huis. Het nadeel is dat er weinig ruimte is op die lage banden. Je hebt dus overal bereik, maar een film ophalen gaat er langzaam. Water in de zee houdt zelfs de laagste golven snel tegen.", "Low frequencies have long waves. They bend around buildings and go through walls. That is why a mast in the countryside uses a low frequency: one mast then reaches kilometres around, even inside houses. The drawback is that there is little room on those low bands. So you have reception everywhere, but fetching a film is slow. Water in the sea quickly stops even the lowest waves."],
      bouwer: ["Een golf van 700 MHz is 43 centimeter lang. Een muur van een paar decimeter houdt hem nauwelijks tegen. Een golf van 26 GHz is ruim een centimeter, en een hand of een blad houdt hem al tegen.", "A wave of 700 MHz is 43 centimetres long. A wall of a few decimetres hardly stops it. A wave of 26 GHz is just over a centimetre, and a hand or a leaf already stops it."],
      maker: ["Water slorpt golven rond 2,4 GHz goed op; daarom werkt een magnetron op die frequentie, en daarom is wifi trager door een rij mensen of een aquarium heen.", "Water absorbs waves around 2.4 GHz well; that is why a microwave oven works at that frequency, and why wifi is slower through a row of people or an aquarium."]
    },
    {
      kop: ["Hoog draagt meer", "High carries more"],
      tekst: ["Hoe hoger de frequentie, hoe meer ruimte er is om bits te verstoppen. Bij hoge frequenties zijn de banden breder, dus gaan er meer bits per seconde door. Daarom is wifi in één kamer veel sneller dan een zendmast kilometers verderop. Je herkent het aan de twee namen die een router vaak laat zien: 2,4 GHz komt tot op zolder, 5 GHz is vlotter maar geeft het na twee muren op.", "The higher the frequency, the more room there is to hide bits. At high frequencies the bands are wider, so more bits per second get through. That is why wifi in one room is much faster than a mast kilometres away. You recognise it by the two names a router often shows: 2.4 GHz reaches the attic, 5 GHz is quicker but gives up after two walls."],
      bouwer: ["Hoeveel bits er door een kanaal gaan, hangt af van hoe breed de band is en hoeveel sterker het signaal is dan de ruis. Een wifi-kanaal van 160 MHz breed draagt veel meer dan een FM-zender van 0,2 MHz.", "How many bits get through a channel depends on how wide the band is and how much stronger the signal is than the noise. A wifi channel 160 MHz wide carries much more than an FM station of 0.2 MHz."],
      maker: ["Claude Shannon rekende de grens uit: bits per seconde is bandbreedte keer de logaritmische maat van signaal gedeeld door ruis. Wie dichter bij die grens wil, moet slimmer coderen of een bredere band nemen.", "Claude Shannon worked out the limit: bits per second is bandwidth times the logarithmic measure of signal divided by noise. Anyone wanting to get closer to that limit must code more cleverly or take a wider band."]
    },
    {
      kop: ["Veel bits per trilling", "Many bits per vibration"],
      tekst: ["Een moderne verbinding schuift tegelijk aan de grootte en aan het moment van de golf. Elke combinatie betekent een ander getal. Met 1024 combinaties draagt één stukje golf tien bits tegelijk. Hoe beter het signaal, hoe meer combinaties de telefoon aandurft. Loop je weg, dan stapt hij vanzelf terug naar minder. Zo merk je dat het trager wordt, maar niet dat het stopt.", "A modern connection shifts both the size and the timing of the wave at once. Each combination means a different number. With 1024 combinations one piece of wave carries ten bits at once. The better the signal, the more combinations the phone dares to use. If you walk away, it steps back to fewer by itself. So you notice that it gets slower, but not that it stops."],
      bouwer: ["Dat heet een constellatie: een rooster van punten, elk een getal. Bij een zwak signaal kiest de telefoon een grof rooster met weinig punten, dat ruis verdraagt; bij een sterk signaal een fijn rooster.", "That is called a constellation: a grid of points, each a number. With a weak signal the phone chooses a coarse grid with few points that tolerates noise; with a strong signal a fine grid."],
      maker: ["Daarnaast zenden wifi en 5G met meerdere antennes tegelijk verschillende bits op dezelfde frequentie. De ontvanger haalt ze uit elkaar doordat elke weg door de kamer een beetje anders weerkaatst.", "On top of that, wifi and 5G send different bits on the same frequency with several antennas at once. The receiver separates them because each way through the room reflects a little differently."]
    },
    {
      kop: ["Kies de goede golf", "Choose the right wave"],
      tekst: ["Elke verbinding kiest dus: ver en door muren, of veel bits dichtbij. Een zender voor heel het land kiest laag. Snel internet in een stadion kiest hoog, met veel kleine zenders dicht bij de mensen. Je telefoon schakelt ongemerkt tussen allebei. Hij kan ook zelf een wifi-zender worden, een hotspot: dan komt je laptop via de zendmast van je telefoon op internet.", "So every connection chooses: far and through walls, or many bits close by. A station for the whole country chooses low. Fast internet in a stadium chooses high, with many small transmitters close to the people. Your phone switches between both without you noticing. It can also become a wifi transmitter itself, a hotspot: then your laptop gets onto the internet through your phone’s mast connection."],
      bouwer: ["5G gebruikt lage frequenties voor bereik en hoge voor snelheid. In drukke plekken komen veel kleine zenders op lantaarnpalen en gebouwen, elk met een klein gebied.", "5G uses low frequencies for range and high ones for speed. In busy places many small transmitters go on lampposts and buildings, each with a small area."],
      maker: ["Bij hoge frequenties richten de antennes de golf als een smalle bundel naar je telefoon, en volgen die als je beweegt. Zo komt er meer van de golf aan waar hij nodig is.", "At high frequencies the antennas aim the wave as a narrow beam at your phone, and follow it as you move. That way more of the wave arrives where it is needed."]
    },
    {
      kop: ["Meerdere antennes tegelijk", "Several antennas at once"],
      tekst: ["Een wifi-router heeft vaak meerdere antennes, en je telefoon ook. Ze sturen niet allemaal hetzelfde, maar elk een ander deel van de bits, tegelijk en op dezelfde frequentie. De golven kaatsen elk via een andere weg door je huis. Uit die verschillen rekent de ontvanger de stromen weer uit elkaar. Zo gaan er meer bits tegelijk door. Daarom staan de sprietjes op een router vaak elk een andere kant op.", "A wifi router often has several antennas, and so does your phone. They do not all send the same thing, but each a different part of the bits, at the same time and on the same frequency. The waves each bounce along a different path through your house. From those differences the receiver separates the streams again. That way more bits go through at once. That is why the rods on a router often each point a different way."],
      bouwer: ["Met meerdere antennes kan een zender ook richten. Door elke antenne een heel klein beetje eerder of later te laten zenden, tellen de golven op in één richting op en doven ze elders uit. Zo stuurt de router een bundel naar jouw telefoon in plaats van alle kanten op. Zendmasten voor 5G doen dit met tientallen antennes tegelijk.", "With several antennas a transmitter can also aim. By letting each antenna transmit a tiny bit earlier or later, the waves add up in one direction and cancel out elsewhere. That way the router sends a beam towards your phone instead of in all directions. 5G masts do this with dozens of antennas at once."],
      maker: ["MIMO (multiple-input multiple-output) gebruikt spatial multiplexing: N_t zend- en N_r ontvangstantennes geven tot min(N_t, N_r) parallelle streams via een kanaalmatrix H, gescheiden met lineaire of ML-detectie. Beamforming stelt per antenne fase en amplitude in; massive MIMO in 5G gebruikt 32 tot 64 antenne-elementen met MU-MIMO.", "MIMO (multiple-input multiple-output) uses spatial multiplexing: N_t transmit and N_r receive antennas give up to min(N_t, N_r) parallel streams via a channel matrix H, separated with linear or ML detection. Beamforming sets phase and amplitude per antenna; massive MIMO in 5G uses 32 to 64 antenna elements with MU-MIMO."]
    },
    {
      kop: ["Bluetooth springt", "Bluetooth hops"],
      tekst: ["Bluetooth deelt de lucht met wifi en magnetrons. Om storing te ontwijken, blijft het niet op één frequentie zitten. Het springt honderden keren per seconde naar een ander kanaal, in een volgorde die alleen jouw telefoon en je oortjes kennen. Is één kanaal druk, dan raakt dat maar een heel klein stukje van het gesprek. Je hoort het hooguit als een heel klein tikje.", "Bluetooth shares the air with wifi and microwaves. To avoid interference, it does not stay on one frequency. It jumps hundreds of times per second to another channel, in an order that only your phone and your earbuds know. If one channel is busy, that only affects a very small part of the conversation. You hear it at most as a tiny click."],
      bouwer: ["Slimmer nog: Bluetooth onthoudt welke kanalen steeds gestoord zijn, bijvoorbeeld door je wifi, en slaat die voortaan over. Zo kunnen tientallen apparaten in één kamer tegelijk werken zonder elkaar veel te storen. Het idee van springen tussen frequenties is al oud; een bekende filmster bedacht er in de Tweede Wereldoorlog mee een systeem voor torpedo’s.", "Even smarter: Bluetooth remembers which channels are constantly disturbed, for example by your wifi, and skips them from then on. That way dozens of devices can work in one room at the same time without disturbing each other much. The idea of hopping between frequencies is old; a famous film star used it during the Second World War to design a system for torpedoes."],
      maker: ["Bluetooth Classic gebruikt FHSS over 79 kanalen van 1 MHz in de 2,4 GHz-band, met 1600 hops per seconde; BLE gebruikt 40 kanalen van 2 MHz (37 data, 3 advertising). Adaptive frequency hopping (AFH) sluit slechte kanalen uit via een channel map. Hedy Lamarr en George Antheil patenteerden in 1942 frequency hopping voor torpedobesturing.", "Bluetooth Classic uses FHSS over 79 channels of 1 MHz in the 2.4 GHz band, with 1600 hops per second; BLE uses 40 channels of 2 MHz (37 data, 3 advertising). Adaptive frequency hopping (AFH) excludes bad channels via a channel map. Hedy Lamarr and George Antheil patented frequency hopping for torpedo guidance in 1942."]
    }
  ],
  proef: {
    w: "hoogLaag",
    kop: ["Hoog of laag?", "High or low?"],
    tekst: ["Kies voor elke taak of een lage frequentie (ver en door muren) of een hoge frequentie (veel bits dichtbij) het beste past.", "For each task, choose whether a low frequency (far and through walls) or a high frequency (many bits close by) fits best."],
    opdracht: ["Kies bij alle zes de goede golf.", "Choose the right wave for all six."]
  },
  vragen: [
    {
      q: ["Waarom gebruikt een zendmast op het platteland een lage frequentie?", "Why does a mast in the countryside use a low frequency?"],
      opts: [
        ["Lange golven gaan ver en door muren", "Long waves travel far and through walls"],
        ["Lage frequenties dragen meer bits", "Low frequencies carry more bits"],
        ["Hoge frequenties zijn verboden buiten de stad", "High frequencies are forbidden outside the city"],
        ["Lage golven gaan sneller", "Low waves travel faster"]
      ],
      a: 0,
      why: ["Met lage frequenties bereikt één mast kilometers in het rond.", "With low frequencies one mast reaches kilometres around."]
    },
    {
      q: ["Wat geldt voor een hoge frequentie?", "What is true of a high frequency?"],
      opts: [
        ["Er gaan meer bits per seconde door", "More bits per second get through"],
        ["Hij past bij snel internet dichtbij", "It suits fast internet close by"],
        ["Hij gaat ver en komt makkelijk door muren", "It goes far and easily through walls"],
        ["Hij buigt om gebouwen en heuvels heen", "It bends around buildings and hills"]
      ],
      a: [0, 1],
      why: ["Hoge frequenties geven veel bits per seconde, maar komen niet ver en slecht door muren. Ver en door muren is juist iets voor lage frequenties.", "High frequencies give many bits per second, but do not go far and get through walls badly. Far and through walls is what low frequencies are for."],
      kind: "multiple"
    },
    {
      q: ["Waarom wordt wifi trager door een rij mensen heen?", "Why does wifi get slower through a row of people?"],
      opts: [
        ["Water in mensen slorpt golven rond 2,4 GHz op", "Water in people absorbs waves around 2.4 GHz"],
        ["Mensen maken te veel geluid, en dat stoort de golf", "People make too much noise, and that disturbs the wave"],
        ["Mensen zijn te warm, en warmte remt de golf af", "People are too warm, and heat slows the wave down"],
        ["De golf wordt langer als hij door mensen gaat", "The wave gets longer when it passes through people"]
      ],
      a: 0,
      why: ["Dezelfde frequentie verwarmt eten in een magnetron.", "The same frequency heats food in a microwave oven."]
    }
  ],
  kern: [
    ["Wifi, bluetooth, 5G en plaatsbepaling zijn allemaal radio met bits.", "Wifi, Bluetooth, 5G and positioning are all radio with bits."],
    ["Lage frequenties gaan ver en door muren.", "Low frequencies travel far and through walls."],
    ["Hoge frequenties en brede banden dragen meer bits, maar komen minder ver.", "High frequencies and wide bands carry more bits, but get less far."]
  ]
});
