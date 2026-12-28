import { les } from '../../les.ts';

export default les({
  slug: "app-een-videogesprek",
  titel: ["Een videogesprek van begin tot eind", "A video call from end to end"],
  doel: ["Ontdek hoe camera, microfoon, inpakken, pakketjes en scherm samenwerken zodat je live met iemand aan de andere kant van de wereld praat.", "Discover how camera, microphone, packing, packets and screen work together so you talk live with someone across the world."],
  leer: ["Een videogesprek zet licht en geluid om in getallen, pakt alleen veranderingen in en kiest snelheid boven eindeloos wachten op één kwijt pakketje.", "A video call turns light and sound into numbers, packs only changes and chooses speed over waiting endlessly for one lost packet."],
  kaarten: [
    {
      kop: ["Camera en microfoon maken getallen", "Camera and microphone make numbers"],
      tekst: ["Zodra je een videogesprek start, werken twee omzetters tegelijk. De microfoon meet tienduizenden keren per seconde hoe de lucht trilt door jouw stem. De camera vangt licht op miljoenen kleine lichtgevoelige puntjes en maakt dertig keer per seconde een heel rooster van kleurgetallen. Dat zijn er in ruwe vorm veel te veel om te versturen, dus het echte werk begint nu pas.", "As soon as you start a video call, two converters work at once. The microphone measures tens of thousands of times per second how the air vibrates from your voice. The camera catches light on millions of tiny light-sensitive dots and makes a whole grid of colour numbers thirty times a second. In raw form that is far too much to send, so the real work only starts now."],
      bouwer: ["Zonder slim inpakken is dat een enorme berg data: dertig beelden per seconde van elk miljoenen pixels kosten makkelijk meer dan een gigabit per seconde — veel meer dan een gewone wifi-verbinding aankan.", "Without clever packing that is a huge pile of data: thirty frames per second of millions of pixels each easily take over a gigabit per second — far more than an ordinary wifi link can carry."],
      maker: ["De beeldsensor leest pixels als digitale getallen uit en een aparte video-chip (hardware-encoder) in je telefoon of laptop verwerkt ze live zonder dat de hoofdprocessor overbelast raakt.", "The image sensor reads pixels out as digital numbers and a dedicated video chip (hardware encoder) in your phone or laptop processes them live without overloading the main processor."]
    },
    {
      kop: ["Alleen versturen wat verandert", "Sending only what changes"],
      tekst: ["In een videogesprek staat bijna het hele beeld stil: de muur, je stoel, de kamer. Alleen je mond en handen bewegen. Daarom stuurt het programma eerst één volledig beeld, en daarna vooral de kleine stukjes die veranderd zijn. Ook bij je stem laat het tonen weg die een oor toch niet mist. Zwaai je druk met je armen, dan verandert er opeens veel en wordt het beeld even blokkerig.", "In a video call almost the whole picture stays still: the wall, your chair, the room. Only your mouth and hands move. So the program sends one full picture first, and after that mainly the small pieces that changed. For your voice too it drops tones an ear will not miss. If you wave your arms about, a lot changes at once and the picture goes blocky for a moment."],
      bouwer: ["Dat heet videocompressie met een codec. Zo krimpt een ruwe stroom van meer dan een gigabit naar een paar megabit per seconde, wat prima door wifi en 5G past.", "That is called video compression with a codec. That shrinks a raw stream of over a gigabit down to a few megabits per second, fitting neatly over wifi and 5G."],
      maker: ["Als de verbinding zwakker wordt, schroeft de app live de scherpte of het aantal beeldjes per seconde terug, terwijl de stem voorrang houdt: een wazig beeld stoort minder dan wegvallende spraak.", "When the connection weakens, the app scales down sharpness or frame rate live while keeping voice at top priority: a blurry picture disturbs less than broken speech."]
    },
    {
      kop: ["Snelheid boven wachten", "Speed over waiting"],
      tekst: ["Bij een website of bestand wil je elk bit precies goed hebben, dus wacht je computer als een pakketje kwijtraakt. Bij een live gesprek kan dat niet: een stukje stem van twee seconden geleden heb je niets meer aan. Daarom gaan de versleutelde pakketjes zo snel mogelijk door, en slaat de app een enkel gemist pakketje liever over. Dat hoor je als een kort tikje.", "With a website or file you want every bit exact, so your computer waits if a packet goes missing. In a live call that does not work: a piece of voice from two seconds ago is no use any more. So the encrypted packets race straight ahead, and the app would rather skip one missed packet. You hear that as a brief click."],
      bouwer: ["Een piepkleine voorraad (buffer) van enkele tientallen milliseconden vangt kleine snelheidsverschillen op. Wordt die buffer groter, dan merk je vertraging en praat je door elkaar heen.", "A tiny store (buffer) of a few tens of milliseconds absorbs small timing differences. If that buffer grows larger, you notice delay and end up talking over each other."],
      maker: ["Websites gebruiken meestal TCP (alles opnieuw sturen), terwijl live bellen vaak UDP gebruikt: geen hertransmissies die de hele stroom ophouden, maar strakke synchronisatie tussen beeld en geluid.", "Websites mostly use TCP (retransmitting everything), whereas live calling often uses UDP: no retransmissions stalling the whole stream, paired with tight synchronisation between picture and sound."]
    },
    {
      kop: ["Weer licht en geluid aan de andere kant", "Light and sound again at the other end"],
      tekst: ["Aan de andere kant ontsleutelt het toestel de pakketjes, pakt het beeld en geluid weer uit en zet ze precies tegelijk op het scherm en de luidspreker. Zo zie je de lippen bewegen op het exacte moment dat je het woord hoort — terwijl er binnen één seconde tientallen chips, golven en kabels aan te pas kwamen. Loopt het geluid toch voor, dan merk je dat meteen, ook al is het maar een fractie.", "At the other end the device decrypts the packets, unpacks the video and sound and puts them onto the screen and loudspeaker at the exact same moment. That way you see the lips move right as you hear the word — while dozens of chips, waves and cables worked together in a fraction of a second. If the sound does run ahead, you notice at once, even if it is only a fraction."],
      bouwer: ["Ook echo-onderdrukking draait live mee: de telefoon weet wat hij zelf uit zijn luidspreker stuurt en trekt dat meteen af van wat de microfoon opvangt, zodat de ander zichzelf niet terughoort.", "Echo cancellation runs live too: the phone knows what it sends to its own loudspeaker and immediately subtracts that from what the microphone picks up, so the other person does not hear themselves back."],
      maker: ["In één videogesprek komen vrijwel alle onderdelen van moderne techniek samen: sensoren, signaalverwerking, compressie, cryptografie, netwerkprotocollen, videokaarten en schermen.", "In a single video call almost every part of modern technology comes together: sensors, signal processing, compression, cryptography, network protocols, graphics cards and screens."]
    },
    {
      kop: ["Reken het na: hoeveel bits per seconde?", "Work it out: how many bits per second?"],
      tekst: ["Een beeld van 1280 bij 720 puntjes heeft bijna een miljoen puntjes, elk met drie kleurgetallen van 8 bits. Dertig beelden per seconde is dan ruim 660 miljoen bits per seconde. Na het inpakken blijft er zo’n 1,5 miljoen over: meer dan vierhonderd keer minder. Daardoor past een videogesprek door een gewone verbinding. Wordt je wifi slechter, dan kiest de app zelf een kleiner beeld.", "A picture of 1280 by 720 dots has almost a million dots, each with three colour numbers of 8 bits. Thirty pictures a second is then over 660 million bits per second. After packing, about 1.5 million are left: more than four hundred times less. That is why a video call fits through an ordinary connection. If your wifi gets worse, the app itself chooses a smaller picture."],
      bouwer: ["Wordt je verbinding trager, dan maakt de app het beeld kleiner of waziger. Het geluid krijgt voorrang, want een haperende stem is veel vervelender dan een wazig beeld.", "If your connection gets slower, the app makes the picture smaller or blurrier. Sound gets priority, because a stuttering voice is much more annoying than a blurry picture."],
      maker: ["De app meet steeds hoeveel pakketjes er te laat komen of kwijtraken, en past de snelheid van de videocodec daarop aan (bandbreedteschatting). Bij groepsgesprekken stuurt elke deelnemer vaak twee of drie versies tegelijk, zodat de server per kijker de juiste kan doorgeven (simulcast).", "The app keeps measuring how many packets arrive late or get lost, and adjusts the video codec’s rate to it (bandwidth estimation). In group calls each participant often sends two or three versions at once, so the server can pass the right one to each viewer (simulcast)."]
    },
    {
      kop: ["Geen echo", "No echo"],
      tekst: ["Praat iemand tegen je in een videogesprek, dan komt die stem uit jouw luidspreker, en je microfoon hoort hem ook. Zonder hulp zou de ander zichzelf een fractie later terughoren: een echo. Daarom luistert je telefoon mee naar wat hij zelf afspeelt, en haalt dat geluid weer uit wat de microfoon opvangt. Alleen jouw stem gaat de lijn op. Met een koptelefoon op is het probleem weg.", "When someone talks to you in a video call, their voice comes out of your speaker, and your microphone hears it too. Without help the other person would hear themselves back a fraction later: an echo. So your phone listens to what it is playing itself, and removes that sound again from what the microphone picks up. Only your voice goes down the line. With headphones on, the problem is gone."],
      bouwer: ["Dat is lastiger dan het lijkt, want de kamer verandert het geluid: het kaatst tegen muren en komt van alle kanten binnen. Het programma leert steeds opnieuw hoe jouw kamer klinkt. Tegelijk dempt het geruis zoals een ventilator of typen. Praten jullie door elkaar heen, dan moet het opletten dat het jouw stem niet per ongeluk ook weghaalt.", "That is harder than it seems, because the room changes the sound: it bounces off walls and comes in from all sides. The program keeps learning how your room sounds. At the same time it dampens noise such as a fan or typing. If you talk over each other, it must take care not to remove your voice by accident too."],
      maker: ["Acoustic echo cancellation (AEC) schat de impulsrespons van luidspreker naar microfoon met een adaptief filter (NLMS of frequentiedomein-varianten) en trekt het geschatte echosignaal af van het microfoonsignaal. Een double-talk-detector bevriest de adaptatie bij gelijktijdig spreken; residu en ruis worden met spectrale onderdrukking of een neuraal model weggewerkt.", "Acoustic echo cancellation (AEC) estimates the impulse response from speaker to microphone with an adaptive filter (NLMS or frequency-domain variants) and subtracts the estimated echo from the microphone signal. A double-talk detector freezes adaptation during simultaneous speech; residue and noise are removed with spectral suppression or a neural model."]
    },
    {
      kop: ["Met z’n tienen in gesprek", "Talking with ten people"],
      tekst: ["Met twee mensen kan elk toestel zijn beeld rechtstreeks naar het andere sturen. Met tien mensen zou elk toestel negen keer zijn beeld moeten versturen, en dat trekt een gewone thuisverbinding niet. Daarom stuurt elk toestel zijn beeld één keer naar een server, en die verdeelt het over de anderen. Vaak in een paar kwaliteiten tegelijk, zodat een trage verbinding de kleine versie krijgt.", "With two people each device can send its picture straight to the other. With ten people each device would have to send its picture nine times, and an ordinary home connection cannot handle that. So each device sends its picture once to a server, which spreads it to the others. Often in a few qualities at once, so a slow connection gets the small version."],
      bouwer: ["Maar dan kan die server in principe meekijken. Sommige programma’s versleutelen beeld en geluid daarom nog een keer extra, met een sleutel die alleen de deelnemers kennen. De server kan de pakketjes dan wel doorsturen en de juiste kwaliteit kiezen, maar niet zien wat erin zit. Dat heet versleuteling van begin tot eind.", "But then that server could in principle watch along. So some programs encrypt picture and sound once more, with a key only the participants know. The server can still forward the packets and choose the right quality, but cannot see what is inside. That is called end-to-end encryption."],
      maker: ["Groepsgesprekken gebruiken een selective forwarding unit (SFU): clients sturen simulcast-lagen of SVC naar de SFU, die per ontvanger lagen kiest op basis van bandbreedteschatting. WebRTC versleutelt per hop met DTLS-SRTP; end-to-end-versleuteling gebruikt insertable streams met SFrame en sleutelbeheer via MLS.", "Group calls use a selective forwarding unit (SFU): clients send simulcast layers or SVC to the SFU, which picks layers per receiver based on bandwidth estimation. WebRTC encrypts per hop with DTLS-SRTP; end-to-end encryption uses insertable streams with SFrame and key management via MLS."]
    }
  ],
  proef: {
    w: "videoketen",
    kop: ["Proefje: volg een videogesprek", "Try it: follow a video call"],
    tekst: ["Zet de zes schakels van een live videogesprek in de juiste volgorde.", "Put the six links of a live video call in the right order."],
    opdracht: ["Zet alle zes schakels op de goede plek.", "Put all six links in the right place."]
  },
  vragen: [
    {
      q: ["Waarom kan een videogesprek zoveel minder data versturen dan losse ruwe foto’s?", "Why can a video call send so much less data than separate raw photos?"],
      opts: [
        ["Het stuurt vooral de stukjes beeld die echt veranderd zijn", "It sends mainly the pieces of picture that truly changed"],
        ["De camera maakt maar één foto per minuut tijdens een gesprek", "The camera takes only one photo per minute during a call"],
        ["De kleuren rood en groen worden tijdens bellen weggelaten", "The colours red and green are left out during calls"],
        ["Het geluid draagt alle beeldpuntjes gratis mee over de lijn", "The sound carries all picture dots along the line for free"]
      ],
      a: 0,
      why: ["De achtergrond staat meestal stil; alleen de veranderingen doorgeven scheelt enorm veel bits.", "The background mostly stays still; sending only the changes saves an enormous number of bits."]
    },
    {
      q: ["Waarom wacht een videogesprek liever niet lang op één kwijtgeraakt pakketje?", "Why does a video call prefer not to wait long for one lost packet?"],
      opts: [
        ["Een stukje spraak van een seconde later komt te laat voor het gesprek", "A piece of speech a second late arrives too late for the conversation"],
        ["Een telefoon kan maar één pakketje tegelijk uit de lucht halen", "A phone can catch only one packet from the air at a time"],
        ["Verloren pakketjes zijn nooit versleuteld en dus onveilig", "Lost packets are never encrypted and therefore unsafe"],
        ["De microfoon stopt met meten zolang er één pakketje ontbreekt", "The microphone stops measuring while one packet is missing"]
      ],
      a: 0,
      why: ["Live praten vraagt om lage vertraging; liever één kort kraakje dan steeds op elkaar wachten.", "Live talking calls for low delay; better one brief glitch than constantly waiting on each other."]
    },
    {
      q: ["Waarom hoor je jezelf tijdens een goed videogesprek meestal niet als echo terug?", "Why do you usually not hear yourself back as an echo during a good video call?"],
      opts: [
        ["De andere telefoon trekt zijn eigen luidsprekergeluid af van de microfoon", "The other phone subtracts its own loudspeaker sound from the microphone"],
        ["Een microfoon kan het geluid van een luidspreker niet opvangen", "A microphone cannot pick up sound from a loudspeaker"],
        ["Geluid en beeld gaan nooit tegelijk over hetzelfde netwerk", "Sound and video never travel over the same network at once"],
        ["De luidspreker gaat altijd helemaal uit zodra iemand praat", "The loudspeaker turns completely off whenever anyone speaks"]
      ],
      a: 0,
      why: ["Echo-onderdrukking herkent het uitgaande geluid en filtert dat uit het microfoonsignaal.", "Echo cancellation recognises the outgoing sound and filters it out of the microphone signal."]
    }
  ],
  kern: [
    ["Een videogesprek stuurt vooral de veranderingen tussen beeldjes door, zodat de stroom door wifi en 5G past.", "A video call mainly sends changes between frames, so the stream fits through wifi and 5G."],
    ["Bij live bellen telt lage vertraging zwaarder dan lang wachten op één kwijtgeraakt pakketje.", "In live calling low delay matters more than waiting a long time for one lost packet."],
    ["Echo-onderdrukking haalt het eigen luidsprekergeluid uit de microfoon zodat niemand zichzelf terughoort.", "Echo cancellation removes the device’s own loudspeaker sound from the microphone so nobody hears themselves back."]
  ]
});
