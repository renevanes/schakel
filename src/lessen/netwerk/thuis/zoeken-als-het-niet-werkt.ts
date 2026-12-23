import { les } from '../../les';

export default les({
  slug: "net-zoeken-als-het-niet-werkt",
  titel: ["Zoeken als het niet werkt", "Finding out what is wrong"],
  doel: ["Leer stap voor stap uitzoeken waar het internet thuis stokt: bij de lijn, de router, je apparaat of het opzoeken van namen.", "Learn to find out step by step where the internet stalls at home: at the line, the router, your device or looking up names."],
  leer: ["Doet het internet het niet, dan helpt het om van buiten naar binnen te zoeken. Kijk eerst naar de lampjes van het kastje van de provider, herstart dan kastje en router, kijk of je apparaat verbinding heeft met de router, ping een vast adres op internet en probeer daarna een website met zijn naam. Bij elke stap weet je meer: ligt het aan de lijn, de router, je apparaat of aan het opzoeken van namen?", "If the internet does not work, it helps to search from outside in. First look at the lights on the provider’s box, then restart box and router, check whether your device is connected to the router, ping a fixed address on the internet and then try a website by its name. With each step you know more: is it the line, the router, your device or the lookup of names?"],
  kaarten: [
    {
      kop: ["Van buiten naar binnen", "From outside in"],
      tekst: ["Het internet thuis is een ketting: de lijn, het kastje, de router, de wifi, je apparaat en het opzoeken van namen. Breekt er één schakel, dan werkt alles erachter niet. Door per schakel te testen, vind je snel waar het zit. Begin dus niet meteen aan alles tegelijk te draaien. Dan weet je straks niet meer wat hielp, en misschien maak je een tweede probleem naast het eerste.", "The internet at home is a chain: the line, the box, the router, the wifi, your device and the lookup of names. If one link breaks, everything behind it fails. By testing link by link, you quickly find where it is. So do not start fiddling with everything at once. Then you will not know later what helped, and you may create a second problem next to the first."],
      bouwer: ["Beheerders zoeken zo met het lagenmodel: eerst het fysieke (kabels, lampjes), dan de verbinding met het netwerk, dan adressen, dan namen, dan het programma. Een stap overslaan kost meestal meer tijd dan hij spaart.", "Administrators search like this with the layer model: first the physical (cables, lights), then the connection to the network, then addresses, then names, then the program. Skipping a step usually costs more time than it saves."],
      maker: ["Je kunt bovenaan beginnen (werkt de app?) of onderaan (brandt het lampje?), maar steeds één laag tegelijk. Onthoud bij elke test wat je uitsluit: werkt ping naar 1.1.1.1, dan zijn de lijn, de router en de adressen in orde.", "You can start at the top (does the app work?) or at the bottom (is the light on?), but always one layer at a time. With every test remember what you rule out: if ping to 1.1.1.1 works, the line, the router and the addresses are fine."]
    },
    {
      kop: ["Lampjes en herstarten", "Lights and restarting"],
      tekst: ["Op het kastje van de provider staan lampjes. Staat het lampje voor de lijn rood of knippert het, dan ligt het meestal buiten je huis. Kijk dan op de storingspagina van je provider. Zijn alle lampjes goed, zet dan kastje en router een halve minuut uit. Wacht daarna een paar minuten, want opstarten kost tijd. Kijk ook of de stekkers nog goed vastzitten: een hond of een stofzuiger trekt er zo een los.", "There are lights on the provider’s box. If the light for the line is red or flashing, the problem is usually outside your house. Then check your provider’s outage page. If all lights are fine, switch box and router off for half a minute. Then wait a few minutes, because starting up takes time. Also check that the plugs are still firmly in: a dog or a vacuum cleaner easily pulls one loose."],
      bouwer: ["Herstarten helpt omdat het geheugen en de lijsten van de router dan leeg beginnen, en de lijn opnieuw wordt opgebouwd. Een router die vaak herstart moet worden, is soms oververhit of heeft een update nodig.", "Restarting helps because the router’s memory and lists then start empty, and the line is built up again. A router that often needs restarting is sometimes overheated or needs an update."],
      maker: ["Na een herstart duurt het een paar minuten voordat de lijn weer synchroon is en de router een buitenadres heeft. In de beheerpagina van de router zie je de status van de lijn, het buitenadres en vaak een logboek met de oorzaak van een storing.", "After a restart it takes a few minutes before the line is in sync again and the router has an outside address. In the router’s admin page you see the line status, the outside address and often a log with the cause of an outage."]
    },
    {
      kop: ["Ben je wel verbonden?", "Are you actually connected?"],
      tekst: ["Kijk of je apparaat verbinding heeft met je wifi, en of het een adres heeft gekregen. Ziet je laptop wel wifi, maar staat er Geen internet, dan zit hij aan de router vast, maar komt hij niet verder. Begint het adres met 169.254, dan kreeg hij geen adres van de router. Probeer het ook eens met een ander apparaat. Doet je telefoon het wel, dan ligt het aan de laptop en niet aan de router.", "Check whether your device is connected to your wifi, and whether it got an address. If your laptop does see wifi, but says No internet, it is attached to the router but gets no further. If the address starts with 169.254, it got no address from the router. Try another device as well. If your phone does work, the problem is the laptop and not the router."],
      heel: ['bouwer'], bouwer: ["Een adres dat begint met 169.254 maakt een apparaat zelf als niemand op zijn vraag om een adres antwoordt. Dan werkt het uitdelen van adressen in de router niet. Een ander apparaat proberen laat zien of het aan de router ligt of aan dit ene apparaat.", "An address starting with 169.254 is one a device makes itself when nobody answers its request for an address. Then the address handout in the router is not working. Trying another device shows whether it is the router or this one device."],
      maker: ["Met ipconfig (Windows) of ifconfig en ip addr (Mac en Linux) zie je je adres, het masker en de gateway. Zo’n zelfgemaakt adres heet een link-local adres (APIPA). Twee apparaten met hetzelfde adres geven ook storingen; de router waarschuwt daar soms voor.", "With ipconfig (Windows) or ifconfig and ip addr (Mac and Linux) you see your address, the mask and the gateway. Such a self-made address is called a link-local address (APIPA). Two devices with the same address also cause outages; the router sometimes warns about that."]
    },
    {
      kop: ["Ping: is er iemand?", "Ping: is anyone there?"],
      tekst: ["Met ping stuur je een klein pakketje naar een adres en wacht je op antwoord. Ping eerst je router, dan een vast adres op internet zoals 1.1.1.1. Komt het antwoord van de router wel en van internet niet, dan stokt het tussen router en provider. Het is als kloppen op deuren in een gang, steeds een deur verder. De eerste deur waar niemand antwoordt, wijst je de plek waar je moet zoeken.", "With ping you send a small packet to an address and wait for an answer. First ping your router, then a fixed address on the internet such as 1.1.1.1. If the answer comes from the router but not from the internet, it stalls between router and provider. It is like knocking on doors along a corridor, one door further each time. The first door where nobody answers shows you where to look."],
      bouwer: ["Ping laat ook zien hoe lang het duurt, in milliseconden. Naar je router is dat 1 tot 5 ms, naar een server in Nederland 5 tot 20 ms. Springt het steeds naar honderden milliseconden, dan is de lijn overvol of de wifi slecht.", "Ping also shows how long it takes, in milliseconds. To your router that is 1 to 5 ms, to a server in the Netherlands 5 to 20 ms. If it keeps jumping to hundreds of milliseconds, the line is overloaded or the wifi poor."],
      maker: ["Ping gebruikt ICMP echo-berichten. Met traceroute (tracert op Windows) zie je elke router onderweg en waar de vertraging begint. Sommige servers beantwoorden geen ping; geen antwoord van één server zegt dus nog niet dat het internet stuk is.", "Ping uses ICMP echo messages. With traceroute (tracert on Windows) you see every router on the way and where the delay begins. Some servers do not answer pings; no answer from one server does not yet mean the internet is broken."]
    },
    {
      kop: ["Een voorbeeld: alleen namen werken niet", "An example: only names do not work"],
      tekst: ["Ping naar 1.1.1.1 werkt, maar geen enkele website opent. De lijn, de router en je adres zijn dan in orde. Het ligt bij het opzoeken van namen. Stel in je router een andere opzoekserver in, zoals 1.1.1.1 of 9.9.9.9, en het werkt weer. Eén kleine proef sluit zo bijna de hele ketting uit. Zonder die proef had je misschien een nieuwe router gekocht, terwijl er niets mis mee was.", "Ping to 1.1.1.1 works, but no website opens. The line, the router and your address are then fine. It is the lookup of names. Set another lookup server in your router, such as 1.1.1.1 or 9.9.9.9, and it works again. One small test rules out almost the whole chain like this. Without it you might have bought a new router, while there was nothing wrong with it."],
      bouwer: ["Werkt het daarna nog steeds niet, test dan een andere browser of een ander apparaat. Werkt één site niet maar de rest wel, dan ligt het meestal bij die site zelf. Een site als allestoringen.nl laat zien of anderen hetzelfde merken.", "If it still does not work after that, test another browser or another device. If one site does not work but the rest does, it is usually that site itself. A site such as allestoringen.nl shows whether others notice the same."],
      maker: ["Met nslookup schakel.nl 1.1.1.1 vraag je het adres aan een gekozen opzoekserver. Krijg je dan wel antwoord en via je router niet, dan is de opzoekserver van je provider het probleem. Vergeet niet de oude instelling terug te zetten als die storing voorbij is, of laat hem bewust staan.", "With nslookup schakel.nl 1.1.1.1 you ask a chosen lookup server for the address. If you then get an answer but not via your router, your provider’s lookup server is the problem. Remember to put the old setting back when that outage is over, or leave it deliberately."]
    },
    {
      kop: ["Snel of vlot: twee verschillende dingen", "Fast or snappy: two different things"],
      tekst: ["Een snelheidstest geeft een groot getal, bijvoorbeeld 500 miljoen bits per seconde. Dat zegt hoeveel er tegelijk door kan, zoals de breedte van een weg. Maar voor een spel of een gesprek telt vooral hoe lang één pakketje onderweg is: de reistijd. Een brede weg kan toch een lange omweg zijn. Kijk dus bij haperend bellen naar de reistijd, en bij een trage download naar de bits per seconde.", "A speed test gives a big number, for example 500 million bits per second. That says how much can get through at once, like the width of a road. But for a game or a call what counts most is how long one packet is on its way: the travel time. A wide road can still be a long detour. So with stuttering calls look at the travel time, and with a slow download at the bits per second."],
      bouwer: ["Meet daarom ook de reistijd, en doe dat terwijl iemand anders iets groots binnenhaalt. Stijgt de reistijd dan van 15 naar 300 milliseconden, dan zit het probleem in de rij bij je router, niet in de lijn. Meet ook één keer met een kabel naast de router: is het dan wel goed, dan ligt het aan de wifi.", "So measure the travel time too, and do it while someone else downloads something big. If the travel time then rises from 15 to 300 milliseconds, the problem is in the queue at your router, not in the line. Also measure once with a cable next to the router: if it is fine then, the wifi is to blame."],
      maker: ["Doorvoer (bandbreedte) en vertraging (latency, round-trip time) zijn los van elkaar. Variatie in vertraging heet jitter. Moderne testen meten latency under load of responsiveness (zoals RPM, round-trips per minute) om bufferbloat te tonen. Een vaste meting met ping tijdens een download is de eenvoudigste variant.", "Throughput (bandwidth) and delay (latency, round-trip time) are separate. Variation in delay is called jitter. Modern tests measure latency under load or responsiveness (such as RPM, round-trips per minute) to show bufferbloat. A steady ping during a download is the simplest variant."]
    },
    {
      kop: ["Alleen af en toe mis", "Only wrong now and then"],
      tekst: ["Lastiger dan een storing die blijft, is een storing die af en toe komt. Schrijf dan op wanneer het gebeurt: altijd ’s avonds, alleen in één kamer, of steeds als de magnetron aan staat? Zo’n patroon wijst vaak meteen naar de oorzaak, zoals drukte bij de buren, een zwakke plek in huis of een apparaat dat stoort. Zonder aantekeningen lijkt het willekeur, en dat is het bijna nooit.", "Harder than a fault that stays is a fault that comes now and then. Write down when it happens: always in the evening, only in one room, or every time the microwave is on? Such a pattern often points straight at the cause, such as busy neighbours, a weak spot in the house or a device that interferes. Without notes it seems random, and it almost never is."],
      bouwer: ["Je router houdt zelf ook een logboek bij. Daarin staat bijvoorbeeld wanneer de lijn wegviel en weer terugkwam. Valt de lijn elke nacht om drie uur even weg, dan is dat vaak onderhoud bij de provider. Valt hij vaak en op willekeurige tijden weg, dan kan de provider met dat logboek de lijn nameten.", "Your router also keeps a log itself. It records, for example, when the line dropped and came back. If the line drops briefly every night at three o’clock, that is often maintenance at the provider. If it drops often and at random times, the provider can re-measure the line with that log."],
      maker: ["Routers loggen lijnsynchronisatie, DHCP-verlengingen, PPP-sessies en wifi-gebeurtenissen; bij DSL ook de ruismarge (SNR margin) en het aantal fouten (CRC, FEC). Bij glasvezel kijkt de provider naar het lichtniveau op de ONT (optical network terminal). Een wifi-analyse-app toont kanaalgebruik van de buren.", "Routers log line synchronisation, DHCP renewals, PPP sessions and wifi events; on DSL also the noise margin (SNR margin) and the number of errors (CRC, FEC). On fibre the provider looks at the light level at the ONT (optical network terminal). A wifi analyser app shows the neighbours’ channel use."]
    }
  ],
  proef: {
    w: "storing",
    kop: ["Proefje: waar stokt het?", "Try it: where does it stall?"],
    tekst: ["Het internet doet het niet. Zet de stappen om het uit te zoeken in een slimme volgorde.", "The internet is not working. Put the steps to find out in a smart order."],
    opdracht: ["Zet de stappen in de goede volgorde.", "Put the steps in the right order."]
  },
  vragen: [
    {
      q: ["Ping naar 1.1.1.1 werkt, maar geen website opent. Waar ligt het waarschijnlijk aan?", "Ping to 1.1.1.1 works, but no website opens. What is probably to blame?"],
      opts: [
        ["Het opzoeken van namen", "The lookup of names"],
        ["De lijn naar de provider", "The line to the provider"],
        ["De stroom van de router", "The router’s power"],
        ["De wifi in de kamer", "The wifi in the room"]
      ],
      a: 0,
      why: ["Als nummers werken en namen niet, is het DNS.", "If numbers work and names do not, it is DNS."]
    },
    {
      q: ["Je laptop heeft het adres 169.254.12.7. Wat betekent dat?", "Your laptop has the address 169.254.12.7. What does that mean?"],
      opts: [
        ["Hij kreeg geen adres van de router", "It got no address from the router"],
        ["Hij heeft het snelste adres", "It has the fastest address"],
        ["Hij is verbonden met een server in Amerika", "It is connected to a server in America"],
        ["Hij gebruikt het gastnetwerk", "It is using the guest network"]
      ],
      a: 0,
      why: ["Dat adres maakt een apparaat zelf als niemand antwoordt.", "A device makes that address itself when nobody answers."]
    },
    {
      q: ["Zet de tests van buiten naar binnen.", "Put the tests from outside in."],
      opts: [
        ["Lampjes op het kastje", "Lights on the box"],
        ["Verbinding met de router", "Connection to the router"],
        ["Ping naar een adres op internet", "Ping to an address on the internet"],
        ["Een website met zijn naam", "A website by its name"]
      ],
      why: ["Elke stap sluit een schakel uit.", "Each step rules out one link."],
      kind: "order"
    }
  ],
  kern: [
    ["Zoek een storing schakel voor schakel: lijn, router, je apparaat, dan het opzoeken van namen.", "Find an outage link by link: line, router, your device, then the lookup of names."],
    ["Een adres dat begint met 169.254 betekent dat je apparaat geen adres van de router kreeg.", "An address starting with 169.254 means your device got no address from the router."],
    ["Werkt ping naar 1.1.1.1 wel en een websitenaam niet, dan ligt het aan het opzoeken van namen.", "If ping to 1.1.1.1 works but a website name does not, the lookup of names is to blame."]
  ]
});
