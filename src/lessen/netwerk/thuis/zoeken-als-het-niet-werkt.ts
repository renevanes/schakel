import { les } from '../../les';

export default les({
  slug: "net-zoeken-als-het-niet-werkt",
  titel: ["Zoeken als het niet werkt", "Searching when it does not work"],
  doel: ["Leer stap voor stap uitzoeken waar het internet thuis stokt: bij de lijn, de router, je apparaat of het opzoeken van namen.", "Learn to find out step by step where the internet stalls at home: at the line, the router, your device or looking up names."],
  leer: ["Doet het internet het niet, dan helpt het om van buiten naar binnen te zoeken. Kijk eerst naar de lampjes van het kastje van de provider, herstart dan kastje en router, kijk of je apparaat verbinding heeft met de router, ping een vast adres op internet en probeer daarna een website met zijn naam. Bij elke stap weet je meer: ligt het aan de lijn, de router, je apparaat of aan het opzoeken van namen?", "If the internet does not work, it helps to search from outside in. First look at the lights on the provider’s box, then restart box and router, check whether your device is connected to the router, ping a fixed address on the internet and then try a website by its name. With each step you know more: is it the line, the router, your device or the lookup of names?"],
  kaarten: [
    {
      kop: ["Van buiten naar binnen", "From outside in"],
      tekst: ["Het internet thuis is een ketting: de lijn, het kastje, de router, de wifi, je apparaat en het opzoeken van namen. Breekt er één schakel, dan werkt alles erachter niet. Door per schakel te testen, vind je snel waar het zit.", "The internet at home is a chain: the line, the box, the router, the wifi, your device and the lookup of names. If one link breaks, everything behind it fails. By testing link by link, you quickly find where it is."],
      bouwer: ["Beheerders zoeken zo met het lagenmodel: eerst het fysieke (kabels, lampjes), dan de verbinding met het netwerk, dan adressen, dan namen, dan het programma. Een stap overslaan kost meestal meer tijd dan hij spaart.", "Administrators search like this with the layer model: first the physical (cables, lights), then the connection to the network, then addresses, then names, then the program. Skipping a step usually costs more time than it saves."],
      maker: ["Je kunt bovenaan beginnen (werkt de app?) of onderaan (brandt het lampje?), maar steeds één laag tegelijk. Onthoud bij elke test wat je uitsluit: werkt ping naar 1.1.1.1, dan zijn de lijn, de router en de adressen in orde.", "You can start at the top (does the app work?) or at the bottom (is the light on?), but always one layer at a time. With every test remember what you rule out: if ping to 1.1.1.1 works, the line, the router and the addresses are fine."]
    },
    {
      kop: ["Lampjes en herstarten", "Lights and restarting"],
      tekst: ["Op het kastje van de provider staan lampjes. Staat het lampje voor de lijn rood of knippert het, dan ligt het meestal buiten je huis. Kijk dan op de storingspagina van je provider. Zijn alle lampjes goed, zet dan kastje en router een halve minuut uit.", "There are lights on the provider’s box. If the light for the line is red or flashing, the problem is usually outside your house. Then check your provider’s outage page. If all lights are fine, switch box and router off for half a minute."],
      bouwer: ["Herstarten helpt omdat het geheugen en de lijsten van de router dan leeg beginnen, en de lijn opnieuw wordt opgebouwd. Een router die vaak herstart moet worden, is soms oververhit of heeft een update nodig.", "Restarting helps because the router’s memory and lists then start empty, and the line is built up again. A router that often needs restarting is sometimes overheated or needs an update."],
      maker: ["Na een herstart duurt het een paar minuten voordat de lijn weer synchroon is en de router een buitenadres heeft. In de beheerpagina van de router zie je de status van de lijn, het buitenadres en vaak een logboek met de oorzaak van een storing.", "After a restart it takes a few minutes before the line is in sync again and the router has an outside address. In the router’s admin page you see the line status, the outside address and often a log with the cause of an outage."]
    },
    {
      kop: ["Ben je wel verbonden?", "Are you actually connected?"],
      tekst: ["Kijk of je apparaat verbinding heeft met je wifi, en of het een adres heeft gekregen. Ziet je laptop wel wifi, maar staat er Geen internet, dan zit hij aan de router vast, maar komt hij niet verder. Begint het adres met 169.254, dan kreeg hij geen adres van de router.", "Check whether your device is connected to your wifi, and whether it got an address. If your laptop does see wifi, but says No internet, it is attached to the router but gets no further. If the address starts with 169.254, it got no address from the router."],
      bouwer: ["Een adres dat begint met 169.254 maakt een apparaat zelf als niemand op zijn vraag om een adres antwoordt. Dan werkt het uitdelen van adressen in de router niet. Een ander apparaat proberen laat zien of het aan de router ligt of aan dit ene apparaat.", "An address starting with 169.254 is one a device makes itself when nobody answers its request for an address. Then the address handout in the router is not working. Trying another device shows whether it is the router or this one device."],
      maker: ["Met ipconfig (Windows) of ifconfig en ip addr (Mac en Linux) zie je je adres, het masker en de gateway. Zo’n zelfgemaakt adres heet een link-local adres (APIPA). Twee apparaten met hetzelfde adres geven ook storingen; de router waarschuwt daar soms voor.", "With ipconfig (Windows) or ifconfig and ip addr (Mac and Linux) you see your address, the mask and the gateway. Such a self-made address is called a link-local address (APIPA). Two devices with the same address also cause outages; the router sometimes warns about that."]
    },
    {
      kop: ["Ping: is er iemand?", "Ping: is anyone there?"],
      tekst: ["Met ping stuur je een klein pakketje naar een adres en wacht je op antwoord. Ping eerst je router, dan een vast adres op internet zoals 1.1.1.1. Komt het antwoord van de router wel en van internet niet, dan stokt het tussen router en provider.", "With ping you send a small packet to an address and wait for an answer. First ping your router, then a fixed address on the internet such as 1.1.1.1. If the answer comes from the router but not from the internet, it stalls between router and provider."],
      bouwer: ["Ping laat ook zien hoe lang het duurt, in milliseconden. Naar je router is dat 1 tot 5 ms, naar een server in Nederland 5 tot 20 ms. Springt het steeds naar honderden milliseconden, dan is de lijn overvol of de wifi slecht.", "Ping also shows how long it takes, in milliseconds. To your router that is 1 to 5 ms, to a server in the Netherlands 5 to 20 ms. If it keeps jumping to hundreds of milliseconds, the line is overloaded or the wifi poor."],
      maker: ["Ping gebruikt ICMP echo-berichten. Met traceroute (tracert op Windows) zie je elke router onderweg en waar de vertraging begint. Sommige servers beantwoorden geen ping; geen antwoord van één server zegt dus nog niet dat het internet stuk is.", "Ping uses ICMP echo messages. With traceroute (tracert on Windows) you see every router on the way and where the delay begins. Some servers do not answer pings; no answer from one server does not yet mean the internet is broken."]
    },
    {
      kop: ["Een voorbeeld: alleen namen werken niet", "An example: only names do not work"],
      tekst: ["Ping naar 1.1.1.1 werkt, maar geen enkele website opent. De lijn, de router en je adres zijn dan in orde. Het ligt bij het opzoeken van namen. Stel in je router een andere opzoekserver in, zoals 1.1.1.1 of 9.9.9.9, en het werkt weer.", "Ping to 1.1.1.1 works, but no website opens. The line, the router and your address are then fine. It is the lookup of names. Set another lookup server in your router, such as 1.1.1.1 or 9.9.9.9, and it works again."],
      bouwer: ["Werkt het daarna nog steeds niet, test dan een andere browser of een ander apparaat. Werkt één site niet maar de rest wel, dan ligt het meestal bij die site zelf. Een site als allestoringen.nl laat zien of anderen hetzelfde merken.", "If it still does not work after that, test another browser or another device. If one site does not work but the rest does, it is usually that site itself. A site such as allestoringen.nl shows whether others notice the same."],
      maker: ["Met nslookup schakel.nl 1.1.1.1 vraag je het adres aan een gekozen opzoekserver. Krijg je dan wel antwoord en via je router niet, dan is de opzoekserver van je provider het probleem. Vergeet niet de oude instelling terug te zetten als die storing voorbij is, of laat hem bewust staan.", "With nslookup schakel.nl 1.1.1.1 you ask a chosen lookup server for the address. If you then get an answer but not via your router, your provider’s lookup server is the problem. Remember to put the old setting back when that outage is over, or leave it deliberately."]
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
